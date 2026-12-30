// Shared LocalStorage State Engine, Date/Schedule Helpers, and Common Shell Utilities

(function () {
  const STORAGE_KEY = 'react_learning_tracker_v1';

  function getChapters() {
    return window.CHAPTERS_DATA || [];
  }

  function getConfig() {
    return window.LEARNING_CONFIG || {};
  }

  function buildInitialChaptersMap() {
    const map = {};
    getChapters().forEach((ch) => {
      map[String(ch.day)] = {
        status: 'not_started',
        progress: 0,
        completedAt: null,
        checklist: new Array((ch.checklist || []).length).fill(false),
        notes: '',
        topicDone: false,
        practicalDone: false,
        code: null,
        updatedAt: 0,
      };
    });
    return map;
  }

  function getInitialState() {
    return {
      version: 1,
      chapters: buildInitialChaptersMap(),
      lastOpenedChapter: null,
      recentActivity: [],
    };
  }

  function loadState() {
    const base = getInitialState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return base;

      const mergedChapters = { ...base.chapters };
      if (parsed.chapters && typeof parsed.chapters === 'object') {
        getChapters().forEach((ch) => {
          const key = String(ch.day);
          const saved = parsed.chapters[key];
          if (saved && typeof saved === 'object') {
            const targetLen = (ch.checklist || []).length;
            const savedChecklist = Array.isArray(saved.checklist) ? saved.checklist : [];
            const checklist = new Array(targetLen).fill(false).map((_, i) => Boolean(savedChecklist[i]));
            const status = ['not_started', 'in_progress', 'completed'].includes(saved.status)
              ? saved.status
              : 'not_started';
            mergedChapters[key] = {
              status,
              progress: typeof saved.progress === 'number' ? Math.max(0, Math.min(100, saved.progress)) : 0,
              completedAt: saved.completedAt || null,
              checklist,
              notes: typeof saved.notes === 'string' ? saved.notes : '',
              topicDone: saved.topicDone ?? status === 'completed',
              practicalDone: saved.practicalDone ?? status === 'completed',
              code: saved.code || null,
              updatedAt: saved.updatedAt || 0,
            };
          }
        });
      }

      return {
        version: 1,
        chapters: mergedChapters,
        lastOpenedChapter:
          typeof parsed.lastOpenedChapter === 'number' ? parsed.lastOpenedChapter : null,
        recentActivity: Array.isArray(parsed.recentActivity) ? parsed.recentActivity.slice(0, 50) : [],
      };
    } catch (err) {
      console.error('Failed to read LocalStorage state:', err);
      return base;
    }
  }

  function saveState(state, fromCloud) {
    try {
      if (!fromCloud) {
        const old = loadState().chapters;
        Object.entries(state.chapters).forEach(([k, c]) => {
          if (JSON.stringify({ ...c, updatedAt: 0 }) !== JSON.stringify({ ...old[k], updatedAt: 0 })) c.updatedAt = Date.now();
        });
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (!fromCloud) window.dispatchEvent(new Event('tracker:saved'));
    } catch (err) {
      console.error('Failed to save LocalStorage state:', err);
    }
  }

  function resetAllProgress() {
    const fresh = getInitialState();
    Object.values(fresh.chapters).forEach((c) => (c.updatedAt = Date.now()));
    saveState(fresh);
    return fresh;
  }

  function computeChecklistProgress(chState) {
    const list = chState.checklist || [];
    if (!list.length) return chState.status === 'in_progress' ? 25 : 0;
    const checked = list.filter(Boolean).length;
    if (checked === 0) return chState.status === 'in_progress' ? 15 : 0;
    // Keep non-completed progress capped at 95% until explicitly marked complete
    return Math.min(95, Math.round((checked / list.length) * 100));
  }

  function pushActivity(state, day, action) {
    const ch = getChapters().find((c) => c.day === day);
    if (!ch) return;
    const entry = {
      id: `${day}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      day,
      title: ch.title,
      action,
      timestamp: new Date().toISOString(),
    };
    state.recentActivity = [entry, ...(state.recentActivity || [])].slice(0, 40);
  }

  function markChapterOpened(day) {
    const state = loadState();
    state.lastOpenedChapter = day;
    saveState(state);
    return state;
  }

  function toggleChapterComplete(day) {
    const state = loadState();
    const key = String(day);
    const cur = state.chapters[key];
    if (!cur) return state;

    if (cur.status === 'completed') {
      const hasWork = (cur.checklist || []).some(Boolean) || (cur.notes || '').trim().length > 0;
      cur.status = hasWork ? 'in_progress' : 'not_started';
      cur.completedAt = null;
      cur.progress = computeChecklistProgress(cur);
      pushActivity(state, day, 'reopened');
    } else {
      cur.status = 'completed';
      cur.progress = 100;
      cur.completedAt = new Date().toISOString();
      state.lastOpenedChapter = day;
      pushActivity(state, day, 'completed');
    }
    cur.topicDone = cur.practicalDone = cur.status === 'completed';

    saveState(state);
    return state;
  }

  function togglePart(day, part) {
    const state = loadState();
    const cur = state.chapters[String(day)];
    cur[part] = !cur[part];
    const both = cur.topicDone && cur.practicalDone;
    cur.status = both ? 'completed' : cur.topicDone || cur.practicalDone ? 'in_progress' : 'not_started';
    cur.progress = both ? 100 : cur.status === 'in_progress' ? 50 : 0;
    cur.completedAt = both ? new Date().toISOString() : null;
    saveState(state);
  }

  function saveCode(day, code) {
    const state = loadState();
    state.chapters[String(day)].code = code;
    saveState(state);
  }

  function toggleChapterInProgress(day) {
    const state = loadState();
    const key = String(day);
    const cur = state.chapters[key];
    if (!cur || cur.status === 'completed') return state;

    if (cur.status === 'in_progress') {
      cur.status = 'not_started';
      cur.progress = 0;
    } else {
      cur.status = 'in_progress';
      cur.progress = Math.max(20, computeChecklistProgress(cur));
      state.lastOpenedChapter = day;
      pushActivity(state, day, 'started');
    }

    saveState(state);
    return state;
  }

  function toggleChecklistItem(day, index) {
    const state = loadState();
    const key = String(day);
    const cur = state.chapters[key];
    if (!cur || index < 0 || index >= cur.checklist.length) return state;

    cur.checklist[index] = !cur.checklist[index];
    if (cur.status !== 'completed') {
      const anyChecked = cur.checklist.some(Boolean) || (cur.notes || '').trim().length > 0;
      cur.status = anyChecked ? 'in_progress' : 'not_started';
      cur.progress = computeChecklistProgress(cur);
    }
    state.lastOpenedChapter = day;
    saveState(state);
    return state;
  }

  function saveChapterNotes(day, notes) {
    const state = loadState();
    const key = String(day);
    const cur = state.chapters[key];
    if (!cur) return state;

    cur.notes = notes;
    if (cur.status !== 'completed') {
      const hasContent = notes.trim().length > 0 || cur.checklist.some(Boolean);
      cur.status = hasContent ? 'in_progress' : 'not_started';
      cur.progress = computeChecklistProgress(cur);
    }
    saveState(state);
    return state;
  }

  // ---- Date Helpers (Local Timezone Safe) ----

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function toLocalDateKey(input) {
    if (!input) return null;
    if (typeof input === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(input)) return input;
    const d = input instanceof Date ? input : new Date(input);
    if (Number.isNaN(d.getTime())) return null;
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }

  function parseDateKey(dateKey) {
    const [y, m, d] = dateKey.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function getTodayDateKey() {
    return toLocalDateKey(new Date());
  }

  function diffDays(dateKeyA, dateKeyB) {
    const a = parseDateKey(dateKeyA);
    const b = parseDateKey(dateKeyB);
    const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
    const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
    return Math.round((utcA - utcB) / 86400000);
  }

  function addDays(dateKey, delta) {
    const d = parseDateKey(dateKey);
    d.setDate(d.getDate() + delta);
    return toLocalDateKey(d);
  }

  const MONTHS_FULL = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const DAYS_FULL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function formatLongDate(dateKeyOrDate, includeWeekday = false) {
    const key = toLocalDateKey(dateKeyOrDate);
    if (!key) return '';
    const d = parseDateKey(key);
    const base = `${d.getDate()} ${MONTHS_FULL[d.getMonth()]} ${d.getFullYear()}`;
    return includeWeekday ? `${DAYS_FULL[d.getDay()]}, ${base}` : base;
  }

  function formatShortDate(dateKeyOrDate) {
    const key = toLocalDateKey(dateKeyOrDate);
    if (!key) return '';
    const d = parseDateKey(key);
    return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()}`;
  }

  function formatDateTime(isoString) {
    if (!isoString) return '';
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return '';
    const timeStr = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    return `${formatShortDate(d)}, ${timeStr}`;
  }

  function getCompletionTiming(chapter, chState) {
    if (!chState || chState.status !== 'completed' || !chState.completedAt) return null;
    const completedKey = toLocalDateKey(chState.completedAt);
    if (!completedKey) return null;
    const diff = diffDays(completedKey, chapter.plannedDate);
    if (diff < 0) {
      const abs = Math.abs(diff);
      return { type: 'early', daysDiff: diff, label: `${abs} day${abs === 1 ? '' : 's'} early` };
    }
    if (diff === 0) {
      return { type: 'ontime', daysDiff: 0, label: 'Completed on time' };
    }
    return { type: 'late', daysDiff: diff, label: `${diff} day${diff === 1 ? '' : 's'} late` };
  }

  function getScheduleStatus(chapter, chState) {
    if (chState && chState.status === 'completed') return 'completed';
    const todayKey = getTodayDateKey();
    if (chapter.plannedDate < todayKey) return 'overdue';
    if (chapter.plannedDate === todayKey) return 'due_today';
    return 'pending';
  }

  function calculateStreak(state) {
    const chapters = getChapters();
    const dateSet = new Set();
    chapters.forEach((ch) => {
      const st = state.chapters[String(ch.day)];
      if (st && st.status === 'completed' && st.completedAt) {
        const key = toLocalDateKey(st.completedAt);
        if (key) dateSet.add(key);
      }
    });

    const sortedAsc = Array.from(dateSet).sort();
    if (!sortedAsc.length) {
      return { current: 0, best: 0, activeDays: 0 };
    }

    let best = 1;
    let run = 1;
    for (let i = 1; i < sortedAsc.length; i += 1) {
      if (diffDays(sortedAsc[i], sortedAsc[i - 1]) === 1) {
        run += 1;
        if (run > best) best = run;
      } else {
        run = 1;
      }
    }

    const today = getTodayDateKey();
    const yesterday = addDays(today, -1);
    let current = 0;
    let cursor = dateSet.has(today) ? today : dateSet.has(yesterday) ? yesterday : null;
    while (cursor && dateSet.has(cursor)) {
      current += 1;
      cursor = addDays(cursor, -1);
    }

    return { current, best, activeDays: sortedAsc.length };
  }

  function getDashboardMetrics() {
    const state = loadState();
    const chapters = getChapters();
    const totalChapters = chapters.length;

    let completedCount = 0;
    let inProgressCount = 0;
    let notStartedCount = 0;
    const completedList = [];
    const incompleteList = [];

    chapters.forEach((ch) => {
      const st = state.chapters[String(ch.day)];
      if (st.status === 'completed') {
        completedCount += 1;
        completedList.push({ chapter: ch, state: st });
      } else {
        if (st.status === 'in_progress') inProgressCount += 1;
        else notStartedCount += 1;
        incompleteList.push({ chapter: ch, state: st });
      }
    });

    const remainingCount = totalChapters - completedCount;
    const overallPercent = totalChapters ? Math.round((completedCount / totalChapters) * 100) : 0;
    const streak = calculateStreak(state);

    // Continue learning: lastOpenedChapter if incomplete, else next incomplete chapter
    let continueItem = null;
    if (state.lastOpenedChapter) {
      const lastCh = chapters.find((c) => c.day === state.lastOpenedChapter);
      const lastSt = lastCh ? state.chapters[String(lastCh.day)] : null;
      if (lastCh && lastSt && lastSt.status !== 'completed') {
        continueItem = { chapter: lastCh, state: lastSt };
      }
    }
    const nextIncomplete = incompleteList[0] || null;
    if (!continueItem) continueItem = nextIncomplete;

    const recentCompleted = completedList
      .slice()
      .sort((a, b) => new Date(b.state.completedAt || 0) - new Date(a.state.completedAt || 0))
      .slice(0, 5);

    const upcomingFive = incompleteList.slice(0, 5);

    const weeklyBreakdown = [1, 2, 3, 4].map((w) => {
      const wChapters = chapters.filter((c) => c.weekNumber === w);
      const done = wChapters.filter((c) => state.chapters[String(c.day)].status === 'completed').length;
      return {
        week: w,
        label: `Week ${w}`,
        total: wChapters.length,
        completed: done,
        percent: wChapters.length ? Math.round((done / wChapters.length) * 100) : 0,
      };
    });

    return {
      state,
      totalChapters,
      completedCount,
      inProgressCount,
      notStartedCount,
      remainingCount,
      overallPercent,
      streak,
      continueItem,
      nextIncomplete,
      recentCompleted,
      upcomingFive,
      weeklyBreakdown,
    };
  }

  // ---- Shared UI & Shell Utilities ----

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message, type = 'success') {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span class="toast-dot"></span><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 260);
    }, 2800);
  }

  function initShell(onReset) {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const menuBtn = document.getElementById('mobileMenuBtn');
    const closeSidebarBtn = document.getElementById('closeSidebarBtn');

    function closeMenu() {
      if (sidebar) sidebar.classList.remove('open');
      if (overlay) overlay.classList.remove('open');
    }

    if (menuBtn) {
      menuBtn.addEventListener('click', () => {
        if (sidebar) sidebar.classList.add('open');
        if (overlay) overlay.classList.add('open');
      });
    }
    if (closeSidebarBtn) closeSidebarBtn.addEventListener('click', closeMenu);
    if (overlay) overlay.addEventListener('click', closeMenu);

    // Mini sidebar progress ring/bar
    updateSidebarProgress();

    // Reset progress confirmation modal
    const resetBtn = document.getElementById('resetProgressBtn');
    const resetModal = document.getElementById('resetConfirmModal');
    const cancelResetBtn = document.getElementById('cancelResetBtn');
    const confirmResetBtn = document.getElementById('confirmResetBtn');

    if (resetBtn && resetModal) {
      resetBtn.addEventListener('click', () => {
        resetModal.classList.add('open');
        resetModal.setAttribute('aria-hidden', 'false');
      });
    }
    if (cancelResetBtn && resetModal) {
      cancelResetBtn.addEventListener('click', () => {
        resetModal.classList.remove('open');
        resetModal.setAttribute('aria-hidden', 'true');
      });
    }
    if (resetModal) {
      resetModal.addEventListener('click', (e) => {
        if (e.target === resetModal) {
          resetModal.classList.remove('open');
          resetModal.setAttribute('aria-hidden', 'true');
        }
      });
    }
    if (confirmResetBtn && resetModal) {
      confirmResetBtn.addEventListener('click', () => {
        resetAllProgress();
        resetModal.classList.remove('open');
        resetModal.setAttribute('aria-hidden', 'true');
        updateSidebarProgress();
        if (typeof onReset === 'function') onReset();
        showToast('All learning progress has been reset.', 'info');
      });
    }
  }

  function updateSidebarProgress() {
    const metrics = getDashboardMetrics();
    const fill = document.getElementById('sidebarProgressFill');
    const text = document.getElementById('sidebarProgressText');
    if (fill) fill.style.width = `${metrics.overallPercent}%`;
    if (text) text.textContent = `${metrics.completedCount}/30 Chapters (${metrics.overallPercent}%)`;
  }

  window.TrackerStorage = {
    STORAGE_KEY,
    loadState,
    saveState,
    resetAllProgress,
    markChapterOpened,
    toggleChapterComplete,
    togglePart,
    saveCode,
    toggleChapterInProgress,
    toggleChecklistItem,
    saveChapterNotes,
    toLocalDateKey,
    getTodayDateKey,
    diffDays,
    formatLongDate,
    formatShortDate,
    formatDateTime,
    getCompletionTiming,
    getScheduleStatus,
    getDashboardMetrics,
    escapeHtml,
    showToast,
    initShell,
    updateSidebarProgress,
  };
})();
