const t = (tag) => `<code>${"&"}lt;${tag}${"&"}gt;</code>`;

window.BOLUM_DATA = {
  id: "bolum-1",
  kur: "kur-1",
  badge: "Kur 1 • Tasarım",
  title: "Bölüm 1: HTML (Hiper Metin İşaretleme Dili)",
  nextUrl: "./unite-2",
  slides: [
    {
      type: "konu",
      title: "1.1 World Wide Web ve HTML Nedir?",
      html: [
        "<p>1960'larda ARPANET ile temelleri atılan internet üzerinde belgelerin URL adresleriyle tanımlandığı sisteme <strong>World Wide Web (WWW)</strong> denir. Bu dosyalar sunuculardan tarayıcılara <strong>HTTP</strong> protokolü ile aktarılır.</p>",
        "<ul>",
        "<li><strong>Tim Berners-Lee:</strong> HTML'yi 1989'da tasarladı, 1991'de tüm dünyanın kullanımına sundu.</li>",
        "<li><strong>W3C (1994):</strong> Dünya çapında web standartlarını belirleyen kuruluştur.</li>",
        "<li><strong>SEO:</strong> Arama motorları (Google, Bing, Yandex) web sayfalarını W3C kurallarına ve doğru HTML etiketlerine göre sıralar.</li>",
        "<li><strong>HTML:</strong> Bir programlama dili değil, <em>işaretleme (markup)</em> dilidir. Yalnızca HTML ile hazırlanan sayfalara <strong>statik web sayfaları</strong> denir ve derleme olmadan tarayıcıda çalışır.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "1.2 HTML Sürümleri ve HTML5 Yenilikleri",
      html: [
        "<ul>",
        "<li><strong>HTML 1.0:</strong> Metin ve resim gibi temel öğeleri destekledi; tablo, form ve stil desteği yoktu.</li>",
        "<li><strong>HTML 2.0 (1995):</strong> Form ve tablo etiketleri eklendi, W3C standartlaştırmayı başlattı.</li>",
        "<li><strong>HTML 3.2 (1997):</strong> Formlar standartlaştı ve CSS desteği başladı.</li>",
        "<li><strong>HTML 4.01 (1999):</strong> Harici CSS dosyası bağlama desteği geldi.</li>",
        "<li><strong>HTML5 (2014):</strong> Güncel sürümdür. <code>email</code>, <code>password</code> gibi girdi tipleri, " + t("audio") + " ses etiketi ve " + t("header") + ", " + t("section") + " gibi <strong>semantik (anlamsal)</strong> etiketlerle geldi.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "1.3 HTML Yapısı ve İç İçe Etiketler",
      html: [
        "<p>Bir içerik açılış ve kapanış etiketleri arasına alınır. İç içe etiketlerde <strong>en son açılan etiket ilk kapatılır</strong>. Kapanış gerektirmeyen tekli etiketlere " + t("br/") + " örnek verilebilir.</p>",
        "<ul>",
        "<li>" + t("!DOCTYPE html") + ": Dosyanın HTML5 formatında olduğunu tarayıcıya bildirir, kapatılmaz.</li>",
        "<li>" + t('html lang="tr"') + ": Sayfa dilini Türkçe olarak belirtir.</li>",
        "<li>" + t("head") + ": Sayfanın genel bilgilerini tutar; " + t("title") + " sekme başlığını, " + t('meta charset="utf-8"') + " Türkçe karakter desteğini, " + t('meta name="author" content="..."') + " yazar bilgisini verir.</li>",
        "<li>" + t("body") + ": Tarayıcıda kullanıcıya gösterilen tüm içerik bu bölümde yer alır.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Kitaptaki İlk Web Sayfası",
      description: "Temel HTML5 belgesi ve tarayıcı çıktısı.",
      mode: "htmlmixed",
      preview: true,
      code: [
        "<!DOCTYPE html>",
        "<html lang=\"tr\">",
        "<head>",
        "  <meta charset=\"utf-8\">",
        "  <title>İlk Sayfa</title>",
        "</head>",
        "<body>",
        "  <div>",
        "    <p>Merhaba Dünya!</p>",
        "  </div>",
        "</body>",
        "</html>"
      ].join("\n")
    },
    {
      type: "siralama",
      title: "Pratik 1: HTML İskeletini Sırala",
      prompt: "Geçerli bir HTML5 sayfasının temel parçalarını yukarıdan aşağıya doğru diz.",
      pieces: [
        "<!DOCTYPE html>",
        "<html lang=\"tr\">",
        "<head><meta charset=\"utf-8\"><title>İlk Sayfa</title></head>",
        "<body><div><p>Merhaba Dünya!</p></div></body>",
        "</html>"
      ],
      hint: "Önce DOCTYPE bildirimi, sonra html açılışı, head, body ve en son html kapanışı gelir."
    },
    {
      type: "konu",
      title: "1.4 Geliştirme Ortamı, Chrome DevTools ve Git",
      html: [
        "<ul>",
        "<li><strong>Chrome Geliştirici Araçları:</strong> Sağ tık → <em>İncele</em> veya <code>F12</code> ile açılır. <em>Elements</em> sekmesi kaynak kodu değil canlı <strong>DOM</strong> yapısını gösterir; kaynak kodu için <em>Sayfa Kaynağını Görüntüle</em> seçilmelidir.</li>",
        "<li><strong>VS Code (VSC):</strong> Kod renklendirme, otomatik tamamlama ve hata ayıklama sağlar. Boş HTML dosyasında <code>! + Tab</code> iskeleti oluşturur, <code>lorem5 + Tab</code> 5 kelimelik taslak metin üretir.</li>",
        "<li><strong>Versiyon Kontrol Sistemi (Git / GitHub):</strong> Dosya değişikliklerini kayıt altına alır, ekip çalışmasını ve önceki sürüme dönmeyi sağlar. Geliştiriciler kendi <code>branch</code> dallarında çalışıp <code>master branch</code> ile birleştirme onayı ister.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "1.5 Başlık ve Paragraf Etiketleri",
      html: [
        "<p>Başlık hiyerarşisi en büyükten en küçüğe " + t("h1") + " ile " + t("h6") + " arasındadır. Varsayılan olarak " + t("h1") + " yaklaşık <strong>2em</strong>, " + t("h6") + " ise <strong>0.67em</strong> boyutundadır.</p>",
        "<p>Paragraflar " + t("p") + " etiketi ile tanımlanır; tarayıcı paragraf öncesine ve sonrasına otomatik boşluk ekler. Metinlerin aşırı uzun tek paragraf hâlinde yazılması okunabilirliği ve SEO performansını olumsuz etkiler.</p>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Kitaptaki Örnek: Başlık Hiyerarşisi ve Paragraf",
      description: "h1'den h6'ya kadar başlık boyutları ile paragraf arasındaki fark.",
      mode: "htmlmixed",
      preview: true,
      code: [
        "<h1>Başlık 1 (h1)</h1>",
        "<h2>Başlık 2 (h2)</h2>",
        "<h3>Başlık 3 (h3)</h3>",
        "<h4>Başlık 4 (h4)</h4>",
        "<h5>Başlık 5 (h5)</h5>",
        "<h6>Başlık 6 (h6)</h6>",
        "<p>Bu bir paragraf metnidir.</p>"
      ].join("\n")
    },
    {
      type: "konu",
      title: "1.6 Metin Biçimlendirme ve Alıntı Etiketleri",
      html: [
        "<ul>",
        "<li>" + t("b") + " kalın yazar; " + t("strong") + " kalın yazar ve SEO için anahtar kelime vurgular.</li>",
        "<li>" + t("i") + " italik yazar; " + t("em") + " ekran okuyucularda vurgulu okunur.</li>",
        "<li>" + t("mark") + " metnin arka planını sarı renkle vurgular.</li>",
        "<li>" + t("del") + " üzerini çizer; " + t("ins") + " silinen metnin yerine ekleneni gösterir (alt çizgi için " + t("u") + " de kullanılır).</li>",
        "<li>" + t("small") + " daha küçük metin oluşturur.</li>",
        "<li>" + t('abbr title="..."') + " kısaltmanın uzun hâlini fare üzerine gelince gösterir.</li>",
        "<li>" + t("q") + " kısa alıntıyı tırnak içine alır; " + t('blockquote cite="..."') + " uzun blok alıntı yapar ve kaynak belirtir.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Kitaptaki Örnek: Biçimlendirme ve Alıntılar",
      description: "Metin içi vurgulama ve alıntı etiketlerinin tarayıcı çıktısı.",
      mode: "htmlmixed",
      preview: true,
      code: [
        "<p>Metin içinde <b>kalın</b> ve <strong>SEO vurgulu</strong> kelimeler.</p>",
        "<p>Metin içinde <i>italik</i> ve <em>vurgulu</em> kelimeler.</p>",
        "<p>Arka planı <mark>işaretli</mark>, <del>eski</del> <ins>yeni</ins> ve <small>küçük</small> metin.</p>",
        "<p><abbr title=\"Dünya Sağlık Örgütü\">WHO</abbr> 1948 yılında kuruldu.</p>",
        "<p>Hedef: <q>Doğayla uyum içinde bir gelecek.</q></p>",
        "<blockquote cite=\"https://www.worldwildlife.org\">Uzun alıntı bloğu örneği.</blockquote>"
      ].join("\n")
    },
    {
      type: "bosluk",
      title: "Pratik 2: Biçimlendirme Etiketleri",
      prompt: "SEO uyumlu kalın vurgu, sarı arka planlı vurgu ve kısaltma etiketlerini tamamla.",
      template: "<p>Bu ders {{0}}uygulamalı{{1}} olarak işlenir.</p>\n<p>Sınavda {{2}}önemli{{3}} başlıkları not al.</p>\n<{{4}} title=\"World Wide Web Consortium\">W3C</abbr>",
      answers: ["<strong>", "</strong>", "<mark>", "</mark>", "abbr"],
      hint: "Kalın vurgu strong, sarı vurgu mark, kısaltma etiketi abbr'dir."
    },
    {
      type: "konu",
      title: "1.7 Resim Etiketi ve Linkler",
      html: [
        "<ul>",
        "<li><strong>Resim:</strong> " + t('img src="yol" alt="açıklama" width="500" height="600"') + " kapanış etiketi gerektirmez. <code>alt</code> metni resim yüklenmezse görünür, ekran okuyucular ve SEO tarafından kullanılır. Büyük görseller sayfa açılışını yavaşlatacağından optimize edilmelidir.</li>",
        "<li><strong>Link:</strong> " + t('a href="adres" target="_blank" title="ipucu"') + "Metin" + t("/a") + " şeklinde yazılır. <code>target=\"_self\"</code> aynı sekmede, <code>target=\"_blank\"</code> yeni sekmede açar. " + t("a") + " içine " + t("img") + " koyarak resme tıklanabilir link verilebilir.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "1.8 Listeler (Sıralı, Sırasız ve Açıklama)",
      html: [
        "<ul>",
        "<li><strong>Sıralı Liste (" + t("ol") + "):</strong> Elemanları " + t("li") + " ile numaralandırır. <code>type</code> özelliği <code>1</code>, <code>A</code>, <code>a</code>, <code>I</code>, <code>i</code> değerlerini alır. <code>start</code> özelliği başlangıç sayısını belirler.</li>",
        "<li><strong>Sırasız Liste (" + t("ul") + "):</strong> Elemanları madde işareti (nokta) ile sıralar.</li>",
        "<li><strong>Açıklama Listesi (" + t("dl") + "):</strong> Başlık için " + t("dt") + ", açıklama metni için " + t("dd") + " alt etiketlerini kullanır.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Kitaptaki Örnek: Liste Türleri",
      description: "Roma rakamlı, 5'ten başlayan sıralı liste, sırasız liste ve açıklama listesi.",
      mode: "htmlmixed",
      preview: true,
      code: [
        "<ol type=\"I\"><li>Ankara</li><li>İstanbul</li><li>Eskişehir</li></ol>",
        "<ol start=\"5\"><li>Ankara</li><li>İstanbul</li><li>Eskişehir</li></ol>",
        "<ul><li>Ankara</li><li>İstanbul</li><li>Eskişehir</li></ul>",
        "<dl>",
        "  <dt>Kahve</dt><dd>Siyah sıcak içecek</dd>",
        "  <dt>Süt</dt><dd>Beyaz soğuk içecek</dd>",
        "</dl>"
      ].join("\n")
    },
    {
      type: "editor",
      title: "Pratik 3: Liste ve Link Uygulaması",
      prompt: "Sayfaya bir <h2> başlığı, 3'ten başlayan sıralı bir liste (<ol start=\"3\">) içinde en az 3 <li> elemanı ve yeni sekmede açılan (target=\"_blank\") bir <a> bağlantısı ekle.",
      mode: "htmlmixed",
      starterCode: [
        "<h2>Gezilecek Yerler</h2>",
        "<!-- Listeyi ve linki buraya ekle -->",
        ""
      ].join("\n"),
      checks: [
        { type: "tag", value: "h2", message: "Bir <h2> başlığı eklemelisin." },
        { type: "includes", value: "start=\"3\"", message: "Sıralı listede start=\"3\" özelliğini kullanmalısın." },
        { type: "tagCount", selector: "ol li", min: 3, message: "Sıralı liste içinde en az 3 adet <li> olmalı." },
        { type: "includes", value: "target=\"_blank\"", message: "Linkin yeni sekmede açılması için target=\"_blank\" eklemelisin." }
      ],
      hint: "<ol start=\"3\"><li>Bursa</li><li>Eskişehir</li><li>Çanakkale</li></ol><a href=\"https://btugecerken.com\" target=\"_blank\">BTÜ Geçerken</a>"
    },
    {
      type: "konu",
      title: "1.9 Görüntü Seviyeleri (DIV & SPAN) ve Semantik Etiketler",
      html: [
        "<ul>",
        "<li><strong>Block (" + t("div") + "):</strong> İçerikten bağımsız tüm satırı (%100) kaplar; sonraki eleman alt satırdan başlar.</li>",
        "<li><strong>Inline (" + t("span") + "):</strong> Yalnızca içeriği kadar alan kaplar; yan yana dizilebilir.</li>",
        "<li><strong>Semantik Etiketler:</strong> " + t("div") + " ve " + t("span") + " anlamsal bilgi vermez. SEO ve bakım kolaylığı için başlıkta " + t("header") + ", menüde " + t("nav") + ", bölümlerde " + t("section") + ", makalede " + t("article") + ", yan panelde " + t("aside") + " ve alt bilgide " + t("footer") + " önerilir.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Kitaptaki Örnek: DIV vs SPAN",
      description: "Block ve inline davranışının kenarlıkla gösterimi.",
      mode: "htmlmixed",
      preview: true,
      code: [
        "<div style=\"border:1px solid #002366; margin-bottom:4px;\">Div içeriği 1</div>",
        "<div style=\"border:1px solid #002366; margin-bottom:8px;\">Div içeriği 2</div>",
        "<span style=\"border:1px solid #009B77;\">Span içeriği 1</span>",
        "<span style=\"border:1px solid #009B77;\">Span içeriği 2</span>"
      ].join("\n")
    },
    {
      type: "konu",
      title: "1.10 Tablolar, Formlar ve iFrame",
      html: [
        "<ul>",
        "<li><strong>Tablo:</strong> " + t("table") + " içinde başlıklar " + t("thead") + " / " + t("th") + ", veriler " + t("tbody") + " / " + t("td") + ", satırlar " + t("tr") + " ile kurulur. Yatay birleştirme için <code>colspan</code>, dikey birleştirme için <code>rowspan</code> kullanılır.</li>",
        "<li><strong>Form:</strong> " + t('form action="..."') + " içinde " + t("label for=\"id\"") + " ile " + t("input id=\"id\"") + " birbirine bağlanır (<code>id</code> sayfada benzersiz olmalıdır). Uzun metin için " + t('textarea rows="" cols=""') + ", açılır liste için " + t("select") + "/" + t("option value=\"\"") + ", gönderim için " + t('button type="submit"') + " kullanılır.</li>",
        "<li><strong>iFrame:</strong> Başka bir sayfayı veya YouTube videosunu gömmek için " + t('iframe src="..." width="..." height="..."') + t("/iframe") + " kullanılır.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Kitaptaki Örnek: Tablo ve Personel Formu",
      description: "Bölüm 1'deki personel tablosu ve kayıt formu.",
      mode: "htmlmixed",
      preview: true,
      code: [
        "<table border=\"1\" cellpadding=\"6\" style=\"border-collapse:collapse; margin-bottom:14px;\">",
        "  <thead><tr><th>Çalışan Adı</th><th>Birimi</th><th>Yaşı</th></tr></thead>",
        "  <tbody>",
        "    <tr><td>Ahmet</td><td>Bilişim</td><td>30</td></tr>",
        "    <tr><td>Ayşe</td><td>İnsan Kaynakları</td><td>29</td></tr>",
        "  </tbody>",
        "</table>",
        "<form action=\"personel_kayit.php\">",
        "  <label for=\"ad\">Adı:</label> <input type=\"text\" id=\"ad\">",
        "  <label for=\"birim\">Birimi:</label>",
        "  <select id=\"birim\"><option value=\"bilisim\">Bilişim</option><option value=\"ik\">İK</option></select>",
        "  <label for=\"yas\">Yaşı:</label> <input type=\"number\" id=\"yas\" style=\"width:60px;\">",
        "  <button type=\"submit\">Kaydet</button>",
        "</form>"
      ].join("\n")
    },
    {
      type: "bosluk",
      title: "Pratik 4: Hücre Birleştirme ve Form",
      prompt: "Yatay hücre birleştirme özelliğini, şifre giriş tipini ve gönderme butonu tipini tamamla.",
      template: "<td {{0}}=\"2\">Birleşik Hücre</td>\n<input type=\"{{1}}\" id=\"sifre\">\n<button type=\"{{2}}\">Gönder</button>",
      answers: ["colspan", "password", "submit"],
      hint: "Yatay birleştirme colspan, parola girişi password, gönderim butonu submit'tir."
    },
    {
      type: "editor",
      title: "Bölüm Uygulaması: Kitap Listeleme Sayfası",
      prompt: "Kitaptaki list.html uygulaması gibi <header>, <section> içinde en az iki <article> kartı oluştur. Her kartta <h3> kitap adı, <table> ile yazar/yıl bilgisi ve detay sayfasına giden bir <a> bağlantısı olsun.",
      mode: "htmlmixed",
      starterCode: [
        "<header>",
        "  <h1>Kitap Listeleme Uygulaması</h1>",
        "  <hr>",
        "</header>",
        "<section>",
        "  <article>",
        "    <h3>Çalıkuşu</h3>",
        "    <table><tbody><tr><td>Yazar</td><td><b>Reşat Nuri Güntekin</b></td></tr></tbody></table>",
        "    <a href=\"calikusu.html\">Detay...</a>",
        "  </article>",
        "  <hr>",
        "  <!-- İkinci kitap kartını buraya ekle -->",
        "</section>"
      ].join("\n"),
      checks: [
        { type: "tag", value: "header", message: "Sayfada <header> bulunmalı." },
        { type: "tagCount", selector: "section article", min: 2, message: "<section> içinde en az 2 adet <article> kartı oluşturmalısın." },
        { type: "tagCount", selector: "article table", min: 2, message: "Her <article> kartında özet bilgiler için bir <table> olmalı." },
        { type: "tagCount", selector: "article a", min: 2, message: "Her <article> kartında detay linki (<a>) bulunmalı." }
      ],
      hint: "İlk article bloğunu kopyalayıp Yaban (Yakup Kadri Karaosmanoğlu) veya Küçük Ağa (Tarık Buğra) olarak düzenleyebilirsin."
    },
    {
      type: "quiz",
      title: "Bölüm 1 Sonu: Neler Öğrendik? (10 Soru)",
      questions: [
        {
          q: "W3C'nin kuruluş amacı aşağıdakilerden hangisidir?",
          options: [
            "Programcılar için gerekli programları hazırlamak",
            "Dünya çapında tüm ağlar için standardı belirlemek",
            "Stil şablonları kullanılmasını sağlamak",
            "HTML programlama dilini tasarlamak",
            "Web sayfalarını görüntülemek için tarayıcı hazırlamak"
          ],
          answer: 1
        },
        {
          q: "Web sayfasının sekme başlığına 'Web Arayüz Programlama' yazmak için hangisi yapılmalıdır?",
          options: [
            "head kısmına title etiketi eklenmelidir",
            "body kısmına h1 etiketi yazılmalıdır",
            "head etiketine title özelliği verilmelidir",
            "head kısmına h1 etiketi yazılmalıdır",
            "html etiketine title özelliği girilmelidir"
          ],
          answer: 0
        },
        {
          q: "Google Chrome tarayıcısında bir elemanın HTML kodunu görmek için ne yapılmalıdır?",
          options: [
            "F11 tuşuna basılmalıdır",
            "Eleman üzerine sağ tıklayıp İncele seçilmelidir",
            "CTRL+SHIFT+R tuşlarına basılmalıdır",
            "Console menüsü açılmalıdır",
            "CTRL+SHIFT+E tuşlarına basılmalıdır"
          ],
          answer: 1
        },
        {
          q: "Aşağıdakilerden hangisi IDE kullanmanın avantajlarından değildir?",
          options: [
            "Kodu renklendirerek vurgulama yapar",
            "Versiyon kontrol sistemleriyle entegre olur",
            "Veri tabanı bağlantısı yapabilir",
            "Hata ayıklamaya yardımcı olur",
            "Arama motorları için web sayfalarını etiketler"
          ],
          answer: 4
        },
        {
          q: "Aşağıdakilerden hangisi geçerli bir başlık etiketi tanımıdır?",
          options: [
            "<b>Bu Bir Başlıktır.<b>",
            "<p title=\"Bu bir Başlıktır.\"/>",
            "<h4>Bu Bir Başlıktır.</h4>",
            "<h7>Bu Bir Başlıktır.</h7>",
            "<h6>Bu Bir Başlıktır.<h6>"
          ],
          answer: 2
        },
        {
          q: "'Lorem ipsum dolor sit amet.' metnini paragraf olarak gösteren doğru kod hangisidir?",
          options: [
            "<b>Lorem ipsum dolor sit amet.<b>",
            "<p>Lorem ipsum dolor sit amet.</p>",
            "<h4>Lorem ipsum dolor sit amet.</h4>",
            "<h7>Lorem ipsum dolor sit amet.</h7>",
            "<h6>Lorem ipsum dolor sit amet.<h6>"
          ],
          answer: 1
        },
        {
          q: "'https://www.anadolu.edu.tr' adresine 'Anadolu Üniversitesi' metni ile doğru link kodu hangisidir?",
          options: [
            "<a>https://www.anadolu.edu.tr</a>",
            "<li href=\"https://www.anadolu.edu.tr\">Anadolu Üniversitesi</li>",
            "<a href=\"https://www.anadolu.edu.tr\">Anadolu Üniversitesi</a>",
            "<a link=\"https://www.anadolu.edu.tr\">Anadolu Üniversitesi</a>",
            "<li link=\"https://www.anadolu.edu.tr\">Anadolu Üniversitesi</li>"
          ],
          answer: 2
        },
        {
          q: "Aşağıdakilerden hangisi semantik etiketlerden değildir?",
          options: ["<article>", "<header>", "<section>", "<div>", "<nav>"],
          answer: 3
        },
        {
          q: "HTML sayfasına resim eklemek için kullanılan doğru kod hangisidir?",
          options: [
            "<img src=\"img_girl.jpg\" alt=\"Girl\" width=\"500\" height=\"600\">",
            "<li href=\"img_girl.jpg\">Girl</li>",
            "<a link=\"img_girl.jpg\">Girl</a>",
            "<iframe src=\"img_girl.jpg\" width=\"400\" height=\"400\"></iframe>",
            "<img link=\"img_girl.jpg\" alt=\"Girl\" width=\"500\" height=\"600\">"
          ],
          answer: 0
        },
        {
          q: "3'ten başlayan sıralı listeyi oluşturan HTML etiketi hangisidir?",
          options: [
            "<ul start=\"3\">...</ul>",
            "<ol>...</ol>",
            "<sl start=\"III\">...</sl>",
            "<ol start=\"III\">...</ol>",
            "<ol start=\"3\">...</ol>"
          ],
          answer: 4
        }
      ]
    }
  ]
};