document.addEventListener("DOMContentLoaded", function () {
  const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbz6xQI_cri1t4qhKOCMMmtLmKD1zhexcFgSp_ChKcSHG8MYETRcZKwyx3BpVH1kZc6Arg/exec";
  const CACHE_KEY = "btu_filistin_tv_cache_v1";

  const heroEl = document.getElementById("netflixHero");
  const heroContentEl = document.getElementById("heroContent");
  const contentArea = document.getElementById("contentArea");
  const searchInput = document.getElementById("oneriSearchInput");
  const filterBtns = document.querySelectorAll("#categoryFilters .pill-btn");

  const videoModal = document.getElementById("videoModal");
  const videoModalContent = document.getElementById("videoModalContent");

  const modal = document.getElementById("oneriModal");
  const btnOpenModal = document.getElementById("btnOpenOneriModal");
  const btnCloseModal = document.getElementById("btnCloseOneriModal");
  const btnCancelModal = document.getElementById("btnCancelOneriModal");
  const oneriForm = document.getElementById("oneriForm");
  const feedbackEl = document.getElementById("formFeedback");
  const btnSubmit = document.getElementById("btnSubmitOneri");

  const CATEGORIES = [
    { key: "Kitap", title: "Kitaplar" },
    { key: "Belgesel", title: "Belgeseller" },
    { key: "Film", title: "Filmler" },
    { key: "Dizi", title: "Diziler" },
    { key: "Makale", title: "Makaleler" },
    { key: "Podcast", title: "Podcastler" }
  ];

  let allItems = [];
  let activeCategory = "Tümü";
  let activeUser = null;
  let savedSlugs = new Set();

  function requireLogin() {
    if (typeof window.BTURequireLogin === "function") {
      window.BTURequireLogin(window.location.href);
    } else {
      window.location.href = `https://account.btugecerken.com/login?returnTo=${encodeURIComponent(window.location.href)}`;
    }
  }

  async function initAccount() {
    if (typeof window.BTUGetUser !== "function") return;
    activeUser = await window.BTUGetUser();
    if (activeUser && window.BTUAuth && window.BTUAuth.client) {
      // Öneri formunda ad ve iletişim alanlarını otomatik doldur
      const onerenInput = document.getElementById("oneriOneren");
      const iletisimInput = document.getElementById("oneriIletisim");
      if (onerenInput && !onerenInput.value) onerenInput.value = activeUser.display_name || activeUser.username;
      if (iletisimInput && !iletisimInput.value) iletisimInput.value = activeUser.email || "";

      // Kullanıcının Filistin listesini Supabase'den çek
      try {
        const { data } = await window.BTUAuth.client
          .from("bookmarks")
          .select("target_id")
          .eq("user_id", activeUser.id)
          .eq("target_type", "filistin");
        if (Array.isArray(data)) {
          savedSlugs = new Set(data.map((row) => row.target_id));
        }
      } catch (err) {
        console.warn("Filistin listesi yüklenemedi:", err);
      }
    }
  }

  async function toggleBookmark(slug, btnEl) {
    if (!activeUser || !window.BTUAuth || !window.BTUAuth.client) {
      requireLogin();
      return;
    }

    const sb = window.BTUAuth.client;
    const isSaved = savedSlugs.has(slug);
    if (btnEl) btnEl.disabled = true;

    try {
      if (isSaved) {
        const { error } = await sb
          .from("bookmarks")
          .delete()
          .eq("user_id", activeUser.id)
          .eq("target_type", "filistin")
          .eq("target_id", slug);
        if (!error) savedSlugs.delete(slug);
      } else {
        const { error } = await sb.from("bookmarks").insert({
          user_id: activeUser.id,
          target_type: "filistin",
          target_id: slug
        });
        if (!error) savedSlugs.add(slug);
      }

      if (btnEl) {
        const nowSaved = savedSlugs.has(slug);
        btnEl.classList.toggle("liked", nowSaved);
        btnEl.innerHTML = `<i class="fa-${nowSaved ? "solid" : "regular"} fa-bookmark"></i> ${nowSaved ? "Listemde" : "Listeme Ekle"}`;
      }
    } catch (err) {
      console.error("Listeye ekleme hatası:", err);
    } finally {
      if (btnEl) btnEl.disabled = false;
    }
  }

  function escapeHTML(str) {
    if (!str) return "";
    const div = document.createElement("div");
    div.textContent = String(str);
    return div.innerHTML;
  }

  function slugify(str) {
    return String(str || "")
      .toLocaleLowerCase("tr-TR")
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ş/g, "s")
      .replace(/ı/g, "i")
      .replace(/ö/g, "o")
      .replace(/ç/g, "c")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function getUserToken() {
    if (activeUser && activeUser.id) return "btu_" + activeUser.id;
    let t = localStorage.getItem("btu_filistin_user_token");
    if (!t) {
      t = "tk_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 10);
      localStorage.setItem("btu_filistin_user_token", t);
    }
    return t;
  }

  function getLikedTitles() {
    try {
      return JSON.parse(localStorage.getItem("btu_filistin_likes") || "[]");
    } catch {
      return [];
    }
  }

  function toggleLikedTitle(title) {
    const likes = getLikedTitles();
    const idx = likes.indexOf(title);
    let liked = false;
    if (idx === -1) {
      likes.push(title);
      liked = true;
    } else {
      likes.splice(idx, 1);
    }
    localStorage.setItem("btu_filistin_likes", JSON.stringify(likes));
    return liked;
  }

  function getMyComments() {
    try {
      return JSON.parse(localStorage.getItem("btu_filistin_my_comments") || "[]");
    } catch {
      return [];
    }
  }

  function addMyComment(baslik, yorum) {
    const list = getMyComments();
    list.push({ baslik, yorum });
    localStorage.setItem("btu_filistin_my_comments", JSON.stringify(list));
  }

  function extractYouTubeId(url) {
    if (!url) return null;
    const m = String(url).match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return m ? m[1] : null;
  }

  function getMedia(item) {
    let link = (item.link || item.medyaLinki || "").trim();
    if (!link && item.aciklama) {
      const urlMatch = item.aciklama.match(/https?:\/\/[^\s)]+/);
      if (urlMatch) link = urlMatch[0];
    }
    const ytId = extractYouTubeId(link);
    let cover = (item.kapak || item.kapakGorseli || "").trim();
    if (!cover && ytId) cover = "https://img.youtube.com/vi/" + ytId + "/hqdefault.jpg";
    return { link, ytId, cover };
  }

  // 1. ÜST HERO BILLBOARD RENDER
  function renderHero(items) {
    if (!heroEl || !heroContentEl || !items.length) return;
    const editorPicks = items.filter((i) => (i.oneren || "").toLocaleLowerCase("tr-TR").includes("btü geçerken"));
    const featured = editorPicks[0] || [...items].sort((a, b) => (b.begeni || 0) - (a.begeni || 0))[0];
    const media = getMedia(featured);

    heroEl.style.backgroundImage = media.cover ? `url('${media.cover}')` : "none";

    heroContentEl.innerHTML = `
      <div class="hero-badge-pill"><i class="fa-solid fa-star"></i> Editörün Öne Çıkardığı</div>
      <h1 class="hero-title">${escapeHTML(featured.baslik)}</h1>
      <div class="hero-meta-line">${escapeHTML(featured.tur)} • ${escapeHTML(featured.yonetmenYazar)}${featured.kunye ? " • " + escapeHTML(featured.kunye) : ""}</div>
      <p class="hero-desc">${escapeHTML(featured.aciklama)}</p>
      <div class="hero-buttons">
        <button type="button" class="nfx-btn-play" id="btnHeroPlay">
          <i class="fa-solid ${media.ytId ? "fa-play" : "fa-book-open"}"></i> ${media.ytId ? "Fragmanı İzle" : "Eseri İncele"}
        </button>
        <button type="button" class="nfx-btn-info" id="btnHeroInfo">
          <i class="fa-solid fa-circle-info"></i> Daha Fazla Bilgi & Yorumlar
        </button>
      </div>
    `;

    document.getElementById("btnHeroPlay").addEventListener("click", () => openItemModal(featured));
    document.getElementById("btnHeroInfo").addEventListener("click", () => openItemModal(featured));
  }

  // 2. KART OLUŞTURUCU
  function createCard(item) {
    const media = getMedia(item);
    const commentsCount = Array.isArray(item.yorumlar) ? item.yorumlar.length : 0;
    const isEditor = (item.oneren || "").toLocaleLowerCase("tr-TR").includes("btü geçerken");

    const card = document.createElement("div");
    card.className = "nfx-card" + (media.cover ? " has-img" : "");

    const bgHTML = media.cover
      ? `<img src="${escapeHTML(media.cover)}" alt="${escapeHTML(item.baslik)}" loading="lazy">`
      : `<div class="nfx-card-fallback"></div>`;

    card.innerHTML = `
      ${bgHTML}
      <div class="nfx-card-top">
        <span class="nfx-card-tag">${isEditor ? "★ Editör Seçimi" : escapeHTML(item.tur)}</span>
        <span class="nfx-card-stats"><i class="fa-solid fa-heart" style="color:#dc2626;"></i> ${item.begeni || 0} · <i class="fa-regular fa-comment"></i> ${commentsCount}</span>
      </div>
      <div class="nfx-card-overlay">
        <div class="nfx-card-name">${escapeHTML(item.baslik)}</div>
        <div class="nfx-card-sub">${escapeHTML(item.yonetmenYazar)}${item.kunye ? " • " + escapeHTML(item.kunye) : ""}</div>
      </div>
    `;

    card.addEventListener("click", () => openItemModal(item));
    return card;
  }

  // 3. ŞERİTLERİ & IZGARA GÖRÜNÜMÜNÜ ÇİZ
  function renderRows() {
    if (!contentArea) return;
    const query = (searchInput ? searchInput.value : "").trim().toLocaleLowerCase("tr-TR");

    filterBtns.forEach((btn) => {
      const f = btn.dataset.filter;
      if (f === "Tümü") return;
      const exists = allItems.some((i) => (i.tur || "").toLocaleLowerCase("tr-TR") === f.toLocaleLowerCase("tr-TR"));
      btn.style.display = exists ? "inline-block" : "none";
    });

    contentArea.innerHTML = "";

    if (activeCategory !== "Tümü" || query) {
      const filtered = allItems.filter((item) => {
        const matchCat = activeCategory === "Tümü" || (item.tur || "").toLocaleLowerCase("tr-TR") === activeCategory.toLocaleLowerCase("tr-TR");
        const matchQ =
          !query ||
          (item.baslik || "").toLocaleLowerCase("tr-TR").includes(query) ||
          (item.yonetmenYazar || "").toLocaleLowerCase("tr-TR").includes(query) ||
          (item.aciklama || "").toLocaleLowerCase("tr-TR").includes(query);
        return matchCat && matchQ;
      });

      const title = document.createElement("h2");
      title.className = "nfx-row-title";
      title.textContent = query ? `Arama Sonuçları (${filtered.length})` : `${activeCategory} Seçkisi (${filtered.length})`;
      contentArea.appendChild(title);

      const grid = document.createElement("div");
      grid.className = "grid-view-track";
      filtered.forEach((item) => grid.appendChild(createCard(item)));
      contentArea.appendChild(grid);
      return;
    }

    const editorPicks = allItems.filter((i) => (i.oneren || "").toLocaleLowerCase("tr-TR").includes("btü geçerken"));
    if (editorPicks.length > 0) {
      appendRow("Editörün Seçtikleri", editorPicks, null);
    }

    const firstMissing = CATEGORIES.find((c) => !allItems.some((i) => (i.tur || "").toLocaleLowerCase("tr-TR") === c.key.toLocaleLowerCase("tr-TR")));

    CATEGORIES.forEach((cat, idx) => {
      const list = allItems.filter((i) => (i.tur || "").toLocaleLowerCase("tr-TR") === cat.key.toLocaleLowerCase("tr-TR"));
      if (list.length > 0) {
        appendRow(cat.title, list, idx === 0 && firstMissing ? firstMissing.key : null);
      }
    });
  }

  function appendRow(titleText, items, missingCatForGhost) {
    const section = document.createElement("section");
    section.innerHTML = `<h2 class="nfx-row-title">${escapeHTML(titleText)}</h2>`;
    const track = document.createElement("div");
    track.className = "nfx-cards-track";

    items.forEach((item) => track.appendChild(createCard(item)));

    if (missingCatForGhost) {
      const ghost = document.createElement("div");
      ghost.className = "nfx-ghost-card";
      ghost.innerHTML = `<i class="fa-solid fa-plus" style="font-size:1.3rem;color:var(--emerald);"></i><span>Henüz ${escapeHTML(missingCatForGhost)} yok — ilkini sen ekle</span>`;
      ghost.addEventListener("click", () => {
        if (!activeUser) {
          requireLogin();
          return;
        }
        const sel = document.getElementById("oneriTur");
        if (sel) sel.value = missingCatForGhost;
        if (modal) modal.classList.add("open");
      });
      track.appendChild(ghost);
    }

    section.appendChild(track);
    contentArea.appendChild(section);
  }

  // 4. DETAY, FRAGMAN, BEĞENİ, LİSTE VE YORUM MODALI
  function openItemModal(item) {
    if (!videoModal || !videoModalContent) return;
    const slug = slugify(item.baslik);
    const media = getMedia(item);
    const liked = getLikedTitles().includes(item.baslik);
    const isSaved = savedSlugs.has(slug);
    const comments = Array.isArray(item.yorumlar) ? item.yorumlar : [];
    const shareUrl = window.location.origin + window.location.pathname + "#eser=" + slug;
    const waHref = "https://wa.me/?text=" + encodeURIComponent("BTÜ Geçerken Seçkisi: *" + item.baslik + "*\n" + shareUrl);
    const defaultName = activeUser ? escapeHTML(activeUser.display_name || activeUser.username) : "";

    const playerHTML = media.ytId
      ? `<div class="modal-player-wrapper"><iframe src="https://www.youtube.com/embed/${media.ytId}?autoplay=1&rel=0" allow="autoplay; encrypted-media" allowfullscreen></iframe></div>`
      : media.cover
      ? `<img src="${escapeHTML(media.cover)}" style="width:100%;max-height:280px;object-fit:cover;display:block;">`
      : "";

    const extLinkHTML =
      media.link && !media.ytId
        ? `<a href="${escapeHTML(media.link)}" target="_blank" rel="noopener" class="interact-pill" style="background:var(--emerald);color:#fff;"><i class="fa-solid fa-arrow-up-right-from-square"></i> Kaynağa Git</a>`
        : "";

    videoModalContent.innerHTML = `
      <button type="button" class="modal-close-btn" id="btnCloseVideoModal"><i class="fa-solid fa-xmark"></i></button>
      ${playerHTML}
      <div class="modal-info">
        <span class="nfx-card-tag">${escapeHTML(item.tur)}</span>
        <h3 style="margin-top:8px;">${escapeHTML(item.baslik)}</h3>
        <div style="font-family:'Syne',sans-serif;font-size:0.82rem;font-weight:700;color:var(--emerald-mid);">
          ${escapeHTML(item.yonetmenYazar)}${item.kunye ? " • " + escapeHTML(item.kunye) : ""} • Öneren: ${escapeHTML(item.oneren || "Topluluk Üyesi")}
        </div>
        <p>${escapeHTML(item.aciklama)}</p>

        <div class="modal-interact-row">
          <button type="button" class="interact-pill ${liked ? "liked" : ""}" id="modalLikeBtn">
            <i class="fa-${liked ? "solid" : "regular"} fa-heart"></i> <span id="modalLikeCount">${item.begeni || 0}</span> Beğeni
          </button>
          <button type="button" class="interact-pill ${isSaved ? "liked" : ""}" id="modalBookmarkBtn">
            <i class="fa-${isSaved ? "solid" : "regular"} fa-bookmark"></i> ${isSaved ? "Listemde" : "Listeme Ekle"}
          </button>
          ${extLinkHTML}
          <a href="${waHref}" target="_blank" rel="noopener" class="interact-pill">
            <i class="fa-brands fa-whatsapp"></i> Paylaş
          </a>
        </div>

        <h4 style="font-family:'Syne',sans-serif;font-size:0.9rem;margin:0 0 8px;color:var(--btn-icon);">Topluluk Notları (${comments.length})</h4>
        <div class="comment-chips">
          <button type="button" class="chip-btn" data-txt="📌 Listeme aldım. ">📌 Listeme aldım</button>
          <button type="button" class="chip-btn" data-txt="✅ İzledim/Okudum, en çok şu etkiledi: ">✅ En çok şu etkiledi:</button>
          <button type="button" class="chip-btn" data-txt="🔗 Şuradan ulaşabilirsiniz: ">🔗 Kaynak linki:</button>
        </div>

        <form class="comment-form-grid" id="modalCommentForm">
          <input type="text" id="modalCommentName" placeholder="Adınız / Rumuzunuz (İsteğe bağlı)" maxlength="40" value="${defaultName}">
          <div style="display:flex;gap:8px;">
            <input type="text" id="modalCommentText" placeholder="${activeUser ? "Düşünceni paylaş..." : "Yorum yapmak için giriş yapmalısın..."}" maxlength="500" required style="flex:1;">
            <button type="submit" class="btn-primary" style="padding:8px 16px;">Gönder</button>
          </div>
        </form>

        <div id="modalCommentsList">
          ${
            comments.length === 0
              ? '<div style="font-size:0.82rem;color:var(--muted);">Henüz yorum yok. İlk yorumu sen bırak!</div>'
              : comments
                  .map(
                    (c) =>
                      `<div class="comment-list-item"><strong>${escapeHTML(c.yazan)}</strong> <span style="color:var(--muted);font-size:0.75rem;">${escapeHTML(c.tarih)}</span><div style="margin-top:3px;">${escapeHTML(c.yorum)}</div></div>`
                  )
                  .join("")
          }
        </div>
      </div>
    `;

    videoModal.classList.add("active");
    history.replaceState(null, "", "#eser=" + slug);

    document.getElementById("btnCloseVideoModal").addEventListener("click", closeItemModal);

    const cInput = document.getElementById("modalCommentText");
    videoModalContent.querySelectorAll(".chip-btn").forEach((b) => {
      b.addEventListener("click", () => {
        cInput.value = b.dataset.txt;
        cInput.focus();
      });
    });

    const mBookmarkBtn = document.getElementById("modalBookmarkBtn");
    mBookmarkBtn.addEventListener("click", () => toggleBookmark(slug, mBookmarkBtn));

    const mLikeBtn = document.getElementById("modalLikeBtn");
    mLikeBtn.addEventListener("click", async () => {
      if (!activeUser) {
        requireLogin();
        return;
      }
      const nowLiked = toggleLikedTitle(item.baslik);
      item.begeni = Math.max(0, (item.begeni || 0) + (nowLiked ? 1 : -1));
      mLikeBtn.classList.toggle("liked", nowLiked);
      mLikeBtn.innerHTML = `<i class="fa-${nowLiked ? "solid" : "regular"} fa-heart"></i> <span>${item.begeni}</span> Beğeni`;
      renderRows();
      try {
        await fetch(APPS_SCRIPT_URL, {
          method: "POST",
          redirect: "follow",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ action: nowLiked ? "like" : "unlike", baslik: item.baslik })
        });
      } catch (e) {
        console.error(e);
      }
    });

    document.getElementById("modalCommentForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!activeUser) {
        requireLogin();
        return;
      }
      const yazan =
        document.getElementById("modalCommentName").value.trim() ||
        activeUser.display_name ||
        activeUser.username;
      const yorum = cInput.value.trim();
      if (!yorum) return;
      try {
        const res = await fetch(APPS_SCRIPT_URL, {
          method: "POST",
          redirect: "follow",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ action: "comment", baslik: item.baslik, yazan, yorum, token: getUserToken() })
        });
        const json = await res.json();
        if (json.status === "success" && json.comment) {
          addMyComment(item.baslik, json.comment.yorum);
          if (!Array.isArray(item.yorumlar)) item.yorumlar = [];
          item.yorumlar.unshift(json.comment);
          openItemModal(item);
          renderRows();
        }
      } catch (err) {
        console.error(err);
      }
    });
  }

  function closeItemModal() {
    if (!videoModal || !videoModalContent) return;
    videoModal.classList.remove("active");
    videoModalContent.innerHTML = "";
    if (window.location.hash.startsWith("#eser=")) {
      history.replaceState(null, "", window.location.pathname);
    }
  }

  if (videoModal) {
    videoModal.addEventListener("click", (e) => {
      if (e.target === videoModal) closeItemModal();
    });
  }

  // 5. VERİ ÇEKME (STALE-WHILE-REVALIDATE)
  function applyData(list) {
    allItems = list;
    renderHero(allItems);
    renderRows();
    if (window.location.hash.startsWith("#eser=")) {
      const slug = window.location.hash.replace("#eser=", "");
      const found = allItems.find((i) => slugify(i.baslik) === slug);
      if (found) openItemModal(found);
    }
  }

  async function fetchOneriler() {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) applyData(JSON.parse(cached));
    } catch {}

    try {
      const res = await fetch(APPS_SCRIPT_URL + "?t=" + Date.now(), { method: "GET", redirect: "follow" });
      const json = await res.json();
      if (json.status === "success" && Array.isArray(json.data)) {
        localStorage.setItem(CACHE_KEY, JSON.stringify(json.data));
        applyData(json.data);
      }
    } catch (err) {
      console.error("Veri çekilemedi:", err);
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.filter;
      renderRows();
    });
  });

  if (searchInput) searchInput.addEventListener("input", renderRows);
  if (btnOpenModal) {
    btnOpenModal.addEventListener("click", () => {
      if (!activeUser) {
        requireLogin();
        return;
      }
      modal.classList.add("open");
    });
  }
  if (btnCloseModal) btnCloseModal.addEventListener("click", () => modal.classList.remove("open"));
  if (btnCancelModal) btnCancelModal.addEventListener("click", () => modal.classList.remove("open"));

  if (oneriForm) {
    oneriForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!activeUser) {
        requireLogin();
        return;
      }
      if (document.getElementById("oneriWebsiteHp").value) return;

      const payload = {
        action: "new_suggestion",
        tur: document.getElementById("oneriTur").value,
        baslik: document.getElementById("oneriBaslik").value.trim(),
        yonetmenYazar: document.getElementById("oneriYonetmen").value.trim(),
        kunye: document.getElementById("oneriKunye").value.trim(),
        link: document.getElementById("oneriLink").value.trim(),
        kapak: document.getElementById("oneriKapak").value.trim(),
        aciklama: document.getElementById("oneriAciklama").value.trim(),
        oneren:
          document.getElementById("oneriOneren").value.trim() ||
          activeUser.display_name ||
          activeUser.username,
        iletisim:
          document.getElementById("oneriIletisim").value.trim() ||
          activeUser.email ||
          ""
      };

      btnSubmit.disabled = true;
      btnSubmit.textContent = "Gönderiliyor...";

      try {
        const res = await fetch(APPS_SCRIPT_URL, {
          method: "POST",
          redirect: "follow",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        });
        const result = await res.json();
        if (result.status === "success") {
          feedbackEl.style.display = "block";
          feedbackEl.style.background = "rgba(0,155,119,0.12)";
          feedbackEl.style.color = "var(--emerald-mid)";
          feedbackEl.textContent = "Öneriniz alındı! Editör onayının ardından seçkide yayınlanacaktır.";
          oneriForm.reset();
          setTimeout(() => {
            modal.classList.remove("open");
            feedbackEl.style.display = "none";
          }, 1800);
        }
      } catch (err) {
        feedbackEl.style.display = "block";
        feedbackEl.style.background = "rgba(220,38,38,0.1)";
        feedbackEl.style.color = "#b91c1c";
        feedbackEl.textContent = "Hata: " + err.message;
      } finally {
        btnSubmit.disabled = false;
        btnSubmit.textContent = "Seçkiye Gönder";
      }
    });
  }

  initAccount().finally(fetchOneriler);
});