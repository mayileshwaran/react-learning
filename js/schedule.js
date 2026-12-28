// Study Schedule Page Controller (schedule.html)

(function () {
  const S = window.TrackerStorage;
  const config = window.LEARNING_CONFIG || {};
  const chapters = window.CHAPTERS_DATA || [];

  const MONTHS = [
    { year: 2026, month: 11, label: 'December 2026' },
    { year: 2027, month: 0, label: 'January 2027' },
    { year: 2027, month: 1, label: 'February 2027' },
  ];

  let currentMonthIdx = 0; // Starts at December 2026 (first planned session is 30 Dec 2026)
  let selectedDateKey = '2026-12-30';

  const dateToChapter = {};
  chapters.forEach((ch) => {
    dateToChapter[ch.plannedDate] = ch;
  });

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function dateKey(year, monthZeroBased, dayNum) {
    return `${year}-${pad2(monthZeroBased + 1)}-${pad2(dayNum)}`;
  }

  function renderCalendar() {
    const state = S.loadState();
    S.updateSidebarProgress();

    const activeMonth = MONTHS[currentMonthIdx];
    const holidays = config.holidays || {};
    const todayKey = S.getTodayDateKey();

    // Month label & buttons
    const titleEl = document.getElementById('calendarMonthTitle');
    if (titleEl) titleEl.textContent = activeMonth.label;

    document.querySelectorAll('[data-month-idx]').forEach((pill) => {
      const idx = Number(pill.getAttribute('data-month-idx'));
      pill.classList.toggle('active', idx === currentMonthIdx);
    });

    const prevBtn = document.getElementById('prevMonthBtn');
    const nextBtn = document.getElementById('nextMonthBtn');
    if (prevBtn) prevBtn.disabled = currentMonthIdx === 0;
    if (nextBtn) nextBtn.disabled = currentMonthIdx === MONTHS.length - 1;

    // Build calendar cells
    const grid = document.getElementById('calendarGrid');
    const firstDayWeekday = new Date(activeMonth.year, activeMonth.month, 1).getDay(); // 0=Sun..6=Sat
    const daysInMonth = new Date(activeMonth.year, activeMonth.month + 1, 0).getDate();

    let html = '';
    for (let i = 0; i < firstDayWeekday; i += 1) {
      html += `<div class="cal-cell cal-cell-empty" aria-hidden="true"></div>`;
    }

    for (let d = 1; d <= daysInMonth; d += 1) {
      const key = dateKey(activeMonth.year, activeMonth.month, d);
      const ch = dateToChapter[key];
      const holiday = holidays[key];
      const isSelected = key === selectedDateKey;
      const isToday = key === todayKey;

      let cellClasses = ['cal-cell'];
      if (isToday) cellClasses.push('cal-cell-today-marker');
      if (isSelected) cellClasses.push('cal-cell-selected');

      if (holiday) {
        cellClasses.push('cal-cell-holiday', 'cal-cell-clickable');
        html += `
          <div class="${cellClasses.join(' ')}" data-cal-date="${key}" tabindex="0" role="button" aria-label="${S.formatLongDate(key)}: Holiday - ${S.escapeHtml(holiday.name)}">
            <div class="cal-day-num">
              <span>${d}</span>
              <span class="badge badge-warning" style="padding:2px 6px;font-size:0.65rem;">Holiday</span>
            </div>
            <div class="cal-holiday-name">${S.escapeHtml(holiday.name)}</div>
            <div class="cal-status-mini" style="color:#92400e;">${S.escapeHtml(holiday.type)}</div>
          </div>`;
      } else if (ch) {
        const st = state.chapters[String(ch.day)];
        const schedStatus = S.getScheduleStatus(ch, st);
        const timing = S.getCompletionTiming(ch, st);

        cellClasses.push('cal-cell-clickable');
        if (schedStatus === 'completed') cellClasses.push('cal-cell-completed');
        else if (schedStatus === 'overdue') cellClasses.push('cal-cell-overdue');

        let miniStatusHtml = '';
        if (schedStatus === 'completed') {
          const tColor = timing && timing.type === 'early' ? '#1e40af' : timing && timing.type === 'late' ? '#92400e' : '#065f46';
          miniStatusHtml = `<div class="cal-status-mini" style="color:${tColor};">✓ ${timing ? S.escapeHtml(timing.label) : 'Completed'}</div>`;
        } else if (schedStatus === 'overdue') {
          miniStatusHtml = `<div class="cal-status-mini" style="color:#b91c1c;">Overdue</div>`;
        } else if (schedStatus === 'due_today') {
          miniStatusHtml = `<div class="cal-status-mini" style="color:#1d4ed8;">Due Today</div>`;
        } else {
          miniStatusHtml = `<div class="cal-status-mini" style="color:#64748b;">Pending · 5:30 PM</div>`;
        }

        html += `
          <div class="${cellClasses.join(' ')}" data-cal-date="${key}" tabindex="0" role="button" aria-label="${S.formatLongDate(key)}: Day ${ch.day} - ${S.escapeHtml(ch.title)}">
            <div class="cal-day-num">
              <span>${d}</span>
              <span class="cal-session-tag">Day ${ch.day}</span>
            </div>
            <div class="cal-chapter-title">${S.escapeHtml(ch.title)}</div>
            ${miniStatusHtml}
          </div>`;
      } else {
        html += `
          <div class="${cellClasses.join(' ')}">
            <div class="cal-day-num"><span>${d}</span></div>
          </div>`;
      }
    }

    grid.innerHTML = html;

    grid.querySelectorAll('[data-cal-date]').forEach((cell) => {
      const select = () => {
        selectedDateKey = cell.getAttribute('data-cal-date');
        renderCalendar();
        renderInspector();
      };
      cell.addEventListener('click', select);
      cell.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          select();
        }
      });
    });

    renderInspector();
    renderScheduleStats(state);
  }

  function renderScheduleStats(state) {
    let completed = 0;
    let overdue = 0;
    let pending = 0;
    chapters.forEach((ch) => {
      const st = state.chapters[String(ch.day)];
      const s = S.getScheduleStatus(ch, st);
      if (s === 'completed') completed += 1;
      else if (s === 'overdue') overdue += 1;
      else pending += 1;
    });
    const el = document.getElementById('scheduleProgressText');
    if (el) {
      el.textContent = `${completed} Completed · ${pending} Pending · ${overdue} Overdue`;
    }
  }

  function renderInspector() {
    const panel = document.getElementById('scheduleInspector');
    if (!panel) return;
    const holidays = config.holidays || {};
    const holiday = holidays[selectedDateKey];
    const ch = dateToChapter[selectedDateKey];

    if (holiday) {
      panel.innerHTML = `
        <div class="card-header">
          <div>
            <span class="badge badge-warning">${S.escapeHtml(holiday.type)}</span>
            <h2 class="card-title" style="margin-top:8px;">${S.escapeHtml(holiday.name)}</h2>
            <p class="card-subtitle">${S.formatLongDate(selectedDateKey, true)}</p>
          </div>
        </div>
        <p class="reader-text">This date is an excluded holiday in your 30-Day Study Schedule. No React session is scheduled on this day.</p>
        <p class="reader-text" style="font-size:0.84rem;">Tip: You still have complete freedom to complete any chapter on any date—including holidays—from the <strong>Learning Content</strong> page!</p>
        <a href="content.html" class="btn btn-secondary" style="margin-top:8px;">Browse All 30 Chapters</a>`;
      return;
    }

    if (!ch) {
      panel.innerHTML = `
        <h2 class="card-title">Select a Study Date</h2>
        <p class="reader-text" style="margin-top:8px;">Click any highlighted study date on the calendar (30 Dec 2026 – 5 Feb 2027) to inspect its chapter details and mark it complete.</p>`;
      return;
    }

    const state = S.loadState();
    const st = state.chapters[String(ch.day)];
    const isDone = st.status === 'completed';
    const schedStatus = S.getScheduleStatus(ch, st);
    const timing = S.getCompletionTiming(ch, st);

    const statusBadgeClass =
      schedStatus === 'completed'
        ? 'badge-completed'
        : schedStatus === 'overdue'
        ? 'badge-overdue'
        : schedStatus === 'due_today'
        ? 'badge-due_today'
        : 'badge-neutral';
    const statusLabel =
      schedStatus === 'completed'
        ? 'Completed'
        : schedStatus === 'overdue'
        ? 'Overdue'
        : schedStatus === 'due_today'
        ? 'Due Today'
        : 'Pending';

    panel.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
        <span class="chapter-day-badge">Session ${ch.day} of 30</span>
        <span class="badge ${statusBadgeClass}">${statusLabel}</span>
      </div>
      <div style="font-size:0.8rem;font-weight:700;color:var(--text-muted);">${S.escapeHtml(ch.week)}</div>
      <h2 class="card-title" style="font-size:1.18rem;margin-top:4px;">Day ${ch.day}: ${S.escapeHtml(ch.title)}</h2>
      <div style="margin:12px 0;padding:12px;border-radius:var(--radius-md);background:var(--bg-surface-muted);border:1px solid var(--border-light);font-size:0.84rem;">
        <div><strong>Planned Date:</strong> ${S.formatLongDate(ch.plannedDate, true)}</div>
        <div style="margin-top:4px;"><strong>Study Time:</strong> ${S.escapeHtml(ch.studyTime)} (${ch.durationMinutes} min)</div>
        ${
          isDone && st.completedAt
            ? `<div style="margin-top:4px;"><strong>Actual Completion:</strong> ${S.formatDateTime(st.completedAt)}</div>
               ${
                 timing
                   ? `<div style="margin-top:6px;"><span class="badge ${timing.type === 'early' ? 'badge-info' : timing.type === 'late' ? 'badge-warning' : 'badge-completed'}">${S.escapeHtml(timing.label)}</span></div>`
                   : ''
               }`
            : `<div style="margin-top:4px;color:var(--text-muted);">You can complete this chapter on any date—no date restrictions.</div>`
        }
      </div>
      <p class="reader-text">${S.escapeHtml(ch.description)}</p>
      <div style="margin-bottom:14px;">
        <div style="font-size:0.82rem;font-weight:800;margin-bottom:6px;">Learning Objectives</div>
        <ul class="reader-list">
          ${ch.learningObjectives.map((obj) => `<li>${S.escapeHtml(obj)}</li>`).join('')}
        </ul>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <button type="button" class="btn ${isDone ? 'btn-completed-undo' : 'btn-success'}" id="inspectorToggleCompleteBtn">
          ${isDone ? 'Completed ✓ (Undo Completion)' : 'Mark Chapter Complete Anytime'}
        </button>
        <a href="content.html?day=${ch.day}" class="btn btn-primary">Open Full Chapter Lesson</a>
      </div>`;

    const toggleBtn = document.getElementById('inspectorToggleCompleteBtn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const next = S.toggleChapterComplete(ch.day);
        const nowDone = next.chapters[String(ch.day)].status === 'completed';
        renderCalendar();
        S.showToast(
          nowDone ? `Day ${ch.day} completed!` : `Day ${ch.day} marked incomplete.`,
          nowDone ? 'success' : 'info'
        );
      });
    }
  }

  function renderHolidaysList() {
    const container = document.getElementById('holidaysReferenceGrid');
    if (!container) return;
    const holidays = config.holidays || {};
    container.innerHTML = Object.keys(holidays)
      .sort()
      .map((k) => {
        const h = holidays[k];
        return `
          <div class="holiday-item">
            <div class="holiday-item-date">${S.formatLongDate(k)} · ${S.escapeHtml(h.type)}</div>
            <div class="holiday-item-name">${S.escapeHtml(h.name)}</div>
          </div>`;
      })
      .join('');
  }

  document.addEventListener('DOMContentLoaded', () => {
    S.initShell(renderCalendar);
    renderHolidaysList();

    document.querySelectorAll('[data-month-idx]').forEach((pill) => {
      pill.addEventListener('click', () => {
        currentMonthIdx = Number(pill.getAttribute('data-month-idx'));
        renderCalendar();
      });
    });

    const prevBtn = document.getElementById('prevMonthBtn');
    const nextBtn = document.getElementById('nextMonthBtn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentMonthIdx > 0) {
          currentMonthIdx -= 1;
          renderCalendar();
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (currentMonthIdx < MONTHS.length - 1) {
          currentMonthIdx += 1;
          renderCalendar();
        }
      });
    }

    renderCalendar();
  });
})();
