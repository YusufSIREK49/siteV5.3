const t = (tag) => `<code>${"&"}lt;${tag}${"&"}gt;</code>`;

window.BOLUM_DATA = {
  id: "bolum-8",
  kur: "kur-2",
  badge: "Kur 2 • Programlama",
  title: "Bölüm 8: React Temelleri",
  nextUrl: "../final-sinavi",
  slides: [
    {
      type: "konu",
      title: "8.1 Single Page Application (SPA) Nedir?",
      html: [
        "<p>Geleneksel çok sayfalı web sitelerinde (MPA) her bağlantıya tıklandığında sunucudan yeni bir HTML belgesi indirilir ve sayfa tamamen yeniden yüklenir. <strong>Single Page Application (SPA)</strong> yaklaşımında ise tek bir HTML sayfası (<code>index.html</code>) yüklenir; kullanıcı etkileşimlerine göre yalnızca değişmesi gereken bölümler JavaScript ile dinamik olarak güncellenir.</p>",
        "<ul>",
        "<li><strong>Hızlı Arayüz Geçişi:</strong> Üst menü ve alt bilgi gibi ortak alanlar tekrar indirilmez.</li>",
        "<li><strong>Veri Odaklı İletişim:</strong> Sunucu HTML yerine çoğunlukla JSON verisi gönderir.</li>",
        "<li><strong>Dezavantaj:</strong> İlk yükleme boyutu biraz daha büyük olabilir; SEO için ek yapılandırmalar gerekebilir.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "8.2 Sanal Document Object Model (VDOM)",
      html: [
        "<p>Doğrudan gerçek DOM ağacını sık sık güncellemek performans kaybına yol açar. React bu sorunu çözmek için bellekte gerçek DOM'un hafif bir kopyası olan <strong>Sanal DOM (Virtual DOM / VDOM)</strong> yapısını kullanır.</p>",
        "<ul>",
        "<li><strong>1. Değişiklik:</strong> Bir veri (state) değiştiğinde React yeni bir Sanal DOM ağacı oluşturur.</li>",
        "<li><strong>2. Karşılaştırma (Diffing):</strong> Yeni Sanal DOM ile bir önceki Sanal DOM karşılaştırılarak yalnızca değişen düğümler tespit edilir.</li>",
        "<li><strong>3. Güncelleme (Reconciliation):</strong> Gerçek DOM üzerinde sadece değişen parçalar güncellenir; tüm sayfa baştan çizilmez.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "siralama",
      title: "Pratik 1: Sanal DOM Güncelleme Adımlarını Sırala",
      prompt: "React'ta bir state değiştiğinde arayüzün güncellenme sırasını doğru diz.",
      pieces: [
        "1. Uygulamadaki veri (state) değişir.",
        "2. Bellekte yeni bir Sanal DOM ağacı oluşturulur.",
        "3. Yeni ve eski Sanal DOM karşılaştırılır (Diffing).",
        "4. Yalnızca değişen kısımlar gerçek DOM'a uygulanır."
      ],
      hint: "Önce veri değişir, yeni sanal ağaç oluşur, karşılaştırma yapılır ve en son gerçek DOM güncellenir."
    },
    {
      type: "konu",
      title: "8.3 React Nedir ve Çalışma Ortamının Hazırlanması",
      html: [
        "<p><strong>React</strong>, Meta (Facebook) tarafından geliştirilen, kullanıcı arayüzleri (UI) oluşturmak için kullanılan bileşen tabanlı açık kaynaklı JavaScript kütüphanesidir. Bir çatı (framework) değil, arayüz katmanına odaklanan bir kütüphanedir.</p>",
        "<ul>",
        "<li><strong>Node.js ve npm:</strong> React projelerini oluşturmak, paketleri yönetmek ve geliştirme sunucusunu çalıştırmak için bilgisayarda <strong>Node.js</strong> (ve beraberinde gelen <code>npm</code> paket yöneticisi) kurulu olmalıdır.</li>",
        "<li><strong>Sürüm Kontrolü:</strong> Terminalde <code>node -v</code> ve <code>npm -v</code> komutlarıyla kurulum doğrulanır.</li>",
        "<li><strong>Geliştirme Ortamı:</strong> VS Code ve tarayıcı için React Developer Tools eklentisi önerilir.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "8.4 İlk React Uygulaması (Create React App)",
      html: [
        "<p>Kitapta yeni bir React projesi oluşturmak için <code>create-react-app</code> aracı kullanılır:</p>",
        "<ul>",
        "<li><code>npx create-react-app ilk-uygulama</code>: Gerekli tüm klasör ve paketlerle projeyi oluşturur.</li>",
        "<li><code>cd ilk-uygulama</code>: Oluşturulan proje klasörüne girilir.</li>",
        "<li><code>npm start</code>: Yerel geliştirme sunucusunu başlatır (varsayılan <code>localhost:3000</code>).</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "bosluk",
      title: "Pratik 2: React Projesi Başlatma Komutları",
      prompt: "Yeni proje oluşturma, klasöre geçme ve geliştirme sunucusunu çalıştırma komutlarını tamamla.",
      template: "{{0}} create-react-app kitap-app\n{{1}} kitap-app\nnpm {{2}}",
      answers: ["npx", "cd", "start"],
      hint: "Kurulumsuz çalıştırmak için npx, klasör değiştirmek için cd, başlatmak için start kullanılır."
    },
    {
      type: "konu",
      title: "8.5 React Dosya Yapısı",
      html: [
        "<ul>",
        "<li><code>node_modules/</code>: Projenin bağımlı olduğu tüm npm paketlerini barındırır.</li>",
        "<li><code>public/index.html</code>: SPA yapısındaki tek HTML dosyasıdır. İçinde React'ın bağlandığı " + t('div id="root"') + t("/div") + " elemanı bulunur.</li>",
        "<li><code>src/index.js</code>: Uygulamanın giriş noktasıdır; <code>App</code> bileşenini <code>root</code> içine bağlar.</li>",
        "<li><code>src/App.js</code>: Ana kök bileşendir (uygulamanın arayüzü buradan dallanır).</li>",
        "<li><code>package.json</code>: Proje adı, bağımlılık sürümleri ve çalıştırılabilir script komutlarını tutar.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "konu",
      title: "8.6 JSX (JavaScript XML) Kuralları",
      html: [
        "<p><strong>JSX</strong>, JavaScript dosyaları içinde HTML benzeri etiketler yazmayı sağlayan söz dizimi uzantısıdır. Tarayıcı doğrudan JSX anlamaz; derleme aşamasında Babel gibi araçlar JSX'i standart JavaScript çağrılarına çevirir.</p>",
        "<ul>",
        "<li><strong>Tek Kök Eleman:</strong> Bir bileşen tek bir kapsayıcı eleman (örneğin " + t("div") + " veya Fragment " + t("") + t("/") + ") döndürmelidir.</li>",
        "<li><strong>JavaScript İfadeleri:</strong> Değişken veya ifade yazdırmak için süslü parantez <code>{isim}</code> kullanılır.</li>",
        "<li><strong>Özellik İsimleri:</strong> HTML'deki <code>class</code> yerine <code>className</code>, <code>for</code> yerine <code>htmlFor</code> yazılır.</li>",
        "<li><strong>Kapanış Etiketleri:</strong> Tüm etiketler (<code><img /></code>, <code><br /></code> dahil) kapatılmalıdır.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "bosluk",
      title: "Pratik 3: JSX Söz Dizimi",
      prompt: "JSX kurallarına göre CSS sınıfı verme, değişken yazdırma ve tekli img etiketini kapatma kısımlarını tamamla.",
      template: "const baslik = \"Kitaplar\";\nreturn (\n  <div {{0}}=\"kart\">\n    <h1>{{1}}baslik{{2}}</h1>\n    <img src=\"kapak.jpg\" alt=\"Kapak\" {{3}}>\n  </div>\n);",
      answers: ["className", "{", "}", "/"],
      hint: "JSX'te class yerine className, ifade için { }, kendi kendini kapatan etiket sonunda / kullanılır."
    },
    {
      type: "konu",
      title: "8.7 Komponentler (Components)",
      html: [
        "<p>React uygulamaları <strong>komponent (bileşen)</strong> adı verilen küçük, bağımsız ve tekrar kullanılabilir arayüz parçalarından oluşur (Header, Navbar, KitapKarti, Footer gibi).</p>",
        "<ul>",
        "<li><strong>Büyük Harfle Başlama:</strong> React, özel komponentleri HTML etiketlerinden ayırmak için ilk harfinin büyük olmasını bekler (<code>function KitapKarti()</code>).</li>",
        "<li><strong>Fonksiyonel Komponent:</strong> Modern React'ta standart yöntem JavaScript fonksiyonu yazıp JSX döndürmektir.</li>",
        "<li><strong>Dışa / İçe Aktarma:</strong> Komponentler <code>export default KitapKarti;</code> ile dışa aktarılır ve başka dosyalarda <code>import</code> ile kullanılır.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "siralama",
      title: "Pratik 4: Fonksiyonel Komponent Yapısını Sırala",
      prompt: "Başlık gösteren basit bir React komponentini doğru satır sırasına diz.",
      pieces: [
        "import React from \"react\";",
        "function Baslik() {",
        "  return <h1>Web Arayüz Programlama</h1>;",
        "}",
        "export default Baslik;"
      ],
      hint: "Önce import, sonra fonksiyon tanımı, return JSX satırı, kapanış parantezi ve en son export default gelir."
    },
    {
      type: "konu",
      title: "8.8 Props (Properties / Özellikler)",
      html: [
        "<p><strong>Props</strong>, bir üst komponentten alt komponente veri aktarmak için kullanılan parametrelerdir. HTML etiketlerindeki özelliklere benzer şekilde gönderilir.</p>",
        "<ul>",
        "<li><strong>Tek Yönlü Veri Akışı:</strong> Veri üstten alta akar; alt komponent aldığı props değerlerini <strong>değiştiremez (read-only)</strong>.</li>",
        "<li><strong>Gönderme:</strong> " + t('KitapKarti ad="Çalıkuşu" yil={1922} /') + "</li>",
        "<li><strong>Alma:</strong> <code>function KitapKarti(props)</code> veya destructuring ile <code>function KitapKarti({ ad, yil })</code>.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "bosluk",
      title: "Pratik 5: Props ile Veri Aktarımı",
      prompt: "Alt komponente ad prop'u gönder ve içeride destructuring ile karşıla.",
      template: "function KitapKarti({ {{0}}, yil }) {\n  return <p>{{1}} - {yil}</p>;\n}\n\n// Kullanım:\n<KitapKarti {{2}}=\"Yaban\" yil={1932} />",
      answers: ["ad", "{ad}", "ad"],
      hint: "Destructuring içinde ad, JSX içinde {ad}, etiket çağrısında ad=\"Yaban\" yazılır."
    },
    {
      type: "konu",
      title: "8.9 useState() Hook'u ve Durum (State) Yönetimi",
      html: [
        "<p><strong>State</strong>, bir komponentin kendi içinde tuttuğu ve zamanla değişebilen veridir. State değiştiğinde React ilgili komponenti otomatik olarak yeniden çizer (re-render).</p>",
        "<ul>",
        "<li><strong>İçe Aktarma:</strong> <code>import { useState } from \"react\";</code></li>",
        "<li><strong>Tanımlama:</strong> <code>const [sayac, setSayac] = useState(0);</code> — ilk eleman mevcut değer, ikinci eleman değeri güncelleyen fonksiyondur.</li>",
        "<li><strong>Güncelleme:</strong> Değer doğrudan <code>sayac = 5</code> şeklinde değil, mutlaka setter fonksiyonu (<code>setSayac(sayac + 1)</code>) ile güncellenir.</li>",
        "</ul>"
      ].join("")
    },
    {
      type: "siralama",
      title: "Pratik 6: useState Sayaç Komponentini Sırala",
      prompt: "Tıklandıkça sayıyı bir artıran React sayaç komponentinin satırlarını doğru sıraya diz.",
      pieces: [
        "import { useState } from \"react\";",
        "function Sayac() {",
        "  const [sayi, setSayi] = useState(0);",
        "  return <button onClick={() => setSayi(sayi + 1)}>{sayi}</button>;",
        "}",
        "export default Sayac;"
      ],
      hint: "Önce useState import edilir, sonra fonksiyon, state tanımı, onClick return satırı, kapanış ve export gelir."
    },
    {
      type: "bosluk",
      title: "Pratik 7: useState Tanımı ve Güncelleme",
      prompt: "Başlangıç değeri 0 olan sayac state'ini tanımla ve buton tıklamasında 1 artır.",
      template: "const [sayac, {{0}}] = {{1}}(0);\n<button onClick={() => {{2}}(sayac + 1)}>Artır</button>",
      answers: ["setSayac", "useState", "setSayac"],
      hint: "Hook adı useState, güncelleyici fonksiyon adı setSayac olmalıdır."
    },
    {
      type: "embed",
      title: "Canlı Deneme: React Sandbox",
      prompt: "Hazır React çalışma ortamını doğrudan inceleyip komponent ve useState değişikliklerini canlı gözlemleyebilirsin.",
      embedUrl: "https://stackblitz.com/edit/react?embed=1&file=src/App.js"
    },
    {
      type: "quiz",
      title: "Bölüm 8 Sonu: Bölüm Kontrolü (10 Soru)",
      questions: [
        {
          q: "Tek bir HTML sayfası yüklenip yalnızca değişen bölümlerin JavaScript ile güncellendiği mimari hangisidir?",
          options: ["MPA", "SPA", "SSR", "FTP", "SQL"],
          answer: 1
        },
        {
          q: "React'ın gerçek DOM'u doğrudan sık sık güncellemek yerine bellekte tuttuğu kopya yapıya ne ad verilir?",
          options: ["Shadow Tree", "Virtual DOM (VDOM)", "Static DOM", "CSSOM", "Node Tree"],
          answer: 1
        },
        {
          q: "Create React App ile yeni bir proje başlatmak için kullanılan komut hangisidir?",
          options: [
            "npm new react app",
            "npx create-react-app proje-adi",
            "git init react-app",
            "node start react",
            "react install proje-adi"
          ],
          answer: 1
        },
        {
          q: "Create React App ile oluşturulan projede React uygulamasının bağlandığı root div hangi dosyadadır?",
          options: ["package.json", "src/App.css", "public/index.html", "node_modules/root.js", "src/setup.js"],
          answer: 2
        },
        {
          q: "JSX yazarken HTML'deki class özelliği yerine hangisi kullanılmalıdır?",
          options: ["cssClass", "className", "styleClass", "classAttr", "nameClass"],
          answer: 1
        },
        {
          q: "JSX içinde JavaScript değişkeni veya ifadesi yazdırmak için hangi parantez kullanılır?",
          options: ["( )", "[ ]", "{ }", "< >", "/ /"],
          answer: 2
        },
        {
          q: "React'ta özel bir komponent adının ilk harfi nasıl olmalıdır?",
          options: ["Küçük harf", "Rakam", "Büyük harf", "Alt çizgi", "Dolar işareti"],
          answer: 2
        },
        {
          q: "Üst komponentten alt komponente tek yönlü ve salt okunur veri aktarmak için hangisi kullanılır?",
          options: ["State", "Props", "Loop", "Route", "Fetch"],
          answer: 1
        },
        {
          q: "Fonksiyonel komponentlerde yerel durum (state) tanımlamak için kullanılan React Hook'u hangisidir?",
          options: ["useData()", "useVar()", "useState()", "setState()", "createState()"],
          answer: 2
        },
        {
          q: "const [sayi, setSayi] = useState(0); tanımında sayi değerini 1 artırmak için doğru kullanım hangisidir?",
          options: ["sayi++", "sayi = 1", "setSayi(sayi + 1)", "useState(sayi + 1)", "update(sayi)"],
          answer: 2
        }
      ]
    }
  ]
};