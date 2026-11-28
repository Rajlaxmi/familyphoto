/* ==========================================================================
   RAILA FAMILY ARCHIVE & MEMORABILIA — Interactive Gallery & Keepsake Engine
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEYS = {
    backNotes: 'raila_family_archive_back_notes_v1',
    memories: 'raila_family_archive_memories_v1',
    dedication: 'raila_family_archive_dedication_v1',
  };

  // Narrow no-break space (\u202f) matches the exact macOS Screenshot filenames in workspace
  const NNBSP = '\u202f';
  const rawFile = (timeStr) => `./Screenshot 2026-11-28 at ${timeStr}${NNBSP}PM.png`;

  const CHAPTER_LABELS = {
    journeys: 'Journeys & Konark',
    home: 'Home & Candlelight',
    studio: 'Studio Portraits',
    school: 'School & Stage',
  };

  // Complete catalog of all 19 untouched original photographs
  const PHOTOGRAPHS = [
    {
      id: 1,
      file: rawFile('2.56.35'),
      displaySrc: rawFile('2.56.35'),
      upscaledSrc: './assets/upscaled-01.jpg',
      width: 2128,
      height: 1512,
      chapter: 'journeys',
      title: 'Shared Thalis Under the Trees',
      era: 'Family Excursion · Outdoor Lunch',
      people: 'Maa, Children & Family',
      note: 'Maa standing lovingly beside the table in her olive-gold saree, making sure every stainless-steel thali is full while everyone smiles under the shade of the trees.',
    },
    {
      id: 2,
      file: rawFile('2.56.46'),
      displaySrc: rawFile('2.56.46'),
      upscaledSrc: './assets/upscaled-02.jpg',
      width: 1734,
      height: 1274,
      chapter: 'journeys',
      title: 'Together Before the Open Sea',
      era: 'Coastal Family Trip · Bay of Bengal',
      people: 'Maa & Four Children',
      note: 'Salt wind off the ocean waves and five warm smiles standing shoulder-to-shoulder against the wide sea horizon.',
    },
    {
      id: 3,
      file: rawFile('2.56.55'),
      displaySrc: rawFile('2.56.55'),
      width: 2098,
      height: 1336,
      chapter: 'school',
      title: 'Primary Veranda Class Portrait',
      era: 'Early School Years · Pink & Grey Uniforms',
      people: 'Classmates & Two Class Teachers',
      note: 'Seated cross-legged on woven veranda mats with arms neatly folded, framed by scalloped garden brick edging.',
    },
    {
      id: 4,
      file: rawFile('2.57.01'),
      displaySrc: rawFile('2.57.01'),
      width: 1070,
      height: 1616,
      chapter: 'studio',
      title: 'Blue Pinafore & Painted Waterfall',
      era: 'Neighborhood Photo Studio',
      people: 'Solo Childhood Portrait',
      note: 'Striped school tie, crisp white socks, and a shy grin leaning on the photo studio’s white wrought-iron plant stand before a painted lakeside villa.',
    },
    {
      id: 5,
      file: rawFile('2.57.05'),
      displaySrc: rawFile('2.57.05'),
      width: 1416,
      height: 1552,
      chapter: 'home',
      title: 'Little Eyes in Coral Pink',
      era: 'Early Childhood · At Home',
      people: 'Toddler Portrait',
      note: 'Wide, curious eyes in a bright coral-pink frock at home — one of the earliest little portraits in the family keepsake tin.',
    },
    {
      id: 6,
      file: rawFile('2.57.18'),
      displaySrc: rawFile('2.57.18'),
      width: 1966,
      height: 1516,
      chapter: 'school',
      title: 'Silver Jubilee Stage Play',
      era: 'School Auditorium · Silver Jubilee Celebration',
      people: 'Young Stage Performers',
      note: 'Draped in flowing shawls, robes, and turbans beneath hand-cut silver paper bells and chalkboard lettering for the Silver Jubilee play.',
    },
    {
      id: 7,
      file: rawFile('2.57.25'),
      displaySrc: rawFile('2.57.25'),
      width: 1932,
      height: 1376,
      chapter: 'school',
      title: 'Middle School Courtyard Rows',
      era: 'School Courtyard Portrait',
      people: 'Students, Sister & Class Teacher',
      note: 'Four neat rows in checked shirts and grey tunics gathered in the sunlit courtyard around two beloved teachers.',
    },
    {
      id: 8,
      file: rawFile('2.57.31'),
      displaySrc: rawFile('2.57.31'),
      width: 1878,
      height: 1152,
      chapter: 'home',
      title: 'A Table of Forty Glowing Candles',
      era: 'Festival / Celebration Evening at Home',
      people: 'Five Sisters & Cousins',
      note: 'Dozens of slender wax candles reflecting like stars across the dark tabletop while five smiling faces gather behind the warm glow.',
    },
    {
      id: 9,
      file: rawFile('2.57.36'),
      displaySrc: rawFile('2.57.36'),
      width: 922,
      height: 1418,
      chapter: 'studio',
      title: 'Four Together & the Woven Studio Chair',
      era: 'Formal Sibling & Cousin Studio Portrait',
      people: 'Four Siblings / Cousins',
      note: 'Matching white Alice bands and school ties standing tall behind the youngest seated royally in a blue-and-white woven wire chair.',
    },
    {
      id: 10,
      file: rawFile('2.57.44'),
      displaySrc: rawFile('2.57.44'),
      width: 2098,
      height: 1324,
      chapter: 'school',
      title: 'Maroon Blazers at St. Joseph’s Convent',
      era: 'ESTD 1982 · St. Joseph’s Convent School',
      people: 'Senior Class & Sisters',
      note: 'Crisp maroon convent blazers with school crests standing proud before the red-and-white colonnade of St. Joseph’s Convent School.',
    },
    {
      id: 11,
      file: rawFile('2.57.49'),
      displaySrc: rawFile('2.57.49'),
      width: 2004,
      height: 1514,
      chapter: 'home',
      title: 'Birthday Cake & Gathered Sarees',
      era: 'Home Birthday Celebration',
      people: 'Maa, Aunties, Sisters & Cousins',
      note: 'Everyone leaning in close around four tall birthday candles on the cake, wrapped in the warmth of crimson and silk sarees.',
    },
    {
      id: 12,
      file: rawFile('2.57.55'),
      displaySrc: './assets/print-12-upright.png', // Lossless 90° clockwise upright view; Original PNG preserved for download
      width: 1574,
      height: 1060,
      chapter: 'journeys',
      title: 'On the Marble Steps of Victoria Memorial',
      era: 'Kolkata Family Outing',
      people: 'Maa & Four Daughters / Cousins',
      note: 'Standing together on the grand white marble steps in bright orange-and-green saree, red kurta, and white flared skirt beside blooming garden pots.',
    },
    {
      id: 13,
      file: rawFile('2.58.00'),
      displaySrc: rawFile('2.58.00'),
      width: 2074,
      height: 1544,
      chapter: 'journeys',
      title: 'Afternoon by the Zebra Enclosure',
      era: 'Zoological Garden Outing',
      people: 'Two Sisters',
      note: 'Yellow embroidered top and blue-and-white stripes smiling together while a striped zebra wanders calmly right behind them.',
    },
    {
      id: 14,
      file: rawFile('2.58.06'),
      displaySrc: rawFile('2.58.06'),
      width: 2136,
      height: 1546,
      chapter: 'school',
      duplicateGroup: 'primary-class-take',
      title: 'Primary Class Portrait (Original Print I)',
      era: 'Primary School Veranda · First Copy',
      people: 'Classmates & Teachers in Teal & Rose',
      note: 'First preserved print of the primary school class seated with teachers in turquoise salwar kameez and rose saree.',
    },
    {
      id: 15,
      file: rawFile('2.58.11'),
      displaySrc: rawFile('2.58.11'),
      width: 1964,
      height: 1276,
      chapter: 'school',
      duplicateGroup: 'primary-class-take',
      isDuplicateExtra: true,
      title: 'Primary Class Portrait (Original Print II)',
      era: 'Primary School Veranda · Second Copy',
      people: 'Classmates & Teachers in Teal & Rose',
      note: 'Second physical print kept safely in the family album — slightly tighter border trim with warmer afternoon tones.',
    },
    {
      id: 16,
      file: rawFile('2.58.16'),
      displaySrc: rawFile('2.58.16'),
      width: 1916,
      height: 1256,
      chapter: 'school',
      duplicateGroup: 'primary-class-take',
      isDuplicateExtra: true,
      title: 'Primary Class Portrait (Original Print III)',
      era: 'Primary School Veranda · Third Copy',
      people: 'Classmates & Teachers in Teal & Rose',
      note: 'Third keepsake copy saved for siblings so everyone would have their own print of the class veranda photograph.',
    },
    {
      id: 17,
      file: rawFile('2.58.20'),
      displaySrc: rawFile('2.58.20'),
      width: 1154,
      height: 1592,
      chapter: 'studio',
      title: 'Royal Blue Studio Stamp Portrait',
      era: 'Childhood ID / Passport Studio Print',
      people: 'Childhood Close-Up',
      note: 'Neat side-parted hair, tiny bindi, and red-strapped pinafore against a classic cobalt-blue studio curtain — the wallet-sized print parents carry everywhere.',
    },
    {
      id: 18,
      file: rawFile('2.58.29'),
      displaySrc: rawFile('2.58.29'),
      width: 1210,
      height: 1494,
      chapter: 'journeys',
      title: 'Family Before the Great Wheel at Konark',
      era: 'Konark Sun Temple · Odisha',
      people: 'Baba, Maa & Three Daughters',
      note: 'All five together — Maa in soft pink saree, Baba with a pen in his shirt pocket, and the girls framed by the timeless carved stone Sun Chakra of Konark.',
    },
    {
      id: 19,
      file: rawFile('2.58.34'),
      displaySrc: rawFile('2.58.34'),
      width: 1182,
      height: 1524,
      chapter: 'journeys',
      title: 'Holding the Konark Spire in the Sun',
      era: 'Konark Sun Temple · Odisha',
      people: 'Solo Snapshot at Konark',
      note: 'In the same yellow-and-navy dress from the family wheel portrait, reaching out a hand to balance the ancient stone temple crown against a clear blue sky.',
    },
  ];

  const DEFAULT_MEMORIES = [
    {
      id: 'seed-1',
      author: 'Family Album Note',
      photoId: 18,
      text: 'Standing together in front of the carved stone wheel at Konark — Baba with his pen tucked neatly into his pocket and Maa in her rose-pink saree.',
    },
    {
      id: 'seed-2',
      author: 'Kitchen Table Memory',
      photoId: 1,
      text: 'No family outing was ever complete until Maa made sure everyone had eaten their fill first.',
    },
    {
      id: 'seed-3',
      author: 'Evening Glow',
      photoId: 8,
      text: 'Lighting every single candle we could find in the house and watching forty tiny flames reflect across the table.',
    },
    {
      id: 'seed-4',
      author: 'School Days',
      photoId: 9,
      text: 'Pressed uniforms, matching white headbands, and the studio photographer telling everyone not to blink!',
    },
  ];

  // State
  let activeChapter = 'all';
  let groupDuplicates = false;
  let galleryMode = 'mosaic'; // 'mosaic' | 'keepsake'
  let backNotesMap = loadJSON(STORAGE_KEYS.backNotes, {});
  let memoriesList = loadJSON(STORAGE_KEYS.memories, DEFAULT_MEMORIES);
  let dedicationData = loadJSON(STORAGE_KEYS.dedication, null);

  // Lightbox state
  let currentLightboxId = 1;
  let isFlippedBack = false;
  let isZoomed = false;
  let extraRotation = 0;
  let showingUpscaled = false;
  let slideshowTimer = null;

  // DOM Elements
  const galleryEl = document.getElementById('justifiedGallery');
  const badgeCountAll = document.getElementById('badgeCountAll');
  const chkGroupDuplicates = document.getElementById('chkGroupDuplicates');
  const fullscreenMenu = document.getElementById('fullscreenMenu');
  const btnOpenMenu = document.getElementById('btnOpenMenu');
  const btnCloseMenu = document.getElementById('btnCloseMenu');

  // Lightbox Elements
  const lightboxModal = document.getElementById('lightboxModal');
  const lbIndex = document.getElementById('lbIndex');
  const lbChapterTag = document.getElementById('lbChapterTag');
  const lbPlayingBadge = document.getElementById('lbPlayingBadge');
  const lbCompareUpscaled = document.getElementById('lbCompareUpscaled');
  const lbZoomBtn = document.getElementById('lbZoomBtn');
  const lbRotateBtn = document.getElementById('lbRotateBtn');
  const lbFlipBtn = document.getElementById('lbFlipBtn');
  const lbDownloadOrig = document.getElementById('lbDownloadOrig');
  const lbCloseBtn = document.getElementById('lbCloseBtn');
  const lbFrontView = document.getElementById('lbFrontView');
  const lbBackView = document.getElementById('lbBackView');
  const lbImgHolder = document.getElementById('lbImgHolder');
  const lbMainImg = document.getElementById('lbMainImg');
  const lbSourcePill = document.getElementById('lbSourcePill');
  const lbCaptionTitle = document.getElementById('lbCaptionTitle');
  const lbCaptionNote = document.getElementById('lbCaptionNote');
  const lbCaptionEra = document.getElementById('lbCaptionEra');

  // Back-of-print inputs
  const lbBackNumber = document.getElementById('lbBackNumber');
  const lbBackDimensions = document.getElementById('lbBackDimensions');
  const backInputTitle = document.getElementById('backInputTitle');
  const backInputEra = document.getElementById('backInputEra');
  const backInputPeople = document.getElementById('backInputPeople');
  const backInputNote = document.getElementById('backInputNote');
  const backSavedStatus = document.getElementById('backSavedStatus');

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota errors in private mode
    }
  }

  function encodePath(p) {
    return encodeURI(p);
  }

  function getPhotoEffective(photo) {
    const custom = backNotesMap[photo.id] || {};
    return {
      ...photo,
      title: custom.title || photo.title,
      era: custom.era || photo.era,
      people: custom.people || photo.people,
      note: custom.note || photo.note,
    };
  }

  // Order mosaic so hero-triptych prints (#1, #2, #8) sit near the end rather than repeating directly beneath the hero
  const MOSAIC_ORDER = [18, 12, 11, 19, 9, 13, 4, 5, 6, 10, 7, 17, 3, 14, 15, 16, 1, 2, 8];

  function getFilteredPhotos() {
    const ordered = MOSAIC_ORDER.map((id) => PHOTOGRAPHS.find((p) => p.id === id)).filter(Boolean);
    return ordered.filter((p) => {
      if (groupDuplicates && p.isDuplicateExtra) return false;
      if (activeChapter !== 'all' && p.chapter !== activeChapter) return false;
      return true;
    }).map(getPhotoEffective);
  }

  /* ------------------------------------------------------------------------
     Pixieset True Justified Row Mosaic Renderer
     ------------------------------------------------------------------------ */
  function renderGallery() {
    const items = getFilteredPhotos();
    const totalVisibleAll = groupDuplicates ? 17 : 19;
    if (badgeCountAll) {
      badgeCountAll.textContent = `(${totalVisibleAll})`;
    }

    galleryEl.innerHTML = '';

    if (galleryMode === 'keepsake') {
      galleryEl.classList.add('polaroid-mode');
      items.forEach((photo) => {
        const card = document.createElement('figure');
        card.className = 'polaroid-card';
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Open Print ${String(photo.id).padStart(2, '0')}: ${photo.title}`);

        card.innerHTML = `
          <div class="polaroid-img-stage">
            <img src="${encodePath(photo.displaySrc)}" alt="${escapeHtml(photo.title)}" loading="lazy" />
          </div>
          <figcaption class="polaroid-meta">
            <div class="polaroid-meta-top">
              <span>PRINT #${String(photo.id).padStart(2, '0')}</span>
              <span>${escapeHtml(CHAPTER_LABELS[photo.chapter])}</span>
            </div>
            <p class="polaroid-hand-title">${escapeHtml(photo.title)}</p>
            <p class="polaroid-hand-sub">${escapeHtml(photo.era)}</p>
          </figcaption>
        `;

        card.addEventListener('click', () => openLightbox(photo.id, false));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openLightbox(photo.id, false);
          }
        });
        galleryEl.appendChild(card);
      });
      return;
    }

    galleryEl.classList.remove('polaroid-mode');
    const containerWidth = galleryEl.clientWidth || Math.min(window.innerWidth - 48, 1320);
    const gap = 10;

    // Responsive target row height matching Pixieset's airy justified mosaic
    const targetRowHeight = containerWidth < 600 ? 190 : containerWidth < 960 ? 235 : 285;

    let currentRow = [];
    let aspectSum = 0;

    const flushRow = (isLastRow) => {
      if (!currentRow.length) return;
      const rowEl = document.createElement('div');
      rowEl.className = 'justified-row';

      const totalGaps = gap * (currentRow.length - 1);
      const exactRowHeight = (containerWidth - totalGaps) / aspectSum;
      // Avoid giant last-row stretching when only 1-2 items remain
      const rowHeight = isLastRow && exactRowHeight > targetRowHeight * 1.38
        ? targetRowHeight
        : exactRowHeight;

      currentRow.forEach((photo, idx) => {
        const aspect = photo.width / photo.height;
        let tileW = Math.floor(rowHeight * aspect);
        if (!isLastRow && idx === currentRow.length - 1) {
          // Snap final item cleanly to right edge
          const usedWidth = currentRow
            .slice(0, -1)
            .reduce((acc, item) => acc + Math.floor(rowHeight * (item.width / item.height)), 0);
          tileW = Math.max(80, containerWidth - totalGaps - usedWidth);
        }

        const tile = document.createElement('figure');
        tile.className = 'gallery-tile';
        tile.style.width = `${tileW}px`;
        tile.style.height = `${Math.round(rowHeight)}px`;
        tile.tabIndex = 0;
        tile.setAttribute('role', 'button');
        tile.setAttribute('aria-label', `Open Photograph ${photo.id}: ${photo.title}`);

        const dupBadge = groupDuplicates && photo.duplicateGroup
          ? ' · 3 COPIES'
          : '';

        tile.innerHTML = `
          <img src="${encodePath(photo.displaySrc)}" alt="${escapeHtml(photo.title)}" loading="lazy" />
          <figcaption class="tile-overlay">
            <div class="tile-top-row">
              <span class="tile-num">#${String(photo.id).padStart(2, '0')}${dupBadge}</span>
              <button type="button" class="tile-flip-quick" data-flip-id="${photo.id}" title="Read or write pencil note on back">
                ↻ Back Note
              </button>
            </div>
            <div class="tile-bottom-caption">
              <span class="tile-title">${escapeHtml(photo.title)}</span>
              <span class="tile-note-preview">${escapeHtml(photo.note)}</span>
            </div>
          </figcaption>
        `;

        tile.addEventListener('click', (e) => {
          const flipTrigger = e.target.closest('[data-flip-id]');
          if (flipTrigger) {
            e.stopPropagation();
            openLightbox(photo.id, true);
            return;
          }
          openLightbox(photo.id, false);
        });

        tile.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openLightbox(photo.id, false);
          }
        });

        rowEl.appendChild(tile);
      });

      galleryEl.appendChild(rowEl);
      currentRow = [];
      aspectSum = 0;
    };

    items.forEach((photo) => {
      const aspect = photo.width / photo.height;
      currentRow.push(photo);
      aspectSum += aspect;

      const projectedWidth = aspectSum * targetRowHeight + gap * (currentRow.length - 1);
      if (projectedWidth >= containerWidth || (containerWidth < 580 && currentRow.length >= 2)) {
        flushRow(false);
      }
    });

    flushRow(true);
  }

  /* ------------------------------------------------------------------------
     Lightbox & Flip-to-Back Archival Inspector
     ------------------------------------------------------------------------ */
  function openLightbox(photoId, startOnBack = false) {
    currentLightboxId = Number(photoId);
    isFlippedBack = Boolean(startOnBack);
    isZoomed = false;
    extraRotation = 0;
    showingUpscaled = false;

    lightboxModal.hidden = false;
    document.body.style.overflow = 'hidden';
    syncLightboxUI();
  }

  function closeLightbox() {
    stopSlideshow();
    lightboxModal.hidden = true;
    document.body.style.overflow = '';
  }

  function syncLightboxUI() {
    const rawPhoto = PHOTOGRAPHS.find((p) => p.id === currentLightboxId) || PHOTOGRAPHS[0];
    const photo = getPhotoEffective(rawPhoto);

    lbIndex.textContent = `${String(photo.id).padStart(2, '0')} / 19`;
    lbChapterTag.textContent = CHAPTER_LABELS[photo.chapter].toUpperCase();
    lbCaptionTitle.textContent = photo.title;
    lbCaptionNote.textContent = photo.note;
    lbCaptionEra.textContent = `${photo.era} · ${photo.people}`;

    // Download always gives the untouched original PNG file
    lbDownloadOrig.href = encodePath(photo.file);
    lbDownloadOrig.setAttribute('download', `Family-Print-${String(photo.id).padStart(2, '0')}.png`);

    // 4x Super-Resolution comparison available on #01 and #02
    if (photo.upscaledSrc) {
      lbCompareUpscaled.hidden = false;
      lbCompareUpscaled.classList.toggle('active', showingUpscaled);
      lbCompareUpscaled.textContent = showingUpscaled ? '✦ VIEW ORIGINAL PNG' : '✦ COMPARE 4× RESTORED';
    } else {
      lbCompareUpscaled.hidden = true;
      showingUpscaled = false;
    }

    const activeSrc = showingUpscaled && photo.upscaledSrc ? photo.upscaledSrc : photo.displaySrc;
    lbMainImg.src = encodePath(activeSrc);
    lbMainImg.alt = photo.title;

    if (showingUpscaled) {
      lbSourcePill.textContent = '4× RESTORED PREVIEW';
    } else if (photo.id === 12) {
      lbSourcePill.textContent = 'ORIGINAL PRINT · ORIENTED UPRIGHT';
    } else {
      lbSourcePill.textContent = 'ORIGINAL PRINT';
    }

    lbImgHolder.classList.toggle('zoomed', isZoomed);
    lbMainImg.style.transform = extraRotation ? `rotate(${extraRotation}deg)` : '';

    // Front vs Back view
    lbFrontView.hidden = isFlippedBack;
    lbBackView.hidden = !isFlippedBack;
    lbFlipBtn.classList.toggle('active', isFlippedBack);
    lbFlipBtn.textContent = isFlippedBack ? '↻ FRONT OF PRINT' : '↻ BACK OF PRINT';

    // Populate editable reverse archival fields
    lbBackNumber.textContent = `ARCHIVE PRINT NO. ${String(photo.id).padStart(2, '0')}`;
    lbBackDimensions.textContent = `${photo.width} × ${photo.height} PX`;
    backInputTitle.value = photo.title;
    backInputEra.value = photo.era;
    backInputPeople.value = photo.people;
    backInputNote.value = photo.note;
    backSavedStatus.textContent = 'Pencil notes save directly in your browser keepsake box';
  }

  function stepLightbox(delta) {
    const list = getFilteredPhotos();
    const pool = list.length ? list : PHOTOGRAPHS;
    const idx = pool.findIndex((p) => p.id === currentLightboxId);
    const nextIdx = idx === -1 ? 0 : (idx + delta + pool.length) % pool.length;
    currentLightboxId = pool[nextIdx].id;
    isZoomed = false;
    extraRotation = 0;
    showingUpscaled = false;
    syncLightboxUI();
  }

  function startSlideshow() {
    if (lightboxModal.hidden) {
      const list = getFilteredPhotos();
      openLightbox(list.length ? list[0].id : 1, false);
    }
    isFlippedBack = false;
    syncLightboxUI();
    stopSlideshow();
    lbPlayingBadge.hidden = false;
    slideshowTimer = window.setInterval(() => {
      stepLightbox(1);
    }, 3800);
  }

  function stopSlideshow() {
    if (slideshowTimer) {
      window.clearInterval(slideshowTimer);
      slideshowTimer = null;
    }
    if (lbPlayingBadge) lbPlayingBadge.hidden = true;
  }

  /* ------------------------------------------------------------------------
     Family Memory Book & Dedication Customization
     ------------------------------------------------------------------------ */
  function populatePhotoDropdown() {
    const select = document.getElementById('memPhotoSelect');
    if (!select) return;
    select.innerHTML = `<option value="0">General Family Memory (All Prints)</option>`;
    PHOTOGRAPHS.forEach((raw) => {
      const p = getPhotoEffective(raw);
      const opt = document.createElement('option');
      opt.value = String(p.id);
      opt.textContent = `#${String(p.id).padStart(2, '0')} — ${p.title}`;
      select.appendChild(opt);
    });
  }

  function renderMemoriesWall() {
    const wall = document.getElementById('memoriesWall');
    if (!wall) return;
    wall.innerHTML = '';

    memoriesList.forEach((entry) => {
      const card = document.createElement('article');
      card.className = 'memory-note-card';

      const linkedPhoto = Number(entry.photoId) > 0
        ? getPhotoEffective(PHOTOGRAPHS.find((p) => p.id === Number(entry.photoId)) || PHOTOGRAPHS[0])
        : null;

      card.innerHTML = `
        <p class="memory-note-quote">“${escapeHtml(entry.text)}”</p>
        <div class="memory-note-footer">
          <span class="memory-author">— ${escapeHtml(entry.author)}</span>
          ${
            linkedPhoto
              ? `<button type="button" class="memory-photo-jump" data-jump-photo="${linkedPhoto.id}">
                   Print #${String(linkedPhoto.id).padStart(2, '0')} · ${escapeHtml(linkedPhoto.title)}
                 </button>`
              : `<span>Family Keepsake</span>`
          }
        </div>
      `;

      const jumpBtn = card.querySelector('[data-jump-photo]');
      if (jumpBtn) {
        jumpBtn.addEventListener('click', () => openLightbox(linkedPhoto.id, false));
      }
      wall.appendChild(card);
    });
  }

  function applyDedication() {
    if (!dedicationData) return;
    if (dedicationData.wordmark) {
      document.getElementById('brandNameDisplay').textContent = dedicationData.wordmark;
    }
    if (dedicationData.heading) {
      document.getElementById('albumHeading').textContent = dedicationData.heading;
    }
    if (dedicationData.dedication) {
      document.getElementById('albumDedication').textContent = dedicationData.dedication;
    }
  }

  function setChapterFilter(chapter, shouldScroll = false) {
    activeChapter = chapter;
    document.querySelectorAll('.filter-tab').forEach((btn) => {
      const match = btn.dataset.chapter === chapter;
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-selected', String(match));
    });
    renderGallery();
    if (shouldScroll) {
      document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ------------------------------------------------------------------------
     Event Wiring
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Full-screen Pixieset Overlay Menu
    btnOpenMenu?.addEventListener('click', () => {
      fullscreenMenu.hidden = false;
      btnOpenMenu.setAttribute('aria-expanded', 'true');
    });

    const closeMenu = () => {
      fullscreenMenu.hidden = true;
      btnOpenMenu?.setAttribute('aria-expanded', 'false');
    };

    btnCloseMenu?.addEventListener('click', closeMenu);
    document.querySelectorAll('[data-menu-link]').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    // Static photo triggers (Hero Triptych, Asymmetrical Centerpiece, Stacked Diptych)
    document.querySelectorAll('[data-open-id]').forEach((el) => {
      el.addEventListener('click', () => openLightbox(Number(el.dataset.openId), false));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(Number(el.dataset.openId), false);
        }
      });
    });

    // Memorabilia Keepsake Cards -> filter gallery chapter
    document.querySelectorAll('[data-filter-chapter]').forEach((card) => {
      card.addEventListener('click', () => setChapterFilter(card.dataset.filterChapter, true));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setChapterFilter(card.dataset.filterChapter, true);
        }
      });
    });

    // Gallery filter tabs
    document.querySelectorAll('.filter-tab').forEach((tab) => {
      tab.addEventListener('click', () => setChapterFilter(tab.dataset.chapter, false));
    });

    // Group 3 duplicate class prints toggle
    chkGroupDuplicates?.addEventListener('change', () => {
      groupDuplicates = chkGroupDuplicates.checked;
      renderGallery();
    });

    // Mosaic vs Polaroid Keepsake mode switch
    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        galleryMode = btn.dataset.mode;
        document.querySelectorAll('.mode-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderGallery();
      });
    });

    // Slideshow header button
    document.getElementById('btnHeaderSlideshow')?.addEventListener('click', startSlideshow);

    // Lightbox controls
    lbCloseBtn?.addEventListener('click', closeLightbox);
    document.getElementById('lbBackdrop')?.addEventListener('click', closeLightbox);
    document.getElementById('lbPrev')?.addEventListener('click', () => {
      stopSlideshow();
      stepLightbox(-1);
    });
    document.getElementById('lbNext')?.addEventListener('click', () => {
      stopSlideshow();
      stepLightbox(1);
    });

    lbZoomBtn?.addEventListener('click', () => {
      isFlippedBack = false;
      isZoomed = !isZoomed;
      syncLightboxUI();
    });

    lbMainImg?.addEventListener('click', () => {
      isZoomed = !isZoomed;
      syncLightboxUI();
    });

    lbRotateBtn?.addEventListener('click', () => {
      isFlippedBack = false;
      extraRotation = (extraRotation + 90) % 360;
      syncLightboxUI();
    });

    lbFlipBtn?.addEventListener('click', () => {
      stopSlideshow();
      isFlippedBack = !isFlippedBack;
      syncLightboxUI();
    });

    document.getElementById('btnFlipToPhoto')?.addEventListener('click', () => {
      isFlippedBack = false;
      syncLightboxUI();
    });

    lbCompareUpscaled?.addEventListener('click', () => {
      isFlippedBack = false;
      showingUpscaled = !showingUpscaled;
      syncLightboxUI();
    });

    // Save pencil note on reverse of print
    document.getElementById('btnSaveBackNote')?.addEventListener('click', () => {
      backNotesMap[currentLightboxId] = {
        title: backInputTitle.value.trim(),
        era: backInputEra.value.trim(),
        people: backInputPeople.value.trim(),
        note: backInputNote.value.trim(),
      };
      saveJSON(STORAGE_KEYS.backNotes, backNotesMap);
      backSavedStatus.textContent = '✓ Saved to back of print!';
      populatePhotoDropdown();
      renderGallery();
      renderMemoriesWall();
      syncLightboxUI();
      backSavedStatus.textContent = '✓ Saved to back of print!';
    });

    // Global Keyboard Navigation
    window.addEventListener('keydown', (e) => {
      if (!fullscreenMenu.hidden && e.key === 'Escape') {
        closeMenu();
        return;
      }
      if (lightboxModal.hidden) return;
      const inField = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (!inField && e.key === 'ArrowLeft') {
        stopSlideshow();
        stepLightbox(-1);
      } else if (!inField && e.key === 'ArrowRight') {
        stopSlideshow();
        stepLightbox(1);
      } else if (!inField && (e.key === 'f' || e.key === 'F')) {
        isFlippedBack = !isFlippedBack;
        syncLightboxUI();
      } else if (!inField && (e.key === 'r' || e.key === 'R')) {
        isFlippedBack = false;
        extraRotation = (extraRotation + 90) % 360;
        syncLightboxUI();
      }
    });

    // Memory Guestbook Form
    document.getElementById('memoryForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const authorEl = document.getElementById('memAuthor');
      const photoEl = document.getElementById('memPhotoSelect');
      const textEl = document.getElementById('memText');

      const author = authorEl.value.trim();
      const text = textEl.value.trim();
      if (!author || !text) return;

      memoriesList.unshift({
        id: `mem-${Date.now()}`,
        author,
        photoId: Number(photoEl.value || 0),
        text,
      });
      saveJSON(STORAGE_KEYS.memories, memoriesList);
      textEl.value = '';
      renderMemoriesWall();
    });

    // Export / Import JSON Archive
    document.getElementById('btnExportNotes')?.addEventListener('click', () => {
      const payload = {
        exportedAt: new Date().toISOString(),
        dedication: dedicationData,
        backOfPrintNotes: backNotesMap,
        familyMemories: memoriesList,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'raila-family-memorabilia-archive.json';
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById('inputImportNotes')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (parsed.backOfPrintNotes) {
            backNotesMap = parsed.backOfPrintNotes;
            saveJSON(STORAGE_KEYS.backNotes, backNotesMap);
          }
          if (Array.isArray(parsed.familyMemories)) {
            memoriesList = parsed.familyMemories;
            saveJSON(STORAGE_KEYS.memories, memoriesList);
          }
          if (parsed.dedication) {
            dedicationData = parsed.dedication;
            saveJSON(STORAGE_KEYS.dedication, dedicationData);
            applyDedication();
          }
          populatePhotoDropdown();
          renderGallery();
          renderMemoriesWall();
        } catch {
          alert('Could not read that archive JSON file.');
        }
      };
      reader.readAsText(file);
    });

    // Personalize Dedication Modal
    const dedicationModal = document.getElementById('dedicationModal');
    const openDedicationModal = () => {
      closeMenu();
      document.getElementById('inputBrandWordmark').value = document.getElementById('brandNameDisplay').textContent.trim();
      document.getElementById('inputStoryHeading').value = document.getElementById('albumHeading').textContent.trim();
      document.getElementById('inputStoryDedication').value = document.getElementById('albumDedication').textContent.trim();
      dedicationModal.hidden = false;
    };

    document.getElementById('btnEditDedication')?.addEventListener('click', openDedicationModal);
    document.getElementById('btnOverlayPersonalize')?.addEventListener('click', openDedicationModal);
    document.getElementById('btnCancelDedication')?.addEventListener('click', () => {
      dedicationModal.hidden = true;
    });
    document.getElementById('dedicationBackdrop')?.addEventListener('click', () => {
      dedicationModal.hidden = true;
    });

    document.getElementById('dedicationForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      dedicationData = {
        wordmark: document.getElementById('inputBrandWordmark').value.trim(),
        heading: document.getElementById('inputStoryHeading').value.trim(),
        dedication: document.getElementById('inputStoryDedication').value.trim(),
      };
      saveJSON(STORAGE_KEYS.dedication, dedicationData);
      applyDedication();
      dedicationModal.hidden = true;
    });

    // Responsive Reflow for Justified Rows
    let resizeRaf = null;
    const ro = new ResizeObserver(() => {
      if (galleryMode !== 'mosaic') return;
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => renderGallery());
    });
    if (galleryEl) ro.observe(galleryEl);
  }

  // Initialize
  applyDedication();
  populatePhotoDropdown();
  renderGallery();
  renderMemoriesWall();
  bindEvents();
})();
