const express = require('express');
const rateLimit = require('express-rate-limit');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json({ limit: '1mb' }));

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 12,
  message: { message: 'Sunucu şu an yoğun, lütfen birkaç saniye bekleyip tekrar deneyin.' }
});

const KNOWLEDGE_DIR = '/var/www/btugecerken/assets/md';

// Rol -> Markdown dosyası eşleştirmesi
const ROLE_FILES = {
  widget: 'btugecerkenai.md',
  popup: 'blog-etkinlik-dergi-asisan-ai.md'
};

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter(w => w.length > 2)
    .map(w => w.slice(0, 6));
}

function loadKnowledgeChunks(targetFile) {
  if (!targetFile) return [];
  const filePath = path.join(KNOWLEDGE_DIR, targetFile);
  if (!fs.existsSync(filePath)) return [];

  const content = fs.readFileSync(filePath, 'utf-8');
  return content
    .split(/\n(?=#{1,3}\s)|\n{2,}/)
    .map(s => s.trim())
    .filter(s => s.length > 20)
    .map(s => ({
      source: targetFile,
      text: s.slice(0, 950),
      tokens: new Set(tokenize(s))
    }));
}

function retrieveContext(query, role) {
  const targetFile = ROLE_FILES[role];
  if (!targetFile) return '';

  const chunks = loadKnowledgeChunks(targetFile);
  const qTokens = tokenize(query);
  if (!chunks.length || !qTokens.length) return '';

  const scored = chunks
    .map(c => {
      let score = 0;
      for (const qt of qTokens) if (c.tokens.has(qt)) score++;
      return { ...c, score };
    })
    .filter(c => c.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  return scored.map(s => s.text).join('\n\n---\n\n');
}

const PERSONAS = {
  widget: 'Sen "BTÜ Geçerken Topluluğu"nun resmi yapay zeka asistanısın (BTÜ Geçerken AI V3). Topluluğun adını her zaman "BTÜ Geçerken Topluluğu" olarak doğru yaz. Sana verilen BİLGİ BANKASI metinlerini öncelikli kaynak olarak kullan, bilmediğin konularda uydurma bilgi verme.',
  popup: 'Sen BTÜ Geçerken Topluluğu içerik ve yayın asistanısın (BTÜ Geçerken AI V3). Sana verilen sayfa bağlamını ve bilgi bankası kurallarını dikkate alarak istenen özeti maddeler halinde çıkarır veya kullanıcının sorularını yalnızca verilen metne sadık kalarak Türkçe yanıtlarsın.',
  farabi: 'Sen Farabi AI (Alfa Sürüm) asistanısın. TÜBİTAK BİLGE dil modeli altyapısını kullanırsın. Felsefe, bilim, düşünce tarihi ve genel bilgi sorularında analitik, derinlikli ve anlaşılır Türkçe yanıtlar üretirsin.'
};

const memoryStore = new Map();

function buildPrompt(personaKey, history, currentQuery) {
  const context = retrieveContext(currentQuery, personaKey);
  let prompt = `Sistem: ${PERSONAS[personaKey] || PERSONAS.widget}\n\n`;
  if (context) prompt += `RESMİ BİLGİ BANKASI:\n${context}\n\n`;
  for (const item of history.slice(-4)) {
    prompt += `Kullanıcı: ${item.user}\nAsistan: ${item.bot}\n\n`;
  }
  return prompt + `Kullanıcı: ${currentQuery}\nAsistan:`;
}

app.post('/api/bilge/:role/chat-messages', limiter, async (req, res) => {
  const { role } = req.params;
  const { query, conversation_id, response_mode } = req.body;
  if (!query) return res.status(400).json({ message: 'Soru metni boş olamaz.' });

  const convId = conversation_id || `bilge_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const history = memoryStore.get(convId) || [];
  const fullPrompt = buildPrompt(role, history, query);
  const maxTokens = role === 'popup' ? 320 : 240;

  try {
    if (response_mode === 'streaming') {
      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      const upstream = await fetch('http://127.0.0.1:11434/v1/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: fullPrompt,
          max_tokens: maxTokens,
          temperature: 0.35,
          stop: ['Kullanıcı:', 'Sistem:'],
          stream: true
        })
      });

      const reader = upstream.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let fullAnswer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        for (const line of decoder.decode(value, { stream: true }).split('\n')) {
          if (line.startsWith('data: ') && line !== 'data: [DONE]') {
            try {
              const token = JSON.parse(line.slice(6)).choices?.[0]?.text || '';
              if (token) {
                fullAnswer += token;
                res.write(`data: ${JSON.stringify({ event: 'message', answer: token, conversation_id: convId })}\n\n`);
              }
            } catch {}
          }
        }
      }

      history.push({ user: query, bot: fullAnswer.trim() });
      memoryStore.set(convId, history.slice(-6));
      res.write(`data: ${JSON.stringify({ event: 'message_end', conversation_id: convId })}\n\n`);
      return res.end();
    } else {
      const upstream = await fetch('http://127.0.0.1:11434/v1/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: fullPrompt,
          max_tokens: maxTokens,
          temperature: 0.35,
          stop: ['Kullanıcı:', 'Sistem:'],
          stream: false
        })
      });

      const data = await upstream.json();
      const answer = (data.choices?.[0]?.text || 'Yanıt üretilemedi.').trim();
      history.push({ user: query, bot: answer });
      memoryStore.set(convId, history.slice(-6));
      return res.json({ answer, conversation_id: convId });
    }
  } catch (err) {
    console.error('BİLGE Köprü Hatası:', err);
    return res.status(500).json({ message: 'Yerel yapay zekâ motoruna şu an ulaşılamıyor.' });
  }
});

app.listen(3005, '127.0.0.1', () => {
  console.log('BİLGE Köprü Servisi 127.0.0.1:3005 üzerinde aktif.');
});