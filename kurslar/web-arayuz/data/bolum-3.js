const t = (tag) => `<code>${"&"}lt;${tag}${"&"}gt;</code>`;

window.BOLUM_DATA = {
  id: "bolum-3",
  kur: "kur-1",
  badge: "Kur 1 • Tasarım",
  title: "Bölüm 3: CSS Gelişmiş",
  nextUrl: "./unite-4",
  slides: [
    {
      type: "konu",
      title: "3.1 CSS Değişkenleri (:root ve var())",
      html: [
        "<p><strong>CSS değişkenleri</strong>, projede birden fazla yerde kullanılan renk, yazı tipi, boyut veya boşluk gibi değerleri tek merkezde tanımlamayı sağlar. Bir değer değiştiğinde tüm projede tek satır güncellemek yeterli olur ve hata payı azalır.</p>",
        "<ul>",
        "<li><strong>Tanımlama:</strong> Tüm HTML belgesinde geçerli olması için <code>:root</code> pseudo sınıfı altında, başına <code>--</code> konularak yazılır: <code>--primary: #007BFF;</code></li>",
        "<li><strong>Kullanma:</strong> Kurallar içinde <code>var(--degiskenadi)</code> şeklinde çağrılır: <code>color: var(--primary);</code></li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Kitaptaki Örnek: CSS Değişkenleri",
      description: ":root altında --primary ve --secondary tanımlayıp başlık ve butonda kullanma.",
      mode: "htmlmixed",
      preview: true,
      code: [
        "<style>",
        "  :root {",
        "    --primary: #007BFF;",
        "    --secondary: #28A745;",
        "  }",
        "  h1 { color: var(--primary); font-family: sans-serif; }",
        "  button {",
        "    color: #fff;",
        "    background-color: var(--secondary);",
        "    border: none;",
        "    padding: 8px 16px;",
        "    border-radius: 6px;",
        "  }",
        "</style>",
        "<h1>CSS Değişkenleri Örneği</h1>",
        "<button>Giriş</button>"
      ].join("\n")
    },
    {
      type: "bosluk",
      title: "Pratik 1: CSS Değişkeni Tanımla ve Çağır",
      prompt: ":root kapsamında --ana-renk değişkenini tanımlayıp h2 başlığında kullan.",
      template: "{{0}} {\n  {{1}}: #009B77;\n}\nh2 {\n  color: {{2}}(--ana-renk);\n}",
      answers: [":root", "--ana-renk", "var"],
      hint: "Global kapsam için :root, değişken adının başına -- ve çağırırken var() kullanılır."
    },
    {
      type: "konu",
      title: "3.2 Ekran Duyarlı Web Tasarımı ve Viewport",
      html: [
        "<p><strong>Duyarlı Web Tasarımı (Responsive):</strong> Web sayfasının telefon, tablet, bilgisayar ve TV gibi farklı ekran boyutlarına otomatik uyum sağlamasıdır. Ayrı ayrı <code>mobil.orneksite.com</code> gibi siteler yönetmek yerine tek adres ve tek tasarım kullanılır.</p>",
        "<ul>",
        "<li><strong>Görünüm Alanı (Viewport):</strong> Tarayıcının sayfayı ekran genişliğine göre ölçeklemesi için " + t("head") + " bölümüne şu meta etiketi mutlaka eklenmelidir: " + t('meta name="viewport" content="width=device-width, initial-scale=1.0"') + "</li>",
        "<li><strong>Temel İlkeler:</strong> Kullanıcı yatay kaydırmaya zorlanmamalıdır. Sabit <code>px</code> yerine <code>%</code>, <code>em</code>, <code>rem</code>, <code>vh</code>, <code>vw</code> ve <code>max-width</code> gibi esnek birimler tercih edilmelidir.</li>",
        "<li><strong>Esnek Görseller:</strong> Büyük görsellerin taşmaması için <code>max-width: 100%</code> kullanılır.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "3.3 Medya Sorguları (Media Queries) ve Sınır Değerleri",
      html: [
        "<p><strong>Medya sorguları</strong>, cihaz türüne veya ekran ölçüsüne göre farklı CSS kuralları uygular. Sözdizimi: <code>@media screen and (min-width: 600px) { ... }</code> şeklindedir.</p>",
        "<ul>",
        "<li><strong>Medya Türleri:</strong> <code>all</code> (tüm cihazlar), <code>print</code> (yazıcılar), <code>screen</code> (ekranlar), <code>speech</code> (ekran okuyucular).</li>",
        "<li><strong>Kural Özellikleri:</strong> <code>width</code> (<code>min-width</code>/<code>max-width</code>), <code>height</code>, <code>aspect-ratio</code> ve <code>orientation</code> (<code>portrait</code> dikey / <code>landscape</code> yatay).</li>",
        "<li><strong>Standart Sınır Değerleri (Bootstrap 5):</strong> <code>xs</code> (<576px telefon), <code>sm</code> (≥576px yatık telefon), <code>md</code> (≥768px tablet), <code>lg</code> (≥992px masaüstü), <code>xl</code> (≥1200px büyük masaüstü), <code>xxl</code> (≥1400px ekstra büyük masaüstü).</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Kitaptaki Örnek: Medya Sorgusu Şablonu",
      description: "Mobil öncelikli (min-width) sınır değerleriyle arka plan rengi ve görünürlük değişimi.",
      mode: "htmlmixed",
      preview: true,
      code: [
        "<style>",
        "  .demo-box { padding: 14px; font-family: sans-serif; background: yellow; border-radius: 6px; }",
        "  @media screen and (min-width: 400px) {",
        "    .demo-box { background: #74c69d; color: #081c15; }",
        "  }",
        "  @media screen and (min-width: 768px) {",
        "    .demo-box { background: #002366; color: #fff; }",
        "  }",
        "</style>",
        "<div class=\"demo-box\">",
        "  Önizleme alanının genişliğine göre arka plan rengi değişir.",
        "</div>"
      ].join("\n")
    },
    {
      type: "bosluk",
      title: "Pratik 2: Medya Sorgusu Yaz",
      prompt: "Yalnızca ekran genişliği 768px ve üzeri olduğunda uygulanacak medya sorgusunu tamamla.",
      template: "{{0}} screen and ({{1}}: 768px) {\n  body { background-color: skyblue; }\n}",
      answers: ["@media", "min-width"],
      hint: "Kural @media ile başlar; 'en az 768px' koşulu için min-width kullanılır."
    },
    {
      type: "konu",
      title: "3.4 Flexbox Yapısı ve Kapsayıcı Özellikleri",
      html: [
        "<p><strong>Flexbox</strong>, tek boyutlu (yatay veya dikey tek eksen) düzenler için geliştirilmiştir. Kapsayıcı elemana <code>display: flex;</code> verilir; kapsayıcı <strong>flex-container</strong>, içindeki öğeler <strong>flex-items</strong> olur.</p>",
        "<ul>",
        "<li><code>flex-direction</code>: Akış yönünü belirler — <code>row</code> (varsayılan yatay), <code>column</code> (dikey), <code>row-reverse</code>, <code>column-reverse</code>.</li>",
        "<li><code>flex-wrap</code>: Sığmayan öğeler alt satıra geçsin mi? — <code>nowrap</code> (varsayılan), <code>wrap</code>, <code>wrap-reverse</code>.</li>",
        "<li><code>flex-flow</code>: Yön ve wrap özelliğini tek satırda yazar.</li>",
        "<li><code>justify-content</code>: Ana eksende hizalama — <code>flex-start</code>, <code>center</code>, <code>flex-end</code>, <code>space-between</code>, <code>space-around</code>.</li>",
        "<li><code>align-items</code>: Çapraz eksende hizalama — <code>stretch</code> (varsayılan), <code>flex-start</code>, <code>center</code>, <code>flex-end</code>.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Kitaptaki Örnek: Flexbox Kapsayıcı",
      description: "display: flex, justify-content: space-between ve align-items: center ile tek satır hizalama.",
      mode: "htmlmixed",
      preview: true,
      code: [
        "<style>",
        "  .container {",
        "    display: flex;",
        "    justify-content: space-between;",
        "    align-items: center;",
        "    background-color: orange;",
        "    padding: 8px;",
        "    height: 110px;",
        "  }",
        "  .container > div {",
        "    background-color: white;",
        "    width: 60px;",
        "    line-height: 50px;",
        "    text-align: center;",
        "    font-size: 20px;",
        "    font-family: sans-serif;",
        "  }",
        "</style>",
        "<div class=\"container\">",
        "  <div>1</div><div>2</div><div>3</div><div>4</div><div>5</div>",
        "</div>"
      ].join("\n")
    },
    {
      type: "konu",
      title: "3.5 Flexbox Eleman (Item) Özellikleri",
      html: [
        "<ul>",
        "<li><code>order</code>: Öğenin görsel sıralamasını değiştirir (küçük sayı önce gelir).</li>",
        "<li><code>flex-grow</code>: Boş alanı öğeler arasında oransal büyütür (varsayılan <code>0</code>).</li>",
        "<li><code>flex-shrink</code>: Satır daraldığında küçülme oranını belirler (<code>0</code> verilirse küçülmez, varsayılan <code>1</code>).</li>",
        "<li><code>flex-basis</code>: Öğenin başlangıç boyutunu tanımlar (örneğin <code>200px</code>).</li>",
        "<li><code>flex</code>: Sırasıyla <code>flex-grow</code>, <code>flex-shrink</code> ve <code>flex-basis</code> için kısa yazımdır.</li>",
        "<li><code>align-self</code>: Yalnızca tek bir öğenin çapraz eksen hizalamasını değiştirir.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "editor",
      title: "Pratik 3: Flexbox Düzeni Kur",
      prompt: ".kutu-listesi sınıfına display: flex, flex-wrap: wrap, justify-content: center ve gap: 10px ekleyerek kartları ortala.",
      mode: "htmlmixed",
      starterCode: [
        "<style>",
        "  .kutu-listesi {",
        "    background: #eef2f6;",
        "    padding: 12px;",
        "    /* Flexbox kurallarını buraya ekle */",
        "  }",
        "  .kutu {",
        "    width: 90px;",
        "    padding: 16px 0;",
        "    text-align: center;",
        "    background: #009B77;",
        "    color: #fff;",
        "    border-radius: 6px;",
        "    font-family: sans-serif;",
        "  }",
        "</style>",
        "<div class=\"kutu-listesi\">",
        "  <div class=\"kutu\">1</div>",
        "  <div class=\"kutu\">2</div>",
        "  <div class=\"kutu\">3</div>",
        "  <div class=\"kutu\">4</div>",
        "</div>"
      ].join("\n"),
      checks: [
        { type: "includes", value: "display: flex", message: "display: flex; eklemelisin." },
        { type: "includes", value: "flex-wrap", message: "Sığmayan elemanlar için flex-wrap: wrap; eklemelisin." },
        { type: "regex", value: "justify-content\\s*:\\s*center", message: "justify-content: center; ile yatay ortalamalısın." },
        { type: "regex", value: "gap\\s*:", message: "Öğeler arasına gap ile boşluk vermelisin." }
      ],
      hint: "display: flex; flex-wrap: wrap; justify-content: center; gap: 10px;"
    },
    {
      type: "konu",
      title: "3.6 Grid Yapısı ve Temel Terimler",
      html: [
        "<p><strong>Grid</strong>, W3C tarafından iki boyutlu (satır ve sütun) sayfa düzenleri için geliştirilmiştir.</p>",
        "<ul>",
        "<li><strong>Grid Container / Item:</strong> <code>display: grid</code> verilen kapsayıcı ve içindeki alt elemanlar.</li>",
        "<li><strong>Grid Çizgileri & Hattı:</strong> Yatay/dikey ayırıcı çizgiler ve iki çizgi arasındaki alanlar.</li>",
        "<li><strong>Grid Hücresi & Alanı:</strong> Tek bir kutu (hücre) ve birden çok hücrenin birleşimi (alan).</li>",
        "<li><strong>fr Birimi:</strong> Yalnızca Grid'de kalan alanı oranla paylaştırmak için kullanılır (örneğin <code>1fr 2fr</code>).</li>",
        "<li><strong>gap:</strong> Satır ve sütunlar arasına boşluk bırakır (<code>row-gap</code> / <code>column-gap</code>).</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "3.7 Hücre Birleştirme ve İsimlendirilmiş Alanlar (grid-template-areas)",
      html: [
        "<ul>",
        "<li><strong>Öğe Taşıma:</strong> <code>grid-row-start / grid-row-end</code> veya kısa hâliyle <code>grid-row: 2 / 3;</code> ve <code>grid-column: 1 / 2;</code></li>",
        "<li><strong>Hücre Birleştirme:</strong> <code>grid-column: 1 / 5;</code> veya <code>grid-column: 2 / span 2;</code></li>",
        "<li><strong>Alan İsimlendirme:</strong> Karmaşık sayfalarda <code>grid-template-areas</code> ile satır/sütun şeması çizilip öğelere <code>grid-area: header;</code> atanır.</li>",
        "<li><strong>Duyarlı Grid:</strong> Medya sorgusu içinde <code>grid-template-areas</code> tek sütuna düşürülerek mobil uyum sağlanır.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Kitaptaki Örnek: İsimlendirilmiş Grid Şablonu",
      description: "Header, Menü, İçerik, Sağ Bar ve Footer alanlarının grid-template-areas ile yerleşimi.",
      mode: "htmlmixed",
      preview: true,
      code: [
        "<style>",
        "  .sayfa {",
        "    display: grid;",
        "    grid-template-columns: 110px auto 100px;",
        "    grid-template-rows: 42px 110px 42px;",
        "    gap: 5px;",
        "    grid-template-areas:",
        "      \"header header header\"",
        "      \"menu main right\"",
        "      \"menu footer footer\";",
        "    font-family: sans-serif;",
        "    font-weight: bold;",
        "    color: #002366;",
        "  }",
        "  .sayfa > div { background: #87CEFA; display: flex; align-items: center; justify-content: center; }",
        "  .h { grid-area: header; }",
        "  .m { grid-area: menu; }",
        "  .c { grid-area: main; }",
        "  .r { grid-area: right; }",
        "  .f { grid-area: footer; }",
        "</style>",
        "<div class=\"sayfa\">",
        "  <div class=\"h\">Header</div>",
        "  <div class=\"m\">Menü</div>",
        "  <div class=\"c\">İçerik</div>",
        "  <div class=\"r\">Sağ Bar</div>",
        "  <div class=\"f\">Footer</div>",
        "</div>"
      ].join("\n")
    },
    {
      type: "siralama",
      title: "Pratik 4: Grid Şablon Satırlarını Sırala",
      prompt: "Klasik bir web sayfasının grid-template-areas satırlarını yukarıdan aşağıya doğru diz.",
      pieces: [
        "display: grid;",
        "grid-template-areas:",
        "\"header header header\"",
        "\"menu content content\"",
        "\"footer footer footer\";"
      ],
      hint: "Önce display: grid, sonra alan tanımı, ardından üstte header, ortada menu/content ve altta footer gelir."
    },
    {
      type: "editor",
      title: "Bölüm Uygulaması: Duyarlı Kitap Listeleme Düzeni",
      prompt: "Kitaptaki Bölüm 3 uygulamasındaki gibi .container'a display: grid, grid-template-columns ve grid-template-areas tanımla. .header, .menu ve .content sınıflarını grid-area ile yerleştir. Ayrıca .author sınıfına taşan metni üç nokta (...) ile kesen text-overflow: ellipsis; ekle.",
      mode: "htmlmixed",
      starterCode: [
        "<style>",
        "  * { margin: 0; padding: 0; box-sizing: border-box; font-family: sans-serif; }",
        "  .container {",
        "    gap: 8px;",
        "    /* Grid kurallarını buraya ekle */",
        "  }",
        "  .header { background: #007BFF; color: #fff; padding: 10px; text-align: center; }",
        "  .menu { background: #f1f1f1; padding: 8px; }",
        "  .content { padding: 8px; }",
        "  .card { width: 150px; background: #f8f9fa; border: 1px solid #ddd; border-radius: 8px; padding: 10px; display: inline-block; }",
        "  .author { overflow: hidden; white-space: nowrap; }",
        "</style>",
        "<div class=\"container\">",
        "  <header class=\"header\"><h3>Kitap Listesi</h3></header>",
        "  <nav class=\"menu\">Ana Sayfa<br>Edebiyat</nav>",
        "  <section class=\"content\">",
        "    <div class=\"card\"><strong>Yaban</strong><div class=\"author\">Yakup Kadri Karaosmanoğlu</div><div>1932</div></div>",
        "  </section>",
        "</div>"
      ].join("\n"),
      checks: [
        { type: "includes", value: "display: grid", message: ".container içine display: grid; eklemelisin." },
        { type: "includes", value: "grid-template-areas", message: "grid-template-areas tanımlamalısın." },
        { type: "includes", value: "grid-area", message: ".header, .menu ve .content için grid-area atamalısın." },
        { type: "includes", value: "text-overflow: ellipsis", message: ".author sınıfına text-overflow: ellipsis; eklemelisin." }
      ],
      hint: ".container { display: grid; grid-template-columns: 140px auto; grid-template-areas: \"header header\" \"menu content\"; } .header { grid-area: header; } .menu { grid-area: menu; } .content { grid-area: content; } .author { text-overflow: ellipsis; }"
    },
    {
      type: "quiz",
      title: "Bölüm 3 Sonu: Neler Öğrendik? (10 Soru)",
      questions: [
        {
          q: "Aşağıdakilerden hangisi ekrana duyarlı web tasarımı kavramını tam olarak ifade eder?",
          options: [
            "Yalnızca sayfanın ekran boyutuna göre yeniden boyutlandırılmasıdır",
            "Öğe ve komponentlerin ekran boyutu ve türüne göre boyut değiştirerek veya gizlenerek kullanım kolaylığı oluşturmasıdır",
            "Ekran türüne göre yalnızca yazı tipi renginin değiştirilmesidir",
            "Sayfanın görüntülendiği ekrana göre farklı temaların uygulanmasıdır",
            "Sayfanın görüntülendiği ekrana göre içeriğin tamamen değiştirilmesidir"
          ],
          answer: 1
        },
        {
          q: "Aşağıdakilerden hangisinde CSS değişkenleri doğru tanımlanmıştır?",
          options: [
            ":root { --primary: #007BFF; }",
            "h1 { color: var(--primary); }",
            "h1 { color: var(--primary:#007BFF); }",
            ":root { background-color: var(--secondary); }",
            ":root { --primary= #007BFF; }"
          ],
          answer: 0
        },
        {
          q: "Aşağıdakilerden hangisinde CSS değişkenleri doğru kullanılmıştır?",
          options: [
            ":root { --primary: #007BFF; }",
            "h1 { color: var(--primary); }",
            "h1 { color: var(--primary:#007BFF); }",
            ":root { background-color: var(--secondary); }",
            ":root { --primary= #007BFF; }"
          ],
          answer: 1
        },
        {
          q: "Yazılan CSS kurallarının yalnızca ekran boyutu 768px'den büyük olduğunda uygulanması için gereken komut hangisidir?",
          options: [
            "@media screen and (maxwidth: 768px) { }",
            "@media screen and (minwidth: 768px) { }",
            "@media screen and (min-width: 768px) { }",
            "@media(width: 768px) { }",
            "@media screen and (max-width= 768) { }"
          ],
          answer: 2
        },
        {
          q: "Aşağıdaki ekran türü ve sınır değeri eşleştirmelerinden hangisi doğrudur?",
          options: [
            "Tablet Ekranları: ≥576px",
            "Telefon Ekranları: <576px",
            "Masaüstü Ekranlar: ≥768px",
            "Büyük Masaüstü Ekranlar: <1200px",
            "Yatık Telefon Ekranı: ≥768px"
          ],
          answer: 1
        },
        {
          q: "Flexbox yapısında kapsayıcıdaki öğelerin akış yönünü dikey yapmak için hangisi verilir?",
          options: [
            "flex-direction: row;",
            "flex-direction: vertical;",
            "flex-direction: row-reverse;",
            "flex-direction: column;",
            "flex-direction: vertical-reverse;"
          ],
          answer: 3
        },
        {
          q: "Akış yönü yatay olan flex yapısında öğeleri dikey olarak ortalamak için hangi özellik kullanılır?",
          options: [
            "flex-direction: center;",
            "justify-content: center;",
            "justify-content: flex-start;",
            "align-items: center;",
            "align-items: flex-center;"
          ],
          answer: 3
        },
        {
          q: "Flex yapısında satıra sığmayan elemanların alt satıra geçmesine izin veren özellik hangisidir?",
          options: [
            "flex-direction: single;",
            "flex-wrap: wrap;",
            "flex-wrap: nowrap;",
            "flex-direction: row;",
            "flex-wrap: row;"
          ],
          answer: 1
        },
        {
          q: "3 satır ve 4 sütundan oluşan bir grid yapısı için doğru CSS kuralları hangisidir?",
          options: [
            ".container { display: grid; grid-template-rows: 200px 200px 200px; grid-template-columns: 200px 200px 200px 200px; }",
            ".container { grid-template-rows: 200px 200px 200px; grid-template-columns: 200px 200px 200px 200px; }",
            ".container { display: grid; grid-template-rows: 3; grid-template-columns: 4; }",
            ".container { display: grid; grid-template-rows: 3fr; grid-template-columns: 4fr; }",
            ".container { grid-template-rows: 3*200px; grid-template-columns: 4*200px; }"
          ],
          answer: 0
        },
        {
          q: "Grid yapısındaki öğeler arasında 5px boşluk bırakmak için kapsayıcıya hangi özellik verilir?",
          options: [
            "display: 5px;",
            "margin: 5px;",
            "padding: 5px;",
            "gap: 5px;",
            "grid-rows: 5px;"
          ],
          answer: 3
        }
      ]
    }
  ]
};