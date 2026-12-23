const t = (tag) => `<code>${"&"}lt;${tag}${"&"}gt;</code>`;

window.BOLUM_DATA = {
  id: "bolum-5",
  kur: "kur-2",
  badge: "Kur 2 • Programlama",
  title: "Bölüm 5: JavaScript Temelleri",
  nextUrl: "./unite-6",
  slides: [
    {
      type: "konu",
      title: "5.1 JavaScript Nedir ve Çalışma Ortamı",
      html: [
        "<p><strong>JavaScript</strong>, statik HTML ve CSS sayfalarına etkileşim ve dinamik davranış kazandıran, tarayıcıda doğrudan yorumlanarak çalışan betik (script) dilidir. Web'in üç temel ayağında HTML iskeleti, CSS görünümü, JavaScript ise mantığı ve davranışı yönetir.</p>",
        "<ul>",
        "<li><strong>Tarayıcı Konsolu:</strong> Chrome'da <code>F12</code> → <em>Console</em> sekmesi üzerinden kodlar anında denenebilir ve hata mesajları izlenebilir.</li>",
        "<li><strong>VS Code & Live Server:</strong> Dosya kaydedildiğinde tarayıcıyı otomatik yenileyerek geliştirme sürecini hızlandırır.</li>",
        "<li><strong>Node.js (Genel Bilgi):</strong> JavaScript'i tarayıcı dışında, sunucu tarafında da çalıştırmaya imkân tanır.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "5.2 Söz Dizimi, Yerleşim ve Çıktı Alma",
      html: [
        "<ul>",
        "<li><strong>Dâhilî (Internal) Yerleşim:</strong> Kodlar HTML içinde " + t("script") + " ve " + t("/script") + " etiketleri arasına yazılır. HTML öğelerinin önce yüklenmesi için genellikle " + t("body") + " kapanışından hemen önce yer alır.</li>",
        "<li><strong>Harici (External) Yerleşim:</strong> Kodlar ayrı bir <code>.js</code> dosyasına yazılıp " + t('script src="app.js"') + t("/script") + " ile sayfaya bağlanır.</li>",
        "<li><strong>Söz Dizimi Kuralları:</strong> JavaScript büyük/küçük harf duyarlıdır. İfadeler genellikle noktalı virgül (<code>;</code>) ile sonlandırılır. Kod blokları süslü parantez <code>{ ... }</code> içinde toplanır.</li>",
        "<li><strong>Yorum Satırları:</strong> Tek satır için <code>//</code>, çok satır için <code>/* ... */</code> kullanılır.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Örnek: İlk JavaScript Kodu ve Konsol Çıktıları",
      description: "console.log ile metin, sayı ve ifade sonuçlarını konsola yazdırma.",
      mode: "javascript",
      preview: true,
      code: [
        "// Tek satır yorum",
        "console.log(\"Merhaba JavaScript!\");",
        "console.log(10 + 25);",
        "/* Çok satırlı yorum:",
        "   değişken değerlerini metinle birleştirme */",
        "let ders = \"Web Arayüz Programlama\";",
        "console.log(\"Ders: \" + ders);"
      ].join("\n")
    },
    {
      type: "konu",
      title: "5.3 Değişkenler (var, let, const) ve İsimlendirme Kuralları",
      html: [
        "<p><strong>Değişkenler</strong>, program boyunca kullanılacak verileri bellekte adlandırarak saklar.</p>",
        "<ul>",
        "<li><code>var</code>: Eski yöntemdir. Aynı isimle tekrar tanımlanabilir ve blok sınırlarını yok sayarak karmaşaya yol açabilir.</li>",
        "<li><code>let</code>: Modern tanımlamadır. Değeri sonradan değiştirilebilir ancak aynı kapsam içinde yeniden tanımlanamaz.</li>",
        "<li><code>const</code>: Sabit tanımlar. İlk değer atandıktan sonra yeniden atama yapılamaz.</li>",
        "<li><strong>İsimlendirme Kuralları:</strong> Harf, <code>_</code> veya <code>$</code> ile başlamalıdır; rakamla başlayamaz. Boşluk içeremez ve ayrılmış kelimeler (<code>let</code>, <code>if</code>, <code>return</code> vb.) kullanılamaz. Standart olarak <code>camelCase</code> (örneğin <code>ogrenciNo</code>, <code>toplamTutar</code>) tercih edilir.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "5.4 Değişkenlerin Kapsamı (Scope)",
      html: [
        "<p>Bir değişkenin kodun hangi bölümlerinden erişilebilir olduğunu <strong>kapsam (scope)</strong> belirler.</p>",
        "<ul>",
        "<li><strong>Global Scope:</strong> Herhangi bir fonksiyon veya blok dışında tanımlanır; sayfanın her yerinden erişilir.</li>",
        "<li><strong>Function Scope:</strong> Fonksiyon içinde <code>var</code>, <code>let</code> veya <code>const</code> ile tanımlanır; yalnızca o fonksiyon içinde geçerlidir.</li>",
        "<li><strong>Block Scope:</strong> <code>if</code>, <code>for</code> gibi <code>{ ... }</code> blokları içinde tanımlanan <code>let</code> ve <code>const</code> değişkenleri blok dışından erişilemez. <code>var</code> blok kapsamını tanımaz, dışarı sızar.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Örnek: Block Scope Farkı (let vs var)",
      description: "if bloğu içinde tanımlanan var dışarı sızarken let yalnızca blok içinde yaşar.",
      mode: "javascript",
      preview: true,
      code: [
        "if (true) {",
        "  var eskiDegisken = \"var dışarı sızar\";",
        "  let yeniDegisken = \"let blok içinde kalır\";",
        "  console.log(yeniDegisken);",
        "}",
        "console.log(eskiDegisken);",
        "console.log(typeof yeniDegisken); // undefined"
      ].join("\n")
    },
    {
      type: "konu",
      title: "5.5 Veri Türleri (Data Types) ve typeof",
      html: [
        "<p>JavaScript dinamik tipli bir dildir. Değişkenin türü, içine atanan değere göre otomatik belirlenir ve <code>typeof</code> operatörüyle sorgulanır.</p>",
        "<ul>",
        "<li><strong>String (Metin):</strong> Tek tırnak, çift tırnak veya ters tırnak (<code>` `</code>) içinde yazılır.</li>",
        "<li><strong>Number (Sayı):</strong> Hem tam sayıları hem ondalıklı sayıları kapsar (<code>42</code>, <code>3.14</code>).</li>",
        "<li><strong>Boolean (Mantıksal):</strong> Yalnızca <code>true</code> veya <code>false</code> değeri alır.</li>",
        "<li><strong>Undefined:</strong> Tanımlanmış ama henüz değer atanmamış değişkendir.</li>",
        "<li><strong>Null:</strong> Bilerek 'boş / değer yok' anlamında atanan özel değerdir (<code>typeof null</code> tarihsel bir bug nedeniyle <code>\"object\"</code> döner).</li>",
        "<li><strong>Object ve Array:</strong> Birden fazla veriyi anahtar-değer çifti (<code>{ ad: 'Ali' }</code>) veya sıralı liste (<code>[10, 20, 30]</code>) olarak tutar.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "bosluk",
      title: "Pratik 1: Değişken ve Veri Türü",
      prompt: "Değiştirilemez bir sabit tanımla, değişebilir bir sayaç oluştur ve veri türünü konsola yazdır.",
      template: "{{0}} PI = 3.14;\n{{1}} sayac = 1;\nsayac = 2;\nconsole.log({{2}} sayac);",
      answers: ["const", "let", "typeof"],
      hint: "Sabit için const, değişebilir değer için let, veri türünü görmek için typeof kullanılır."
    },
    {
      type: "konu",
      title: "5.6 Operatörler: Aritmetik ve Atama",
      html: [
        "<ul>",
        "<li><strong>Aritmetik Operatörler:</strong> <code>+</code> (toplama / metin birleştirme), <code>-</code> (çıkarma), <code>*</code> (çarpma), <code>/</code> (bölme), <code>%</code> (mod / kalan bulma), <code>**</code> (üs alma).</li>",
        "<li><strong>Artırma / Azaltma:</strong> <code>x++</code> (1 artırır), <code>x--</code> (1 azaltır).</li>",
        "<li><strong>Atama Operatörleri:</strong> <code>=</code> (atama), <code>+=</code> (toplayarak ata), <code>-=</code> (çıkararak ata), <code>*=</code> (çarparak ata), <code>/=</code> (bölerek ata), <code>%=</code> (kalanını ata).</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "5.7 Operatörler: Karşılaştırma ve Mantıksal",
      html: [
        "<ul>",
        "<li><strong>Eşitlik Farkı:</strong> <code>==</code> yalnızca değerleri karşılaştırır (<code>5 == \"5\"</code> → <code>true</code>). <code>===</code> hem değeri hem veri tipini karşılaştırır (<code>5 === \"5\"</code> → <code>false</code>). Benzer şekilde <code>!=</code> ve <code>!==</code> vardır.</li>",
        "<li><strong>Büyüklük / Küçüklük:</strong> <code>></code>, <code><</code>, <code>>=</code>, <code><=</code>.</li>",
        "<li><strong>Mantıksal VE (<code>&&</code>):</strong> Tüm koşullar doğruysa <code>true</code> döner.</li>",
        "<li><strong>Mantıksal VEYA (<code>||</code>):</strong> En az bir koşul doğruysa <code>true</code> döner.</li>",
        "<li><strong>Mantıksal DEĞİL (<code>!</code>):</strong> Sonucu tersine çevirir (<code>!true</code> → <code>false</code>).</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "editor",
      title: "Pratik 2: Operatörlerle Ortalama ve Geçme Kontrolü",
      prompt: "vize (40%) ve final (60%) notlarından ortalamayı hesapla. Ortalama 50 veya üzeri VE final 45 veya üzeriyse true, değilse false yazdır.",
      mode: "javascript",
      starterCode: [
        "let vize = 60;",
        "let final = 70;",
        "// ortalamayı ve gectiMi boolean değişkenini hesapla",
        "let ortalama = 0;",
        "let gectiMi = false;",
        "console.log(\"Ortalama:\", ortalama);",
        "console.log(\"Geçti mi:\", gectiMi);"
      ].join("\n"),
      checks: [
        { type: "includes", value: "&&", message: "İki koşulu aynı anda kontrol etmek için && kullanmalısın." },
        { type: "console", value: "66", message: "60*0.4 + 70*0.6 = 66 olmalı." },
        { type: "console", value: "true", message: "Geçti mi sonucu true olmalı." }
      ],
      hint: "let ortalama = vize * 0.4 + final * 0.6; let gectiMi = ortalama >= 50 && final >= 45;"
    },
    {
      type: "konu",
      title: "5.8 Koşullu İfadeler: if / else if / else",
      html: [
        "<p>Bir koşulun doğruluğuna göre programın akışını yönlendirir:</p>",
        "<ul>",
        "<li><code>if (koşul)</code>: Koşul <code>true</code> ise çalışır.</li>",
        "<li><code>else if (koşul)</code>: Önceki koşul yanlışsa yeni bir koşul dener; istenildiği kadar eklenebilir.</li>",
        "<li><code>else</code>: Hiçbir koşul sağlanmazsa çalışacak varsayılan bloktur.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "5.9 Koşullu İfadeler: switch Yapısı",
      html: [
        "<p>Tek bir değişkenin birden fazla sabit değerle eşleşmesini kontrol ederken <code>if / else if</code> zincirine göre daha okunaklıdır.</p>",
        "<ul>",
        "<li>Her <code>case değer:</code> bloğunun sonunda <code>break;</code> yazılmalıdır; aksi hâlde bir sonraki <code>case</code> bloğu da çalışmaya devam eder.</li>",
        "<li>Hiçbir durum eşleşmezse <code>default:</code> bloğu çalışır.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Örnek: switch ile Gün Seçimi",
      description: "Sayıya göre haftanın gününü konsola yazdıran switch-case yapısı.",
      mode: "javascript",
      preview: true,
      code: [
        "let gun = 3;",
        "switch (gun) {",
        "  case 1: console.log(\"Pazartesi\"); break;",
        "  case 2: console.log(\"Salı\"); break;",
        "  case 3: console.log(\"Çarşamba\"); break;",
        "  default: console.log(\"Geçersiz gün\");",
        "}"
      ].join("\n")
    },
    {
      type: "konu",
      title: "5.10 Döngüler: for ve while",
      html: [
        "<ul>",
        "<li><strong>for Döngüsü:</strong> Tekrar sayısı önceden bilindiğinde kullanılır: <code>for (başlangıç; koşul; artış) { ... }</code></li>",
        "<li><strong>while Döngüsü:</strong> Koşul <code>true</code> olduğu sürece tekrarlanır. Koşulu bozacak güncelleme unutulursa sonsuz döngüye girer.</li>",
        "<li><strong>break:</strong> Döngüyü anında ve tamamen sonlandırır.</li>",
        "<li><strong>continue:</strong> Sadece o adımı atlayıp bir sonraki adıma geçer.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "editor",
      title: "Pratik 3: for Döngüsü ile Çift Sayıları Yazdır",
      prompt: "1'den 10'a kadar (10 dahil) dönen bir for döngüsü yaz ve yalnızca çift sayıları console.log ile yazdır.",
      mode: "javascript",
      starterCode: [
        "for (let i = 1; i <= 10; i++) {",
        "  // çift sayı kontrolünü ekle",
        "}"
      ].join("\n"),
      checks: [
        { type: "includes", value: "for", message: "for döngüsü kullanmalısın." },
        { type: "includes", value: "%", message: "Çift sayı kontrolü için mod (%) operatörünü kullanmalısın." },
        { type: "console", value: "2", message: "Çıktıda 2 sayısı görünmeli." },
        { type: "console", value: "10", message: "Çıktıda 10 sayısı görünmeli." }
      ],
      hint: "if (i % 2 === 0) { console.log(i); }"
    },
    {
      type: "konu",
      title: "5.11 Fonksiyonlar: Tanımlama, Çağırma ve return",
      html: [
        "<p><strong>Fonksiyonlar</strong>, tekrar eden işlemleri tek bir isim altında toplayıp yeniden kullanılabilir hâle getirir.</p>",
        "<ul>",
        "<li><strong>Tanımlama:</strong> <code>function ad(param1, param2) { ... }</code></li>",
        "<li><strong>Çağırma:</strong> <code>ad(deger1, deger2);</code></li>",
        "<li><strong>return Anahtar Kelimesi:</strong> Fonksiyondan dışarıya değer döndürür ve çalışmayı o satırda sonlandırır.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "5.12 Anonim Fonksiyonlar ve IIFE",
      html: [
        "<ul>",
        "<li><strong>Anonim Fonksiyon:</strong> İsmi olmayan, genellikle bir değişkene atanan veya başka bir fonksiyona argüman olarak gönderilen fonksiyondur: <code>const carp = function(a, b) { return a * b; };</code></li>",
        "<li><strong>IIFE (Immediately Invoked Function Expression):</strong> Tanımlandığı anda otomatik çağrılan fonksiyondur. Değişkenleri global kapsamdan yalıtmak için kullanılır: <code>(function() { console.log('Hazır'); })();</code></li>",
        "</ul>"
      ].join("")
    },
    {
      type: "siralama",
      title: "Pratik 4: Fonksiyon Yapısını Sırala",
      prompt: "İki sayıyı toplayıp döndüren ve sonucu konsola yazdıran kod satırlarını doğru sıraya diz.",
      pieces: [
        "function topla(a, b) {",
        "  const sonuc = a + b;",
        "  return sonuc;",
        "}",
        "console.log(topla(4, 6));"
      ],
      hint: "Önce fonksiyon başlığı, sonra işlem, return, kapanış süslü parantezi ve en son çağırma satırı gelir."
    },
    {
      type: "editor",
      title: "Pratik 5: Fonksiyon Yazma Uygulaması",
      prompt: "Parametre olarak bir sayı alıp karesini döndüren kareAl(sayi) fonksiyonunu yaz ve kareAl(7) sonucunu console.log ile yazdır.",
      mode: "javascript",
      starterCode: [
        "function kareAl(sayi) {",
        "  // sonucu return ile döndür",
        "}",
        "console.log(kareAl(7));"
      ].join("\n"),
      checks: [
        { type: "includes", value: "return", message: "Fonksiyon sonucu return ile döndürmelisin." },
        { type: "console", value: "49", message: "kareAl(7) çağrısı konsola 49 yazdırmalı." }
      ],
      hint: "return sayi * sayi;"
    },
    {
      type: "konu",
      title: "5.13 Açılır Kutular (alert, confirm, prompt)",
      html: [
        "<p>Tarayıcıda kullanıcıyla hızlı etkileşim kurmak için üç yerleşik pencere fonksiyonu bulunur:</p>",
        "<ul>",
        "<li><code>alert('mesaj')</code>: Kullanıcıya bilgi veya uyarı gösterir; geriye değer döndürmez.</li>",
        "<li><code>confirm('emin misin?')</code>: Tamam / İptal düğmeleri gösterir. Tamam için <code>true</code>, İptal için <code>false</code> döner.</li>",
        "<li><code>prompt('adınız?', 'varsayılan')</code>: Kullanıcıdan metin girdisi alır. İptal edilirse <code>null</code> döner; alınan değer her zaman <code>string</code> türündedir.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "5.14 Zamanlayıcılar (setTimeout ve setInterval)",
      html: [
        "<p>JavaScript'te işlemlerin belirli bir süre sonra veya belirli aralıklarla çalışmasını sağlar. Süre <strong>milisaniye (ms)</strong> cinsinden verilir (<code>1000ms = 1 saniye</code>).</p>",
        "<ul>",
        "<li><code>setTimeout(fn, 2000)</code>: 2 saniye sonra fonksiyonu <strong>bir kez</strong> çalıştırır. İptal için <code>clearTimeout(id)</code> kullanılır.</li>",
        "<li><code>setInterval(fn, 1000)</code>: Her 1 saniyede bir fonksiyonu <strong>tekrarlı</strong> çalıştırır. Durdurmak için <code>clearInterval(id)</code> kullanılır.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "bosluk",
      title: "Pratik 6: Açılır Kutu ve Zamanlayıcı",
      prompt: "Onay kutusunu, 2 saniye sonra tek seferlik çalıştırma fonksiyonunu ve tekrarlı zamanlayıcıyı durduran komutu tamamla.",
      template: "const onay = {{0}}(\"Kaydı sil?\");\nconst t1 = {{1}}(uyar, 2000);\n{{2}}(sayacId);",
      answers: ["confirm", "setTimeout", "clearInterval"],
      hint: "Onay için confirm, tek seferlik gecikme için setTimeout, tekrarlı zamanlayıcıyı durdurmak için clearInterval kullanılır."
    },
    {
      type: "quiz",
      title: "Bölüm 5 Sonu: Bölüm Kontrolü (10 Soru)",
      questions: [
        {
          q: "JavaScript kodlarını HTML dosyasına dahil etmek için hangi etiket kullanılır?",
          options: ["<js>", "<javascript>", "<script>", "<code>", "<link>"],
          answer: 2
        },
        {
          q: "Tanımlandıktan sonra değeri yeniden atanamayan blok kapsamlı değişken anahtar kelimesi hangisidir?",
          options: ["var", "let", "const", "static", "fixed"],
          answer: 2
        },
        {
          q: "Bir değişkenin değerini VE veri tipini birlikte karşılaştıran operatör hangisidir?",
          options: ["=", "==", "===", "!=", "&&"],
          answer: 2
        },
        {
          q: "5 == '5' ve 5 === '5' ifadelerinin sonuçları sırasıyla nedir?",
          options: ["true, true", "true, false", "false, true", "false, false", "undefined, false"],
          answer: 1
        },
        {
          q: "switch yapısında eşleşen case bloğunun ardından diğer case'lere geçmemesi için ne yazılır?",
          options: ["stop;", "end;", "return;", "break;", "skip;"],
          answer: 3
        },
        {
          q: "Bir döngüde yalnızca mevcut adımı atlayıp sonraki adıma geçmek için hangi ifade kullanılır?",
          options: ["break", "continue", "pass", "next", "default"],
          answer: 1
        },
        {
          q: "Bir fonksiyonun dışarıya sonuç değeri göndermesi için hangi anahtar kelime kullanılır?",
          options: ["send", "output", "return", "export", "print"],
          answer: 2
        },
        {
          q: "Kullanıcıdan Tamam / İptal şeklinde boolean (true/false) yanıt alan açılır kutu hangisidir?",
          options: ["alert()", "prompt()", "confirm()", "input()", "dialog()"],
          answer: 2
        },
        {
          q: "Bir fonksiyonu 3 saniye (3000ms) gecikmeyle yalnızca BİR kez çalıştıran zamanlayıcı hangisidir?",
          options: ["setInterval(fn, 3000)", "setTimeout(fn, 3000)", "wait(fn, 3)", "delay(fn, 3000)", "sleep(3000)"],
          answer: 1
        },
        {
          q: "Tanımlandığı anda otomatik olarak çalıştırılan fonksiyon yapısına ne ad verilir?",
          options: ["Callback", "IIFE", "Promise", "Constructor", "Closure"],
          answer: 1
        }
      ]
    }
  ]
};