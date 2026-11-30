(function () {
  const STORAGE_KEY = "blender_academy_progress_v1";

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {
      completed: {},
      checkedSteps: {},
      notes: {},
      quizAnswers: {},
      activeModuleId: window.BLENDER_CURRICULUM[0].id
    };
  }

  function saveProgress(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  document.addEventListener("DOMContentLoaded", () => {
    const curriculum = window.BLENDER_CURRICULUM || [];
    const shortcuts = window.BLENDER_SHORTCUTS || [];
    const state = loadProgress();
    let activeVideoIdx = 0;

    // File protocol banner for YouTube embed compatibility
    const fileBanner = document.getElementById("file-protocol-banner");
    if (fileBanner && window.location.protocol === "file:") {
      fileBanner.hidden = false;
    }

    const moduleNavEl = document.getElementById("module-nav");
    const lessonContainerEl = document.getElementById("lesson-container");
    const progressFillEl = document.getElementById("overall-progress-fill");
    const progressTextEl = document.getElementById("overall-progress-text");

    function updateOverallProgress() {
      const total = curriculum.length;
      const done = curriculum.filter(m => state.completed[m.id]).length;
      const pct = total ? Math.round((done / total) * 100) : 0;
      if (progressFillEl) progressFillEl.style.width = pct + "%";
      if (progressTextEl) progressTextEl.textContent = `${done} / ${total} Modules Complete (${pct}%)`;
    }

    function renderSidebar() {
      if (!moduleNavEl) return;
      moduleNavEl.innerHTML = curriculum.map(mod => {
        const isActive = mod.id === state.activeModuleId;
        const isDone = !!state.completed[mod.id];
        return `
          <button class="module-nav-item ${isActive ? "is-active" : ""} ${isDone ? "is-done" : ""}" data-mod-id="${mod.id}">
            <span class="mod-num">${isDone ? "✓" : mod.number}</span>
            <span class="mod-meta">
              <span class="mod-title">${mod.title}</span>
              <span class="mod-sub">${mod.level} • ${mod.duration} • ${mod.videos.length} video${mod.videos.length > 1 ? "s" : ""}</span>
            </span>
          </button>
        `;
      }).join("");

      moduleNavEl.querySelectorAll("[data-mod-id]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.activeModuleId = btn.dataset.modId;
          activeVideoIdx = 0;
          saveProgress(state);
          renderSidebar();
          renderLesson();
        });
      });
    }

    function renderLesson() {
      if (!lessonContainerEl) return;
      const modIdx = Math.max(0, curriculum.findIndex(m => m.id === state.activeModuleId));
      const mod = curriculum[modIdx];
      if (!mod) return;

      if (activeVideoIdx >= mod.videos.length) activeVideoIdx = 0;
      const activeVid = mod.videos[activeVideoIdx];
      const isDone = !!state.completed[mod.id];
      const checkedMap = state.checkedSteps[mod.id] || {};
      const userQuizChoice = state.quizAnswers[mod.id];
      const userNote = state.notes[mod.id] || "";

      const videoTabsHtml = mod.videos.map((v, idx) => `
        <button class="video-tab ${idx === activeVideoIdx ? "is-active" : ""}" data-vid-idx="${idx}">
          <img src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" alt="" loading="lazy" />
          <span class="video-tab-text">
            <span class="video-tab-tag">${v.tag}</span>
            <span class="video-tab-title">${v.title}</span>
            <span class="video-tab-author">${v.author}</span>
          </span>
        </button>
      `).join("");

      const conceptsHtml = mod.keyConcepts.map(c => `
        <div class="concept-card">
          <h4>${c.title}</h4>
          <p>${c.detail}</p>
        </div>
      `).join("");

      const stepsHtml = mod.exercise.steps.map((step, idx) => {
        const checked = !!checkedMap[idx];
        return `
          <label class="drill-step ${checked ? "is-checked" : ""}">
            <input type="checkbox" data-step-idx="${idx}" ${checked ? "checked" : ""} />
            <span>${step}</span>
          </label>
        `;
      }).join("");

      const quizHtml = mod.quiz.options.map((opt, idx) => {
        let cls = "quiz-opt";
        if (userQuizChoice !== undefined) {
          if (idx === mod.quiz.answerIndex) cls += " is-correct";
          else if (idx === userQuizChoice) cls += " is-wrong";
        }
        return `<button class="${cls}" data-quiz-idx="${idx}">${opt}</button>`;
      }).join("");

      const prevMod = curriculum[modIdx - 1];
      const nextMod = curriculum[modIdx + 1];

      lessonContainerEl.innerHTML = `
        <div class="lesson-header">
          <div>
            <div class="lesson-badges">
              <span class="badge badge-accent">Module ${mod.number}</span>
              <span class="badge">${mod.level}</span>
              <span class="badge">${mod.duration}</span>
            </div>
            <h2>${mod.title}</h2>
            <p class="lesson-subtitle">${mod.subtitle}</p>
          </div>
          <button id="toggle-complete-btn" class="btn ${isDone ? "btn-success" : "btn-primary"}">
            ${isDone ? "✓ Completed" : "Mark Module Complete"}
          </button>
        </div>

        <div class="video-theater">
          <div class="video-stage">
            <iframe
              src="https://www.youtube.com/embed/${activeVid.id}?rel=0"
              title="${activeVid.title}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen>
            </iframe>
          </div>
          <div class="video-bar">
            <div>
              <span class="video-now-playing">Now Playing • ${activeVid.author}</span>
              <h3>${activeVid.title}</h3>
            </div>
            <a class="btn btn-ghost" href="https://www.youtube.com/watch?v=${activeVid.id}" target="_blank" rel="noopener noreferrer">
              Watch on YouTube ↗
            </a>
          </div>
          <div class="video-playlist">
            ${videoTabsHtml}
          </div>
        </div>

        <div class="lesson-overview">
          <h3>Lesson Overview</h3>
          <p>${mod.overview}</p>
        </div>

        <div class="section-block">
          <h3>Core Concepts & Blender 4.x Workflows</h3>
          <div class="concepts-grid">
            ${conceptsHtml}
          </div>
        </div>

        <div class="two-col-block">
          <div class="drill-card">
            <h3>${mod.exercise.title}</h3>
            <div class="drill-steps">${stepsHtml}</div>
            <div class="pro-tip">
              <strong>Blender Pro Tip:</strong> ${mod.proTip}
            </div>
          </div>

          <div class="quiz-card">
            <h3>Quick Skill Check</h3>
            <p class="quiz-q">${mod.quiz.question}</p>
            <div class="quiz-options">${quizHtml}</div>
            ${userQuizChoice !== undefined ? `
              <div class="quiz-feedback ${userQuizChoice === mod.quiz.answerIndex ? "is-correct" : "is-wrong"}">
                <strong>${userQuizChoice === mod.quiz.answerIndex ? "Correct!" : "Not quite —"}</strong> ${mod.quiz.explanation}
              </div>
            ` : ""}
          </div>
        </div>

        <div class="notes-card">
          <div class="notes-head">
            <h3>Your Module Study Notes</h3>
            <span class="notes-saved">Auto-saved locally</span>
          </div>
          <textarea id="module-notes-input" rows="3" placeholder="Jot down custom shortcuts, modifier settings, or reminders for ${mod.title}..."></textarea>
        </div>

        <div class="lesson-footer-nav">
          <button class="btn btn-ghost" id="prev-mod-btn" ${prevMod ? "" : "disabled"}>
            ← ${prevMod ? "Module " + prevMod.number + ": " + prevMod.title : "Start"}
          </button>
          <button class="btn btn-primary" id="next-mod-btn" ${nextMod ? "" : "disabled"}>
            ${nextMod ? "Next: Module " + nextMod.number + ": " + nextMod.title + " →" : "Curriculum Complete!"}
          </button>
        </div>
      `;

      // Bindings
      lessonContainerEl.querySelectorAll("[data-vid-idx]").forEach(btn => {
        btn.addEventListener("click", () => {
          activeVideoIdx = parseInt(btn.dataset.vidIdx, 10);
          renderLesson();
        });
      });

      const completeBtn = document.getElementById("toggle-complete-btn");
      if (completeBtn) {
        completeBtn.addEventListener("click", () => {
          state.completed[mod.id] = !state.completed[mod.id];
          saveProgress(state);
          updateOverallProgress();
          renderSidebar();
          renderLesson();
        });
      }

      lessonContainerEl.querySelectorAll("[data-step-idx]").forEach(chk => {
        chk.addEventListener("change", () => {
          if (!state.checkedSteps[mod.id]) state.checkedSteps[mod.id] = {};
          state.checkedSteps[mod.id][chk.dataset.stepIdx] = chk.checked;
          saveProgress(state);
          chk.closest(".drill-step").classList.toggle("is-checked", chk.checked);
        });
      });

      lessonContainerEl.querySelectorAll("[data-quiz-idx]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.quizAnswers[mod.id] = parseInt(btn.dataset.quizIdx, 10);
          saveProgress(state);
          renderLesson();
        });
      });

      const notesInput = document.getElementById("module-notes-input");
      if (notesInput) {
        notesInput.value = userNote;
        notesInput.addEventListener("input", () => {
          state.notes[mod.id] = notesInput.value;
          saveProgress(state);
        });
      }

      const prevBtn = document.getElementById("prev-mod-btn");
      if (prevBtn && prevMod) {
        prevBtn.addEventListener("click", () => {
          state.activeModuleId = prevMod.id;
          activeVideoIdx = 0;
          saveProgress(state);
          renderSidebar();
          renderLesson();
          document.getElementById("curriculum").scrollIntoView({ behavior: "smooth" });
        });
      }

      const nextBtn = document.getElementById("next-mod-btn");
      if (nextBtn && nextMod) {
        nextBtn.addEventListener("click", () => {
          state.activeModuleId = nextMod.id;
          activeVideoIdx = 0;
          saveProgress(state);
          renderSidebar();
          renderLesson();
          document.getElementById("curriculum").scrollIntoView({ behavior: "smooth" });
        });
      }
    }

    // Hotkey Cheat Sheet & Drill
    const shortcutGrid = document.getElementById("shortcut-grid");
    const shortcutSearch = document.getElementById("shortcut-search");
    let activeShortcutMode = "All";

    function renderShortcuts() {
      if (!shortcutGrid) return;
      const query = (shortcutSearch ? shortcutSearch.value : "").trim().toLowerCase();
      const filtered = shortcuts.filter(s => {
        const modeOk = activeShortcutMode === "All" || s.mode === activeShortcutMode;
        const textOk =
          !query ||
          s.action.toLowerCase().includes(query) ||
          s.note.toLowerCase().includes(query) ||
          s.keys.join(" ").toLowerCase().includes(query) ||
          s.mode.toLowerCase().includes(query);
        return modeOk && textOk;
      });

      if (!filtered.length) {
        const empty = document.createElement("div");
        empty.className = "empty-msg";
        empty.textContent = `No shortcuts matched "${query}". Try searching "Extrude", "Scale", or "Bevel".`;
        shortcutGrid.innerHTML = "";
        shortcutGrid.appendChild(empty);
        return;
      }

      shortcutGrid.innerHTML = filtered.map(s => `
        <div class="shortcut-card">
          <div class="shortcut-top">
            <div class="keycaps">
              ${s.keys.map(k => `<kbd>${k}</kbd>`).join('<span class="key-plus">+</span>')}
            </div>
            <span class="shortcut-mode">${s.mode}</span>
          </div>
          <h4>${s.action}</h4>
          <p>${s.note}</p>
        </div>
      `).join("");
    }

    document.querySelectorAll("[data-sc-mode]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeShortcutMode = btn.dataset.scMode;
        document.querySelectorAll("[data-sc-mode]").forEach(b => b.classList.toggle("is-active", b === btn));
        renderShortcuts();
      });
    });

    if (shortcutSearch) {
      shortcutSearch.addEventListener("input", renderShortcuts);
    }

    // Shortcut Trainer Flash Drill
    const drillPromptEl = document.getElementById("flash-drill-prompt");
    const drillOptsEl = document.getElementById("flash-drill-options");
    const drillScoreEl = document.getElementById("flash-drill-score");
    const drillNextBtn = document.getElementById("flash-drill-next");
    let drillScore = 0;
    let drillTotal = 0;
    let currentDrill = null;

    function nextShortcutDrill() {
      if (!drillPromptEl || !drillOptsEl || shortcuts.length < 4) return;
      const target = shortcuts[Math.floor(Math.random() * shortcuts.length)];
      const distractors = shortcuts
        .filter(s => s.action !== target.action)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      const choices = [target, ...distractors].sort(() => Math.random() - 0.5);
      currentDrill = { target, answered: false };

      drillPromptEl.innerHTML = `
        <span class="badge">${target.mode}</span>
        <strong>Which shortcut performs:</strong> "${target.action}"?
      `;
      drillOptsEl.innerHTML = choices.map((c, i) => `
        <button class="drill-choice" data-choice-action="${c.action.replace(/"/g, "&quot;")}" data-idx="${i}">
          ${c.keys.map(k => `<kbd>${k}</kbd>`).join(" + ")}
        </button>
      `).join("");

      drillOptsEl.querySelectorAll(".drill-choice").forEach(btn => {
        btn.addEventListener("click", () => {
          if (currentDrill.answered) return;
          currentDrill.answered = true;
          drillTotal++;
          const picked = btn.dataset.choiceAction;
          const isRight = picked === target.action;
          if (isRight) drillScore++;

          drillOptsEl.querySelectorAll(".drill-choice").forEach(b => {
            if (b.dataset.choiceAction === target.action) b.classList.add("is-correct");
            else if (b === btn && !isRight) b.classList.add("is-wrong");
          });
          if (drillScoreEl) {
            drillScoreEl.textContent = `Streak Score: ${drillScore} / ${drillTotal}`;
          }
        });
      });
    }

    if (drillNextBtn) {
      drillNextBtn.addEventListener("click", nextShortcutDrill);
    }

    updateOverallProgress();
    renderSidebar();
    renderLesson();
    renderShortcuts();
    nextShortcutDrill();

    if (window.initViewportLab) window.initViewportLab();
    if (window.initShaderLab) window.initShaderLab();
  });
})();
