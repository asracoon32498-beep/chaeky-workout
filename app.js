(() => {
  'use strict';

  const STORAGE_KEY = 'chaeky_workout_v1';
  const KG_TO_LB = 2.20462;

  const CHAEKY_DATA = window.CHAEKY_DATA || {
    BODY_PARTS: ['전체', '가슴', '등', '하체', '어깨', '팔', '코어', '유산소'],
    EXERCISE_LIBRARY: [],
    ROUTINE_TEMPLATES: []
  };

  const DAYS = [
    { key: 'mon', label: '월', full: '월요일', jsDay: 1 },
    { key: 'tue', label: '화', full: '화요일', jsDay: 2 },
    { key: 'wed', label: '수', full: '수요일', jsDay: 3 },
    { key: 'thu', label: '목', full: '목요일', jsDay: 4 },
    { key: 'fri', label: '금', full: '금요일', jsDay: 5 },
    { key: 'sat', label: '토', full: '토요일', jsDay: 6 },
    { key: 'sun', label: '일', full: '일요일', jsDay: 0 }
  ];

  const CHAEKY_MESSAGES = {
    idle: [
      '오늘도 채키랑 같이 득근하자멍!',
      '물 마시는 거 잊지 말라멍! 💧',
      '자세 집중! 채키가 응원해멍 🐾',
      '한 세트씩 차근차근 가자멍!'
    ],
    resting: [
      '채키가 휴식 타이머 보고 있다멍! ⏱️',
      '숨 고르고 다음 세트 준비하자멍 🐶',
      '물 한 모금 마시고 오라멍!'
    ],
    timerDone: [
      '휴식 끝! 다음 세트 가자멍! 🔔',
      '채키가 부른다멍! 들 시간이다멍! 💪'
    ],
    pr: [
      '우와! 신기록(PR)이다멍!! 🏆🐾',
      '채키가 깜짝 놀랐다멍! 오늘 힘 최고다멍! 🔥'
    ],
    finished: [
      '오늘 운동 클리어! 채키가 최고래멍! 🏆',
      '산책보다 멋진 득근이었다멍! 🦴'
    ]
  };

  function getTodayKey() {
    const jsDay = new Date().getDay();
    const found = DAYS.find((d) => d.jsDay === jsDay);
    return found ? found.key : 'mon';
  }

  function uid() {
    return 'ex_' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3);
  }

  function findLibraryMatch(name) {
    return CHAEKY_DATA.EXERCISE_LIBRARY.find((item) => item.name === name) || null;
  }

  function createDefaultState() {
    const routines = {};
    DAYS.forEach((d) => {
      routines[d.key] = [];
    });

    const today = getTodayKey();
    routines[today] = [
      {
        id: uid(),
        name: '바벨 벤치프레스',
        part: '가슴',
        targetSets: 4,
        targetReps: 8,
        defaultWeightKg: 50,
        restSec: 120,
        tip: '견갑을 모으고 가슴을 편 상태에서 유두 라인으로 내리기',
        note: ''
      },
      {
        id: uid(),
        name: '랫풀다운',
        part: '등',
        targetSets: 4,
        targetReps: 12,
        defaultWeightKg: 40,
        restSec: 90,
        tip: '어깨를 먼저 내리고 팔꿈치를 옆구리로 당기기',
        note: ''
      }
    ];

    return {
      theme: 'dark', // 'dark' | 'light'
      unit: 'kg',
      soundEnabled: true,
      vibrateEnabled: true,
      selectedDay: today,
      routines,
      sessions: {},
      lastRecords: {},
      prs: {}, // { [exerciseName]: { maxWeightKg, max1RMKg, dateStr } }
      history: []
    };
  }

  let state = loadState();
  let audioCtx = null;
  let timerInterval = null;
  let timerEndAt = 0;
  let timerTotalSec = 0;
  let activePartFilter = '전체';

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const base = createDefaultState();
      return {
        ...base,
        ...parsed,
        routines: { ...base.routines, ...(parsed.routines || {}) },
        sessions: parsed.sessions || {},
        lastRecords: parsed.lastRecords || {},
        prs: parsed.prs || {},
        history: Array.isArray(parsed.history) ? parsed.history : []
      };
    } catch {
      return createDefaultState();
    }
  }

  function applyTheme() {
    const isLight = state.theme === 'light';
    document.documentElement.setAttribute('data-theme', isLight ? 'light' : 'dark');
    const icon = document.getElementById('themeIcon');
    if (icon) icon.textContent = isLight ? '🌸' : '🌙';
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', isLight ? '#fdf7f0' : '#15100e');
    const toggle = document.getElementById('lightModeToggle');
    if (toggle) toggle.checked = isLight;
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  // Weight & 1RM Helpers
  function toDisplayWeight(kg) {
    const val = Number(kg) || 0;
    if (state.unit === 'kg') return Number(val.toFixed(1));
    return Number((val * KG_TO_LB).toFixed(1));
  }

  function toKg(displayVal) {
    const val = Number(displayVal) || 0;
    if (state.unit === 'kg') return Number(val.toFixed(2));
    return Number((val / KG_TO_LB).toFixed(2));
  }

  function formatConvertedHint(kg) {
    const val = Number(kg) || 0;
    if (state.unit === 'kg') return `${(val * KG_TO_LB).toFixed(1)} lb`;
    return `${val.toFixed(1)} kg`;
  }

  function calcEst1RM(weightKg, reps) {
    const w = Number(weightKg) || 0;
    const r = Number(reps) || 0;
    if (w <= 0 || r <= 0) return 0;
    if (r === 1) return w;
    return w * (1 + r / 30);
  }

  // Audio & Vibration
  function unlockAudio() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  }

  function playBeepPattern() {
    if (!state.soundEnabled) return;
    try {
      unlockAudio();
      if (!audioCtx) return;

      const now = audioCtx.currentTime;
      const notes = [880, 1174.66, 1318.51];
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.14);

        gain.gain.setValueAtTime(0.001, now + idx * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.22, now + idx * 0.14 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.12);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.14);
        osc.stop(now + idx * 0.14 + 0.13);
      });
    } catch {
      // Ignore audio errors
    }
  }

  function triggerVibration() {
    if (!state.vibrateEnabled) return;
    if (navigator.vibrate) {
      navigator.vibrate([180, 90, 180, 90, 260]);
    }
  }

  // UI Feedback
  function setChaekySpeech(category, customText) {
    const el = document.getElementById('chaekySpeech');
    const avatar = document.getElementById('chaekyAvatar');
    if (customText) {
      el.textContent = customText;
    } else {
      const list = CHAEKY_MESSAGES[category] || CHAEKY_MESSAGES.idle;
      el.textContent = list[Math.floor(Math.random() * list.length)];
    }
    avatar.classList.add('happy');
    setTimeout(() => avatar.classList.remove('happy'), 600);
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  function getTodayDateStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function ensureDaySession(dayKey) {
    const todayStr = getTodayDateStr();
    const existing = state.sessions[dayKey];
    if (!existing || existing.dateStr !== todayStr) {
      state.sessions[dayKey] = { dateStr: todayStr, exercises: {} };
    }
    const routine = state.routines[dayKey] || [];
    routine.forEach((ex) => {
      if (!state.sessions[dayKey].exercises[ex.id]) {
        const prev = state.lastRecords[ex.name];
        const baseWeight = prev ? prev.weightKg : ex.defaultWeightKg;
        const baseReps = prev ? prev.reps : ex.targetReps;
        state.sessions[dayKey].exercises[ex.id] = Array.from({ length: ex.targetSets }, () => ({
          weightKg: baseWeight,
          reps: baseReps,
          type: 'normal', // 'normal' | 'W' | 'D'
          done: false
        }));
      }
    });
    saveState();
    return state.sessions[dayKey];
  }

  // PR Check
  function checkAndUpdatePR(exerciseName, weightKg, reps) {
    const est1RM = calcEst1RM(weightKg, reps);
    if (est1RM <= 0) return false;

    const currentPr = state.prs[exerciseName];
    if (!currentPr || est1RM > currentPr.max1RMKg + 0.2) {
      state.prs[exerciseName] = {
        maxWeightKg: Math.max(weightKg, currentPr ? currentPr.maxWeightKg : 0),
        max1RMKg: Number(est1RM.toFixed(1)),
        dateStr: getTodayDateStr()
      };
      saveState();
      return Boolean(currentPr); // Celebrate when beating an existing PR
    }
    return false;
  }

  // Rest Timer
  function startRestTimer(seconds, exerciseName) {
    clearInterval(timerInterval);
    timerTotalSec = Math.max(5, Number(seconds) || 60);
    timerEndAt = Date.now() + timerTotalSec * 1000;

    document.getElementById('timerExerciseName').textContent = exerciseName;
    document.getElementById('restTimerDock').classList.remove('hidden');

    updateTimerTick();
    timerInterval = setInterval(updateTimerTick, 250);
  }

  function updateTimerTick() {
    const remainingMs = timerEndAt - Date.now();
    if (remainingMs <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      document.getElementById('restTimerDock').classList.add('hidden');
      playBeepPattern();
      triggerVibration();
      setChaekySpeech('timerDone');
      showToast('🔔 휴식 끝! 다음 세트 가자멍!');
      return;
    }

    const remainingSec = Math.ceil(remainingMs / 1000);
    const min = String(Math.floor(remainingSec / 60)).padStart(2, '0');
    const sec = String(remainingSec % 60).padStart(2, '0');
    document.getElementById('timerClock').textContent = `${min}:${sec}`;

    const pct = Math.max(0, Math.min(100, (remainingMs / (timerTotalSec * 1000)) * 100));
    document.getElementById('timerProgressFill').style.width = `${pct}%`;

    const ring = document.getElementById('timerRingFg');
    if (ring) {
      const circumference = 113.1;
      ring.style.strokeDashoffset = String(circumference * (1 - pct / 100));
    }
  }

  function adjustTimer(deltaSec) {
    if (!timerInterval) return;
    timerEndAt += deltaSec * 1000;
    if (deltaSec > 0 && timerEndAt - Date.now() > timerTotalSec * 1000) {
      timerTotalSec = Math.ceil((timerEndAt - Date.now()) / 1000);
    }
    updateTimerTick();
  }

  function stopRestTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    document.getElementById('restTimerDock').classList.add('hidden');
    setChaekySpeech('idle');
  }

  // Renderers
  function renderHeaderUnit() {
    document.getElementById('unitLabel').textContent = state.unit;
    document.getElementById('unitSubLabel').textContent = state.unit === 'kg' ? '→ lb 보기' : '→ kg 보기';
    document.getElementById('modalUnitSpan').textContent = state.unit;
  }

  function renderWeekdays() {
    const bar = document.getElementById('weekdayBar');
    const todayKey = getTodayKey();
    bar.innerHTML = '';

    DAYS.forEach((d) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const hasRoutine = (state.routines[d.key] || []).length > 0;
      btn.className = [
        'day-btn',
        state.selectedDay === d.key ? 'active' : '',
        d.key === todayKey ? 'is-today' : '',
        hasRoutine ? 'has-routine' : ''
      ]
        .filter(Boolean)
        .join(' ');

      btn.innerHTML = `<span>${d.label}</span><span class="day-dot"></span>`;
      btn.addEventListener('click', () => {
        state.selectedDay = d.key;
        saveState();
        renderAll();
      });
      bar.appendChild(btn);
    });
  }

  function renderWorkoutView() {
    const dayObj = DAYS.find((d) => d.key === state.selectedDay) || DAYS[0];
    const routine = state.routines[dayObj.key] || [];
    const session = ensureDaySession(dayObj.key);

    document.getElementById('selectedDayTitle').textContent = `${dayObj.full} 운동`;
    const listEl = document.getElementById('workoutExerciseList');
    listEl.innerHTML = '';

    let totalSets = 0;
    let doneSets = 0;

    if (routine.length === 0) {
      document.getElementById('selectedDaySubtitle').textContent = '등록된 운동이 없어요';
      document.getElementById('dayProgressBadge').textContent = '0 / 0 세트';
      document.getElementById('dayProgressFill').style.width = '0%';
      listEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-emoji">🐶</div>
          <p><strong>${dayObj.full}</strong>에는 아직 운동이 없어요!</p>
          <p class="muted-text">아래 '＋ 운동 추가'를 누르거나, '루틴 관리' 탭에서 추천 분할 루틴을 불러와 보세요.</p>
        </div>
      `;
      return;
    }

    document.getElementById('selectedDaySubtitle').textContent = `${routine.length}개 종목 · 완료 시 자동 휴식 타이머`;

    routine.forEach((ex) => {
      const sets = session.exercises[ex.id] || [];
      totalSets += sets.length;
      const exDoneCount = sets.filter((s) => s.done).length;
      doneSets += exDoneCount;

      const prev = state.lastRecords[ex.name];
      const prevText = prev
        ? `지난번: ${toDisplayWeight(prev.weightKg)}${state.unit}×${prev.reps}`
        : '첫 기록!';

      const pr = state.prs[ex.name];
      const prBadge = pr && pr.max1RMKg > 0
        ? `<span class="pr-badge">🏆 1RM ${toDisplayWeight(pr.max1RMKg)}${state.unit}</span>`
        : '';

      const partBadge = ex.part ? `<span class="part-badge">${escapeHtml(ex.part)}</span>` : '';
      const libMatch = !ex.tip ? findLibraryMatch(ex.name) : null;
      const tipText = ex.tip || (libMatch ? libMatch.tip : '');

      const card = document.createElement('div');
      card.className = `exercise-card ${sets.length > 0 && exDoneCount === sets.length ? 'all-done' : ''}`;

      const restOptions = [30, 45, 60, 90, 120, 150, 180]
        .concat(![30, 45, 60, 90, 120, 150, 180].includes(ex.restSec) ? [ex.restSec] : [])
        .sort((a, b) => a - b);

      card.innerHTML = `
        <div class="ex-card-header">
          <div>
            <h3 class="ex-title">${escapeHtml(ex.name)}</h3>
            <div class="ex-meta">
              ${partBadge}
              <span class="meta-pill">목표 ${ex.targetSets}×${ex.targetReps}</span>
              <span class="meta-pill prev-pill">${prevText}</span>
              ${prBadge}
            </div>
          </div>
          <select class="rest-select-inline" aria-label="휴식시간 선택">
            ${restOptions
              .map(
                (sec) =>
                  `<option value="${sec}" ${sec === ex.restSec ? 'selected' : ''}>⏱ ${formatSecLabel(sec)}</option>`
              )
              .join('')}
          </select>
        </div>
        ${tipText ? `<div class="ex-tip-box">💡 ${escapeHtml(tipText)}</div>` : ''}
        <div class="ex-memo-row">
          <input type="text" class="ex-memo-input" value="${escapeHtml(ex.note || '')}" placeholder="📝 기구 세팅 / 메모 (예: 의자 4칸, 스트랩)" />
        </div>
        <div class="sets-container"></div>
        <div class="ex-card-footer">
          <button type="button" class="btn btn-secondary btn-sm add-set-btn">＋ 세트 추가</button>
          <button type="button" class="btn btn-secondary btn-sm remove-set-btn">－ 세트 빼기</button>
        </div>
      `;

      card.querySelector('.rest-select-inline').addEventListener('change', (e) => {
        ex.restSec = Number(e.target.value);
        saveState();
        showToast(`⏱ ${ex.name} 휴식 ${formatSecLabel(ex.restSec)}로 저장!`);
      });

      card.querySelector('.ex-memo-input').addEventListener('change', (e) => {
        ex.note = e.target.value.trim();
        saveState();
      });

      const setsContainer = card.querySelector('.sets-container');
      sets.forEach((setObj, idx) => {
        const sType = setObj.type || 'normal';
        const typeLabel = sType === 'W' ? 'W' : sType === 'D' ? 'D' : String(idx + 1);
        const est1RM = calcEst1RM(setObj.weightKg, setObj.reps);
        const rmHint = est1RM > 0 ? `1RM ${toDisplayWeight(est1RM)}${state.unit}` : formatConvertedHint(setObj.weightKg);

        const row = document.createElement('div');
        row.className = `set-row ${setObj.done ? 'done' : ''}`;
        row.innerHTML = `
          <button type="button" class="set-type-btn type-${sType}" title="눌러서 세트 종류 변경 (일반 / W웜업 / D드롭)">${typeLabel}</button>
          <div class="input-wrap">
            <div class="input-box">
              <input type="number" step="0.5" min="0" class="weight-input" value="${toDisplayWeight(setObj.weightKg)}" aria-label="무게" />
              <span class="input-unit">${state.unit}</span>
            </div>
            <span class="converted-hint">${formatConvertedHint(setObj.weightKg)}</span>
          </div>
          <div class="input-wrap">
            <div class="input-box">
              <input type="number" step="1" min="1" class="reps-input" value="${setObj.reps}" aria-label="반복횟수" />
              <span class="input-unit">회</span>
            </div>
            <span class="converted-hint rm-hint">${rmHint}</span>
          </div>
          <button type="button" class="check-paw-btn" aria-label="세트 완료">
            ${setObj.done ? '🐾' : '🦴'}
          </button>
        `;

        row.querySelector('.set-type-btn').addEventListener('click', () => {
          const order = ['normal', 'W', 'D'];
          const next = order[(order.indexOf(sType) + 1) % order.length];
          setObj.type = next;
          saveState();
          renderWorkoutView();
        });

        const weightInput = row.querySelector('.weight-input');
        const repsInput = row.querySelector('.reps-input');
        const hintEl = row.querySelector('.converted-hint');
        const rmEl = row.querySelector('.rm-hint');

        weightInput.addEventListener('change', (e) => {
          setObj.weightKg = toKg(e.target.value);
          hintEl.textContent = formatConvertedHint(setObj.weightKg);
          const next1RM = calcEst1RM(setObj.weightKg, setObj.reps);
          rmEl.textContent = next1RM > 0 ? `1RM ${toDisplayWeight(next1RM)}${state.unit}` : `목표 ${ex.targetReps}회`;
          saveState();
        });

        repsInput.addEventListener('change', (e) => {
          setObj.reps = Math.max(1, parseInt(e.target.value, 10) || 1);
          const next1RM = calcEst1RM(setObj.weightKg, setObj.reps);
          rmEl.textContent = next1RM > 0 ? `1RM ${toDisplayWeight(next1RM)}${state.unit}` : `목표 ${ex.targetReps}회`;
          saveState();
        });

        row.querySelector('.check-paw-btn').addEventListener('click', () => {
          unlockAudio();
          setObj.done = !setObj.done;
          saveState();

          let beatPR = false;
          if (setObj.done && sType !== 'W') {
            beatPR = checkAndUpdatePR(ex.name, setObj.weightKg, setObj.reps);
          }

          renderWorkoutView();

          if (setObj.done) {
            startRestTimer(ex.restSec, ex.name);
            if (beatPR) {
              setChaekySpeech('pr');
              showToast(`🏆 ${ex.name} 신기록(PR) 달성!!`);
            } else {
              setChaekySpeech('resting');
            }
          }
        });

        setsContainer.appendChild(row);
      });

      card.querySelector('.add-set-btn').addEventListener('click', () => {
        const last = sets[sets.length - 1] || { weightKg: ex.defaultWeightKg, reps: ex.targetReps };
        sets.push({ weightKg: last.weightKg, reps: last.reps, type: 'normal', done: false });
        saveState();
        renderWorkoutView();
      });

      card.querySelector('.remove-set-btn').addEventListener('click', () => {
        if (sets.length <= 1) {
          showToast('최소 1세트는 있어야 해요!');
          return;
        }
        sets.pop();
        saveState();
        renderWorkoutView();
      });

      listEl.appendChild(card);
    });

    document.getElementById('dayProgressBadge').textContent = `${doneSets} / ${totalSets} 세트`;
    const pct = totalSets > 0 ? Math.round((doneSets / totalSets) * 100) : 0;
    document.getElementById('dayProgressFill').style.width = `${pct}%`;
  }

  function renderRoutineManageView() {
    const dayObj = DAYS.find((d) => d.key === state.selectedDay) || DAYS[0];
    document.getElementById('routineDayTitle').textContent = `${dayObj.full} 루틴 편집`;

    const listEl = document.getElementById('routineManageList');
    const routine = state.routines[dayObj.key] || [];
    listEl.innerHTML = '';

    if (routine.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-emoji">📋</div>
          <p>${dayObj.full} 루틴이 비어 있어요.</p>
          <p class="muted-text">'＋ 운동 추가' 또는 '✨ 추천 분할 루틴 불러오기'를 눌러보세요!</p>
        </div>
      `;
      return;
    }

    routine.forEach((ex, idx) => {
      const item = document.createElement('div');
      item.className = 'routine-item';
      item.innerHTML = `
        <div>
          <h4>${idx + 1}. ${escapeHtml(ex.name)} ${ex.part ? `<span class="part-badge">${escapeHtml(ex.part)}</span>` : ''}</h4>
          <p class="muted-text">
            ${ex.targetSets}세트 × ${ex.targetReps}회 · 기본 ${toDisplayWeight(ex.defaultWeightKg)}${state.unit} · 휴식 ${formatSecLabel(ex.restSec)}
          </p>
        </div>
        <div class="routine-actions">
          <button type="button" class="btn btn-secondary btn-sm order-btn up-btn" ${idx === 0 ? 'disabled' : ''}>▲</button>
          <button type="button" class="btn btn-secondary btn-sm order-btn down-btn" ${idx === routine.length - 1 ? 'disabled' : ''}>▼</button>
          <button type="button" class="btn btn-secondary btn-sm edit-ex-btn">수정</button>
          <button type="button" class="btn btn-secondary btn-sm del-ex-btn">삭제</button>
        </div>
      `;

      item.querySelector('.up-btn').addEventListener('click', () => {
        if (idx === 0) return;
        [routine[idx - 1], routine[idx]] = [routine[idx], routine[idx - 1]];
        saveState();
        renderAll();
      });

      item.querySelector('.down-btn').addEventListener('click', () => {
        if (idx >= routine.length - 1) return;
        [routine[idx], routine[idx + 1]] = [routine[idx + 1], routine[idx]];
        saveState();
        renderAll();
      });

      item.querySelector('.edit-ex-btn').addEventListener('click', () => openExerciseModal(ex));
      item.querySelector('.del-ex-btn').addEventListener('click', () => {
        if (!confirm(`'${ex.name}'을(를) ${dayObj.full} 루틴에서 삭제할까요?`)) return;
        state.routines[dayObj.key] = routine.filter((r) => r.id !== ex.id);
        if (state.sessions[dayObj.key]?.exercises) {
          delete state.sessions[dayObj.key].exercises[ex.id];
        }
        saveState();
        renderAll();
        showToast('삭제되었어요 🐾');
      });

      listEl.appendChild(item);
    });
  }

  function renderHistoryView() {
    document.getElementById('soundToggle').checked = state.soundEnabled;
    document.getElementById('vibrateToggle').checked = state.vibrateEnabled;
    document.getElementById('historyCountBadge').textContent = `${state.history.length}회 완료`;

    const listEl = document.getElementById('historyList');
    listEl.innerHTML = '';

    if (state.history.length === 0) {
      listEl.innerHTML = `<p class="muted-text">아직 완료된 운동 기록이 없어요. 오늘 운동을 완료해 보세요! 🐶</p>`;
      return;
    }

    state.history.slice(0, 20).forEach((entry) => {
      const div = document.createElement('div');
      div.className = 'history-item';
      const volDisplay =
        state.unit === 'kg'
          ? `${Math.round(entry.totalVolumeKg)} kg`
          : `${Math.round(entry.totalVolumeKg * KG_TO_LB)} lb`;
      div.innerHTML = `
        <div class="history-item-top">
          <span>🦴 ${entry.dateStr} (${entry.dayLabel})</span>
          <span>${entry.totalSets}세트 · 총 볼륨 ${volDisplay}</span>
        </div>
        <p class="muted-text">${escapeHtml(entry.summaryText || '')}</p>
      `;
      listEl.appendChild(div);
    });
  }

  function renderAll() {
    applyTheme();
    renderHeaderUnit();
    renderWeekdays();
    renderWorkoutView();
    renderRoutineManageView();
    renderHistoryView();
  }

  // Exercise Library Picker in Modal
  function renderPartTabs() {
    const container = document.getElementById('partFilterTabs');
    container.innerHTML = '';
    CHAEKY_DATA.BODY_PARTS.forEach((part) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `part-tab ${activePartFilter === part ? 'active' : ''}`;
      btn.textContent = part;
      btn.addEventListener('click', () => {
        activePartFilter = part;
        renderPartTabs();
        renderLibraryResults();
      });
      container.appendChild(btn);
    });
  }

  function renderLibraryResults() {
    const container = document.getElementById('libraryResults');
    const q = (document.getElementById('exerciseSearchInput').value || '').trim().toLowerCase();

    const filtered = CHAEKY_DATA.EXERCISE_LIBRARY.filter((ex) => {
      const partOk = activePartFilter === '전체' || ex.part === activePartFilter;
      const queryOk = !q || ex.name.toLowerCase().includes(q) || ex.eq.toLowerCase().includes(q) || ex.part.includes(q);
      return partOk && queryOk;
    });

    container.innerHTML = '';
    if (filtered.length === 0) {
      container.innerHTML = `<p class="muted-text" style="padding:8px;">검색 결과가 없어요. 아래 입력칸에 직접 운동 이름을 적어 추가할 수 있어요!</p>`;
      return;
    }

    filtered.forEach((ex) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lib-item';
      btn.innerHTML = `
        <div>
          <div class="lib-item-title">${escapeHtml(ex.name)}</div>
          <div class="lib-item-sub">${escapeHtml(ex.part)} · ${escapeHtml(ex.eq)} · ${ex.sets}×${ex.reps} · 휴식 ${formatSecLabel(ex.restSec)}</div>
        </div>
        <span class="part-badge">선택</span>
      `;
      btn.addEventListener('click', () => {
        document.getElementById('exNameInput').value = ex.name;
        document.getElementById('exPartInput').value = ex.part;
        document.getElementById('exTipInput').value = ex.tip || '';
        document.getElementById('exSetsInput').value = ex.sets;
        document.getElementById('exRepsInput').value = ex.reps;
        document.getElementById('exWeightInput').value = toDisplayWeight(ex.weightKg);
        setModalRestSec(ex.restSec);
        showToast(`'${ex.name}' 선택됨! 저장하기를 눌러주세요`);
      });
      container.appendChild(btn);
    });
  }

  function setModalRestSec(sec) {
    document.getElementById('exRestInput').value = sec;
    document.querySelectorAll('#restChips .chip').forEach((c) => {
      c.classList.toggle('active', Number(c.dataset.sec) === Number(sec));
    });
  }

  function openExerciseModal(existing = null) {
    document.getElementById('modalTitle').textContent = existing ? '운동 수정하기 🐾' : '운동 추가하기 🐾';
    document.getElementById('editExerciseId').value = existing ? existing.id : '';
    document.getElementById('exNameInput').value = existing ? existing.name : '';
    document.getElementById('exPartInput').value = existing ? (existing.part || '기타') : '기타';
    document.getElementById('exTipInput').value = existing ? (existing.tip || '') : '';
    document.getElementById('exSetsInput').value = existing ? existing.targetSets : 4;
    document.getElementById('exRepsInput').value = existing ? existing.targetReps : 10;
    document.getElementById('exWeightInput').value = existing ? toDisplayWeight(existing.defaultWeightKg) : toDisplayWeight(20);
    document.getElementById('exNoteInput').value = existing ? (existing.note || '') : '';
    setModalRestSec(existing ? existing.restSec : 90);

    document.getElementById('libraryPickerBox').style.display = existing ? 'none' : 'block';
    if (!existing) {
      document.getElementById('exerciseSearchInput').value = '';
      renderPartTabs();
      renderLibraryResults();
    }
    document.getElementById('exerciseModal').classList.remove('hidden');
  }

  function closeExerciseModal() {
    document.getElementById('exerciseModal').classList.add('hidden');
  }

  // Templates Modal
  function openTemplateModal() {
    const listEl = document.getElementById('templateList');
    listEl.innerHTML = '';

    CHAEKY_DATA.ROUTINE_TEMPLATES.forEach((tpl) => {
      const card = document.createElement('div');
      card.className = 'template-card';
      const dayBadges = Object.keys(tpl.days)
        .map((k) => {
          const d = DAYS.find((item) => item.key === k);
          return d ? `${d.label}(${tpl.days[k].length}종)` : k;
        })
        .join(' · ');

      card.innerHTML = `
        <h4>${escapeHtml(tpl.title)}</h4>
        <p class="muted-text mb-12">${escapeHtml(tpl.desc)}<br><strong>구성:</strong> ${dayBadges}</p>
        <button type="button" class="btn btn-primary full-width apply-tpl-btn">이 루틴으로 세팅하기 🐶</button>
      `;

      card.querySelector('.apply-tpl-btn').addEventListener('click', () => {
        if (!confirm(`'${tpl.title}'을(를) 적용할까요? 기존 요일별 루틴이 이 템플릿으로 바뀝니다.`)) return;

        DAYS.forEach((d) => {
          state.routines[d.key] = [];
        });

        Object.entries(tpl.days).forEach(([dayKey, exList]) => {
          state.routines[dayKey] = exList.map((item) => {
            const lib = findLibraryMatch(item.name);
            return {
              id: uid(),
              name: item.name,
              part: lib ? lib.part : '기타',
              targetSets: item.sets,
              targetReps: item.reps,
              defaultWeightKg: item.weightKg,
              restSec: item.restSec,
              tip: lib ? lib.tip : '',
              note: ''
            };
          });
        });

        state.sessions = {};
        const firstDay = Object.keys(tpl.days)[0];
        if (firstDay) state.selectedDay = firstDay;
        saveState();
        document.getElementById('templateModal').classList.add('hidden');
        renderAll();
        showToast('✨ 추천 루틴 세팅 완료! 채키랑 시작해요!');
      });

      listEl.appendChild(card);
    });

    document.getElementById('templateModal').classList.remove('hidden');
  }

  // Copy Day Modal
  function openCopyDayModal() {
    const sourceDay = DAYS.find((d) => d.key === state.selectedDay) || DAYS[0];
    const sourceRoutine = state.routines[sourceDay.key] || [];
    if (sourceRoutine.length === 0) {
      showToast('복사할 운동이 현재 요일에 없어요!');
      return;
    }

    document.getElementById('copyDayModalTitle').textContent = `📋 ${sourceDay.full} 루틴 복사하기`;
    const grid = document.getElementById('copyDayGrid');
    grid.innerHTML = '';

    DAYS.forEach((d) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-secondary';
      btn.textContent = d.label;
      if (d.key === sourceDay.key) {
        btn.disabled = true;
        btn.style.opacity = '0.4';
      }
      btn.addEventListener('click', () => {
        if ((state.routines[d.key] || []).length > 0) {
          if (!confirm(`${d.full}에 이미 운동이 있어요. 덮어쓸까요?`)) return;
        }
        state.routines[d.key] = sourceRoutine.map((ex) => ({ ...ex, id: uid() }));
        delete state.sessions[d.key];
        saveState();
        document.getElementById('copyDayModal').classList.add('hidden');
        renderAll();
        showToast(`📋 ${sourceDay.label} → ${d.label}요일로 복사 완료!`);
      });
      grid.appendChild(btn);
    });

    document.getElementById('copyDayModal').classList.remove('hidden');
  }

  // Finish Workout
  function finishWorkout() {
    const dayObj = DAYS.find((d) => d.key === state.selectedDay) || DAYS[0];
    const routine = state.routines[dayObj.key] || [];
    const session = ensureDaySession(dayObj.key);

    let completedSets = 0;
    let totalVolumeKg = 0;
    const summaryParts = [];

    routine.forEach((ex) => {
      const sets = session.exercises[ex.id] || [];
      const doneList = sets.filter((s) => s.done);
      if (doneList.length > 0) {
        completedSets += doneList.length;
        let maxW = 0;
        let lastReps = ex.targetReps;
        doneList.forEach((s) => {
          totalVolumeKg += (Number(s.weightKg) || 0) * (Number(s.reps) || 0);
          if (s.weightKg >= maxW) {
            maxW = s.weightKg;
            lastReps = s.reps;
          }
          if ((s.type || 'normal') !== 'W') {
            checkAndUpdatePR(ex.name, s.weightKg, s.reps);
          }
        });
        state.lastRecords[ex.name] = {
          weightKg: maxW,
          reps: lastReps,
          dateStr: getTodayDateStr()
        };
        summaryParts.push(`${ex.name}(${doneList.length}세트)`);
      }
    });

    if (completedSets === 0) {
      showToast('완료 체크된 세트가 아직 없어요! 🦴');
      return;
    }

    state.history.unshift({
      id: uid(),
      dateStr: getTodayDateStr(),
      dayKey: dayObj.key,
      dayLabel: dayObj.label,
      totalSets: completedSets,
      totalVolumeKg,
      summaryText: summaryParts.join(', ')
    });

    routine.forEach((ex) => {
      const sets = session.exercises[ex.id] || [];
      sets.forEach((s) => {
        s.done = false;
      });
    });

    stopRestTimer();
    saveState();
    renderAll();
    setChaekySpeech('finished');
    showToast('🐶 오늘 운동 기록 저장 완료!');
  }

  // Backup Export / Import
  function exportJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chaeky-workout-backup-${getTodayDateStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('💾 백업 파일이 저장되었어요!');
  }

  function importJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (!parsed || typeof parsed !== 'object' || !parsed.routines) {
          throw new Error('Invalid format');
        }
        const base = createDefaultState();
        state = { ...base, ...parsed };
        saveState();
        renderAll();
        showToast('✅ 백업 데이터를 불러왔어요!');
      } catch {
        showToast('❌ 올바른 백업 JSON 파일이 아니에요.');
      }
    };
    reader.readAsText(file);
  }

  // Helpers
  function formatSecLabel(sec) {
    if (sec >= 60 && sec % 60 === 0) return `${sec / 60}분`;
    return `${sec}초`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Event Bindings
  function bindEvents() {
    const toggleTheme = () => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      saveState();
      applyTheme();
      showToast(state.theme === 'light' ? '🌸 크림 파스텔 모드 ON!' : '🌙 다크 브라운 모드 ON!');
    };

    document.getElementById('themeToggleBtn').addEventListener('click', toggleTheme);
    document.getElementById('lightModeToggle').addEventListener('change', (e) => {
      state.theme = e.target.checked ? 'light' : 'dark';
      saveState();
      applyTheme();
    });

    document.getElementById('unitToggleBtn').addEventListener('click', () => {
      state.unit = state.unit === 'kg' ? 'lb' : 'kg';
      saveState();
      renderAll();
      showToast(`단위를 ${state.unit}로 바꿨어요!`);
    });

    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        document.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(target).classList.add('active');
      });
    });

    document.querySelectorAll('#restChips .chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        setModalRestSec(Number(chip.dataset.sec));
      });
    });

    document.getElementById('exerciseSearchInput').addEventListener('input', renderLibraryResults);

    document.getElementById('quickAddExerciseBtn').addEventListener('click', () => openExerciseModal());
    document.getElementById('openAddModalBtn').addEventListener('click', () => openExerciseModal());
    document.getElementById('closeModalBtn').addEventListener('click', closeExerciseModal);
    document.getElementById('exerciseModal').addEventListener('click', (e) => {
      if (e.target.id === 'exerciseModal') closeExerciseModal();
    });

    document.getElementById('openTemplateModalBtn').addEventListener('click', openTemplateModal);
    document.getElementById('closeTemplateModalBtn').addEventListener('click', () => {
      document.getElementById('templateModal').classList.add('hidden');
    });
    document.getElementById('templateModal').addEventListener('click', (e) => {
      if (e.target.id === 'templateModal') document.getElementById('templateModal').classList.add('hidden');
    });

    document.getElementById('openCopyDayModalBtn').addEventListener('click', openCopyDayModal);
    document.getElementById('closeCopyDayModalBtn').addEventListener('click', () => {
      document.getElementById('copyDayModal').classList.add('hidden');
    });
    document.getElementById('copyDayModal').addEventListener('click', (e) => {
      if (e.target.id === 'copyDayModal') document.getElementById('copyDayModal').classList.add('hidden');
    });

    document.getElementById('exerciseForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('editExerciseId').value;
      const name = document.getElementById('exNameInput').value.trim();
      const part = document.getElementById('exPartInput').value || '기타';
      const tip = document.getElementById('exTipInput').value || '';
      const targetSets = Math.max(1, parseInt(document.getElementById('exSetsInput').value, 10) || 4);
      const targetReps = Math.max(1, parseInt(document.getElementById('exRepsInput').value, 10) || 10);
      const defaultWeightKg = toKg(document.getElementById('exWeightInput').value);
      const restSec = Math.max(5, parseInt(document.getElementById('exRestInput').value, 10) || 90);
      const note = document.getElementById('exNoteInput').value.trim();

      if (!name) return;

      const list = state.routines[state.selectedDay] || [];
      if (id) {
        const target = list.find((item) => item.id === id);
        if (target) {
          target.name = name;
          target.part = part;
          target.tip = tip;
          target.targetSets = targetSets;
          target.targetReps = targetReps;
          target.defaultWeightKg = defaultWeightKg;
          target.restSec = restSec;
          target.note = note;
        }
        if (state.sessions[state.selectedDay]?.exercises) {
          delete state.sessions[state.selectedDay].exercises[id];
        }
        showToast('운동이 수정되었어요 🐾');
      } else {
        const lib = findLibraryMatch(name);
        list.push({
          id: uid(),
          name,
          part: lib ? lib.part : part,
          targetSets,
          targetReps,
          defaultWeightKg,
          restSec,
          tip: lib ? lib.tip : tip,
          note
        });
        state.routines[state.selectedDay] = list;
        showToast(`'${name}' 추가 완료! 🐶`);
      }

      saveState();
      closeExerciseModal();
      renderAll();
    });

    document.getElementById('finishWorkoutBtn').addEventListener('click', finishWorkout);
    document.getElementById('timerMinusBtn').addEventListener('click', () => adjustTimer(-15));
    document.getElementById('timerPlusBtn').addEventListener('click', () => adjustTimer(15));
    document.getElementById('timerSkipBtn').addEventListener('click', stopRestTimer);

    document.getElementById('soundToggle').addEventListener('change', (e) => {
      state.soundEnabled = e.target.checked;
      saveState();
    });
    document.getElementById('vibrateToggle').addEventListener('change', (e) => {
      state.vibrateEnabled = e.target.checked;
      saveState();
    });
    document.getElementById('testSoundBtn').addEventListener('click', () => {
      unlockAudio();
      playBeepPattern();
      triggerVibration();
      showToast('🔔 채키 알림 테스트!');
    });

    document.getElementById('exportJsonBtn').addEventListener('click', exportJson);
    document.getElementById('importJsonInput').addEventListener('change', (e) => {
      importJson(e.target.files[0]);
      e.target.value = '';
    });

    document.getElementById('resetAllBtn').addEventListener('click', () => {
      if (!confirm('정말 모든 루틴과 기록을 초기화할까요? (백업하지 않은 기록은 사라집니다)')) return;
      state = createDefaultState();
      saveState();
      renderAll();
      showToast('초기화 완료! 🐾');
    });
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  bindEvents();
  renderAll();
})();
