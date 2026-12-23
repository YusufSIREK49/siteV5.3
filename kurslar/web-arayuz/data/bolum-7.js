const t = (tag) => `<code>${"&"}lt;${tag}${"&"}gt;</code>`;

window.BOLUM_DATA = {
  id: "bolum-7",
  kur: "kur-2",
  badge: "Kur 2 • Programlama",
  title: "Bölüm 7: JavaScript Sunucu İletişimi",
  nextUrl: "./unite-8",
  slides: [
    {
      type: "konu",
      title: "7.1 Senkron ve Asenkron Programlama",
      html: [
        "<p><strong>Senkron</strong> programlamada işlemler sırayla çalışır; bir satır tamamlanmadan altındaki satıra geçilmez. Uzun süren bir ağ isteği veya dosya okuma işlemi arayüzü kilitleyebilir.</p>",
        "<ul>",
        "<li><strong>Asenkron Programlama:</strong> Zaman alan işlemler (sunucudan veri çekme, zamanlayıcılar vb.) arka planda başlatılır; diğer kodlar beklemeden çalışmaya devam eder.</li>",
        "<li><strong>Single-Threaded Yapı:</strong> JavaScript tek iş parçacıklıdır; buna rağmen tarayıcının <em>Web API</em>'leri, <em>Callback Queue</em> ve <em>Event Loop</em> mekanizması sayesinde asenkron davranabilir.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "7.2 JavaScript Nasıl Çalışır? (Call Stack ve Event Loop)",
      html: [
        "<ul>",
        "<li><strong>Call Stack (Çağrı Yığını):</strong> Çalışan fonksiyonların LIFO (son giren ilk çıkar) mantığıyla tutulduğu yığındır. Bir fonksiyon çağrıldığında yığına eklenir, bittiğinde çıkarılır.</li>",
        "<li><strong>Web APIs:</strong> <code>setTimeout</code>, <code>fetch</code>, DOM olayları gibi asenkron işler tarayıcının sağladığı Web API katmanına devredilir.</li>",
        "<li><strong>Callback Queue (Görev Kuyruğu):</strong> Tamamlanan asenkron işlemlerin geri arama fonksiyonları bu kuyrukta sıraya girer.</li>",
        "<li><strong>Event Loop (Olay Döngüsü):</strong> Call Stack boşaldığında kuyruktaki işleri sırayla yığına taşır.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Örnek: Senkron vs Asenkron Çalışma Sırası",
      description: "setTimeout süresi 0 ms olsa bile Event Loop nedeniyle önce senkron satırlar çalışır.",
      mode: "javascript",
      preview: true,
      code: [
        "console.log(\"1. İlk satır (senkron)\");",
        "setTimeout(() => {",
        "  console.log(\"2. Zamanlayıcı (asenkron)\");",
        "}, 0);",
        "console.log(\"3. Son satır (senkron)\");"
      ].join("\n")
    },
    {
      type: "konu",
      title: "7.3 Callback (Geri Arama) Fonksiyonları",
      html: [
        "<p><strong>Callback</strong>, başka bir fonksiyona argüman olarak gönderilen ve belirli bir işlem tamamlandığında çağrılan fonksiyondur.</p>",
        "<ul>",
        "<li>Kullanım alanı: Zamanlayıcılar, olay dinleyiciler (<code>addEventListener</code>) ve asenkron veri işleme.</li>",
        "<li><strong>Callback Hell:</strong> İç içe çok fazla callback yazıldığında kodun okunması ve hata ayıklaması zorlaşır. Bu sorunu çözmek için <strong>Promise</strong> ve <strong>async/await</strong> geliştirilmiştir.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "7.4 Promise Yapısı ve Durumları",
      html: [
        "<p><strong>Promise</strong>, gelecekte tamamlanacak veya başarısız olacak asenkron bir işlemin sonucunu temsil eden ES6 nesnesidir.</p>",
        "<ul>",
        "<li><strong>Pending (Bekliyor):</strong> İşlem devam ediyor.</li>",
        "<li><strong>Fulfilled (Tamamlandı):</strong> İşlem başarılı; <code>resolve(sonuc)</code> çağrılır ve <code>.then()</code> çalışır.</li>",
        "<li><strong>Rejected (Reddedildi):</strong> Hata oluştu; <code>reject(hata)</code> çağrılır ve <code>.catch()</code> çalışır.</li>",
        "<li><strong>.finally():</strong> Başarılı veya başarısız fark etmeksizin her durumda çalışır.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Örnek: Promise Oluşturma ve Kullanma",
      description: "resolve / reject ile Promise tanımlama ve .then / .catch / .finally zinciri.",
      mode: "javascript",
      preview: true,
      code: [
        "const veriGetir = (basariliMi) => new Promise((resolve, reject) => {",
        "  setTimeout(() => {",
        "    if (basariliMi) resolve(\"Veri başarıyla alındı\");",
        "    else reject(\"Sunucu hatası oluştu\");",
        "  }, 100);",
        "});",
        "veriGetir(true)",
        "  .then(sonuc => console.log(\"OK:\", sonuc))",
        "  .catch(hata => console.log(\"HATA:\", hata))",
        "  .finally(() => console.log(\"İşlem tamamlandı\"));"
      ].join("\n")
    },
    {
      type: "bosluk",
      title: "Pratik 1: Promise Metotlarını Tamamla",
      prompt: "Promise başarıyla sonuçlandığında, hata verdiğinde ve her durumda çalışacak blokları doldur.",
      template: "istekGonder()\n  .{{0}}(veri => console.log(veri))\n  .{{1}}(hata => console.log(hata))\n  .{{2}}(() => console.log(\"Bitti\"));",
      answers: ["then", "catch", "finally"],
      hint: "Başarı için then, hata için catch, her durumda çalışması için finally kullanılır."
    },
    {
      type: "konu",
      title: "7.5 Async / Await Yapısı",
      html: [
        "<p>ES8 ile gelen <code>async / await</code> sözdizimi, Promise tabanlı asenkron kodların senkron gibi okunaklı yazılmasını sağlar.</p>",
        "<ul>",
        "<li><code>async</code>: Fonksiyonun başına yazılır; o fonksiyon her zaman bir Promise döndürür.</li>",
        "<li><code>await</code>: Yalnızca <code>async</code> fonksiyon içinde kullanılır; Promise tamamlanana kadar o satırda bekler ve doğrudan sonucu döndürür.</li>",
        "<li><strong>Hata Yakalama:</strong> <code>.catch()</code> yerine klasik <code>try { ... } catch (err) { ... }</code> bloğu kullanılır.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "siralama",
      title: "Pratik 2: Async/Await Akışını Sırala",
      prompt: "try/catch bloğu içinde fetch ile JSON verisi çeken async fonksiyonun satırlarını doğru sıraya diz.",
      pieces: [
        "async function kitapGetir() {",
        "  try {",
        "    const res = await fetch(\"/kitaplar.json\");",
        "    const data = await res.json();",
        "    console.log(data);",
        "  } catch (err) { console.log(err); }",
        "}"
      ],
      hint: "Önce async fonksiyon, sonra try, fetch, res.json(), console.log, catch ve kapanış süslü parantezi gelir."
    },
    {
      type: "konu",
      title: "7.6 HTTP Protokolü ve Durum Kodları",
      html: [
        "<p><strong>HTTP</strong> (Hyper Text Transfer Protocol), istemci (tarayıcı) ile sunucu arasındaki veri alışverişini düzenleyen protokoldür. Şifrelenmiş güvenli hâli <strong>HTTPS</strong>'tir.</p>",
        "<ul>",
        "<li><strong>2xx (Başarılı):</strong> <code>200 OK</code> (başarılı), <code>201 Created</code> (yeni kayıt oluşturuldu).</li>",
        "<li><strong>3xx (Yönlendirme):</strong> <code>301 Moved Permanently</code>, <code>304 Not Modified</code>.</li>",
        "<li><strong>4xx (İstemci Hatası):</strong> <code>400 Bad Request</code>, <code>401 Unauthorized</code>, <code>403 Forbidden</code>, <code>404 Not Found</code>.</li>",
        "<li><strong>5xx (Sunucu Hatası):</strong> <code>500 Internal Server Error</code>, <code>503 Service Unavailable</code>.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "7.7 HTTP Metotları (CRUD İşlemleri)",
      html: [
        "<ul>",
        "<li><strong>GET:</strong> Sunucudan veri okumak/almak için kullanılır (örneğin kitap listesini çekme).</li>",
        "<li><strong>POST:</strong> Sunucuya yeni veri göndermek/oluşturmak için kullanılır (örneğin form kaydı).</li>",
        "<li><strong>PUT:</strong> Mevcut bir kaydın tamamını güncellemek için kullanılır.</li>",
        "<li><strong>PATCH:</strong> Mevcut bir kaydın yalnızca belirli alanlarını güncellemek için kullanılır.</li>",
        "<li><strong>DELETE:</strong> Sunucudaki bir veriyi silmek için kullanılır.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "bosluk",
      title: "Pratik 3: HTTP Durum Kodu ve Metot",
      prompt: "Yeni veri ekleme metodunu, bulunamadı hata kodunu ve başarılı işlem kodunu yaz.",
      template: "Yeni kayıt ekleme metodu: {{0}}\nSayfa bulunamadı kodu: {{1}}\nBaşarılı yanıt kodu: {{2}}",
      answers: ["POST", "404", "200"],
      hint: "Ekleme için POST, bulunamadı için 404, başarı için 200 kullanılır."
    },
    {
      type: "konu",
      title: "7.8 Veri Formatları: XML ve JSON",
      html: [
        "<ul>",
        "<li><strong>XML (Extensible Markup Language):</strong> Etiket tabanlıdır (" + t("kitap") + t("ad") + "Çalıkuşu" + t("/ad") + t("/kitap") + "). Okunaklıdır ancak dosya boyutu JSON'a göre daha büyüktür.</li>",
        "<li><strong>JSON (JavaScript Object Notation):</strong> Günümüzde en yaygın veri alışveriş formatıdır. Anahtarlar çift tırnak içinde yazılır: <code>{\"ad\": \"Çalıkuşu\", \"yil\": 1922}</code></li>",
        "<li><strong>JSON.parse(metin):</strong> JSON formatındaki metni JavaScript nesnesine/dizisine dönüştürür.</li>",
        "<li><strong>JSON.stringify(nesne):</strong> JavaScript nesnesini JSON metnine dönüştürür (sunucuya gönderirken).</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "editor",
      title: "Pratik 4: JSON.parse ve JSON.stringify",
      prompt: "Verilen JSON metnini JSON.parse ile nesneye çevir ve kitap adını (kitap.ad) console.log ile yazdır.",
      mode: "javascript",
      starterCode: [
        "const hamJson = '{\"ad\":\"Yaban\",\"yazar\":\"Yakup Kadri\",\"yil\":1932}';",
        "// hamJson değerini nesneye dönüştür",
        "const kitap = {};",
        "console.log(kitap.ad);"
      ].join("\n"),
      checks: [
        { type: "includes", value: "JSON.parse", message: "JSON metnini nesneye çevirmek için JSON.parse() kullanmalısın." },
        { type: "console", value: "Yaban", message: "Konsol çıktısında 'Yaban' görünmeli." }
      ],
      hint: "const kitap = JSON.parse(hamJson);"
    },
    {
      type: "konu",
      title: "7.9 AJAX ve XMLHttpRequest Nesnesi",
      html: [
        "<p><strong>AJAX</strong> (Asynchronous JavaScript and XML), tüm sayfayı yeniden yüklemeden arka planda sunucuyla veri alışverişi yaparak sayfanın yalnızca ilgili kısmını güncelleme tekniğidir.</p>",
        "<ul>",
        "<li><strong>XMLHttpRequest (XHR):</strong> Fetch API öncesi kullanılan klasik yöntemdir.</li>",
        "<li><code>const xhr = new XMLHttpRequest();</code> ile oluşturulur.</li>",
        "<li><code>xhr.open('GET', 'veri.json', true);</code> ile istek hazırlanır, <code>xhr.send();</code> ile gönderilir.</li>",
        "<li><code>readyState === 4</code> (işlem tamam) ve <code>status === 200</code> (başarılı) olduğunda <code>xhr.responseText</code> okunur.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "7.10 Fetch API ve Dinamik Veri Gösterimi",
      html: [
        "<p><strong>Fetch API</strong>, Promise tabanlı modern sunucu iletişim aracıdır. XMLHttpRequest'e göre çok daha sade ve okunaklıdır.</p>",
        "<ul>",
        "<li><code>fetch(url)</code> varsayılan olarak <strong>GET</strong> isteği gönderir ve bir <code>Promise<Response></code> döndürür.</li>",
        "<li>Gelen yanıt <code>res.json()</code> veya <code>res.text()</code> ile işlenir.</li>",
        "<li><strong>POST İsteği:</strong> İkinci parametre olarak <code>{ method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(veri) }</code> gönderilir.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "editor",
      title: "Bölüm Uygulaması: Dinamik Kitap Listesi Oluşturma",
      prompt: "Kitaplar JSON verisini JSON.parse ile diziye çevir; map veya forEach ile her kitabı #liste içine <li> olarak ekle (örneğin 'Çalıkuşu - 1922').",
      mode: "htmlmixed",
      starterCode: [
        "<h3>Dinamik Kitap Listesi</h3>",
        "<ul id=\"liste\"></ul>",
        "<script>",
        "  const veriJson = '[{\"ad\":\"Çalıkuşu\",\"yil\":1922},{\"ad\":\"Yaban\",\"yil\":1932},{\"ad\":\"Küçük Ağa\",\"yil\":1963}]';",
        "  const liste = document.getElementById(\"liste\");",
        "  // JSON.parse ile çevir ve li elemanlarını ekle",
        "<" + "/script>"
      ].join("\n"),
      checks: [
        { type: "includes", value: "JSON.parse", message: "Veriyi dönüştürmek için JSON.parse kullanmalısın." },
        { type: "includes", value: "createElement", message: "Dinamik öğe eklemek için document.createElement('li') kullanmalısın." },
        { type: "includes", value: "appendChild", message: "Oluşturulan öğeleri listeye appendChild ile eklemelisin." }
      ],
      hint: "const kitaplar = JSON.parse(veriJson); kitaplar.forEach(k => { const li = document.createElement('li'); li.textContent = k.ad + ' - ' + k.yil; liste.appendChild(li); });"
    },
    {
      type: "quiz",
      title: "Bölüm 7 Sonu: Bölüm Kontrolü (10 Soru)",
      questions: [
        {
          q: "JavaScript'te çalışan fonksiyonların son giren ilk çıkar (LIFO) mantığıyla tutulduğu yapı hangisidir?",
          options: ["Event Loop", "Callback Queue", "Call Stack", "DOM Tree", "Heap"],
          answer: 2
        },
        {
          q: "Bir Promise'in başlangıçtaki bekleme durumu aşağıdakilerden hangisidir?",
          options: ["Waiting", "Pending", "Loading", "Queued", "Idle"],
          answer: 1
        },
        {
          q: "Promise başarısız (rejected) olduğunda hatayı yakalamak için hangi metot kullanılır?",
          options: [".then()", ".error()", ".catch()", ".finally()", ".fail()"],
          answer: 2
        },
        {
          q: "Bir fonksiyonun içinde await anahtar kelimesini kullanabilmek için fonksiyonun başına ne yazılmalıdır?",
          options: ["promise", "defer", "async", "wait", "sync"],
          answer: 2
        },
        {
          q: "İstenen kaynağın sunucuda bulunamadığını belirten HTTP durum kodu hangisidir?",
          options: ["200", "301", "401", "404", "500"],
          answer: 3
        },
        {
          q: "Sunucuya yeni bir veri göndermek/kaydetmek için en uygun HTTP metodu hangisidir?",
          options: ["GET", "POST", "DELETE", "HEAD", "OPTIONS"],
          answer: 1
        },
        {
          q: "JSON formatındaki bir metni (string) JavaScript nesnesine dönüştüren metot hangisidir?",
          options: ["JSON.stringify()", "JSON.convert()", "JSON.parse()", "JSON.toObject()", "JSON.decode()"],
          answer: 2
        },
        {
          q: "XMLHttpRequest nesnesinde işlemin tamamen bittiğini gösteren readyState değeri kaçtır?",
          options: ["1", "2", "3", "4", "200"],
          answer: 3
        },
        {
          q: "Fetch API ile bir istek gönderildiğinde dönen değerin türü nedir?",
          options: ["Array", "String", "Promise", "Callback", "Boolean"],
          answer: 2
        },
        {
          q: "Sayfanın tamamını yenilemeden sunucuyla arka planda veri alışverişi yapma tekniğine ne ad verilir?",
          options: ["AJAX", "SEO", "CSS Grid", "IIFE", "SCSS"],
          answer: 0
        }
      ]
    }
  ]
};