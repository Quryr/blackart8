'use strict';

(() => {
  /* ══ 1. HERO EXHIBITION PLATES ══ */
  const HERO_PLATES = [
    {
      tag: 'ЭКСПОНАТ 01 // ЯПОНИЯ · СПИНА И РУКАВА',
      sub: 'СТУДИЯ 13055',
      src: 'img/vk/samurai-back.jpg',
      alt: 'Крупная японская татуировка самурай и дракон на спине в студии 13055',
      pos: 'center 35%'
    },
    {
      tag: 'ЭКСПОНАТ 02 // ГРАФИКА · МАСКИ КИЦУНЭ',
      sub: 'Ч/Б + КРАСНЫЙ АКЦЕНТ',
      src: 'img/vk/kitsune-red.jpg',
      alt: 'Японские маски Кицунэ с красными акцентами на предплечье',
      pos: 'center 42%'
    },
    {
      tag: 'ЭКСПОНАТ 03 // ЗАЖИВШИЙ РЕАЛИЗМ · ОДИН',
      sub: 'ЗАЖИВШАЯ ТАТУИРОВКА',
      src: 'img/vk/odin-healed.jpg',
      alt: 'Зажившая чёрно-белая татуировка Один и череп на плече',
      pos: 'center 48%'
    }
  ];

  const heroImg = document.getElementById('heroPlateImg');
  const heroTag = document.getElementById('heroPlateTag');
  const heroSub = document.getElementById('heroPlateSub');
  const heroTabs = document.querySelectorAll('[data-hero-plate]');

  heroTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.heroPlate);
      const item = HERO_PLATES[idx];
      if (!item) return;
      heroTabs.forEach((t, i) => {
        const active = i === idx;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      heroImg.classList.add('is-swapping');
      window.setTimeout(() => {
        heroImg.src = item.src;
        heroImg.alt = item.alt;
        heroImg.style.objectPosition = item.pos;
        heroTag.textContent = item.tag;
        heroSub.textContent = item.sub;
        heroImg.classList.remove('is-swapping');
      }, 100);
    });
  });

  /* ══ 2. INTERACTIVE ANATOMICAL PLACEMENT & CM SCALE STUDIO ══ */
  const ZONES = {
    forearm: {
      code: 'ЗОНА 01 // ПРЕДПЛЕЧЬЕ',
      label: 'Предплечье',
      title: 'Предплечье — идеальная зона для детального реализма и графики',
      pain: 3,
      defaultSize: 18,
      photo: 'img/vk/kitsune-red.jpg',
      photoBadge: 'РЕАЛЬНАЯ РАБОТА · ПРЕДПЛЕЧЬЕ',
      advice: 'Низкий уровень ощущений и ровная плоскость кожи — отлично держит мелкий реализм, портреты, маски Кицунэ и графику.'
    },
    shoulder: {
      code: 'ЗОНА 02 // ПЛЕЧО',
      label: 'Плечо',
      title: 'Плечо — классическая база под реализм и перекрытия',
      pain: 4,
      defaultSize: 22,
      photo: 'img/vk/raven-arch.jpg',
      photoBadge: 'РЕАЛЬНАЯ РАБОТА · ПЛЕЧО',
      advice: 'Анатомически выгодный объём для крупных сюжетов (ворон, Анубис, викинги) и комфортного перекрытия старых татуировок.'
    },
    sleeve: {
      code: 'ЗОНА 03 // РУКАВ ЦЕЛИКОМ',
      label: 'Рукав целиком',
      title: 'Полный рукав — цельный многосеансовый проект',
      pain: 5,
      defaultSize: 40,
      photo: 'img/vk/angel-sleeve.jpg',
      photoBadge: 'РЕАЛЬНАЯ РАБОТА · РУКАВ',
      advice: 'Собирается индивидуально под изгибы мышц с переходом от плеча к запястью. Сначала разрабатываем единую композицию на бесплатной консультации.'
    },
    ribs: {
      code: 'ЗОНА 04 // РЁБРА И БОК',
      label: 'Рёбра / бок',
      title: 'Рёбра — изящная зона для тонких линий и ботаники',
      pain: 8,
      defaultSize: 16,
      photo: 'img/vk/fineline-ribs.jpg',
      photoBadge: 'РЕАЛЬНАЯ РАБОТА · РЁБРА',
      advice: 'Чувствительная зона, поэтому перед сеансом важно хорошо выспаться и плотно поесть. Эффектно смотрятся ветви, тонкие линии и леттеринг.'
    },
    back: {
      code: 'ЗОНА 05 // СПИНА',
      label: 'Спина',
      title: 'Спина — масштабный холст под Японию и реализм',
      pain: 6,
      defaultSize: 45,
      photo: 'img/vk/samurai-back.jpg',
      photoBadge: 'РЕАЛЬНАЯ РАБОТА · СПИНА',
      advice: 'Максимальная площадь для самураев, драконов и масштабных композиций. Работа ведётся поэтапно за несколько сеансов с полным заживлением.'
    },
    leg: {
      code: 'ЗОНА 06 // ГОЛЕНЬ И НОГА',
      label: 'Голень / нога',
      title: 'Голень — выразительная вертикаль для орнаментов и реализма',
      pain: 5,
      defaultSize: 24,
      photo: 'img/vk/master-work.jpg',
      photoBadge: 'РЕАЛЬНАЯ РАБОТА · ГОЛЕНЬ',
      advice: 'Отлично подходит для вытянутых сюжетов — ловцы снов, орнаментал, животные и графика. Удобна в заживлении.'
    }
  };

  let activeZoneKey = 'forearm';
  let activeBodySide = 'front';
  let activeSizeCm = 18;

  const anatomyViewLabel = document.getElementById('anatomyViewLabel');
  const sideBtns = document.querySelectorAll('[data-body-side]');
  const zonePins = document.querySelectorAll('[data-zone]');
  const zonePills = document.querySelectorAll('[data-zone-btn]');

  const zonePhoto = document.getElementById('zonePhoto');
  const zonePhotoBadge = document.getElementById('zonePhotoBadge');
  const zoneCode = document.getElementById('zoneCode');
  const zoneTitle = document.getElementById('zoneTitle');
  const sizeSlider = document.getElementById('sizeSlider');
  const sizeReadout = document.getElementById('sizeReadout');
  const zonePainNum = document.getElementById('zonePainNum');
  const zonePainBars = document.getElementById('zonePainBars');
  const zoneSessions = document.getElementById('zoneSessions');
  const zoneAdvice = document.getElementById('zoneAdvice');
  const applyZoneBtn = document.getElementById('applyZoneBtn');

  function calcSessions(zoneKey, cm) {
    if (zoneKey === 'sleeve' || zoneKey === 'back' || cm >= 38) return '2–5+ сеансов';
    if (cm >= 24) return '1–2 сеанса';
    if (cm >= 14) return '1 сеанс';
    return 'до 1 сеанса';
  }

  function renderBodySide(side) {
    activeBodySide = side;
    sideBtns.forEach((b) => {
      const active = b.dataset.bodySide === side;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    anatomyViewLabel.textContent = side === 'front' ? 'ВИД: СПЕРЕДИ · ЗОНЫ ТЕЛА' : 'ВИД: СО СПИНЫ · ЗОНЫ ТЕЛА';
    zonePins.forEach((pin) => {
      const s = pin.dataset.side;
      pin.classList.toggle('is-hidden', s !== 'both' && s !== side);
    });
  }

  function renderZone(key, syncSize = true) {
    const z = ZONES[key];
    if (!z) return;
    activeZoneKey = key;

    if (key === 'back' && activeBodySide !== 'back') renderBodySide('back');
    if (key === 'ribs' && activeBodySide !== 'front') renderBodySide('front');

    if (syncSize) {
      activeSizeCm = z.defaultSize;
      sizeSlider.value = String(activeSizeCm);
    }

    zonePins.forEach((p) => p.classList.toggle('is-active', p.dataset.zone === key));
    zonePills.forEach((p) => p.classList.toggle('is-active', p.dataset.zoneBtn === key));

    zonePhoto.src = z.photo;
    zonePhoto.alt = `Реальная татуировка — ${z.label}`;
    zonePhotoBadge.textContent = z.photoBadge;
    zoneCode.textContent = z.code;
    zoneTitle.textContent = z.title;
    sizeReadout.textContent = activeSizeCm >= 45 ? '45+ см (крупный)' : `${activeSizeCm} см`;
    zonePainNum.textContent = `${z.pain} / 10`;
    zonePainBars.innerHTML = Array.from({ length: 10 }, (_, i) => `<span class="${i < z.pain ? 'is-lit' : ''}"></span>`).join('');
    zoneSessions.textContent = calcSessions(key, activeSizeCm);
    zoneAdvice.textContent = z.advice;
  }

  sideBtns.forEach((btn) => btn.addEventListener('click', () => renderBodySide(btn.dataset.bodySide)));
  zonePins.forEach((pin) => pin.addEventListener('click', () => renderZone(pin.dataset.zone, true)));
  zonePills.forEach((pill) => pill.addEventListener('click', () => renderZone(pill.dataset.zoneBtn, true)));

  sizeSlider.addEventListener('input', (e) => {
    activeSizeCm = Number(e.target.value);
    sizeReadout.textContent = activeSizeCm >= 45 ? '45+ см (крупный)' : `${activeSizeCm} см`;
    zoneSessions.textContent = calcSessions(activeZoneKey, activeSizeCm);
  });

  /* ══ 3. COVER-UP & HEALED PROOF SWITCHER ══ */
  const PROOFS = [
    {
      badge: 'COVER-UP · ПЛЕЧО',
      src: 'img/vk/coverup-skull.jpg',
      alt: 'Перекрытие старого орнамента на плече реалистичным черепом и листьями',
      title: 'Полное перекрытие плотного чёрного орнамента',
      desc: 'Старая размытая чёрная татуировка на плече полностью перекрыта контрастным чёрно-белым черепом и динамичными листьями без просвечивания старого контура.'
    },
    {
      badge: 'COVER-UP · ПЛЕЧО',
      src: 'img/vk/coverup-spartan.jpg',
      alt: 'Перекрытие старой татуировки шлемом спартанца с красным гребнем и щитом',
      title: 'Перекрытие старой тату: спартанский шлем и щит',
      desc: 'Старый выцветший силуэт на плече перекрыт детальным чёрно-белым реализмом с красным акцентом на гребне шлема и фактурным щитом.'
    },
    {
      badge: 'COVER-UP · РУКАВ',
      src: 'img/vk/coverup-owl.jpg',
      alt: 'Перекрытие плотного трайбла геометрической мандалой и совой на рукаве',
      title: 'Перекрытие плотного трайбла: сова и мандала',
      desc: 'Сложная работа с плотными чёрными полосами — перекрыта чётким орнаменталом на плече, реалистичным портретом совы и геометрией вдоль предплечья.'
    },
    {
      badge: 'ЗАЖИВШАЯ · РЕАЛИЗМ',
      src: 'img/vk/odin-healed.jpg',
      alt: 'Зажившая чёрно-белая татуировка Один и череп на плече',
      title: 'Зажившая работа: Один и череп (продолжение рукава)',
      desc: 'Реальное фото полностью зажившей татуировки в мягком чёрно-белом реализме — ровные тени, сохранённая детализация бороды, рун и переходов.'
    }
  ];

  const proofTabs = document.querySelectorAll('[data-proof]');
  const proofImg = document.getElementById('proofImg');
  const proofBadge = document.getElementById('proofBadge');
  const proofTitle = document.getElementById('proofTitle');
  const proofDesc = document.getElementById('proofDesc');

  proofTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.proof);
      const p = PROOFS[idx];
      if (!p) return;
      proofTabs.forEach((b, i) => {
        const active = i === idx;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      proofImg.src = p.src;
      proofImg.alt = p.alt;
      proofBadge.textContent = p.badge;
      proofTitle.textContent = p.title;
      proofDesc.textContent = p.desc;
    });
  });

  /* ══ 4. 12-PLATE EXHIBITION GALLERY (3 WIDE + 9 STANDARD = 5 FULL ROWS) ══ */
  const WORKS = [
    {
      id: '01', cat: 'graphic', style: 'ЯПОНИЯ · Ч/Б + КРАСНЫЙ', wide: true,
      title: 'Маска самурая и дракон на спине', zone: 'Спина', status: 'Крупный проект',
      src: 'img/vk/samurai-back.jpg',
      desc: 'Масштабная японская композиция на всю спину с переходом на рукава, выполненная в чёрно-красной гамме в студии 13055.',
      preset: { task: 'Новая татуировка', zone: 'Спина', size: 45, style: 'Япония / чёрный + красный акцент' }
    },
    {
      id: '02', cat: 'graphic', style: 'ГРАФИКА + КРАСНЫЙ', wide: false,
      title: 'Две маски Кицунэ с красными кистями', zone: 'Предплечье', status: 'Готовая работа',
      src: 'img/vk/kitsune-red.jpg',
      desc: 'Чёткая графика с тонкими нитями и плотным красным акцентом на шнурах и масках.',
      preset: { task: 'Новая татуировка', zone: 'Предплечье', size: 18, style: 'Япония / чёрный + красный акцент' }
    },
    {
      id: '03', cat: 'realism', style: 'Ч/Б РЕАЛИЗМ', wide: false,
      title: 'Ворон с кольцом в арочной рамке', zone: 'Плечо', status: 'Готовая работа',
      src: 'img/vk/raven-arch.jpg',
      desc: 'Контрастный чёрно-белый реализм ворона с проработкой оперения, вписанный в строгую графическую арку.',
      preset: { task: 'Новая татуировка', zone: 'Плечо', size: 22, style: 'Чёрно-белый реализм' }
    },
    {
      id: '04', cat: 'realism', style: 'Ч/Б РЕАЛИЗМ · РУКАВ', wide: false,
      title: 'Религиозный рукав с ангелом и портретом', zone: 'Рукав целиком', status: 'Полный рукав',
      src: 'img/vk/angel-sleeve.jpg',
      desc: 'Цельный чёрно-белый рукав от плеча до кисти с мягкими тенями и плавными переходами между сюжетами.',
      preset: { task: 'Новая татуировка', zone: 'Рукав целиком', size: 42, style: 'Чёрно-белый реализм' }
    },
    {
      id: '05', cat: 'realism', style: 'Ч/Б РЕАЛИЗМ · ПОРТРЕТ', wide: false,
      title: 'Двойная экспозиция: лев и воин', zone: 'Предплечье', status: 'Готовая работа',
      src: 'img/vk/lion-warrior.jpg',
      desc: 'Композиция на предплечье, соединяющая детализированный портрет льва и воина в доспехах.',
      preset: { task: 'Новая татуировка', zone: 'Предплечье', size: 20, style: 'Чёрно-белый реализм' }
    },
    {
      id: '06', cat: 'realism', style: 'БИОМЕХАНИКА · РЕАЛИЗМ', wide: true,
      title: 'Биомеханический полурукав в чёрно-белом реализме', zone: 'Плечо', status: 'Свежий сеанс',
      src: 'img/vk/bio-sleeve.jpg',
      desc: 'Сложная многослойная проработка металлических механизмов и объёмных теней на верхней части руки.',
      preset: { task: 'Новая татуировка', zone: 'Плечо', size: 26, style: 'Чёрно-белый реализм' }
    },
    {
      id: '07', cat: 'graphic', style: 'ГРАФИКА И ДОТВОРК', wide: false,
      title: 'Древо жизни, славянский узел и леттеринг', zone: 'Предплечье', status: 'Готовая работа',
      src: 'img/vk/tree-knot.jpg',
      desc: 'Авторская композиция с деревом, фазами луны, геометрическим узлом и кириллической надписью.',
      preset: { task: 'Новая татуировка', zone: 'Предплечье', size: 20, style: 'Графика / дотворк / скетч' }
    },
    {
      id: '08', cat: 'graphic', style: 'ГРАФИКА И СКЕТЧ', wide: false,
      title: 'Портрет девушки и расколотая маска демона', zone: 'Предплечье', status: 'Готовая работа',
      src: 'img/vk/demon-portrait.jpg',
      desc: 'Выразительный контрастный скетч на предплечье с акцентом на глаза и графичные линии маски.',
      preset: { task: 'Новая татуировка', zone: 'Предплечье', size: 18, style: 'Графика / дотворк / скетч' }
    },
    {
      id: '09', cat: 'realism', style: 'ЗАЖИВШИЙ РЕАЛИЗМ', wide: false,
      title: 'Зажившая работа: скандинавский Один и череп', zone: 'Плечо', status: 'Зажившая тату',
      src: 'img/vk/odin-healed.jpg',
      desc: 'Фото полностью зажившего сегмента рукава — мягкие полутона и сохранённая глубина чёрного.',
      preset: { task: 'Новая татуировка', zone: 'Плечо', size: 24, style: 'Чёрно-белый реализм' }
    },
    {
      id: '10', cat: 'special', style: 'ГРАФИКА И БОТАНИКА', wide: false,
      title: 'Анубис в обрамлении ботанических листьев', zone: 'Плечо', status: 'Готовая работа',
      src: 'img/vk/anubis-leaves.jpg',
      desc: 'Сочетание египетского сюжета, плавной графики и воздушного растительного орнамента.',
      preset: { task: 'Новая татуировка', zone: 'Плечо', size: 22, style: 'Графика / дотворк / скетч' }
    },
    {
      id: '11', cat: 'special', style: 'ОРНАМЕНТ · ГОЛЕНЬ', wide: false,
      title: 'Ловец снов с красными перьями и орнаментом', zone: 'Голень / нога', status: 'Готовая работа',
      src: 'img/vk/master-work.jpg',
      desc: 'Изящная вытянутая композиция вдоль всей голени с деликатным красным оттенком на перьях.',
      preset: { task: 'Новая татуировка', zone: 'Голень / нога', size: 28, style: 'Тонкие линии / ботаника / надпись' }
    },
    {
      id: '12', cat: 'special', style: 'ТОНКИЕ ЛИНИИ · БОТАНИКА', wide: true,
      title: 'Оливковая ветвь в технике тонких линий на рёбрах', zone: 'Рёбра / бок', status: 'Fine-line',
      src: 'img/vk/fineline-ribs.jpg',
      desc: 'Деликатная ботаническая татуировка тонкими иглами с воздушными тенями вдоль линии рёбер.',
      preset: { task: 'Новая татуировка', zone: 'Рёбра / бок', size: 16, style: 'Тонкие линии / ботаника / надпись' }
    }
  ];

  let visibleWorks = [...WORKS];
  let lbIdx = 0;

  const galleryGrid = document.getElementById('galleryGrid');
  const filterBtns = document.querySelectorAll('[data-filter]');

  function renderGallery(filter) {
    visibleWorks = filter === 'all' ? WORKS : WORKS.filter((w) => w.cat === filter);
    galleryGrid.innerHTML = visibleWorks.map((w, idx) => {
      const wideClass = filter === 'all' && w.wide ? ' is-wide' : '';
      return `
        <button class="art-card${wideClass}" type="button" data-work-idx="${idx}">
          <div class="art-media">
            <img src="${w.src}" alt="${w.title}" loading="lazy">
            <span class="art-num">#${w.id}</span>
          </div>
          <div class="art-meta">
            <h3 class="art-title">${w.title}</h3>
            <span class="art-zone">${w.zone}</span>
          </div>
        </button>
      `;
    }).join('');

    galleryGrid.querySelectorAll('.art-card').forEach((card) => {
      card.addEventListener('click', () => openLightbox(Number(card.dataset.workIdx)));
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderGallery(btn.dataset.filter);
    });
  });

  /* ── Lightbox ── */
  const lightbox = document.getElementById('lightbox');
  const lbCounter = document.getElementById('lbCounter');
  const lbImg = document.getElementById('lbImg');
  const lbStyle = document.getElementById('lbStyle');
  const lbTitle = document.getElementById('lbTitle');
  const lbDesc = document.getElementById('lbDesc');
  const lbZone = document.getElementById('lbZone');
  const lbStatus = document.getElementById('lbStatus');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const lbBookBtn = document.getElementById('lbBookBtn');

  function updateLightbox(idx) {
    const total = visibleWorks.length;
    lbIdx = (idx + total) % total;
    const item = visibleWorks[lbIdx];
    if (!item) return;

    lbCounter.textContent = `${String(lbIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbStyle.textContent = item.style;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.desc;
    lbZone.textContent = item.zone;
    lbStatus.textContent = item.status;
  }

  function openLightbox(idx) {
    updateLightbox(idx);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  lbPrev.addEventListener('click', () => updateLightbox(lbIdx - 1));
  lbNext.addEventListener('click', () => updateLightbox(lbIdx + 1));
  document.querySelectorAll('[data-lb-close]').forEach((el) => el.addEventListener('click', closeLightbox));

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') updateLightbox(lbIdx - 1);
    if (e.key === 'ArrowRight') updateLightbox(lbIdx + 1);
  });

  /* ══ 5. BOOKING BRIEF BUILDER → VK ══ */
  const briefState = {
    task: 'Новая татуировка',
    zone: 'Предплечье',
    size: 18,
    style: 'Чёрно-белый реализм',
    idea: ''
  };

  const briefSizeSlider = document.getElementById('briefSizeSlider');
  const briefSizeVal = document.getElementById('briefSizeVal');
  const briefIdeaInput = document.getElementById('briefIdeaInput');
  const briefPreview = document.getElementById('briefPreview');
  const sendVkBtn = document.getElementById('sendVkBtn');
  const copyBriefBtn = document.getElementById('copyBriefBtn');
  const copyBriefLabel = document.getElementById('copyBriefLabel');

  function buildBookingMessage() {
    const sizeText = briefState.size >= 45 ? '45+ см (крупный проект)' : `~${briefState.size} см`;
    const lines = [
      'Рустам, здравствуйте! Хочу записаться / узнать стоимость:',
      `• Задача: ${briefState.task}`,
      `• Зона тела: ${briefState.zone}`,
      `• Размер по линейке: ${sizeText}`,
      `• Стиль: ${briefState.style}`
    ];
    if (briefState.idea.trim()) {
      lines.push(`• Идея: ${briefState.idea.trim()}`);
    }
    lines.push('Приложу референсы сюда — подскажите по цене и ближайшим датам в 13055?');
    return lines.join('\n');
  }

  function syncBriefUI() {
    document.querySelectorAll('.chip-grid').forEach((grid) => {
      const key = grid.dataset.group;
      const val = briefState[key];
      grid.querySelectorAll('.chip').forEach((chip) => {
        chip.classList.toggle('is-active', chip.dataset.val === val);
      });
    });
    briefSizeSlider.value = String(briefState.size);
    briefSizeVal.textContent = briefState.size >= 45 ? '45+ см' : `${briefState.size} см`;
    briefPreview.textContent = buildBookingMessage();
  }

  function applyPresetAndScroll(preset) {
    if (!preset) return;
    if (preset.task) briefState.task = preset.task;
    if (preset.zone) briefState.zone = preset.zone;
    if (preset.size) briefState.size = preset.size;
    if (preset.style) briefState.style = preset.style;
    syncBriefUI();
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  document.querySelectorAll('.chip-grid').forEach((grid) => {
    const key = grid.dataset.group;
    grid.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        briefState[key] = chip.dataset.val;
        syncBriefUI();
      });
    });
  });

  briefSizeSlider.addEventListener('input', (e) => {
    briefState.size = Number(e.target.value);
    syncBriefUI();
  });

  briefIdeaInput.addEventListener('input', (e) => {
    briefState.idea = e.target.value;
    syncBriefUI();
  });

  async function copyMessage() {
    const txt = buildBookingMessage();
    try {
      await navigator.clipboard.writeText(txt);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = txt;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
  }

  copyBriefBtn.addEventListener('click', async () => {
    await copyMessage();
    copyBriefLabel.textContent = 'Текст скопирован ✓';
    window.setTimeout(() => {
      copyBriefLabel.textContent = 'Скопировать текст заявки';
    }, 2200);
  });

  sendVkBtn.addEventListener('click', () => copyMessage());

  applyZoneBtn.addEventListener('click', () => {
    const z = ZONES[activeZoneKey];
    applyPresetAndScroll({ zone: z.label, size: activeSizeCm });
  });

  lbBookBtn.addEventListener('click', () => {
    const item = visibleWorks[lbIdx];
    closeLightbox();
    if (item && item.preset) applyPresetAndScroll(item.preset);
  });

  /* ══ 6. MOBILE DRAWER ══ */
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function toggleDrawer(open) {
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    burgerBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  burgerBtn.addEventListener('click', () => toggleDrawer(true));
  document.querySelectorAll('[data-close-drawer]').forEach((el) => el.addEventListener('click', () => toggleDrawer(false)));

  /* ══ INIT ══ */
  renderBodySide('front');
  renderZone('forearm', true);
  renderGallery('all');
  syncBriefUI();
})();
