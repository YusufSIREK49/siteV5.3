pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

// Nginx Proxy Endpoint (API Key Nginx katmanındadır)
const DIFY_API_URL = "/api/dify/chat-messages";

const urlParams = new URLSearchParams(window.location.search);
const DEFAULT_PDF_URL = urlParams.get('file') || 'culture/BTU_Geçerken_Culture_1.pdf';
const DOC_TITLE = urlParams.get('title') || 'BTÜ Geçerken Culture - Sayı 1';

let pdfDoc = null;
// Sayfa dizini: Orijinal 1-tabanlı PDF sayfa numaralarını tutar (sıralama & silme destekli)
let pageOrder = [];
let currentPageIdx = 0; // pageOrder dizisindeki aktif indeks (0-tabanlı)

let isRendering = false;
let renderPendingIdx = null;
let currentRenderTask = null;
let currentScale = 1.0;

// Aktif araç durumu ile açılır menü görünürlüğü birbirinden ayrıldı
let isDrawingActive = false;
let isPenPopoverOpen = false;
let currentMode = 'pen';
let currentColor = '#009B77';
let currentSize = 2;

// Çizimler ve metin önbelleği orijinal PDF sayfa numarasına (origPageNum) göre indekslenir
const drawingCache = {};
const pageStrokeHistory = {};
const pageTextCache = {};
let hasDrawnOnCurrentPage = false;
let currentConversationId = null;

// BTÜ Geçerken Hesap entegrasyonu
let activePdfUser = null;
let activePdfUserId = "dergilik_guest_user";
let progressSaveTimer = null;

async function initPdfAccount() {
  if (typeof window.BTUGetUser !== "function") return;
  activePdfUser = await window.BTUGetUser();
  if (activePdfUser && activePdfUser.id) {
    activePdfUserId = "btu_user_" + activePdfUser.id;
  }
}

async function restoreReadingProgress() {
  if (!activePdfUser || !window.BTUAuth || !window.BTUAuth.client) return 0;
  try {
    const { data } = await window.BTUAuth.client
      .from("reading_progress")
      .select("page_index")
      .eq("user_id", activePdfUser.id)
      .eq("doc_key", DEFAULT_PDF_URL)
      .maybeSingle();
    return data && Number.isInteger(data.page_index) ? data.page_index : 0;
  } catch {
    return 0;
  }
}

function scheduleSaveReadingProgress(idx) {
  if (!activePdfUser || !window.BTUAuth || !window.BTUAuth.client) return;
  clearTimeout(progressSaveTimer);
  progressSaveTimer = setTimeout(() => {
    window.BTUAuth.client
      .from("reading_progress")
      .upsert(
        {
          user_id: activePdfUser.id,
          doc_key: DEFAULT_PDF_URL,
          page_index: idx,
          updated_at: new Date().toISOString()
        },
        { onConflict: "user_id,doc_key" }
      )
      .then(() => {});
  }, 600);
}

const canvas = document.getElementById('pdfCanvas');
const ctx = canvas.getContext('2d');
const drawCanvas = document.getElementById('drawCanvas');
const drawCtx = drawCanvas.getContext('2d', { willReadFrequently: true });
const canvasContainer = document.getElementById('canvasContainer');
const penToolbar = document.getElementById('penToolbar');

const docTitleEl = document.getElementById('docTitle');
const pageJumpInputDesktop = document.getElementById('pageJumpInputDesktop');
const pageJumpInputMobile = document.getElementById('pageJumpInputMobile');
const pageCountEl = document.getElementById('pageCount');
const mobPageCountEl = document.getElementById('mobPageCount');
const zoomLevelBadge = document.getElementById('zoomLevelBadge');

const thumbnailSidebar = document.getElementById('thumbnailSidebar');
const thumbnailGrid = document.getElementById('thumbnailGrid');

const aiDrawer = document.getElementById('pdfAiDrawer');
const drawerMessages = document.getElementById('drawerMessages');
const drawerForm = document.getElementById('drawerForm');
const drawerInput = document.getElementById('drawerInput');

if (docTitleEl) docTitleEl.textContent = DOC_TITLE;

// Akıllı DPR ölçeği: Hız ve netlik dengesi (1.5x ile 2x arası sınırlandırıldı)
function getRenderDPR() {
  const dpr = window.devicePixelRatio || 1;
  return Math.min(Math.max(dpr, 1.5), 2);
}

function getCurrentOrigPageNum() {
  return pageOrder[currentPageIdx] || 1;
}

function saveCurrentPageDrawing() {
  if (!hasDrawnOnCurrentPage) return;
  const origNum = getCurrentOrigPageNum();
  if (drawCanvas.width > 0 && drawCanvas.height > 0) {
    drawingCache[origNum] = drawCanvas.toDataURL('image/png');
  }
  hasDrawnOnCurrentPage = false;
}

function restorePageDrawing(origNum) {
  hasDrawnOnCurrentPage = false;
  drawCtx.save();
  drawCtx.setTransform(1, 0, 0, 1, 0, 0);
  drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
  drawCtx.restore();

  if (drawingCache[origNum]) {
    const img = new Image();
    img.onload = () => {
      drawCtx.save();
      drawCtx.setTransform(1, 0, 0, 1, 0, 0);
      drawCtx.drawImage(img, 0, 0, drawCanvas.width, drawCanvas.height);
      drawCtx.restore();
    };
    img.src = drawingCache[origNum];
  }
}

function pushStrokeState() {
  const origNum = getCurrentOrigPageNum();
  if (!pageStrokeHistory[origNum]) pageStrokeHistory[origNum] = [];
  if (pageStrokeHistory[origNum].length >= 15) pageStrokeHistory[origNum].shift();
  pageStrokeHistory[origNum].push(drawCtx.getImageData(0, 0, drawCanvas.width, drawCanvas.height));
}

function undoLastStroke() {
  const origNum = getCurrentOrigPageNum();
  if (pageStrokeHistory[origNum] && pageStrokeHistory[origNum].length > 0) {
    const prevState = pageStrokeHistory[origNum].pop();
    drawCtx.putImageData(prevState, 0, 0);
    hasDrawnOnCurrentPage = true;
    saveCurrentPageDrawing();
  } else {
    drawCtx.save();
    drawCtx.setTransform(1, 0, 0, 1, 0, 0);
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    drawCtx.restore();
    delete drawingCache[origNum];
    hasDrawnOnCurrentPage = false;
  }
}

// Hızlı İlk Açılış (1x) + Arka Planda High-DPI Netleştirme Motoru
async function renderPageByIndex(idx) {
  if (!pdfDoc || pageOrder.length === 0) return;

  if (isRendering) {
    if (currentRenderTask) currentRenderTask.cancel();
    renderPendingIdx = idx;
    return;
  }

  saveCurrentPageDrawing();
  isRendering = true;
  currentPageIdx = Math.max(0, Math.min(idx, pageOrder.length - 1));
  const origPageNum = pageOrder[currentPageIdx];

  updatePageCounters();
  scheduleSaveReadingProgress(currentPageIdx);
  highlightActiveThumbnail();

  try {
    const page = await pdfDoc.getPage(origPageNum);
    const containerWidth = canvasContainer.clientWidth - 40;
    const baseViewport = page.getViewport({ scale: 1.0 });

    if (window.innerWidth <= 768 && currentScale === 1.0) {
      currentScale = Math.min(1.0, containerWidth / baseViewport.width);
    }

    const cssViewport = page.getViewport({ scale: currentScale });
    const targetDpr = getRenderDPR();

    // 1. ADIM: Hızlı İlk Çizim (1x ölçekte anında ekrana bas)
    canvas.width = Math.floor(cssViewport.width);
    canvas.height = Math.floor(cssViewport.height);
    canvas.style.width = `${Math.floor(cssViewport.width)}px`;
    canvas.style.height = `${Math.floor(cssViewport.height)}px`;

    // Çizim tuvalini ilk aşamada eşitle
    drawCanvas.width = canvas.width;
    drawCanvas.height = canvas.height;
    drawCanvas.style.width = canvas.style.width;
    drawCanvas.style.height = canvas.style.height;

    if (zoomLevelBadge) {
      zoomLevelBadge.textContent = `${Math.round(currentScale * 100)}%`;
    }

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    currentRenderTask = page.render({
      canvasContext: ctx,
      viewport: cssViewport
    });
    await currentRenderTask.promise;

    restorePageDrawing(origPageNum);
    extractTextInBackground(page, origPageNum);
    preloadNearbyPages(currentPageIdx);

    // 2. ADIM: Yüksek Çözünürlüklü (Hi-DPI) Netleştirme Geçişi
    if (targetDpr > 1) {
      const hiResViewport = page.getViewport({ scale: currentScale * targetDpr });
      const offscreenCanvas = document.createElement('canvas');
      offscreenCanvas.width = Math.floor(hiResViewport.width);
      offscreenCanvas.height = Math.floor(hiResViewport.height);

      currentRenderTask = page.render({
        canvasContext: offscreenCanvas.getContext('2d'),
        viewport: hiResViewport
      });
      await currentRenderTask.promise;

      canvas.width = offscreenCanvas.width;
      canvas.height = offscreenCanvas.height;
      ctx.drawImage(offscreenCanvas, 0, 0);

      drawCanvas.width = canvas.width;
      drawCanvas.height = canvas.height;
      restorePageDrawing(origPageNum);
    }

    currentRenderTask = null;
  } catch (err) {
    if (err.name !== 'RenderingCancelledException') {
      console.error("Render hatası:", err);
    }
  } finally {
    isRendering = false;
    if (renderPendingIdx !== null) {
      const nextIdx = renderPendingIdx;
      renderPendingIdx = null;
      await renderPageByIndex(nextIdx);
    }
  }
}

function updatePageCounters() {
  const displayNum = pageOrder.length > 0 ? currentPageIdx + 1 : 0;
  const totalCount = pageOrder.length;

  if (pageJumpInputDesktop) {
    pageJumpInputDesktop.value = displayNum;
    pageJumpInputDesktop.max = totalCount;
  }
  if (pageJumpInputMobile) {
    pageJumpInputMobile.value = displayNum;
    pageJumpInputMobile.max = totalCount;
  }
  if (pageCountEl) pageCountEl.textContent = totalCount;
  if (mobPageCountEl) mobPageCountEl.textContent = totalCount;
}

function extractTextInBackground(page, origNum) {
  if (pageTextCache[origNum]) return;
  page.getTextContent().then(textContent => {
    const text = textContent.items.map(item => item.str).join(' ').replace(/\s+/g, ' ').trim();
    pageTextCache[origNum] = text;
  }).catch(() => {
    pageTextCache[origNum] = "";
  });
}

function preloadNearbyPages(idx) {
  if (!pdfDoc) return;
  if (idx + 1 < pageOrder.length) pdfDoc.getPage(pageOrder[idx + 1]);
  if (idx - 1 >= 0) pdfDoc.getPage(pageOrder[idx - 1]);
}

// Sayfaya Git (Jump-to-Page) Fonksiyonu
function jumpToDisplayPage(targetDisplayPage) {
  if (!pdfDoc || pageOrder.length === 0) return;
  const parsed = parseInt(targetDisplayPage, 10);
  if (isNaN(parsed)) {
    updatePageCounters();
    return;
  }
  const clampedDisplay = Math.max(1, Math.min(parsed, pageOrder.length));
  renderPageByIndex(clampedDisplay - 1);
}

[pageJumpInputDesktop, pageJumpInputMobile].forEach(inputEl => {
  if (!inputEl) return;
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      jumpToDisplayPage(inputEl.value);
      inputEl.blur();
    }
  });
  inputEl.addEventListener('change', () => {
    jumpToDisplayPage(inputEl.value);
  });
  inputEl.addEventListener('focus', () => inputEl.select());
});

// ==========================================================================
// KALEM ARACI VE AÇILIR MENÜ STATE AYRIMI
// ==========================================================================
function setPenPopoverOpen(open) {
  isPenPopoverOpen = open;
  penToolbar.classList.toggle('open', open);
}

function setDrawingMode(active) {
  isDrawingActive = active;
  drawCanvas.classList.toggle('pen-active', active);

  document.getElementById('penToggleDesktop')?.classList.toggle('active', active);
  document.getElementById('penToggleMobile')?.classList.toggle('active', active);

  const settingsDesktop = document.getElementById('penSettingsToggleDesktop');
  const settingsMobile = document.getElementById('penSettingsToggleMobile');
  if (settingsDesktop) settingsDesktop.style.display = active ? 'inline-flex' : 'none';
  if (settingsMobile) settingsMobile.style.display = active ? 'flex' : 'none';

  setPenPopoverOpen(active);
}

document.getElementById('penToggleDesktop')?.addEventListener('click', () => {
  setDrawingMode(!isDrawingActive);
});
document.getElementById('penToggleMobile')?.addEventListener('click', () => {
  setDrawingMode(!isDrawingActive);
});

// Sadece ayar menüsünü açıp kapatır, kalem aracını sıfırlamaz
document.getElementById('penSettingsToggleDesktop')?.addEventListener('click', () => {
  setPenPopoverOpen(!isPenPopoverOpen);
});
document.getElementById('penSettingsToggleMobile')?.addEventListener('click', () => {
  setPenPopoverOpen(!isPenPopoverOpen);
});

document.getElementById('btnHidePenPopover')?.addEventListener('click', () => {
  setPenPopoverOpen(false);
});
document.getElementById('btnExitPenMode')?.addEventListener('click', () => {
  setDrawingMode(false);
});

let isDrawing = false;
let points = [];

drawCanvas.addEventListener('pointerdown', (e) => {
  if (!isDrawingActive) return;
  if (e.pointerType === 'touch' && e.isPrimary === false) return;

  // Kullanıcı tuvale dokunduğunda ayar menüsü açıksa otomatik gizle, çizimi kesme
  if (isPenPopoverOpen) {
    setPenPopoverOpen(false);
  }

  pushStrokeState();
  isDrawing = true;

  const rect = drawCanvas.getBoundingClientRect();
  const x = (e.clientX - rect.left) * (drawCanvas.width / rect.width);
  const y = (e.clientY - rect.top) * (drawCanvas.height / rect.height);

  points = [{ x, y }];
});

drawCanvas.addEventListener('pointermove', (e) => {
  if (!isDrawing || !isDrawingActive) return;

  const rect = drawCanvas.getBoundingClientRect();
  const x = (e.clientX - rect.left) * (drawCanvas.width / rect.width);
  const y = (e.clientY - rect.top) * (drawCanvas.height / rect.height);

  points.push({ x, y });
  requestAnimationFrame(drawSmoothStroke);
});

function drawSmoothStroke() {
  if (points.length < 2) return;

  const scaleRatio = drawCanvas.width / (parseFloat(drawCanvas.style.width) || drawCanvas.width);
  const scaledStrokeWidth = currentSize * scaleRatio * currentScale;

  drawCtx.save();

  if (currentMode === 'eraser') {
    drawCtx.globalCompositeOperation = 'destination-out';
    drawCtx.lineWidth = scaledStrokeWidth * 6;
  } else if (currentMode === 'highlighter') {
    drawCtx.globalCompositeOperation = 'source-over';
    drawCtx.strokeStyle = currentColor + '55';
    drawCtx.lineWidth = scaledStrokeWidth * 3;
  } else {
    drawCtx.globalCompositeOperation = 'source-over';
    drawCtx.strokeStyle = currentColor;
    drawCtx.lineWidth = scaledStrokeWidth;
  }

  drawCtx.lineCap = 'round';
  drawCtx.lineJoin = 'round';

  const p1 = points[points.length - 2];
  const p2 = points[points.length - 1];

  drawCtx.beginPath();
  drawCtx.moveTo(p1.x, p1.y);
  drawCtx.lineTo(p2.x, p2.y);
  drawCtx.stroke();
  drawCtx.restore();
}

window.addEventListener('pointerup', () => {
  if (isDrawing) {
    isDrawing = false;
    points = [];
    hasDrawnOnCurrentPage = true;
    saveCurrentPageDrawing();
  }
});

document.querySelectorAll('.pen-mode-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.pen-mode-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    currentMode = this.getAttribute('data-mode');
  });
});

document.querySelectorAll('.color-dot').forEach(dot => {
  dot.addEventListener('click', function() {
    document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
    this.classList.add('active');
    currentColor = this.getAttribute('data-color');
    if (currentMode === 'eraser') {
      document.querySelector('[data-mode="pen"]').click();
    }
  });
});

document.querySelectorAll('.size-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    currentSize = parseInt(this.getAttribute('data-size'), 10);
  });
});

document.getElementById('btnUndoStroke')?.addEventListener('click', undoLastStroke);
document.getElementById('btnClearPageDraw')?.addEventListener('click', () => {
  const origNum = getCurrentOrigPageNum();
  pushStrokeState();
  drawCtx.save();
  drawCtx.setTransform(1, 0, 0, 1, 0, 0);
  drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
  drawCtx.restore();
  delete drawingCache[origNum];
  hasDrawnOnCurrentPage = false;
});

// ==========================================================================
// SAYFA SIRALAYICI (THUMBNAIL GRID) VE MANİPÜLASYON
// ==========================================================================
let draggedThumbIdx = null;

function toggleThumbnailSidebar() {
  const isOpen = thumbnailSidebar.classList.toggle('open');
  document.getElementById('toggleThumbnailsDesktop')?.classList.toggle('active', isOpen);
  document.getElementById('toggleThumbnailsMobile')?.classList.toggle('active', isOpen);
  if (isOpen && thumbnailGrid.children.length === 0) {
    buildThumbnailGrid();
  }
}

document.getElementById('toggleThumbnailsDesktop')?.addEventListener('click', toggleThumbnailSidebar);
document.getElementById('toggleThumbnailsMobile')?.addEventListener('click', toggleThumbnailSidebar);
document.getElementById('closeThumbnailSidebar')?.addEventListener('click', () => {
  thumbnailSidebar.classList.remove('open');
  document.getElementById('toggleThumbnailsDesktop')?.classList.remove('active');
  document.getElementById('toggleThumbnailsMobile')?.classList.remove('active');
});

function highlightActiveThumbnail() {
  const cards = thumbnailGrid.querySelectorAll('.thumb-card');
  cards.forEach((card, idx) => {
    card.classList.toggle('active', idx === currentPageIdx);
  });
}

async function buildThumbnailGrid() {
  if (!pdfDoc) return;
  thumbnailGrid.innerHTML = '';

  for (let i = 0; i < pageOrder.length; i++) {
    const origNum = pageOrder[i];
    const card = document.createElement('div');
    card.className = `thumb-card ${i === currentPageIdx ? 'active' : ''}`;
    card.draggable = true;
    card.dataset.idx = i;

    card.innerHTML = `
      <div class="thumb-canvas-wrap">
        <canvas id="thumb-canvas-${i}"></canvas>
      </div>
      <div class="thumb-footer">
        <span>Sayfa ${i + 1}</span>
        <div class="thumb-actions">
          <button type="button" class="thumb-mini-btn btn-move-up" title="Öne Taşı"><i class="fa-solid fa-arrow-left"></i></button>
          <button type="button" class="thumb-mini-btn btn-move-down" title="Arkaya Taşı"><i class="fa-solid fa-arrow-right"></i></button>
          <button type="button" class="thumb-mini-btn btn-del" title="Sayfayı Sil"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>
    `;

    card.addEventListener('click', (e) => {
      if (e.target.closest('.thumb-actions')) return;
      renderPageByIndex(i);
    });

    card.querySelector('.btn-move-up')?.addEventListener('click', () => movePageInOrder(i, i - 1));
    card.querySelector('.btn-move-down')?.addEventListener('click', () => movePageInOrder(i, i + 1));
    card.querySelector('.btn-del')?.addEventListener('click', () => deletePageFromOrder(i));

    // Sürükle-Bırak (Drag & Drop) olayları
    card.addEventListener('dragstart', () => {
      draggedThumbIdx = i;
      card.classList.add('dragging');
    });

    card.addEventListener('dragend', () => {
      draggedThumbIdx = null;
      card.classList.remove('dragging');
      thumbnailGrid.querySelectorAll('.thumb-card').forEach(c => c.classList.remove('drag-over'));
    });

    card.addEventListener('dragover', (e) => {
      e.preventDefault();
      if (draggedThumbIdx !== null && draggedThumbIdx !== i) {
        card.classList.add('drag-over');
      }
    });

    card.addEventListener('dragleave', () => {
      card.classList.remove('drag-over');
    });

    card.addEventListener('drop', (e) => {
      e.preventDefault();
      card.classList.remove('drag-over');
      if (draggedThumbIdx !== null && draggedThumbIdx !== i) {
        movePageInOrder(draggedThumbIdx, i);
      }
    });

    thumbnailGrid.appendChild(card);

    // Küçük önizlemeyi arka planda yüksek netlikte render et
    renderSingleThumbnail(origNum, card.querySelector('canvas'));
  }
}

async function renderSingleThumbnail(origNum, thumbCanvas) {
  try {
    const page = await pdfDoc.getPage(origNum);
    const viewport = page.getViewport({ scale: 0.35 });
    thumbCanvas.width = viewport.width;
    thumbCanvas.height = viewport.height;
    await page.render({
      canvasContext: thumbCanvas.getContext('2d'),
      viewport
    }).promise;
  } catch (err) {
    console.warn(`Thumbnail ${origNum} çizilemedi:`, err);
  }
}

function movePageInOrder(fromIdx, toIdx) {
  if (toIdx < 0 || toIdx >= pageOrder.length || fromIdx === toIdx) return;
  saveCurrentPageDrawing();
  const activeOrigPage = pageOrder[currentPageIdx];

  const [moved] = pageOrder.splice(fromIdx, 1);
  pageOrder.splice(toIdx, 0, moved);

  currentPageIdx = pageOrder.indexOf(activeOrigPage);
  updatePageCounters();
  buildThumbnailGrid();
}

function deletePageFromOrder(targetIdx) {
  if (pageOrder.length <= 1) {
    alert("Belgede en az 1 sayfa kalmalıdır.");
    return;
  }
  saveCurrentPageDrawing();
  pageOrder.splice(targetIdx, 1);

  if (currentPageIdx >= pageOrder.length) {
    currentPageIdx = pageOrder.length - 1;
  }
  renderPageByIndex(currentPageIdx);
  buildThumbnailGrid();
}

// ==========================================================================
// DOKUNMATİK ZOOM (MERKEZ KORUMALI) & AKILLI SAYFA KAYDIRMA (SWIPE)
// ==========================================================================
let initialPinchDist = null;
let wasPinching = false;
let touchStartX = 0;
let touchStartY = 0;
let touchStartScrollLeft = 0;

function isPageHorizontallyScrollable() {
  return canvasContainer.scrollWidth > canvasContainer.clientWidth + 4;
}

function zoomAroundCenter(newScale) {
  const prevWidth = canvasContainer.scrollWidth || 1;
  const prevHeight = canvasContainer.scrollHeight || 1;
  const centerRatioX = (canvasContainer.scrollLeft + canvasContainer.clientWidth / 2) / prevWidth;
  const centerRatioY = (canvasContainer.scrollTop + canvasContainer.clientHeight / 2) / prevHeight;

  currentScale = newScale;
  renderPageByIndex(currentPageIdx).then(() => {
    const newWidth = canvasContainer.scrollWidth;
    const newHeight = canvasContainer.scrollHeight;
    canvasContainer.scrollLeft = Math.max(0, centerRatioX * newWidth - canvasContainer.clientWidth / 2);
    canvasContainer.scrollTop = Math.max(0, centerRatioY * newHeight - canvasContainer.clientHeight / 2);
  });
}

canvasContainer.addEventListener('touchstart', (e) => {
  if (e.touches.length === 2) {
    wasPinching = true;
    initialPinchDist = Math.hypot(
      e.touches[0].clientX - e.touches[1].clientX,
      e.touches[0].clientY - e.touches[1].clientY
    );
  } else if (e.touches.length === 1) {
    wasPinching = false;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    touchStartScrollLeft = canvasContainer.scrollLeft;
  }
}, { passive: true });

canvasContainer.addEventListener('touchmove', (e) => {
  if (e.touches.length === 2 && initialPinchDist) {
    wasPinching = true;
    const currentDist = Math.hypot(
      e.touches[0].clientX - e.touches[1].clientX,
      e.touches[0].clientY - e.touches[1].clientY
    );

    const diff = currentDist - initialPinchDist;
    if (Math.abs(diff) > 40) {
      if (diff > 0 && currentScale < 3.5) {
        zoomAroundCenter(Math.min(3.5, +(currentScale + 0.15).toFixed(2)));
      } else if (diff < 0 && currentScale > 0.5) {
        zoomAroundCenter(Math.max(0.5, +(currentScale - 0.15).toFixed(2)));
      }
      initialPinchDist = currentDist;
    }
  }
}, { passive: true });

canvasContainer.addEventListener('touchend', (e) => {
  initialPinchDist = null;

  // Tüm parmaklar ekrandan kalktığında pinch bayrağını sıfırla ve işlemi bitir
  if (wasPinching) {
    if (e.touches.length === 0) wasPinching = false;
    return;
  }

  // Çizim modu açıksa veya sayfa yakınlaştırılmışsa (yatay scroll aktifse) sayfa değiştirme
  if (isDrawingActive || isPageHorizontallyScrollable()) return;

  // Dokunma sırasında yatay scroll hareket ettiyse sayfa değiştirme
  if (Math.abs(canvasContainer.scrollLeft - touchStartScrollLeft) > 5) return;

  if (e.changedTouches.length === 1 && e.touches.length === 0) {
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    const deltaY = e.changedTouches[0].clientY - touchStartY;

    if (Math.abs(deltaX) > 75 && Math.abs(deltaY) < 60) {
      if (deltaX < 0) renderPageByIndex(currentPageIdx + 1);
      else renderPageByIndex(currentPageIdx - 1);
    }
  }
});

// ==========================================================================
// YENİDEN SIRALANMIŞ & ÇİZİMLİ PDF İNDİRME (PDF-LIB BYTE PAKETLEME)
// ==========================================================================
async function downloadAnnotatedPDF() {
  saveCurrentPageDrawing();

  const btnDesktop = document.getElementById('btnDownloadAnnotatedDesktop');
  const btnMobile = document.getElementById('btnDownloadAnnotatedMobile');
  const originalHtml = btnDesktop ? btnDesktop.innerHTML : '';

  if (btnDesktop) btnDesktop.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
  if (btnMobile) btnMobile.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';

  try {
    const existingPdfBytes = await fetch(DEFAULT_PDF_URL).then(res => res.arrayBuffer());
    const srcPdfDoc = await PDFLib.PDFDocument.load(existingPdfBytes);
    const outPdfDoc = await PDFLib.PDFDocument.create();

    // pageOrder dizisindeki sıraya göre sayfaları kopyala ve çizimleri göm
    const zeroBasedIndices = pageOrder.map(origNum => origNum - 1);
    const copiedPages = await outPdfDoc.copyPages(srcPdfDoc, zeroBasedIndices);

    for (let i = 0; i < copiedPages.length; i++) {
      const targetPage = copiedPages[i];
      outPdfDoc.addPage(targetPage);

      const origNum = pageOrder[i];
      const dataUrl = drawingCache[origNum];
      if (dataUrl) {
        const pngImage = await outPdfDoc.embedPng(dataUrl);
        const { width, height } = targetPage.getSize();
        targetPage.drawImage(pngImage, {
          x: 0,
          y: 0,
          width,
          height
        });
      }
    }

    const modifiedPdfBytes = await outPdfDoc.save();
    const blob = new Blob([modifiedPdfBytes], { type: 'application/pdf' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${DOC_TITLE.replace(/\s+/g, '_')}_Duzenlenmis.pdf`;
    link.click();
  } catch (err) {
    console.error("PDF oluşturma hatası:", err);
    alert("PDF oluşturulurken bir hata oluştu.");
  } finally {
    if (btnDesktop) btnDesktop.innerHTML = originalHtml;
    if (btnMobile) btnMobile.innerHTML = '<i class="fa-solid fa-file-arrow-down"></i>';
  }
}

document.getElementById('btnDownloadAnnotatedDesktop')?.addEventListener('click', downloadAnnotatedPDF);
document.getElementById('btnDownloadAnnotatedMobile')?.addEventListener('click', downloadAnnotatedPDF);

document.getElementById('prevPageDesktop')?.addEventListener('click', () => renderPageByIndex(currentPageIdx - 1));
document.getElementById('nextPageDesktop')?.addEventListener('click', () => renderPageByIndex(currentPageIdx + 1));
document.getElementById('prevPageMobile')?.addEventListener('click', () => renderPageByIndex(currentPageIdx - 1));
document.getElementById('nextPageMobile')?.addEventListener('click', () => renderPageByIndex(currentPageIdx + 1));

function applyZoom(delta) {
  const nextScale = +(currentScale + delta).toFixed(2);
  if (nextScale >= 0.5 && nextScale <= 3.5) {
    zoomAroundCenter(nextScale);
  }
}

document.getElementById('zoomInDesktop')?.addEventListener('click', () => applyZoom(0.25));
document.getElementById('zoomOutDesktop')?.addEventListener('click', () => applyZoom(-0.25));

// ==========================================================================
// DERGİLİK AI ASİSTANI
// ==========================================================================
function toggleAiDrawer() {
  aiDrawer.classList.toggle('open');
}

document.getElementById('toggleAiDrawerDesktop')?.addEventListener('click', toggleAiDrawer);
document.getElementById('toggleAiDrawerMobile')?.addEventListener('click', toggleAiDrawer);
document.getElementById('closeAiDrawer')?.addEventListener('click', () => aiDrawer.classList.remove('open'));

function appendDrawerMsg(text, sender) {
  const div = document.createElement('div');
  div.className = `d-msg ${sender === 'user' ? 'd-user' : 'd-bot'}`;
  div.innerHTML = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>');
  drawerMessages.appendChild(div);
  drawerMessages.scrollTop = drawerMessages.scrollHeight;
  return div;
}

async function askPdfAI(userQuery, forceCurrentPage = false) {
  const origNum = getCurrentOrigPageNum();
  const displayNum = currentPageIdx + 1;
  const currentPageText = pageTextCache[origNum] || "Bu sayfada okunabilir metin bulunamadı.";

  let promptPayload = userQuery;
  if (forceCurrentPage || !currentConversationId) {
    promptPayload = `[DERGİ / PDF ADI]: ${DOC_TITLE}
[AÇIK OLAN SAYFA]: ${displayNum} / ${pageOrder.length}

[SAYFA METNİ]:
"${currentPageText.slice(0, 3800)}"

[KULLANICI TALEBİ]:
${userQuery}`;
  }

  const payload = {
    inputs: {},
    query: promptPayload,
    response_mode: "blocking",
    user: activePdfUserId
  };

  if (currentConversationId) payload.conversation_id = currentConversationId;

  const res = await fetch(DIFY_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  const rawText = await res.text();

  let data;
  try {
    data = JSON.parse(rawText);
  } catch (err) {
    throw new Error(`Sunucu HTML sayfası döndü (HTTP ${res.status}). Proxy adresi bulunamadı.`);
  }

  if (!res.ok) {
    throw new Error(data.message || `Sunucu Hatası (${res.status})`);
  }

  if (data.conversation_id) currentConversationId = data.conversation_id;

  const outputText = data.answer ||
                     (data.data && data.data.outputs && (data.data.outputs.answer || data.data.outputs.text || data.data.outputs.result)) ||
                     "";

  return outputText || "Cevap üretilemedi.";
}

document.getElementById('btnSummarizePage')?.addEventListener('click', async () => {
  const displayNum = currentPageIdx + 1;
  aiDrawer.classList.add('open');
  appendDrawerMsg(`Sayfa ${displayNum}'i benim için özetler misin?`, 'user');
  const loading = appendDrawerMsg(`<i class="fa-solid fa-spinner fa-spin"></i> Sayfa ${displayNum} inceleniyor...`, 'bot');

  try {
    const reply = await askPdfAI(`Lütfen derginin ${displayNum}. sayfasını ana hatlarıyla, can alıcı fikirleri kaçırmadan özetle.`, true);
    loading.remove();
    appendDrawerMsg(reply, 'bot');
  } catch (err) {
    loading.remove();
    appendDrawerMsg(`⚠️ ${err.message}`, 'bot');
  }
});

document.getElementById('btnKeyTakeaways')?.addEventListener('click', async () => {
  aiDrawer.classList.add('open');
  appendDrawerMsg(`Bu sayfadaki önemli notları çıkarır mısın?`, 'user');
  const loading = appendDrawerMsg(`<i class="fa-solid fa-spinner fa-spin"></i> Notlar alınıyor...`, 'bot');

  try {
    const reply = await askPdfAI(`Bu sayfada geçen temel mesajları 3 madde halinde listele.`, true);
    loading.remove();
    appendDrawerMsg(reply, 'bot');
  } catch (err) {
    loading.remove();
    appendDrawerMsg(`⚠️ ${err.message}`, 'bot');
  }
});

drawerForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const val = drawerInput.value.trim();
  if (!val) return;

  appendDrawerMsg(val, 'user');
  drawerInput.value = '';
  const loading = appendDrawerMsg(`<i class="fa-solid fa-spinner fa-spin"></i> Düşünüyor...`, 'bot');

  try {
    const reply = await askPdfAI(val, false);
    loading.remove();
    appendDrawerMsg(reply, 'bot');
  } catch (err) {
    loading.remove();
    appendDrawerMsg(`⚠️ ${err.message}`, 'bot');
  }
});

// PDF Başlatma
pdfjsLib.getDocument(DEFAULT_PDF_URL).promise.then(async doc => {
  pdfDoc = doc;
  pageOrder = Array.from({ length: doc.numPages }, (_, idx) => idx + 1);
  updatePageCounters();
  await initPdfAccount();
  const savedIdx = await restoreReadingProgress();
  const startIdx = savedIdx >= 0 && savedIdx < pageOrder.length ? savedIdx : 0;
  renderPageByIndex(startIdx);
}).catch(err => {
  console.error("PDF Yüklenemedi:", err);
  if (docTitleEl) docTitleEl.textContent = "PDF Dosyası Açılamadı!";
});

let resizeTimer = null;
window.addEventListener('resize', () => {
  if (!pdfDoc) return;
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    renderPageByIndex(currentPageIdx);
  }, 150);
});