document.addEventListener("DOMContentLoaded", function () {
  const target = document.getElementById("footer-placeholder") || 
                 document.querySelector("footer.site-footer") || 
                 document.querySelector("footer");

  if (!target) return;

  const footerHTML = `
  <div class="footer-container">
    
    <!-- 1. Sütun: Marka & Misyon -->
    <div class="footer-col footer-brand">
      <div class="f-logo">
        <img src="/favicon.ico" alt="BTÜ Geçerken Logo">
        <h3>BTÜ Geçerken</h3>
      </div>
      <p class="f-desc">Bursa Teknik Üniversitesi bünyesinde ilmi, kültürel ve dijital üretimleri buluşturan öğrenci topluluğu.</p>
      <div class="f-motto">"Geçerken Güzel Bir İz Bırak"</div>
    </div>

    <!-- 2. Sütun: Hızlı Bağlantılar & Ekosistem -->
    <div class="footer-col">
      <h4 class="f-title">Ekosistem</h4>
      <ul class="f-links">
        <li><a href="/index.html">Ana Sayfa</a></li>
        <li><a href="/etkinlikler/">Etkinlikler</a></li>
        <li><a href="/blog/">BTÜ Geçerken Blog</a></li>
        <li><a href="/publications/dergilik.html">BTÜ Geçerken Dergilik</a></li>
        <li><a href="https://farabiai.btugecerken.com" target="_blank" rel="noopener noreferrer">Farabi AI (Beta)</a></li>
        <li><a href="https://lab.btugecerken.com" target="_blank" rel="noopener noreferrer" style="color: #40E0D0 !important; font-weight: 700;"><i class="fa-solid fa-flask-vial"></i> BTÜ Geçerken Lab (Beta)</a></li>
        <li><a href="https://docs.btugecerken.com" target="_blank" rel="noopener noreferrer" class="docs-highlight-link"><i class="fa-solid fa-book-bookmark"></i> BTÜ Geçerken Docs</a></li>
      </ul>
    </div>

    <!-- 3. Sütun: İletişim & Katılım -->
    <div class="footer-col">
      <h4 class="f-title">Katılım & İletişim</h4>
      <p class="f-contact-info">
        <i class="fa-solid fa-location-dot"></i> 
        <a href="https://maps.app.goo.gl/brMAHJkT1Y29fDMB6" target="_blank" rel="noopener noreferrer">Mimar Sinan Yerleşkesi, Yıldırım / BURSA</a>
      </p>
      <p class="f-contact-info"><i class="fa-solid fa-envelope"></i> <a href="mailto:info@btugecerken.com">info@btugecerken.com</a></p>
      
      <div class="f-actions">
        <a href="https://bys.btu.edu.tr/" target="_blank" rel="noopener noreferrer" class="f-btn-join">
          <i class="fa-solid fa-user-plus"></i> Topluluğa Katıl
        </a>
        <a href="/katilim.html" class="f-btn-team">
          <i class="fa-solid fa-people-group"></i> Ekibe Katıl
        </a>
        <a href="https://www.instagram.com/btugecerkentoplulugu/" target="_blank" rel="noopener noreferrer" class="f-social-btn" aria-label="Instagram">
          <i class="fa-brands fa-instagram"></i>
        </a>
      </div>
    </div>

  </div>

  <!-- Alt Telif & Yasal Şerit -->
  <div class="footer-bottom">
    <div class="footer-bottom-inner">
      <span>© 2026 BTÜ Geçerken Topluluğu. Tüm Hakları Saklıdır.</span>
      <div class="f-legal-links">
        <a href="/yasal-uyari.html">Yasal Uyarı & Gizlilik</a>
        <a href="https://docs.btugecerken.com" target="_blank" rel="noopener noreferrer">Dokümantasyon</a>
        <a href="https://btugecerken.com">btugecerken.com</a>
      </div>
    </div>
  </div>
  `;

  target.className = "site-footer";
  target.innerHTML = footerHTML;
});