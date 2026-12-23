const t = (tag) => `<code>${"&"}lt;${tag}${"&"}gt;</code>`;
const BS_CDN = '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css" rel="stylesheet">';

window.BOLUM_DATA = {
  id: "bolum-4",
  kur: "kur-1",
  badge: "Kur 1 • Tasarım",
  title: "Bölüm 4: Bootstrap",
  nextUrl: "../ara-sinav",
  slides: [
    {
      type: "konu",
      title: "4.1 Bootstrap Nedir ve Neden Popülerdir?",
      html: [
        "<p><strong>Bootstrap</strong>, 2011 yılında Twitter'da çalışan Marc Otto ve Jacob Thornton tarafından geliştirilen, ücretsiz ve açık kaynaklı bir ön uç (front-end) geliştirme çatısıdır. HTML, CSS ve isteğe bağlı JavaScript eklentilerinden oluşur.</p>",
        "<ul>",
        "<li><strong>Hazır Komponentler:</strong> Açılır menüler, formlar, navigasyon çubukları, butonlar, kartlar, tablolar ve ilerleme çubukları hazır gelir.</li>",
        "<li><strong>Duyarlı 12 Sütunlu Grid:</strong> Telefon, tablet ve masaüstü ekranlara hızlı uyum sağlar.</li>",
        "<li><strong>Zamandan Tasarruf ve Tutarlılık:</strong> Sıfırdan stil yazmayı azaltır; tüm ekip ve tarayıcılarda tutarlı görünüm verir.</li>",
        "<li><strong>Özelleştirilebilirlik ve Topluluk:</strong> CSS dosyası ve değişkenleri ezilebilir; geniş dokümantasyonu vardır.</li>",
        "<li><strong>Dezavantajları:</strong> Özgün tasarımdan uzaklaşılırsa çok fazla stil ezme gerekebilir; özelleştirilmezse siteler birbirine benzer.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "4.2 Bootstrap Kurulumu (CDN ve Yerel)",
      html: [
        "<p>Bootstrap dosyaları indirilip kendi sunucuda barındırılabileceği gibi, en hızlı yöntem olarak <strong>CDN (İçerik Dağıtım Ağı)</strong> üzerinden sayfaya eklenebilir. Kitapta <strong>v5.1.3</strong> sürümü kullanılır.</p>",
        "<ul>",
        "<li><strong>CSS Bağlantısı:</strong> " + t("head") + " bölümüne " + t('link href=".../bootstrap.min.css" rel="stylesheet"') + " eklenir. Grid, renk, metin ve butonlar için bu yeterlidir.</li>",
        "<li><strong>JS Bağlantısı:</strong> Modal, açılır menü ve mobil navbar gibi etkileşimli bileşenler için " + t("body") + " kapanışından hemen önce <code>bootstrap.bundle.min.js</code> eklenir.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "4.3 Sınır Değerleri ve Kapsayıcılar (Containers)",
      html: [
        "<p>Bootstrap ekran türlerini 6 sınır değerine ayırır: <code>xs</code> (<576px), <code>sm</code> (≥576px), <code>md</code> (≥768px), <code>lg</code> (≥992px), <code>xl</code> (≥1200px) ve <code>xxl</code> (≥1400px).</p>",
        "<ul>",
        "<li><code>.container</code> (Varsayılan): Her sınır değerinde maksimum genişliği kademeli olarak değişir (540px, 720px, 960px, 1140px, 1320px).</li>",
        "<li><code>.container-fluid</code> (Full): Tüm ekran boyutlarında genişliği <strong>%100</strong> tutar.</li>",
        "<li><code>.container-{sınır}</code> (Duyarlı): Belirtilen sınır değerine kadar %100 genişler, sonrasında kenarlardan boşluk bırakır (örneğin <code>.container-md</code>).</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Kitaptaki Örnek: Kapsayıcı Türleri",
      description: "Varsayılan (.container) ve tam genişlik (.container-fluid) kapsayıcı karşılaştırması.",
      mode: "htmlmixed",
      preview: true,
      previewHtml: BS_CDN + [
        '<div class="container bg-secondary text-white p-3 mb-2">.container (kenarlarda boşluk)</div>',
        '<div class="container-fluid bg-primary text-white p-3">.container-fluid (%100 genişlik)</div>'
      ].join("\n"),
      code: [
        '<div class="container bg-secondary text-white p-3 mb-2">',
        '  .container (kenarlarda boşluk)',
        '</div>',
        '<div class="container-fluid bg-primary text-white p-3">',
        '  .container-fluid (%100 genişlik)',
        '</div>'
      ].join("\n")
    },
    {
      type: "konu",
      title: "4.4 Bootstrap 12 Sütunlu Grid Sistemi",
      html: [
        "<p>Grid yapısı oluşturmak için içerik bir <code>.container</code> içine alınır, her satır <code>.row</code> ile sarılır ve sütunlar <strong>12 eşit birim</strong> üzerinden paylaştırılır.</p>",
        "<ul>",
        "<li><strong>Sabit Sütun:</strong> <code>.col-4</code> tüm ekranlarda 12'de 4 birim (1/3) kaplar.</li>",
        "<li><strong>Duyarlı Sütun:</strong> <code>.col-{sınır}-{birim}</code> kullanılır. Örneğin <code>.col-md-6</code> tablet ve üzeri ekranlarda yarım satır, daha küçük ekranlarda tam satır kaplar.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Kitaptaki Örnek: 12 Sütunlu Grid",
      description: "Satır içindeki sütun birimlerinin toplamı 12'ye tamamlanır (4+4+4, 5+5+2, 3+9).",
      mode: "htmlmixed",
      preview: true,
      previewHtml: BS_CDN + [
        '<div class="container p-2">',
        '  <div class="row mb-2">',
        '    <div class="col-4 border bg-light p-2">4 birim</div>',
        '    <div class="col-4 border bg-light p-2">4 birim</div>',
        '    <div class="col-4 border bg-light p-2">4 birim</div>',
        '  </div>',
        '  <div class="row mb-2">',
        '    <div class="col-5 border bg-light p-2">5 birim</div>',
        '    <div class="col-5 border bg-light p-2">5 birim</div>',
        '    <div class="col-2 border bg-light p-2">2 birim</div>',
        '  </div>',
        '  <div class="row">',
        '    <div class="col-3 border bg-light p-2">3 birim</div>',
        '    <div class="col-9 border bg-light p-2">9 birim</div>',
        '  </div>',
        '</div>'
      ].join("\n"),
      code: [
        '<div class="container">',
        '  <div class="row">',
        '    <div class="col-4 border">4 birim</div>',
        '    <div class="col-4 border">4 birim</div>',
        '    <div class="col-4 border">4 birim</div>',
        '  </div>',
        '  <div class="row mt-2">',
        '    <div class="col-5 border">5 birim</div>',
        '    <div class="col-5 border">5 birim</div>',
        '    <div class="col-2 border">2 birim</div>',
        '  </div>',
        '  <div class="row mt-2">',
        '    <div class="col-3 border">3 birim</div>',
        '    <div class="col-9 border">9 birim</div>',
        '  </div>',
        '</div>'
      ].join("\n")
    },
    {
      type: "bosluk",
      title: "Pratik 1: Duyarlı Grid Sınıfları",
      prompt: "Satırı kapsayıcı içinde başlat ve tablet (md) üzeri ekranlarda iki eşit sütun (6'şar birim) oluştur.",
      template: '<div class="container">\n  <div class="{{0}}">\n    <div class="{{1}}">Sol Alan</div>\n    <div class="{{2}}">Sağ Alan</div>\n  </div>\n</div>',
      answers: ["row", "col-md-6", "col-md-6"],
      hint: "Satır sınıfı row; tablet ve üzerinde yarım genişlik col-md-6'dır."
    },
    {
      type: "konu",
      title: "4.5 Display ve Flex Sınıfları",
      html: [
        "<ul>",
        "<li><strong>Display:</strong> <code>.d-{değer}</code> veya <code>.d-{sınır}-{değer}</code> (<code>none</code>, <code>inline</code>, <code>inline-block</code>, <code>block</code>, <code>grid</code>, <code>flex</code>). Örneğin <code>.d-md-none</code> tablet ve üzeri ekranlarda gizler.</li>",
        "<li><strong>Flex Kapsayıcı:</strong> <code>.d-flex</code> veya <code>.d-inline-flex</code> ile başlatılır.</li>",
        "<li><strong>Yönlendirme:</strong> <code>.flex-row</code>, <code>.flex-row-reverse</code>, <code>.flex-column</code>, <code>.flex-column-reverse</code>.</li>",
        "<li><strong>Ana Eksen (justify-content):</strong> <code>start</code>, <code>end</code>, <code>center</code>, <code>between</code>, <code>around</code>, <code>evenly</code>.</li>",
        "<li><strong>Çapraz Eksen (align-items):</strong> <code>start</code>, <code>end</code>, <code>center</code>, <code>baseline</code>, <code>stretch</code>.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Kitaptaki Örnek: Bootstrap Flex Hizalama",
      description: "d-flex, justify-content-between ve align-items-center ile hızlı yerleşim.",
      mode: "htmlmixed",
      preview: true,
      previewHtml: BS_CDN + [
        '<div class="d-flex justify-content-between align-items-center bg-light border p-3 m-2" style="height:110px;">',
        '  <div class="p-2 bg-primary text-white rounded">Öğe 1</div>',
        '  <div class="p-2 bg-success text-white rounded">Öğe 2</div>',
        '  <div class="p-2 bg-dark text-white rounded">Öğe 3</div>',
        '</div>'
      ].join("\n"),
      code: [
        '<div class="d-flex justify-content-between align-items-center">',
        '  <div class="p-2 bg-primary text-white">Öğe 1</div>',
        '  <div class="p-2 bg-success text-white">Öğe 2</div>',
        '  <div class="p-2 bg-dark text-white">Öğe 3</div>',
        '</div>'
      ].join("\n")
    },
    {
      type: "konu",
      title: "4.6 Stillendirme Araçları: Metin, Kenarlık, Renk ve Boşluk",
      html: [
        "<ul>",
        "<li><strong>Başlık & Metin:</strong> SEO için tek " + t("h1") + " tutup başka bir " + t("p") + " etiketine <code>.h1</code> verilebilir. Hizalama: <code>text-start</code>, <code>text-center</code>, <code>text-end</code>. Dönüşüm: <code>text-lowercase</code>, <code>text-uppercase</code>, <code>text-capitalize</code>. Kalınlık: <code>fw-bold</code>, <code>fw-light</code>, <code>fst-italic</code>. Soluk metin: <code>text-muted</code>.</li>",
        "<li><strong>Kenarlık:</strong> <code>border</code>, <code>border-top</code>, <code>border-end</code>, <code>border-bottom</code>, <code>border-start</code>; köşe yuvarlama için <code>rounded</code>, <code>rounded-circle</code>, <code>rounded-pill</code>.</li>",
        "<li><strong>Renkler:</strong> <code>primary</code>, <code>secondary</code>, <code>success</code>, <code>danger</code>, <code>warning</code>, <code>info</code>, <code>light</code>, <code>dark</code>, <code>white</code> (<code>text-*</code>, <code>bg-*</code>, <code>border-*</code>).</li>",
        "<li><strong>Margin & Padding:</strong> <code>{p|m}{t|b|s|e|x|y}-{0..5|auto}</code> (örneğin <code>pt-1</code> = 0.25rem, <code>p-3</code> = 1rem, <code>m-0</code> = 0).</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "bosluk",
      title: "Pratik 2: Margin, Padding ve Renk Sınıfları",
      prompt: "Tüm kenarlardan 3 birim padding, alttan 2 birim margin, koyu arka plan ve beyaz yazı sınıflarını tamamla.",
      template: '<div class="{{0}} {{1}} {{2}} {{3}}">Bootstrap Kutu</div>',
      answers: ["p-3", "mb-2", "bg-dark", "text-white"],
      hint: "Padding: p-3, alt margin: mb-2, arka plan: bg-dark, yazı rengi: text-white."
    },
    {
      type: "konu",
      title: "4.7 Komponentler: Butonlar, Kartlar ve Navigasyon Çubuğu",
      html: [
        "<ul>",
        "<li><strong>Butonlar:</strong> Temel sınıf <code>.btn</code>; değiştirici sınıflar <code>.btn-primary</code>, <code>.btn-outline-success</code>, <code>.btn-lg</code>, <code>.btn-sm</code>. Yan yana gruplama için <code>.btn-group</code> kullanılır.</li>",
        "<li><strong>Kart Komponenti:</strong> <code>.card</code> içinde isteğe bağlı <code>.card-header</code>, <code>.card-img-top</code>, <code>.card-body</code> (<code>.card-title</code>, <code>.card-text</code>) ve <code>.card-footer</code> bölümleri bulunur.</li>",
        "<li><strong>Navigasyon Çubuğu:</strong> <code>.navbar</code> ve kırılma noktası için <code>.navbar-expand-md</code> kullanılır. Logo <code>.navbar-brand</code>, mobil menü butonu <code>.navbar-toggler</code>, linkler ise <code>.navbar-nav</code> > <code>.nav-item</code> > <code>.nav-link</code> yapısında kurulur.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Kitaptaki Örnek: Kart ve Buton Grubu",
      description: "card-header, card-body, card-footer ve btn-group kullanımı.",
      mode: "htmlmixed",
      preview: true,
      previewHtml: BS_CDN + [
        '<div class="p-3">',
        '  <div class="card text-center mb-3">',
        '    <div class="card-header">card-header alanı</div>',
        '    <div class="card-body">',
        '      <h5 class="card-title">card-title alanı</h5>',
        '      <p class="card-text">Bootstrap kart bileşeni ile hızlı içerik yerleşimi.</p>',
        '      <a href="#" class="btn btn-primary btn-sm">Devam Et</a>',
        '    </div>',
        '    <div class="card-footer text-muted">card-footer alanı</div>',
        '  </div>',
        '  <div class="btn-group">',
        '    <button type="button" class="btn btn-outline-primary">Sol</button>',
        '    <button type="button" class="btn btn-outline-primary">Orta</button>',
        '    <button type="button" class="btn btn-outline-primary">Sağ</button>',
        '  </div>',
        '</div>'
      ].join("\n"),
      code: [
        '<div class="card text-center">',
        '  <div class="card-header">card-header alanı</div>',
        '  <div class="card-body">',
        '    <h5 class="card-title">card-title alanı</h5>',
        '    <p class="card-text">Bootstrap kart bileşeni ile hızlı içerik yerleşimi.</p>',
        '    <a href="#" class="btn btn-primary btn-sm">Devam Et</a>',
        '  </div>',
        '  <div class="card-footer text-muted">card-footer alanı</div>',
        '</div>'
      ].join("\n")
    },
    {
      type: "siralama",
      title: "Pratik 3: Kart Komponenti Katmanlarını Sırala",
      prompt: "Standart bir Bootstrap kartının HTML yapısını yukarıdan aşağıya doğru diz.",
      pieces: [
        '<div class="card text-center">',
        '<div class="card-header">Başlık</div>',
        '<div class="card-body"><h5 class="card-title">Kart</h5></div>',
        '<div class="card-footer text-muted">Alt Bilgi</div>',
        '</div>'
      ],
      hint: "En dışta card; sırasıyla header, body, footer ve kapanış div'i gelir."
    },
    {
      type: "editor",
      title: "Bölüm Uygulaması: Duyarlı Kart Gridi",
      prompt: "Bootstrap 12 sütunlu grid yapısını (.container > .row > en az iki .col-md-6) kullanarak içine iki adet .card bileşeni (her birinde .card-body ve .btn) yerleştir.",
      mode: "htmlmixed",
      starterCode: BS_CDN + "\n" + [
        '<div class="container p-3">',
        '  <div class="row">',
        '    <div class="col-md-6 mb-2">',
        '      <div class="card">',
        '        <div class="card-body">',
        '          <h5 class="card-title">Çalıkuşu</h5>',
        '          <a href="#" class="btn btn-primary btn-sm">İncele</a>',
        '        </div>',
        '      </div>',
        '    </div>',
        '    <!-- İkinci col-md-6 kartını buraya ekle -->',
        '  </div>',
        '</div>'
      ].join("\n"),
      checks: [
        { type: "tag", value: ".container", message: "En dışta .container kapsayıcısı olmalı." },
        { type: "tag", value: ".row", message: "Sütunları .row içinde toplamalısın." },
        { type: "tagCount", selector: ".col-md-6", min: 2, message: "En az 2 adet .col-md-6 sütunu oluşturmalısın." },
        { type: "tagCount", selector: ".card", min: 2, message: "Her sütun içinde bir .card bileşeni olmalı." },
        { type: "tagCount", selector: ".btn", min: 2, message: "Her kartta bir .btn butonu olmalı." }
      ],
      hint: "İlk col-md-6 bloğunu kopyalayıp başlığını 'Yaban' olarak güncelleyebilirsin."
    },
    {
      type: "quiz",
      title: "Bölüm 4 Sonu: Bölüm Kontrolü (10 Soru)",
      questions: [
        {
          q: "Bootstrap grid sistemi her satırı kaç eşit sütuna böler?",
          options: ["6", "8", "10", "12", "16"],
          answer: 3
        },
        {
          q: "Tüm ekran boyutlarında %100 genişlik kaplayan Bootstrap kapsayıcı sınıfı hangisidir?",
          options: [".container", ".container-fluid", ".container-md", ".container-full", ".container-all"],
          answer: 1
        },
        {
          q: "Tablet (md) ve üzeri ekranlarda yarım satır kaplayan grid sınıfı hangisidir?",
          options: [".col-md-4", ".col-md-6", ".col-sm-6", ".col-6-md", ".row-md-6"],
          answer: 1
        },
        {
          q: "Bir elemanı tablet (md) ve üzeri ekranlarda gizlemek için hangi display sınıfı kullanılır?",
          options: [".d-none", ".d-md-hide", ".d-md-none", ".hidden-md", ".d-block-md"],
          answer: 2
        },
        {
          q: "Bootstrap'te tüm kenarlardan 1rem (spacer * 1) padding vermek için hangi sınıf kullanılır?",
          options: ["p-1", "p-2", "p-3", "p-4", "p-5"],
          answer: 2
        },
        {
          q: "Boşluk sınıflarında sağ kenarı (end) ifade eden harf hangisidir?",
          options: ["t", "b", "s", "e", "r"],
          answer: 3
        },
        {
          q: "Bootstrap'te butonun yalnızca kenarlık ve yazısının renkli olup hover'da dolması için hangi sınıf kullanılır?",
          options: [".btn-border-primary", ".btn-outline-primary", ".btn-flat-primary", ".btn-line-primary", ".btn-ghost-primary"],
          answer: 1
        },
        {
          q: "Bir paragraf etiketini SEO'yu bozmadan birinci seviye başlık gibi göstermek için hangi sınıf eklenir?",
          options: [".title-1", ".heading-1", ".h1", ".text-h1", ".fw-h1"],
          answer: 2
        },
        {
          q: "Bootstrap kart komponentinin alt bilgi bölümü için hangi sınıf kullanılır?",
          options: [".card-bottom", ".card-end", ".card-sub", ".card-footer", ".card-note"],
          answer: 3
        },
        {
          q: "Navigasyon çubuğunun tablet (md) sınır değerinde genişlemesini sağlayan sınıf hangisidir?",
          options: [".navbar-open-md", ".navbar-expand-md", ".navbar-md-flex", ".nav-expand-md", ".navbar-break-md"],
          answer: 1
        }
      ]
    }
  ]
};