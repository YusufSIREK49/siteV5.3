const t = (tag) => `<code>${"&"}lt;${tag}${"&"}gt;</code>`;

window.BOLUM_DATA = {
  id: "bolum-2",
  kur: "kur-1",
  badge: "Kur 1 • Tasarım",
  title: "Bölüm 2: CSS (Cascade Style Sheets) Temel Bilgiler",
  nextUrl: "./unite-3",
  slides: [
    {
      type: "konu",
      title: "2.1 CSS Nedir, Söz Dizimi ve Yazım Yöntemleri",
      html: [
        "<p><strong>CSS</strong>, W3C tarafından 1996'da duyurulan ve HTML elemanlarına renk, düzen ve tasarım ekleyen kural tabanlı stil dilidir. Günümüzde <strong>CSS3</strong> sürümü kullanılır. Kural yapısı: <code>secici { ozellik: deger; }</code> şeklindedir.</p>",
        "<ul>",
        "<li><strong>External (Harici) CSS:</strong> Ayrı <code>style.css</code> dosyası " + t('link rel="stylesheet" href="style.css"') + " ile bağlanır. Çok sayfalı projelerde tek noktadan güncelleme sağlar.</li>",
        "<li><strong>Internal (Dâhilî) CSS:</strong> " + t("head") + " içinde " + t("style") + " etiketleri arasına yazılır.</li>",
        "<li><strong>Inline (Satır İçi) CSS:</strong> Etiketin <code>style=\"...\"</code> özelliğine yazılır; yalnızca o öğeyi etkiler.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Kitaptaki Örnek: 3 CSS Tanımlama Yöntemi",
      description: "Internal ve Inline kurallarının aynı HTML üzerinde uygulanışı.",
      mode: "htmlmixed",
      preview: true,
      code: [
        "<style>",
        "  h1 { color: blue; font-size: 22px; }",
        "  h2 { color: green; font-size: 18px; }",
        "</style>",
        "<h1>External mantığında seçiciyle mavi başlık</h1>",
        "<h2>Internal CSS ile yeşil başlık</h2>",
        "<h3 style=\"color: brown;\">Inline CSS ile kahverengi başlık</h3>"
      ].join("\n")
    },
    {
      type: "bosluk",
      title: "Pratik 1: Harici Stil Dosyasını Bağla",
      prompt: "Harici style.css dosyasını HTML sayfasına ekleyen kodu tamamla.",
      template: "<link rel=\"{{0}}\" href=\"{{1}}\">\n<style>\n  p { {{2}}: gray; }\n</style>",
      answers: ["stylesheet", "style.css", "color"],
      hint: "rel='stylesheet', href='style.css' ve yazı rengi özelliği color'dur."
    },
    {
      type: "konu",
      title: "2.2 Tarayıcı Varsayılanları ve Kutu Modeli (Box Model)",
      html: [
        "<p>Hiç CSS yazılmasa bile tarayıcılar W3C varsayılan kurallarını uygular (örneğin " + t("h1") + " için <code>display: block</code>, <code>font-size: 2em</code>, <code>font-weight: bold</code>).</p>",
        "<p><strong>Kutu Modeli</strong> her HTML öğesini 4 katmanlı kutu olarak görür:</p>",
        "<ul>",
        "<li><strong>Content:</strong> Metin veya görselin kendisi.</li>",
        "<li><strong>Padding:</strong> İçerik ile kenarlık arasındaki iç dolgu (<code>padding-top/right/bottom/left</code>).</li>",
        "<li><strong>Border:</strong> Kenarlık çizgisi (<code>border: 2px solid #002366;</code>) ve köşe yuvarlama (<code>border-radius</code>).</li>",
        "<li><strong>Margin:</strong> Kutunun diğer öğelerle arasındaki dış boşluk. Negatif değerler kutuları üst üste bindirebilir.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Kitaptaki Örnek: Margin ve Padding Farkı",
      description: "Margin kutunun dışından, padding kutunun içinden boşluk bırakır.",
      mode: "htmlmixed",
      preview: true,
      code: [
        "<div style=\"border:1px solid black; margin-bottom:10px;\">",
        "  <div style=\"margin:20px; background:aqua;\">Tüm kenarlardan margin</div>",
        "</div>",
        "<div style=\"border:1px solid black; padding:20px;\">",
        "  <div style=\"background:aqua;\">Tüm kenarlardan padding</div>",
        "</div>"
      ].join("\n")
    },
    {
      type: "editor",
      title: "Pratik 2: Kutu Modeli ve Box Sizing",
      prompt: ".kutu sınıfına 16px padding, 2px solid kenarlık, 8px border-radius ve box-sizing: border-box ver.",
      mode: "htmlmixed",
      starterCode: [
        "<style>",
        "  .kutu {",
        "    width: 240px;",
        "    background: #e7f6f2;",
        "    /* Kuralları ekle */",
        "  }",
        "</style>",
        "<div class=\"kutu\">Box Model Pratiği</div>"
      ].join("\n"),
      checks: [
        { type: "regex", value: "padding\\s*:\\s*16px", message: "padding: 16px; eklemelisin." },
        { type: "regex", value: "border\\s*:\\s*2px\\s+solid", message: "border: 2px solid ... eklemelisin." },
        { type: "regex", value: "border-radius\\s*:\\s*8px", message: "border-radius: 8px; eklemelisin." },
        { type: "includes", value: "border-box", message: "box-sizing: border-box; eklemelisin." }
      ],
      hint: "padding: 16px; border: 2px solid #009B77; border-radius: 8px; box-sizing: border-box;"
    },
    {
      type: "konu",
      title: "2.3 Temel Seçiciler ve Grup Seçiciler",
      html: [
        "<ul>",
        "<li><strong>* (Evrensel):</strong> Sayfadaki tüm elemanlara uygulanır.</li>",
        "<li><strong>Etiket Seçici:</strong> Doğrudan etiketi hedefler (<code>h1 { color: red; }</code>).</li>",
        "<li><strong>Class Seçici (<code>.</code>):</strong> Birden fazla elemana verilebilir; bir eleman birden fazla class alabilir (<code>class=\"bold-font italic\"</code>).</li>",
        "<li><strong>Id Seçici (<code>#</code>):</strong> Sayfada benzersiz (unique) tek bir elemanı seçer.</li>",
        "<li><strong>Attribute Seçici (<code>[]</code>):</strong> Belirli özelliğe sahip elemanları seçer (<code>a[target]</code>).</li>",
        "<li><strong>Grup Seçici (<code>,</code>):</strong> Aynı kuralı birden çok seçiciye tek seferde yazar (<code>h1, h2, p { text-align: center; }</code>).</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "2.4 Pseudo Sınıflar, Pseudo Elementler ve Birleştiriciler",
      html: [
        "<ul>",
        "<li><strong>Pseudo Sınıflar (<code>:</code>):</strong> Duruma göre stil verir: <code>:link</code>, <code>:visited</code>, <code>:hover</code> (fare üzerinde), <code>:active</code> (tıklama anı), <code>:focus</code>.</li>",
        "<li><strong>Pseudo Elementler (<code>::</code>):</strong> Öğenin bir parçasını stillendirir (örneğin <code>p::first-letter</code>).</li>",
        "<li><strong>Descendant (boşluk):</strong> <code>div p</code> — div altındaki tüm p etiketleri.</li>",
        "<li><strong>Child (<code>></code>):</strong> <code>div > p</code> — yalnızca bir alt seviyedeki p etiketleri.</li>",
        "<li><strong>Adjacent Sibling (<code>+</code>):</strong> <code>div + p</code> — div'den hemen sonra gelen ilk kardeş p.</li>",
        "<li><strong>General Sibling (<code>~</code>):</strong> <code>div ~ p</code> — div'den sonra gelen tüm kardeş p'ler.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Kitaptaki Örnek: Child (>) ve Pseudo Element",
      description: "Doğrudan çocuk seçicisi ile paragrafın ilk harfini büyütme.",
      mode: "htmlmixed",
      preview: true,
      code: [
        "<style>",
        "  .kutu > p { background: #fff3b0; padding: 6px; }",
        "  .kutu > p::first-letter { font-size: 24px; font-weight: bold; color: #002366; }",
        "</style>",
        "<div class=\"kutu\">",
        "  <p>Doğrudan çocuk paragraf (seçilir).</p>",
        "  <section><p>İçerideki torun paragraf (seçilmez).</p></section>",
        "</div>"
      ].join("\n")
    },
    {
      type: "konu",
      title: "2.5 Basamak Yapısı, Öncelikler ve Kalıtım",
      html: [
        "<ul>",
        "<li><strong>Cascade (Basamaklama):</strong> Tarayıcı kuralları yukarıdan aşağıya toplar; aynı özellik tekrar yazıldıysa en sondaki geçerli olur. <code>!important</code> diğer kuralları ezer.</li>",
        "<li><strong>Öncelik Sırası:</strong> Inline > ID > Attribute > Class > Etiket > <code>*</code>.</li>",
        "<li><strong>Kalıtım (Inheritance):</strong> <code>color</code> gibi bazı özellikler üst elemandan alt elemanlara aktarılır; <code>border</code> gibi özellikler aktarılmaz.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "siralama",
      title: "Pratik 3: CSS Öncelik Sırasını Diz",
      prompt: "En güçlü (öncelikli) kuraldan en zayıf kurala doğru sırala.",
      pieces: [
        "1. Inline yazılan kural",
        "2. Id Seçicisi (#id)",
        "3. Attribute Seçicisi ([attr])",
        "4. Class Seçicisi (.class)",
        "5. Etiket Seçicisi (h1)",
        "6. * Seçicisi"
      ],
      hint: "Inline en üstte, * en alttadır. ID, Attribute'dan; Class, Etiket'ten önceliklidir."
    },
    {
      type: "konu",
      title: "2.6 Renk Formatları, Ölçü Birimleri ve Width/Height",
      html: [
        "<ul>",
        "<li><strong>Renkler:</strong> Hex (<code>#FF0000</code>), Kısa Hex (<code>#F00</code>), RGB (<code>rgb(255,0,0)</code>) ve anahtar kelime (<code>red</code>, <code>aqua</code>).</li>",
        "<li><strong>Mutlak Birimler:</strong> Ekran boyutundan bağımsızdır: <code>px</code>, <code>pt</code>, <code>in</code>.</li>",
        "<li><strong>Bağımlı Birimler:</strong> <code>%</code> (üst öğeye göre), <code>em</code> (font boyutuna göre), <code>rem</code> (kök html boyutuna göre), <code>vh</code> ve <code>vw</code> (ekran yüksekliği/genişliğinin %1'i).</li>",
        "<li><strong>Boyut Sınırları:</strong> <code>width</code>, <code>height</code> yanında taşmayı önlemek için <code>max-width</code> ve <code>max-height</code> kullanılır.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "2.7 Box Sizing ve Background Özellikleri",
      html: [
        "<ul>",
        "<li><strong>box-sizing:</strong> Varsayılan <code>content-box</code> genişliğe padding ve border değerlerini dışarıdan ekler. <code>border-box</code> ise toplam genişliği sabit tutarak taşmayı önler.</li>",
        "<li><strong>Background:</strong> <code>background-color</code>, <code>background-image: url(...)</code>, <code>background-repeat</code> (<code>no-repeat</code>, <code>repeat-x</code>, <code>repeat-y</code>), <code>background-position</code> ve <code>background-attachment</code> (<code>fixed</code>, <code>local</code>, <code>scroll</code>).</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "bosluk",
      title: "Pratik 4: Box Sizing ve Background",
      prompt: "Genişlik hesabına border/padding dahil eden değeri ve arka plan tekrarını kapatan değeri yaz.",
      template: ".kart {\n  box-sizing: {{0}};\n  background-repeat: {{1}};\n  background-attachment: {{2}};\n}",
      answers: ["border-box", "no-repeat", "fixed"],
      hint: "box-sizing için border-box, tekrarı kapatmak için no-repeat, ekrana sabitlemek için fixed kullanılır."
    },
    {
      type: "konu",
      title: "2.8 Eleman Yerleşimi: Display, Position, Z-Index, Overflow",
      html: [
        "<ul>",
        "<li><strong>Display:</strong> <code>inline</code>, <code>block</code>, <code>inline-block</code> (yan yana ama boyutlandırılabilir) ve <code>none</code> (yer kaplamadan kaldırır). <code>visibility: hidden</code> ise yeri koruyarak gizler.</li>",
        "<li><strong>Position:</strong> <code>static</code> (varsayılan), <code>relative</code> (mevcut konumuna göre), <code>absolute</code> (en yakın relative kapsayıcıya göre), <code>fixed</code> (ekrana sabit) ve <code>sticky</code> (kaydırınca yapışır).</li>",
        "<li><strong>Z-Index:</strong> Üst üste gelen öğelerde yüksek değer önde görünür.</li>",
        "<li><strong>Overflow:</strong> Taşma kontrolü için <code>visible</code>, <code>hidden</code>, <code>scroll</code>, <code>auto</code>; eksen bazlı <code>overflow-x</code> ve <code>overflow-y</code> kullanılır.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Kitaptaki Örnek: Z-Index ve Overflow",
      description: "Üst üste binen kutularda z-index önceliği ve overflow: auto ile kaydırma.",
      mode: "htmlmixed",
      preview: true,
      code: [
        "<style>",
        "  .alan { display: flex; gap: 20px; align-items: flex-start; }",
        "  .katman { position: relative; width: 190px; height: 120px; background: #eee; }",
        "  .k { position: absolute; width: 80px; height: 80px; color: #fff; padding: 6px; }",
        "  .k1 { background: #c0392b; left: 10px; top: 10px; }",
        "  .k2 { background: #009B77; left: 45px; top: 20px; z-index: 2; }",
        "  .k3 { background: #002366; left: 80px; top: 30px; z-index: 1; }",
        "  .tasma { width: 180px; height: 100px; border: 1px solid #333; overflow: auto; padding: 6px; }",
        "</style>",
        "<div class=\"alan\">",
        "  <div class=\"katman\"><div class=\"k k1\">1</div><div class=\"k k2\">2 (üst)</div><div class=\"k k3\">3</div></div>",
        "  <div class=\"tasma\">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam amet autem cupiditate dicta doloribus est iure laudantium necessitatibus quas rerum?</div>",
        "</div>"
      ].join("\n")
    },
    {
      type: "editor",
      title: "Bölüm Uygulaması: 4 Adımda Navbar",
      prompt: "Kitaptaki Navbar uygulamasını tamamla: ul için list-style-type: none; sıfırlaması yap, li öğelerini display: inline-block; ile yan yana getir, .navbar'a arka plan rengi ver, a etiketlerinde text-decoration: none; ve a:hover kuralı tanımla.",
      mode: "htmlmixed",
      starterCode: [
        "<style>",
        "  body { margin: 0; padding: 0; font-family: sans-serif; }",
        "  .navbar { color: white; padding: 8px 12px; }",
        "  .navbar-logo { display: inline-block; margin: 0; margin-right: 20px; }",
        "  .navbar-items { display: inline-block; margin: 0; padding: 0; }",
        "  /* Adım 1-4 kurallarını buraya ekle */",
        "</style>",
        "<div class=\"navbar\">",
        "  <h3 class=\"navbar-logo\">Kitap Tanıtım</h3>",
        "  <ul class=\"navbar-items\">",
        "    <li><a href=\"#\">Ana Sayfa</a></li>",
        "    <li><a href=\"#\">Edebiyat</a></li>",
        "    <li><a href=\"#\">Tarih</a></li>",
        "  </ul>",
        "</div>"
      ].join("\n"),
      checks: [
        { type: "includes", value: "list-style-type", message: "ul için list-style-type: none; eklemelisin." },
        { type: "includes", value: "inline-block", message: "li öğelerini yan yana getirmek için display: inline-block; kullanmalısın." },
        { type: "regex", value: "\\.navbar\\s*\\{[^}]*background(-color)?\\s*:", message: ".navbar sınıfına background-color tanımlamalısın." },
        { type: "regex", value: "text-decoration\\s*:\\s*none", message: "Link altı çizgisini kaldırmak için text-decoration: none; eklemelisin." },
        { type: "includes", value: ":hover", message: "Linkler için a:hover kuralı yazmalısın." }
      ],
      hint: ".navbar { background-color: #cc7979; } ul { list-style-type: none; } li { display: inline-block; } a { color: white; text-decoration: none; padding: 4px 8px; } a:hover { background-color: #565151; }"
    },
    {
      type: "quiz",
      title: "Bölüm 2 Sonu: Neler Öğrendik? (10 Soru)",
      questions: [
        {
          q: "Aşağıdakilerden hangisi doğru bir CSS kuralı yazımıdır?",
          options: ["h1 [color:gray;]", "p='color:gray;", "h1{color:gray;}", "h1=\"color:gray;\"", "h1 color:gray;"],
          answer: 2
        },
        {
          q: "External CSS dosyasını HTML dosyasına dahil etmek için gereken tam kod hangisidir?",
          options: [
            "<link rel=\"stylesheet\" href=\"style.css\">",
            "<link rel=\"css\" href=\"style.css\">",
            "<css rel=\"stylesheet\" href=\"style.css\">",
            "<link rel=\"style.css\">",
            "<link rel=\"stylesheet\">"
          ],
          answer: 0
        },
        {
          q: "Aşağıdaki ifadelerden hangisi doğrudur?",
          options: [
            "Margin kutu ile diğer kutular arasındaki boşluktur",
            "Padding kutuyu çevreleyen sınır çizgisidir",
            "Border kutu içinde verilen boşluktur",
            "Border kutunun boyutunun belirtildiği özelliktir",
            "Padding ile oluşturulan kenar çizgisi renklendirilebilir"
          ],
          answer: 0
        },
        {
          q: "Aşağıdakilerden hangisi temel seçicilerden değildir?",
          options: ["Etiket Seçicisi", "x Seçicisi", "Attribute Seçicisi", "Class Seçicisi", "Id Seçicisi"],
          answer: 1
        },
        {
          q: "Aşağıdakilerden hangisi seçici birleştirmelerinde kullanılan simgelerden değildir?",
          options: ["boşluk", ">", "+", "*", "~"],
          answer: 3
        },
        {
          q: "CSS öncelik sıralamasında aşağıdakilerden hangisi diğerlerinden daha önceliklidir?",
          options: ["Attribute seçicisi", "Etiket seçicisi", "Class seçicisi", "* seçicisi", "Id seçicisi"],
          answer: 4
        },
        {
          q: "Arka plan görüntüsünün tekrar edilmesini engellemek için kullanılacak kural hangisidir?",
          options: [
            "background-color: yellow;",
            "background-color: none;",
            "background-repeat: none;",
            "background-repeat: no-repeat;",
            "background-attachment: no-repeat;"
          ],
          answer: 3
        },
        {
          q: "Aşağıdakilerden hangisi position özelliğinin aldığı değerlerden değildir?",
          options: ["static", "inline", "absolute", "sticky", "fixed"],
          answer: 1
        },
        {
          q: "Aşağıdakilerden hangisinde overflow özelliğinin kullanımı yanlış verilmiştir?",
          options: [
            "overflow: hidden;",
            "overflow: auto;",
            "overflow: visible;",
            "overflow: none;",
            "overflow: scroll;"
          ],
          answer: 3
        },
        {
          q: "Öğeyi ekrandan kaldırmak için kullanılabilecek doğru kod hangisidir?",
          options: [
            "display: inline-block;",
            "display: block;",
            "display: none;",
            "display: inline;",
            "display: disable;"
          ],
          answer: 2
        }
      ]
    }
  ]
};