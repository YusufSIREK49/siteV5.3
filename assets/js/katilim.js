document.addEventListener("DOMContentLoaded", () => {
  const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx27MZMtpvu2wky5jRZ1dZ0csPWRYHM386n_-TykHPVs6ELa1MPyjNK5DrJRlVVxDd0lw/exec";

  const form = document.getElementById("btuJoinForm");
  const submitBtn = document.getElementById("submitBtn");
  const btnText = submitBtn.querySelector(".btn-text");
  const statusBox = document.getElementById("formStatusMessage");

  function showStatus(message, type) {
    statusBox.textContent = message;
    statusBox.className = `form-status ${type}`;
    statusBox.hidden = false;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    statusBox.hidden = true;

    const isim = document.getElementById("isimSoyisim").value.trim();
    const sinif = document.getElementById("sinifSecimi").value;
    const iletisim = document.getElementById("iletisimBilgisi").value.trim();
    const secilenEkipCheckboxlari = document.querySelectorAll('input[name="ekip"]:checked');

    if (!isim) {
      showStatus("Lütfen isim ve soyisminizi girin.", "error");
      return;
    }

    if (!sinif) {
      showStatus("Lütfen sınıfınızı seçin.", "error");
      return;
    }

    if (!iletisim) {
      showStatus("Size ulaşabilmemiz için lütfen telefon veya e-posta bilginizi girin.", "error");
      return;
    }

    if (secilenEkipCheckboxlari.length === 0) {
      showStatus("Lütfen yer almak istediğiniz en az bir ekip seçin.", "error");
      return;
    }

    const ekiplerListesi = Array.from(secilenEkipCheckboxlari)
      .map((cb) => cb.value)
      .join(", ");

    const payload = {
      isim: isim,
      sinif: sinif,
      ekipler: ekiplerListesi,
      iletisim: iletisim
    };

    submitBtn.disabled = true;
    btnText.textContent = "Başvurunuz Gönderiliyor...";

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(payload)
      });

      showStatus(
        "Başvurunuz başarıyla alındı! Ekip koordinatörlerimiz en kısa sürede sizinle iletişime geçecektir.",
        "success"
      );
      form.reset();
    } catch (error) {
      console.error("Form gönderim hatası:", error);
      showStatus(
        "Gönderim sırasında bir bağlantı sorunu oluştu. Lütfen internetinizi kontrol edip tekrar deneyin.",
        "error"
      );
    } finally {
      submitBtn.disabled = false;
      btnText.textContent = "Başvuruyu Gönder";
    }
  });
});