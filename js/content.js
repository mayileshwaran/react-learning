// Learning Content Page Controller (content.html)

(function () {
  const S = window.TrackerStorage;
  const chapters = window.CHAPTERS_DATA || [];

  let activeFilter = 'all';
  let activeWeek = 'all';
  let searchQuery = '';
  let currentModalDay = null;
  let activeReaderTab = 'lab';

  function formatStatusLabel(status) {
    if (status === 'completed') return 'Completed';
    if (status === 'in_progress') return 'In Progress';
    return 'Not Started';
  }

  function getFilteredChapters(state) {
    const q = searchQuery.trim().toLowerCase();
    return chapters.filter((ch) => {
      const st = state.chapters[String(ch.day)];
      if (activeFilter !== 'all' && st.status !== activeFilter) return false;
      if (activeWeek !== 'all' && String(ch.weekNumber) !== activeWeek) return false;
      if (!q) return true;

      const haystack = [
        `day ${ch.day}`,
        ch.title,
        ch.week,
        ch.description,
        ...(ch.learningObjectives || []),
        ...(ch.theory || []),
        ...(ch.syntaxRules || []),
        ...(ch.practicalExamples || []).map((e) => e.label),
        ch.expectedOutput,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function updateFilterCounts(state) {
    let completed = 0;
    let inProgress = 0;
    let notStarted = 0;
    chapters.forEach((ch) => {
      const status = state.chapters[String(ch.day)].status;
      if (status === 'completed') completed += 1;
      else if (status === 'in_progress') inProgress += 1;
      else notStarted += 1;
    });
    setCount('countAll', chapters.length);
    setCount('countNotStarted', notStarted);
    setCount('countInProgress', inProgress);
    setCount('countCompleted', completed);

    const summaryEl = document.getElementById('contentSummaryBadge');
    if (summaryEl) {
      summaryEl.textContent = `${completed} / ${chapters.length} Completed (${Math.round((completed / chapters.length) * 100)}%)`;
    }
  }

  function setCount(id, num) {
    const el = document.getElementById(id);
    if (el) el.textContent = String(num);
  }

  function renderChaptersGrid() {
    const state = S.loadState();
    S.updateSidebarProgress();
    updateFilterCounts(state);

    const grid = document.getElementById('chaptersGrid');
    const filtered = getFilteredChapters(state);

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          No chapters match your current filter or search query. Try clearing the search or choosing <strong>All</strong>.
        </div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((ch) => {
        const st = state.chapters[String(ch.day)];
        const isDone = st.status === 'completed';
        const timing = isDone ? S.getCompletionTiming(ch, st) : null;
        return `
          <article class="card card-hover chapter-card ${isDone ? 'is-completed' : ''}" data-open-day="${ch.day}">
            <div class="chapter-card-top">
              <span class="chapter-day-badge">Day ${ch.day}</span>
              <span class="badge badge-${st.status}">${formatStatusLabel(st.status)}</span>
            </div>
            <div>
              <div class="chapter-card-week">${S.escapeHtml(ch.week)}</div>
              <h2 class="chapter-card-title">${S.escapeHtml(ch.title)}</h2>
            </div>
            <p class="chapter-card-desc">${S.escapeHtml(ch.description)}</p>
            <div class="chapter-mini-progress" title="Chapter progress: ${st.progress}%">
              <div class="chapter-mini-progress-fill" style="width:${st.progress}%"></div>
            </div>
            <div class="chapter-card-meta">
              <span>Planned: ${S.formatShortDate(ch.plannedDate)}</span>
              <span>${
                isDone
                  ? `Done ${S.formatShortDate(st.completedAt)}${timing ? ` · ${timing.label}` : ''}`
                  : `${st.progress}% progress`
              }</span>
            </div>
            <div class="chapter-card-actions">
              <button type="button" class="btn btn-sm btn-secondary" data-read-day="${ch.day}">Read Lesson</button>
              <button type="button" class="btn btn-sm ${isDone ? 'btn-completed-undo' : 'btn-primary'}" data-toggle-day="${ch.day}">
                ${isDone ? 'Completed · Undo' : 'Mark Complete'}
              </button>
            </div>
          </article>`;
      })
      .join('');

    grid.querySelectorAll('[data-open-day]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-toggle-day]')) return;
        const day = Number(card.getAttribute('data-open-day'));
        openChapterModal(day);
      });
    });

    grid.querySelectorAll('[data-toggle-day]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const day = Number(btn.getAttribute('data-toggle-day'));
        const nextState = S.toggleChapterComplete(day);
        const nowDone = nextState.chapters[String(day)].status === 'completed';
        renderChaptersGrid();
        if (currentModalDay === day) renderModalContent();
        S.showToast(
          nowDone ? `Day ${day} marked as completed!` : `Day ${day} reopened for revision.`,
          nowDone ? 'success' : 'info'
        );
      });
    });
  }

  function openChapterModal(day, tab = 'lab') {
    const ch = chapters.find((c) => c.day === day);
    if (!ch) return;
    currentModalDay = day;
    activeReaderTab = tab;
    S.markChapterOpened(day);
    renderModalContent();

    const modal = document.getElementById('chapterReaderModal');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeChapterModal() {
    const modal = document.getElementById('chapterReaderModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    currentModalDay = null;
    renderChaptersGrid();
  }

  function renderCodeBlock(label, lang, code) {
    const id = `code-${Math.random().toString(36).slice(2, 9)}`;
    const body = code && code.trim() ? code : `// Refer to handbook section: ${label}`;
    return `
      <div class="code-card">
        <div class="code-card-head">
          <span>${S.escapeHtml(label)}</span>
          <button type="button" class="copy-code-btn" data-copy-target="${id}">Copy</button>
        </div>
        <pre class="code-pre"><code id="${id}">${S.escapeHtml(body)}</code></pre>
      </div>`;
  }

  function renderLab(body, ch, st) {
    const v = window.VANILLA[ch.day - 1];
    const base = { html: v.html, css: v.css, js: v.js };
    const code = { ...base, ...st.code };
    const e = S.escapeHtml;
    body.innerHTML = `
      <h3>Learning objectives</h3><ul class="reader-list">${ch.learningObjectives.map((o) => `<li>${e(o)}</li>`).join('')}</ul>
      <h3>Theory</h3><p class="reader-text">${e(v.theory)}</p>
      <h3>Syntax</h3><pre class="code-pre"><code>${e(v.syntax)}</code></pre>
      <div class="lab-row"><button class="btn btn-sm btn-success" data-part="topicDone">${st.topicDone ? 'Topic completed ✓ (undo)' : 'Complete topic'}</button></div>
      <h3>Practical</h3><ol class="reader-list">${v.steps.map((s) => `<li>${e(s)}</li>`).join('')}</ol>
      <p class="expected-box">Expected output: ${e(v.expected)}</p>
      <div class="lab-row">${['html', 'css', 'js'].map((l) => `<button class="btn btn-sm btn-outline" data-lang="${l}">${l.toUpperCase()}</button>`).join('')}</div>
      <textarea class="lab-code" spellcheck="false" aria-label="Code editor"></textarea>
      <div class="lab-row"><button class="btn btn-sm btn-primary" data-run>Run Code</button><button class="btn btn-sm btn-outline" data-reset>Reset</button>
      <button class="btn btn-sm btn-success" data-part="practicalDone">${st.practicalDone ? 'Practical completed ✓ (undo)' : 'Complete practical'}</button></div>
      <iframe class="lab-frame" title="Live Preview" sandbox="allow-scripts allow-forms allow-modals"></iframe>`;
    const area = body.querySelector('textarea');
    let lang = 'js';
    const show = (l) => {
      lang = l;
      area.value = code[l];
      body.querySelectorAll('[data-lang]').forEach((b) => b.classList.toggle('btn-primary', b.dataset.lang === l));
    };
    const run = () => {
      body.querySelector('iframe').srcdoc = `<meta name="viewport" content="width=device-width"><style>${code.css}</style>${code.html}<pre id="err" style="color:red"></pre><script>onerror=m=>{document.getElementById('err').textContent=m}<\/script><script>${code.js.replace(/<\/script/gi, '<\\/script')}<\/script>`;
    };
    area.oninput = () => { code[lang] = area.value; S.saveCode(ch.day, code); };
    body.querySelectorAll('[data-lang]').forEach((b) => (b.onclick = () => show(b.dataset.lang)));
    body.querySelector('[data-run]').onclick = run;
    body.querySelector('[data-reset]').onclick = () => { Object.assign(code, base); S.saveCode(ch.day, null); show(lang); run(); };
    body.querySelectorAll('[data-part]').forEach((b) => (b.onclick = () => { S.togglePart(ch.day, b.dataset.part); renderModalContent(); renderChaptersGrid(); }));
    show('js');
    run();
  }

  function renderModalContent() {
    if (!currentModalDay) return;
    const ch = chapters.find((c) => c.day === currentModalDay);
    const state = S.loadState();
    const st = state.chapters[String(ch.day)];
    const isDone = st.status === 'completed';
    const timing = isDone ? S.getCompletionTiming(ch, st) : null;

    document.getElementById('readerHeader').innerHTML = `
      <div class="reader-header-top">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="chapter-day-badge">Day ${ch.day} of 30</span>
            <span class="badge badge-purple">${S.escapeHtml(ch.week)}</span>
            <span class="badge badge-${st.status}">${formatStatusLabel(st.status)}</span>
            ${timing ? `<span class="badge badge-info">${S.escapeHtml(timing.label)}</span>` : ''}
          </div>
          <h2 class="reader-title">${S.escapeHtml(ch.title)}</h2>
          <div class="reader-meta-bar">
            <span>Planned Date: <strong>${S.formatLongDate(ch.plannedDate)}</strong> (${S.escapeHtml(ch.studyTime)})</span>
            <span>Progress: <strong>${st.progress}%</strong></span>
            ${isDone && st.completedAt ? `<span>Completed At: <strong>${S.formatDateTime(st.completedAt)}</strong></span>` : ''}
          </div>
        </div>
        <button type="button" class="modal-close-btn" id="closeReaderBtn" aria-label="Close chapter">&times;</button>
      </div>
      <div class="reader-action-bar">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn ${isDone ? 'btn-completed-undo' : 'btn-success'}" id="modalToggleCompleteBtn">
            ${isDone ? 'Completed ✓ (Undo)' : 'Mark Chapter Complete'}
          </button>
          ${
            !isDone
              ? `<button type="button" class="btn btn-outline" id="modalToggleProgressBtn">
                  ${st.status === 'in_progress' ? 'Mark Not Started' : 'Mark In Progress'}
                </button>`
              : ''
          }
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-sm btn-outline" id="prevChapterBtn" ${ch.day <= 1 ? 'disabled' : ''}>← Day ${Math.max(1, ch.day - 1)}</button>
          <button type="button" class="btn btn-sm btn-outline" id="nextChapterBtn" ${ch.day >= 30 ? 'disabled' : ''}>Day ${Math.min(30, ch.day + 1)} →</button>
        </div>
      </div>`;

    // Tabs
    const tabsEl = document.getElementById('readerTabs');
    const tabDefs = [
      { id: 'lab', label: 'Vanilla JS Lab' },
      { id: 'overview', label: 'Handbook (React reference)' },
      { id: 'examples', label: 'Practical & Code Examples' },
      { id: 'exercises', label: 'Exercises & Interview' },
      { id: 'debugging', label: 'Debugging & Checklist' },
    ];
    tabsEl.innerHTML = tabDefs
      .map(
        (t) =>
          `<button type="button" class="reader-tab ${activeReaderTab === t.id ? 'active' : ''}" data-reader-tab="${t.id}">${t.label}</button>`
      )
      .join('');

    const bodyEl = document.getElementById('readerBody');
    if (activeReaderTab === 'lab') {
      renderLab(bodyEl, ch, st);
    } else if (activeReaderTab === 'overview') {
      bodyEl.innerHTML = `
        <div class="reader-section">
          <h3 class="reader-section-title"><span class="reader-section-num">1</span> Learning Objectives</h3>
          <ul class="reader-list">
            ${ch.learningObjectives.map((obj) => `<li>${S.escapeHtml(obj)}</li>`).join('')}
          </ul>
        </div>
        <div class="reader-section">
          <h3 class="reader-section-title"><span class="reader-section-num">2</span> Description &amp; Why Companies Use This</h3>
          <p class="reader-text">${S.escapeHtml(ch.description)}</p>
        </div>
        <div class="reader-section">
          <h3 class="reader-section-title"><span class="reader-section-num">3</span> Theory</h3>
          ${ch.theory.map((p) => `<p class="reader-text">${S.escapeHtml(p)}</p>`).join('')}
        </div>
        <div class="reader-section">
          <h3 class="reader-section-title"><span class="reader-section-num">4</span> Syntax &amp; Important Rules</h3>
          <ul class="reader-list">
            ${ch.syntaxRules.map((r) => `<li>${S.escapeHtml(r)}</li>`).join('')}
          </ul>
        </div>
        <div class="reader-section">
          <h3 class="reader-section-title"><span class="reader-section-num">8</span> Expected Output</h3>
          <div class="expected-box">${S.escapeHtml(ch.expectedOutput)}</div>
        </div>
        <div class="reader-section">
          <h3 class="reader-section-title"><span class="reader-section-num">9</span> Real-World Application</h3>
          <p class="reader-text">${S.escapeHtml(ch.realWorldApplication)}</p>
        </div>`;
    } else if (activeReaderTab === 'examples') {
      bodyEl.innerHTML = `
        <div class="reader-section">
          <h3 class="reader-section-title"><span class="reader-section-num">5</span> Practical Coding Examples</h3>
          ${ch.practicalExamples.map((ex) => renderCodeBlock(ex.label, ex.lang, ex.code)).join('')}
          ${(ch.practicalNotes || []).map((n) => `<p class="reader-text">${S.escapeHtml(n)}</p>`).join('')}
        </div>
        <div class="reader-section">
          <h3 class="reader-section-title"><span class="reader-section-num">6</span> Complete Working Code</h3>
          ${ch.codeExamples.intro ? `<p class="reader-text">${S.escapeHtml(ch.codeExamples.intro)}</p>` : ''}
          ${ch.codeExamples.files.map((f) => renderCodeBlock(f.label, f.lang, f.code)).join('')}
        </div>
        <div class="reader-section">
          <h3 class="reader-section-title"><span class="reader-section-num">7</span> Step-by-Step Code Explanation</h3>
          <ul class="reader-list">
            ${ch.codeExamples.steps.map((s) => `<li>${S.escapeHtml(s)}</li>`).join('')}
          </ul>
        </div>
        <div class="reader-section">
          <h3 class="reader-section-title"><span class="reader-section-num">8</span> Expected Browser Output</h3>
          <div class="expected-box">${S.escapeHtml(ch.expectedOutput)}</div>
        </div>`;
    } else if (activeReaderTab === 'exercises') {
      bodyEl.innerHTML = `
        <div class="reader-section">
          <h3 class="reader-section-title"><span class="reader-section-num">10</span> Hands-On Coding Task</h3>
          <p class="reader-text">${S.escapeHtml(ch.exercises.handsOnTask)}</p>
        </div>
        <div class="reader-section">
          <h3 class="reader-section-title"><span class="reader-section-num">11</span> Mini-Project &amp; Practical Implementation</h3>
          ${ch.exercises.miniProject
            .map((item) =>
              item.type === 'box'
                ? renderCodeBlock(item.label, item.lang, item.code)
                : `<p class="reader-text">${S.escapeHtml(item.text)}</p>`
            )
            .join('')}
        </div>
        <div class="reader-section">
          <h3 class="reader-section-title"><span class="reader-section-num">14</span> Practical Interview Questions</h3>
          <ul class="reader-list">
            ${ch.exercises.interviewQuestions.map((q) => `<li>${S.escapeHtml(q)}</li>`).join('')}
          </ul>
        </div>
        <div class="reader-section">
          <h3 class="reader-section-title"><span class="reader-section-num">15</span> Coding Interview Exercises with Solutions</h3>
          ${ch.exercises.codingExercises
            .map((ex) =>
              ex.type === 'exercise'
                ? renderCodeBlock(ex.label, ex.lang, ex.code)
                : `<p class="reader-text">${S.escapeHtml(ex.text)}</p>`
            )
            .join('')}
        </div>
        <div class="reader-section">
          <h3 class="reader-section-title"><span class="reader-section-num">16</span> Daily Assignment</h3>
          <p class="reader-text">${S.escapeHtml(ch.exercises.dailyAssignment)}</p>
        </div>`;
    } else if (activeReaderTab === 'debugging') {
      bodyEl.innerHTML = `
        <div class="reader-section">
          <h3 class="reader-section-title"><span class="reader-section-num">12</span> Common Mistakes &amp; Debugging</h3>
          <div class="mistakes-table-wrap">
            <table class="mistakes-table">
              <thead>
                <tr><th>Problem</th><th>Likely Cause</th><th>Fix</th></tr>
              </thead>
              <tbody>
                ${ch.debugging.mistakes
                  .map(
                    (m) => `
                  <tr>
                    <td><strong>${S.escapeHtml(m.problem)}</strong></td>
                    <td>${S.escapeHtml(m.cause)}</td>
                    <td>${S.escapeHtml(m.fix)}</td>
                  </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
          ${(ch.debugging.notes || [])
            .map((n) => `<p class="reader-text" style="margin-top:10px;">${S.escapeHtml(n)}</p>`)
            .join('')}
        </div>
        <div class="reader-section">
          <h3 class="reader-section-title"><span class="reader-section-num">13</span> How to Solve Errors Independently</h3>
          <ul class="reader-list">
            ${ch.debugging.solveIndependently.map((tip) => `<li>${S.escapeHtml(tip)}</li>`).join('')}
          </ul>
        </div>
        <div class="reader-section">
          <h3 class="reader-section-title"><span class="reader-section-num">17</span> Final Revision Checklist (Saved Automatically)</h3>
          <div class="checklist-items">
            ${ch.checklist
              .map(
                (item, idx) => `
                <label class="checklist-item">
                  <input type="checkbox" data-checklist-idx="${idx}" ${st.checklist[idx] ? 'checked' : ''} />
                  <span>${S.escapeHtml(item)}</span>
                </label>`
              )
              .join('')}
          </div>
        </div>
        <div class="reader-section">
          <h3 class="reader-section-title">Personal Study Notes</h3>
          <textarea class="notes-textarea" id="chapterNotesInput" placeholder="Write key takeaways, questions, or links for Day ${ch.day}...">${S.escapeHtml(st.notes)}</textarea>
          <div style="margin-top:8px;font-size:0.78rem;color:var(--text-muted);" id="notesSavedHint">Notes save automatically.</div>
        </div>`;
    }

    // Wire reader events
    document.getElementById('closeReaderBtn').addEventListener('click', closeChapterModal);
    document.getElementById('modalToggleCompleteBtn').addEventListener('click', () => {
      const next = S.toggleChapterComplete(ch.day);
      const done = next.chapters[String(ch.day)].status === 'completed';
      renderModalContent();
      renderChaptersGrid();
      S.showToast(done ? `Day ${ch.day} marked as completed!` : `Day ${ch.day} reopened.`, done ? 'success' : 'info');
    });

    const progBtn = document.getElementById('modalToggleProgressBtn');
    if (progBtn) {
      progBtn.addEventListener('click', () => {
        S.toggleChapterInProgress(ch.day);
        renderModalContent();
        renderChaptersGrid();
      });
    }

    document.getElementById('prevChapterBtn').addEventListener('click', () => {
      if (ch.day > 1) openChapterModal(ch.day - 1, activeReaderTab);
    });
    document.getElementById('nextChapterBtn').addEventListener('click', () => {
      if (ch.day < 30) openChapterModal(ch.day + 1, activeReaderTab);
    });

    tabsEl.querySelectorAll('[data-reader-tab]').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        activeReaderTab = tabBtn.getAttribute('data-reader-tab');
        renderModalContent();
      });
    });

    bodyEl.querySelectorAll('[data-copy-target]').forEach((copyBtn) => {
      copyBtn.addEventListener('click', () => {
        const target = document.getElementById(copyBtn.getAttribute('data-copy-target'));
        if (!target) return;
        const text = target.textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => {
            copyBtn.textContent = 'Copied!';
            setTimeout(() => (copyBtn.textContent = 'Copy'), 1400);
          });
        }
      });
    });

    bodyEl.querySelectorAll('[data-checklist-idx]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const idx = Number(cb.getAttribute('data-checklist-idx'));
        S.toggleChecklistItem(ch.day, idx);
        renderModalContent();
        renderChaptersGrid();
      });
    });

    const notesEl = document.getElementById('chapterNotesInput');
    if (notesEl) {
      notesEl.addEventListener('input', () => {
        S.saveChapterNotes(ch.day, notesEl.value);
        const hint = document.getElementById('notesSavedHint');
        if (hint) hint.textContent = 'Saved ✓';
        renderChaptersGrid();
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    S.initShell(() => {
      renderChaptersGrid();
      if (currentModalDay) renderModalContent();
    });

    document.querySelectorAll('[data-filter-status]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.getAttribute('data-filter-status');
        document.querySelectorAll('[data-filter-status]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderChaptersGrid();
      });
    });

    const searchInput = document.getElementById('chapterSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        searchQuery = searchInput.value;
        renderChaptersGrid();
      });
    }

    const weekFilter = document.getElementById('weekFilterSelect');
    if (weekFilter) {
      weekFilter.addEventListener('change', () => {
        activeWeek = weekFilter.value;
        renderChaptersGrid();
      });
    }

    const modal = document.getElementById('chapterReaderModal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeChapterModal();
      });
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && currentModalDay !== null) closeChapterModal();
    });

    renderChaptersGrid();

    // Open specific day if ?day=N is in URL
    const params = new URLSearchParams(window.location.search);
    const dayParam = Number(params.get('day'));
    if (dayParam >= 1 && dayParam <= 30) {
      openChapterModal(dayParam);
    }
  });
})();
