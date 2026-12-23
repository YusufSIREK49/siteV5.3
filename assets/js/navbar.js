document.addEventListener("DOMContentLoaded", function () {
  const placeholder =
    document.getElementById("navbar-placeholder") ||
    document.querySelector(".custom-navbar");
  if (!placeholder) return;

  const currentPath = window.location.pathname.toLowerCase();
  const isHome = currentPath === "/" || currentPath === "/index.html";
  const isEvents = currentPath.startsWith("/etkinlikler") || currentPath.includes("etkinlik");
  const isBlog = currentPath.startsWith("/blog") || currentPath.includes("blog");
  const isKurslar = currentPath.startsWith("/kurslar") || currentPath.includes("kurs");
  const isDergilik =
    currentPath.startsWith("/publications") ||
    currentPath.includes("dergilik") ||
    currentPath.includes("pdf-viewer");
  const isTeam = currentPath.includes("ekibimiz");
  const isFilistin = currentPath.includes("filistin-oneri");
  const isFilistinArchive = currentPath.includes("kayit-filistin");

  const loginUrl = `https://account.btugecerken.com/login?returnTo=${encodeURIComponent(window.location.href)}`;

  placeholder.className = "custom-navbar";
  placeholder.innerHTML = `
  <div class="nav-inner">
    <a href="/index.html" class="nav-logo-wrap">
      <img src="/favicon.ico" alt="BTÜ Geçerken">
      <div class="nav-logo-text">
        <span class="nav-univ">Bursa Teknik Üniversitesi</span>
        <span class="nav-comm">Geçerken Topluluğu</span>
      </div>
    </a>

    <nav id="main-nav">
      <a href="/index.html" class="nav-link ${isHome ? "active" : ""}">Ana Sayfa</a>
      <a href="/etkinlikler/" class="nav-link ${isEvents ? "active" : ""}">Etkinlikler</a>
      <a href="/blog/" class="nav-link ${isBlog ? "active" : ""}">Blog</a>
      <a href="/kurslar/" class="nav-link ${isKurslar ? "active" : ""}">Kurslar</a>
      <a href="/publications/dergilik.html" class="nav-link ${isDergilik ? "active" : ""}">Dergilik</a>
      <a href="/ekibimiz.html" class="nav-link ${isTeam ? "active" : ""}">Ekibimiz</a>
      <a href="/filistin-oneri.html" class="nav-link ${isFilistin ? "active" : ""}">Filistin Seçkisi</a>
      <a href="/kayit-filistin.html" class="nav-link ${isFilistinArchive ? "active" : ""}">Film/Dizi/Belgesel</a>
    </nav>

    <div class="nav-actions">
      <div id="nav-auth-area" class="nav-auth-wrap">
        <a href="${loginUrl}" class="nav-login-btn" aria-label="Giriş Yap">
          <i class="fa-regular fa-user"></i><span>Giriş Yap</span>
        </a>
      </div>

      <button id="mobile-menu-btn" aria-label="Menüyü aç/kapat" type="button">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
  `;

  // Hamburger menü
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navMenu = document.getElementById("main-nav");

  if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      menuBtn.classList.toggle("open");
      navMenu.classList.toggle("open");
    });

    document.addEventListener("click", function (e) {
      if (!menuBtn.contains(e.target) && !navMenu.contains(e.target)) {
        menuBtn.classList.remove("open");
        navMenu.classList.remove("open");
      }
    });
  }

  // Script yükleyici (alt sayfaları tek tek düzenlemeye gerek kalmaz)
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) {
        resolve();
        return;
      }
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function getInitials(name, fallback) {
    const clean = (name || fallback || "U").trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return clean.slice(0, 2).toUpperCase();
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str == null ? "" : String(str);
    return div.innerHTML;
  }

  function renderSignedIn(user) {
    const authArea = document.getElementById("nav-auth-area");
    if (!authArea) return;

    const initials = getInitials(user.display_name, user.username);
    const displayName = escapeHtml(user.display_name || user.username);
    const email = escapeHtml(user.email);

    authArea.innerHTML = `
      <button
        type="button"
        id="navAvatarBtn"
        class="nav-avatar-btn"
        aria-haspopup="true"
        aria-expanded="false"
        title="${displayName}"
      >${escapeHtml(initials)}</button>

      <div id="navAccountDropdown" class="nav-account-dropdown" role="menu">
        <div class="nav-dd-top">
          <span class="nav-dd-brand">BTÜ Geçerken Hesap</span>
          <button type="button" id="navLogoutBtn" class="nav-dd-logout">Oturumu kapat</button>
        </div>
        <div class="nav-dd-body">
          <div class="nav-dd-avatar">${escapeHtml(initials)}</div>
          <div class="nav-dd-info">
            <div class="nav-dd-name">${displayName}</div>
            <div class="nav-dd-email">${email}</div>
            <div class="nav-dd-links">
              <a href="https://account.btugecerken.com/profile" class="nav-dd-profile-link">Hesabı görüntüle</a>
              <a href="https://account.btugecerken.com/profile#listem" class="nav-dd-profile-link">
                <i class="fa-regular fa-bookmark"></i> Kaydettiklerim
              </a>
            </div>
          </div>
        </div>
      </div>
    `;

    const avatarBtn = document.getElementById("navAvatarBtn");
    const dropdown = document.getElementById("navAccountDropdown");
    const logoutBtn = document.getElementById("navLogoutBtn");

    avatarBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !dropdown.classList.contains("open");
      dropdown.classList.toggle("open", willOpen);
      avatarBtn.setAttribute("aria-expanded", String(willOpen));
    });

    document.addEventListener("click", (e) => {
      if (!authArea.contains(e.target)) {
        dropdown.classList.remove("open");
        avatarBtn.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        dropdown.classList.remove("open");
        avatarBtn.setAttribute("aria-expanded", "false");
      }
    });

    logoutBtn.addEventListener("click", async () => {
      logoutBtn.disabled = true;
      logoutBtn.textContent = "Çıkış yapılıyor…";
      try {
        await window.BTUAuth.logout();
      } finally {
        window.location.reload();
      }
    });
  }

  async function initAuth() {
    try {
      if (!window.supabase) {
        await loadScript("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2");
      }
      if (!window.BTUAuth) {
        await loadScript("https://account.btugecerken.com/assets/js/auth-client.js");
      }
      const user = await window.BTUAuth.me();
      if (user) {
        renderSignedIn(user);
      }
    } catch {
      // Oturum kontrolü başarısız olursa sağda "Giriş Yap" butonu kalır.
    }
  }

  initAuth();
});