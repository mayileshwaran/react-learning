// Dashboard Page Controller (index.html)

(function () {
  const S = window.TrackerStorage;
  const chapters = window.CHAPTERS_DATA || [];

  function renderDashboard() {
    const metrics = S.getDashboardMetrics();
    S.updateSidebarProgress();

    const count = (k) => Object.values(metrics.state.chapters).filter((c) => c[k]).length;

    // Live current date
    const currentDateEl = document.getElementById('currentDateDisplay');
    if (currentDateEl) {
      currentDateEl.textContent = S.formatLongDate(new Date(), true);
    }

    // Streak card
    const streakNumEl = document.getElementById('streakCountValue');
    const streakSubEl = document.getElementById('streakSubText');
    if (streakNumEl) {
      streakNumEl.textContent = `${metrics.streak.current} day${metrics.streak.current === 1 ? '' : 's'}`;
    }
    if (streakSubEl) {
      streakSubEl.textContent = `Best streak: ${metrics.streak.best} day${metrics.streak.best === 1 ? '' : 's'} · ${metrics.streak.activeDays} active day${metrics.streak.activeDays === 1 ? '' : 's'}`;
    }

    // 4 Statistics Cards
    setText('statTotalChapters', metrics.totalChapters);
    setText('statCompletedChapters', metrics.completedCount);
    setText('statRemainingChapters', metrics.remainingCount);
    setText('statOverallProgress', `${metrics.overallPercent}%`);

    // Overall Progress Bar
    setText('overallPctLabel', `${metrics.overallPercent}%`);
    setText(
      'overallCountsSubtitle',
      `${metrics.completedCount} completed · ${metrics.inProgressCount} in progress · ${metrics.notStartedCount} not started · Topics ${count('topicDone')} done, ${30 - count('topicDone')} pending · Practicals ${count('practicalDone')} done, ${30 - count('practicalDone')} pending`
    );
    const barFill = document.getElementById('overallProgressFill');
    if (barFill) barFill.style.width = `${metrics.overallPercent}%`;

    // Donut Chart (Completed vs Remaining)
    const donutCircle = document.getElementById('donutProgressCircle');
    const radius = 62;
    const circumference = 2 * Math.PI * radius;
    if (donutCircle) {
      donutCircle.style.strokeDasharray = `${circumference}`;
      const offset = circumference - (metrics.overallPercent / 100) * circumference;
      donutCircle.style.strokeDashoffset = `${offset}`;
    }
    setText('donutCenterPct', `${metrics.overallPercent}%`);
    setText('donutCenterSub', `${metrics.completedCount} / ${metrics.totalChapters} done`);

    // Weekly Breakdown
    const weeklyContainer = document.getElementById('weeklyBreakdownList');
    if (weeklyContainer) {
      weeklyContainer.innerHTML = metrics.weeklyBreakdown
        .map(
          (w) => `
          <div>
            <div class="weekly-row-head">
              <span>${S.escapeHtml(w.label)}</span>
              <span>${w.completed}/${w.total} (${w.percent}%)</span>
            </div>
            <div class="weekly-track">
              <div class="weekly-fill" style="width: ${w.percent}%"></div>
            </div>
          </div>`
        )
        .join('');
    }

    // Continue Learning + Next Incomplete Chapter
    const continueContainer = document.getElementById('continueLearningContent');
    if (continueContainer) {
      if (!metrics.continueItem) {
        continueContainer.innerHTML = `
          <div class="continue-box">
            <span class="badge badge-completed">All 30 Chapters Completed!</span>
            <h3 class="continue-title" style="margin-top: 10px;">Congratulations, React Developer!</h3>
            <p class="continue-desc">You have completed the entire 30-Day Practical React Handbook. Revisit any chapter in Learning Content anytime to revise.</p>
            <div class="continue-actions">
              <a href="content.html" class="btn btn-primary">Review All Chapters</a>
              <a href="schedule.html" class="btn btn-outline">View Study Schedule</a>
            </div>
          </div>`;
      } else {
        const { chapter, state } = metrics.continueItem;
        const isLastOpened = metrics.state.lastOpenedChapter === chapter.day;
        const nextInc = metrics.nextIncomplete;
        const showSeparateNext = nextInc && nextInc.chapter.day !== chapter.day;

        continueContainer.innerHTML = `
          <div class="continue-box">
            <div class="continue-day-row">
              <span class="badge badge-purple">Day ${chapter.day} · ${isLastOpened ? 'Continue Learning' : 'Next Incomplete Chapter'}</span>
              <span class="badge badge-${state.status}">${formatStatus(state.status)}</span>
            </div>
            <h3 class="continue-title">${S.escapeHtml(chapter.title)}</h3>
            <p class="continue-desc">${S.escapeHtml(chapter.description)}</p>
            <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 14px;">
              Planned: <strong>${S.formatShortDate(chapter.plannedDate)}</strong> (${S.escapeHtml(chapter.studyTime)})
            </div>
            <div class="continue-actions">
              <a href="content.html?day=${chapter.day}" class="btn btn-primary">Open Chapter</a>
              <button type="button" class="btn btn-success" data-complete-day="${chapter.day}">Mark Complete</button>
            </div>
            ${
              showSeparateNext
                ? `<div class="next-incomplete-mini">
                    <div>
                      <div style="font-size:0.75rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;">Next Incomplete in Order</div>
                      <div style="font-size:0.88rem;font-weight:700;color:var(--text-primary);">Day ${nextInc.chapter.day}: ${S.escapeHtml(nextInc.chapter.title)}</div>
                    </div>
                    <a href="content.html?day=${nextInc.chapter.day}" class="btn btn-sm btn-secondary">Start Day ${nextInc.chapter.day}</a>
                  </div>`
                : ''
            }
          </div>`;

        const quickBtn = continueContainer.querySelector('[data-complete-day]');
        if (quickBtn) {
          quickBtn.addEventListener('click', () => {
            const dayNum = Number(quickBtn.getAttribute('data-complete-day'));
            S.toggleChapterComplete(dayNum);
            renderDashboard();
            S.showToast(`Day ${dayNum} marked as completed!`);
          });
        }
      }
    }

    // Recent Completed Chapters
    const recentContainer = document.getElementById('recentCompletedList');
    if (recentContainer) {
      if (!metrics.recentCompleted.length) {
        recentContainer.innerHTML = `
          <div class="empty-state">
            No chapters completed yet. Complete any chapter in <strong>Learning Content</strong> or <strong>Study Schedule</strong> — even future chapters anytime!
          </div>`;
      } else {
        recentContainer.innerHTML = metrics.recentCompleted
          .map(({ chapter, state }) => {
            const timing = S.getCompletionTiming(chapter, state);
            const timingClass =
              timing && timing.type === 'early'
                ? 'badge-info'
                : timing && timing.type === 'late'
                ? 'badge-warning'
                : 'badge-completed';
            return `
              <a href="content.html?day=${chapter.day}" class="lesson-row">
                <div class="lesson-row-left">
                  <span class="day-chip">Day ${chapter.day}</span>
                  <div style="min-width:0;">
                    <div class="lesson-row-title">${S.escapeHtml(chapter.title)}</div>
                    <div class="lesson-row-meta">Completed: ${S.formatDateTime(state.completedAt)}</div>
                  </div>
                </div>
                ${timing ? `<span class="badge ${timingClass}">${S.escapeHtml(timing.label)}</span>` : ''}
              </a>`;
          })
          .join('');
      }
    }

    // Upcoming Five Lessons
    const upcomingContainer = document.getElementById('upcomingLessonsList');
    if (upcomingContainer) {
      if (!metrics.upcomingFive.length) {
        upcomingContainer.innerHTML = `<div class="empty-state">All 30 lessons are complete!</div>`;
      } else {
        upcomingContainer.innerHTML = metrics.upcomingFive
          .map(({ chapter, state }) => {
            const schedStatus = S.getScheduleStatus(chapter, state);
            const badgeCls =
              schedStatus === 'overdue'
                ? 'badge-overdue'
                : schedStatus === 'due_today'
                ? 'badge-due_today'
                : 'badge-purple';
            const badgeLbl =
              schedStatus === 'overdue' ? 'Overdue' : schedStatus === 'due_today' ? 'Today' : S.formatShortDate(chapter.plannedDate);
            return `
              <div class="lesson-row">
                <a href="content.html?day=${chapter.day}" class="lesson-row-left" style="flex:1;">
                  <span class="day-chip">Day ${chapter.day}</span>
                  <div style="min-width:0;">
                    <div class="lesson-row-title">${S.escapeHtml(chapter.title)}</div>
                    <div class="lesson-row-meta">${S.formatShortDate(chapter.plannedDate)} · ${S.escapeHtml(chapter.studyTime)}</div>
                  </div>
                </a>
                <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
                  <span class="badge ${badgeCls}">${badgeLbl}</span>
                  <button type="button" class="btn btn-sm btn-secondary" data-upcoming-complete="${chapter.day}" title="Complete anytime">✓</button>
                </div>
              </div>`;
          })
          .join('');

        upcomingContainer.querySelectorAll('[data-upcoming-complete]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const dayNum = Number(btn.getAttribute('data-upcoming-complete'));
            S.toggleChapterComplete(dayNum);
            renderDashboard();
            S.showToast(`Day ${dayNum} marked as completed!`);
          });
        });
      }
    }
  }

  function formatStatus(status) {
    if (status === 'completed') return 'Completed';
    if (status === 'in_progress') return 'In Progress';
    return 'Not Started';
  }

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val);
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (!chapters.length) return;
    S.initShell(renderDashboard);
    renderDashboard();
  });
})();
