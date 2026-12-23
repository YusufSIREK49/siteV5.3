// ==========================================================================
// BTÜ GEÇERKEN - KURSLAR MODÜLÜ BETİĞİ (ÇOKLU KURS + GHOST ADMIN DESTEKLİ)
// ==========================================================================
const GHOST_ADMIN_EMAILS = ["yusufaasirek@gmail.com"];

window.isBTUGhostAdmin = async function () {
  try {
    const sb =
      window.BTUSupabase ||
      window.supabaseClient ||
      (window.BTUTracker && window.BTUTracker.supabase);

    if (sb && sb.auth) {
      const { data } = await sb.auth.getUser();
      const authUser = data && data.user;
      if (authUser && authUser.app_metadata && authUser.app_metadata.ghost_admin === true) {
        return true;
      }
      const authEmail = authUser && authUser.email ? authUser.email.trim().toLowerCase() : "";
      if (authEmail && GHOST_ADMIN_EMAILS.includes(authEmail)) {
        return true;
      }
    }

    if (typeof window.BTUGetUser === "function") {
      const user = await window.BTUGetUser();
      if (user && user.app_metadata && user.app_metadata.ghost_admin === true) {
        return true;
      }
      const userEmail = user && user.email ? user.email.trim().toLowerCase() : "";
      if (userEmail && GHOST_ADMIN_EMAILS.includes(userEmail)) {
        return true;
      }
    }

    return false;
  } catch (_) {
    return false;
  }
};

document.addEventListener("DOMContentLoaded", async () => {
  const COURSE_CONFIG = {
    "dinim-islam": {
      title: "Dinim İslam (1–4. Kur)",
      totalByKur: { 1: 6, 2: 5, 3: 7, 4: 6 },
      totalAll: 24
    },
    "siyer-i-nebi": {
      title: "Siyer-i Nebî (1–2. Kur)",
      totalByKur: { 1: 12, 2: 14 },
      totalAll: 26
    },
    "web-arayuz": {
      title: "Web Arayüz Programlama (1–2. Kur)",
      totalByKur: { 1: 4, 2: 4 },
      totalAll: 8
    }
  };

  // 1. Akordiyon: Aynı anda tek bir kur açık kalsın
  const kurItems = document.querySelectorAll(".kur-acc-item");
  kurItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (item.open) {
        kurItems.forEach((other) => {
          if (other !== item) other.open = false;
        });
      }
    });
  });

  // 2. Ghost Admin kontrolü: index sayfalarındaki tüm arayüz kilitlerini aç
  const isAdmin = await window.isBTUGhostAdmin();
  if (isAdmin) {
    document.querySelectorAll(".is-locked, .wa-gate-locked").forEach((el) => {
      el.classList.remove("is-locked", "wa-gate-locked");
      const lockIcon = el.querySelector(".fa-lock");
      if (lockIcon) {
        lockIcon.classList.remove("fa-lock");
        lockIcon.classList.add("fa-arrow-right");
      }
    });
    const kur2Acc = document.getElementById("kur2Accordion");
    if (kur2Acc) kur2Acc.setAttribute("open", "");
  }

  // 3. Giriş yapmış üye için Supabase üzerinden ilerleme yüzdelerini yükle
  if (!window.BTUGetUser || !window.BTUTracker) return;

  const user = await window.BTUGetUser();
  if (!user || !user.id) return;

  let progressRows = [];
  try {
    progressRows = (await window.BTUTracker.getCourseProgress()) || [];
  } catch (_) {
    progressRows = [];
  }
  if (progressRows.length === 0) return;

  // Kayıtları kurs slug'ına göre grupla
  const statsBySlug = {};
  Object.keys(COURSE_CONFIG).forEach((slug) => {
    const doneCountByKur = {};
    Object.keys(COURSE_CONFIG[slug].totalByKur).forEach((k) => {
      doneCountByKur[k] = 0;
    });
    statsBySlug[slug] = {
      doneSet: new Set(),
      doneCountByKur
    };
  });

  progressRows.forEach((row) => {
    if (!row.completed) return;
    const slug = row.course_slug || "dinim-islam";
    const stat = statsBySlug[slug];
    if (!stat) return;

    let kurId = row.course_id;
    let unitId = row.unit_id;

    // "kur-1/unite-1" gibi birleşik unit_id kayıtlarını destekle
    if (typeof unitId === "string" && unitId.includes("kur-") && unitId.includes("unite-")) {
      const match = unitId.match(/kur-(\d+)\/unite-(\d+)/i);
      if (match) {
        kurId = Number(match[1]);
        unitId = Number(match[2]);
      }
    }

    // Ara sınav ve final gibi ünite dışı kayıtları ünite sayısına dahil etme
    if (stat.doneCountByKur[kurId] === undefined) return;

    const key = `${kurId}-${unitId}`;
    if (stat.doneSet.has(key)) return;
    stat.doneSet.add(key);

    stat.doneCountByKur[kurId]++;
  });

  // 4. kurslar/index.html içindeki tüm kurs kartlarının çubuklarını güncelle
  Object.keys(COURSE_CONFIG).forEach((slug) => {
    const cfg = COURSE_CONFIG[slug];
    const stat = statsBySlug[slug];
    const totalDone = Object.values(stat.doneCountByKur).reduce((a, b) => a + b, 0);
    const overallPct = Math.round((totalDone / cfg.totalAll) * 100);

    const cardFill = document.querySelector(`[data-course-fill="${slug}"]`);
    const cardText = document.querySelector(`[data-course-text="${slug}"]`);
    if (cardFill) cardFill.style.width = `${overallPct}%`;
    if (cardText) {
      cardText.textContent = `${totalDone}/${cfg.totalAll} ünite tamamlandı (%${overallPct})`;
    }
  });

  // 5. Aktif kurs ana sayfasındaki özet ve üniteleri güncelle
  const activeSlug =
    document.body.dataset.courseSlug ||
    document.querySelector("[data-course-slug]")?.dataset.courseSlug ||
    "dinim-islam";

  const activeCfg = COURSE_CONFIG[activeSlug];
  const activeStat = statsBySlug[activeSlug];
  if (!activeCfg || !activeStat) return;

  const activeTotalDone = Object.values(activeStat.doneCountByKur).reduce((a, b) => a + b, 0);
  const activeOverallPct = Math.round((activeTotalDone / activeCfg.totalAll) * 100);

  const overallFill = document.getElementById("overallCourseFill");
  const overallText = document.getElementById("overallCourseText");
  if (overallFill) overallFill.style.width = `${activeOverallPct}%`;
  if (overallText) {
    overallText.textContent = `%${activeOverallPct} (${activeTotalDone}/${activeCfg.totalAll})`;
  }

  Object.keys(activeCfg.totalByKur).forEach((kurNo) => {
    const done = activeStat.doneCountByKur[kurNo] || 0;
    const total = activeCfg.totalByKur[kurNo];
    const pct = Math.round((done / total) * 100);
    const pill = document.querySelector(`[data-kur-pct="${kurNo}"]`);
    if (pill) {
      pill.textContent = `%${pct} (${done}/${total})`;
    }
  });

  document.querySelectorAll(".unit-card-link[data-kur][data-unite]").forEach((link) => {
    const key = `${link.dataset.kur}-${link.dataset.unite}`;
    if (activeStat.doneSet.has(key)) {
      link.classList.add("completed");
      const numEl = link.querySelector(".unit-num");
      if (numEl) numEl.innerHTML = '<i class="fa-solid fa-check"></i>';
    }
  });
});