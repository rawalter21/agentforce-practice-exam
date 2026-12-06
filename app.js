const CATEGORY_META = {
  "ai-agents": { label: "AI Agents", badge: "agents" },
  "prompt-engineering": { label: "Prompt Engineering", badge: "prompts" },
  "data-360": { label: "Data 360", badge: "d360" },
  "testing-deployment": { label: "Testing & Deployment", badge: "tdm" },
  "governance-observability": { label: "Governance & Observability", badge: "gov" },
  "multi-agent": { label: "Multi-Agent", badge: "ma" }
};

(function () {
  const state = {
    order: [],
    results: {},
    filter: "all",
    shuffled: false
  };

  const listEl = document.getElementById("questionList");
  const progressText = document.getElementById("progressText");
  const scoreText = document.getElementById("scoreText");
  const progressFill = document.getElementById("progressFill");
  const summaryBanner = document.getElementById("summaryBanner");
  const categoryFilter = document.getElementById("categoryFilter");
  const modeSelect = document.getElementById("modeSelect");
  const shuffleToggle = document.getElementById("shuffleToggle");
  const resetBtn = document.getElementById("resetBtn");
  const focusText = document.getElementById("focusText");
  const clearFocusBtn = document.getElementById("clearFocusBtn");

  const FOCUS_KEY = "agentforce_focus_v1";
  const FOCUS_REMOVE_AFTER = 2;

  function loadFocus() {
    try {
      return JSON.parse(localStorage.getItem(FOCUS_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function saveFocus(focus) {
    localStorage.setItem(FOCUS_KEY, JSON.stringify(focus));
  }

  function recordOutcome(id, pass) {
    const focus = loadFocus();
    if (!pass) {
      focus[id] = { correct: 0 };
    } else if (focus[id] && modeSelect.value === "exam") {
      focus[id].correct = (focus[id].correct || 0) + 1;
      if (focus[id].correct >= FOCUS_REMOVE_AFTER) delete focus[id];
    }
    saveFocus(focus);
    updateFocusUI();
  }

  function updateFocusUI() {
    const n = Object.keys(loadFocus()).length;
    focusText.textContent = n ? `Focus list: ${n}` : "";
    focusText.classList.toggle("hidden", n === 0);
    clearFocusBtn.disabled = n === 0;
  }

  const EXAM_SIZE = 60;
  const EXAM_WEIGHTS = {
    "ai-agents": 0.35,
    "prompt-engineering": 0.20,
    "data-360": 0.20,
    "testing-deployment": 0.10,
    "governance-observability": 0.10,
    "multi-agent": 0.05
  };

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildOrder() {
    if (modeSelect.value === "exam") {
      const focus = loadFocus();
      const focusIds = shuffle(Object.keys(focus).filter(id => getQuestion(id)));
      const chosen = new Set(focusIds);
      let ids = focusIds.slice();
      for (const [cat, weight] of Object.entries(EXAM_WEIGHTS)) {
        const target = Math.round(EXAM_SIZE * weight);
        const already = ids.filter(id => getQuestion(id).category === cat).length;
        const pool = QUESTIONS.filter(q => q.category === cat && !chosen.has(q.id));
        const n = Math.min(pool.length, Math.max(0, target - already));
        const take = shuffle(pool).slice(0, n);
        take.forEach(q => chosen.add(q.id));
        ids = ids.concat(take.map(q => q.id));
      }
      state.order = shuffle(ids);
    } else {
      let qs = QUESTIONS.filter(q => state.filter === "all" || q.category === state.filter);
      if (state.shuffled) qs = shuffle(qs);
      state.order = qs.map(q => q.id);
    }
  }

  function getQuestion(id) {
    return QUESTIONS.find(q => q.id === id);
  }

  function selectedSet(cardEl) {
    const set = new Set();
    cardEl.querySelectorAll("input[type=checkbox]:checked, input[type=radio]:checked").forEach(i => {
      set.add(i.value);
    });
    return set;
  }

  function correctSet(q) {
    return new Set(q.options.map((o, i) => (o.correct ? String(i) : null)).filter(Boolean));
  }

  function isFullyCorrect(q, selected) {
    const correct = correctSet(q);
    if (selected.size !== correct.size) return false;
    for (const v of correct) if (!selected.has(v)) return false;
    return true;
  }

  function render() {
    listEl.innerHTML = "";
    const focus = loadFocus();
    state.order.forEach((id, idx) => {
      const q = getQuestion(id);
      const card = document.createElement("section");
      card.className = "qcard";
      card.dataset.qid = id;

      const head = document.createElement("div");
      head.className = "qhead";
      head.innerHTML =
        `<span class="badge qnum">Q${idx + 1}</span>` +
        `<span class="badge ${CATEGORY_META[q.category].badge}">${CATEGORY_META[q.category].label}</span>` +
        (q.type === "multi" ? `<span class="badge multi">Select all that apply</span>` : "") +
        (focus[id] ? `<span class="badge focus" title="On your focus list — answer correctly in 2 mock exams to remove">Focus</span>` : "");
      card.appendChild(head);

      const qt = document.createElement("p");
      qt.className = "qtext";
      qt.textContent = q.question;
      card.appendChild(qt);

      const opts = document.createElement("div");
      opts.className = "options";
      const order = shuffle(q.options.map((_, i) => i));
      order.forEach(i => {
        const o = q.options[i];
        const label = document.createElement("label");
        label.className = "option";
        label.dataset.idx = String(i);

        const input = document.createElement("input");
        input.type = q.type === "multi" ? "checkbox" : "radio";
        input.name = "q_" + id;
        input.value = String(i);
        input.addEventListener("change", () => {
          updateCheckState(card, q);
        });

        const body = document.createElement("div");
        body.className = "opt-body";
        const lab = document.createElement("div");
        lab.className = "opt-label";
        lab.textContent = o.text;
        const why = document.createElement("div");
        why.className = "why";
        why.textContent = o.why;
        body.appendChild(lab);
        body.appendChild(why);

        label.appendChild(input);
        label.appendChild(body);
        opts.appendChild(label);
      });
      card.appendChild(opts);

      const actions = document.createElement("div");
      actions.className = "qactions";
      const checkBtn = document.createElement("button");
      checkBtn.className = "btn primary";
      checkBtn.textContent = "Check answer";
      checkBtn.disabled = true;
      checkBtn.addEventListener("click", () => checkAnswer(id, card));
      actions.appendChild(checkBtn);
      card.appendChild(actions);

      const src = document.createElement("div");
      src.className = "source";
      src.textContent = "Source: " + q.source;
      if (q.sourceUrl) {
        const link = document.createElement("a");
        link.href = q.sourceUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "View source";
        src.appendChild(document.createTextNode(" — "));
        src.appendChild(link);
      }
      card.appendChild(src);

      listEl.appendChild(card);
    });
    updateScorebar();
  }

  function updateCheckState(card, q) {
    const btn = card.querySelector(".qactions .btn");
    btn.disabled = selectedSet(card).size === 0;
  }

  function checkAnswer(id, card) {
    const q = getQuestion(id);
    const selected = selectedSet(card);
    if (selected.size === 0) return;
    const correct = correctSet(q);
    const pass = isFullyCorrect(q, selected);

    state.results[id] = { pass: pass, selected: Array.from(selected) };
    recordOutcome(id, pass);

    card.querySelectorAll(".option").forEach(opt => {
      const i = opt.dataset.idx;
      const input = opt.querySelector("input");
      input.disabled = true;
      opt.classList.add("checked");
      const isCorrectOption = correct.has(i);
      const isSelected = selected.has(i);
      if (isSelected && isCorrectOption) opt.classList.add("correct");
      else if (isSelected && !isCorrectOption) opt.classList.add("incorrect");
      else if (!isSelected && isCorrectOption) opt.classList.add("missed");
    });

    const verdict = document.createElement("div");
    verdict.className = "verdict " + (pass ? "pass" : "fail");
    const vtitle = document.createElement("div");
    vtitle.className = "vtitle";
    vtitle.textContent = pass ? "Correct!" : "Not quite.";
    const vbody = document.createElement("div");
    vbody.textContent = q.explanation;
    verdict.appendChild(vtitle);
    verdict.appendChild(vbody);

    const actions = card.querySelector(".qactions");
    actions.replaceWith(verdict);

    updateScorebar();
  }

  function updateScorebar() {
    const total = state.order.length;
    const answered = state.order.filter(id => state.results[id]).length;
    const correct = state.order.filter(id => state.results[id] && state.results[id].pass).length;

    progressText.textContent = `${answered} of ${total} answered`;
    scoreText.textContent = answered > 0 ? `${correct}/${answered} answered correctly (${Math.round((correct / answered) * 100)}%)` : "—";
    progressFill.style.width = total ? `${(answered / total) * 100}%` : "0%";

    if (answered === total && total > 0) {
      const pct = Math.round((correct / total) * 100);
      const examMode = modeSelect.value === "exam";
      summaryBanner.classList.remove("hidden");
      summaryBanner.innerHTML =
        `<strong>${examMode ? "Mock exam complete!" : "Study session complete!"}</strong> You scored ${correct} of ${total} (${pct}%). ` +
        (pct >= 72
          ? "That's above the 72% passing mark of the real Agentforce Specialist exam — nicely done. Review the explanations for anything you missed."
          : "The real exam requires 72% to pass. Review the explanations above and try again after a reset.");
    } else {
      summaryBanner.classList.add("hidden");
    }
  }

  function updateModeUI() {
    const examMode = modeSelect.value === "exam";
    categoryFilter.disabled = examMode;
    shuffleToggle.disabled = examMode;
    categoryFilter.title = examMode ? "Category selection is only used in Study mode" : "";
  }

  modeSelect.addEventListener("change", () => {
    state.results = {};
    updateModeUI();
    buildOrder();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  categoryFilter.addEventListener("change", () => {
    state.filter = categoryFilter.value;
    state.results = {};
    buildOrder();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  shuffleToggle.addEventListener("change", () => {
    state.shuffled = shuffleToggle.checked;
    state.results = {};
    buildOrder();
    render();
  });

  resetBtn.addEventListener("click", () => {
    state.results = {};
    buildOrder();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  clearFocusBtn.addEventListener("click", () => {
    localStorage.removeItem(FOCUS_KEY);
    updateFocusUI();
  });

  buildOrder();
  updateModeUI();
  updateFocusUI();
  render();
})();