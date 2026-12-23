// BTÜ Geçerken - Kayıt: Filistin (Ücretsiz Sinema & Belgesel Arşivi)
// (En üstteki içerik otomatik olarak Hero / Öne Çıkan Yayın olarak atanır)
const videoList = [
  // ═══ ÖNE ÇIKAN / BELGESELLER ═══
  {
    id: "eywuYeflWzg",
    title: "Hafızanın Koruyucusu",
    platform: "youtube",
    url: "https://youtu.be/eywuYeflWzg",
    desc: "Filistin'in tarihini, sözlü kültürünü ve toplumsal hafızasını gelecek nesillere taşıyan belgesel çalışma.",
    category: "belgesel",
    categoryLabel: "Belgesel"
  },
  {
    id: "an4hRFWOSQQ",
    title: "Boş Bir Koltuk",
    platform: "youtube",
    url: "https://youtu.be/an4hRFWOSQQ",
    desc: "İşgalin gölgesinde kayıpların, bekleyişin ve direncin izini süren belgesel.",
    category: "belgesel",
    categoryLabel: "Belgesel"
  },
  {
    id: "wqSmdZy-Xcg",
    title: "Direnişin Pilotu",
    platform: "youtube",
    url: "https://youtu.be/wqSmdZy-Xcg",
    desc: "Filistin mücadelesinin önemli tanıklıklarından birini merkeze alan belgesel.",
    category: "belgesel",
    categoryLabel: "Belgesel"
  },
  {
    id: "499672067",
    title: "Cenin",
    platform: "vimeo",
    url: "https://vimeo.com/499672067",
    desc: "Cenin'de yaşananlara ve direnişin sembolleşen hikâyelerine odaklanan belgesel.",
    category: "belgesel",
    categoryLabel: "Belgesel"
  },
  {
    id: "432062498",
    title: "Zeytin Ağacı",
    platform: "vimeo",
    url: "https://vimeo.com/432062498",
    desc: "Toprakla, kökle ve sabırla özdeşleşen zeytin ağaçları üzerinden Filistin'i anlatan belgesel.",
    category: "belgesel",
    categoryLabel: "Belgesel"
  },
  {
    id: "1JlIwmnYnlE",
    title: "1973'te Gazze'de İşgal Sahneleri",
    platform: "youtube",
    url: "https://youtu.be/1JlIwmnYnlE",
    desc: "1973 yılına ait arşiv görüntüleriyle Gazze'deki işgal dönemini aktaran tarihi belgesel.",
    category: "belgesel",
    categoryLabel: "Belgesel"
  },
  {
    id: "HnZSaKYmP2s",
    title: "Gazze Özgürlük İçin Mücadele Ediyor",
    platform: "youtube",
    url: "https://youtu.be/HnZSaKYmP2s",
    desc: "Gazze halkının kuşatma altındaki yaşamını ve özgürlük mücadelesini konu alan belgesel.",
    category: "belgesel",
    categoryLabel: "Belgesel"
  },
  {
    id: "cQZiHgbBBcI",
    title: "Arna'nın Çocukları",
    platform: "youtube",
    url: "https://youtu.be/cQZiHgbBBcI",
    desc: "Cenin Mülteci Kampı'nda bir tiyatro grubu kuran Arna Mer-Khamis ve büyüyen öğrencilerinin hikâyesi.",
    category: "belgesel",
    categoryLabel: "Belgesel"
  },
  {
    id: "aDvOnhssTcc",
    title: "Belediye Başkanı",
    platform: "youtube",
    url: "https://youtu.be/aDvOnhssTcc",
    desc: "Ramallah'ın eski belediye başkanı Musa Hadid'in gündelik ve siyasi mücadelesini takip eden belgesel.",
    category: "belgesel",
    categoryLabel: "Belgesel"
  },
  {
    id: "Bwy-Rf15UIs",
    title: "Yaratılış ve Nakba 1948",
    platform: "youtube",
    url: "https://youtu.be/Bwy-Rf15UIs",
    desc: "1948 Nakba felaketinin tarihsel arka planını ve tanıklıklarını inceleyen belgesel.",
    category: "belgesel",
    categoryLabel: "Belgesel"
  },
  {
    id: "C56QcWOGSKk",
    title: "İşgal 101",
    platform: "youtube",
    url: "https://youtu.be/C56QcWOGSKk",
    desc: "Filistin-İsrail meselesinin tarihsel köklerini, hukuki boyutunu ve insani gerçekliğini ele alan kapsamlı belgesel.",
    category: "belgesel",
    categoryLabel: "Belgesel"
  },
  {
    id: "220119035",
    title: "Yokluğun Gölgesi",
    platform: "vimeo",
    url: "https://vimeo.com/220119035",
    desc: "Sürgün, aidiyet ve kayıp vatan duygusunu derinlikli bir sinema diliyle işleyen belgesel.",
    category: "belgesel",
    categoryLabel: "Belgesel"
  },
  {
    id: "2WZ_7Z6vbsg",
    title: "Var Olmayanlar",
    platform: "youtube",
    url: "https://youtu.be/2WZ_7Z6vbsg",
    desc: "Filistin mülteci deneyimini ve görünmez kılınan hayatları merkeze alan arşiv belgeseli.",
    category: "belgesel",
    categoryLabel: "Belgesel"
  },
  {
    id: "220116068",
    title: "Şairin Dediği Gibi",
    platform: "vimeo",
    url: "https://vimeo.com/220116068",
    desc: "Filistinli şair Mahmud Derviş'in dünyası, dizeleri ve hafızası üzerine bir belgesel.",
    category: "belgesel",
    categoryLabel: "Belgesel"
  },
  {
    id: "hHFlWE3N9Ik",
    title: "Sapan Hip Hop",
    platform: "youtube",
    url: "https://youtu.be/hHFlWE3N9Ik",
    desc: "Filistinli gençlerin hip-hop müziği aracılığıyla seslerini ve direnişlerini duyurma hikâyesini anlatan uzun metrajlı belgesel.",
    category: "belgesel",
    categoryLabel: "Uzun Belgesel"
  },
  {
    id: "Ma8H3sEbqtI",
    title: "Tel Al-Zaatar - Savaşın Ardında",
    platform: "youtube",
    url: "https://youtu.be/Ma8H3sEbqtI",
    desc: "Tel Al-Zaatar mülteci kampındaki kuşatmayı ve tanıklıkları aktaran uzun metrajlı belgesel.",
    category: "belgesel",
    categoryLabel: "Uzun Belgesel"
  },
  {
    id: "htJ10ACWQJM",
    title: "Direnişin Pençesinde",
    platform: "youtube",
    url: "https://youtu.be/htJ10ACWQJM",
    desc: "Zorlu koşullar altında süren toplumsal ve insani direnişi belgeleyen yapım.",
    category: "belgesel",
    categoryLabel: "Belgesel"
  },
  {
    id: "gMk-Zi9vTGs",
    title: "Salıncaklar",
    platform: "youtube",
    url: "https://youtu.be/gMk-Zi9vTGs",
    desc: "Çocukların ve sivillerin gözünden savaşın ortasındaki gündelik hayatı ele alan belgesel.",
    category: "belgesel",
    categoryLabel: "Belgesel"
  },
  {
    id: "Y31yUi4WVsU",
    title: "Naci el-Ali Vizyoner Bir Sanatçıdır",
    platform: "youtube",
    url: "https://youtu.be/Y31yUi4WVsU",
    desc: "Hanzala karakterinin yaratıcısı, karikatürist Naci el-Ali'nin sanatını ve mücadelesini anlatan belgesel.",
    category: "belgesel",
    categoryLabel: "Belgesel"
  },
  {
    id: "433362585",
    title: "Üst Kapı",
    platform: "vimeo",
    url: "https://vimeo.com/433362585",
    desc: "Sınırlar, geçiş noktaları ve gündelik hayatta maruz kalınan kısıtlamaları inceleyen belgesel.",
    category: "belgesel",
    categoryLabel: "Belgesel"
  },
  {
    id: "184213685",
    title: "Filistin'i Ararken",
    platform: "vimeo",
    url: "https://vimeo.com/184213685?1",
    desc: "Kimlik, hafıza ve köklere dönüş arayışını konu alan uzun metrajlı belgesel.",
    category: "belgesel",
    categoryLabel: "Uzun Belgesel"
  },
  {
    id: "wdkoxBjKM1Q",
    title: "Hakki Ya Bird",
    platform: "youtube",
    url: "https://youtu.be/wdkoxBjKM1Q",
    desc: "Özgürlük, umut ve anlatılmamış hikâyeleri bir araya getiren uzun metrajlı belgesel.",
    category: "belgesel",
    categoryLabel: "Uzun Belgesel"
  },

  // ═══ UZUN METRAJ FİLMLER ═══
  {
    id: "510883804",
    title: "Şimdi Cennet (Paradise Now)",
    platform: "vimeo",
    url: "https://vimeo.com/510883804",
    desc: "Hany Abu-Assad imzalı, Nablus'ta yaşayan iki çocukluk arkadaşının zorlu yolculuğunu konu alan uzun metrajlı film.",
    category: "film",
    categoryLabel: "Uzun Metraj"
  },
  {
    id: "dYMQw7hQI1U",
    title: "Celile Düğünleri",
    platform: "youtube",
    url: "https://youtu.be/dYMQw7hQI1U",
    desc: "Michel Khleifi'nin yönettiği, Celile'deki bir köy düğünü üzerinden toplumsal ve siyasi gerilimleri işleyen klasik film.",
    category: "film",
    categoryLabel: "Uzun Metraj"
  },
  {
    id: "780695653",
    title: "Kofia",
    platform: "vimeo",
    url: "https://vimeo.com/780695653",
    desc: "Direniş ve kültürel kimlik temalarını merkezine alan uzun metrajlı film.",
    category: "film",
    categoryLabel: "Uzun Metraj"
  },
  {
    id: "ext-bu-denizin-tuzu",
    title: "Bu Denizin Tuzu",
    platform: "external",
    url: "https://bit.ly/3c10G3Z",
    desc: "Büyükbabasının mirasının peşinden Filistin'e dönen genç bir kadının hikâyesini anlatan uzun metrajlı film.",
    category: "film",
    categoryLabel: "Uzun Metraj"
  },

  // ═══ KISA FİLMLER ═══
  {
    id: "fgcIVhNvsII",
    title: "Yer",
    platform: "youtube",
    url: "https://youtu.be/fgcIVhNvsII",
    desc: "Mekân, hafıza ve aidiyet duygusunu yoğun bir anlatımla aktaran kısa film.",
    category: "kisa-film",
    categoryLabel: "Kısa Film"
  },
  {
    id: "I--r85cOoXM",
    title: "Abnadam",
    platform: "youtube",
    url: "https://youtu.be/I--r85cOoXM",
    desc: "İnsanlık ve vicdan temalarını odağına alan kısa film.",
    category: "kisa-film",
    categoryLabel: "Kısa Film"
  },
  {
    id: "ext-cilek",
    title: "Çilek",
    platform: "external",
    url: "https://vimeo.com/209189656/e551",
    desc: "Filistin sinemasından kısa film seçkisi. (Bağlantı eksikse tam Vimeo linki güncellenebilir.)",
    category: "kisa-film",
    categoryLabel: "Kısa Film"
  },

  // ═══ DİZİLER ═══
  {
    id: "ext-al-taghriba",
    title: "Filistin Al-Taghriba",
    platform: "external",
    url: "https://bit.ly/3bXNAVp",
    desc: "İngiliz Mandası'ndan 1967'ye kadar bir Filistinli ailenin ve halkın hikâyesini anlatan kült dizi.",
    category: "dizi",
    categoryLabel: "Dizi"
  },
  {
    id: "ext-ben-kudusum",
    title: "Ben Kudüs'üm",
    platform: "external",
    url: "https://bit.ly/3hG8sDV",
    desc: "Kudüs'ün tarihini, kültürünü ve insan hikâyelerini ekrana taşıyan dizi.",
    category: "dizi",
    categoryLabel: "Dizi"
  },

  // ═══ KOLEKSİYONLAR ═══
  {
    id: "ext-aj-1",
    title: "Al Jazeera Documentary Seçkisi (Bölüm 1)",
    platform: "external",
    url: "https://bit.ly/3yp2nBI",
    desc: "Al Jazeera Documentary tarafından ücretsiz erişime açılan Filistin belgeselleri koleksiyonu.",
    category: "koleksiyon",
    categoryLabel: "Koleksiyon"
  },
  {
    id: "ext-aj-2",
    title: "Al Jazeera Documentary Seçkisi (Bölüm 2)",
    platform: "external",
    url: "https://bit.ly/2SSpMeC",
    desc: "Al Jazeera Documentary tarafından yayımlanan Filistin odaklı ikinci belgesel seçkisi.",
    category: "koleksiyon",
    categoryLabel: "Koleksiyon"
  },
  {
    id: "ext-aj-3",
    title: "Al Jazeera Documentary Seçkisi (Bölüm 3)",
    platform: "external",
    url: "https://bit.ly/3f0KK3P",
    desc: "Al Jazeera Documentary arşivinden ücretsiz izlenebilen üçüncü belgesel koleksiyonu.",
    category: "koleksiyon",
    categoryLabel: "Koleksiyon"
  }
];

function getPlatformLabel(platform) {
  if (platform === "youtube") return "YouTube";
  if (platform === "vimeo") return "Vimeo";
  return "Harici Bağlantı";
}

function getPlatformIcon(platform) {
  if (platform === "youtube") return "fa-brands fa-youtube";
  if (platform === "vimeo") return "fa-brands fa-vimeo-v";
  return "fa-solid fa-arrow-up-right-from-square";
}

function getThumbSrc(video) {
  if (video.thumbnail) return video.thumbnail;
  if (video.platform === "youtube") {
    return `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`;
  }
  return "";
}

// Kart HTML Şablonu Oluşturucu
function createNetflixCard(video) {
  const thumbSrc = getThumbSrc(video);
  const platformLabel = getPlatformLabel(video.platform);
  const platformIcon = getPlatformIcon(video.platform);

  const mediaHtml = thumbSrc
    ? `<img src="${thumbSrc}" alt="${video.title}" loading="lazy">`
    : `<div class="nfx-card-placeholder"><i class="${platformIcon}"></i></div>`;

  return `
    <div class="nfx-card" onclick="openModalVideo('${video.id}')">
      ${mediaHtml}
      <div class="nfx-card-overlay">
        <div class="nfx-card-meta">
          <span class="nfx-card-tag">${video.categoryLabel}</span>
          <span class="nfx-platform-badge">${platformLabel}</span>
        </div>
        <div class="nfx-card-name">${video.title}</div>
      </div>
    </div>
  `;
}

// Hero Billboard Alanını Güncelleme (Açık Tema)
function setHeroVideo(video) {
  if (!video) return;
  const heroTitle = document.getElementById("heroTitle");
  const heroDesc = document.getElementById("heroDesc");
  const heroPlayBtn = document.getElementById("heroPlayBtn");
  const heroBillboard = document.getElementById("heroBillboard");

  if (heroTitle) heroTitle.textContent = video.title;
  if (heroDesc) heroDesc.textContent = video.desc;
  if (heroPlayBtn) heroPlayBtn.onclick = () => openModalVideo(video.id);

  const bgImg = getThumbSrc(video);
  if (heroBillboard) {
    if (bgImg) {
      heroBillboard.style.backgroundImage = `linear-gradient(180deg, rgba(250,248,245,0.28) 0%, rgba(250,248,245,0.82) 78%, #faf8f5 100%), url('${bgImg}')`;
    } else {
      heroBillboard.style.backgroundImage = `linear-gradient(135deg, rgba(0,155,119,0.12) 0%, #faf8f5 100%)`;
    }
  }
}

// Ana Sayfa Şeritlerini Kategoriye Göre Doldurma
function renderNetflixRows() {
  const belgeselTrack = document.getElementById("belgeselTrack");
  const filmTrack = document.getElementById("filmTrack");
  const kisaFilmTrack = document.getElementById("kisaFilmTrack");
  const diziKoleksiyonTrack = document.getElementById("diziKoleksiyonTrack");

  const belgeseller = videoList.filter(v => v.category === "belgesel");
  const filmler = videoList.filter(v => v.category === "film");
  const kisaFilmler = videoList.filter(v => v.category === "kisa-film");
  const diziVeKoleksiyon = videoList.filter(v => ["dizi", "koleksiyon"].includes(v.category));

  if (belgeselTrack) belgeselTrack.innerHTML = belgeseller.map(createNetflixCard).join("");
  if (filmTrack) filmTrack.innerHTML = filmler.map(createNetflixCard).join("");
  if (kisaFilmTrack) kisaFilmTrack.innerHTML = kisaFilmler.map(createNetflixCard).join("");
  if (diziKoleksiyonTrack) diziKoleksiyonTrack.innerHTML = diziVeKoleksiyon.map(createNetflixCard).join("");
}

// Arama & Kategori Filtreleme
function setupSearchAndFilters() {
  const searchInput = document.getElementById("videoSearch");
  const filterBtns = document.querySelectorAll(".pill-btn");
  const contentRows = document.getElementById("contentRows");
  const searchResultsRow = document.getElementById("searchResultsSection");
  const searchTrack = document.getElementById("searchTrack");
  const searchResultTitle = document.getElementById("searchResultTitle");

  function filterVideos() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const activeBtn = document.querySelector(".pill-btn.active");
    const activeCat = activeBtn ? activeBtn.getAttribute("data-filter") : "all";

    const filtered = videoList.filter(v => {
      const matchText =
        v.title.toLowerCase().includes(query) ||
        v.desc.toLowerCase().includes(query) ||
        v.categoryLabel.toLowerCase().includes(query);

      const matchCat = activeCat === "all" ? true : v.category === activeCat;
      return matchText && matchCat;
    });

    if (query !== "" || activeCat !== "all") {
      if (contentRows) contentRows.style.display = "none";
      if (searchResultsRow) searchResultsRow.style.display = "block";
      if (searchResultTitle) searchResultTitle.textContent = `Sonuçlar (${filtered.length} İçerik Bulundu)`;
      if (searchTrack) {
        searchTrack.innerHTML =
          filtered.length > 0
            ? filtered.map(createNetflixCard).join("")
            : `<p style="color:#888; padding:20px;">Aradığınız kriterlere uygun içerik bulunamadı.</p>`;
      }
    } else {
      if (contentRows) contentRows.style.display = "flex";
      if (searchResultsRow) searchResultsRow.style.display = "none";
    }
  }

  if (searchInput) searchInput.addEventListener("input", filterVideos);

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      filterVideos();
    });
  });
}

// Modal Video Oynatıcı (YouTube + Vimeo + Harici Bağlantı)
function openModalVideo(videoId) {
  const video = videoList.find(v => v.id === videoId);
  if (!video) return;

  const modal = document.getElementById("videoModal");
  const iframe = document.getElementById("modalIframe");
  const extNotice = document.getElementById("modalExternalNotice");
  const extBtn = document.getElementById("modalExternalBtn");
  const sourceLink = document.getElementById("modalSourceLink");
  const title = document.getElementById("modalVideoTitle");
  const desc = document.getElementById("modalVideoDesc");

  if (title) title.textContent = video.title;
  if (desc) desc.textContent = video.desc;
  if (sourceLink) sourceLink.href = video.url;

  if (video.platform === "youtube") {
    if (extNotice) extNotice.style.display = "none";
    if (iframe) {
      iframe.style.display = "block";
      iframe.src = `https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`;
    }
  } else if (video.platform === "vimeo") {
    if (extNotice) extNotice.style.display = "none";
    if (iframe) {
      iframe.style.display = "block";
      iframe.src = `https://player.vimeo.com/video/${video.id}?autoplay=1`;
    }
  } else {
    if (iframe) {
      iframe.src = "";
      iframe.style.display = "none";
    }
    if (extBtn) extBtn.href = video.url;
    if (extNotice) extNotice.style.display = "flex";
  }

  if (modal) modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModalVideo() {
  const modal = document.getElementById("videoModal");
  const iframe = document.getElementById("modalIframe");
  if (iframe) iframe.src = "";
  if (modal) modal.classList.remove("active");
  document.body.style.overflow = "auto";
}

document.addEventListener("DOMContentLoaded", () => {
  setHeroVideo(videoList[0]);
  renderNetflixRows();
  setupSearchAndFilters();

  const modal = document.getElementById("videoModal");
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModalVideo();
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModalVideo();
  });
});