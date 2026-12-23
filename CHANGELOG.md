# Changelog — BTÜ Geçerken Dijital Ekosistemi

BTÜ Geçerken web platformu, merkezi hesap sistemi, yapay zekâ asistanları, Lab araçları ve sunucu altyapısındaki tüm önemli değişiklikler, iyileştirmeler ve yol haritası bu dosyada kayıt altına alınmaktadır.

---

## [v5.3.0] - 2026-12-19

### Merkezi Hesap Sistemi (SSO) & Güvenlik (`account.btugecerken.com`)
- **Supabase SSO Altyapısı Yayına Alındı:** Tüm alt alan adları (`btugecerken.com`, `lab.btugecerken.com`, `farabiai.btugecerken.com`) `window.BTUAuth` ve `.btugecerken.com` ortak oturum çerezi üzerinden tek oturumla birleştirildi.
- **8 Haneli OTP Doğrulama & `returnTo` Desteği:** Kayıt ekranında (`register.html`) e-posta doğrulama akışı ve giriş sonrası kalınan sayfaya geri yönlendirme eklendi.
- **Veritabanı & RLS Tabloları:** `bookmarks`, `content_likes`, `comments` ve `reading_progress` tabloları Satır Bazlı Güvenlik (RLS) kurallarıyla yapılandırıldı.
- **Kalıcı Hesap Silme:** `profile.html` üzerindeki **Hesabımı Sil** bölümü `delete_own_account()` SQL RPC fonksiyonuna bağlandı.
- **KVKK & Yasal Uyarı Güncellemesi:** `register.html` ekranına zorunlu Kullanım Koşulları ve KVKK Aydınlatma Metni onay kutusu (`#acceptTerms`) eklendi; `yasal-uyari.html` 19.12.2026 tarihinde merkezi hesap sistemi ve çerez politikasıyla güncellendi.

### Ana Portal, İçerik & Yayıncılık (`btugecerken.com`)
- **Ortak Hesap Menüsü (`navbar.js`):** Sağ üst alana Microsoft tarzı Giriş Yap / Avatar açılır menüsü (`Hesabı görüntüle`, `Kaydettiklerim`, `Oturumu kapat`) eklendi.
- **Filistin Hafıza Seçkisi & Arşiv:** Google Sheets / Apps Script tabanlı `filistin-oneri.html` ve açık temalı `kayit-filistin.html` (`kayit-filistin.js`) film, dizi ve belgesel arşivi devreye alındı.
- **Dergilik & Yeni Blog Yazıları:** **BTÜ Geçerken Culture Sayı 3** ve **Mahya Sayı 7** yayınlandı; `btu-gecerken-account.html` duyuru yazısı ve `blog.js` (`Id: 49`) kaydı hazırlandı. Ana sayfa akordiyonu ve duyuru pop-up'ı yeni hesap sistemine göre güncellendi.
- **Kapanan Servisler:** **BTÜ Geçerken TV** ile birlikte resmî **YouTube kanalı** da kalıcı olarak kapatıldı; güncel duyurular ana portal ve Instagram (`@btugecerkentoplulugu`) üzerinden sürdürülüyor.

### BTÜ Geçerken Lab (`lab.btugecerken.com`)
- **Giriş Kilidi (Auth Gate):** `index.html` vitrini herkese açık bırakıldı; araç sayfalarına girişsiz erişimde kapanmayan oturum kilidi (`labsnavbar.js` & `labs-core.js`) devreye alındı (`localhost` ortamında devre dışı).
- **Güncel Araç Vitrini:** 16 araçlık vitrine `reels-studio.html` (YK Özel) ve `bilge-v3.html` (v3 Beta) dâhil edildi.

### Farabi AI (`farabiai.btugecerken.com`)
- **Ana Site Tema Uyarlaması:** `index.html`, `style.css` ve `app.js` ana sitenin renk paletine (`#faf8f5`, `#009B77`, `#002366`, `#40E0D0`) ve tipografisine (Amiri, Syne, Noto Serif TR) uyarlandı.
- **Logo & Mobil Üst Bar Düzeltmesi:** Kırık logo bağlantıları `https://farabiai.btugecerken.com/farabiai.jpeg` olarak düzeltildi; uzun model adlarında (`BTÜ Geçerken AI V2.1`) avatarın ekran dışına taşması engellendi.
- **SSO & Dify Kimlik Eşlemesi:** Üst bar `.topbar-right` içine ortak hesap alanı eklendi; Dify isteklerinde giriş yapmış kullanıcılar için `btu_user_<user.id>` formatına geçildi.

### Dokümantasyon (`docs.btugecerken.com`) & AI Bilgi Tabanları
- **Docs v5.3 Güncellemesi:** `docs-nav.js` ve tüm bölüm sayfaları (`index.html`, `giris.html`, `icerik.html`, `hesap.html`, `medya-lab.html`, `dergilik.html`, `yapay-zeka.html`, `gelistirici.html`) güncellendi; yeni `hesap.html` bölümü eklendi.
- **Dify Sistem İstemleri:** `blog-etkinlik-dergi-asisan-ai.md` ve `btugecerkenai.md` dosyaları v5.3 ekosistemine, yeni sayılara, kapanan kanallara ve merkezi hesap sistemine göre revize edildi.

---

## [v5.2.2] - 2026-11-19

### Altyapı & Sunucu Yükseltmesi
- **Sunucu Paketi Yükseltildi:** Mevcut kaynakların yetersiz kalması üzerine VDS altyapısı **XE-1** paketinden **RY-3** (8 GB RAM) paketine yükseltildi.
- **Servis Kurtarma & Doğrulama:** Sunucu yükseltmesi sırasında gerçekleşen yeniden başlatma (reboot) sonrası duran arka plan (backend) servisleri ve konteynerler tekrar ayağa kaldırılarak uçtan uca test edildi.
- **Kaynak Optimizasyonu:** Yapılan incelemeler ve kaynak sınırlamaları (4 çekirdek ve 100 MB dosya/işlem korumaları) sonrasında sunucu yükü **CPU %8** ve **RAM %11** (900 MB / 8192 MB) seviyelerine düşürüldü.

### BTÜ Geçerken Labs (`lab.btugecerken.com`)
- **Bakım Modu Devreye Alındı:** Yapılan stres ve çalışma testlerinde Lab araçlarının yazılımsal ve algoritmik olarak sunucu kaynaklarını aşırı tükettiği tespit edildi; sistem kararlılığını korumak amacıyla Lab platformu geçici olarak bakım moduna alındı.
- **Kapanamayan Bakım Kilidi (`index.html` & `labs.css`):** Ana sayfa açılışında arka planı bulanıklaştırıp kaydırmayı kilitleyen, kapatılamayan bakım bilgilendirme ekranı ve **"Ana Siteye Git"** yönlendirme butonu eklendi.
- **Alt Sayfa Koruması (`labsnavbar.js`):** Ziyaretçilerin tarayıcı adres çubuğundan doğrudan alt araç sayfalarına (`upscaler.html`, `resizer.html`, `ico-maker.html` vb.) erişerek kilidi atlamasını önlemek amacıyla tüm sayfalara ortak bakım kilidi enjekte edildi.

### Yapay Zekâ Asistanları & Bilgi Tabanı
- **Kullanıcı Dostu Hata Yönetimi:** Ana site asistan widget'ı, sayfa içi asistan ve Farabi AI arayüzlerindeki teknik/sunucu kaynaklı hata mesajları kullanıcı dostu uyarılarla güncellendi.
- **Bilgi Tabanı Güncellemesi (`.md`):** Yapay zekâ bilgi dosyalarına 19 Kasım 2026 sunucu altyapı yükseltmesi, güncel içerik yayınları (Culture Sayı 2, Mahya Sayı 1) ve harici dil modeli yoğunluk bilgilendirmeleri eklendi.
- **Duyuru & Önbellek Senkronizasyonu:** Ana sayfa duyuru akordiyonu güncellendi ve Cloudflare önbellek temizliği ile tüm değişiklikler canlı ortama yansıtıldı.

---

## [Planlanan / Yol Haritası] — Ocak–Şubat 2027 Ara Dönemi

- **Klasör Mimarisi & Clean URL Tamamlama:** Kalan eski dosyaların mantıksal klasör yapısına (`/blog/`, `/etkinlikler/`, `/publications/`, `/assets/`) taşınmasının tamamlanması ve eski indeksli linkler için **301 Redirect** kuralları.
- **Eski CDN Temizliği:** Kalan `cdn1.site-media.eu` bağlantılarının yerel `/assets/images/` yollarıyla değiştirilmesi.
- **Farabi AI & Lab Bakımı:** Lab araçlarının ve Farabi AI arayüzünün performans/algoritma optimizasyonu.
- **Admin Devir Kitapçığı:** Sonraki yöneticiler için sunucu, Cloudflare, e-posta ve Google Workspace yönetim rehberinin hazırlanması.
- **Dify Otomasyonu:** Anlık site değişikliklerinde sistem istemi (`.md`) güncellemelerinin otomatikleştirilmesi.