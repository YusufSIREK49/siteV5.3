# BTÜ Geçerken Topluluğu — Dijital Web Ekosistemi (v5.3)

> **"Geçerken Güzel Bir İz Bırak"**

Bursa Teknik Üniversitesi bünyesinde faaliyet gösteren **BTÜ Geçerken Topluluğu**'nun güncel ve modüler web ekosisteminin mimari dokümantasyonudur. Bu depo; **Ana Portal (`btugecerken.com`)**, **Farabi AI (`farabiai.btugecerken.com`)**, **BTÜ Geçerken Docs (`docs.btugecerken.com`)** ve **BTÜ Geçerken Lab (`lab.btugecerken.com`)** alt alan adlarından oluşan bütüncül dijital yapının merkezi GitHub kaynak kodlarını ve sistem mimarisini barındırır.

---

## 1. Ekosistem Mimarisi ve Alt Alan Adları (Subdomains)

**BTÜ Geçerken v5.3**, ağır derleme araçlarına ve harici içerik yönetim sistemlerine (CMS) bağımlılığı ortadan kaldıran modüler **HTML / CSS / Vanilla JS** mimarisiyle inşa edilmiştir. Sunucusuz (serverless) veri ve kimlik doğrulama katmanı olarak **Supabase** kullanılır. Ekosistem, her biri belirli bir sorumluluğu üstlenen 4 temel alt alan adından oluşur:

```text
                                 ┌────────────────────────────────────────┐
                                 │           Cloudflare DNS / CDN         │
                                 └───────────────────┬────────────────────┘
                                                     │
                                 ┌───────────────────▼────────────────────┐
                                 │           Nginx Reverse Proxy          │
                                 └───┬────────────┬───────────┬───────┬───┘
                                     │            │           │       │
         ┌───────────────────────────▼──┐  ┌──────▼──────┐  ┌─▼─────┐ ┌▼──────────────────────┐
         │       btugecerken.com        │  │ farabiai... │  │docs...│ │  lab.btugecerken.com  │
         │      (Ana Portal - v5.3)     │  │ (Farabi AI) │  │(Docs) │ │(Araçlar & Mikro Servis│
         │      Static HTML/CSS/JS      │  │   v1.2 /    │  │Rehber │ │  Python/FastAPI-8001) │
         └──────────────┬───────────────┘  │   Dify AI   │  └───────┘ └───────────────────────┘
                        │                  └─────────────┘
         ┌──────────────▼──────────────────┐
         │   İstemci & Supabase Katmanı    │
         │ • Supabase SSO & Hesap Sistemi  │
         │ • Etkileşim (Beğeni/Yorum/Liste)│
         │ • PDF Viewer & Eğitim Modülü    │
         │ • XSS Korumalı DOM Render       │
         └─────────────────────────────────┘
```

### Ekosistem Bileşenleri
1. **Ana Portal (`btugecerken.com`):** Topluluğun dijital vitrini, etkinlik takvimi, dijital dergilik rafı, gelişmiş PDF görüntüleyici, düşünce yazıları arşivi (blog), Filistin seçkileri, interaktif eğitim/sertifika modülü ve duyuru sistemini barındıran ana web uygulamasıdır.
2. **Farabi AI v1.2 (`farabiai.btugecerken.com`):** Dify AI orkestrasyonu üzerinde çalışan, düşünce tarihi, İslam felsefesi ve akademik metin çözümlemeleri odaklı yapay zeka platformudur. *(Not: Önceki sürümlerdeki genel `btugecerkenai.html` sayfası kaldırılarak tüm yapay zeka deneyimi Farabi AI çatısı altında toplanmıştır.)*
3. **BTÜ Geçerken Docs (`docs.btugecerken.com`):** Topluluk projelerinin, yazılım mimarilerinin, SSO/API entegrasyonlarının ve dijital yayın rehberlerinin barındırıldığı merkezi teknik dokümantasyon portalıdır.
4. **BTÜ Geçerken Lab (`lab.btugecerken.com`):** Kapatılan BTÜ Geçerken TV servisinin yerini alan; öğrencilerin ve ekip üyelerinin kullanımına sunulan açık kaynak PDF işleme, medya dönüştürme ve **YK Reels Studio (v1.0)** gibi üretkenlik araçlarını barındıran (arka planda Port `8001` üzerinde çalışan) uygulama laboratuvarıdır.

---

## 2. v5.3 ile Gelen Temel Yenilikler

### 2.1. Supabase Tabanlı SSO ve Hesap Sistemi
* **Misafir ve Oturum Modeli:** Ana sitede gezinme ve içerik okuma misafir kullanıcılara açıktır; etkileşim özellikleri (beğeni, yorum, listeme ekle) ve Lab/AI araçları için oturum açma zorunludur.
* **Kimlik Doğrulama:** SMTP destekli **8 haneli OTP** e-posta doğrulaması, şifre kuralları, aydınlatma/kabul akışı ve hesap silme desteği sunar.
* **Alt Alan Adı Entegrasyonu:** Tek oturum (SSO) mantığıyla `btugecerken.com`, `lab.btugecerken.com` ve `farabiai.btugecerken.com` arasında tutarlı hesap deneyimi sağlar.

### 2.2. Gelişmiş Dijital Dergilik ve PDF Görüntüleyici
* **Koleksiyonlar:** *BTÜ Geçerken Culture* ve haftalık *Mahya Dergisi* sayıları düzenli raf akışıyla sunulur.
* **PDF Viewer (`publications/pdf-viewer.html`):** Hi-DPI Canvas/bitmap render, mobil yakınlaştırma ve kaydırma (pan/zoom), küçük resim ızgarası (thumbnail grid) ve doğrudan sayfaya atlama desteği içerir.

### 2.3. İnteraktif Eğitim ve Sertifika Modülü
* Supabase ilerleme takibi, modül sonu **20 soruluk final sınavı** ve doğrulanabilir dijital sertifika üretimi altyapısı ana portala entegre edilmiştir.

---

## 3. Yapay Zeka Mimarisi

* **Farabi AI v1.2 (`farabiai.btugecerken.com`):** Ana portaldan bağımsız alt alan adı üzerinde **Dify AI** tabanlı çalışan özelleşmiş yapay zeka asistanıdır. Önceki sürümlerde ana sitede yer alan `btugecerkenai.html` ve `btugecerkenai.md` dosyaları kaldırılmıştır.
* **Sayfa İçi Bağlamsal Deneyim:** `blog/`, `etkinlikler/` ve `publications/` modüllerindeki içerik keşfi ile Farabi AI yönlendirmeleri güncel ekosisteme uyumlu hâle getirilmiştir.

---

## 4. Kurumsal CSS Tasarım Kimliği ve Görsel Tokenlar

Arayüzün tamamında Bursa'nın tarihi dokusunu, akademik ciddiyeti ve kültürel zarafeti yansıtan standartlaştırılmış kurumsal tasarım sistemi uygulanır:

| Tasarım Tokenı / Bileşen | Değer / Tanım | Kullanım Alanı ve Tasarım Amacı |
| :--- | :--- | :--- |
| **Türk Yeşili (`--primary-color`)** | `#009B77` | Birincil aksiyon butonları, aktif sekme göstergeleri, birim etiketleri ve vurgu çizgileri. |
| **Gece Mavisi (`--secondary-color`)** | `#002366` | Ana başlıklar, kurumsal rozetler, gezinme çubuğu (navbar) ve yüksek kontrastlı metin alanları. |
| **Krem Zemin (`--bg-cream`)** | `#faf8f5` | Göz yorgunluğunu önleyen, kitap/dergi sayfası hissiyatı veren ana arka plan zemini. |
| **Kart ve Yüzey Tasarımı** | `#ffffff` + İnce Yeşil Çerçeve | `border-radius: 16px`, yumuşak gölgelendirme ve alt kısımda `#009B77` vurgu çizgili modüler kart yapısı. |
| **Arka Plan Deseni** | Geometrik Motifli Filigran | Krem zemin üzerine düşük opaklıkla işlenen geleneksel geometrik dokulu arka plan katmanı. |
| **Başlık Tipografisi** | `Amiri`, `Syne` | Kültürel, edebi ve modern vurgu taşıyan sayfa ve bölüm başlıkları. |
| **Gövde Tipografisi** | `Noto Serif TR` | Uzun soluklu makale ve dokümanlarda yüksek okunabilirlik sağlayan serif yazı tipi. |
| **İkon Kütüphanesi** | `FontAwesome 6` | Arayüz eylem ikonları, hesap menüsü ve sosyal medya yönlendirmeleri. |

---

## 5. Çekirdek Modüller ve Dizin Yapısı

```text
siteV5.3/
├── assets/                      # Statik medya, görseller, stiller ve ortak varlıklar
├── blog/                        # Blog ve düşünce yazıları arşivi modülü
├── components/                  # Yeniden kullanılabilir arayüz bileşenleri (navbar, footer vb.)
├── etkinlikler/                 # Dönemlik etkinlik listesi, filtreleme ve detay sayfaları
├── kurslar/                     # İnteraktif eğitim ve sertifika modülü
├── oyunlar/
│   └── vicdan-yolu/             # Vicdan Yolu topluluk oyunu dizini
├── publications/                # Dijital yayınlar (BTÜ Geçerken Culture, Mahya) ve PDF görüntüleyici
├── 404.html                     # Özel hata (sayfa bulunamadı) sayfası
├── ekibimiz.html                # Yönetim kurulu ve ekip birimleri tanıtım sayfası
├── favicon.ico                  # Site simgesi
├── filistin-oneri.html          # Filistin seçkileri ve öneri sayfası
├── index.html                   # Ana giriş sayfası ve ekosistem vitrini
├── katilim.html                 # Topluluk katılım ve yönlendirme sayfası
├── kayit-filistin.html          # Filistin öneri / kayıt akışı sayfası
└── yasal-uyari.html             # Yasal uyarı, aydınlatma ve kullanım koşulları sayfası
```

---

## 6. Yerel Geliştirme ve Dağıtım (Deployment)

### 6.1. Yerel Ortamda Çalıştırma
Sistem harici bir paket yöneticisi veya derleme aracı gerektirmez. Ekosistem standartlarıyla uyumlu olması için yerel geliştirme sunucusunun **8001** portunda çalıştırılması önerilir:

1. **Depoyu klonlayın:**
   ```bash
   git clone [https://github.com/YusufSIREK49/siteV5.3.git](https://github.com/YusufSIREK49/siteV5.3.git)
   cd siteV5.3
   ```

2. **Yerel HTTP sunucusunu başlatın (Port 8001):**
   ```bash
   python -m http.server 8001
   ```

3. **Tarayıcı üzerinden erişin:**
   ```text
   http://localhost:8001
   ```

### 6.2. Canlı Sunucu (Production) Dağıtımı
* **Kaynak Depo:** [github.com/YusufSIREK49/siteV5.3](https://github.com/YusufSIREK49/siteV5.3)
* **Dağıtım Akışı:** Yerel ortamda test edilen dosyalar FileZilla (SFTP) aracılığıyla Ubuntu VDS üzerindeki ilgili web kök dizinine aktarılır.
* **Ters Vekil (Reverse Proxy):** Gelen istekler Cloudflare üzerinden geçerek Nginx sunucusuna ulaşır ve ilgili alt alan adına (`btugecerken.com`, `farabiai.btugecerken.com`, `docs.btugecerken.com`, `lab.btugecerken.com`) yönlendirilir.

---

## 7. Yönetim Kurulu ve Ekip Birimleri

* **Topluluk Başkanı:** Muhammed ERİM — *Topluluğun vizyonunu belirleyen, genel işleyişi koordine eden ve projeler arası köprü kuran lider.*
* **Topluluk Başkan Yardımcıları:** Melike ALKAN, Tarık ÇELİK — *Stratejik planlama, birimler arası uyum ve operasyonel süreçlerin aksamadan yürütülmesini sağlayan yönetim ekibi.*
* **Sosyal Medya Ekibi:** Zeliha MUTLU, Dylan PETER, Muhammed Efe ÖZDEMİR — *Topluluğun dijital sesini duyuran, içerik akışını yöneten ve kitlesel etkileşimi canlı tutan yaratıcı güç.*
* **Proje ve Ar-Ge Ekibi:** Aydın ÇİFTÇİ, Yusuf TEMURÇİN, Eyüp EREN — *Yenilikçi fikirleri kuluçkaya yatıran, teknik altyapıyı geliştiren ve topluluğa değer katan araştırma, geliştirme ve üretim merkezi.*
* **Organizasyon Ekibi:** Miray ÇUBUK, İbrahim KAYA, Yusuf SİREK — *Etkinliklerin planlanmasından sahada kusursuz bir şekilde hayata geçirilmesine kadar tüm operasyonu sırtlayan ekip.*

Katkıda bulunmak isterseniz lütfen önce bir konu (*issue*) açarak yapmak istediğiniz geliştirmeyi belirtiniz.

---

## 8. İletişim ve Bağlantılar

* **Ana Portal:** [btugecerken.com](https://btugecerken.com)
* **Farabi AI:** [farabiai.btugecerken.com](https://farabiai.btugecerken.com)
* **Dokümantasyon:** [docs.btugecerken.com](https://docs.btugecerken.com)
* **BTÜ Geçerken Lab:** [lab.btugecerken.com](https://lab.btugecerken.com)
* **GitHub Deposu:** [github.com/YusufSIREK49/siteV5.3](https://github.com/YusufSIREK49/siteV5.3)
* **E-posta:** info@btugecerken.com
* **Yerleşke:** Bursa Teknik Üniversitesi, Mimar Sinan Yerleşkesi, Yıldırım / BURSA
