/* Main Game Controller for Phiêu Lưu Tin Học 4: Cùng Bạn Đến Trường
 * Includes interactive Robot Bíp-Bíp companion, PowerPoint kid artwork & TH4FX celebration animations.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'th4_bai6_state_v1';
  const Data = window.TH4Data;
  const Art = window.TH4Art;
  const Audio = window.TH4Audio;
  const FX = window.TH4FX;

  const CHEER_LINES = [
    'Tuyệt vời ông mặt trời! 🌟',
    'Chuẩn không cần chỉnh luôn! 🎉',
    'Bạn nhỏ thông minh quá đi! 🚀',
    'Xuất sắc! Ghi điểm cực đỉnh! ⭐',
    'Hoan hô! Công dân số nhí siêu ngầu! 🏆'
  ];

  const ENCOURAGE_LINES = [
    'Không sao đâu, thử lại một chút nhé! 💪',
    'Nhìn kỹ gợi ý là ra ngay ấy mà! 🔍',
    'Cố lên bạn ơi, sắp đúng rồi! 🌈'
  ];

  const IDLE_QUOTES = [
    'Bíp-bíp! Hôm nay cùng chinh phục 13 ngôi sao nhé! ⭐',
    'Mẹo nhỏ: Nhìn dòng giá trên thẻ để biết Miễn phí hay Trả phí!',
    'Chỉ sử dụng phần mềm có bản quyền để bảo vệ máy tính nha! 🛡️',
    'Chạm vào mình bất cứ lúc nào để nạp năng lượng vui vẻ! 🤖',
    'Thử chơi Luyện gõ phím ở Trạm 2 để nhận thêm sao thưởng nhé! ⌨️'
  ];

  function loadState() {
    const defaults = {
      view: 'home',
      avatar: 'an',
      studentName: '',
      stars: { 1: 0, 2: 0, 3: 0, 4: 0 },
      completed: { 1: false, 2: false, 3: false, 4: false },
      muted: false,
      reducedMotion: false,
      teacherMode: false,
      classroomLarge: false
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return {
        ...defaults,
        ...parsed,
        stars: { ...defaults.stars, ...(parsed.stars || {}) },
        completed: { ...defaults.completed, ...(parsed.completed || {}) }
      };
    } catch (_) {
      return defaults;
    }
  }

  let state = loadState();
  let mascotQuoteIdx = 0;

  /* Ephemeral per-stage runtime state */
  const runtime = {
    s1: { index: 0, freeList: [], paidList: [], mistakes: 0, feedback: null, awaitingNext: false, wrongPulse: false },
    s2: { tab: 'quiz', selected: {}, quizPassed: false, quizFeedback: null, typingMode: 'vi', typed: '', startTime: null, done: false, wpm: 0, acc: 100, elapsed: 0, timerId: null },
    s3: { comicCount: 1, lanAdviceSolved: false, lanAdviceFeedback: null, lanRisksSelected: {}, lanRisksSolved: false, lanRisksFeedback: null, revealedReasons: {} },
    s4: { step: 0, cleared: [false, false, false, false], answeredCorrect: false, wrongChoice: null, feedback: null, mistakes: 0, hopping: false }
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function totalStars() {
    return (state.stars[1] || 0) + (state.stars[2] || 0) + (state.stars[3] || 0) + (state.stars[4] || 0);
  }

  function isUnlocked(stationId) {
    if (stationId === 1 || state.teacherMode) return true;
    return Boolean(state.completed[stationId - 1]);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function announce(msg) {
    const region = document.getElementById('th4-live-region');
    if (region) region.textContent = msg;
  }

  function setMascot(mood, message) {
    const btn = document.getElementById('th4-mascot-btn');
    const bubble = document.getElementById('th4-mascot-bubble');
    if (btn) {
      btn.innerHTML = Art.mascotSvg(mood || 'happy');
      btn.classList.remove('th4-mascot-btn--cheer', 'th4-mascot-btn--wiggle');
      void btn.offsetWidth;
      if (mood === 'cheer') btn.classList.add('th4-mascot-btn--cheer');
      if (mood === 'encourage') btn.classList.add('th4-mascot-btn--wiggle');
    }
    if (bubble && message) {
      bubble.textContent = message;
    }
  }

  function initAmbientDecor() {
    const skySun = document.getElementById('th4-sky-sun');
    if (skySun) skySun.innerHTML = Art.sunSvg();
    setMascot('happy', IDLE_QUOTES[0]);
  }

  function stopTypingTimer() {
    if (runtime.s2.timerId) {
      clearInterval(runtime.s2.timerId);
      runtime.s2.timerId = null;
    }
  }

  function applyGlobalFlags() {
    Audio.setMuted(state.muted);
    document.documentElement.dataset.classroom = state.classroomLarge ? 'true' : 'false';
    document.documentElement.dataset.reducedMotion = state.reducedMotion ? 'true' : 'false';
  }

  function navigate(view) {
    stopTypingTimer();
    state.view = view;
    saveState();
    render(true);
    window.scrollTo({ top: 0, behavior: state.reducedMotion ? 'auto' : 'smooth' });
    const main = document.getElementById('th4-main');
    if (main) main.focus();

    const viewTips = {
      'home': 'Chọn bạn đồng hành và bắt đầu phiêu lưu nào! 🗺️',
      'stage-1': 'Trạm 1: Nhìn dòng giá trên mỗi thẻ phần mềm nhé! 🛒',
      'stage-2': 'Trạm 2: Tìm 2 phần mềm miễn phí rồi thi gõ phím nào! ⌨️',
      'stage-3': 'Trạm 3: Đọc chuyện Khoa, An, Minh và tư vấn cho bạn Lan nhé! 🛡️',
      'stage-4': 'Trạm 4: Dọn sạch 4 chướng ngại vật để tới cổng trường nào! 🏫',
      'stage-5': 'Chúc mừng Công dân số nhí! Nhập tên để nhận chứng nhận nhé! 🏆'
    };
    setMascot(view === 'stage-5' ? 'cheer' : 'happy', viewTips[view] || IDLE_QUOTES[0]);
    if (view === 'stage-5' && state.completed[4]) {
      FX.confetti(40);
    }
  }

  function renderTopbar() {
    const starCountEl = document.getElementById('th4-total-stars');
    if (starCountEl) starCountEl.textContent = `${totalStars()} / 13 sao`;

    const muteBtn = document.getElementById('th4-btn-mute');
    if (muteBtn) {
      muteBtn.setAttribute('aria-pressed', state.muted ? 'true' : 'false');
      muteBtn.textContent = state.muted ? '🔇 Tắt âm' : '🔊 Âm thanh';
    }

    const motionBtn = document.getElementById('th4-btn-motion');
    if (motionBtn) {
      motionBtn.setAttribute('aria-pressed', state.reducedMotion ? 'true' : 'false');
      motionBtn.textContent = state.reducedMotion ? '✨ Hiệu ứng: Giảm' : '✨ Hiệu ứng';
    }

    const teacherBtn = document.getElementById('th4-btn-teacher');
    if (teacherBtn) {
      teacherBtn.setAttribute('aria-pressed', state.teacherMode ? 'true' : 'false');
      teacherBtn.textContent = state.teacherMode ? '👩‍🏫 Giáo viên: BẬT' : '👩‍🏫 Giáo viên';
    }

    const teacherBar = document.getElementById('th4-teacher-bar');
    if (teacherBar) {
      teacherBar.hidden = !state.teacherMode;
      if (state.teacherMode) {
        const nav = document.getElementById('th4-teacher-nav');
        if (nav) {
          const items = [
            { view: 'home', label: 'Bản đồ' },
            { view: 'stage-1', label: 'Trạm 1: 8 App' },
            { view: 'stage-2', label: 'Trạm 2: Miễn phí & Gõ phím' },
            { view: 'stage-3', label: 'Trạm 3: Bản quyền & Lan' },
            { view: 'stage-4', label: 'Trạm 4: Đến Trường' },
            { view: 'stage-5', label: 'Trạm 5: Chứng nhận' }
          ];
          nav.innerHTML = items.map(it => `
            <button type="button" class="th4-chip-btn" data-nav="${it.view}" ${state.view === it.view ? 'aria-current="page"' : ''}>${it.label}</button>
          `).join('') + `
            <button type="button" class="th4-chip-btn" id="th4-btn-classroom" aria-pressed="${state.classroomLarge ? 'true' : 'false'}">
              ${state.classroomLarge ? '🔎 Chữ máy chiếu: LỚN' : '🔎 Chữ máy chiếu'}
            </button>
          `;
        }
      }
    }
  }

  /* ==================== HOME / ADVENTURE MAP ==================== */
  function renderHome() {
    const avatarsHtml = Object.keys(Art.AVATARS).map(key => {
      const av = Art.AVATARS[key];
      const active = state.avatar === key;
      return `
        <button type="button" class="th4-avatar-card" data-avatar="${key}" aria-pressed="${active ? 'true' : 'false'}">
          ${av.svg}
          <span class="th4-avatar-card__name">${av.name}</span>
          <span style="font-size:0.78rem;color:var(--th4-text-secondary)">${av.role}</span>
        </button>
      `;
    }).join('');

    const nextStage = !state.completed[1] ? 'stage-1' : !state.completed[2] ? 'stage-2' : !state.completed[3] ? 'stage-3' : !state.completed[4] ? 'stage-4' : 'stage-5';
    const nextLabel = state.completed[4] ? 'Xem Chứng nhận Công dân số nhí' : (state.completed[1] ? 'Tiếp tục hành trình' : 'Bắt đầu phiêu lưu ngay');

    const mapCards = Data.STATIONS.map(st => {
      const unlocked = isUnlocked(st.id);
      const done = st.id < 5 ? state.completed[st.id] : state.completed[4];
      const earned = st.id < 5 ? (state.stars[st.id] || 0) : 0;
      const cls = done ? 'th4-station-card--done' : unlocked ? 'th4-station-card--unlocked' : 'th4-station-card--locked';
      const starsHtml = st.maxStars > 0
        ? Array.from({ length: st.maxStars }, (_, i) => Art.starSvg(i < earned)).join('')
        : `<span class="th4-badge th4-badge--warning">Chứng nhận</span>`;

      return `
        <article class="th4-station-card ${cls}">
          <div>
            <div class="th4-station-card__top">
              <div class="th4-station-icon-wrap">
                <div class="th4-station-icon">${Art.stationIconSvg(st.id)}</div>
                <span class="th4-station-num" aria-hidden="true">${st.id}</span>
              </div>
              <div class="th4-station-stars" aria-label="${st.maxStars > 0 ? `Đạt ${earned} trên ${st.maxStars} sao` : 'Phần thưởng tổng kết'}">${starsHtml}</div>
            </div>
            <h3 class="th4-station-card__title">${st.title}</h3>
            <p class="th4-station-card__desc">${st.subtitle}</p>
          </div>
          <div class="th4-row" style="justify-content:space-between">
            <span class="th4-badge ${done ? 'th4-badge--success' : unlocked ? 'th4-badge--brand' : 'th4-badge--warning'}">
              ${done ? '✓ Hoàn thành' : unlocked ? 'Sẵn sàng chơi' : '🔒 Hoàn thành trạm trước'}
            </span>
            <button type="button" class="th4-btn ${unlocked ? 'th4-btn--primary' : 'th4-btn--secondary'}" data-nav="stage-${st.id}" ${unlocked ? '' : 'disabled'}>
              ${done ? 'Chơi lại' : 'Vào trạm'}
            </button>
          </div>
        </article>
      `;
    }).join('');

    return `
      <section class="th4-hero" aria-labelledby="home-h1">
        <div>
          <span class="th4-badge th4-badge--brand">Tin học 4 · Chủ đề 4 · Bài 6</span>
          <h1 id="home-h1" class="th4-hero__title">Sử dụng phần mềm khi được phép</h1>
          <p class="th4-hero__lead">
            Cùng bạn đồng hành vượt qua <strong>5 trạm thử thách tương tác</strong>: khám phá phần mềm miễn phí và có bản quyền, luyện gõ phím siêu tốc và chinh phục trò chơi <strong>Cùng Bạn Đến Trường</strong>!
          </p>
          <div class="th4-hero__actions">
            <button type="button" class="th4-btn th4-btn--primary" data-nav="${nextStage}">▶ ${nextLabel}</button>
            <button type="button" class="th4-btn th4-btn--secondary" data-nav="stage-4" ${isUnlocked(4) ? '' : 'disabled'}>🏫 Vào thẳng Cùng Bạn Đến Trường</button>
          </div>
          <div class="th4-kids-banner">
            <img src="assets/img/kids-jump.png" alt="Các bạn nhỏ vui vẻ nắm tay nhau đến trường" width="560" height="278">
          </div>
        </div>
        <div class="th4-avatar-box">
          <h2 class="th4-avatar-box__title">Chọn bạn đồng hành của em</h2>
          <div class="th4-avatar-grid">${avatarsHtml}</div>
          <div class="th4-picture-card" style="margin-top:var(--th4-space-4);margin-bottom:0">
            <img src="assets/img/classroom-intro.jpg" alt="Lớp học Tin học với cô giáo và các bạn nhỏ" width="600" height="400" loading="lazy">
            <div class="th4-picture-card__cap">🎒 Khởi động cùng lớp học Tin học 4</div>
          </div>
        </div>
      </section>

      <section aria-labelledby="map-heading">
        <div class="th4-section-head">
          <div>
            <h2 id="map-heading">🗺️ Bản đồ Phiêu lưu 5 Trạm</h2>
            <p style="color:var(--th4-text-secondary)">Hoàn thành từng trạm để thu thập đủ 13 ngôi sao và mở khóa Giấy chứng nhận Công dân số nhí.</p>
          </div>
          <span class="th4-badge th4-badge--success">Tiến độ: ${Object.values(state.completed).filter(Boolean).length} / 4 trạm chính</span>
        </div>
        <div class="th4-map-grid">${mapCards}</div>
      </section>
    `;
  }

  /* ==================== STAGE 1: 8 APPS SORTING (SLIDES 2, 4, 5) ==================== */
  function renderStage1() {
    const s1 = runtime.s1;
    const total = Data.STAGE1_APPS.length;
    const done = s1.index >= total;
    const pct = Math.round((Math.min(s1.index, total) / total) * 100);
    const current = Data.STAGE1_APPS[s1.index];

    const freeChips = s1.freeList.map(a => `<span class="th4-mini-chip">✓ ${escapeHtml(a.name)}</span>`).join('') || '<span style="color:var(--th4-text-secondary);font-size:0.88rem">Chưa có thẻ nào</span>';
    const paidChips = s1.paidList.map(a => `<span class="th4-mini-chip">💳 ${escapeHtml(a.name)}</span>`).join('') || '<span style="color:var(--th4-text-secondary);font-size:0.88rem">Chưa có thẻ nào</span>';

    let arenaHtml = '';
    if (!done) {
      arenaHtml = `
        <div class="th4-sort-arena">
          <div class="th4-store-card ${s1.wrongPulse ? 'th4-store-card--wiggle' : ''}">
            <div class="th4-row" style="justify-content:space-between;margin-bottom:var(--th4-space-3)">
              <span class="th4-badge th4-badge--brand">Thẻ phần mềm ${s1.index + 1} / ${total}</span>
              <span style="font-weight:800;color:var(--th4-text-secondary)">${escapeHtml(current.category)}</span>
            </div>
            <div class="th4-store-card__icon">${Art.appIcon(current.icon)}</div>
            <h2 class="th4-store-card__name">${escapeHtml(current.name)}</h2>
            <p class="th4-store-card__meta">Đánh giá: ${escapeHtml(current.rating)}</p>
            <div class="th4-price-tag" aria-label="Giá hiển thị trên cửa hàng">${escapeHtml(current.priceLabel)}</div>

            ${!s1.awaitingNext ? `
              <div class="th4-sort-actions">
                <button type="button" class="th4-btn th4-btn--success" data-s1-pick="free">✓ Miễn phí</button>
                <button type="button" class="th4-btn th4-btn--amber" data-s1-pick="paid">💳 Không miễn phí</button>
              </div>
            ` : `
              <button type="button" class="th4-btn th4-btn--primary" id="s1-next-btn" style="width:100%">Thẻ tiếp theo →</button>
            `}

            ${s1.feedback ? `
              <div class="th4-feedback th4-feedback--${s1.feedback.type}" role="status">
                ${escapeHtml(s1.feedback.text)}
              </div>
            ` : ''}
          </div>

          <div class="th4-baskets">
            <div class="th4-basket th4-basket--free">
              <h3 class="th4-basket__title">🟢 Giỏ 1: Phần mềm miễn phí (${s1.freeList.length}/4)</h3>
              <div class="th4-basket__chips">${freeChips}</div>
            </div>
            <div class="th4-basket th4-basket--paid">
              <h3 class="th4-basket__title">🟠 Giỏ 2: Phần mềm không miễn phí (${s1.paidList.length}/4)</h3>
              <div class="th4-basket__chips">${paidChips}</div>
            </div>
            <div class="th4-picture-card" style="margin-bottom:0">
              <img src="assets/img/classroom-intro.jpg" alt="Các phần mềm quen thuộc đã học ở lớp 3" width="600" height="400" loading="lazy">
              <div class="th4-picture-card__cap">💡 Mẹo: Quan sát dòng giá trên thẻ Cửa hàng để phân loại thật nhanh!</div>
            </div>
          </div>
        </div>
      `;
    } else {
      const earned = state.stars[1] || 3;
      arenaHtml = `
        <div class="th4-panel">
          <div class="th4-row" style="justify-content:space-between;margin-bottom:var(--th4-space-3)">
            <span class="th4-badge th4-badge--success">🎉 Hoàn thành Trạm 1!</span>
            <div class="th4-station-stars">${Array.from({ length: 3 }, (_, i) => Art.starSvg(i < earned)).join('')}</div>
          </div>
          <h2>Xuất sắc! Em đã phân loại chính xác cả 8 phần mềm!</h2>
          <div class="th4-baskets" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr));margin-top:var(--th4-space-4)">
            <div class="th4-basket th4-basket--free">
              <h3 class="th4-basket__title">🟢 4 Phần mềm miễn phí</h3>
              <div class="th4-basket__chips">${freeChips}</div>
            </div>
            <div class="th4-basket th4-basket--paid">
              <h3 class="th4-basket__title">🟠 4 Phần mềm không miễn phí</h3>
              <div class="th4-basket__chips">${paidChips}</div>
            </div>
          </div>
          <div class="th4-memory-box">
            <p class="th4-memory-box__eyebrow">💡 Ghi nhớ 1 (Slide 5)</p>
            <p class="th4-memory-box__text">Có những phần mềm được miễn phí sử dụng. Có những phần mềm không được miễn phí sử dụng.</p>
          </div>
          <div class="th4-row" style="margin-top:var(--th4-space-5)">
            <button type="button" class="th4-btn th4-btn--primary" data-nav="stage-2">Đi tiếp sang Trạm 2 →</button>
            <button type="button" class="th4-btn th4-btn--secondary" id="s1-replay-btn">↺ Chơi lại Trạm 1</button>
          </div>
        </div>
      `;
    }

    return `
      <div class="th4-stage-header">
        <div>
          <span class="th4-badge th4-badge--brand">Trạm 1 · Hoạt động Khởi động</span>
          <h1 class="th4-stage-title">Phân loại phần mềm miễn phí và không miễn phí</h1>
        </div>
        <button type="button" class="th4-btn th4-btn--secondary" data-nav="home">← Về Bản đồ</button>
      </div>
      <div class="th4-progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
        <div class="th4-progress-fill" style="width:${pct}%"></div>
      </div>
      ${arenaHtml}
    `;
  }

  /* ==================== STAGE 2: FREE APPS MULTI-SELECT + TYPING GAME (SLIDES 6 & 7) ==================== */
  function getTypingTarget() {
    return runtime.s2.typingMode === 'vi' ? Data.STAGE2_TYPING.viText : Data.STAGE2_TYPING.plainText;
  }

  function renderKeyboard(nextChar) {
    const rows = [
      ['Q','W','E','R','T','Y','U','I','O','P'],
      ['A','S','D','F','G','H','J','K','L'],
      ['Z','X','C','V','B','N','M','.']
    ];
    const baseNext = (nextChar || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'D').toUpperCase();
    return `
      <div class="th4-keyboard" aria-hidden="true">
        ${rows.map(row => `
          <div class="th4-key-row">
            ${row.map(k => `<span class="th4-key ${baseNext === k ? 'th4-key--next' : ''}">${k}</span>`).join('')}
          </div>
        `).join('')}
        <div class="th4-key-row">
          <span class="th4-key th4-key--space ${nextChar === ' ' ? 'th4-key--next' : ''}">Phím Cách (Space)</span>
        </div>
      </div>
    `;
  }

  function renderStage2() {
    const s2 = runtime.s2;
    const quizCards = Data.STAGE2_QUIZ_APPS.map(app => {
      const picked = Boolean(s2.selected[app.id]);
      let stateCls = '';
      if (s2.quizPassed) {
        stateCls = app.isFree ? 'th4-app-option--correct' : '';
      }
      return `
        <button type="button" class="th4-app-option ${stateCls}" data-s2-card="${app.id}" aria-pressed="${picked ? 'true' : 'false'}" ${s2.quizPassed ? 'disabled' : ''}>
          <div class="th4-app-option__icon">${Art.appIcon(app.icon)}</div>
          <div>
            <div class="th4-app-option__title">${app.id}. ${escapeHtml(app.name)}</div>
            <div style="font-size:0.85rem;color:var(--th4-text-secondary)">${escapeHtml(app.category)} · ${escapeHtml(app.stars)}</div>
            <span class="th4-app-option__price">${escapeHtml(app.priceLabel)}</span>
          </div>
        </button>
      `;
    }).join('');

    const target = getTypingTarget();
    const typed = s2.typed;
    const promptSpans = target.split('').map((ch, idx) => {
      if (idx < typed.length) {
        const ok = typed[idx] === ch;
        return `<span class="${ok ? 'th4-char--ok' : 'th4-char--err'}">${escapeHtml(ch)}</span>`;
      }
      if (idx === typed.length && !s2.done) {
        return `<span class="th4-char--cur">${escapeHtml(ch)}</span>`;
      }
      return `<span>${escapeHtml(ch)}</span>`;
    }).join('');
    const nextChar = s2.done ? '' : (target[typed.length] || '');

    return `
      <div class="th4-stage-header">
        <div>
          <span class="th4-badge th4-badge--brand">Trạm 2 · Luyện tập nhanh & Thử thách Gõ phím</span>
          <h1 class="th4-stage-title">Siêu thị Miễn phí & Luyện gõ phím</h1>
        </div>
        <button type="button" class="th4-btn th4-btn--secondary" data-nav="home">← Về Bản đồ</button>
      </div>

      <div class="th4-subtabs" role="tablist" aria-label="Hai phần của Trạm 2">
        <button type="button" class="th4-btn ${s2.tab === 'quiz' ? 'th4-btn--primary' : 'th4-btn--secondary'}" data-s2-tab="quiz">
          ${s2.quizPassed ? '✓ ' : ''}Phần A: Chọn phần mềm miễn phí (Slide 6)
        </button>
        <button type="button" class="th4-btn ${s2.tab === 'typing' ? 'th4-btn--primary' : 'th4-btn--secondary'}" data-s2-tab="typing">
          ${s2.done ? '✓ ' : ''}Phần B: Mini-game Luyện gõ phím (Slide 7)
        </button>
      </div>

      ${s2.tab === 'quiz' ? `
        <section class="th4-panel" aria-labelledby="s2-quiz-h">
          <h2 id="s2-quiz-h" style="margin-bottom:var(--th4-space-2)">Những phần mềm nào sau đây là miễn phí?</h2>
          <p style="color:var(--th4-text-secondary);margin-bottom:var(--th4-space-4)">Bấm chọn <strong>tất cả</strong> thẻ phần mềm miễn phí rồi nhấn Kiểm tra đáp án.</p>
          <div class="th4-app-grid">${quizCards}</div>
          <div class="th4-row" style="margin-top:var(--th4-space-5)">
            ${!s2.quizPassed ? `<button type="button" class="th4-btn th4-btn--primary" id="s2-check-btn">Kiểm tra đáp án</button>` : `
              <button type="button" class="th4-btn th4-btn--primary" data-s2-tab="typing">⌨️ Chơi tiếp Phần B: Luyện gõ phím (+1 sao thưởng) →</button>
              <button type="button" class="th4-btn th4-btn--secondary" data-nav="stage-3">Sang Trạm 3 →</button>
            `}
          </div>
          ${s2.quizFeedback ? `<div class="th4-feedback th4-feedback--${s2.quizFeedback.type}" role="status">${escapeHtml(s2.quizFeedback.text)}</div>` : ''}
        </section>
      ` : `
        <section class="th4-panel" aria-labelledby="s2-type-h">
          <div class="th4-picture-card" style="max-width:680px;margin:0 auto var(--th4-space-4)">
            <img src="assets/img/typing-hero.jpg" alt="Minh họa bạn nhỏ đang luyện gõ phím cùng chú Robot" width="680" height="340" loading="lazy">
          </div>

          <div class="th4-row" style="justify-content:space-between;margin-bottom:var(--th4-space-4)">
            <div>
              <h2 id="s2-type-h">Mini-game Luyện gõ phím</h2>
              <p style="color:var(--th4-text-secondary)">Gõ chính xác câu mẫu bên dưới. Bàn phím sẽ phát sáng gợi ý phím tiếp theo!</p>
            </div>
            <div class="th4-row">
              <button type="button" class="th4-chip-btn" data-typing-mode="vi" ${s2.typingMode === 'vi' ? 'aria-current="page"' : ''}>Có dấu tiếng Việt</button>
              <button type="button" class="th4-chip-btn" data-typing-mode="plain" ${s2.typingMode === 'plain' ? 'aria-current="page"' : ''}>Không dấu (Dễ)</button>
            </div>
          </div>

          <div class="th4-typing-stats">
            <div class="th4-stat-card">
              <div class="th4-stat-card__label">⏱️ Thời gian</div>
              <div class="th4-stat-card__value" id="th4-type-time">${s2.elapsed} giây</div>
            </div>
            <div class="th4-stat-card">
              <div class="th4-stat-card__label">🎯 Độ chính xác</div>
              <div class="th4-stat-card__value" id="th4-type-acc">${s2.acc}%</div>
            </div>
            <div class="th4-stat-card">
              <div class="th4-stat-card__label">⚡ Tốc độ</div>
              <div class="th4-stat-card__value" id="th4-type-wpm">${s2.wpm} từ/phút</div>
            </div>
          </div>

          <div class="th4-typing-prompt" aria-label="Đoạn văn mẫu cần gõ">${promptSpans}</div>

          <label for="th4-typing-input" class="th4-sr-only">Ô gõ đoạn văn</label>
          <input id="th4-typing-input" class="th4-typing-input" type="text" autocomplete="off" autocorrect="off" spellcheck="false"
            placeholder="Bắt đầu gõ vào đây..." value="${escapeHtml(s2.typed)}" ${s2.done ? 'disabled' : ''}>

          ${renderKeyboard(nextChar)}

          ${s2.done ? `
            <div class="th4-feedback th4-feedback--success" role="status">
              🎉 Tuyệt vời! Em đã hoàn thành bài gõ phím với độ chính xác ${s2.acc}% và tốc độ ${s2.wpm} từ/phút!
            </div>
            <div class="th4-row" style="margin-top:var(--th4-space-4)">
              ${s2.quizPassed
                ? `<button type="button" class="th4-btn th4-btn--primary" data-nav="stage-3">Đi tiếp sang Trạm 3 →</button>`
                : `<button type="button" class="th4-btn th4-btn--primary" data-s2-tab="quiz">← Quay lại hoàn thành Phần A</button>`}
              <button type="button" class="th4-btn th4-btn--secondary" id="s2-reset-typing">↺ Gõ lại cho nhanh hơn</button>
            </div>
          ` : `
            <div class="th4-row" style="margin-top:var(--th4-space-4)">
              <button type="button" class="th4-btn th4-btn--secondary" id="s2-reset-typing">↺ Làm mới</button>
              ${s2.quizPassed ? `<button type="button" class="th4-btn th4-btn--primary" data-nav="stage-3">Bỏ qua & Sang Trạm 3 →</button>` : ''}
            </div>
          `}
        </section>
      `}
    `;
  }

  /* ==================== STAGE 3: COMIC, LAN SCENARIO & 4 REASONS (SLIDES 8-11) ==================== */
  function renderStage3() {
    const s3 = runtime.s3;
    const comicTurns = Data.STAGE3_COMIC.slice(0, s3.comicCount).map(turn => `
      <div class="th4-bubble-row ${turn.side === 'right' ? 'th4-bubble-row--right' : ''}">
        <div class="th4-bubble-avatar">${Art.AVATARS[turn.avatar].svg}</div>
        <div class="th4-bubble th4-bubble--${turn.tone}">
          <div class="th4-bubble__name">${escapeHtml(turn.speaker)}</div>
          <p>${escapeHtml(turn.text)}</p>
        </div>
      </div>
    `).join('');

    const comicDone = s3.comicCount >= Data.STAGE3_COMIC.length;

    const adviceHtml = Data.STAGE3_LAN.adviceOptions.map(opt => {
      const cls = s3.lanAdviceSolved && opt.correct ? 'th4-choice-btn--correct' : '';
      return `
        <button type="button" class="th4-choice-btn ${cls}" data-s3-advice="${opt.id}" ${s3.lanAdviceSolved ? 'disabled' : ''}>
          <span class="th4-choice-key">${opt.id.toUpperCase()}</span>
          <span>${escapeHtml(opt.text)}</span>
        </button>
      `;
    }).join('');

    const risksHtml = Data.STAGE3_LAN.riskOptions.map(opt => {
      const picked = Boolean(s3.lanRisksSelected[opt.id]);
      let cls = picked ? 'th4-choice-btn--selected' : '';
      if (s3.lanRisksSolved) {
        cls = opt.isRisk ? 'th4-choice-btn--correct' : '';
      }
      return `
        <button type="button" class="th4-choice-btn ${cls}" data-s3-risk="${opt.id}" aria-pressed="${picked ? 'true' : 'false'}" ${s3.lanRisksSolved ? 'disabled' : ''}>
          <span class="th4-choice-key">${picked ? '✓' : '+'}</span>
          <span>${escapeHtml(opt.text)}</span>
        </button>
      `;
    }).join('');

    const reasonsCount = Object.keys(s3.revealedReasons).length;
    const reasonsHtml = Data.STAGE3_REASONS.map(r => {
      const open = Boolean(s3.revealedReasons[r.num]);
      return `
        <button type="button" class="th4-reason-card ${open ? 'th4-reason-card--revealed' : ''}" data-s3-reason="${r.num}" aria-expanded="${open ? 'true' : 'false'}">
          <span class="th4-reason-num">${open ? '🛡️' : r.num}</span>
          <h3 style="font-size:1.1rem;margin-bottom:6px">${open ? escapeHtml(r.num + '. ' + r.title) : 'Bấm để mở khóa lí do ' + r.num}</h3>
          <p style="font-size:0.94rem;color:var(--th4-text-secondary)">
            ${open ? escapeHtml(r.text) : 'Chiếc khiên bảo vệ bản quyền đang ẩn giấu một lí do quan trọng...'}
          </p>
        </button>
      `;
    }).join('');

    const stage3AllDone = comicDone && s3.lanAdviceSolved && s3.lanRisksSolved && reasonsCount === 4;

    return `
      <div class="th4-stage-header">
        <div>
          <span class="th4-badge th4-badge--brand">Trạm 3 · Sử dụng phần mềm có bản quyền</span>
          <h1 class="th4-stage-title">Rạp phim Đạo đức số & Cố vấn nhí</h1>
        </div>
        <button type="button" class="th4-btn th4-btn--secondary" data-nav="home">← Về Bản đồ</button>
      </div>

      <div class="th4-stack">
        <!-- Part A: Comic -->
        <section class="th4-panel" aria-labelledby="s3-comic-h">
          <div class="th4-row" style="justify-content:space-between;margin-bottom:var(--th4-space-4)">
            <h2 id="s3-comic-h">Phần A: Câu chuyện của Khoa, An và Minh (Slide 9)</h2>
            <span class="th4-badge ${comicDone ? 'th4-badge--success' : 'th4-badge--brand'}">${s3.comicCount} / ${Data.STAGE3_COMIC.length} lời thoại</span>
          </div>
          <div class="th4-picture-card" style="max-width:740px;margin:0 auto var(--th4-space-5)">
            <img src="assets/img/comic-khoa-an-minh.jpg" alt="Truyện tranh Khoa, An và Minh thảo luận về phần mềm bản quyền" width="740" height="416" loading="lazy">
          </div>
          <div class="th4-comic-feed">${comicTurns}</div>
          ${!comicDone ? `
            <div class="th4-row">
              <button type="button" class="th4-btn th4-btn--primary" id="s3-next-comic">💬 Xem lời thoại tiếp theo</button>
              <button type="button" class="th4-btn th4-btn--secondary" id="s3-all-comic">Hiện toàn bộ hội thoại</button>
            </div>
          ` : `<div class="th4-feedback th4-feedback--success">✓ Em đã nắm được vì sao không được dùng phần mềm bẻ khóa trái phép!</div>`}
        </section>

        <!-- Part B: Lan's Scenario -->
        <section class="th4-panel" aria-labelledby="s3-lan-h">
          <span class="th4-badge th4-badge--warning" style="margin-bottom:var(--th4-space-2)">Tình huống thảo luận (Slide 8)</span>
          <h2 id="s3-lan-h" style="margin-bottom:var(--th4-space-2)">Phần B: Cố vấn nhí cho bạn Lan</h2>
          <p style="background:var(--th4-surface-subtle);border:2px solid var(--th4-border-subtle);padding:var(--th4-space-4);border-radius:var(--th4-radius-md);font-weight:700;margin-bottom:var(--th4-space-4)">
            📖 ${escapeHtml(Data.STAGE3_LAN.story)}
          </p>

          <h3 style="margin-bottom:var(--th4-space-2)">${escapeHtml(Data.STAGE3_LAN.adviceQuestion)}</h3>
          <div class="th4-choice-list">${adviceHtml}</div>
          ${s3.lanAdviceFeedback ? `<div class="th4-feedback th4-feedback--${s3.lanAdviceFeedback.type}" role="status">${escapeHtml(s3.lanAdviceFeedback.text)}</div>` : ''}

          <h3 style="margin-top:var(--th4-space-6);margin-bottom:var(--th4-space-2)">${escapeHtml(Data.STAGE3_LAN.riskQuestion)}</h3>
          <div class="th4-choice-list">${risksHtml}</div>
          ${!s3.lanRisksSolved ? `
            <div class="th4-row" style="margin-top:var(--th4-space-4)">
              <button type="button" class="th4-btn th4-btn--primary" id="s3-check-risks">Kiểm tra các tác hại</button>
            </div>
          ` : ''}
          ${s3.lanRisksFeedback ? `<div class="th4-feedback th4-feedback--${s3.lanRisksFeedback.type}" role="status">${escapeHtml(s3.lanRisksFeedback.text)}</div>` : ''}
        </section>

        <!-- Part C: 4 Reasons -->
        <section class="th4-panel" aria-labelledby="s3-reasons-h">
          <div class="th4-row" style="justify-content:space-between">
            <h2 id="s3-reasons-h">Phần C: Mở khóa 4 lí do nên sử dụng phần mềm có bản quyền (Slide 10)</h2>
            <span class="th4-badge ${reasonsCount === 4 ? 'th4-badge--success' : 'th4-badge--brand'}">${reasonsCount} / 4 khiên</span>
          </div>
          <div class="th4-reasons-grid">${reasonsHtml}</div>

          ${stage3AllDone ? `
            <div class="th4-memory-box">
              <p class="th4-memory-box__eyebrow">💡 Ghi nhớ 2 (Slide 11)</p>
              <p class="th4-memory-box__text">Chỉ được sử dụng phần mềm có bản quyền.</p>
            </div>
            <div class="th4-row" style="margin-top:var(--th4-space-5)">
              <button type="button" class="th4-btn th4-btn--primary" data-nav="stage-4">🏫 Vào Đại chiến: Cùng Bạn Đến Trường →</button>
            </div>
          ` : `
            <p style="margin-top:var(--th4-space-4);color:var(--th4-text-secondary);font-weight:700">
              Hoàn thành cả Phần A, Phần B và mở hết 4 chiếc khiên ở Phần C để mở khóa Ghi nhớ 2 và Trạm 4 nhé!
            </p>
          `}
        </section>
      </div>
    `;
  }

  /* ==================== STAGE 4: CÙNG BẠN ĐẾN TRƯỜNG (SLIDES 12-18) ==================== */
  function renderStage4() {
    const s4 = runtime.s4;
    const total = Data.STAGE4_OBSTACLES.length;
    const finished = s4.step >= total;
    const walkerPositions = [6, 25, 44, 62, 76];
    const obstaclePositions = [20, 39, 58, 74];
    const walkerLeft = walkerPositions[Math.min(s4.step, 4)];
    const avatarSvg = Art.AVATARS[state.avatar].svg;

    const obstaclesHtml = Data.STAGE4_OBSTACLES.map((ob, idx) => `
      <div class="th4-obstacle-slot ${s4.cleared[idx] ? 'th4-obstacle-slot--cleared' : ''}" style="left:${obstaclePositions[idx]}%">
        ${Art.obstacleSvg(ob.obstacleType)}
      </div>
    `).join('');

    let cardHtml = '';
    if (!finished) {
      const q = Data.STAGE4_OBSTACLES[s4.step];
      const optionsHtml = q.options.map(opt => {
        let cls = '';
        if (s4.answeredCorrect && opt.correct) cls = 'th4-choice-btn--correct';
        else if (s4.wrongChoice === opt.key) cls = 'th4-choice-btn--wrong';
        return `
          <button type="button" class="th4-choice-btn ${cls}" data-s4-opt="${opt.key}" ${s4.answeredCorrect ? 'disabled' : ''}>
            <span class="th4-choice-key">${opt.key}</span>
            <span>${escapeHtml(opt.text)}</span>
          </button>
        `;
      }).join('');

      cardHtml = `
        <section class="th4-panel" aria-labelledby="s4-q-title">
          <div class="th4-row" style="justify-content:space-between;margin-bottom:var(--th4-space-2)">
            <span class="th4-badge th4-badge--brand">${escapeHtml(q.obstacleName)}</span>
            <span style="font-weight:800;color:var(--th4-text-secondary)">Chướng ngại vật ${s4.step + 1} / ${total}</span>
          </div>
          <h2 id="s4-q-title">${escapeHtml(q.question)}</h2>
          <div class="th4-choice-list">${optionsHtml}</div>
          ${s4.feedback ? `<div class="th4-feedback th4-feedback--${s4.feedback.type}" role="status">${escapeHtml(s4.feedback.text)}</div>` : ''}
          ${s4.answeredCorrect ? `
            <div class="th4-row" style="margin-top:var(--th4-space-4)">
              <button type="button" class="th4-btn th4-btn--success" id="s4-advance-btn">
                ${s4.step === total - 1 ? '🏫 Bước vào Cổng Trường!' : '🚶 Dọn chướng ngại vật & Đi tiếp →'}
              </button>
            </div>
          ` : ''}
        </section>
      `;
    } else {
      const earned = state.stars[4] || 4;
      cardHtml = `
        <section class="th4-panel" style="text-align:center">
          <div class="th4-trophy-wrap">${Art.trophySvg()}</div>
          <span class="th4-badge th4-badge--success">🎉 VỀ ĐÍCH AN TOÀN!</span>
          <h2 style="font-size:2rem;margin:var(--th4-space-3) 0">Chúc mừng ${escapeHtml(Art.AVATARS[state.avatar].name)} đã đến Trường Tiểu học!</h2>
          <div class="th4-station-stars" style="justify-content:center;margin-bottom:var(--th4-space-3)">
            ${Array.from({ length: 4 }, (_, i) => Art.starSvg(i < earned)).join('')}
          </div>
          <p style="color:var(--th4-text-secondary);max-width:56ch;margin:0 auto var(--th4-space-5)">
            Em đã vượt qua trọn vẹn cả 4 chướng ngại vật của mini-game <strong>Cùng Bạn Đến Trường</strong> và nắm vững kiến thức Tin học 4 Bài 6!
          </p>
          <div class="th4-row" style="justify-content:center">
            <button type="button" class="th4-btn th4-btn--primary" data-nav="stage-5">🏆 Nhận Giấy chứng nhận Công dân số nhí →</button>
            <button type="button" class="th4-btn th4-btn--secondary" id="s4-replay-btn">↺ Chơi lại Cùng Bạn Đến Trường</button>
          </div>
        </section>
      `;
    }

    return `
      <div class="th4-stage-header">
        <div>
          <span class="th4-badge th4-badge--brand">Trạm 4 · Mini-game Đường tới trường (Slide 12 đến 18)</span>
          <h1 class="th4-stage-title">Cùng Bạn Đến Trường</h1>
        </div>
        <button type="button" class="th4-btn th4-btn--secondary" data-nav="home">← Về Bản đồ</button>
      </div>

      <div class="th4-road-scene" aria-label="Sân chơi Cùng Bạn Đến Trường: nhân vật đang ở chặng ${Math.min(s4.step + 1, 4)} trên 4">
        <div class="th4-scene-sun">${Art.sunSvg()}</div>
        ${finished ? '<div class="th4-scene-rainbow" aria-hidden="true"></div>' : ''}
        <div class="th4-cloud" style="left:16%"></div>
        <div class="th4-cloud" style="left:45%;top:28px;transform:scale(0.85)"></div>
        <div class="th4-cloud" style="left:70%;top:14px;transform:scale(0.75)"></div>
        <div class="th4-scene-tree" style="left:3%">${Art.treeSvg()}</div>
        <div class="th4-scene-tree" style="left:32%;animation-delay:0.8s">${Art.treeSvg()}</div>
        <div class="th4-scene-tree" style="left:65%;animation-delay:1.5s">${Art.treeSvg()}</div>
        <div class="th4-road-curb"></div>
        <div class="th4-road-dashes"></div>
        <div class="th4-school-goal">${Art.schoolBuildingSvg()}</div>
        ${obstaclesHtml}
        <div class="th4-walker ${s4.hopping ? 'th4-walker--bounce' : ''}" style="left:${walkerLeft}%">${avatarSvg}</div>
      </div>

      ${cardHtml}
    `;
  }

  /* ==================== STAGE 5: CERTIFICATE & SUMMARY (SLIDES 18-19) ==================== */
  function renderStage5() {
    const earnedTotal = totalStars();
    const displayName = state.studentName.trim() || 'Học sinh Lớp 4 Xuất Sắc';
    const today = new Date().toLocaleDateString('vi-VN');
    const earnedBadges = Data.STATIONS.filter(st => st.id === 5 || state.completed[st.id]).map(st => `
      <span class="th4-badge th4-badge--success">🏅 ${escapeHtml(st.badge)}</span>
    `).join('');

    return `
      <div class="th4-stage-header th4-no-print">
        <div>
          <span class="th4-badge th4-badge--warning">Trạm 5 · Tổng kết & Trao thưởng</span>
          <h1 class="th4-stage-title">Bảng vàng Công dân số nhí</h1>
        </div>
        <button type="button" class="th4-btn th4-btn--secondary" data-nav="home">← Về Bản đồ</button>
      </div>

      <div class="th4-panel th4-no-print" style="max-width:780px;margin:0 auto var(--th4-space-5)">
        <label for="th4-student-name" style="display:block;font-weight:800;margin-bottom:var(--th4-space-2)">
          Nhập họ và tên của em để hiển thị trên Giấy chứng nhận (chỉ lưu trên máy, không gửi lên mạng):
        </label>
        <div class="th4-row">
          <input id="th4-student-name" class="th4-typing-input" style="margin-bottom:0;flex:1;min-width:220px" type="text" maxlength="48"
            placeholder="Ví dụ: Nguyễn Minh Anh · Lớp 4A" value="${escapeHtml(state.studentName)}">
          <button type="button" class="th4-btn th4-btn--primary" id="th4-print-cert">🖨️ In / Lưu PDF Chứng nhận</button>
        </div>
      </div>

      <article class="th4-cert" aria-labelledby="cert-title">
        <div class="th4-trophy-wrap">${Art.trophySvg()}</div>
        <span class="th4-badge th4-badge--brand">Tin học 4 · Bài 6: Sử dụng phần mềm khi được phép</span>
        <h2 id="cert-title" style="font-size:clamp(1.6rem,3vw,2.2rem);margin-top:var(--th4-space-3)">GIẤY CHỨNG NHẬN CÔNG DÂN SỐ NHÍ</h2>
        <p style="color:var(--th4-text-secondary);margin-top:var(--th4-space-2)">Chứng nhận em</p>
        <div class="th4-cert__student" id="th4-cert-name-preview">${escapeHtml(displayName)}</div>
        <p style="max-width:54ch;margin:0 auto;font-weight:700">
          Đã hoàn thành xuất sắc hành trình học và chơi <strong>Phiêu Lưu Tin Học 4: Cùng Bạn Đến Trường</strong>, nắm vững kỹ năng phân biệt phần mềm miễn phí và cam kết chỉ sử dụng phần mềm có bản quyền.
        </p>

        <div class="th4-row" style="justify-content:center;margin-top:var(--th4-space-5)">
          <span class="th4-star-pill">${Art.starSvg(true)} Thành tích: ${earnedTotal} / 13 sao</span>
        </div>

        <div class="th4-badges-row">${earnedBadges}</div>

        <div class="th4-kids-banner" style="margin-top:var(--th4-space-4)">
          <img src="assets/img/kids-jump.png" alt="Các bạn nhỏ nhảy mừng chiến thắng" width="440" height="218">
        </div>

        <p style="font-size:0.9rem;color:var(--th4-text-secondary);margin-top:var(--th4-space-4)">
          Ngày cấp: ${today} · Tạm biệt và hẹn gặp lại ở bài học Tin học tiếp theo!
        </p>
      </article>

      <div class="th4-row th4-no-print" style="justify-content:center;margin-top:var(--th4-space-6)">
        <button type="button" class="th4-btn th4-btn--primary" data-nav="home">🗺️ Quay lại Bản đồ Phiêu lưu</button>
        <button type="button" class="th4-btn th4-btn--secondary" id="th4-reset-all">↺ Chơi lại từ đầu (Đặt lại sao)</button>
      </div>
    `;
  }

  /* ==================== STAGE INTERACTION LOGIC ==================== */
  function handleStage1Pick(pick, triggerEl) {
    const s1 = runtime.s1;
    const app = Data.STAGE1_APPS[s1.index];
    if (!app || s1.awaitingNext) return;
    const correct = (pick === 'free' && app.isFree) || (pick === 'paid' && !app.isFree);
    if (correct) {
      Audio.correct();
      FX.burstFromElement(triggerEl, 18);
      const r = triggerEl && triggerEl.getBoundingClientRect ? triggerEl.getBoundingClientRect() : null;
      FX.floatText(r ? r.left + r.width / 2 : null, r ? r.top : null, 'Chính xác! ✨');
      if (app.isFree) s1.freeList.push(app);
      else s1.paidList.push(app);
      s1.feedback = { type: 'success', text: `Chính xác! ${app.explain}` };
      s1.awaitingNext = true;
      s1.wrongPulse = false;
      setMascot('cheer', pickRandom(CHEER_LINES));
      announce(`Đúng rồi! ${app.name}`);
    } else {
      Audio.wrong();
      s1.mistakes += 1;
      s1.wrongPulse = true;
      s1.feedback = { type: 'error', text: `Chưa đúng rồi! Hãy nhìn kỹ dòng giá "${app.priceLabel}" ở trên thẻ nhé.` };
      setMascot('encourage', pickRandom(ENCOURAGE_LINES));
      announce('Chưa chính xác, thử lại nhé.');
    }
    render();
  }

  function advanceStage1() {
    const s1 = runtime.s1;
    Audio.click();
    s1.index += 1;
    s1.awaitingNext = false;
    s1.wrongPulse = false;
    s1.feedback = null;
    if (s1.index >= Data.STAGE1_APPS.length) {
      const earned = s1.mistakes === 0 ? 3 : s1.mistakes <= 2 ? 2 : 1;
      state.stars[1] = Math.max(state.stars[1] || 0, earned);
      state.completed[1] = true;
      saveState();
      Audio.unlock();
      FX.confetti(40);
      FX.pulseStars();
      setMascot('cheer', `Quá siêu! Em mở khóa Ghi nhớ 1 và nhận ${earned} sao! 🌟`);
      announce('Hoàn thành Trạm 1!');
    }
    render();
  }

  function checkStage2Quiz(triggerEl) {
    const s2 = runtime.s2;
    const pickedIds = Object.keys(s2.selected).filter(k => s2.selected[k]).sort().join(',');
    if (pickedIds === 'A,D') {
      Audio.unlock();
      FX.burstFromElement(triggerEl, 20);
      FX.confetti(34);
      FX.pulseStars();
      s2.quizPassed = true;
      s2.quizFeedback = {
        type: 'success',
        text: 'Chính xác tuyệt đối! Unikey (A) và Kids Games Learning Science (D) ghi "Miễn phí". Fast Math for Kids (43.900 đ) và TUX PAINT trên Microsoft Store (53.900 đ trong ảnh SGK) là bản có trả phí.'
      };
      const earned = s2.done ? 3 : 2;
      state.stars[2] = Math.max(state.stars[2] || 0, earned);
      state.completed[2] = true;
      saveState();
      setMascot('cheer', 'Mắt tinh tuyệt vời! Thử thêm mini-game Luyện gõ phím nha! ⌨️');
    } else {
      Audio.wrong();
      s2.quizFeedback = {
        type: 'error',
        text: 'Chưa chính xác! Hãy quan sát thật kỹ chữ "Miễn phí" ở từng thẻ (gợi ý: có đúng 2 phần mềm miễn phí nhé!).'
      };
      setMascot('encourage', 'Gợi ý từ Bíp-Bíp: Có đúng 2 ứng dụng ghi chữ Miễn phí nhé!');
    }
    render();
  }

  function updateTypingMetrics() {
    const s2 = runtime.s2;
    const target = getTypingTarget();
    const typed = s2.typed;
    let correctChars = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === target[i]) correctChars++;
    }
    s2.acc = typed.length === 0 ? 100 : Math.round((correctChars / typed.length) * 100);
    if (s2.startTime) {
      s2.elapsed = Math.max(1, Math.round((Date.now() - s2.startTime) / 1000));
      const words = Math.max(1, typed.trim().split(/\s+/).filter(Boolean).length);
      s2.wpm = Math.round((words / s2.elapsed) * 60);
    }
  }

  function completeStage3IfReady() {
    const s3 = runtime.s3;
    if (s3.comicCount >= Data.STAGE3_COMIC.length && s3.lanAdviceSolved && s3.lanRisksSolved && Object.keys(s3.revealedReasons).length === 4) {
      if (!state.completed[3]) {
        Audio.unlock();
        FX.confetti(42);
        FX.pulseStars();
        setMascot('cheer', 'Hiệp sĩ Bản quyền! Em đã mở khóa Trạm 4: Cùng Bạn Đến Trường! 🏫');
      }
      state.completed[3] = true;
      state.stars[3] = Math.max(state.stars[3] || 0, 3);
      saveState();
    }
  }

  function handleStage4Option(key, triggerEl) {
    const s4 = runtime.s4;
    if (s4.answeredCorrect) return;
    const q = Data.STAGE4_OBSTACLES[s4.step];
    const opt = q.options.find(o => o.key === key);
    if (!opt) return;

    if (opt.correct) {
      Audio.correct();
      FX.burstFromElement(triggerEl, 20);
      const r = triggerEl && triggerEl.getBoundingClientRect ? triggerEl.getBoundingClientRect() : null;
      FX.floatText(r ? r.left + r.width / 2 : null, r ? r.top : null, '+1 ★ Vượt chướng ngại vật!');
      s4.answeredCorrect = true;
      s4.wrongChoice = null;
      s4.cleared[s4.step] = true;
      s4.feedback = { type: 'success', text: q.correctFeedback };
      setMascot('cheer', pickRandom(CHEER_LINES));
      announce('Chính xác! Chướng ngại vật đã được dọn sạch.');
    } else {
      Audio.wrong();
      s4.wrongChoice = key;
      s4.mistakes += 1;
      s4.feedback = { type: 'error', text: q.wrongFeedback };
      setMascot('encourage', pickRandom(ENCOURAGE_LINES));
      announce('Chưa đúng, thử chọn lại nhé.');
    }
    render();
  }

  function advanceStage4() {
    const s4 = runtime.s4;
    s4.step += 1;
    s4.answeredCorrect = false;
    s4.wrongChoice = null;
    s4.feedback = null;
    s4.hopping = true;
    Audio.step();
    if (s4.step >= Data.STAGE4_OBSTACLES.length) {
      const earned = s4.mistakes === 0 ? 4 : s4.mistakes <= 2 ? 3 : 2;
      state.stars[4] = Math.max(state.stars[4] || 0, earned);
      state.completed[4] = true;
      saveState();
      setTimeout(() => {
        Audio.victory();
        FX.confetti(65);
        FX.pulseStars();
        setMascot('cheer', 'HOAN HÔ! Đã đến cổng Trường Tiểu học an toàn! 🏆🌈');
      }, 220);
      announce('Chúc mừng! Em đã đến cổng trường an toàn!');
    }
    render();
    setTimeout(() => {
      runtime.s4.hopping = false;
    }, 850);
  }

  /* ==================== RENDER & EVENT DELEGATION ==================== */
  function render(withStageTransition) {
    applyGlobalFlags();
    renderTopbar();
    const main = document.getElementById('th4-main');
    if (!main) return;

    let html = '';
    if (state.view === 'home') html = renderHome();
    else if (state.view === 'stage-1') html = renderStage1();
    else if (state.view === 'stage-2') html = renderStage2();
    else if (state.view === 'stage-3') html = renderStage3();
    else if (state.view === 'stage-4') html = renderStage4();
    else if (state.view === 'stage-5') html = renderStage5();
    else html = renderHome();

    main.innerHTML = withStageTransition ? `<div class="th4-stage-enter">${html}</div>` : html;
    bindInputListeners();
  }

  function bindInputListeners() {
    const typingInput = document.getElementById('th4-typing-input');
    if (typingInput && !runtime.s2.done) {
      typingInput.addEventListener('input', (e) => {
        const s2 = runtime.s2;
        Audio.keyPress();
        if (!s2.startTime && e.target.value.length > 0) {
          s2.startTime = Date.now();
          stopTypingTimer();
          s2.timerId = setInterval(() => {
            updateTypingMetrics();
            const tEl = document.getElementById('th4-type-time');
            const wEl = document.getElementById('th4-type-wpm');
            if (tEl) tEl.textContent = `${s2.elapsed} giây`;
            if (wEl) wEl.textContent = `${s2.wpm} từ/phút`;
          }, 500);
        }
        s2.typed = e.target.value;
        updateTypingMetrics();
        const target = getTypingTarget();
        if (s2.typed === target) {
          s2.done = true;
          stopTypingTimer();
          Audio.unlock();
          FX.confetti(44);
          FX.pulseStars();
          setMascot('cheer', `Gõ phím đỉnh quá! Đạt ${s2.wpm} từ/phút luôn! ⌨️🔥`);
          if (s2.quizPassed) {
            state.stars[2] = 3;
            state.completed[2] = true;
            saveState();
          }
          render();
          return;
        }
        const caret = typingInput.selectionStart;
        render();
        const nextInput = document.getElementById('th4-typing-input');
        if (nextInput) {
          nextInput.focus();
          try { nextInput.setSelectionRange(caret, caret); } catch (_) {}
        }
      });
    }

    const nameInput = document.getElementById('th4-student-name');
    if (nameInput) {
      nameInput.addEventListener('input', (e) => {
        state.studentName = e.target.value;
        saveState();
        const preview = document.getElementById('th4-cert-name-preview');
        if (preview) preview.textContent = state.studentName.trim() || 'Học sinh Lớp 4 Xuất Sắc';
      });
    }
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;

    if (btn.id === 'th4-mascot-btn') {
      Audio.correct();
      FX.burstFromElement(btn, 14);
      mascotQuoteIdx = (mascotQuoteIdx + 1) % IDLE_QUOTES.length;
      setMascot('cheer', IDLE_QUOTES[mascotQuoteIdx]);
      return;
    }

    if (btn.id === 'th4-brand-home') {
      Audio.click();
      navigate('home');
      return;
    }
    if (btn.id === 'th4-btn-mute') {
      state.muted = !state.muted;
      saveState();
      if (!state.muted) {
        Audio.setMuted(false);
        Audio.click();
      }
      renderTopbar();
      return;
    }
    if (btn.id === 'th4-btn-motion') {
      Audio.click();
      state.reducedMotion = !state.reducedMotion;
      saveState();
      applyGlobalFlags();
      renderTopbar();
      return;
    }
    if (btn.id === 'th4-btn-teacher') {
      Audio.click();
      state.teacherMode = !state.teacherMode;
      saveState();
      render();
      return;
    }
    if (btn.id === 'th4-btn-classroom') {
      Audio.click();
      state.classroomLarge = !state.classroomLarge;
      saveState();
      applyGlobalFlags();
      renderTopbar();
      return;
    }

    if (btn.dataset.nav) {
      Audio.click();
      navigate(btn.dataset.nav);
      return;
    }
    if (btn.dataset.avatar) {
      Audio.correct();
      FX.burstFromElement(btn, 12);
      state.avatar = btn.dataset.avatar;
      saveState();
      setMascot('cheer', `Chào ${Art.AVATARS[state.avatar].name}! Cùng lên đường thôi nào! 🎒`);
      render();
      return;
    }

    /* Stage 1 */
    if (btn.dataset.s1Pick) {
      handleStage1Pick(btn.dataset.s1Pick, btn);
      return;
    }
    if (btn.id === 's1-next-btn') {
      advanceStage1();
      return;
    }
    if (btn.id === 's1-replay-btn') {
      Audio.click();
      runtime.s1 = { index: 0, freeList: [], paidList: [], mistakes: 0, feedback: null, awaitingNext: false, wrongPulse: false };
      render();
      return;
    }

    /* Stage 2 */
    if (btn.dataset.s2Tab) {
      Audio.click();
      stopTypingTimer();
      runtime.s2.tab = btn.dataset.s2Tab;
      render();
      return;
    }
    if (btn.dataset.s2Card) {
      Audio.click();
      const id = btn.dataset.s2Card;
      runtime.s2.selected[id] = !runtime.s2.selected[id];
      runtime.s2.quizFeedback = null;
      render();
      return;
    }
    if (btn.id === 's2-check-btn') {
      checkStage2Quiz(btn);
      return;
    }
    if (btn.dataset.typingMode) {
      Audio.click();
      stopTypingTimer();
      runtime.s2.typingMode = btn.dataset.typingMode;
      runtime.s2.typed = '';
      runtime.s2.startTime = null;
      runtime.s2.done = false;
      runtime.s2.elapsed = 0;
      runtime.s2.wpm = 0;
      runtime.s2.acc = 100;
      render();
      return;
    }
    if (btn.id === 's2-reset-typing') {
      Audio.click();
      stopTypingTimer();
      runtime.s2.typed = '';
      runtime.s2.startTime = null;
      runtime.s2.done = false;
      runtime.s2.elapsed = 0;
      runtime.s2.wpm = 0;
      runtime.s2.acc = 100;
      render();
      const inp = document.getElementById('th4-typing-input');
      if (inp) inp.focus();
      return;
    }

    /* Stage 3 */
    if (btn.id === 's3-next-comic') {
      Audio.click();
      runtime.s3.comicCount = Math.min(Data.STAGE3_COMIC.length, runtime.s3.comicCount + 1);
      completeStage3IfReady();
      render();
      return;
    }
    if (btn.id === 's3-all-comic') {
      Audio.click();
      runtime.s3.comicCount = Data.STAGE3_COMIC.length;
      completeStage3IfReady();
      render();
      return;
    }
    if (btn.dataset.s3Advice) {
      const opt = Data.STAGE3_LAN.adviceOptions.find(o => o.id === btn.dataset.s3Advice);
      if (opt) {
        if (opt.correct) {
          Audio.correct();
          FX.burstFromElement(btn, 18);
          runtime.s3.lanAdviceSolved = true;
          runtime.s3.lanAdviceFeedback = { type: 'success', text: opt.feedback };
          setMascot('cheer', 'Lời khuyên cực kỳ văn minh và thông minh! 🌟');
          completeStage3IfReady();
        } else {
          Audio.wrong();
          runtime.s3.lanAdviceFeedback = { type: 'error', text: opt.feedback };
          setMascot('encourage', pickRandom(ENCOURAGE_LINES));
        }
        render();
      }
      return;
    }
    if (btn.dataset.s3Risk) {
      Audio.click();
      const id = btn.dataset.s3Risk;
      runtime.s3.lanRisksSelected[id] = !runtime.s3.lanRisksSelected[id];
      runtime.s3.lanRisksFeedback = null;
      render();
      return;
    }
    if (btn.id === 's3-check-risks') {
      const picked = Object.keys(runtime.s3.lanRisksSelected).filter(k => runtime.s3.lanRisksSelected[k]).sort().join(',');
      if (picked === 'r1,r2,r3') {
        Audio.correct();
        FX.burstFromElement(btn, 20);
        runtime.s3.lanRisksSolved = true;
        runtime.s3.lanRisksFeedback = { type: 'success', text: 'Chuẩn không cần chỉnh! Phần mềm bẻ khóa gây nhiễm virus, vi phạm pháp luật và không được nhà sản xuất hỗ trợ.' };
        setMascot('cheer', 'Nhận diện tác hại siêu chuẩn luôn! 🛡️');
        completeStage3IfReady();
      } else {
        Audio.wrong();
        runtime.s3.lanRisksFeedback = { type: 'error', text: 'Hãy kiểm tra lại nhé! Có đúng 3 tác hại thật và 1 câu bẫy không đúng sự thật.' };
        setMascot('encourage', 'Gợi ý: Chọn 3 tác hại xấu, bỏ qua câu nói sai sự thật nhé!');
      }
      render();
      return;
    }
    if (btn.dataset.s3Reason) {
      Audio.correct();
      FX.burstFromElement(btn, 14);
      runtime.s3.revealedReasons[btn.dataset.s3Reason] = true;
      completeStage3IfReady();
      render();
      return;
    }

    /* Stage 4 */
    if (btn.dataset.s4Opt) {
      handleStage4Option(btn.dataset.s4Opt, btn);
      return;
    }
    if (btn.id === 's4-advance-btn') {
      advanceStage4();
      return;
    }
    if (btn.id === 's4-replay-btn') {
      Audio.click();
      runtime.s4 = { step: 0, cleared: [false, false, false, false], answeredCorrect: false, wrongChoice: null, feedback: null, mistakes: 0, hopping: false };
      render();
      return;
    }

    /* Stage 5 */
    if (btn.id === 'th4-print-cert') {
      Audio.click();
      window.print();
      return;
    }
    if (btn.id === 'th4-reset-all') {
      Audio.click();
      localStorage.removeItem(STORAGE_KEY);
      state = loadState();
      runtime.s1 = { index: 0, freeList: [], paidList: [], mistakes: 0, feedback: null, awaitingNext: false, wrongPulse: false };
      runtime.s2 = { tab: 'quiz', selected: {}, quizPassed: false, quizFeedback: null, typingMode: 'vi', typed: '', startTime: null, done: false, wpm: 0, acc: 100, elapsed: 0, timerId: null };
      runtime.s3 = { comicCount: 1, lanAdviceSolved: false, lanAdviceFeedback: null, lanRisksSelected: {}, lanRisksSolved: false, lanRisksFeedback: null, revealedReasons: {} };
      runtime.s4 = { step: 0, cleared: [false, false, false, false], answeredCorrect: false, wrongChoice: null, feedback: null, mistakes: 0, hopping: false };
      setMascot('happy', 'Đặt lại hành trình rồi! Cùng phiêu lưu lại từ đầu nhé! 🚀');
      render(true);
    }
  });

  /* Keyboard shortcuts for quick classroom / accessibility play */
  document.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (state.view === 'stage-1' && runtime.s1.awaitingNext && e.key === 'Enter') {
      e.preventDefault();
      advanceStage1();
    }
    if (state.view === 'stage-4') {
      if (runtime.s4.answeredCorrect && e.key === 'Enter') {
        e.preventDefault();
        advanceStage4();
      } else if (!runtime.s4.answeredCorrect && ['1','2','3','4'].includes(e.key)) {
        const keys = ['A','B','C','D'];
        handleStage4Option(keys[Number(e.key) - 1], null);
      }
    }
  });

  initAmbientDecor();
  render(true);
})();
