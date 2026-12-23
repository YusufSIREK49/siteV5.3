const t = (tag) => `<code>${"&"}lt;${tag}${"&"}gt;</code>`;

window.BOLUM_DATA = {
  id: "bolum-6",
  kur: "kur-2",
  badge: "Kur 2 • Programlama",
  title: "Bölüm 6: Modern JavaScript ve DOM Yapısı",
  nextUrl: "./unite-7",
  slides: [
    {
      type: "konu",
      title: "6.1 ECMAScript Sürümleri (ES5 – ES8)",
      html: [
        "<p>JavaScript'in uluslararası standardı <strong>ECMAScript (ES)</strong> tarafından belirlenir.</p>",
        "<ul>",
        "<li><strong>ES5 (2009):</strong> <code>\"use strict\"</code> kipi, <code>JSON.parse/stringify</code> ve dizi metotları (<code>forEach</code>, <code>map</code>, <code>filter</code>, <code>reduce</code>).</li>",
        "<li><strong>ES6 (2015):</strong> En büyük güncellemedir. <code>let</code>, <code>const</code>, arrow fonksiyonlar, sınıflar (<code>class</code>), modüller (<code>import/export</code>), Promise, template literals, destructuring ve spread operatörü geldi.</li>",
        "<li><strong>ES7 (2016):</strong> Üs alma operatörü (<code>**</code>) ve <code>Array.prototype.includes()</code>.</li>",
        "<li><strong>ES8 (2017):</strong> Asenkron programlamayı sadeleştiren <code>async / await</code> ile <code>Object.values()</code> ve <code>Object.entries()</code>.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "6.2 ECMAScript Sürümleri (ES9 – ES12)",
      html: [
        "<ul>",
        "<li><strong>ES9 (2018):</strong> <code>Promise.finally()</code>, nesne rest/spread özellikleri ve asenkron yineleme.</li>",
        "<li><strong>ES10 (2019):</strong> İç içe dizileri düzleştiren <code>Array.flat()</code>, <code>trimStart()</code> / <code>trimEnd()</code> ve <code>Object.fromEntries()</code>.</li>",
        "<li><strong>ES11 (2020):</strong> Güvenli özellik erişimi için isteğe bağlı zincirleme (<code>?.</code>) ve nullish coalescing (<code>??</code>).</li>",
        "<li><strong>ES12 (2021):</strong> Tüm eşleşmeleri değiştiren <code>String.replaceAll()</code>, sayısal ayırıcı (<code>1_000_000</code>) ve <code>Promise.any()</code>.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "6.3 Arrow Fonksiyonlar (Ok Fonksiyonları)",
      html: [
        "<p>ES6 ile gelen <strong>Arrow fonksiyonlar</strong>, kısa ve okunaklı fonksiyon yazımını sağlar; ayrıca klasik fonksiyonlardan farklı olarak kendi <code>this</code> bağlamını oluşturmaz.</p>",
        "<ul>",
        "<li>Parametre yoksa boş parantez: <code>const selam = () => 'Merhaba';</code></li>",
        "<li>Tek parametre varsa parantez isteğe bağlıdır: <code>const kare = x => x * x;</code></li>",
        "<li>Birden fazla parametrede parantez zorunludur: <code>const topla = (a, b) => a + b;</code></li>",
        "<li>Tek satırda süslü parantez yoksa sonuç otomatik döndürülür (implicit return); çok satırda <code>return</code> gerekir.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "editor",
      title: "Pratik 1: Klasik Fonksiyonu Arrow'a Çevir",
      prompt: "Klasik function yerine arrow fonksiyon kullanarak iki sayıyı çarpan carp(a, b) fonksiyonunu tanımla ve carp(6, 7) sonucunu konsola yazdır.",
      mode: "javascript",
      starterCode: [
        "// carp fonksiyonunu => ile tanımla",
        "const carp = (a, b) => {",
        "  ",
        "};",
        "console.log(carp(6, 7));"
      ].join("\n"),
      checks: [
        { type: "includes", value: "=>", message: "Arrow fonksiyon (=>) sözdizimini kullanmalısın." },
        { type: "console", value: "42", message: "carp(6, 7) sonucu 42 olmalı." }
      ],
      hint: "const carp = (a, b) => a * b;"
    },
    {
      type: "konu",
      title: "6.4 Dizi İşlemleri: forEach, map, filter, find, reduce",
      html: [
        "<ul>",
        "<li><code>forEach()</code>: Her eleman için işlem yapar, yeni dizi döndürmez.</li>",
        "<li><code>map()</code>: Her elemanı dönüştürüp <strong>aynı uzunlukta yeni bir dizi</strong> döndürür.</li>",
        "<li><code>filter()</code>: Koşulu sağlayan elemanları seçip <strong>yeni bir dizi</strong> döndürür.</li>",
        "<li><code>find()</code>: Koşulu sağlayan <strong>ilk elemanı</strong> döndürür (bulamazsa <code>undefined</code>).</li>",
        "<li><code>reduce()</code>: Dizideki elemanları tek bir değere (toplam, ortalama vb.) indirger.</li>",
        "<li><code>some() / every()</code>: En az biri / tamamı koşulu sağlıyor mu diye <code>true/false</code> döner.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Örnek: Dizi Metotlarını Birlikte Kullanma",
      description: "Arrow fonksiyonlarla map, filter, find ve reduce çıktıları.",
      mode: "javascript",
      preview: true,
      code: [
        "const sayilar = [1, 2, 3, 4, 5, 6];",
        "const kareler = sayilar.map(x => x * x);",
        "const ciftler = sayilar.filter(x => x % 2 === 0);",
        "const ilkBuyuk = sayilar.find(x => x > 3);",
        "const toplam = sayilar.reduce((acc, x) => acc + x, 0);",
        "console.log(\"Kareler:\", kareler.join(\", \"));",
        "console.log(\"Çiftler:\", ciftler.join(\", \"));",
        "console.log(\"İlk >3:\", ilkBuyuk);",
        "console.log(\"Toplam:\", toplam);"
      ].join("\n")
    },
    {
      type: "editor",
      title: "Pratik 2: filter ile Not Süzme",
      prompt: "notlar dizisinden 50 ve üzeri olanları .filter() ile ayırıp gecti dizisine aktar ve console.log ile yazdır.",
      mode: "javascript",
      starterCode: [
        "const notlar = [35, 55, 72, 48, 90];",
        "const gecti = [];",
        "console.log(gecti.join(\", \"));"
      ].join("\n"),
      checks: [
        { type: "includes", value: "filter", message: "Diziyi süzmek için .filter() metodunu kullanmalısın." },
        { type: "console", value: "55", message: "Çıktıda 55 olmalı." },
        { type: "console", value: "72", message: "Çıktıda 72 olmalı." },
        { type: "console", value: "90", message: "Çıktıda 90 olmalı." }
      ],
      hint: "const gecti = notlar.filter(n => n >= 50);"
    },
    {
      type: "konu",
      title: "6.5 Spread Operatörü (...) ve Destructuring",
      html: [
        "<ul>",
        "<li><strong>Spread Operatörü (<code>...</code>):</strong> Bir dizinin veya nesnenin elemanlarını açarak kopyalama ve birleştirme sağlar: <code>const birlesik = [...a, ...b];</code> veya <code>const guncel = { ...kisi, yas: 22 };</code></li>",
        "<li><strong>Dizi Destructuring:</strong> Değerleri sırasıyla değişkenlere atar: <code>const [ilk, ikinci] = renkler;</code></li>",
        "<li><strong>Nesne Destructuring:</strong> Anahtar adlarıyla eşleştirerek değerleri alır: <code>const { ad, sehir } = ogrenci;</code></li>",
        "</ul>"
      ].join("")
    },
    {
      type: "bosluk",
      title: "Pratik 3: Spread ve Destructuring",
      prompt: "İki diziyi spread operatörüyle birleştir ve nesne içinden ad ile sehir özelliklerini destructuring ile çıkar.",
      template: "const yeni = [{{0}}a, {{1}}b];\nconst ogrenci = { ad: \"Yusuf\", sehir: \"Bursa\" };\nconst { {{2}}, {{3}} } = ogrenci;",
      answers: ["...", "...", "ad", "sehir"],
      hint: "Spread operatörü üç noktadır (...). Destructuring içinde nesne anahtarları aynı isimle yazılır."
    },
    {
      type: "konu",
      title: "6.6 Modül Sistemi (import / export)",
      html: [
        "<p>Büyük projelerde tüm JavaScript kodunu tek dosyada tutmak yerine mantıksal parçalara bölmek bakım kolaylığı sağlar.</p>",
        "<ul>",
        "<li><strong>Named Export:</strong> Birden fazla değer dışa aktarılabilir: <code>export const PI = 3.14;</code> ve <code>import { PI } from './mat.js';</code></li>",
        "<li><strong>Default Export:</strong> Bir dosyadan tek bir ana değer dışa aktarılır: <code>export default function hesapla() {}</code> ve <code>import hesapla from './hesap.js';</code></li>",
        "<li><strong>HTML Entegrasyonu:</strong> Tarayıcıda modül kullanmak için " + t('script type="module" src="app.js"') + t("/script") + " yazılmalıdır.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "6.7 DOM Yapısı ve HTML Öğelerini Seçme",
      html: [
        "<p><strong>DOM (Document Object Model)</strong>, tarayıcının HTML belgesini ağaç yapısında nesnelere çevirdiği arayüzdür. <code>document</code> nesnesi bu ağacın köküdür.</p>",
        "<ul>",
        "<li><code>document.getElementById('id')</code>: Benzersiz ID'ye göre tek öğe döndürür.</li>",
        "<li><code>document.getElementsByClassName('sinif')</code>: Sınıf adına göre canlı HTMLCollection döndürür.</li>",
        "<li><code>document.getElementsByTagName('p')</code>: Etiket adına göre tüm eşleşmeleri döndürür.</li>",
        "<li><code>document.querySelector('secici')</code>: CSS seçicisine uyan <strong>ilk öğeyi</strong> döndürür.</li>",
        "<li><code>document.querySelectorAll('secici')</code>: CSS seçicisine uyan <strong>tüm öğeleri</strong> NodeList olarak döndürür.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "6.8 Öğe Düzenleme, Ekleme ve Kaldırma",
      html: [
        "<ul>",
        "<li><strong>İçerik Düzenleme:</strong> <code>textContent</code> yalnızca düz metin okur/yazar (güvenlidir). <code>innerHTML</code> HTML etiketleriyle birlikte içerik işler.</li>",
        "<li><strong>Özellik Düzenleme:</strong> <code>el.setAttribute('href', '...')</code>, <code>el.getAttribute('src')</code>.</li>",
        "<li><strong>Öğe Ekleme:</strong> <code>const li = document.createElement('li');</code> ile oluşturulur, <code>liste.appendChild(li);</code> ile sona eklenir (<code>prepend</code> başa ekler).</li>",
        "<li><strong>Öğe Kaldırma:</strong> <code>el.remove();</code> öğeyi doğrudan DOM ağacından siler.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "ornek",
      title: "Örnek: Dinamik Liste Elemanı Ekleme ve Silme",
      description: "createElement, appendChild ve remove ile etkileşimli liste.",
      mode: "htmlmixed",
      preview: true,
      code: [
        "<ul id=\"liste\"><li>HTML</li><li>CSS</li></ul>",
        "<button id=\"ekleBtn\">JS Ekle</button>",
        "<button id=\"silBtn\">Son Öğeyi Sil</button>",
        "<script>",
        "  const liste = document.getElementById(\"liste\");",
        "  document.getElementById(\"ekleBtn\").addEventListener(\"click\", () => {",
        "    const li = document.createElement(\"li\");",
        "    li.textContent = \"JavaScript\";",
        "    liste.appendChild(li);",
        "  });",
        "  document.getElementById(\"silBtn\").addEventListener(\"click\", () => {",
        "    if (liste.lastElementChild) liste.lastElementChild.remove();",
        "  });",
        "<" + "/script>"
      ].join("\n")
    },
    {
      type: "konu",
      title: "6.9 Öğeler Arasında Gezinme (Traversing) ve Stil Sınıfı",
      html: [
        "<ul>",
        "<li><strong>Ebeveyne Çıkma:</strong> <code>el.parentElement</code></li>",
        "<li><strong>Çocuklara İnme:</strong> <code>el.children</code>, <code>el.firstElementChild</code>, <code>el.lastElementChild</code></li>",
        "<li><strong>Kardeşlere Geçme:</strong> <code>el.nextElementSibling</code>, <code>el.previousElementSibling</code></li>",
        "<li><strong>Stil Sınıfı (classList):</strong> <code>add('sinif')</code> ekler, <code>remove('sinif')</code> siler, <code>toggle('sinif')</code> varsa siler/yoksa ekler, <code>contains('sinif')</code> var mı diye <code>true/false</code> döner.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "siralama",
      title: "Pratik 4: Dinamik Öğe Ekleme Adımlarını Sırala",
      prompt: "Yeni bir paragraf oluşturup metin/sınıf atayan ve #kutu içine ekleyen satırları doğru sıraya diz.",
      pieces: [
        "const kutu = document.querySelector(\"#kutu\");",
        "const p = document.createElement(\"p\");",
        "p.textContent = \"Yeni öğe\";",
        "p.classList.add(\"aktif\");",
        "kutu.appendChild(p);"
      ],
      hint: "Önce kapsayıcı seçilir, yeni öğe oluşturulur, içeriği ve sınıfı verilir, en son appendChild ile eklenir."
    },
    {
      type: "konu",
      title: "6.10 Event (Olay) Kavramı ve event Nesnesi",
      html: [
        "<p>Kullanıcının sayfadaki etkileşimleri veya tarayıcı durumları <strong>event (olay)</strong> olarak adlandırılır.</p>",
        "<ul>",
        "<li><strong>Dinleyici Ekleme:</strong> <code>el.addEventListener('olayAdi', (e) => { ... })</code></li>",
        "<li><strong>Yaygın Olaylar:</strong> <code>click</code>, <code>dblclick</code>, <code>input</code>, <code>change</code>, <code>submit</code>, <code>keydown</code>, <code>mouseover</code>, <code>mouseout</code>, <code>DOMContentLoaded</code>.</li>",
        "<li><strong>event Nesnesi (<code>e</code>):</strong> <code>e.target</code> olayın gerçekleştiği öğeyi verir. <code>e.preventDefault()</code> form gönderimi veya link yönlendirmesi gibi varsayılan tarayıcı davranışını engeller.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "editor",
      title: "Pratik 5: Tıklama Olayı ve classList.toggle",
      prompt: "Butona tıklandığında #mesaj öğesinin metnini 'Aktif' yap ve 'vurgulu' sınıfını classList.toggle ile değiştir.",
      mode: "htmlmixed",
      starterCode: [
        "<style>.vurgulu { background: #40E0D0; padding: 8px; border-radius: 6px; }</style>",
        "<p id=\"mesaj\">Bekliyor...</p>",
        "<button id=\"degistirBtn\">Durumu Değiştir</button>",
        "<script>",
        "  const btn = document.getElementById(\"degistirBtn\");",
        "  const mesaj = document.getElementById(\"mesaj\");",
        "  // addEventListener kodunu buraya yaz",
        "<" + "/script>"
      ].join("\n"),
      checks: [
        { type: "includes", value: "addEventListener", message: "Olay dinlemek için addEventListener kullanmalısın." },
        { type: "includes", value: "click", message: "click olayını dinlemelisin." },
        { type: "includes", value: "classList.toggle", message: "Sınıf değiştirmek için classList.toggle kullanmalısın." }
      ],
      hint: "btn.addEventListener('click', () => { mesaj.textContent = 'Aktif'; mesaj.classList.toggle('vurgulu'); });"
    },
    {
      type: "quiz",
      title: "Bölüm 6 Sonu: Bölüm Kontrolü (10 Soru)",
      questions: [
        {
          q: "Modern JavaScript'te let, const, arrow fonksiyon ve Promise hangi sürümle gelmiştir?",
          options: ["ES3", "ES5", "ES6 (ES2015)", "ES7", "ES10"],
          answer: 2
        },
        {
          q: "async / await sözdizimi hangi ECMAScript sürümüyle eklenmiştir?",
          options: ["ES5", "ES6", "ES7", "ES8 (ES2017)", "ES12"],
          answer: 3
        },
        {
          q: "Her dizi elemanını dönüştürüp aynı uzunlukta YENİ bir dizi döndüren metot hangisidir?",
          options: ["forEach()", "map()", "push()", "splice()", "pop()"],
          answer: 1
        },
        {
          q: "Belirli koşulu sağlayan elemanlardan oluşan yeni bir dizi döndüren metot hangisidir?",
          options: ["find()", "map()", "filter()", "reduce()", "join()"],
          answer: 2
        },
        {
          q: "İki diziyi kopyalayarak birleştirmek için kullanılan üç nokta (...) operatörünün adı nedir?",
          options: ["Merge operatörü", "Spread operatörü", "Slice operatörü", "Concat operatörü", "Copy operatörü"],
          answer: 1
        },
        {
          q: "CSS seçicisi kullanarak belge içindeki İLK eşleşen öğeyi seçen DOM metodu hangisidir?",
          options: ["getElementById()", "querySelector()", "querySelectorAll()", "getElementsByName()", "selectOne()"],
          answer: 1
        },
        {
          q: "Yeni bir HTML elemanı oluşturmak için kullanılan DOM metodu hangisidir?",
          options: ["document.newElement()", "document.addElement()", "document.createElement()", "document.makeTag()", "document.appendChild()"],
          answer: 2
        },
        {
          q: "Bir öğede sınıf varsa kaldıran, yoksa ekleyen classList metodu hangisidir?",
          options: ["add()", "remove()", "switch()", "toggle()", "change()"],
          answer: 3
        },
        {
          q: "Bir formun veya bağlantının tarayıcıdaki varsayılan davranışını durdurmak için hangi metot çağrılır?",
          options: ["e.stop()", "e.preventDefault()", "e.cancel()", "e.block()", "e.returnFalse()"],
          answer: 1
        },
        {
          q: "HTML içinde ES6 modüllerini çalıştırmak için script etiketine hangi özellik eklenir?",
          options: ["type=\"es6\"", "type=\"module\"", "mode=\"import\"", "rel=\"module\"", "async=\"module\""],
          answer: 1
        }
      ]
    }
  ]
};