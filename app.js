// Korean Number Practice - Loriana (v3)
// Flat 4-unit home with gold stars. Shuffle. Retry. Reference everywhere.

(function() {
  var STARS_KEY = 'koreanNumbers_loriana_stars';
  var app = document.getElementById('app');
  var toastEl = document.getElementById('toast');

  // ============ STATE ============
  var state = {
    view: 'home',    // home | unit
    unitIdx: null,
    exIdx: 0,
    stars: loadStars(),
    results: {},     // session-only { unitId: { exIdx: { status, answer } } }
    shuffled: {}     // session-only { unitId: [shuffled indices] }
  };

  function loadStars() {
    try { return JSON.parse(localStorage.getItem(STARS_KEY)) || {}; }
    catch(e) { return {}; }
  }

  function saveStars() {
    localStorage.setItem(STARS_KEY, JSON.stringify(state.stars));
  }

  function getResult(unitId, i) {
    return (state.results[unitId] && state.results[unitId][i]) || null;
  }

  function setResult(unitId, i, result) {
    if (!state.results[unitId]) state.results[unitId] = {};
    state.results[unitId][i] = result;
  }

  function unitAnswered(unitId) {
    if (!state.results[unitId]) return 0;
    return Object.keys(state.results[unitId]).length;
  }

  function isUnitComplete(unitId) {
    var unit = APP_DATA.units.filter(function(u) { return u.id === unitId; })[0];
    return unit && unitAnswered(unitId) === unit.exercises.length;
  }

  // ============ SHUFFLE ============
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function getShuffledOrder(unit) {
    if (!state.shuffled[unit.id]) {
      if (unit.type === 'input') {
        // Shuffle numbers and money
        var indices = [];
        for (var i = 0; i < unit.exercises.length; i++) indices.push(i);
        state.shuffled[unit.id] = shuffle(indices);
      } else {
        // Sentences: keep original order
        var indices2 = [];
        for (var j = 0; j < unit.exercises.length; j++) indices2.push(j);
        state.shuffled[unit.id] = indices2;
      }
    }
    return state.shuffled[unit.id];
  }

  function getExercise(unit, displayIdx) {
    var order = getShuffledOrder(unit);
    return unit.exercises[order[displayIdx]];
  }

  // ============ ANSWER CHECK ============
  function checkAnswer(input, answer, unitId) {
    var clean = input.replace(/[\s,\$\u20A9\uC6D0%]/g, '');
    var num = parseFloat(clean);
    if (isNaN(num)) return false;
    if (num === answer) return true;
    if (unitId === 'money') {
      return num >= answer * 0.65 && num <= answer * 1.35;
    }
    return false;
  }

  function fmt(n) {
    if (Number.isInteger(n) && Math.abs(n) >= 1000) return n.toLocaleString();
    return String(n);
  }

  function esc(s) {
    var d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
  }

  // ============ RENDER ============
  function render() {
    switch (state.view) {
      case 'home': renderHome(); break;
      case 'unit': renderUnit(); break;
    }
    window.scrollTo(0, 0);
  }

  function renderHome() {
    var units = APP_DATA.units;
    var filledCount = 0;
    units.forEach(function(u) { if (state.stars[u.id]) filledCount++; });

    var h = '<div class="header">' +
      '<h1>Korean Numbers</h1>' +
      '<div class="sub">Loriana &mdash; Lesson #8 Practice</div>' +
      '<div class="stars-row">';

    units.forEach(function(u) {
      var filled = state.stars[u.id];
      h += '<div style="text-align:center">' +
        '<div class="star' + (filled ? ' filled' : '') + '">\u2B50</div>' +
        '<div class="star-label' + (filled ? ' filled' : '') + '">' + u.title + '</div>' +
        '</div>';
    });

    h += '</div></div><div class="container">';

    units.forEach(function(u, i) {
      var done = unitAnswered(u.id);
      var total = u.exercises.length;
      var completed = state.stars[u.id];

      h += '<div class="unit-card' + (completed ? ' completed' : '') + '" data-action="go-unit" data-idx="' + i + '">' +
        '<div class="unit-icon">' + u.icon + '</div>' +
        '<div class="unit-info"><h4>' + u.title + '</h4>' +
        '<div class="unit-desc">' + u.desc + '</div></div>';

      if (completed) {
        h += '<div class="unit-check">\u2713</div>';
      } else if (done > 0) {
        h += '<div class="unit-status">' + done + '/' + total + '</div>';
      } else {
        h += '<div class="unit-status">' + total + ' Q</div>';
      }
      h += '</div>';
    });

    // Reference link
    h += '<div style="text-align:center;margin-top:0.75rem">' +
      '<span class="ref-link" data-action="open-ref">\uD83D\uDCCA Number Reference Chart</span></div>';

    // All complete banner
    if (filledCount === units.length) {
      h += '<div class="all-complete">' +
        '<h3>\u2B50 All Units Complete! \u2B50</h3>' +
        '<p>Great job! You can redo any unit anytime.</p></div>';
    }

    h += '<div class="app-footer">Korean Number Practice &mdash; Made for Loriana</div></div>';
    h += refPanelHTML();
    app.innerHTML = h;
  }

  function renderUnit() {
    var unit = APP_DATA.units[state.unitIdx];
    var exs = unit.exercises;
    var order = getShuffledOrder(unit);
    var idx = state.exIdx;
    var isSentence = (unit.type === 'understand');

    // Completion view
    if (idx >= exs.length) {
      renderUnitComplete(unit);
      return;
    }

    var ex = getExercise(unit, idx);
    var result = getResult(unit.id, idx);

    var h = '<div class="nav-bar">' +
      '<button class="back-btn" data-action="go-home">&larr; Back</button>' +
      '<div class="nav-title">' + unit.title + '</div>' +
      '<div class="nav-right">' +
      '<button class="ref-btn-small" data-action="open-ref">\uD83D\uDCCA Ref</button>' +
      '<div class="nav-progress">' + (idx + 1) + '/' + exs.length + '</div>' +
      '</div></div>' +
      '<div class="container"><div class="exercise-view"><div class="exercise-dots">';

    // Progress dots
    for (var i = 0; i < exs.length; i++) {
      var r = getResult(unit.id, i);
      var cls = (i === idx) ? 'current' : (r ? r.status : '');
      h += '<div class="dot ' + cls + '" data-action="go-ex" data-idx="' + i + '"></div>';
    }
    h += '</div>';

    // Question
    if (isSentence) {
      h += '<div class="korean-display sentence">' + ex.q + '</div>';
      h += '<div class="understand-btns">' +
        '<button class="understand-btn yes' + (result && result.status === 'understood' ? ' selected' : '') + '"' +
        ' data-action="understand">I Understand</button>' +
        '<button class="understand-btn no' + (result && result.status === 'not-understood' ? ' selected' : '') + '"' +
        ' data-action="not-understand">Not Sure</button></div>';

      if (result) {
        var fcls = result.status === 'understood' ? 'understood' : 'not-understood';
        var flbl = result.status === 'understood' ? 'Great!' : 'Review this one';
        h += '<div class="feedback ' + fcls + '">' +
          '<div class="feedback-label">' + flbl + '</div>' +
          '<div class="feedback-english">' + esc(ex.en) + '</div>' +
          (ex.n ? '<div class="feedback-hint">' + esc(ex.n) + '</div>' : '') + '</div>';
      }
    } else {
      var qlabel = unit.id === 'money' ? 'How much in won?' : 'What number is this?';
      var placeholder = unit.id === 'money' ? 'Just type the number' : 'Just type the number';
      h += '<div class="question-label">' + qlabel + '</div>' +
        '<div class="korean-display">' + ex.q + '</div>' +
        '<div class="answer-input-area">' +
        '<input type="text" class="answer-input' + (result ? ' ' + result.status : '') + '"' +
        ' id="answer-input" placeholder="' + placeholder + '"' +
        (result ? ' disabled' : '') +
        ' value="' + (result ? esc(result.answer) : '') + '"' +
        ' autocomplete="off" inputmode="decimal">';

      if (!result) {
        h += '<button class="check-btn" data-action="check">Check</button>';
      } else {
        // Show feedback
        if (result.status === 'correct') {
          h += '</div><div class="feedback correct"><div class="feedback-label">Correct!</div>' +
            (ex.h ? '<div class="feedback-hint">' + esc(ex.h) + '</div>' : '') + '</div>';
        } else {
          h += '</div><div class="feedback incorrect"><div class="feedback-label">Not quite</div>' +
            '<div class="correct-answer">Answer: ' + fmt(ex.a) + '</div>' +
            (ex.h ? '<div class="feedback-hint">' + esc(ex.h) + '</div>' : '') + '</div>';
        }
        // Retry button
        h += '<button class="retry-btn" data-action="retry-exercise">Try Again</button>';
      }

      if (!result) h += '</div>'; // close answer-input-area if no result
    }

    // Nav buttons
    var isLast = (idx === exs.length - 1);
    h += '<div class="exercise-nav">' +
      '<button class="nav-btn" data-action="prev-ex"' + (idx === 0 ? ' disabled' : '') + '>&larr; Prev</button>';
    if (!isLast) {
      h += '<button class="nav-btn' + (result ? ' primary' : '') + '" data-action="next-ex">Next &rarr;</button>';
    } else {
      var allAnswered = unitAnswered(unit.id) === exs.length;
      h += '<button class="nav-btn' + (allAnswered ? ' primary' : '') + '" data-action="finish-unit">' +
        (allAnswered ? 'See Results' : 'Finish') + '</button>';
    }
    h += '</div></div></div>';

    h += refPanelHTML();
    app.innerHTML = h;

    // Auto-focus input
    if (!result && !isSentence) {
      setTimeout(function() {
        var inp = document.getElementById('answer-input');
        if (inp) inp.focus();
      }, 50);
    }
  }

  function renderUnitComplete(unit) {
    var exs = unit.exercises;
    var isSentence = (unit.type === 'understand');
    var correct = 0, answered = 0;

    for (var i = 0; i < exs.length; i++) {
      var r = getResult(unit.id, i);
      if (r) {
        answered++;
        if (r.status === 'correct' || r.status === 'understood') correct++;
      }
    }

    // Award star
    if (answered === exs.length && !state.stars[unit.id]) {
      state.stars[unit.id] = true;
      saveStars();
    }

    var pct = answered ? Math.round(correct / answered * 100) : 0;
    var cls = pct >= 80 ? 'great' : (pct >= 50 ? 'ok' : 'low');
    var word = isSentence ? 'understood' : 'correct';

    var h = '<div class="nav-bar">' +
      '<button class="back-btn" data-action="go-home">&larr; Home</button>' +
      '<div class="nav-title">' + unit.title + '</div>' +
      '<div class="nav-progress">Complete</div></div>' +
      '<div class="container"><div class="exercise-view"><div class="unit-complete">' +
      '<h3>Unit Complete!</h3>' +
      '<div class="unit-score ' + cls + '">' + pct + '%</div>' +
      '<div class="summary-line">' + correct + '/' + answered + ' ' + word + '</div>' +
      '<div style="margin-top:1.5rem;display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap">' +
      '<button class="nav-btn" data-action="retry-unit">Try Again</button>' +
      '<button class="nav-btn primary" data-action="go-home">Back to Home</button>' +
      '</div></div></div></div>';

    h += refPanelHTML();
    app.innerHTML = h;
  }

  function refPanelHTML() {
    var h = '<div class="ref-overlay" id="ref-overlay" data-action="close-ref"></div>' +
      '<div class="ref-panel" id="ref-panel">' +
      '<h3><span>Reference</span><button class="ref-close" data-action="close-ref">&times;</button></h3>' +
      '<h4>Korean Number Units</h4>' +
      '<table class="ref-table"><tr><th>Korean</th><th>Value</th><th>English</th></tr>';

    APP_DATA.numberChart.forEach(function(r) {
      h += '<tr><td class="ref-kr">' + r.kr + '</td><td>' + r.val + '</td><td>' + r.en + '</td></tr>';
    });

    h += '</table><h4>Dollar \u2192 Won ($1 \u2248 \u20A91,500)</h4>' +
      '<table class="ref-table"><tr><th>USD</th><th>KRW</th></tr>';

    APP_DATA.conversionChart.forEach(function(r) {
      h += '<tr><td>' + r.usd + '</td><td>' + r.krw + '</td></tr>';
    });

    h += '</table></div>';
    return h;
  }

  // ============ EVENT DELEGATION ============
  document.addEventListener('click', function(e) {
    var el = e.target.closest('[data-action]');
    if (!el) return;
    var action = el.dataset.action;

    switch (action) {
      case 'go-home':
        state.view = 'home';
        render();
        break;

      case 'go-unit':
        state.unitIdx = +el.dataset.idx;
        var unit = APP_DATA.units[state.unitIdx];
        // Reset shuffle for fresh attempt
        if (!state.shuffled[unit.id]) getShuffledOrder(unit);
        // Jump to first unanswered
        var first = 0;
        for (var i = 0; i < unit.exercises.length; i++) {
          if (!getResult(unit.id, i)) { first = i; break; }
          first = i + 1;
        }
        state.exIdx = Math.min(first, unit.exercises.length - 1);
        state.view = 'unit';
        render();
        break;

      case 'go-ex':
        state.exIdx = +el.dataset.idx;
        render();
        break;

      case 'check':
        doCheck();
        break;

      case 'understand':
        var u1 = APP_DATA.units[state.unitIdx];
        setResult(u1.id, state.exIdx, { status: 'understood' });
        render();
        break;

      case 'not-understand':
        var u2 = APP_DATA.units[state.unitIdx];
        setResult(u2.id, state.exIdx, { status: 'not-understood' });
        render();
        break;

      case 'prev-ex':
        if (state.exIdx > 0) { state.exIdx--; render(); }
        break;

      case 'next-ex':
        goNext();
        break;

      case 'finish-unit':
        var u3 = APP_DATA.units[state.unitIdx];
        if (unitAnswered(u3.id) === u3.exercises.length) {
          state.exIdx = u3.exercises.length;
        }
        render();
        break;

      case 'retry-exercise':
        var u4 = APP_DATA.units[state.unitIdx];
        delete state.results[u4.id][state.exIdx];
        render();
        break;

      case 'retry-unit':
        var u5 = APP_DATA.units[state.unitIdx];
        delete state.results[u5.id];
        delete state.shuffled[u5.id];
        delete state.stars[u5.id];
        saveStars();
        state.exIdx = 0;
        getShuffledOrder(u5); // reshuffle
        render();
        break;

      case 'open-ref':
        document.getElementById('ref-overlay').classList.add('show');
        document.getElementById('ref-panel').classList.add('open');
        break;

      case 'close-ref':
        document.getElementById('ref-overlay').classList.remove('show');
        document.getElementById('ref-panel').classList.remove('open');
        break;
    }
  });

  // Keyboard: Enter to check or advance
  document.addEventListener('keydown', function(e) {
    if (state.view !== 'unit') return;
    var input = document.getElementById('answer-input');

    if (e.key === 'Enter' && input && document.activeElement === input) {
      var unit = APP_DATA.units[state.unitIdx];
      var result = getResult(unit.id, state.exIdx);
      if (!result) {
        doCheck();
      } else {
        goNext();
      }
    }
  });

  function doCheck() {
    var input = document.getElementById('answer-input');
    if (!input || !input.value.trim()) return;

    var unit = APP_DATA.units[state.unitIdx];
    var ex = getExercise(unit, state.exIdx);

    var ok = checkAnswer(input.value, ex.a, unit.id);
    setResult(unit.id, state.exIdx, {
      status: ok ? 'correct' : 'incorrect',
      answer: input.value.trim()
    });
    render();
  }

  function goNext() {
    var unit = APP_DATA.units[state.unitIdx];
    if (state.exIdx < unit.exercises.length - 1) {
      state.exIdx++;
      render();
    } else if (unitAnswered(unit.id) === unit.exercises.length) {
      state.exIdx = unit.exercises.length;
      render();
    }
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    setTimeout(function() { toastEl.classList.remove('show'); }, 2500);
  }

  // ============ INIT ============
  render();
})();
