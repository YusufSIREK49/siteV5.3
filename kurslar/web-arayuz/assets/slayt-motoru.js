(function () {
  "use strict";

  const COURSE_SLUG = "web-arayuz";

  function storageKey(data) {
    return `wa_progress_${data.id}`;
  }

  function loadState(data) {
    try {
      const raw = localStorage.getItem(storageKey(data));
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          current: Math.min(Math.max(Number(parsed.current) || 0, 0), data.slides.length - 1),
          completed: Array.isArray(parsed.completed) ? parsed.completed : []
        };
      }
    } catch (e) {}
    return { current: 0, completed: [] };
  }

  function saveState(data, state) {
    try {
      localStorage.setItem(storageKey(data), JSON.stringify(state));
    } catch (e) {}
  }

  async function saveUnitToSupabase(data) {
    try {
      localStorage.setItem(`wa_unit_done_${data.id}`, "true");
    } catch (e) {}

    const unitKey = `${data.kur}/${data.id}`;
    try {
      if (window.btuCourseProgress && typeof window.btuCourseProgress.markCompleted === "function") {
        await window.btuCourseProgress.markCompleted(COURSE_SLUG, unitKey);
        return;
      }
      if (window.supabaseClient) {
        const { data: userRes } = await window.supabaseClient.auth.getUser();
        const user = userRes && userRes.user;
        if (!user) return;
        await window.supabaseClient.from("course_progress").upsert({
          user_id: user.id,
          course_slug: COURSE_SLUG,
          unit_id: unitKey,
          completed: true,
          completed_at: new Date().toISOString()
        }, { onConflict: "user_id,course_slug,unit_id" });
      }
    } catch (err) {
      console.warn("İlerleme Supabase'e yazılamadı:", err);
    }
  }

  function init() {
    const root = document.getElementById("wa-slide-app");
    const data = window.BOLUM_DATA;
    const motor = window.PRATIK_MOTORU;

    if (!root || !data || !motor || !Array.isArray(data.slides) || data.slides.length === 0) {
      return;
    }

    const state = loadState(data);
    let cleanupFn = null;

    root.innerHTML = `
      <div class="wa-topbar">
        <div class="wa-topbar-info">
          <span class="wa-unit-badge" id="wa-unit-badge"></span>
          <h1 class="wa-unit-title" id="wa-unit-title"></h1>
        </div>
        <div class="wa-progress-meta" id="wa-progress-meta"></div>
      </div>
      <div class="wa-progress-track">
        <div class="wa-progress-fill" id="wa-progress-fill"></div>
      </div>
      <div class="wa-slide-dots" id="wa-slide-dots"></div>
      <section class="wa-slide-card">
        <div class="wa-slide-header">
          <h2 class="wa-slide-title" id="wa-slide-title"></h2>
          <span class="wa-type-pill" id="wa-type-pill"></span>
        </div>
        <div class="wa-slide-body" id="wa-slide-body"></div>
      </section>
      <nav class="wa-nav">
        <button type="button" class="wa-btn wa-btn-outline" id="wa-prev-btn">Önceki Slayt</button>
        <span class="wa-lock-note" id="wa-lock-note"></span>
        <button type="button" class="wa-btn wa-btn-primary" id="wa-next-btn">Sonraki Slayt</button>
      </nav>
    `;

    const badgeEl = document.getElementById("wa-unit-badge");
    const titleEl = document.getElementById("wa-unit-title");
    const metaEl = document.getElementById("wa-progress-meta");
    const fillEl = document.getElementById("wa-progress-fill");
    const dotsEl = document.getElementById("wa-slide-dots");
    const slideTitleEl = document.getElementById("wa-slide-title");
    const typePillEl = document.getElementById("wa-type-pill");
    const bodyEl = document.getElementById("wa-slide-body");
    const prevBtn = document.getElementById("wa-prev-btn");
    const nextBtn = document.getElementById("wa-next-btn");
    const lockNoteEl = document.getElementById("wa-lock-note");

    badgeEl.textContent = data.badge || (data.kur === "kur-2" ? "Kur 2 • Programlama" : "Kur 1 • Tasarım");
    titleEl.textContent = data.title || "Web Arayüz Programlama";

    function isSlideDone(index) {
      return state.completed.indexOf(index) !== -1;
    }

    function markSlideDone(index) {
      if (!isSlideDone(index)) {
        state.completed.push(index);
        saveState(data, state);
      }
      updateChrome();
    }

    function canAccess(targetIndex) {
      for (let i = 0; i < targetIndex; i++) {
        if (motor.isRequired(data.slides[i].type) && !isSlideDone(i)) {
          return false;
        }
      }
      return true;
    }

    function updateChrome() {
      const total = data.slides.length;
      const idx = state.current;
      const slide = data.slides[idx];
      const required = motor.isRequired(slide.type);
      const done = isSlideDone(idx);

      metaEl.textContent = `${idx + 1} / ${total}`;
      fillEl.style.width = `${Math.round(((idx + 1) / total) * 100)}%`;

      dotsEl.innerHTML = "";
      data.slides.forEach(function (_, i) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "wa-dot";
        dot.textContent = String(i + 1);
        const accessible = canAccess(i);
        if (i === idx) dot.classList.add("is-active");
        else if (isSlideDone(i)) dot.classList.add("is-done");
        if (!accessible) {
          dot.classList.add("is-locked");
          dot.disabled = true;
        } else {
          dot.addEventListener("click", function () {
            goTo(i);
          });
        }
        dotsEl.appendChild(dot);
      });

      prevBtn.disabled = idx === 0;
      const blocked = required && !done;
      nextBtn.disabled = blocked;
      nextBtn.textContent = idx === total - 1 ? "Üniteyi Tamamla" : "Sonraki Slayt";
      lockNoteEl.textContent = blocked ? "Devam etmek için pratiği tamamlamalısın." : "";
    }

    function goTo(index) {
      if (index < 0 || index >= data.slides.length) return;
      if (!canAccess(index)) return;

      if (typeof cleanupFn === "function") {
        cleanupFn();
        cleanupFn = null;
      }

      state.current = index;
      saveState(data, state);

      const slide = data.slides[index];
      const required = motor.isRequired(slide.type);

      slideTitleEl.textContent = slide.title || "";
      typePillEl.textContent = motor.typeLabels[slide.type] || slide.type;
      typePillEl.className = "wa-type-pill" + (required ? " is-required" : "");

      motor.render(slide, bodyEl, {
        isDone: isSlideDone(index),
        onComplete: function () {
          markSlideDone(index);
        },
        onCleanup: function (fn) {
          cleanupFn = fn;
        }
      });

      if (!required && !isSlideDone(index)) {
        markSlideDone(index);
      } else {
        updateChrome();
      }

      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    prevBtn.addEventListener("click", function () {
      goTo(state.current - 1);
    });

    nextBtn.addEventListener("click", async function () {
      const idx = state.current;
      const slide = data.slides[idx];
      if (motor.isRequired(slide.type) && !isSlideDone(idx)) return;

      if (idx < data.slides.length - 1) {
        goTo(idx + 1);
      } else {
        markSlideDone(idx);
        nextBtn.disabled = true;
        nextBtn.textContent = "Kaydediliyor...";
        await saveUnitToSupabase(data);
        if (data.nextUrl) {
          window.location.href = data.nextUrl;
        } else {
          nextBtn.textContent = "Tamamlandı";
        }
      }
    });

    document.addEventListener("keydown", function (ev) {
      const tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || (ev.target && ev.target.isContentEditable)) {
        return;
      }
      if (ev.key === "ArrowRight" && !nextBtn.disabled) {
        nextBtn.click();
      } else if (ev.key === "ArrowLeft" && !prevBtn.disabled) {
        prevBtn.click();
      }
    });

    goTo(state.current);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();