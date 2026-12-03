(function () {
  'use strict';

  const STORAGE_KEY = 'mbti_16typemind_progress_v2';
  const BUCKET_STORAGE_KEY = 'mindlevel_buckets_v1';
  const WAITLIST_STORAGE_KEY = 'mindlevel_waitlist_v1';
  const STAGE_NAMES = {
    1: '단일 문항',
    2: '묘사 문항',
    3: '상황 문항'
  };

  const KW_PALETTE = [
    { bg: '#f2edff', color: '#6b4ee0' },
    { bg: '#eef5ff', color: '#2b66bd' },
    { bg: '#fff3e8', color: '#d96412' },
    { bg: '#ebfbf2', color: '#0d8a55' },
    { bg: '#fff0f6', color: '#c43b7c' }
  ];

  const state = {
    selectedVersion: '200',
    questions: [],
    currentIndex: 0,
    answers: {},
    startedAt: null,
    isAdvancing: false,
    lastResult: null,
    activeBucketTrack: 'all',
    selectedTargetCode: null
  };

  const views = {
    landing: document.getElementById('view-landing'),
    quiz: document.getElementById('view-quiz'),
    generating: document.getElementById('view-generating'),
    result: document.getElementById('view-result')
  };

  const els = {
    resumeBanner: document.getElementById('resume-banner'),
    resumeBannerMeta: document.getElementById('resume-banner-meta'),
    btnDismissResume: document.getElementById('btn-dismiss-resume'),
    btnResumeQuiz: document.getElementById('btn-resume-quiz'),
    heroSubtitle: document.getElementById('hero-subtitle'),
    heroCtaAnchor: document.getElementById('hero-cta-anchor'),
    stickyCta: document.getElementById('sticky-cta'),
    btnStartHero: document.getElementById('btn-start-hero'),
    btnStartSticky: document.getElementById('btn-start-sticky'),
    versionCards: Array.from(document.querySelectorAll('.version-card')),
    landingTypesGrid: document.getElementById('landing-types-grid'),
    landingRoadmapGrid: document.getElementById('landing-roadmap-grid'),
    landingWaitlistForm: document.getElementById('landing-waitlist-form'),
    landingWaitlistEmail: document.getElementById('landing-waitlist-email'),
    landingWaitlistStatus: document.getElementById('landing-waitlist-status'),

    // Quiz
    btnQuizHome: document.getElementById('btn-quiz-home'),
    quizVersionPill: document.getElementById('quiz-version-pill'),
    stepperItems: Array.from(document.querySelectorAll('.stepper__item')),
    stageCounts: {
      1: document.getElementById('stage-count-1'),
      2: document.getElementById('stage-count-2'),
      3: document.getElementById('stage-count-3')
    },
    quizProgressLabel: document.getElementById('quiz-progress-label'),
    quizProgressPercent: document.getElementById('quiz-progress-percent'),
    quizProgressbar: document.getElementById('quiz-progressbar'),
    quizProgressFill: document.getElementById('quiz-progress-fill'),
    questionCard: document.getElementById('question-card'),
    questionStageTag: document.getElementById('question-stage-tag'),
    questionAxisPill: document.getElementById('question-axis-pill'),
    questionGraphic: document.getElementById('question-graphic'),
    questionPrompt: document.getElementById('question-prompt'),
    choiceBtnA: document.getElementById('choice-btn-a'),
    choiceBtnB: document.getElementById('choice-btn-b'),
    choiceTextA: document.getElementById('choice-text-a'),
    choiceTextB: document.getElementById('choice-text-b'),
    btnPrevQuestion: document.getElementById('btn-prev-question'),
    btnSubmitQuiz: document.getElementById('btn-submit-quiz'),

    // Generating
    genWheelSvg: document.getElementById('gen-wheel-svg'),
    genProgressFill: document.getElementById('gen-progress-fill'),
    genProgressPct: document.getElementById('gen-progress-pct'),
    genSteps: Array.from(document.querySelectorAll('.gen-step')),

    // Result
    btnResultHome: document.getElementById('btn-result-home'),
    btnRetakeTop: document.getElementById('btn-retake-top'),
    btnRetakeBottom: document.getElementById('btn-retake-bottom'),
    btnCopyLink: document.getElementById('btn-copy-link'),
    btnCopySummary: document.getElementById('btn-copy-summary'),
    reportCompletionLine: document.getElementById('report-completion-line'),
    reportAccuracy: document.getElementById('report-accuracy'),
    reportScoreGrid: document.getElementById('report-score-grid'),
    reportGeneratedAt: document.getElementById('report-generated-at'),
    resultCode: document.getElementById('result-code'),
    resultName: document.getElementById('result-name'),
    resultRarityTag: document.getElementById('result-rarity-tag'),
    resultRankTag: document.getElementById('result-rank-tag'),
    resultAvatar: document.getElementById('result-avatar'),
    resultTagline: document.getElementById('result-tagline'),
    resultRadarWrap: document.getElementById('result-radar-wrap'),
    resultDimensions: document.getElementById('result-dimensions'),
    resultLetters: document.getElementById('result-letters'),
    resultSummary: document.getElementById('result-summary'),
    resultRarityDonut: document.getElementById('result-rarity-donut'),
    resultRarityRank: document.getElementById('result-rarity-rank'),
    rarityTotal: document.getElementById('rarity-total'),
    rarityMale: document.getElementById('rarity-male'),
    rarityFemale: document.getElementById('rarity-female'),
    resultCelebrities: document.getElementById('result-celebrities'),
    resultKeywords: document.getElementById('result-keywords'),
    resultCoreTraits: document.getElementById('result-core-traits'),
    resultStrengths: document.getElementById('result-strengths'),
    resultWeaknesses: document.getElementById('result-weaknesses'),
    resultGrowth: document.getElementById('result-growth'),
    resultFunctions: document.getElementById('result-functions'),
    resultWorkStyle: document.getElementById('result-work-style'),
    resultTeamRole: document.getElementById('result-team-role'),
    resultLeaderRole: document.getElementById('result-leader-role'),
    resultGoodEnv: document.getElementById('result-good-env'),
    resultBadEnv: document.getElementById('result-bad-env'),
    resultCareers: document.getElementById('result-careers'),
    resultAvoidCareers: document.getElementById('result-avoid-careers'),
    resultLoveStyle: document.getElementById('result-love-style'),
    resultLoveTraits: document.getElementById('result-love-traits'),
    resultLoveStages: document.getElementById('result-love-stages'),
    resultBestMatch: document.getElementById('result-best-match'),
    resultGoodMatch: document.getElementById('result-good-match'),
    mlLevelIcon: document.getElementById('ml-level-icon'),
    mlLevelTitle: document.getElementById('ml-level-title'),
    mlExpText: document.getElementById('ml-exp-text'),
    mlNextExp: document.getElementById('ml-next-exp'),
    mlExpFill: document.getElementById('ml-exp-fill'),
    mlStatBars: document.getElementById('ml-stat-bars'),
    bucketTabs: Array.from(document.querySelectorAll('.bucket-tab')),
    mlBucketList: document.getElementById('ml-bucket-list'),
    customBucketForm: document.getElementById('custom-bucket-form'),
    customBucketInput: document.getElementById('custom-bucket-input'),
    targetMbtiGrid: document.getElementById('target-mbti-grid'),
    targetPlanOutput: document.getElementById('target-plan-output'),
    brainPiDays: document.getElementById('brain-pi-days'),
    reportRoadmapList: document.getElementById('report-roadmap-list'),
    reportWaitlistForm: document.getElementById('report-waitlist-form'),
    reportWaitlistEmail: document.getElementById('report-waitlist-email'),

    // Modal & Toast
    modal: document.getElementById('type-modal'),
    modalBackdrop: document.getElementById('modal-backdrop'),
    modalClose: document.getElementById('modal-close'),
    modalEmoji: document.getElementById('modal-emoji'),
    modalGroup: document.getElementById('modal-group'),
    modalTitle: document.getElementById('modal-type-title'),
    modalTagline: document.getElementById('modal-tagline'),
    modalSummary: document.getElementById('modal-summary'),
    modalStrengths: document.getElementById('modal-strengths'),
    modalCareers: document.getElementById('modal-careers'),
    toast: document.getElementById('toast')
  };

  /* ========================================================================
     VIEW ROUTING
  ======================================================================== */
  function showView(viewName) {
    Object.keys(views).forEach((key) => {
      views[key].hidden = key !== viewName;
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (viewName !== 'landing') {
      els.stickyCta.classList.remove('is-visible');
      els.stickyCta.setAttribute('aria-hidden', 'true');
    } else {
      checkSavedProgress();
    }
  }

  /* ========================================================================
     16-SEGMENT MBTI WHEEL SVG (GENERATING SCREEN)
  ======================================================================== */
  function renderGeneratingWheel() {
    const colors = ['#6ed1d0', '#8f7cf7', '#6da7f7', '#ffb15e'];
    const cx = 80;
    const cy = 80;
    const r = 74;
    const count = 16;
    const step = (Math.PI * 2) / count;
    let svgContent = '';

    for (let i = 0; i < count; i += 1) {
      const a0 = i * step - Math.PI / 2;
      const a1 = (i + 1) * step - Math.PI / 2;
      const x1 = cx + r * Math.cos(a0);
      const y1 = cy + r * Math.sin(a0);
      const x2 = cx + r * Math.cos(a1);
      const y2 = cy + r * Math.sin(a1);
      const color = colors[Math.floor(i / 4) % colors.length];
      svgContent += `<path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${color}" stroke="#ffffff" stroke-width="1.4" opacity="0.92" />`;
    }
    els.genWheelSvg.innerHTML = svgContent;
  }

  /* ========================================================================
     LANDING PAGE SETUP
  ======================================================================== */
  function renderLandingTypes() {
    const frag = document.createDocumentFragment();
    window.MBTI_ORDER.forEach((code) => {
      const info = window.MBTI_TYPES[code];
      const grp = window.MBTI_GROUPS[info.group];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'type-tile';
      btn.innerHTML = `
        <span class="type-tile__avatar" style="background:${grp.bg};">${info.emoji}</span>
        <span class="type-tile__code">${info.code}</span>
        <span class="type-tile__name">${info.shortName}</span>
      `;
      btn.addEventListener('click', () => openTypeModal(code));
      frag.appendChild(btn);
    });
    els.landingTypesGrid.innerHTML = '';
    els.landingTypesGrid.appendChild(frag);
  }

  function selectVersion(versionId) {
    const version = window.MBTI_VERSIONS[versionId];
    if (!version) return;
    state.selectedVersion = String(versionId);
    els.versionCards.forEach((card) => {
      const isSelected = card.dataset.version === state.selectedVersion;
      card.classList.toggle('is-selected', isSelected);
      card.setAttribute('aria-pressed', String(isSelected));
    });
    els.heroSubtitle.textContent = `${version.duration}, 지금 바로 확인해보세요`;
  }

  function setupStickyCta() {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (views.landing.hidden) return;
        const entry = entries[0];
        const show = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        els.stickyCta.classList.toggle('is-visible', show);
        els.stickyCta.setAttribute('aria-hidden', String(!show));
      },
      { threshold: 0.1 }
    );
    observer.observe(els.heroCtaAnchor);
  }

  /* ========================================================================
     QUIZ DATA & PERSISTENCE
  ======================================================================== */
  function buildQuestionList(versionId) {
    const version = window.MBTI_VERSIONS[versionId] || window.MBTI_VERSIONS[200];
    const [n1, n2, n3] = version.stages;
    const list = [];

    window.MBTI_QUESTIONS.stage1.slice(0, n1).forEach((q, idx) => {
      list.push({ ...q, stage: 1, stageIndex: idx + 1, stageTotal: n1 });
    });
    window.MBTI_QUESTIONS.stage2.slice(0, n2).forEach((q, idx) => {
      list.push({ ...q, stage: 2, stageIndex: idx + 1, stageTotal: n2 });
    });
    window.MBTI_QUESTIONS.stage3.slice(0, n3).forEach((q, idx) => {
      list.push({ ...q, stage: 3, stageIndex: idx + 1, stageTotal: n3 });
    });
    return list;
  }

  function saveProgress() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          version: state.selectedVersion,
          currentIndex: state.currentIndex,
          answers: state.answers,
          startedAt: state.startedAt,
          updatedAt: Date.now()
        })
      );
    } catch (_) {}
  }

  function clearProgress() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {}
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !window.MBTI_VERSIONS[parsed.version]) return null;
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function checkSavedProgress() {
    const saved = loadProgress();
    if (!saved) {
      els.resumeBanner.hidden = true;
      return;
    }
    const answeredCount = Object.keys(saved.answers || {}).length;
    const version = window.MBTI_VERSIONS[saved.version];
    if (answeredCount > 0 && answeredCount <= version.count) {
      els.resumeBannerMeta.textContent = `${version.count}문항(${version.label}) · ${answeredCount}/${version.count} 응답`;
      els.resumeBanner.hidden = false;
    } else {
      els.resumeBanner.hidden = true;
    }
  }

  /* ========================================================================
     QUIZ ENGINE
  ======================================================================== */
  function startQuiz(versionId, savedSession) {
    const targetVersion = String(versionId || state.selectedVersion);
    state.selectedVersion = targetVersion;
    state.questions = buildQuestionList(targetVersion);
    state.isAdvancing = false;

    if (savedSession) {
      state.answers = savedSession.answers || {};
      state.currentIndex = Math.min(Math.max(0, savedSession.currentIndex || 0), state.questions.length - 1);
      state.startedAt = savedSession.startedAt || Date.now();
    } else {
      state.answers = {};
      state.currentIndex = 0;
      state.startedAt = Date.now();
      clearProgress();
    }

    const version = window.MBTI_VERSIONS[targetVersion];
    els.quizVersionPill.textContent = `${version.count}문항 · ${version.label}`;
    showView('quiz');
    renderQuestion();
  }

  function renderQuestion() {
    const q = state.questions[state.currentIndex];
    if (!q) return;

    const total = state.questions.length;
    const version = window.MBTI_VERSIONS[state.selectedVersion];
    const [n1, n2, n3] = version.stages;
    const stageTotals = { 1: n1, 2: n2, 3: n3 };

    els.stepperItems.forEach((item) => {
      const stageNum = Number(item.dataset.stage);
      item.classList.toggle('is-active', stageNum === q.stage);
      item.classList.toggle('is-done', stageNum < q.stage);
      let displayIdx = 0;
      if (stageNum < q.stage) displayIdx = stageTotals[stageNum];
      else if (stageNum === q.stage) displayIdx = q.stageIndex;
      els.stageCounts[stageNum].textContent = `${displayIdx}/${stageTotals[stageNum]}`;
    });

    const pct = Math.max(1, Math.round(((state.currentIndex + 1) / total) * 100));
    els.quizProgressLabel.textContent = `${state.currentIndex + 1} / ${total}`;
    els.quizProgressPercent.textContent = `${pct}%`;
    els.quizProgressbar.setAttribute('aria-valuenow', String(pct));
    els.quizProgressFill.style.width = `${pct}%`;

    els.questionStageTag.textContent = `${q.stage}단계 · ${STAGE_NAMES[q.stage]}`;
    if (window.MBTI_INFOGRAPHICS) {
      const graphic = window.MBTI_INFOGRAPHICS.getQuestionGraphic(q.axis, q.stage);
      if (els.questionAxisPill) {
        els.questionAxisPill.textContent = graphic.meta.label;
        els.questionAxisPill.style.background = graphic.meta.bg;
        els.questionAxisPill.style.color = graphic.meta.color;
      }
      if (els.questionGraphic) {
        els.questionGraphic.innerHTML = graphic.svg;
      }
    }
    els.questionPrompt.textContent = q.prompt;
    els.choiceTextA.textContent = q.a;
    els.choiceTextB.textContent = q.b;

    const savedChoice = state.answers[q.id];
    [els.choiceBtnA, els.choiceBtnB].forEach((btn) => {
      const isSelected = btn.dataset.choice === savedChoice;
      btn.classList.toggle('is-selected', isSelected);
      btn.setAttribute('aria-disabled', 'false');
    });

    const isLast = state.currentIndex === total - 1;
    els.btnPrevQuestion.disabled = state.currentIndex === 0;
    els.btnSubmitQuiz.hidden = !(isLast && Boolean(savedChoice));
  }

  function spawnRipple(btn, event) {
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'choice-btn__ripple';
    const size = Math.max(rect.width, rect.height) * 0.6;
    const x = event && event.clientX ? event.clientX - rect.left - size / 2 : rect.width / 2 - size / 2;
    const y = event && event.clientY ? event.clientY - rect.top - size / 2 : rect.height / 2 - size / 2;
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    btn.appendChild(ripple);
    window.setTimeout(() => ripple.remove(), 420);
  }

  function handleChoiceSelect(choiceKey, event) {
    if (state.isAdvancing) return;
    const q = state.questions[state.currentIndex];
    if (!q) return;

    const isLast = state.currentIndex === state.questions.length - 1;
    state.answers[q.id] = choiceKey;
    saveProgress();

    const activeBtn = choiceKey === 'a' ? els.choiceBtnA : els.choiceBtnB;
    const otherBtn = choiceKey === 'a' ? els.choiceBtnB : els.choiceBtnA;

    activeBtn.classList.add('is-selected');
    otherBtn.classList.remove('is-selected');
    spawnRipple(activeBtn, event);

    // Final question: highlight selection and reveal "결과 확인" without auto-advancing (matches 16TypeMind)
    if (isLast) {
      els.btnSubmitQuiz.hidden = false;
      return;
    }

    state.isAdvancing = true;
    els.choiceBtnA.setAttribute('aria-disabled', 'true');
    els.choiceBtnB.setAttribute('aria-disabled', 'true');

    window.setTimeout(() => {
      els.questionCard.classList.add('is-transitioning');
      window.setTimeout(() => {
        state.currentIndex += 1;
        saveProgress();
        renderQuestion();
        els.questionCard.classList.remove('is-transitioning');
        state.isAdvancing = false;
      }, 110);
    }, 320);
  }

  function handlePrevQuestion() {
    if (state.isAdvancing || state.currentIndex === 0) return;
    state.currentIndex -= 1;
    saveProgress();
    renderQuestion();
  }

  /* ========================================================================
     GENERATING ANIMATION SCREEN (4 STEPS)
  ======================================================================== */
  function runGeneratingSequence(result) {
    showView('generating');
    els.genProgressFill.style.width = '0%';
    els.genProgressPct.textContent = '0%';
    els.genSteps.forEach((step, idx) => {
      step.classList.remove('is-active', 'is-done');
      step.querySelector('.gen-step__badge').textContent = String(idx + 1);
      step.querySelector('.gen-step__bar').style.width = '0%';
    });

    const totalMs = 2100;
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / totalMs);
      const pct = Math.round(ratio * 100);
      els.genProgressFill.style.width = `${pct}%`;
      els.genProgressPct.textContent = `${pct}%`;

      els.genSteps.forEach((step, idx) => {
        const segStart = idx * 0.25;
        const segEnd = (idx + 1) * 0.25;
        const badge = step.querySelector('.gen-step__badge');
        const bar = step.querySelector('.gen-step__bar');

        if (ratio >= segEnd) {
          step.classList.remove('is-active');
          step.classList.add('is-done');
          badge.textContent = '✓';
          bar.style.width = '100%';
        } else if (ratio >= segStart) {
          step.classList.add('is-active');
          step.classList.remove('is-done');
          const localPct = Math.round(((ratio - segStart) / 0.25) * 100);
          bar.style.width = `${localPct}%`;
        }
      });

      if (ratio < 1) {
        window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          updateHashWithResult(result);
          renderResult(result);
          showView('result');
        }, 260);
      }
    }

    window.requestAnimationFrame(tick);
  }

  /* ========================================================================
     SCORING & 11-SECTION RESULT REPORT
  ======================================================================== */
  function calculateResult() {
    const counts = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    const axisTotals = { EI: 0, SN: 0, TF: 0, JP: 0 };

    state.questions.forEach((q) => {
      axisTotals[q.axis] += 1;
      const choice = state.answers[q.id];
      if (!choice) return;
      const pole = choice === 'a' ? q.aPole : q.bPole;
      counts[pole] += 1;
    });

    function pctOf(part, whole) {
      if (whole <= 0) return 50;
      return Math.min(99, Math.max(1, Math.round((part / whole) * 100)));
    }

    let iPct = pctOf(counts.I, counts.I + counts.E);
    let nPct = pctOf(counts.N, counts.N + counts.S);
    let tPct = pctOf(counts.T, counts.T + counts.F);
    let pPct = pctOf(counts.P, counts.P + counts.J);

    if (iPct === 50) iPct = counts.I >= counts.E ? 51 : 49;
    if (nPct === 50) nPct = counts.N >= counts.S ? 51 : 49;
    if (tPct === 50) tPct = counts.T >= counts.F ? 51 : 49;
    if (pPct === 50) pPct = counts.P >= counts.J ? 51 : 49;

    const code =
      (iPct >= 50 ? 'I' : 'E') +
      (nPct >= 50 ? 'N' : 'S') +
      (tPct >= 50 ? 'T' : 'F') +
      (pPct >= 50 ? 'P' : 'J');

    const elapsedSec = state.startedAt
      ? Math.max(12, Math.round((Date.now() - state.startedAt) / 1000))
      : 154;

    return {
      code,
      versionId: state.selectedVersion,
      elapsedSec,
      generatedAt: formatTimestamp(new Date()),
      counts,
      axisTotals,
      scores: {
        I: iPct, E: 100 - iPct,
        N: nPct, S: 100 - nPct,
        T: tPct, F: 100 - tPct,
        P: pPct, J: 100 - pPct
      }
    };
  }

  function formatDuration(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m > 0 ? `${m}분 ${s}초` : `${s}초`;
  }

  function formatTimestamp(d) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }

  function finishQuiz() {
    const result = calculateResult();
    clearProgress();
    runGeneratingSequence(result);
  }

  function updateHashWithResult(result) {
    const params = new URLSearchParams({
      result: result.code,
      i: String(result.scores.I),
      n: String(result.scores.N),
      t: String(result.scores.T),
      p: String(result.scores.P),
      v: String(result.versionId || '93'),
      sec: String(result.elapsedSec || 154)
    });
    window.history.replaceState(null, '', `#${params.toString()}`);
  }

  function parseResultFromHash() {
    if (!window.location.hash || !window.location.hash.includes('result=')) return null;
    const params = new URLSearchParams(window.location.hash.slice(1));
    const code = (params.get('result') || '').toUpperCase();
    if (!window.MBTI_TYPES[code]) return null;

    const clamp = (val, fallback) => {
      const n = Number(val);
      return Number.isFinite(n) && n >= 1 && n <= 99 ? Math.round(n) : fallback;
    };
    const versionId = window.MBTI_VERSIONS[params.get('v')] ? params.get('v') : '93';
    const vCount = window.MBTI_VERSIONS[versionId].count;
    const perAxis = Math.round(vCount / 4);
    const iPct = clamp(params.get('i'), code[0] === 'I' ? 62 : 38);
    const nPct = clamp(params.get('n'), code[1] === 'N' ? 64 : 36);
    const tPct = clamp(params.get('t'), code[2] === 'T' ? 66 : 34);
    const pPct = clamp(params.get('p'), code[3] === 'P' ? 60 : 40);
    const elapsedSec = Math.max(10, Number(params.get('sec')) || 154);

    const iCnt = Math.round((perAxis * iPct) / 100);
    const nCnt = Math.round((perAxis * nPct) / 100);
    const tCnt = Math.round((perAxis * tPct) / 100);
    const pCnt = Math.round((perAxis * pPct) / 100);

    return {
      code,
      versionId,
      elapsedSec,
      generatedAt: formatTimestamp(new Date()),
      axisTotals: { EI: perAxis, SN: perAxis, TF: perAxis, JP: vCount - perAxis * 3 },
      counts: {
        I: iCnt, E: perAxis - iCnt,
        N: nCnt, S: perAxis - nCnt,
        T: tCnt, F: perAxis - tCnt,
        P: pCnt, J: (vCount - perAxis * 3) - pCnt
      },
      scores: {
        I: iPct, E: 100 - iPct,
        N: nPct, S: 100 - nPct,
        T: tPct, F: 100 - tPct,
        P: pPct, J: 100 - pPct
      }
    };
  }

  function renderResult(result) {
    state.lastResult = result;
    const info = window.MBTI_TYPES[result.code];
    const version = window.MBTI_VERSIONS[result.versionId] || window.MBTI_VERSIONS[93];

    // 1. Completion Header
    els.reportCompletionLine.textContent = `축하합니다. ${version.count}문항을 완료했습니다 · 소요 시간 ${formatDuration(result.elapsedSec)}`;
    els.reportAccuracy.textContent = version.accuracy;

    // 2. 2x2 Axis Score Grid
    const scoreCards = [
      { cls: 'blue', title: `내향(I)-외향(E) ${result.axisTotals.EI}문항:`, p1: 'I', v1: result.counts.I, p2: 'E', v2: result.counts.E },
      { cls: 'orange', title: `직관(N)-감각(S) ${result.axisTotals.SN}문항:`, p1: 'N', v1: result.counts.N, p2: 'S', v2: result.counts.S },
      { cls: 'purple', title: `사고(T)-감정(F) ${result.axisTotals.TF}문항:`, p1: 'T', v1: result.counts.T, p2: 'F', v2: result.counts.F },
      { cls: 'green', title: `인식(P)-판단(J) ${result.axisTotals.JP}문항:`, p1: 'P', v1: result.counts.P, p2: 'J', v2: result.counts.J }
    ];
    els.reportScoreGrid.innerHTML = scoreCards
      .map(
        (c) => `
        <div class="v7-score-card v7-score-card--${c.cls}">
          <span class="v7-score-card__title">${c.title}</span>
          <div class="v7-score-card__row"><span>나의 ${c.p1} 지표 점수</span><strong>${c.v1}점</strong></div>
          <div class="v7-score-card__row"><span>나의 ${c.p2} 지표 점수</span><strong>${c.v2}점</strong></div>
        </div>
      `
      )
      .join('');

    // 4. Timestamp
    els.reportGeneratedAt.textContent = `생성일: ${result.generatedAt}`;

    // 5. Grid-Paper Hero Card
    els.resultCode.textContent = info.code;
    els.resultName.textContent = info.name;
    els.resultRarityTag.textContent = `전체 희귀도 ${info.rarity.total}`;
    els.resultRankTag.textContent = `희귀도 순위 ${info.rarity.rank}위`;
    els.resultAvatar.textContent = info.emoji;
    els.resultTagline.textContent = info.tagline;

    // 6. Infographic Radar Chart + 4 Horizontal Dimension Bars (I-E, N-S, T-F, P-J order matching 16TypeMind)
    if (els.resultRadarWrap && window.MBTI_INFOGRAPHICS) {
      els.resultRadarWrap.innerHTML = window.MBTI_INFOGRAPHICS.createRadarSvg(result.scores);
    }
    const dims = [
      { title: '내향(I) – 외향(E)', leftCode: 'I', leftName: '내향형', leftPct: result.scores.I, rightCode: 'E', rightName: '외향형', rightPct: result.scores.E, color: '#2f67bd' },
      { title: '직관(N) – 감각(S)', leftCode: 'N', leftName: '직관형', leftPct: result.scores.N, rightCode: 'S', rightName: '감각형', rightPct: result.scores.S, color: '#f97316' },
      { title: '사고(T) – 감정(F)', leftCode: 'T', leftName: '사고형', leftPct: result.scores.T, rightCode: 'F', rightName: '감정형', rightPct: result.scores.F, color: '#8b5cf6' },
      { title: '인식(P) – 판단(J)', leftCode: 'P', leftName: '인식형', leftPct: result.scores.P, rightCode: 'J', rightName: '판단형', rightPct: result.scores.J, color: '#10a66a' }
    ];
    els.resultDimensions.innerHTML = dims
      .map((d) => {
        const leftWins = d.leftPct >= d.rightPct;
        const winPct = leftWins ? d.leftPct : d.rightPct;
        const winLabel = leftWins ? `${d.leftName}(${d.leftCode}) ${winPct}%` : `${d.rightName}(${d.rightCode}) ${winPct}%`;
        const fillStyle = leftWins
          ? `width:${winPct}%; background:${d.color};`
          : `width:${winPct}%; margin-left:auto; background:${d.color};`;
        return `
          <div class="dim-row">
            <div class="dim-row__header">
              <span class="dim-row__title">${d.title}</span>
              <span class="dim-row__winner" style="color:${d.color};">${winLabel}</span>
            </div>
            <div class="dim-bar-track"><div class="dim-bar-fill" style="${fillStyle}"></div></div>
            <div class="dim-row__poles">
              <span>${leftWins ? `<strong>${d.leftName} ${d.leftCode} (${d.leftPct}%)</strong>` : `${d.leftName} ${d.leftCode} (${d.leftPct}%)`}</span>
              <span>${!leftWins ? `<strong>${d.rightName} ${d.rightCode} (${d.rightPct}%)</strong>` : `${d.rightName} ${d.rightCode} (${d.rightPct}%)`}</span>
            </div>
          </div>
        `;
      })
      .join('');

    // Section 1: MBTI 글자 해석 (2x4 grid)
    els.resultLetters.innerHTML = window.MBTI_LETTERS.map((lt) => {
      const isMine = info.code.includes(lt.code);
      return `
        <div class="letter-card ${isMine ? 'is-mine' : ''}">
          <span class="letter-card__bg" style="color:${lt.color};">${lt.code}</span>
          <div class="letter-card__head">
            <span class="letter-card__code" style="color:${lt.color};">${lt.code}</span>
            <span class="letter-card__label">${lt.label}</span>
            ${isMine ? '<span class="letter-card__mine-pill">나의 성향</span>' : ''}
          </div>
          <p class="letter-card__desc">${lt.desc}</p>
        </div>
      `;
    }).join('');

    // Section 2: 유형 해석
    els.resultSummary.textContent = info.summary;

    // Section 3: 유형 희귀도 (with Donut Chart SVG)
    if (els.resultRarityDonut && window.MBTI_INFOGRAPHICS) {
      els.resultRarityDonut.innerHTML = window.MBTI_INFOGRAPHICS.createRarityDonutSvg(info.rarity.total, info.rarity.rank);
    }
    els.resultRarityRank.textContent = `${info.rarity.rank} / 16`;
    els.rarityTotal.textContent = info.rarity.total;
    els.rarityMale.textContent = info.rarity.male;
    els.rarityFemale.textContent = info.rarity.female;

    // Section 4: 대표 인물
    els.resultCelebrities.innerHTML = info.celebrities
      .map((name, idx) => `<span class="celeb-pill ${idx === 0 ? 'celeb-pill--lead' : ''}">${idx === 0 ? '★ ' : ''}${name}</span>`)
      .join('');

    // Section 5: 핵심 키워드
    els.resultKeywords.innerHTML = info.keywords
      .map((kw, idx) => {
        const p = KW_PALETTE[idx % KW_PALETTE.length];
        return `<span class="kw-pill" style="background:${p.bg}; color:${p.color};">#${kw}</span>`;
      })
      .join('');
    els.resultCoreTraits.innerHTML = info.coreTraits.map((t) => `<li>${t}</li>`).join('');

    // Section 6: 성격 강점
    els.resultStrengths.innerHTML = info.strengths
      .map((s) => `<div class="tone-card tone-card--green"><strong>${s.title}</strong><p>${s.desc}</p></div>`)
      .join('');

    // Section 7: 성격 약점
    els.resultWeaknesses.innerHTML = info.weaknesses
      .map((w) => `<div class="tone-card tone-card--red"><strong>${w.title}</strong><p>${w.desc}</p></div>`)
      .join('');

    // Section 8: 성장 가이드
    els.resultGrowth.innerHTML = info.growth
      .map((g, idx) => `<div class="guide-card"><span class="guide-card__idx">0${idx + 1}</span><span>${g}</span></div>`)
      .join('');

    // Section 9: 8기능 분석 (with infographic strength meter bars)
    const fnStrengths = [100, 76, 48, 26];
    els.resultFunctions.innerHTML = info.functions
      .map(
        (fn, idx) => `
        <div class="func-item">
          <div class="func-item__top">
            <span class="func-item__code">${fn.code}</span>
            <span class="func-item__role">${fn.role}</span>
          </div>
          <strong class="func-item__name">${fn.name}</strong>
          <p class="func-item__desc">${fn.desc}</p>
          <div class="func-meter" aria-hidden="true">
            <div class="func-meter__fill" style="width:${fnStrengths[idx] || 50}%;"></div>
          </div>
        </div>
      `
      )
      .join('');

    // Section 10: 직업 탐색
    els.resultWorkStyle.textContent = info.workStyle;
    els.resultTeamRole.innerHTML = info.teamRole.map((item) => `<li>${item}</li>`).join('');
    els.resultLeaderRole.innerHTML = info.leaderRole.map((item) => `<li>${item}</li>`).join('');
    els.resultGoodEnv.innerHTML = info.goodEnv.map((item) => `<li>${item}</li>`).join('');
    els.resultBadEnv.innerHTML = info.badEnv.map((item) => `<li>${item}</li>`).join('');
    els.resultCareers.innerHTML = info.careers
      .map((c, idx) => `<span class="num-chip"><span class="num-chip__n">0${idx + 1}</span>${c}</span>`)
      .join('');
    els.resultAvoidCareers.innerHTML = info.avoidCareers
      .map((c, idx) => `<span class="num-chip"><span class="num-chip__n">0${idx + 1}</span>${c}</span>`)
      .join('');

    // Section 11: 연애 분석
    els.resultLoveStyle.textContent = info.loveStyle;
    els.resultLoveTraits.innerHTML = info.loveTraits.map((item) => `<li>${item}</li>`).join('');
    els.resultLoveStages.innerHTML = `
      <div class="love-stage-item"><strong>호감 단계</strong><p>${info.loveStages.crush}</p></div>
      <div class="love-stage-item"><strong>연애 단계</strong><p>${info.loveStages.dating}</p></div>
      <div class="love-stage-item"><strong>안정 단계</strong><p>${info.loveStages.stable}</p></div>
    `;
    renderCompatChips(els.resultBestMatch, info.bestMatch);
    renderCompatChips(els.resultGoodMatch, info.goodMatch);

    // Section 12 & 13: MINDLEVEL Self-Leveling & Bucket List + Roadmap
    state.activeBucketTrack = 'all';
    els.bucketTabs.forEach((tab) => {
      const active = tab.dataset.track === 'all';
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    renderSelfLeveling(info.code);

    // Section 12-B: Target MBTI Transformation Planner (default to first bestMatch or ENTJ)
    const defaultTarget = (info.bestMatch && info.bestMatch[0]) || (info.code === 'ENTJ' ? 'INFJ' : 'ENTJ');
    state.selectedTargetCode = defaultTarget;
    renderTargetMbtiSection(info.code, state.selectedTargetCode);
  }

  /* ========================================================================
     MINDLEVEL: SELF-LEVELING RPG, BUCKET LIST & EXPANSION ROADMAP
  ======================================================================== */
  function loadBucketStore() {
    try {
      const raw = localStorage.getItem(BUCKET_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveBucketStore(store) {
    try {
      localStorage.setItem(BUCKET_STORAGE_KEY, JSON.stringify(store));
    } catch (_) {}
  }

  const PI_DAYS = [
    { id: 'pi_d1', day: 'DAY 1', room: '주방', range: '1~20', exp: 20, boost: 3 },
    { id: 'pi_d2', day: 'DAY 2', room: '거실', range: '21~40', exp: 20, boost: 3 },
    { id: 'pi_d3', day: 'DAY 3', room: '공부방', range: '41~60', exp: 20, boost: 3 },
    { id: 'pi_d4', day: 'DAY 4', room: '욕실', range: '61~80', exp: 20, boost: 3 },
    { id: 'pi_d5', day: 'DAY 5', room: '침실', range: '81~100', exp: 20, boost: 3 }
  ];

  function getTypeBucketState(code) {
    const store = loadBucketStore();
    if (!store[code]) {
      store[code] = { checkedIds: [], customItems: [], piDaysDone: [] };
    }
    if (!Array.isArray(store[code].piDaysDone)) {
      store[code].piDaysDone = [];
    }
    return { store, entry: store[code] };
  }

  function getLevelInfo(exp) {
    const levels = window.MINDLEVEL_LEVELS || [];
    let current = levels[0];
    let next = levels[1] || null;
    for (let i = 0; i < levels.length; i += 1) {
      if (exp >= levels[i].minExp) {
        current = levels[i];
        next = levels[i + 1] || null;
      }
    }
    return { current, next };
  }

  function renderRoadmaps() {
    const items = window.MINDLEVEL_ROADMAP || [];
    if (els.landingRoadmapGrid) {
      els.landingRoadmapGrid.innerHTML = items
        .map(
          (item) => `
          <div class="roadmap-card">
            <div class="roadmap-card__top">
              <span class="roadmap-card__phase">${item.phase}</span>
              <span class="roadmap-card__tag">${item.tag}</span>
            </div>
            <strong>${item.title}</strong>
            <p>${item.desc}</p>
          </div>
        `
        )
        .join('');
    }
    if (els.reportRoadmapList) {
      els.reportRoadmapList.innerHTML = items
        .map(
          (item) => `
          <div class="report-roadmap-item">
            <div class="report-roadmap-item__top">
              <span class="roadmap-card__phase">${item.phase}</span>
              <span class="roadmap-card__tag">${item.tag}</span>
            </div>
            <strong>${item.title}</strong>
            <p>${item.desc}</p>
          </div>
        `
        )
        .join('');
    }
  }

  function renderSelfLeveling(code) {
    const data = window.MINDLEVEL_BUCKETS && window.MINDLEVEL_BUCKETS[code];
    if (!data || !els.mlBucketList) return;

    const { entry } = getTypeBucketState(code);
    const checkedSet = new Set(entry.checkedIds || []);
    const allItems = [
      ...data.flow.map((item) => ({ ...item, track: 'flow' })),
      ...data.stretch.map((item) => ({ ...item, track: 'stretch' })),
      ...(entry.customItems || []).map((item) => ({ ...item, track: 'custom' }))
    ];

    // Calculate EXP & Live 4 Stats (Buckets + Brain Leveling 5-Day Pi 100)
    let totalExp = 0;
    const stats = { ...data.baseStats };
    allItems.forEach((item) => {
      if (checkedSet.has(item.id)) {
        totalExp += item.exp;
        if (stats[item.stat] !== undefined) {
          stats[item.stat] = Math.min(100, stats[item.stat] + item.boost);
        }
      }
    });
    const piDoneSet = new Set(entry.piDaysDone || []);
    PI_DAYS.forEach((d) => {
      if (piDoneSet.has(d.id)) {
        totalExp += d.exp;
        stats.insight = Math.min(100, stats.insight + d.boost);
      }
    });

    // Render 5-Day Pi 100 Brain Leveling buttons
    if (els.brainPiDays) {
      els.brainPiDays.innerHTML = '';
      PI_DAYS.forEach((d) => {
        const isDone = piDoneSet.has(d.id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `pi-day-btn ${isDone ? 'is-done' : ''}`;
        btn.innerHTML = `
          <span class="pi-day-btn__day">${isDone ? '✓ ' : ''}${d.day}</span>
          <span class="pi-day-btn__room">${d.room}</span>
          <span class="pi-day-btn__range">${d.range}</span>
        `;
        btn.addEventListener('click', () => togglePiDay(code, d));
        els.brainPiDays.appendChild(btn);
      });
    }

    const { current, next } = getLevelInfo(totalExp);
    els.mlLevelIcon.textContent = current.badge;
    els.mlLevelTitle.textContent = `Lv.${current.level} ${current.title}`;
    els.mlExpText.textContent = `${totalExp} EXP`;
    if (next) {
      const span = next.minExp - current.minExp;
      const pct = Math.min(100, Math.round(((totalExp - current.minExp) / span) * 100));
      els.mlNextExp.textContent = `다음 레벨까지 ${next.minExp - totalExp} EXP`;
      els.mlExpFill.style.width = `${pct}%`;
    } else {
      els.mlNextExp.textContent = '최고 레벨 달성!';
      els.mlExpFill.style.width = '100%';
    }

    // 4 Stat Bars
    els.mlStatBars.innerHTML = (window.MINDLEVEL_STATS_META || [])
      .map((meta) => {
        const val = stats[meta.key] || 50;
        return `
          <div class="stat-item">
            <div class="stat-item__head">
              <span>${meta.label}</span>
              <span>${val}</span>
            </div>
            <div class="stat-item__track">
              <div class="stat-item__fill" style="width:${val}%; background:${meta.color};"></div>
            </div>
          </div>
        `;
      })
      .join('');

    // Update "전체 (N)" tab label
    const allTab = els.bucketTabs.find((t) => t.dataset.track === 'all');
    if (allTab) allTab.textContent = `전체 (${allItems.length})`;

    // Filter items by active track
    const visibleItems = allItems.filter((item) => {
      if (state.activeBucketTrack === 'all') return true;
      return item.track === state.activeBucketTrack;
    });

    const statLabelMap = { insight: '통찰력', action: '실행력', connection: '관계력', resilience: '회복력' };
    els.mlBucketList.innerHTML = '';
    visibleItems.forEach((item) => {
      const isChecked = checkedSet.has(item.id);
      const trackBadge =
        item.track === 'flow'
          ? '<span class="b-tag b-tag--flow">강점 몰입</span>'
          : item.track === 'stretch'
          ? '<span class="b-tag b-tag--stretch">밸런스 확장</span>'
          : '<span class="b-tag b-tag--custom">나만의 목표</span>';

      const row = document.createElement('button');
      row.type = 'button';
      row.className = `bucket-item ${isChecked ? 'is-checked' : ''}`;
      row.innerHTML = `
        <span class="bucket-item__box" aria-hidden="true">${isChecked ? '✓' : ''}</span>
        <span class="bucket-item__body">
          <span class="bucket-item__title">${item.title}</span>
          <span class="bucket-item__meta">
            ${trackBadge}
            <span class="b-tag b-tag--exp">+${item.exp} EXP · ${statLabelMap[item.stat] || '통찰력'} +${item.boost}</span>
          </span>
        </span>
      `;
      row.addEventListener('click', () => toggleBucketItem(code, item));
      els.mlBucketList.appendChild(row);
    });
  }

  function toggleBucketItem(code, item) {
    const { store, entry } = getTypeBucketState(code);
    const data = window.MINDLEVEL_BUCKETS[code];
    const allItems = [...data.flow, ...data.stretch, ...(entry.customItems || [])];

    const prevExp = allItems
      .filter((x) => entry.checkedIds.includes(x.id))
      .reduce((acc, x) => acc + x.exp, 0);
    const prevLevel = getLevelInfo(prevExp).current.level;

    const idx = entry.checkedIds.indexOf(item.id);
    let added = false;
    if (idx === -1) {
      entry.checkedIds.push(item.id);
      added = true;
    } else {
      entry.checkedIds.splice(idx, 1);
    }

    saveBucketStore(store);
    renderSelfLeveling(code);

    if (added) {
      const newExp = prevExp + item.exp;
      const newLevelInfo = getLevelInfo(newExp).current;
      if (newLevelInfo.level > prevLevel) {
        showToast(`🎉 레벨 업! Lv.${newLevelInfo.level} ${newLevelInfo.title} 달성!`);
      } else {
        showToast(`+${item.exp} EXP 획득! 버킷리스트 퀘스트 완료 ✨`);
      }
    }
  }

  function togglePiDay(code, dayObj) {
    const { store, entry } = getTypeBucketState(code);
    const data = window.MINDLEVEL_BUCKETS[code];
    const allItems = [...data.flow, ...data.stretch, ...(entry.customItems || [])];
    const prevExp =
      allItems.filter((x) => entry.checkedIds.includes(x.id)).reduce((acc, x) => acc + x.exp, 0) +
      PI_DAYS.filter((d) => entry.piDaysDone.includes(d.id)).reduce((acc, d) => acc + d.exp, 0);
    const prevLevel = getLevelInfo(prevExp).current.level;

    const idx = entry.piDaysDone.indexOf(dayObj.id);
    let added = false;
    if (idx === -1) {
      entry.piDaysDone.push(dayObj.id);
      added = true;
    } else {
      entry.piDaysDone.splice(idx, 1);
    }

    saveBucketStore(store);
    renderSelfLeveling(code);

    if (added) {
      const newLevelInfo = getLevelInfo(prevExp + dayObj.exp).current;
      if (newLevelInfo.level > prevLevel) {
        showToast(`🧠 Brain Level Up! Lv.${newLevelInfo.level} ${newLevelInfo.title} 달성!`);
      } else {
        showToast(`🧠 ${dayObj.day} ${dayObj.room}(${dayObj.range}자리) 완료! +${dayObj.exp} EXP · 통찰력 +${dayObj.boost}`);
      }
    }
  }

  function handleAddCustomBucket(e) {
    e.preventDefault();
    if (!state.lastResult) return;
    const text = (els.customBucketInput.value || '').trim();
    if (!text) return;

    const code = state.lastResult.code;
    const { store, entry } = getTypeBucketState(code);
    entry.customItems.push({
      id: `custom_${Date.now()}`,
      title: text,
      stat: 'action',
      exp: 35,
      boost: 8
    });
    saveBucketStore(store);
    els.customBucketInput.value = '';
    state.activeBucketTrack = 'all';
    els.bucketTabs.forEach((tab) => {
      const active = tab.dataset.track === 'all';
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    renderSelfLeveling(code);
    showToast('나만의 버킷리스트가 추가되었습니다!');
  }

  /* ========================================================================
     TARGET MBTI TRANSFORMATION PLANNER (지식 · 마인드셋 · 피지컬 · 외부환경)
  ======================================================================== */
  function getAxisShifts(currentCode, targetCode) {
    const plans = window.MBTI_SHIFT_PLANS || {};
    if (currentCode === targetCode) {
      return [plans.SAME_TYPE];
    }
    const keys = [];
    if (currentCode[0] !== targetCode[0]) keys.push(`${currentCode[0]}_TO_${targetCode[0]}`);
    if (currentCode[1] !== targetCode[1]) keys.push(`${currentCode[1]}_TO_${targetCode[1]}`);
    if (currentCode[2] !== targetCode[2]) keys.push(`${currentCode[2]}_TO_${targetCode[2]}`);
    if (currentCode[3] !== targetCode[3]) keys.push(`${currentCode[3]}_TO_${targetCode[3]}`);
    return keys.map((k) => plans[k]).filter(Boolean);
  }

  function renderTargetMbtiSection(currentCode, targetCode) {
    if (!els.targetMbtiGrid || !els.targetPlanOutput) return;

    // 1. 16-Type Selector Buttons
    els.targetMbtiGrid.innerHTML = '';
    window.MBTI_ORDER.forEach((code) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isSelected = code === targetCode;
      const isCurrent = code === currentCode;
      btn.className = `target-type-btn ${isCurrent ? 'is-current' : ''} ${isSelected ? 'is-selected' : ''}`;
      btn.textContent = isCurrent ? `${code}(나)` : code;
      btn.addEventListener('click', () => {
        state.selectedTargetCode = code;
        renderTargetMbtiSection(currentCode, code);
      });
      els.targetMbtiGrid.appendChild(btn);
    });

    // 2. Compute Shifts & 4-Pillar Action Plan
    const shifts = getAxisShifts(currentCode, targetCode);
    const targetInfo = window.MBTI_TYPES[targetCode];
    const currentInfo = window.MBTI_TYPES[currentCode];
    const { entry } = getTypeBucketState(currentCode);
    const existingIds = new Set((entry.customItems || []).map((x) => x.id));

    const knowledge = [];
    const mindset = [];
    const physical = [];
    const environment = [];
    const targetBuckets = [];

    shifts.forEach((sh) => {
      knowledge.push(...sh.knowledge);
      mindset.push(...sh.mindset);
      physical.push(...sh.physical);
      environment.push(...sh.environment);
      sh.buckets.forEach((b) => targetBuckets.push(b));
    });

    // Add 1 signature bucket from the target type if different
    const targetBucketData = window.MINDLEVEL_BUCKETS && window.MINDLEVEL_BUCKETS[targetCode];
    if (targetCode !== currentCode && targetBucketData && targetBucketData.flow[0]) {
      const sig = targetBucketData.flow[0];
      targetBuckets.push({
        id: `tr_sig_${targetCode}_${sig.id}`,
        title: `[${targetCode} 시그니처] ${sig.title}`,
        stat: sig.stat,
        exp: sig.exp,
        boost: sig.boost
      });
    }

    const statLabelMap = { insight: '통찰력', action: '실행력', connection: '관계력', resilience: '회복력' };
    const routeText =
      currentCode === targetCode
        ? `현재 ${currentCode}(${currentInfo.shortName}) 강점 심화 마스터`
        : `현재 ${currentCode}(${currentInfo.shortName}) → 목표 ${targetCode}(${targetInfo.shortName})`;
    const routeDesc =
      currentCode === targetCode
        ? `${currentCode} 본연의 강점을 최고 수준으로 끌어올리고 약점을 시스템으로 보완하는 심화 플랜입니다.`
        : `${shifts.length}개 심리 축을 단계적으로 확장해 ${targetCode}의 강점(${targetInfo.tagline})을 내 것으로 만드는 맞춤 플랜입니다.`;

    els.targetPlanOutput.innerHTML = `
      <div class="target-summary-bar">
        <div class="target-summary-bar__route">
          <strong>${routeText}</strong>
          <div class="shift-badges">
            ${shifts.map((sh) => `<span class="shift-badge">${sh.badge}</span>`).join('')}
          </div>
        </div>
        <p>${routeDesc}</p>
      </div>

      <div class="ba-list">
        ${shifts
          .map(
            (sh) => `
          <div class="ba-card">
            <div class="ba-card__head">✦ ${sh.badge} · ${sh.title}</div>
            <div class="ba-row"><span class="ba-tag ba-tag--before">Before</span><span>${sh.example.before}</span></div>
            <div class="ba-row"><span class="ba-tag ba-tag--after">After</span><span>${sh.example.after}</span></div>
          </div>
        `
          )
          .join('')}
      </div>

      <div class="pillar4-grid">
        <div class="pillar4-card">
          <h4>📚 지식 (Knowledge)</h4>
          <ul>${knowledge.slice(0, 4).map((x) => `<li>${x}</li>`).join('')}</ul>
        </div>
        <div class="pillar4-card">
          <h4>🧠 마인드셋 (Mindset)</h4>
          <ul>${mindset.slice(0, 4).map((x) => `<li>${x}</li>`).join('')}</ul>
        </div>
        <div class="pillar4-card">
          <h4>💪 피지컬 (Physical)</h4>
          <ul>${physical.slice(0, 4).map((x) => `<li>${x}</li>`).join('')}</ul>
        </div>
        <div class="pillar4-card">
          <h4>🏡 외부환경 준비 (Environment)</h4>
          <ul>${environment.slice(0, 4).map((x) => `<li>${x}</li>`).join('')}</ul>
        </div>
      </div>

      <div class="target-bucket-wrap">
        <h4>🎯 ${targetCode} 성장 전용 버킷리스트</h4>
        <div class="target-bucket-list" id="target-bucket-list"></div>
      </div>
    `;

    const listEl = document.getElementById('target-bucket-list');
    targetBuckets.slice(0, 4).forEach((b) => {
      const added = existingIds.has(b.id);
      const row = document.createElement('div');
      row.className = 'target-bucket-row';
      row.innerHTML = `
        <div class="target-bucket-row__info">
          <strong>${b.title}</strong>
          <span>+${b.exp} EXP · ${statLabelMap[b.stat] || '통찰력'} +${b.boost}</span>
        </div>
      `;
      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = `target-add-btn ${added ? 'is-added' : ''}`;
      addBtn.textContent = added ? '✓ 추가됨' : '+ 내 버킷 추가';
      addBtn.disabled = added;
      addBtn.addEventListener('click', () => {
        const { store, entry: curEntry } = getTypeBucketState(currentCode);
        if (!curEntry.customItems.some((x) => x.id === b.id)) {
          curEntry.customItems.push({ ...b });
          saveBucketStore(store);
          renderSelfLeveling(currentCode);
          renderTargetMbtiSection(currentCode, targetCode);
          showToast(`🎯 [${targetCode}] 목표 버킷리스트가 내 목록에 추가되었습니다!`);
        }
      });
      row.appendChild(addBtn);
      listEl.appendChild(row);
    });
  }

  function handleWaitlistSubmit(e, inputEl, statusEl) {
    e.preventDefault();
    const email = (inputEl.value || '').trim();
    if (!email) return;
    try {
      const saved = JSON.parse(localStorage.getItem(WAITLIST_STORAGE_KEY) || '[]');
      if (!saved.includes(email)) saved.push(email);
      localStorage.setItem(WAITLIST_STORAGE_KEY, JSON.stringify(saved));
    } catch (_) {}
    inputEl.value = '';
    if (statusEl) {
      statusEl.textContent = `✓ ${email} 주소로 정식 앱 출시 알림이 예약되었습니다!`;
      statusEl.hidden = false;
    }
    showToast('MINDLEVEL 정식 출시 알림 신청이 완료되었습니다!');
  }

  function renderCompatChips(container, codes) {
    container.innerHTML = '';
    codes.forEach((code) => {
      const target = window.MBTI_TYPES[code];
      if (!target) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'compat-chip';
      btn.textContent = `${target.code} ${target.shortName}`;
      btn.addEventListener('click', () => openTypeModal(code));
      container.appendChild(btn);
    });
  }

  /* ========================================================================
     MODAL & TOAST
  ======================================================================== */
  function openTypeModal(code) {
    const info = window.MBTI_TYPES[code];
    if (!info) return;
    const grp = window.MBTI_GROUPS[info.group];

    els.modalEmoji.textContent = info.emoji;
    els.modalEmoji.style.background = grp.bg;
    els.modalGroup.textContent = `${grp.name} · ${grp.badge}`;
    els.modalGroup.style.background = grp.bg;
    els.modalGroup.style.color = grp.color;
    els.modalTitle.textContent = `${info.code} · ${info.name}`;
    els.modalTagline.textContent = info.tagline;
    els.modalSummary.textContent = info.summary;
    els.modalStrengths.innerHTML = info.strengths.map((s) => `<li><strong>${s.title}</strong> — ${s.desc}</li>`).join('');
    els.modalCareers.innerHTML = info.careers.map((c) => `<span class="chip">${c}</span>`).join('');
    els.modal.hidden = false;
  }

  function closeTypeModal() {
    els.modal.hidden = true;
  }

  let toastTimer = null;
  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      els.toast.hidden = true;
    }, 2400);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(successMsg);
    } catch (_) {
      showToast('복사에 실패했습니다. 직접 주소를 복사해주세요.');
    }
  }

  /* ========================================================================
     EVENT LISTENERS & INIT
  ======================================================================== */
  function bindEvents() {
    els.versionCards.forEach((card) => {
      card.addEventListener('click', () => selectVersion(card.dataset.version));
    });

    els.btnStartHero.addEventListener('click', () => startQuiz(state.selectedVersion));
    els.btnStartSticky.addEventListener('click', () => startQuiz(state.selectedVersion));
    els.btnDismissResume.addEventListener('click', () => { els.resumeBanner.hidden = true; });
    els.btnResumeQuiz.addEventListener('click', () => {
      const saved = loadProgress();
      if (saved) startQuiz(saved.version, saved);
    });

    els.btnQuizHome.addEventListener('click', () => showView('landing'));
    els.choiceBtnA.addEventListener('click', (e) => handleChoiceSelect('a', e));
    els.choiceBtnB.addEventListener('click', (e) => handleChoiceSelect('b', e));
    els.btnPrevQuestion.addEventListener('click', handlePrevQuestion);
    els.btnSubmitQuiz.addEventListener('click', finishQuiz);

    const backHome = () => {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
      showView('landing');
    };
    els.btnResultHome.addEventListener('click', backHome);
    els.btnRetakeTop.addEventListener('click', backHome);
    els.btnRetakeBottom.addEventListener('click', backHome);

    els.btnCopyLink.addEventListener('click', () => {
      copyText(window.location.href, '결과 보고서 링크가 복사되었습니다!');
    });

    els.btnCopySummary.addEventListener('click', () => {
      if (!state.lastResult) return;
      const info = window.MBTI_TYPES[state.lastResult.code];
      const sc = state.lastResult.scores;
      const text = [
        `[나의 MBTI 리포트] ${info.code} · ${info.name} (전체 희귀도 ${info.rarity.total})`,
        `"${info.tagline}"`,
        `• 내향(I) ${sc.I}% / 외향(E) ${sc.E}%`,
        `• 직관(N) ${sc.N}% / 감각(S) ${sc.S}%`,
        `• 사고(T) ${sc.T}% / 감정(F) ${sc.F}%`,
        `• 인식(P) ${sc.P}% / 판단(J) ${sc.J}%`,
        `• 최고의 궁합: ${info.bestMatch.join(', ')}`
      ].join('\n');
      copyText(text, '결과 요약 텍스트가 복사되었습니다!');
    });

    els.modalBackdrop.addEventListener('click', closeTypeModal);
    els.modalClose.addEventListener('click', closeTypeModal);

    // MINDLEVEL Bucket Tabs, Custom Bucket & Waitlist
    els.bucketTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        if (!state.lastResult) return;
        state.activeBucketTrack = tab.dataset.track;
        els.bucketTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        renderSelfLeveling(state.lastResult.code);
      });
    });

    if (els.customBucketForm) {
      els.customBucketForm.addEventListener('submit', handleAddCustomBucket);
    }
    if (els.landingWaitlistForm) {
      els.landingWaitlistForm.addEventListener('submit', (e) =>
        handleWaitlistSubmit(e, els.landingWaitlistEmail, els.landingWaitlistStatus)
      );
    }
    if (els.reportWaitlistForm) {
      els.reportWaitlistForm.addEventListener('submit', (e) =>
        handleWaitlistSubmit(e, els.reportWaitlistEmail, null)
      );
    }

    document.addEventListener('keydown', (e) => {
      if (!els.modal.hidden && e.key === 'Escape') {
        closeTypeModal();
        return;
      }
      if (!views.quiz.hidden) {
        if (e.key === '1') handleChoiceSelect('a');
        else if (e.key === '2') handleChoiceSelect('b');
        else if (e.key === 'Enter' && !els.btnSubmitQuiz.hidden) finishQuiz();
        else if (e.key === 'ArrowLeft' || e.key === 'Backspace') {
          if (document.activeElement.tagName !== 'INPUT') handlePrevQuestion();
        }
      }
    });
  }

  function init() {
    renderGeneratingWheel();
    renderLandingTypes();
    renderRoadmaps();
    selectVersion('200');
    setupStickyCta();
    bindEvents();

    const hashResult = parseResultFromHash();
    if (hashResult) {
      renderResult(hashResult);
      showView('result');
    } else {
      showView('landing');
    }
  }

  init();
})();
