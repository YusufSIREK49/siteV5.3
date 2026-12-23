(function () {
  "use strict";

  const TYPE_LABELS = {
    konu: "Konu Anlatımı",
    ornek: "Kitaptaki Örnek",
    bosluk: "Boşluk Doldurma",
    siralama: "Parça Sıralama",
    editor: "Canlı Kodlama",
    embed: "Uygulama Alanı",
    quiz: "Mini Kontrol"
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&" + "amp;")
      .replace(/</g, "&" + "lt;")
      .replace(/>/g, "&" + "gt;")
      .replace(/"/g, "&" + "quot;");
    }

  function normalizeCode(str) {
    return String(str || "")
      .trim()
      .replace(/\s+/g, " ")
      .toLowerCase();
  }

  function buildSrcdoc(code, mode) {
    if (mode === "javascript") {
      return `<!DOCTYPE html>
<html lang="tr">
<head><meta charset="UTF-8"><style>body{font-family:sans-serif;padding:12px;margin:0;}</style></head>
<body>
<div id="app"></div>
<script>
(function(){
  const send = (type, args) => {
    try { parent.postMessage({ source: "wa-sandbox", type, message: args.map(String).join(" ") }, "*"); } catch(e){}
  };
  const origLog = console.log;
  console.log = function(){ send("log", Array.from(arguments)); origLog.apply(console, arguments); };
  window.onerror = function(msg){ send("err", [msg]); };
  try {
    ${code}
  } catch (err) {
    send("err", [err.message]);
  }
})();
<\/script>
</body>
</html>`;
    }

    if (mode === "css") {
      return `<!DOCTYPE html>
<html lang="tr">
<head><meta charset="UTF-8"><style>${code}</style></head>
<body><div class="box">Örnek Kutu</div><p>Paragraf metni</p></body>
</html>`;
    }

    return code;
  }

  function showFeedback(el, ok, message) {
    el.className = "wa-feedback is-visible " + (ok ? "is-ok" : "is-err");
    el.textContent = message;
  }

  function renderHintButton(container, hintText) {
    if (!hintText) return null;
    const hintBox = document.createElement("div");
    hintBox.className = "wa-hint-box";
    hintBox.textContent = "İpucu: " + hintText;

    const hintBtn = document.createElement("button");
    hintBtn.type = "button";
    hintBtn.className = "wa-btn wa-btn-outline";
    hintBtn.textContent = "İpucu Göster";
    hintBtn.addEventListener("click", function () {
      hintBox.classList.toggle("is-visible");
    });

    container.appendChild(hintBtn);
    return hintBox;
  }

  function renderKonu(slide, body) {
    body.innerHTML = slide.html || "";
  }

  function renderOrnek(slide, body) {
    if (slide.description) {
      const p = document.createElement("p");
      p.className = "wa-prompt";
      p.textContent = slide.description;
      body.appendChild(p);
    }

    if (slide.preview) {
      const split = document.createElement("div");
      split.className = "wa-split";

      const left = document.createElement("div");
      left.className = "wa-panel";
      left.innerHTML = `<span class="wa-panel-label">Örnek Kod</span><pre class="wa-code-block">${escapeHtml(slide.code || "")}</pre>`;

      const right = document.createElement("div");
      right.className = "wa-panel";
      right.innerHTML = `<span class="wa-panel-label">Canlı Çıktı</span>`;
      const iframe = document.createElement("iframe");
      iframe.className = "wa-preview-frame";
      iframe.setAttribute("sandbox", "allow-scripts");
      iframe.srcdoc = buildSrcdoc(slide.previewHtml || slide.code || "", slide.mode || "htmlmixed");
      right.appendChild(iframe);

      split.appendChild(left);
      split.appendChild(right);
      body.appendChild(split);
    } else {
      const pre = document.createElement("pre");
      pre.className = "wa-code-block";
      pre.textContent = slide.code || "";
      body.appendChild(pre);
    }
  }

  function renderEmbed(slide, body) {
    if (slide.prompt) {
      const p = document.createElement("p");
      p.className = "wa-prompt";
      p.textContent = slide.prompt;
      body.appendChild(p);
    }
    const iframe = document.createElement("iframe");
    iframe.className = "wa-embed-frame";
    iframe.src = slide.embedUrl || "";
    iframe.setAttribute("loading", "lazy");
    iframe.setAttribute("allowfullscreen", "true");
    body.appendChild(iframe);
  }

  function renderBosluk(slide, body, ctx) {
    const prompt = document.createElement("p");
    prompt.className = "wa-prompt";
    prompt.textContent = slide.prompt || "Eksik kısımları tamamla.";
    body.appendChild(prompt);

    const codeWrap = document.createElement("div");
    codeWrap.className = "wa-blank-code";

    const parts = (slide.template || "").split(/(\{\{\d+\}\})/g);
    const inputs = [];

    parts.forEach(function (part) {
      const match = part.match(/^\{\{(\d+)\}\}$/);
      if (match) {
        const idx = Number(match[1]);
        const input = document.createElement("input");
        input.type = "text";
        input.className = "wa-blank-input";
        input.dataset.index = String(idx);
        input.autocomplete = "off";
        input.spellcheck = false;
        if (ctx.isDone && slide.answers && slide.answers[idx] !== undefined) {
          const ans = Array.isArray(slide.answers[idx]) ? slide.answers[idx][0] : slide.answers[idx];
          input.value = ans;
          input.classList.add("is-correct");
        }
        inputs[idx] = input;
        codeWrap.appendChild(input);
      } else {
        codeWrap.appendChild(document.createTextNode(part));
      }
    });

    body.appendChild(codeWrap);

    const actions = document.createElement("div");
    actions.className = "wa-actions";

    const checkBtn = document.createElement("button");
    checkBtn.type = "button";
    checkBtn.className = "wa-btn wa-btn-primary";
    checkBtn.textContent = "Kontrol Et";
    actions.appendChild(checkBtn);

    const hintBox = renderHintButton(actions, slide.hint);
    body.appendChild(actions);
    if (hintBox) body.appendChild(hintBox);

    const feedback = document.createElement("div");
    feedback.className = "wa-feedback";
    body.appendChild(feedback);

    if (ctx.isDone) {
      showFeedback(feedback, true, "Bu pratik tamamlandı. Sonraki slayta geçebilirsin.");
    }

    checkBtn.addEventListener("click", function () {
      let allCorrect = true;
      (slide.answers || []).forEach(function (expected, idx) {
        const input = inputs[idx];
        if (!input) return;
        const userVal = normalizeCode(input.value);
        const accepted = Array.isArray(expected) ? expected : [expected];
        const ok = accepted.some(function (a) {
          return normalizeCode(a) === userVal;
        });
        input.classList.toggle("is-correct", ok);
        input.classList.toggle("is-wrong", !ok);
        if (!ok) allCorrect = false;
      });

      if (allCorrect) {
        showFeedback(feedback, true, "Doğru. Sonraki slaytın kilidi açıldı.");
        ctx.onComplete();
      } else {
        showFeedback(feedback, false, "Kırmızı işaretli alanları tekrar kontrol et.");
      }
    });
  }

  function renderSiralama(slide, body, ctx) {
    const prompt = document.createElement("p");
    prompt.className = "wa-prompt";
    prompt.textContent = slide.prompt || "Parçaları doğru sırayla seçerek kodu oluştur.";
    body.appendChild(prompt);

    const correctOrder = (slide.pieces || []).slice();
    let pool = correctOrder.map(function (text, i) { return { text, id: i }; });

    if (!ctx.isDone) {
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = pool[i];
        pool[i] = pool[j];
        pool[j] = tmp;
      }
      if (pool.length > 1 && pool.every(function (p, i) { return p.id === i; })) {
        pool.reverse();
      }
    }

    let selected = ctx.isDone ? pool.slice().sort(function (a, b) { return a.id - b.id; }) : [];
    let available = ctx.isDone ? [] : pool.slice();

    const area = document.createElement("div");
    area.className = "wa-sort-area";

    const poolBox = document.createElement("div");
    poolBox.className = "wa-sort-box";
    poolBox.innerHTML = `<p class="wa-sort-box-title">Parçalar</p>`;
    const poolList = document.createElement("div");
    poolList.className = "wa-sort-list";
    poolBox.appendChild(poolList);

    const targetBox = document.createElement("div");
    targetBox.className = "wa-sort-box";
    targetBox.innerHTML = `<p class="wa-sort-box-title">Senin Sıralaman</p>`;
    const targetList = document.createElement("div");
    targetList.className = "wa-sort-list";
    targetBox.appendChild(targetList);

    area.appendChild(poolBox);
    area.appendChild(targetBox);
    body.appendChild(area);

    function draw() {
      poolList.innerHTML = "";
      targetList.innerHTML = "";

      available.forEach(function (item) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "wa-piece";
        btn.textContent = item.text;
        btn.addEventListener("click", function () {
          available = available.filter(function (x) { return x.id !== item.id; });
          selected.push(item);
          draw();
        });
        poolList.appendChild(btn);
      });

      selected.forEach(function (item) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "wa-piece is-selected";
        btn.textContent = item.text;
        btn.addEventListener("click", function () {
          selected = selected.filter(function (x) { return x.id !== item.id; });
          available.push(item);
          draw();
        });
        targetList.appendChild(btn);
      });
    }

    draw();

    const actions = document.createElement("div");
    actions.className = "wa-actions";

    const checkBtn = document.createElement("button");
    checkBtn.type = "button";
    checkBtn.className = "wa-btn wa-btn-primary";
    checkBtn.textContent = "Kontrol Et";
    actions.appendChild(checkBtn);

    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "wa-btn wa-btn-outline";
    resetBtn.textContent = "Sıfırla";
    resetBtn.addEventListener("click", function () {
      available = pool.slice();
      selected = [];
      draw();
      feedback.className = "wa-feedback";
    });
    actions.appendChild(resetBtn);

    const hintBox = renderHintButton(actions, slide.hint);
    body.appendChild(actions);
    if (hintBox) body.appendChild(hintBox);

    const feedback = document.createElement("div");
    feedback.className = "wa-feedback";
    body.appendChild(feedback);

    if (ctx.isDone) {
      showFeedback(feedback, true, "Bu sıralama pratiği tamamlandı.");
    }

    checkBtn.addEventListener("click", function () {
      if (selected.length !== correctOrder.length) {
        showFeedback(feedback, false, "Önce tüm parçaları sağ alana eklemelisin.");
        return;
      }
      const ok = selected.every(function (item, i) {
        return normalizeCode(item.text) === normalizeCode(correctOrder[i]);
      });
      if (ok) {
        showFeedback(feedback, true, "Sıralama doğru. Sonraki slaytın kilidi açıldı.");
        ctx.onComplete();
      } else {
        showFeedback(feedback, false, "Sıralama henüz doğru değil. Parçaya tıklayarak geri alabilirsin.");
      }
    });
  }

  function runChecks(checks, code, consoleLogs) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(code, "text/html");
    const lowerCode = code.toLowerCase();

    for (let i = 0; i < (checks || []).length; i++) {
      const rule = checks[i];
      let passed = true;

      if (rule.type === "tag") {
        passed = doc.querySelector(rule.value) !== null;
      } else if (rule.type === "tagCount") {
        passed = doc.querySelectorAll(rule.selector).length >= (rule.min || 1);
      } else if (rule.type === "includes") {
        passed = lowerCode.includes(String(rule.value).toLowerCase());
      } else if (rule.type === "regex") {
        const re = new RegExp(rule.value, rule.flags || "i");
        passed = re.test(code);
      } else if (rule.type === "console") {
        const joined = consoleLogs.join("\n").toLowerCase();
        passed = joined.includes(String(rule.value).toLowerCase());
      }

      if (!passed) {
        return { ok: false, message: rule.message || "Beklenen koşul sağlanmadı." };
      }
    }

    return { ok: true, message: "Tüm kontroller geçti. Sonraki slaytın kilidi açıldı." };
  }

  function renderEditor(slide, body, ctx) {
    const prompt = document.createElement("p");
    prompt.className = "wa-prompt";
    prompt.textContent = slide.prompt || "İstenen kodu yazıp çalıştır.";
    body.appendChild(prompt);

    const mode = slide.mode || "htmlmixed";
    const split = document.createElement("div");
    split.className = "wa-split";

    const left = document.createElement("div");
    left.className = "wa-panel wa-editor-wrap";
    left.innerHTML = `<span class="wa-panel-label">Kod Editörü</span>`;
    const textarea = document.createElement("textarea");
    textarea.className = "wa-editor-fallback";
    textarea.value = slide.starterCode || "";
    left.appendChild(textarea);

    const right = document.createElement("div");
    right.className = "wa-panel";
    right.innerHTML = `<span class="wa-panel-label">Canlı Önizleme</span>`;
    const iframe = document.createElement("iframe");
    iframe.className = "wa-preview-frame";
    iframe.setAttribute("sandbox", "allow-scripts");
    right.appendChild(iframe);

    let consoleBox = null;
    if (mode === "javascript") {
      const cLabel = document.createElement("span");
      cLabel.className = "wa-panel-label";
      cLabel.textContent = "Konsol Çıktısı";
      consoleBox = document.createElement("div");
      consoleBox.className = "wa-console";
      consoleBox.textContent = "Çalıştırmak için butona tıkla.";
      right.appendChild(cLabel);
      right.appendChild(consoleBox);
    }

    split.appendChild(left);
    split.appendChild(right);
    body.appendChild(split);

    let cm = null;
    if (window.CodeMirror) {
      cm = window.CodeMirror.fromTextArea(textarea, {
        mode: mode,
        lineNumbers: true,
        tabSize: 2,
        indentWithTabs: false,
        lineWrapping: true
      });
    }

    function getCode() {
      return cm ? cm.getValue() : textarea.value;
    }

    let consoleLogs = [];
    const onMsg = function (ev) {
      if (!ev.data || ev.data.source !== "wa-sandbox") return;
      consoleLogs.push(ev.data.message);
      if (consoleBox) {
        consoleBox.textContent = consoleLogs.join("\n") || "(çıktı yok)";
      }
    };
    window.addEventListener("message", onMsg);
    ctx.onCleanup(function () {
      window.removeEventListener("message", onMsg);
    });

    function runPreview() {
      consoleLogs = [];
      if (consoleBox) consoleBox.textContent = "Çalıştırılıyor...";
      iframe.srcdoc = buildSrcdoc(getCode(), mode);
    }

    runPreview();

    const actions = document.createElement("div");
    actions.className = "wa-actions";

    const runBtn = document.createElement("button");
    runBtn.type = "button";
    runBtn.className = "wa-btn wa-btn-secondary";
    runBtn.textContent = "Çalıştır";
    runBtn.addEventListener("click", runPreview);
    actions.appendChild(runBtn);

    const checkBtn = document.createElement("button");
    checkBtn.type = "button";
    checkBtn.className = "wa-btn wa-btn-primary";
    checkBtn.textContent = "Kontrol Et";
    actions.appendChild(checkBtn);

    const hintBox = renderHintButton(actions, slide.hint);
    body.appendChild(actions);
    if (hintBox) body.appendChild(hintBox);

    const feedback = document.createElement("div");
    feedback.className = "wa-feedback";
    body.appendChild(feedback);

    if (ctx.isDone) {
      showFeedback(feedback, true, "Bu kodlama pratiği tamamlandı.");
    }

    checkBtn.addEventListener("click", function () {
      runPreview();
      const delay = mode === "javascript" ? 180 : 40;
      setTimeout(function () {
        const result = runChecks(slide.checks, getCode(), consoleLogs);
        showFeedback(feedback, result.ok, result.message);
        if (result.ok) ctx.onComplete();
      }, delay);
    });
  }

  function renderQuiz(slide, body, ctx) {
    const questions = slide.questions || [];
    const list = document.createElement("div");
    list.className = "wa-quiz-list";

    questions.forEach(function (item, qIdx) {
      const card = document.createElement("div");
      card.className = "wa-quiz-item";

      const qTitle = document.createElement("p");
      qTitle.className = "wa-quiz-question";
      qTitle.textContent = (qIdx + 1) + ". " + item.q;
      card.appendChild(qTitle);

      const opts = document.createElement("div");
      opts.className = "wa-quiz-options";

      (item.options || []).forEach(function (optText, oIdx) {
        const label = document.createElement("label");
        label.className = "wa-quiz-option";
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "wa-q-" + qIdx;
        radio.value = String(oIdx);
        if (ctx.isDone && oIdx === item.answer) {
          radio.checked = true;
        }
        const span = document.createElement("span");
        span.textContent = optText;
        label.appendChild(radio);
        label.appendChild(span);
        opts.appendChild(label);
      });

      card.appendChild(opts);
      list.appendChild(card);
    });

    body.appendChild(list);

    const actions = document.createElement("div");
    actions.className = "wa-actions";

    const checkBtn = document.createElement("button");
    checkBtn.type = "button";
    checkBtn.className = "wa-btn wa-btn-primary";
    checkBtn.textContent = "Yanıtları Kontrol Et";
    actions.appendChild(checkBtn);
    body.appendChild(actions);

    const feedback = document.createElement("div");
    feedback.className = "wa-feedback";
    body.appendChild(feedback);

    if (ctx.isDone) {
      showFeedback(feedback, true, "Bu mini kontrol tamamlandı.");
    }

    checkBtn.addEventListener("click", function () {
      let correct = 0;
      let unanswered = 0;

      questions.forEach(function (item, qIdx) {
        const checked = list.querySelector(`input[name="wa-q-${qIdx}"]:checked`);
        if (!checked) {
          unanswered++;
          return;
        }
        if (Number(checked.value) === item.answer) correct++;
      });

      if (unanswered > 0) {
        showFeedback(feedback, false, "Lütfen tüm soruları yanıtla.");
        return;
      }

      if (correct === questions.length) {
        showFeedback(feedback, true, `Tebrikler, ${correct}/${questions.length} doğru.`);
        ctx.onComplete();
      } else {
        showFeedback(feedback, false, `${correct}/${questions.length} doğru. Tüm soruları doğru yanıtlayınca devam edebilirsin.`);
      }
    });
  }

  window.PRATIK_MOTORU = {
    typeLabels: TYPE_LABELS,
    isRequired: function (type) {
      return type === "bosluk" || type === "siralama" || type === "editor" || type === "quiz";
    },
    render: function (slide, bodyEl, ctx) {
      bodyEl.innerHTML = "";
      switch (slide.type) {
        case "konu":
          renderKonu(slide, bodyEl);
          break;
        case "ornek":
          renderOrnek(slide, bodyEl);
          break;
        case "embed":
          renderEmbed(slide, bodyEl);
          break;
        case "bosluk":
          renderBosluk(slide, bodyEl, ctx);
          break;
        case "siralama":
          renderSiralama(slide, bodyEl, ctx);
          break;
        case "editor":
          renderEditor(slide, bodyEl, ctx);
          break;
        case "quiz":
          renderQuiz(slide, bodyEl, ctx);
          break;
        default:
          renderKonu(slide, bodyEl);
      }
    }
  };
})();