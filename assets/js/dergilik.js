// BTÜ Geçerken Dergilik Veri Tabanı
const magazineDatabase = [
  {
    id: "culture-3",
    title: "BTÜ Geçerken Culture - Sayı 3",
    series: "BTÜ Geçerken Culture",
    issue: "Sayı 3",
    date: "Kasım 2026",
    period: "Her Ayın 15'i",
    desc: "Üniversite, kültür, sanat ve düşünce ekseninde yepyeni bir başlangıç.",
    cover: "/publications/culture/BTU_Gecerken_Culture_3.png",
    pdfUrl: "/publications/culture/BTU_Gecerken_Culture_3.pdf",
    badge: "YENİ YAYIN",
    featured: true
  },
  {
    id: "culture-2",
    title: "BTÜ Geçerken Culture - Sayı 2",
    series: "BTÜ Geçerken Culture",
    issue: "Sayı 2",
    date: "Kasım 2026",
    period: "Her Ayın 15'i",
    desc: "Üniversite, kültür, sanat ve düşünce ekseninde yepyeni bir başlangıç.",
    cover: "/publications/culture/BTU_Geçerken_Culture_2.png",
    pdfUrl: "/publications/culture/BTU_Geçerken_Culture_2.pdf",
    badge: "YENİ YAYIN",
    featured: true
  },
  {
    id: "culture-1",
    title: "BTÜ Geçerken Culture - Sayı 1",
    series: "BTÜ Geçerken Culture",
    issue: "Sayı 1",
    date: "Ekim 2026",
    period: "Her Ayın 15'i",
    desc: "Üniversite, kültür, sanat ve düşünce ekseninde yepyeni bir başlangıç.",
    cover: "/publications/culture/BTU_Geçerken_Culture_1.png",
    pdfUrl: "/publications/culture/BTU_Geçerken_Culture_1.pdf",
    badge: "YENİ YAYIN",
    featured: true
  },
  {
    id: "mahya-7",
    title: "Mahya Dergisi - Sayı 7",
    series: "Mahya",
    issue: "Sayı 7",
    date: "Aralık 2026",
    period: "Her Pazar",
    desc: "İlmi makaleler, manevi tefekkür ve medeniyet dünyamıza dair derinlikli okumalar.",
    cover: "/publications/mahya/Mahya-Sayi_7.png",
    pdfUrl: "/publications/mahya/Mahya-Sayi_7.pdf",
    badge: "AKTİF SERİ",
    featured: false
  },
  {
    id: "mahya-6",
    title: "Mahya Dergisi - Sayı 6",
    series: "Mahya",
    issue: "Sayı 6",
    date: "Aralık 2026",
    period: "Her Pazar",
    desc: "İlmi makaleler, manevi tefekkür ve medeniyet dünyamıza dair derinlikli okumalar.",
    cover: "/publications/mahya/Mahya-Sayi_6.png",
    pdfUrl: "/publications/mahya/Mahya-Sayi_6.pdf",
    badge: "AKTİF SERİ",
    featured: false
  },
  {
    id: "mahya-5",
    title: "Mahya Dergisi - Sayı 5",
    series: "Mahya",
    issue: "Sayı 5",
    date: "Kasım 2026",
    period: "Her Pazar",
    desc: "İlmi makaleler, manevi tefekkür ve medeniyet dünyamıza dair derinlikli okumalar.",
    cover: "/publications/mahya/Mahya-Sayi_5.png",
    pdfUrl: "/publications/mahya/Mahya-Sayi_5.pdf",
    badge: "AKTİF SERİ",
    featured: false
  },
  {
    id: "mahya-4",
    title: "Mahya Dergisi - Sayı 4",
    series: "Mahya",
    issue: "Sayı 4",
    date: "Kasım 2026",
    period: "Her Pazar",
    desc: "İlmi makaleler, manevi tefekkür ve medeniyet dünyamıza dair derinlikli okumalar.",
    cover: "/publications/mahya/Mahya-Sayi_4.png",
    pdfUrl: "/publications/mahya/Mahya-Sayi_4.pdf",
    badge: "AKTİF SERİ",
    featured: false
  },
  {
    id: "mahya-3",
    title: "Mahya Dergisi - Sayı 3",
    series: "Mahya",
    issue: "Sayı 3",
    date: "Kasım 2026",
    period: "Her Pazar",
    desc: "İlmi makaleler, manevi tefekkür ve medeniyet dünyamıza dair derinlikli okumalar.",
    cover: "/publications/mahya/Mahya-Sayi_3.png",
    pdfUrl: "/publications/mahya/Mahya-Sayi_3.pdf",
    badge: "AKTİF SERİ",
    featured: false
  },
  {
    id: "mahya-2",
    title: "Mahya Dergisi - Sayı 2",
    series: "Mahya",
    issue: "Sayı 2",
    date: "Ağustos 2026",
    period: "Her Pazar",
    desc: "İlmi makaleler, manevi tefekkür ve medeniyet dünyamıza dair derinlikli okumalar.",
    cover: "/publications/mahya/Mahya_Sayi_2.png",
    pdfUrl: "/publications/mahya/Mahya_Sayi_2.pdf",
    badge: "AKTİF SERİ",
    featured: false
  },
  {
    id: "account-3",
    title: "Account: Original Content - Sayı 3",
    series: "Account Originals",
    issue: "Sayı 3",
    date: "Temmuz 2026",
    period: "Arşiv",
    desc: "Art Nouveau, Fovizm, Tahvilin Anatomisi ve Pandora'nın Kutusu özel dosyaları.",
    cover: "/publications/culture/BTU_Geçerken_Account_3_Sayı.png",
    pdfUrl: "/publications/culture/BTU_Geçerken_Account_3_Sayı.pdf",
    badge: "ARŞİV",
    featured: false
  },
  {
    id: "account-2",
    title: "Account: Original Content - Sayı 2",
    series: "Account Originals",
    issue: "Sayı 2",
    date: "Haziran 2026",
    period: "Arşiv",
    desc: "Romanesk Mimari, Altın Oran, Hz. Adem ve kadim medeniyet mirasları incelemesi.",
    cover: "/publications/culture/BTU_Geçerken_Account_2_Sayı.png",
    pdfUrl: "/publications/culture/BTU_Geçerken_Account_2_Sayı.pdf",
    badge: "ARŞİV",
    featured: false
  }
];

let dergiUser = null;
let savedDergiIds = new Set();
let progressMap = {};

document.addEventListener("DOMContentLoaded", async () => {
  initHeroBillboard();
  renderMagazineShelves();

  // Oturum kontrolü ve kullanıcı verilerini yükle
  if (typeof window.BTUGetUser === "function") {
    dergiUser = await window.BTUGetUser();
    if (dergiUser && window.BTUAuth && window.BTUAuth.client) {
      await loadUserDergiState();
      initHeroBillboard();
      renderMagazineShelves();
    }
  }
});

async function loadUserDergiState() {
  const sb = window.BTUAuth.client;
  try {
    const [bmRes, progRes] = await Promise.all([
      sb
        .from("bookmarks")
        .select("target_id")
        .eq("user_id", dergiUser.id)
        .eq("target_type", "dergi"),
      sb
        .from("reading_progress")
        .select("doc_key, page_index")
        .eq("user_id", dergiUser.id)
    ]);

    if (Array.isArray(bmRes.data)) {
      savedDergiIds = new Set(bmRes.data.map(row => row.target_id));
    }
    if (Array.isArray(progRes.data)) {
      progressMap = {};
      progRes.data.forEach(row => {
        progressMap[row.doc_key] = row.page_index;
      });
    }
  } catch (err) {
    console.warn("Dergilik hesap verileri yüklenemedi:", err);
  }
}

async function toggleDergiBookmark(magId, btnEl) {
  if (!dergiUser || !window.BTUAuth || !window.BTUAuth.client) {
    if (typeof window.BTURequireLogin === "function") {
      window.BTURequireLogin();
    } else {
      window.location.href = `https://account.btugecerken.com/login?returnTo=${encodeURIComponent(window.location.href)}`;
    }
    return;
  }

  const sb = window.BTUAuth.client;
  const isSaved = savedDergiIds.has(magId);
  if (btnEl) btnEl.disabled = true;

  try {
    if (isSaved) {
      const { error } = await sb
        .from("bookmarks")
        .delete()
        .eq("user_id", dergiUser.id)
        .eq("target_type", "dergi")
        .eq("target_id", magId);
      if (!error) savedDergiIds.delete(magId);
    } else {
      const { error } = await sb.from("bookmarks").insert({
        user_id: dergiUser.id,
        target_type: "dergi",
        target_id: magId
      });
      if (!error) savedDergiIds.add(magId);
    }
    initHeroBillboard();
    renderMagazineShelves();
  } catch (err) {
    console.error("Kaydetme hatası:", err);
  } finally {
    if (btnEl) btnEl.disabled = false;
  }
}

window.toggleDergiBookmark = toggleDergiBookmark;

function initHeroBillboard() {
  const featured = magazineDatabase.find(m => m.featured) || magazineDatabase[0];
  if (!featured) return;

  const heroContainer = document.getElementById("featuredHero");
  if (!heroContainer) return;

  const viewerLink = `/publications/pdf-viewer.html?file=${encodeURIComponent(featured.pdfUrl)}&title=${encodeURIComponent(featured.title)}`;
  const isSaved = savedDergiIds.has(featured.id);
  const savedPage = Number.isInteger(progressMap[featured.pdfUrl]) ? progressMap[featured.pdfUrl] + 1 : null;

  heroContainer.innerHTML = `
    <div class="hero-bg" style="background-image: linear-gradient(to right, rgba(8, 28, 19, 0.95) 20%, rgba(8, 28, 19, 0.6) 60%, transparent 100%), url('${featured.cover}');"></div>
    <div class="hero-content">
      <span class="hero-badge"><i class="fa-solid fa-star"></i> ${featured.badge}</span>
      <h1 class="hero-title">${featured.title}</h1>
      <p class="hero-meta">
        <strong>Yayın Düzeni:</strong> ${featured.period}  |  <strong>Dönem:</strong> ${featured.date}
        ${savedPage ? `  |  <strong>Kaldığın yer:</strong> s. ${savedPage}` : ""}
      </p>
      <p class="hero-desc">${featured.desc}</p>
      <div class="hero-actions">
        <a href="${viewerLink}" class="btn-netflix btn-read">
          <i class="fa-solid fa-book-open"></i> ${savedPage ? "Kaldığın Yerden Oku" : "Sayıyı Oku"}
        </a>
        <button type="button" class="btn-netflix btn-download" onclick="toggleDergiBookmark('${featured.id}', this)">
          <i class="fa-${isSaved ? "solid" : "regular"} fa-bookmark"></i> ${isSaved ? "Listemde" : "Listeme Ekle"}
        </button>
        <a href="${featured.pdfUrl}" download class="btn-netflix btn-download">
          <i class="fa-solid fa-download"></i> İndir
        </a>
      </div>
    </div>
  `;
}

function renderMagazineShelves() {
  const shelfContainer = document.getElementById("shelvesContainer");
  if (!shelfContainer) return;

  const categories = [
    { name: "BTÜ Geçerken Culture (Her Ayın 15'i)", filter: "BTÜ Geçerken Culture" },
    { name: "Mahya Dergisi (Her Pazar)", filter: "Mahya" },
    { name: "Account: Original Content (Özel Arşiv)", filter: "Account Originals" }
  ];

  let html = "";

  categories.forEach((cat, idx) => {
    const items = magazineDatabase.filter(m => m.series === cat.filter);
    if (items.length === 0) return;

    html += `
      <section class="shelf-row">
        <div class="shelf-header">
          <h2 class="shelf-title">${cat.name}</h2>
        </div>
        <div class="slider-wrapper">
          <button class="slide-btn slide-left" onclick="slideRow('row-${idx}', -1)"><i class="fa-solid fa-chevron-left"></i></button>
          <div class="shelf-track" id="row-${idx}">
            ${items.map(item => {
              const viewerLink = `/publications/pdf-viewer.html?file=${encodeURIComponent(item.pdfUrl)}&title=${encodeURIComponent(item.title)}`;
              const isSaved = savedDergiIds.has(item.id);
              const savedPage = Number.isInteger(progressMap[item.pdfUrl]) ? progressMap[item.pdfUrl] + 1 : null;
              return `
              <div class="mag-card">
                <div class="mag-poster" style="background-image: url('${item.cover}');">
                  <span class="mag-badge">${savedPage ? `s. ${savedPage}` : item.issue}</span>
                </div>
                <div class="mag-hover-info">
                  <h4>${item.title}</h4>
                  <span class="mag-date">${item.date}${savedPage ? ` · Kaldığın yer: s. ${savedPage}` : ""}</span>
                  <p class="mag-desc">${item.desc}</p>
                  <div class="mag-card-btns">
                    <a href="${viewerLink}" class="btn-sm btn-read"><i class="fa-solid fa-eye"></i> ${savedPage ? "Devam Et" : "Oku"}</a>
                    <button type="button" class="btn-sm btn-down" title="${isSaved ? "Listeden çıkar" : "Listeme ekle"}" onclick="toggleDergiBookmark('${item.id}', this)">
                      <i class="fa-${isSaved ? "solid" : "regular"} fa-bookmark"></i>
                    </button>
                    <a href="${item.pdfUrl}" download class="btn-sm btn-down"><i class="fa-solid fa-arrow-down"></i></a>
                  </div>
                </div>
              </div>
            `;
            }).join("")}
          </div>
          <button class="slide-btn slide-right" onclick="slideRow('row-${idx}', 1)"><i class="fa-solid fa-chevron-right"></i></button>
        </div>
      </section>
    `;
  });

  shelfContainer.innerHTML = html;
}

function slideRow(rowId, direction) {
  const row = document.getElementById(rowId);
  if (row) {
    const scrollAmount = 400;
    row.scrollBy({ left: direction * scrollAmount, behavior: "smooth" });
  }
}