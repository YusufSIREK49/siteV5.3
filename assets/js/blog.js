const blogPosts = [
  {
    Id: 50,
    Title: "Evden Kampüse Bir Açık Hava Müzesi: Çekirge'den BTÜ'ye Bursa",
    Cat: "Düşünce & Şehir",
    Date: "24 Aralık 2026",
    Excerpt: "Çekirge, Muradiye, Tophane, Ulu Cami, Yeşil ve Emir Sultan'dan geçerek BTÜ'ye uzanan günlük rota üzerinden Bursa'da yaşamanın ayrıcalıkları ve İhsan Deniz'in Çekirge–Kayhan Güzergâhı yazısı.",
    Img: "https://btugecerken.com/assets/images/cekirgeden-btuye-bursa-canli-muze.png",
    Link: "cekirgeden-btuye-bursa-canli-muze.html"
  },
  {
    Id: 49,
    Title: "BTÜ Geçerken Account: Tek Hesapla Tüm Ekosistem",
    Cat: "Topluluk & Kampüs",
    Date: "19 Aralık 2026",
    Excerpt: "Blog, Dergilik, Filistin Seçkisi, Lab ve Farabi AI arasında tekrar giriş yapmadan geçiş sağlayan merkezi hesap sistemi ve KVKK detayları.",
    Img: "https://btugecerken.com/assets/images/btu-gecerken-account.png",
    Link: "btu-gecerken-account.html"
  },
  {
    Id: 48,
    Title: "BTÜ Öğrenci Toplulukları Arasında BTÜ Geçerken Topluluğu'nun Yeri",
    Cat: "Topluluk & Kampüs",
    Date: "15 Aralık 2026",
    Excerpt: "BTÜ Geçerken Topluluğu'nun etkinliklerden yayıncılığa, sosyal sorumluluktan dijital projelere uzanan çok yönlü çalışma modelini ve üniversite hayatındaki yerini inceliyoruz.",
    Img: "https://btugecerken.com/assets/images/btu-gecerken-toplulugunun-yeri.png",
    Link: "btu-ogrenci-topluluklari-arasinda-btu-gecerken-toplulugunun-yeri.html"
  },
  {
    Id: 47,
    Title: "Yerli Yapay Zekâ BİLGE'yi Kendi Sunucumuzda Denedik: BTÜ Geçerken AI v3 Beta",
    Cat: "Teknoloji & Yapay Zekâ",
    Date: "14 Aralık 2026",
    Excerpt: "TÜBİTAK BİLGEM'in yerli dil modeli BİLGE'yi kendi sunucumuzda (BTÜ Geçerken AI v3 Beta) kurup test ettik. 8 vCPU ve 8 GB RAM sınırları, 4-bit kuantizasyon ve saha deneyimlerimizi inceliyoruz.",
    Img: "https://btugecerken.com/assets/images/btu-gecerken-ai-v3.png",
    Link: "yerli-yapay-zeka-bilge-deneyimi.html"
  },
  {
    Id: 46,
    Title: "Genus Homo'nun Bilişsel Evrimi: Son Bir Milyon Yılda İnsan Beyninin Dönüşümü ve Gelecek Senaryoları",
    Cat: "Bilim",
    Date: "11 Aralık 2026",
    Excerpt: "Vücut kütlesinin yalnızca %2'sini oluşturmasına karşın enerjinin %20'sini tüketen insan beyninin bir milyon yıllık evrimsel sıçramasını, dil ve medeniyetin nörolojik temellerini ve gelecek bir milyon yıla dair dört senaryoyu inceliyoruz.",
    Img: "https://commons.wikimedia.org/wiki/Special:FilePath/Human_brain_NIH.jpg?width=1200",
    Link: "insan-beyni.html"
  },
  {
    Id: 45,
    Title: "Üç Ayların Kapısında Bir Durak: Regaip Kandili Bize Neyi Hatırlatır?",
    Cat: "Manevi",
    Date: "7 Aralık 2026",
    Excerpt: "Modern hayatın hızında bir nefes alma eşiği: Üç ayların ilk müjdecisi olan Regaip Kandili'nin anlamını, niyet tazeleme bilincini ve kampüsteki dayanışma ruhunu inceliyoruz.",
    Img: "https://live.staticflickr.com/5022/5791038524_7b77a4c81f_c.jpg",
    Link: "regaip-kandili.html"
  },
  {
    Id: 44,
    Title: "Namazda Okunan Dualar: Arapça Metin, Okunuş ve Anlamlarıyla Nerede Okunur?",
    Cat: "İbadet ve Fıkıh",
    Date: "3 Aralık 2026",
    Excerpt: "Sübhaneke’den Kunut’a namazın başlangıcından son oturuşuna kadar okunan duaları Arapça metni, Türkçe okunuşu, anlamı ve okunma yerleriyle birlikte topladık.",
    Img: "https://commons.wikimedia.org/wiki/Special:FilePath/Blue_Mosque_Courtyard_Dusk_Wikimedia_Commons.jpg?width=1200",
    Link: "namaz-dualari.html"
  },
  {
    Id: 43,
    Title: "Kudüs Neden Üç Din İçin de Önemli? Kutsal Mekânlar ve Ortak Miras",
    Cat: "Tarih & Kültür",
    Date: "29 Kasım 2026",
    Excerpt: "Yaklaşık bir kilometrekarelik Eski Şehir surlarının içinde İslam, Yahudilik ve Hristiyanlık için en kutsal mekânların buluştuğu Kudüs'ün manevi haritasını inceliyoruz.",
    Img: "https://commons.wikimedia.org/wiki/Special:FilePath/Jerusalem_old_city_panorama.jpg?width=1200",
    Link: "kudus-neden-uc-din-icin-de-onemli.html"
  },
  {
    Id: 42,
    Title: "Hayatımızın Gerçek Amacı Nedir? Mutluluk mu, Özgürlük mü, Başka Bir Şey mi?",
    Cat: "Düşünce & Felsefe",
    Date: "26 Kasım 2026",
    Excerpt: "Mutluluğu kovalamak neden bizi yoruyor, özgürlük tek başına neden yetmiyor? Özgürlük, anlam ve mutluluk üçgeninde hayatın amacına dair bir değerlendirme.",
    Img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTl5SMn3EI-pl8VCrUPgE1Ltwdt_swtzrWc3BU86H9YYw&s=10",
    Link: "hayatimizin-gercek-amaci-nedir.html"
  },
  {
    Id: 41,
    Title: "BTÜ Ders Geçme Sistemi, Çan Eğrisi, Koşullu Geçme ve AGNO Rehberi",
    Cat: "Kampüs & Rehber",
    Date: "26 Kasım 2026",
    Excerpt: "BTÜ'de derslerden nasıl geçilir? 35 puan final barajı, 20 kişi çan sınırı, koşullu geçme (DD/DC), 5. yarıyıl şartlı öğrenci kuralı ve interaktif AGNO hesaplama aracı.",
    Img: "https://obs.btu.edu.tr/oibs/gen_imgs/uni_logo.gif",
    Link: "btu-gecme-notu-rehberi.html"
  },
  {
    Id: 40,
    Title: "Bağlı İnsandan Bağımlı İnsana: Dijital Kafesler ve Özgürlüğün Felsefesi",
    Cat: "Düşünce & Felsefe",
    Date: "22 Kasım 2026",
    Excerpt: "İki harflik ince bir uçurum: Bağlı olmak mı, bağımlı olmak mı? Dr. Ekber Şah Ahmedî hocamızın ufuk açıcı söyleşisinden ilhamla; algoritmaların kuşattığı dikkat ekonomisini ve özgürlüğün felsefesini tahlil ediyoruz.",
    Img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn8hHJYByKUUEi6BzV1u1ROb-t--FkOy-S1Yc6WIkVzw&s=10",
    Link: "bagli-insandan-bagimli-insana-dijital-kafesler.html"
  },
  {
    Id: 39,
    Title: "Hakikatin Peşinde Bir Ömür: Selmân-ı Fârisî’nin Yollara Düşen Hikâyesi",
    Cat: "Din",
    Date: "19 Kasım 2026",
    Excerpt: "İsfahan’ın bereketli topraklarında başlayan bir sorgulama; köle pazarlarından Medine’nin hurma bahçelerine ve Peygamber Efendimiz’in 'O bizdendir' iltifatına uzanan destansı bir arayışa nasıl dönüştü?",
    Img: "https://upload.wikimedia.org/wikipedia/commons/3/3d/Tomb_of_Salman_Al_Farsi.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
    Link: "selman-i-farisi-hakikatin-pesinde.html"
  },
  {
    Id: 38,
    Title: "BTÜ Geçerken Topluluğu Dergi Yayıncılığı Serüveni: Nasıl Başladı, Nasıl Devam Ediyor?",
    Cat: "Sanat & Kültür",
    Date: "15 Kasım 2026",
    Excerpt: "Account dergilerinden Culture'a, aylık sayılardan haftalık Mahya'ya uzanan yayıncılık yolculuğumuzu inceliyoruz. Bir topluluğun dijital hafızasının nasıl oluştuğunu ve geleceğe dair hedeflerimizi ele alıyoruz.",
    Img: "https://btugecerken.com/BTU_Gecerken_Culture_2.png",
    Link: "btu-gecerken-dergi-yayinciligi-seruveni.html"
  },
  {
    Id: 37,
    Title: "Dünyanın İklim Masası COP31: Nedir, Nasıl İşler ve Bizi Nasıl Etkiler?",
    Cat: "Gündem",
    Date: "12 Kasım 2026",
    Excerpt: "Her kasım ayında gündeme oturan COP31 nedir? İklim Sözleşmesi'nden Paris Anlaşması'na uzanan süreci, kararların bağlayıcılığını ve masadaki kritik başlıkları en yalın haliyle inceliyoruz.",
    Img: "https://media.setav.org/tr/yayin/2026/03/1024w/cop31e-dogru.webp",
    Link: "cop31-iklim-masasi.html"
  },
  {
    Id: 36,
    Title: "Bir Ekosistemin İki Ayrı Modeli: BTÜ Geçerken AI V2.1 ve Farabi AI BETA",
    Cat: "Teknoloji & Yapay Zekâ",
    Date: "8 Kasım 2026",
    Excerpt: "BTÜ Geçerken yapay zekâ ekosistemi nasıl gelişti? BTÜ Geçerken AI'ın kullanıcı deneyimindeki rolünü ve Ar-Ge odaklı Farabi AI BETA'nın ortaya çıkış hikâyesini inceliyoruz.",
    Img: "https://btugecerken.com/ekosistemin-iki-yapay-zekasi.png",
    Link: "ekosistemin-iki-yapay-zekasi.html"
  },
  {
    Id: 35,
    Title: "BTÜ OBS Giriş Rehberi: Öğrenci Bilgi Sistemi, Ders Kaydı ve Notlar",
    Cat: "Kampüs & Rehber",
    Date: "4 Kasım 2026",
    Excerpt: "Bursa Teknik Üniversitesi (BTÜ) OBS/BYS sistemi giriş rehberi. Ders seçimi, katkı payı harç ödemeleri, transkript alma ve şifre işlemleri.",
    Img: "https://obs.btu.edu.tr/oibs/gen_imgs/uni_logo.gif",
    Link: "btu-obs.html"
  },
  {
    Id: 34,
    Title: "Siyerden Hayata 1. Bölüm: Arap Yarımadası ve Sosyolojik Tahlil",
    Cat: "Din",
    Date: "1 Kasım 2026",
    Excerpt: "Kutlu doğumun eşiğinde Arap Yarımadası; imparatorluklar arası jeopolitik denge, kabile asabiyeti ve panayır ekonomisinden değişimi bekleyen bir toplumun sosyolojik tahlili.",
    Img: "siyerden-hayata.jpg",
    Link: "siyerden-hayata.html"
  },
  {
    Id: 33,
    Title: "Batı’nın Aynasındaki Doğu ve Bursa: Zihinsel Arkeoloji",
    Cat: "Düşünce & Şehir",
    Date: "18 Ekim 2026",
    Excerpt: "Doğu kendi gözüyle görebilir mi? Prof. Dr. İbrahim Keskin'in ufuk açıcı söyleşisinden ilhamla; zihinsel kuşatmanın köklerini ve Bursa'nın hafızasında saklı medeniyet cevabını tahlil ediyoruz.",
    Img: "batinin-aynasindaki-dogu-bursa.jpg",
    Link: "batinin-aynasindaki-dogu-bursa.html"
  },
  {
    Id: 32,
    Title: "Bursa Mutfağı: Bir Dönerden Çok Daha Fazlası",
    Cat: "Kültür & Gastronomi",
    Date: "14 Ekim 2026",
    Excerpt: "Bursa mutfağı yalnızca İskender kebaptan ibaret değil. Muradiye çorbası, süt helvası ve kestane şekerinin ardındaki Osmanlı saray ve tekke mutfağı mirasını keşfediyoruz.",
    Img: "https://btugecerken.com/bursa-mutfagi-saray-tekke-mirasi.jpeg",
    Link: "bursa-mutfagi-saray-tekke-mirasi.html"
  },
  {
    Id: 31,
    Title: "İslam Epistemolojisi: Bilgi Nedir ve Nasıl Elde Edilir?",
    Cat: "İslam Felsefesi",
    Date: "9 Ağustos 2026",
    Excerpt: "İslam epistemolojisi, bilginin ne olduğu, nasıl elde edildiği ve bilginin sınırları nelerdir gibi soruları ele alır. İslam düşüncesinde bilgi, hem Kur'anî ayetler hem de hadisler ışığında şekillenir.",
    Img: "https://ars.els-cdn.com/content/image/1-s2.0-S0738059319306261-gr1.jpg",
    Link: "islam-epistemolojisi.html"
  },
  {
    Id: 30,
    Title: "İslam Ontolojisi: Varlık Nedir?",
    Cat: "İslam Felsefesi",
    Date: "8 Ağustos 2026",
    Excerpt: "İslam ontolojisi, varlığın ne olduğu, nasıl var olduğu ve varlığın kaynağı nedir gibi soruları ele alır. İslam düşüncesinde varlık, hem Kur'anî ayetler hem de felsefi yorumlarla şekillenir.",
    Img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDCg76S7zR0vU0uVYtsIkpj38TI2BC7K3Vx4AeXKr8bg&s=10",
    Link: "islam-ontolojisi.html"
  },
  {
    Id: 29,
    Title: "İslam Metaetiği: İyi-Kötü Ayrımı Nasıl Kurulur?",
    Cat: "İslam Felsefesi",
    Date: "7 Ağustos 2026",
    Excerpt: "İslam düşüncesinde ahlaki eylemler nasıl değerlendirilir? İyi-kötü ayrımı hangi ölçülere göre yapılır? İslam metaetiğinin temel ilkelerini ve yorumlarını detaylı olarak ele alıyoruz.",
    Img: "https://media.base44.com/images/public/6a2ed843e60519b986e967b3/a7581465c_generated_image.png",
    Link: "islam-metaetigi.html"
  },
  {
    Id: 28,
    Title: "Tevhid Kavramının Metafiziği: Varlık, Birlik ve Sonsuzluk",
    Cat: "İslam Felsefesi",
    Date: "6 Ağustos 2026",
    Excerpt: "Tevhid yalnızca bir inanç değil; aynı zamanda varlığın, birliğin ve sonsuzluğun metafizik temelini sorgulayan bir kavramdır.",
    Img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=1536,fit=crop/m6LD0k0vJBhw5QKr/chatgpt-image-29-aau-2026-13_21_21-rjWpyPK6PS4kASIK.png",
    Link: "tevhid-metafizigi.html"
  },
  {
    Id: 27,
    Title: "İslam Düşüncesinde Akıl ve Vahiy İlişkisi",
    Cat: "İslam Felsefesi",
    Date: "5 Ağustos 2026",
    Excerpt: "İslam düşüncesinde akıl ile vahiy arasındaki ilişki, yüzyıllar boyunca tartışılan temel meselelerden biridir.",
    Img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz680mt_Y_EGtG5X34g6VR7AJ8vCRg13ZdDAyKOeZefrwdsSlliPOK-YvN&s=10",
    Link: "akil-ve-vahiy-islam.html"
  },
  {
    Id: 26,
    Title: "Barok Sanatı",
    Cat: "Sanat Tarihi",
    Date: "29 Temmuz 2026",
    Excerpt: "Hareketli kompozisyonlar, ışık-gölge draması ve zengin detaylarla Barok dönemi.",
    Img: "https://media.base44.com/images/public/6a2ed843e60519b986e967b3/ddfc3fe83_generated_image.png",
    Link: "barok.html"
  },
  {
    Id: 25,
    Title: "Gotik Sanatı: Özellikleri ve Tarihi",
    Cat: "Sanat Tarihi",
    Date: "30 Temmuz 2026",
    Excerpt: "Gotik mimarinin yükseklik, ışık ve cam mozaikleriyle dini atmosfer yaratma çabası.",
    Img: "https://media.base44.com/images/public/6a2ed843e60519b986e967b3/1ab28d9e7_generated_image.png",
    Link: "gotik.html"
  },
  {
    Id: 24,
    Title: "Rönesans Sanatı: İnsanlığın ve Doğanın Yeniden Doğuşu",
    Cat: "Sanat Tarihi",
    Date: "31 Temmuz 2026",
    Excerpt: "Hümanizm, perspektif ve anatomiyle sanatta bilimsel devrimin öncüsü olan Rönesans dönemi.",
    Img: "https://media.base44.com/images/public/6a2ed843e60519b986e967b3/2e5b5dbbe_generated_image.png",
    Link: "ronesans-sanati.html"
  },
  {
    Id: 23,
    Title: "Empresyonizm: Işığın ve Anın Peşinde Bir Sanat Devrimi",
    Cat: "Sanat Tarihi",
    Date: "1 Ağustos 2026",
    Excerpt: "Açık havada resim yapma, ışığın değişimi ve anlık izlenim kaydıyla sanatta bir kopuş.",
    Img: "https://media.base44.com/images/public/6a2ed843e60519b986e967b3/3e71e895c_generated_image.png",
    Link: "empresyonizm-izlenimcilik.html"
  },
  {
    Id: 22,
    Title: "Kübizm: Formun Parçalanışı ve Perspektifin Yeniden İcadı",
    Cat: "Sanat Tarihi",
    Date: "2 Ağustos 2026",
    Excerpt: "Nesnelerin çoklu perspektifte gösterilmesiyle formun çözülüp yeniden yapılandırılması.",
    Img: "https://media.base44.com/images/public/6a2ed843e60519b986e967b3/16eb2696c_generated_image.png",
    Link: "kubizm.html"
  },
  {
    Id: 21,
    Title: "Sürrealizm: Bilinçdışı, Rüya ve Rastlantının Sanata Dökümü",
    Cat: "Sanat Tarihi",
    Date: "3 Ağustos 2026",
    Excerpt: "Rüyalar, otomatizm ve bilinçdışı çağrışımlarla yaratıcılığın yeni yolları.",
    Img: "https://media.base44.com/images/public/6a2ed843e60519b986e967b3/9cb4d18ba_generated_image.png",
    Link: "surrealizm.html"
  },
  {
    Id: 20,
    Title: "İslam'da Zekât ve Sosyal Adalet",
    Cat: "Sosyal",
    Date: "30 Temmuz 2026",
    Excerpt: "Zekât; İslam’daki sosyal adalet mekanizması olarak yoksullukla nasıl mücadele eder?",
    Img: "https://sorularlaislamiyet.com/sites/default/files/styles/soruici_slider_resmi/public/zekat-kimlere-verilir-zekat-verilecek-yerler-nerelerdir-derneklere.jpg?itok=X0xhScb7",
    Link: "zekat-ve-sosyal-adalet.html"
  },
  {
    Id: 19,
    Title: "İslam'da Bilim ve Bilgi Arayışı",
    Cat: "Din/Bilim",
    Date: "30 Temmuz 2026",
    Excerpt: "İslam dünyasında bilim nasıl gelişti ve Orta Çağ’da Avrupa’ya ne katkılar sundu?",
    Img: "https://www.nukteler.com/wp-content/uploads/2024/12/islam-bilim-dusunce.jpeg",
    Link: "islamda-bilim.html"
  },
  {
    Id: 18,
    Title: "Tasavvuf ve İslam'da Maneviyat",
    Cat: "Manevi",
    Date: "30 Temmuz 2026",
    Excerpt: "Tasavvuf; zikir, nefis terbiyesi ve Allah’a yakınlaşma yolları üzerine nasıl bir yolculuktur?",
    Img: "https://vanolaycom.teimg.com/crop/1280x720/vanolay-com/uploads/2023/12/tasavvuf-nedir.webp",
    Link: "tasavvuf-maneviyat.html"
  },
  {
    Id: 17,
    Title: "Ramazan Maneviyatı",
    Cat: "Manevi",
    Date: "30 Temmuz 2026",
    Excerpt: "Ramazan orucu sadece yemekten içmekten vazgeçmek değil, neyi simgeler?",
    Img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Istanbul.Sultanahmet.BlueMosque.Ramazan.02.jpg/500px-Istanbul.Sultanahmet.BlueMosque.Ramazan.02.jpg",
    Link: "ramazan-manevi.html"
  },
  {
    Id: 16,
    Title: "İslam'da Ahlak",
    Cat: "Ahlak",
    Date: "30 Temmuz 2026",
    Excerpt: "İslam ahlakı; sabır, adalet ve tevazu gibi erdemleri günlük yaşama nasıl entegre eder?",
    Img: "https://www.haksozhaber.net/d/news/122369.jpg",
    Link: "islamda-ahlak.html"
  },
  {
    Id: 15,
    Title: "Peygamberlerin Ortak Mesajı",
    Cat: "Din",
    Date: "30 Temmuz 2026",
    Excerpt: "İslam perspektifine göre tüm peygamberlerin ardı ardına taşıdığı ortak mesaj nedir?",
    Img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4XOQ9UlT83LOplaLCnIJSj3ZStsm08GkhGg&s",
    Link: "peygamberlerin-ortak-mesaji.html"
  },
  {
    Id: 14,
    Title: "Hz. Muhammed'in Hayatı",
    Cat: "Din",
    Date: "28 Temmuz 2026",
    Excerpt: "Mekke'den Medine'ye; bir peygamberin hayatı, liderlik dersleri ve toplum inşa etme hikâyesi.",
    Img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Calligraphic_representation_of_Muhammad%27s_name.jpg/250px-Calligraphic_representation_of_Muhammad%27s_name.jpg",
    Link: "hz-muhammed.html"
  },
  {
    Id: 13,
    Title: "Kur'an'ın İndirilişi ve Kısa Özeti",
    Cat: "Din",
    Date: "28 Temmuz 2026",
    Excerpt: "Kur'an, İslam'ın kutsal kitabı; vahiy süreci, temaları ve Mushaflaşma hikâyesi temel düzeyde ele alınıyor.",
    Img: "https://iasbh.tmgrup.com.tr/43ca9b/0/0/0/0/0/0?u=https://isbh.tmgrup.com.tr/sb/album/2022/04/27/kuran-i-kerim-ne-zaman-indi-diyanet-ile-kurani-kerim-kac-yilda-indirildi-1651043547634.jpg&mw=600",
    Link: "kuran-indirilisi.html"
  },
  {
    Id: 12,
    Title: "İslamın Beş Şartı",
    Cat: "Din",
    Date: "28 Temmuz 2026",
    Excerpt: "İman esasları pratiğe döküldüğünde günlük hayat nasıl şekillenir? Beş şartın hikâyesi.",
    Img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoab9Nx9nCOMvMUmWTP1QUzh8npHyhE8w--A&s",
    Link: "bes-sart.html"
  },
  {
    Id: 11,
    Title: "Kutsal Geometri",
    Cat: "Geometri",
    Date: "28 Temmuz 2026",
    Excerpt: "Kutsal geometri, doğa ve evrenin biçimlerini simgeleyen geometrik şekillerin ve oranların çalışmasıdır.",
    Img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQM3HLIxCzK3_cR3_LyR-SJA4q9jj3aauz7jA&s",
    Link: "kutsal-geometri.html"
  },
  {
    Id: 10,
    Title: "Fibonacci Dizisi",
    Cat: "Matematik",
    Date: "28 Temmuz 2026",
    Excerpt: "Basit bir toplama kuralı, doğada ve sanatta şaşırtıcı düzenler ortaya çıkarır: Fibonacci dizisi.",
    Img: "https://evrenatlasi.com.tr/wp-content/uploads/2021/08/2560px-fibonaccispiralsvg.webp",
    Link: "fibonacci-dizisi.html"
  },
  {
    Id: 9,
    Title: "Fovizm Akımı",
    Cat: "Account Original",
    Date: "27 Temmuz 2026",
    Excerpt: "Account Original Content Dergimizin 3. sayısındaki Fovizm sanat akımı konusunu ele alıyoruz.",
    Img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQkoH-Yx2Fg9hX7H0KFsk3DvgsSNxG4APPhQ&s",
    Link: "fovizm.html"
  },
  {
    Id: 8,
    Title: "Tahvilin Anatomisi",
    Cat: "Account Original",
    Date: "27 Temmuz 2026",
    Excerpt: "Account Original Content Dergimizin 3. sayısındaki Tahvilin Anatomisi konusunu ele alıyoruz.",
    Img: "https://img1.wsimg.com/isteam/ip/0006fe8b-f09a-4261-ba2e-521749d34139/Bond_certificate.jpg",
    Link: "tahvil.html"
  },
  {
    Id: 7,
    Title: "Pandora'nın Kutusu",
    Cat: "Account Original",
    Date: "27 Temmuz 2026",
    Excerpt: "Account Original Content Dergimizin 3. sayısındaki Pandora'nın Kutusu konusunu ele alıyoruz.",
    Img: "https://upload.wikimedia.org/wikipedia/commons/f/fd/Dante_Gabriel_Rossetti_-_Pandora.jpg",
    Link: "pandoranın-kutusu.html"
  },
  {
    Id: 6,
    Title: "Evler: Zodyak Yolu",
    Cat: "Account Original",
    Date: "27 Temmuz 2026",
    Excerpt: "Account Original Content Dergimizin 3. sayısındaki Evler: Zodyak Yolunu ele alıyoruz.",
    Img: "https://img3.stockfresh.com/files/p/peterhermesfurian/m/48/6404588_stock-vector-astrology-zodiac-with-signs-houses-planets-and-elements.jpg",
    Link: "evler-zodyak-yolu.html"
  },
  {
    Id: 5,
    Title: "Hz. Adem",
    Cat: "Account Original",
    Date: "27 Temmuz 2026",
    Excerpt: "Account Original Content Dergimizin 2. sayısındaki Hz. Adem konusunu ele alıyoruz.",
    Img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfpDKw4KY_g2q9vjvrOPEAC4MJx1jx3mrVww&s",
    Link: "hz-adem.html"
  },
  {
    Id: 4,
    Title: "Altın Oran",
    Cat: "Account Original",
    Date: "26 Temmuz 2026",
    Excerpt: "Account Original Content Dergimizin 2. sayısındaki Altın Oran konusunu ele alıyoruz.",
    Img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7p2MjZd14jdJveH3ceL7gO8eF_7ek5u5iaA&s",
    Link: "altin-oran.html"
  },
  {
    Id: 3,
    Title: "Romanesk Mimari",
    Cat: "Account Original",
    Date: "26 Temmuz 2026",
    Excerpt: "Account Original Content Dergimizin 2. sayısındaki Romanesk Mimari konusunu ele alıyoruz.",
    Img: "https://btugecerken.com/geçerken logo romanesk-Photoroom.png",
    Link: "romanesk.html"
  },
  {
    Id: 2,
    Title: "Art Nouveau",
    Cat: "Account Original",
    Date: "22 Temmuz 2026",
    Excerpt: "Account Original Content Dergimizin 3. sayısındaki Art Nouveau akımı konusunu ele alıyoruz.",
    Img: "https://btugecerken.com/ge%C3%A7erkenlogo-artnouveau-filigranl%C4%B1.png",
    Link: "art-nouveau.html"
  },
  {
    Id: 1,
    Title: "BTÜ Geçerken Tanıtım",
    Cat: "Gündem",
    Date: "08 Temmuz 2026",
    Excerpt: "BTÜ Geçerken Topluluğunu Yakından Tanıyalım.",
    Img: "https://btugecerken.com/logogecerken-Photoroom (1).png",
    Link: "btu-gecerken-nedir-bir-topluluktan-daha-fazlasi.html"
  }
];
let currentPage = 1;
const postsPerPage = 12;
let selectedCategory = 'Tümü';
let blogUser = null;
let savedBlogSlugs = new Set();

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str == null ? '' : String(str);
  return div.innerHTML;
}

function getCurrentBlogSlug() {
  const raw = window.location.pathname.toLowerCase();
  const file = raw.split('/').pop() || '';
  if (!file || file === 'index.html') return null;
  return file.replace(/\.html$/, '');
}

function requireBlogLogin() {
  if (typeof window.BTURequireLogin === 'function') {
    window.BTURequireLogin(window.location.href);
  } else {
    window.location.href = `https://account.btugecerken.com/login?returnTo=${encodeURIComponent(window.location.href)}`;
  }
}

function formatCommentDate(isoStr) {
  try {
    return new Date(isoStr).toLocaleDateString('tr-TR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  } catch {
    return '';
  }
}

// Eski dağınık kategorileri 5 ana çatıya toplayan harita
function getNormalizedCategory(rawCat) {
  if (!rawCat) return 'Diğer';
  const c = rawCat.trim().toLowerCase();

  if (['islam felsefesi', 'düşünce & şehir', 'ahlak', 'din/bilim'].includes(c)) {
    return 'Düşünce & Felsefe';
  }
  if (['sanat tarihi', 'kültür & gastronomi', 'geometri', 'matematik', 'tarih & kültür'].includes(c)) {
    return 'Sanat & Kültür';
  }
  if (['din', 'manevi', 'sosyal', 'ibadet ve fıkıh'].includes(c)) {
    return 'Maneviyat & Din';
  }
  if (['kampüs & rehber', 'gündem', 'teknoloji & yapay zekâ'].includes(c)) {
    return 'Kampüs & Rehber';
  }
  if (['account original'].includes(c)) {
    return 'Account Original';
  }

  return rawCat.trim();
}

function renderCategoryBar() {
  const categoryBar = document.getElementById('categoryBar');
  if (!categoryBar) return;

  const categories = [
    'Tümü',
    'Kampüs & Rehber',
    'Düşünce & Felsefe',
    'Sanat & Kültür',
    'Maneviyat & Din',
    'Account Original'
  ];

  if (blogUser) {
    categories.push('Kaydettiklerim');
  }

  categoryBar.innerHTML = categories
    .map(cat => {
      const isActive = selectedCategory.toLowerCase() === cat.toLowerCase() ? 'active' : '';
      return `<button class="cat-btn ${isActive}" onclick="filterCategory('${escapeHtml(cat)}')">${escapeHtml(cat)}</button>`;
    })
    .join('');
}

function renderBlogGrid() {
  const blogGrid = document.getElementById('blogGrid');
  if (!blogGrid) return;

  let filtered = blogPosts;
  if (selectedCategory === 'Kaydettiklerim') {
    filtered = filtered.filter(post => {
      const slug = (post.link || post.Link || '').replace(/\.html$/i, '').trim().toLowerCase();
      return savedBlogSlugs.has(slug);
    });
  } else if (selectedCategory && selectedCategory !== 'Tümü') {
    filtered = filtered.filter(post => {
      const rawCat = post.cat || post.Cat || '';
      const mappedCat = getNormalizedCategory(rawCat);
      return mappedCat.toLowerCase() === selectedCategory.toLowerCase();
    });
  }

  if (filtered.length === 0) {
    blogGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align:center; padding: 50px 20px; color: #888;">
        ${selectedCategory === 'Kaydettiklerim' ? 'Henüz kaydettiğin bir yazı bulunmuyor.' : 'Bu kategoride henüz yazı bulunmamaktadır.'}
      </div>
    `;
    renderPaginationControls(0);
    return;
  }

  const totalPages = Math.ceil(filtered.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const paginatedPosts = filtered.slice(startIndex, startIndex + postsPerPage);
  const fallbackImg = '/favicon.ico';

  blogGrid.innerHTML = paginatedPosts.map(post => {
    const title = escapeHtml(post.title || post.Title || '');
    const excerpt = escapeHtml(post.excerpt || post.Excerpt || '');
    const rawCat = post.cat || post.Cat || '';
    const displayCat = escapeHtml(getNormalizedCategory(rawCat));
    const date = escapeHtml(post.date || post.Date || '');
    const img = (post.img || post.Img || fallbackImg).trim();
    const link = (post.link || post.Link || '#').trim();
    const slug = link.replace(/\.html$/i, '').toLowerCase();
    const savedBadge = savedBlogSlugs.has(slug) ? ' · <i class="fa-solid fa-bookmark" style="color:var(--emerald);"></i>' : '';

    return `
      <a class="post-card" href="${link}">
        <div class="post-cover" style="background-image: url('${img}'), url('${fallbackImg}');"></div>
        <div class="post-body">
            <span class="post-cat">${displayCat}</span>
            <h3>${title}</h3>
            <p class="post-excerpt">${excerpt}</p>
            <div class="post-meta">${date}${savedBadge}</div>
        </div>
      </a>
    `;
  }).join('');

  renderPaginationControls(totalPages);
}

function renderPaginationControls(totalPages) {
  const paginationContainer = document.getElementById('pagination');
  if (!paginationContainer) return;

  if (totalPages <= 1) {
    paginationContainer.innerHTML = '';
    return;
  }

  let buttonsHTML = '';
  for (let i = 1; i <= totalPages; i++) {
    buttonsHTML += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
  }
  paginationContainer.innerHTML = buttonsHTML;
}

function changePage(page) {
  currentPage = page;
  renderBlogGrid();
  window.scrollTo({ top: 350, behavior: 'smooth' });
}

function filterCategory(catName) {
  selectedCategory = catName;
  currentPage = 1;

  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.trim().toLowerCase() === catName.toLowerCase());
  });

  renderBlogGrid();
}

function initTocSmoothScroll() {
  document.querySelectorAll('.toc-box a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || !targetId.startsWith('#')) return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 100;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    });
  });
}

// ==========================================================================
// BLOG DETAY SAYFASI: BEĞENİ, KAYDETME VE YORUMLAR (SUPABASE)
// ==========================================================================
async function initBlogArticleInteractions() {
  const slug = getCurrentBlogSlug();
  if (!slug) return;

  const container =
    document.querySelector('.post-article') ||
    document.querySelector('article');
  if (!container || document.getElementById('blog-interact-root')) return;

  const root = document.createElement('div');
  root.id = 'blog-interact-root';
  root.innerHTML = `
    <div class="blog-interact-bar">
      <button type="button" class="blog-interact-btn" id="blogLikeBtn">
        <i class="fa-regular fa-heart"></i> <span id="blogLikeCount">0</span> Beğeni
      </button>
      <button type="button" class="blog-interact-btn" id="blogBookmarkBtn">
        <i class="fa-regular fa-bookmark"></i> Kaydet
      </button>
    </div>
    <section class="blog-comments-section">
      <h3 class="blog-comments-title">Yorumlar (<span id="blogCommentCount">0</span>)</h3>
      <form class="blog-comment-form" id="blogCommentForm">
        <textarea id="blogCommentInput" maxlength="1000" placeholder="Bu yazı hakkında düşünceni paylaş..." required></textarea>
        <button type="submit" class="blog-comment-submit" id="blogCommentSubmit">Yorum Gönder</button>
      </form>
      <div class="blog-comments-list" id="blogCommentsList">
        <div class="blog-comment-empty">Yorumlar yükleniyor…</div>
      </div>
    </section>
  `;
  container.appendChild(root);

  const likeBtn = document.getElementById('blogLikeBtn');
  const bookmarkBtn = document.getElementById('blogBookmarkBtn');
  const commentForm = document.getElementById('blogCommentForm');
  const commentInput = document.getElementById('blogCommentInput');
  const commentSubmit = document.getElementById('blogCommentSubmit');
  const commentsList = document.getElementById('blogCommentsList');
  const commentCountEl = document.getElementById('blogCommentCount');

  if (!window.BTUAuth || !window.BTUAuth.client) {
    commentsList.innerHTML = '<div class="blog-comment-empty">Yorumları görebilmek için bağlantıyı kontrol et.</div>';
    return;
  }

  const sb = window.BTUAuth.client;
  let likeCount = 0;
  let isLiked = false;
  let isBookmarked = savedBlogSlugs.has(slug);

  function paintButtons() {
    likeBtn.classList.toggle('liked', isLiked);
    likeBtn.innerHTML = `<i class="fa-${isLiked ? 'solid' : 'regular'} fa-heart"></i> <span>${likeCount}</span> Beğeni`;
    bookmarkBtn.classList.toggle('active', isBookmarked);
    bookmarkBtn.innerHTML = `<i class="fa-${isBookmarked ? 'solid' : 'regular'} fa-bookmark"></i> ${isBookmarked ? 'Kaydedildi' : 'Kaydet'}`;
  }

  async function loadLikesAndComments() {
    const [likesRes, commentsRes] = await Promise.all([
      sb
        .from('content_likes')
        .select('user_id')
        .eq('target_type', 'blog')
        .eq('target_id', slug),
      sb
        .from('comments')
        .select('id, user_id, author_name, body, created_at')
        .eq('target_type', 'blog')
        .eq('target_id', slug)
        .order('created_at', { ascending: false })
    ]);

    const likes = Array.isArray(likesRes.data) ? likesRes.data : [];
    likeCount = likes.length;
    isLiked = Boolean(blogUser && likes.some(l => l.user_id === blogUser.id));
    paintButtons();

    const comments = Array.isArray(commentsRes.data) ? commentsRes.data : [];
    commentCountEl.textContent = comments.length;
    if (comments.length === 0) {
      commentsList.innerHTML = '<div class="blog-comment-empty">Henüz yorum yok. İlk yorumu sen bırak!</div>';
      return;
    }

    commentsList.innerHTML = comments.map(c => {
      const canDelete = blogUser && c.user_id === blogUser.id;
      return `
        <div class="blog-comment-item" data-id="${escapeHtml(c.id)}">
          <div class="blog-comment-head">
            <strong>${escapeHtml(c.author_name)}</strong>
            <span class="blog-comment-meta">
              ${escapeHtml(formatCommentDate(c.created_at))}
              ${canDelete ? `<button type="button" class="blog-comment-del" data-del="${escapeHtml(c.id)}" title="Yorumu sil"><i class="fa-solid fa-trash"></i></button>` : ''}
            </span>
          </div>
          <div class="blog-comment-body">${escapeHtml(c.body)}</div>
        </div>
      `;
    }).join('');

    commentsList.querySelectorAll('.blog-comment-del').forEach(btn => {
      btn.addEventListener('click', async () => {
        if (!window.confirm('Yorumunu silmek istediğine emin misin?')) return;
        const { error } = await sb
          .from('comments')
          .delete()
          .eq('id', btn.dataset.del)
          .eq('user_id', blogUser.id);
        if (!error) loadLikesAndComments();
      });
    });
  }

  likeBtn.addEventListener('click', async () => {
    if (!blogUser) return requireBlogLogin();
    likeBtn.disabled = true;
    try {
      if (isLiked) {
        await sb.from('content_likes').delete().eq('user_id', blogUser.id).eq('target_type', 'blog').eq('target_id', slug);
      } else {
        await sb.from('content_likes').insert({ user_id: blogUser.id, target_type: 'blog', target_id: slug });
      }
      await loadLikesAndComments();
    } finally {
      likeBtn.disabled = false;
    }
  });

  bookmarkBtn.addEventListener('click', async () => {
    if (!blogUser) return requireBlogLogin();
    bookmarkBtn.disabled = true;
    try {
      if (isBookmarked) {
        const { error } = await sb.from('bookmarks').delete().eq('user_id', blogUser.id).eq('target_type', 'blog').eq('target_id', slug);
        if (!error) {
          isBookmarked = false;
          savedBlogSlugs.delete(slug);
        }
      } else {
        const { error } = await sb.from('bookmarks').insert({ user_id: blogUser.id, target_type: 'blog', target_id: slug });
        if (!error) {
          isBookmarked = true;
          savedBlogSlugs.add(slug);
        }
      }
      paintButtons();
    } finally {
      bookmarkBtn.disabled = false;
    }
  });

  if (!blogUser) {
    commentInput.placeholder = 'Yorum yapmak için giriş yapmalısın…';
  }

  commentForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!blogUser) return requireBlogLogin();
    const body = commentInput.value.trim();
    if (!body) return;

    commentSubmit.disabled = true;
    try {
      const { error } = await sb.from('comments').insert({
        user_id: blogUser.id,
        author_name: blogUser.display_name || blogUser.username,
        target_type: 'blog',
        target_id: slug,
        body
      });
      if (!error) {
        commentInput.value = '';
        await loadLikesAndComments();
      }
    } finally {
      commentSubmit.disabled = false;
    }
  });

  await loadLikesAndComments();
}

async function initBlog() {
  renderCategoryBar();
  renderBlogGrid();
  initTocSmoothScroll();

  if (typeof window.BTUGetUser === 'function') {
    blogUser = await window.BTUGetUser();
    if (blogUser && window.BTUAuth && window.BTUAuth.client) {
      try {
        const { data } = await window.BTUAuth.client
          .from('bookmarks')
          .select('target_id')
          .eq('user_id', blogUser.id)
          .eq('target_type', 'blog');
        if (Array.isArray(data)) {
          savedBlogSlugs = new Set(data.map(r => r.target_id.toLowerCase()));
        }
      } catch {}
      renderCategoryBar();
      renderBlogGrid();
    }
  }

  await initBlogArticleInteractions();
}

window.filterCategory = filterCategory;
window.changePage = changePage;
window.renderBlogGrid = renderBlogGrid;
window.renderCategoryBar = renderCategoryBar;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBlog);
} else {
  initBlog();
}