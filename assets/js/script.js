document.addEventListener("DOMContentLoaded", function () {

  // 1. SCROLL REVEAL OBSERVER
  const revealElements = document.querySelectorAll('[data-reveal]');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -20px 0px"
    });

    revealElements.forEach(element => revealObserver.observe(element));
  }

});

// ==========================================================================
// ORTAK HESAP YARDIMCILARI (Tüm alt modüller kullanabilir)
// ==========================================================================
window.BTUGetUser = async function (timeoutMs = 3500) {
  const start = Date.now();
  while (!window.BTUAuth && Date.now() - start < timeoutMs) {
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  if (!window.BTUAuth || typeof window.BTUAuth.me !== "function") {
    return null;
  }
  try {
    return await window.BTUAuth.me();
  } catch {
    return null;
  }
};

window.BTURequireLogin = function (returnUrl) {
  const target = returnUrl || window.location.href;
  window.location.href = `https://account.btugecerken.com/login?returnTo=${encodeURIComponent(target)}`;
};

// ==========================================================================
// BTÜ GEÇERKEN - KURSLAR & GEÇMİŞ TAKİP MODÜLÜ (Supabase)
// ==========================================================================
(function () {
  const COURSE_TOTAL_UNITS = { 1: 6, 2: 5, 3: 7, 4: 6 };
  const DINIM_ISLAM_TOTAL_UNITS = 24;
  const FINAL_PROMPT_KEY = "btu_dinim_islam_final_prompt_v1";
  const FORCE_FINAL_MODAL_KEY = "btu_dinim_islam_force_final_modal_v1";

  function getSupabaseClient() {
    return (
      (window.BTUAuth && (window.BTUAuth.supabase || window.BTUAuth.client)) ||
      window.supabaseClient ||
      window.sb ||
      null
    );
  }

  async function waitForClient(timeoutMs = 3500) {
    const start = Date.now();
    while (!getSupabaseClient() && Date.now() - start < timeoutMs) {
      await new Promise((r) => setTimeout(r, 100));
    }
    return getSupabaseClient();
  }

  window.BTUTracker = {
    // 1. Geçmişe kaydet (blog, etkinlik, dergi, kurs)
    async logHistory(itemType, itemSlug, itemTitle, meta = {}) {
      const client = await waitForClient();
      const user = await window.BTUGetUser();
      if (!client || !user || !user.id) return false;

      const { error } = await client
        .from("user_history")
        .upsert(
          {
            user_id: user.id,
            item_type: itemType,
            item_slug: itemSlug,
            item_title: itemTitle,
            meta,
            visited_at: new Date().toISOString()
          },
          { onConflict: "user_id,item_type,item_slug" }
        );

      if (error) {
        console.error("Geçmiş kaydedilemedi:", error.message);
        return false;
      }
      return true;
    },

    // 2. Ana sayfa "Geçmiş" sekmesi için son kayıtları getir
    async getUserHistory(limit = 6) {
      const client = await waitForClient();
      const user = await window.BTUGetUser();
      if (!client || !user || !user.id) return [];

      const { data, error } = await client
        .from("user_history")
        .select("*")
        .eq("user_id", user.id)
        .order("visited_at", { ascending: false })
        .limit(limit);

      if (error) {
        console.error("Geçmiş okunamadı:", error.message);
        return [];
      }
      return data || [];
    },

    // 3. Kurs ünite ilerlemesini kaydet ve yüzde hesapla
    async saveCourseProgress({
      courseId,
      unitId,
      unitTitle,
      unitSlug,
      completed = true,
      quizScore = null
    }) {
      const client = await waitForClient();
      const user = await window.BTUGetUser();
      if (!client || !user || !user.id) {
        return { ok: false, reason: "auth_required" };
      }

      const { error } = await client
        .from("course_progress")
        .upsert(
          {
            user_id: user.id,
            course_id: courseId,
            unit_id: unitId,
            completed,
            quiz_score: quizScore,
            updated_at: new Date().toISOString()
          },
          { onConflict: "user_id,course_id,unit_id" }
        );

      if (error) return { ok: false, reason: error.message };

      const progressList = await this.getCourseProgress(courseId);
      const doneIds = new Set(
        (progressList || []).filter((p) => p.completed).map((p) => Number(p.unit_id))
      );
      const total = COURSE_TOTAL_UNITS[courseId] || 1;
      const doneCount = Math.min(doneIds.size, total);
      const percent = Math.round((doneCount / total) * 100);

      await this.logHistory("kurs", unitSlug, unitTitle, {
        kur: courseId,
        unite: unitId,
        yuzde: percent
      });

      // Dinim İslam (1-4. Kur): %100 veya 24/24 tamamlandığında final modalını yeniden tetiklemeye aç
      if (completed && COURSE_TOTAL_UNITS[courseId]) {
        if (percent === 100) {
          sessionStorage.removeItem(FINAL_PROMPT_KEY);
        }

        const allProgress = await this.getCourseProgress(null);
        const byCourse = { 1: new Set(), 2: new Set(), 3: new Set(), 4: new Set() };
        for (const row of allProgress || []) {
          const k = Number(row.course_id);
          if (row.completed && byCourse[k]) {
            byCourse[k].add(Number(row.unit_id));
          }
        }

        const totalDoneAll = [1, 2, 3, 4].reduce(
          (sum, k) => sum + Math.min(byCourse[k].size, COURSE_TOTAL_UNITS[k]),
          0
        );

        if (totalDoneAll >= DINIM_ISLAM_TOTAL_UNITS) {
          sessionStorage.removeItem(FINAL_PROMPT_KEY);
          sessionStorage.setItem(FORCE_FINAL_MODAL_KEY, "1");
        }
      }

      return { ok: true, percent, doneCount, total };
    },

    async getCourseProgress(courseId = null) {
      const client = await waitForClient();
      const user = await window.BTUGetUser();
      if (!client || !user || !user.id) return [];

      let query = client
        .from("course_progress")
        .select("*")
        .eq("user_id", user.id);

      if (courseId !== null) query = query.eq("course_id", courseId);

      const { data, error } = await query;
      return error ? [] : data || [];
    },

    // 4. Like (1) / Dislike (-1)
    async getReactions(targetType, targetId) {
      const client = await waitForClient();
      if (!client) return { likes: 0, dislikes: 0, userReaction: 0 };

      const user = await window.BTUGetUser();
      const { data, error } = await client
        .from("course_reactions")
        .select("user_id, reaction")
        .eq("target_type", targetType)
        .eq("target_id", targetId);

      if (error) return { likes: 0, dislikes: 0, userReaction: 0 };

      let likes = 0,
        dislikes = 0,
        userReaction = 0;

      for (const row of data || []) {
        if (row.reaction === 1) likes++;
        if (row.reaction === -1) dislikes++;
        if (user && user.id && row.user_id === user.id) userReaction = row.reaction;
      }
      return { likes, dislikes, userReaction };
    },

    async toggleReaction(targetType, targetId, reaction) {
      const client = await waitForClient();
      const user = await window.BTUGetUser();
      if (!client || !user || !user.id) {
        return { ok: false, reason: "auth_required" };
      }

      const current = await this.getReactions(targetType, targetId);

      if (current.userReaction === reaction) {
        await client
          .from("course_reactions")
          .delete()
          .eq("user_id", user.id)
          .eq("target_type", targetType)
          .eq("target_id", targetId);
      } else {
        await client
          .from("course_reactions")
          .upsert(
            {
              user_id: user.id,
              target_type: targetType,
              target_id: targetId,
              reaction,
              updated_at: new Date().toISOString()
            },
            { onConflict: "user_id,target_type,target_id" }
          );
      }

      return { ok: true, ...(await this.getReactions(targetType, targetId)) };
    },

    // 5. Kurs / Ünite Yorumları
    async getCourseComments(targetId) {
      const client = await waitForClient();
      if (!client) return [];

      const { data, error } = await client
        .from("course_comments")
        .select("*")
        .eq("target_id", targetId)
        .order("created_at", { ascending: false });

      return error ? [] : data || [];
    },

    async addCourseComment(targetId, content, authorName) {
      const client = await waitForClient();
      const user = await window.BTUGetUser();
      if (!client || !user || !user.id) {
        return { ok: false, reason: "auth_required" };
      }

      const clean = (content || "").trim();
      if (!clean) return { ok: false, reason: "empty" };

      const displayName = authorName || user.full_name || user.name || "Üye";

      const { data, error } = await client
        .from("course_comments")
        .insert({
          user_id: user.id,
          author_name: displayName,
          target_id: targetId,
          content: clean
        })
        .select()
        .single();

      if (error) return { ok: false, reason: error.message };
      return { ok: true, comment: data };
    },

    async deleteCourseComment(commentId) {
      const client = await waitForClient();
      const user = await window.BTUGetUser();
      if (!client || !user || !user.id) {
        return { ok: false, reason: "auth_required" };
      }

      const { error } = await client
        .from("course_comments")
        .delete()
        .eq("id", commentId)
        .eq("user_id", user.id);

      return error ? { ok: false, reason: error.message } : { ok: true };
    }
  };

  // Blog, Etkinlik ve Dergi sayfalarında otomatik geçmiş kaydı
  function autoLogPageHistory() {
    const path = window.location.pathname.toLowerCase();
    const fullSlug = window.location.pathname + window.location.search;
    const cleanTitle = document.title.split("|")[0].split("-")[0].trim() || document.title;

    const isArchive =
      path === "/blog/" ||
      path === "/blog/index.html" ||
      path === "/etkinlikler/" ||
      path === "/etkinlikler/index.html" ||
      path === "/kurslar/" ||
      path === "/kurslar/index.html";

    if (isArchive) return;

    if (path.startsWith("/blog/")) {
      window.BTUTracker.logHistory("blog", fullSlug, cleanTitle);
    } else if (path.startsWith("/etkinlikler/")) {
      window.BTUTracker.logHistory("etkinlik", fullSlug, cleanTitle);
    } else if (path.includes("pdf-viewer.html") || path.includes("dergilik.html")) {
      window.BTUTracker.logHistory("dergi", fullSlug, cleanTitle);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", autoLogPageHistory);
  } else {
    autoLogPageHistory();
  }
})();

// ==========================================================================
// BTÜ GEÇERKEN - BLOG, ETKİNLİK & FİLİSTİN SEÇKİSİ POPUP AI ASİSTANI
// ==========================================================================
(function() {
  function initPopupEmbedAI() {
    const rawPath = window.location.pathname.toLowerCase();
    const fileName = rawPath.substring(rawPath.lastIndexOf('/') + 1);
    const isFilistinPage = rawPath.includes("filistin-oneri");

    // Ana sayfalar ve liste arşivlerinde popup asistanı gizle
    const isArchiveIndex = (rawPath === "/etkinlikler/" || rawPath === "/etkinlikler/index.html" ||
                            rawPath === "/blog/" || rawPath === "/blog/index.html");

    const isExcluded = rawPath === "" ||
                       rawPath === "/" ||
                       isArchiveIndex ||
                       fileName === "" ||
                       fileName === "index.html" ||
                       fileName === "katilim.html" ||
                       fileName === "yasal-uyari.html" ||
                       fileName === "404.html" ||
                       fileName === "dergilik.html" ||
                       fileName === "pdf-viewer.html" ||
                       fileName === "ekibimiz.html" ||
                       document.querySelector(".hero") !== null ||
                       document.getElementById("aiWidgetToggle") !== null;

    if (isExcluded) return;
    if (document.getElementById("btu-ai-popup-wrap")) return;

    if (!document.getElementById("embed-ai-popup-css")) {
      const styleEl = document.createElement("style");
      styleEl.id = "embed-ai-popup-css";
      styleEl.textContent = `
        .btu-page-ai-trigger-bar {
          position: fixed;
          bottom: 24px;
          right: 24px;
          display: flex;
          align-items: center;
          gap: 8px;
          z-index: 9998;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(8px);
          padding: 6px 10px;
          border-radius: 50px;
          border: 1.5px solid rgba(0, 155, 119, 0.3);
          box-shadow: 0 8px 30px rgba(0, 35, 102, 0.15);
        }
        .btu-trigger-btn {
          border: none;
          outline: none;
          cursor: pointer;
          font-family: 'Syne', sans-serif;
          font-size: 12.5px;
          font-weight: 700;
          padding: 8px 14px;
          border-radius: 50px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: all 0.2s ease;
        }
        .btn-trigger-sum {
          background: linear-gradient(135deg, #009B77, #002366);
          color: #ffffff;
        }
        .btn-trigger-chat {
          background: rgba(0, 155, 119, 0.08);
          color: #002366;
          border: 1px solid rgba(0, 155, 119, 0.2);
        }
        .btu-page-ai-popup {
          position: fixed;
          bottom: 84px;
          right: 24px;
          width: 380px;
          max-width: calc(100vw - 32px);
          height: 520px;
          max-height: calc(100vh - 110px);
          background: #ffffff;
          border-radius: 20px;
          border: 1.5px solid rgba(0, 155, 119, 0.3);
          box-shadow: 0 20px 45px rgba(0, 35, 102, 0.22);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          z-index: 9999;
          opacity: 0;
          transform: translateY(20px) scale(0.96);
          pointer-events: none;
          transition: all 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.2);
          font-family: 'Noto Serif TR', serif;
        }
        .btu-page-ai-popup.open {
          opacity: 1;
          transform: translateY(0) scale(1);
          pointer-events: auto;
        }
        .popup-ai-header {
          background: linear-gradient(135deg, #009B77, #002366);
          color: #ffffff;
          padding: 12px 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .popup-ai-messages {
          flex: 1;
          overflow-y: auto;
          padding: 16px;
          background: #faf8f5;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .pop-msg {
          max-width: 88%;
          padding: 10px 14px;
          border-radius: 14px;
          font-size: 13.5px;
          line-height: 1.55;
          white-space: pre-line;
        }
        .pop-bot {
          align-self: flex-start;
          background: #ffffff;
          color: #111a16;
          border: 1px solid rgba(0, 155, 119, 0.18);
          border-left: 3.5px solid #009B77;
        }
        .pop-user {
          align-self: flex-end;
          background: #009B77;
          color: #ffffff;
        }
        .pop-curator-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 8px;
        }
        .pop-chip-btn {
          background: #faf8f5;
          border: 1px solid rgba(0, 155, 119, 0.3);
          color: #002366;
          font-family: 'Syne', sans-serif;
          font-size: 11px;
          font-weight: 700;
          padding: 5px 10px;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.18s ease;
        }
        .pop-chip-btn:hover,
        .pop-chip-btn.active {
          background: #009B77;
          color: #ffffff;
          border-color: #009B77;
        }
        .popup-ai-footer {
          padding: 10px 14px;
          background: #ffffff;
          border-top: 1px solid rgba(0, 155, 119, 0.15);
          display: flex;
          gap: 8px;
        }
        .popup-ai-footer input {
          flex: 1;
          border: 1px solid rgba(0, 155, 119, 0.25);
          border-radius: 25px;
          padding: 8px 14px;
          font-size: 13.5px;
          outline: none;
        }
        .popup-ai-footer button {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #009B77;
          border: none;
          color: #ffffff;
          cursor: pointer;
        }
      `;
      document.head.appendChild(styleEl);
    }

    const wrapEl = document.createElement("div");
    wrapEl.id = "btu-ai-popup-wrap";

    const triggerButtonsHTML = isFilistinPage
      ? `<button type="button" class="btu-trigger-btn btn-trigger-sum" id="btnPageSumTrigger">
           <i class="fa-solid fa-wand-magic-sparkles"></i> Bana Ne Önerirsin?
         </button>`
      : `<button type="button" class="btu-trigger-btn btn-trigger-sum" id="btnPageSumTrigger">
           <i class="fa-solid fa-bolt"></i> Sayfayı Özetle
         </button>
         <button type="button" class="btu-trigger-btn btn-trigger-chat" id="btnPageChatTrigger">
           <i class="fa-solid fa-comment-dots"></i> Soru Sor
         </button>`;

    const initialBotGreeting = isFilistinPage
      ? "Merhaba! Vaktine ve ilgi alanına göre seçkiden tek bir eser önerebilirim. Aşağıdan seçim yapabilir veya kısaca yazabilirsin:"
      : "Merhaba! Bu sayfa içeriği hakkında sorularınızı yanıtlayabilir veya detayları sizin için özetleyebilirim.";

    wrapEl.innerHTML = `
      <div class="btu-page-ai-trigger-bar">
        ${triggerButtonsHTML}
      </div>
      <div class="btu-page-ai-popup" id="btuPageAiPopup">
        <div class="popup-ai-header">
          <div style="display:flex;align-items:center;gap:10px;">
            <img src="/favicon.ico" style="width:30px;height:30px;border-radius:50%;background:#fff;padding:2px;">
            <div>
              <h4 style="margin:0;font-size:14px;color:#fff;">BTÜ Geçerken AI</h4>
              <span style="font-size:11px;color:#40E0D0;">${isFilistinPage ? "Hafıza Seçkisi Küratörü" : "Sayfa İçerik Asistanı"}</span>
            </div>
          </div>
          <button type="button" id="btnClosePagePopup" style="background:none;border:none;color:#fff;font-size:16px;cursor:pointer;"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div class="popup-ai-messages" id="popAiMessages">
          <div class="pop-msg pop-bot" id="popInitialMsg">${initialBotGreeting}</div>
        </div>
        <form class="popup-ai-footer" id="popAiForm">
          <input type="text" id="popAiInput" placeholder="${isFilistinPage ? "Örn: Akşam izlemelik bir film..." : "Bu içerik hakkında soru sor..."}" autocomplete="off">
          <button type="submit"><i class="fa-solid fa-paper-plane"></i></button>
        </form>
      </div>
    `;
    document.body.appendChild(wrapEl);

    const popup = document.getElementById("btuPageAiPopup");
    const btnSum = document.getElementById("btnPageSumTrigger");
    const btnChat = document.getElementById("btnPageChatTrigger");
    const btnClose = document.getElementById("btnClosePagePopup");
    const messagesBox = document.getElementById("popAiMessages");
    const form = document.getElementById("popAiForm");
    const input = document.getElementById("popAiInput");

    const DIFY_API_URL = "/api/dify/chat-messages";
    let conversationId = null;
    let isSummarizedOnce = false;
    let chosenFormat = "";
    let chosenTheme = "";

    const fallbackGuestId = "web_guest_" + (sessionStorage.getItem("btu_ai_uid") || (() => {
      const uid = Math.random().toString(36).substring(2, 10);
      sessionStorage.setItem("btu_ai_uid", uid);
      return uid;
    })());

    let sessionUserId = fallbackGuestId;

    window.BTUGetUser().then(user => {
      if (user && user.id) {
        sessionUserId = "btu_user_" + user.id;
      }
    });

    function getCurrentTurkeyTime() {
      return new Date().toLocaleString("tr-TR", {
        timeZone: "Europe/Istanbul",
        dateStyle: "full",
        timeStyle: "short"
      });
    }

    if (btnChat) {
      btnChat.addEventListener("click", () => { popup.classList.add("open"); input.focus(); });
    }
    btnClose.addEventListener("click", () => { popup.classList.remove("open"); });

    function appendMsg(text, sender) {
      const div = document.createElement("div");
      div.className = `pop-msg ${sender === "user" ? "pop-user" : "pop-bot"}`;
      div.innerHTML = text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
      messagesBox.appendChild(div);
      messagesBox.scrollTop = messagesBox.scrollHeight;
      return div;
    }

    if (isFilistinPage) {
      const initMsg = document.getElementById("popInitialMsg");
      if (initMsg) {
        const selectorWrap = document.createElement("div");
        selectorWrap.style.marginTop = "10px";
        selectorWrap.innerHTML = `
          <div style="font-family:'Syne',sans-serif;font-size:11px;font-weight:700;color:#002366;margin-bottom:4px;">1. Vaktin neye uygun?</div>
          <div class="pop-curator-chips" id="popFormatChips">
            <button type="button" class="pop-chip-btn" data-val="Okumalık (Makale veya kitap)">📖 Okumalık</button>
            <button type="button" class="pop-chip-btn" data-val="İzlemelik (Film, belgesel veya dizi)">🎬 İzlemelik</button>
            <button type="button" class="pop-chip-btn" data-val="Dinlemelik / Kısa video (Podcast / YouTube)">🎧 Dinlemelik / Kısa</button>
          </div>
          <div style="font-family:'Syne',sans-serif;font-size:11px;font-weight:700;color:#002366;margin:10px 0 4px;">2. Hangi odak ilgini çeker?</div>
          <div class="pop-curator-chips" id="popThemeChips">
            <button type="button" class="pop-chip-btn" data-val="Tarihsel arka plan">🏛️ Tarih</button>
            <button type="button" class="pop-chip-btn" data-val="İnsan hikâyesi ve tanıklık">❤️ İnsan Hikâyesi</button>
            <button type="button" class="pop-chip-btn" data-val="Medya ve sistem eleştirisi">📰 Medya Eleştirisi</button>
          </div>
        `;
        initMsg.appendChild(selectorWrap);

        selectorWrap.querySelectorAll("#popFormatChips .pop-chip-btn").forEach(btn => {
          btn.addEventListener("click", () => {
            selectorWrap.querySelectorAll("#popFormatChips .pop-chip-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            chosenFormat = btn.dataset.val;
            triggerCuratorSelection();
          });
        });

        selectorWrap.querySelectorAll("#popThemeChips .pop-chip-btn").forEach(btn => {
          btn.addEventListener("click", () => {
            selectorWrap.querySelectorAll("#popThemeChips .pop-chip-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            chosenTheme = btn.dataset.val;
            triggerCuratorSelection();
          });
        });
      }
    }

    async function triggerCuratorSelection() {
      if (!chosenFormat || !chosenTheme) return;
      const userSummary = `${chosenFormat} • ${chosenTheme}`;
      appendMsg(userSummary, "user");
      const loading = appendMsg("Seçkideki eserler inceleniyor...", "bot");

      try {
        const answer = await askPageAI(`Tercihim: ${userSummary}. Bana seçkiden tek bir eser öner.`, true);
        loading.remove();
        appendMsg(answer, "bot");
      } catch (err) {
        loading.remove();
        appendMsg("⚠️ Yapay zekâ servisimizde anlık yoğunluk yaşanıyor. Lütfen tekrar deneyin.", "bot");
      }
    }

    async function askPageAI(userQuery, isInitial = false) {
      const nowStr = getCurrentTurkeyTime();
      const pageTitle = document.title || "";
      const contentElem = document.querySelector(".post-article") ||
                          document.querySelector(".event-main-content") ||
                          document.querySelector("article") ||
                          document.body;
      const pageText = contentElem.innerText.replace(/\s+/g, " ").slice(0, 3800);

      let promptPayload = userQuery;
      if (isInitial || !conversationId) {
        if (isFilistinPage) {
          promptPayload = `[ROL TALİMATI]: Sen BTÜ Geçerken'in Filistin Hafıza Seçkisi küratörüsün. Kullanıcının zaman/format (okumalık makale/kitap, izlemelik film/belgesel/dizi veya dinlemelik içerik) ve tema tercihine göre SADECE aşağıdaki seçkide yer alan eserlerden 1 tanesini öner. Eserin sonunu veya kritik detaylarını (spoiler) kesinlikle verme; 2 kısa cümleyle tanıtıp merak uyandıran tek bir soru sor.\n\n[SEÇKİ İÇERİĞİ]:\n${pageText}\n\n[KULLANICI TERCİHİ]:\n${userQuery}`;
        } else {
          promptPayload = `[SİSTEM ZAMANI: ${nowStr}]\n[SAYFA BAĞLAMI]:\nBaşlık: ${pageTitle}\nİçerik: ${pageText}\n\n[KULLANICI SORUSU]:\n${userQuery}`;
        }
      }

      const payload = {
        inputs: {
          current_time: nowStr
        },
        query: promptPayload,
        response_mode: "blocking",
        user: sessionUserId
      };

      if (conversationId) payload.conversation_id = conversationId;

      const res = await fetch(DIFY_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const rawText = await res.text();

      let data;
      try {
        data = JSON.parse(rawText);
      } catch (err) {
        throw new Error(`Sunucu HTML sayfası döndü (HTTP ${res.status}). Proxy adresi bulunamadı.`);
      }

      if (!res.ok) {
        if (data.message && data.message.includes("Conversation Not Exists") && conversationId) {
          conversationId = null;
          return askPageAI(userQuery, false);
        }
        throw new Error(data.message || `Sunucu Hatası (${res.status})`);
      }

      if (data.conversation_id) conversationId = data.conversation_id;

      const outputText = data.answer ||
                         (data.data && data.data.outputs && (data.data.outputs.answer || data.data.outputs.text || data.data.outputs.result)) ||
                         "";

      return outputText || "Cevap üretilemedi.";
    }

    btnSum.addEventListener("click", async () => {
      popup.classList.add("open");

      if (isFilistinPage) {
        input.focus();
        return;
      }

      if (isSummarizedOnce) return;

      appendMsg("Bu sayfadaki içeriği benim için özetler misin?", "user");
      const loading = appendMsg("Sayfa inceleniyor, özet hazırlanıyor...", "bot");

      try {
        const answer = await askPageAI("Lütfen bu sayfadaki içeriği 3-4 maddede; ana fikri ve önemli noktaları belirterek akıcı bir dille özetle.", true);
        loading.remove();
        appendMsg(answer, "bot");
        isSummarizedOnce = true;
      } catch (err) {
        console.error("Özetleme Hatası:", err);
        loading.remove();
        appendMsg("⚠️ Yapay zekâ servisimizde anlık yoğunluk yaşanıyor. Lütfen birkaç saniye bekleyip tekrar deneyin.", "bot");
      }
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;

      appendMsg(val, "user");
      input.value = "";
      const loading = appendMsg("İnceleniyor...", "bot");

      try {
        const answer = await askPageAI(val);
        loading.remove();
        appendMsg(answer, "bot");
      } catch (err) {
        console.error("Sayfa AI Hatası:", err);
        loading.remove();
        appendMsg("⚠️ Yapay zekâ servisimizde anlık yoğunluk yaşanıyor. Lütfen birkaç saniye bekleyip mesajınızı tekrar gönderin.", "bot");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPopupEmbedAI);
  } else {
    initPopupEmbedAI();
  }
})();