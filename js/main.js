/* ==========================================================
   main.js - screens, navigation, progress and the report.
   Every task must be answered before Next. Next locks the answer:
   there is no way back to an earlier screen. Progress depends on
   completion, and no right / wrong feedback appears before the report.
   ========================================================== */
(function () {
  'use strict';
  var App = window.App, h = App.h, img = App.img, Q = window.CONTENT.questions;
  var $ = function (id) { return document.getElementById(id); };
  var CHAPTERS = [
    { name: 'Creative Newsroom', badge: 'Creative Editor', pic: 'badge1', bg: 'bg_newsroom', host: 'alex', who: 'Alex, news editor' },
    { name: 'Sound & Pitch Studio', badge: 'Communication Strategist', pic: 'badge2', bg: 'bg_sound', host: 'ryan', who: 'Ryan, music producer' },
    { name: 'Final Broadcast', badge: 'Storytelling Expert', pic: 'badge3', bg: 'bg_broadcast', host: 'tara', who: 'Tara, podcast host' }
  ];
  var S = null, host, busy = false, line = 0, locked = false;

  function esc(s) { return s.replace(/&/g, '&amp;'); }
  function fresh(learnerId) {
    S = { screen: 'cover', currentIndex: 0, milestoneNumber: 1, learnerId: learnerId, attemptId: generateUuid(), startedAt: new Date().toISOString(),
      submittedAt: null, submitted: false, submitting: false, optionOrderMap: {}, answers: {}, lockedQids: {}, activityLog: {}, resultCache: null };
    S.optionOrderMap = buildOptionOrderMap(S.learnerId, S.attemptId);
  }
  function save() { LMSAdapter.saveState(S); }
  function mission() { return Q[S.currentIndex]; }
  function chapter() {
    if (S.screen === 'mission') return Math.floor(S.currentIndex / 6) + 1;
    if (S.screen === 'hub' || S.screen === 'chapter' || S.screen === 'milestone') return S.milestoneNumber;
    return 0;
  }

  function finished() { return Object.keys(S.lockedQids).length; }
  function badges() { return Math.floor(finished() / 6); }

  /* ---------- Maya with a speech bubble: the story screens ---------- */
  function maya(key, extra, pic, who) {
    var lines = App.NARRATION[key], ids = App.NARRATION_IDS[key];
    var dots = lines.length > 1 ? '<span class="maya__dots">' + lines.map(function (x, i) { return '<i' + (i === line ? ' class="is-on"' : '') + '></i>'; }).join('') + '</span>' : '';
    var wrap = h('div.maya', {}, img('Characters/maya', 'maya__pic') + '<div class="maya__side"><div class="maya__talk"><h2>Maya, creative director</h2><p>' + lines[line] + '</p>' + dots + '</div></div>' + (pic ? '<figure class="maya__host">' + img('Characters/' + pic) + '<figcaption>' + who + '</figcaption></figure>' : ''));
    if (extra) wrap.querySelector('.maya__side').appendChild(extra);
    App.Voice.say(lines[line], ids[line]);
    return wrap;
  }
  function backdrop(name) { host.appendChild(h('div.scene__bg', { style: 'background-image:url(Assets/Images/Backgrounds/' + name + '.webp)' })); }
  function bar(name, x) {
    return '<li><div><span>' + esc(name) + '<small>' + x.correct + ' of ' + x.total + ' correct</small></span><b>' + x.rankPoints + ' / ' + x.maxRankPoints + '</b></div><i><u style="width:' + (x.maxRankPoints ? x.rankPoints / x.maxRankPoints * 100 : 0) + '%"></u></i></li>';
  }
  var LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="11" width="16" height="11" rx="2.5" fill="currentColor"/><path d="M7.5 11V7.5a4.5 4.5 0 0 1 9 0V11" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>';

  var SCREENS = {
    cover: {
      title: 'Media Quest', task: 'Press Start to enter VoiceWorks Studio.', next: 'Start',
      draw: function () {
        backdrop('bg_city');
        host.appendChild(h('div.cover', {}, '<p class="cover__tag">Level 3 · Language &amp; Communication</p><h2>Media Quest</h2><p>The Power of Communication</p><ul><li><b>3</b>milestones</li><li><b>18</b>studio tasks</li><li><b>3</b>badges</li></ul><p class="cover__eos">End of Skill Assessment</p>'));
        host.appendChild(h('div.cover__maya', {}, img('Characters/maya')));
      },
      go: function () { S.startedAt = new Date().toISOString(); to('story'); }
    },
    story: {
      title: 'Your First Day at VoiceWorks', task: 'Meet Maya, the creative director.',
      next: function () { return line < 2 ? 'Next' : 'Join the team'; },
      draw: function () { backdrop('bg_city'); host.appendChild(maya('story', line === 2 ? h('div.badge-row', {}, CHAPTERS.map(function (c) { return '<span>' + img('Badges/' + c.pic) + c.badge + '</span>'; }).join('')) : null)); },
      go: function () { if (line < 2) { line++; render(); } else { S.milestoneNumber = 1; to('hub'); } }
    },
    hub: {   // the mission dashboard
      title: 'Studio Map', task: function () { return 'Go to the ' + CHAPTERS[S.milestoneNumber - 1].name + ' to start milestone ' + S.milestoneNumber + '.'; }, next: 'Enter',
      draw: function () {
        backdrop('bg_city');
        var map = h('div.hub');
        CHAPTERS.forEach(function (c, i) {
          var n = i + 1, st = n < S.milestoneNumber ? 'done' : n === S.milestoneNumber ? 'now' : 'locked';
          var d = h('button.dept.dept--' + st, { 'data-c': n }, '<b class="dept__pic" style="background-image:url(Assets/Images/Backgrounds/' + c.bg + '.webp)">' + img('Characters/' + c.host) + (st === 'locked' ? '<i>' + LOCK + '</i>' : '') + '</b><span><small>Milestone ' + n + '</small>' + esc(c.name) + '</span><em>' + (st === 'done' ? img('Badges/' + c.pic) + 'Complete' : st === 'now' ? '6 tasks ready' : 'Locked') + '</em>');
          if (st === 'now') d.onclick = function () { App.sound('tap'); to('chapter'); }; else d.disabled = true;
          map.appendChild(d);
        });
        host.appendChild(map);
      },
      go: function () { to('chapter'); }
    },
    chapter: {
      title: function () { return 'Milestone ' + S.milestoneNumber + ' · ' + CHAPTERS[S.milestoneNumber - 1].name; },
      task: 'Here are your six tasks.', next: 'Begin',
      draw: function () {
        var n = S.milestoneNumber, c = CHAPTERS[n - 1]; backdrop(c.bg);
        host.appendChild(maya('chapter' + n, h('ol.tickets', {}, Q.slice(n * 6 - 6, n * 6).map(function (q) { return '<li><b>' + q.number + '</b>' + App.MISSIONS[q.qid].title + '</li>'; }).join('')), c.host, c.who));
      },
      go: function () { S.currentIndex = S.milestoneNumber * 6 - 6; to('mission'); }
    },
    mission: {
      title: function () { return 'Task ' + (S.currentIndex + 1) + ' · ' + App.MISSIONS[mission().qid].title; },
      task: function () { return App.MISSIONS[mission().qid].ask; }, act: function () { return App.MISSIONS[mission().qid].act; }, next: 'Next',
      draw: function () {
        var q = mission(), root = h('div.scene'), old = S.answers[q.qid]; host.appendChild(root);
        root.setAttribute('role', 'group'); root.setAttribute('aria-label', App.MISSIONS[q.qid].title);
        var pick = App.MISSIONS[q.qid].mount(root, {
          order: S.optionOrderMap[q.qid], text: q.options, seed: S.attemptId.charCodeAt(0),
          set: function (o) { if (S.lockedQids[q.qid] || App.quiet) return; if (o === null) delete S.answers[q.qid]; else S.answers[q.qid] = [o]; save(); buttons(); },
          log: function (x) { if (!S.lockedQids[q.qid] && !App.quiet) S.activityLog[q.qid] = x; }
        });
        if (old) { App.quiet = true; pick(old[0], S.activityLog[q.qid]); App.quiet = false; }
      },
      ready: function () { return !locked && !!S.answers[mission().qid]; },
      go: function () {
        var n = S.currentIndex + 1;
        S.lockedQids[mission().qid] = true;
        LMSAdapter.setProgress(Math.round(finished() / 18 * 100)); save();
        stamped(n, function () { if (n % 6 === 0) { S.milestoneNumber = n / 6; to('milestone'); } else { S.currentIndex = n; to('mission'); } });
      }
    },
    milestone: {
      title: function () { return 'Milestone ' + S.milestoneNumber + ' Complete'; },
      task: function () { return 'You finished all six tasks in the ' + CHAPTERS[S.milestoneNumber - 1].name + '.'; },
      next: function () { return S.milestoneNumber < 3 ? 'Studio map' : 'Closing ceremony'; },
      draw: function () {
        var n = S.milestoneNumber, c = CHAPTERS[n - 1]; backdrop(c.bg); App.sound('badge');
        host.appendChild(maya('milestone' + n, h('div.award', {}, '<b aria-hidden="true"></b>' + img('Badges/' + c.pic) + '<p><small>New badge</small>' + c.badge + '</p>')));
      },
      go: function () { if (S.milestoneNumber < 3) { S.milestoneNumber++; to('hub'); } else to('finale'); }
    },
    finale: {
      title: 'Closing Ceremony', task: 'All 18 tasks are finished. Submit to open your results.',
      next: function () { return S.submitting ? 'Submitting' : 'Submit'; }, ready: function () { return !S.submitting; },
      draw: function () {
        backdrop('bg_showcase');
        host.appendChild(maya('finale', h('div.reelshow', { 'aria-label': 'Media made at the studio' }, ['ad_story', 'news_stage', 'cue_open', 'aria_crowd'].map(function (p, i) { return '<span style="--i:' + i + '">' + img('Pictures/' + p) + '</span>'; }).join('') + img('Badges/trophy', 'reelshow__cup', 'Master Communicator trophy'))));
      },
      go: function () {
        if (S.submitted || S.submitting) return;
        S.submitting = true; S.submittedAt = new Date().toISOString(); buttons();
        var res = evaluateAssessment(S);
        LMSAdapter.submit(res.payload).then(function () { S.submitted = true; S.submitting = false; S.resultCache = res; to('report'); App.sound('badge'); });
      }
    },
    report: {
      title: 'Your EOS Report', task: 'Well done on finishing Media Quest! Here are your results.', next: null,
      draw: function () {
        var r = S.resultCache || evaluateAssessment(S), b = r.bandObj;
        host.appendChild(h('div.report', {},
          '<section class="report__score">' + img('Badges/trophy', '', 'Master Communicator trophy') + '<p class="report__ach">Master Communicator<small>for completing all 18 tasks</small></p><p class="report__big">' + r.totalRankPoints + '<span> / ' + r.maxRankPoints + '</span></p><p>Rank Points · ' + r.totalCorrect + ' of ' + r.totalQuestions + ' correct</p><span class="band band--' + b.band.toLowerCase() + '">' + b.band + ' · ' + b.title + '</span></section>' +
          '<section><h3>Results by topic</h3><ul class="bars">' + r.byIlm.map(function (x) { return bar(x.name.split(': ')[0].replace('(Ad)ventures', 'Advertisement Writing').replace('Press Play', 'News Articles').replace('Review Beats', 'Music Critiques').replace('Pitch It Real Good', 'Elevator Pitch').replace('Talk the Talk', 'Interviewing').replace('Say It Like You Mean It', 'Dialogue Writing'), x); }).join('') + '</ul></section>' +
          '<section><h3>Results by thinking level</h3><ul class="bars">' + Object.keys(r.byThinking).map(function (k) { return bar(r.byThinking[k].label, r.byThinking[k]); }).join('') + '</ul><h3>Your milestone badges</h3><div class="report__badges">' + CHAPTERS.map(function (c) { return '<span>' + img('Badges/' + c.pic) + c.badge + '</span>'; }).join('') + '</div></section>'));
        if (window.CONTENT.showReview) {
          var rv = h('button.btn.btn--secondary.btn--review', {}, 'Review my answers');
          rv.onclick = function () {
            $('reviewList').innerHTML = Q.map(function (q) {
              var a = S.answers[q.qid][0], ok = a === q.correct[0], m = App.MISSIONS[q.qid], t = m.review || q.options;
              return '<li class="' + (ok ? 'is-right' : 'is-wrong') + '"><b>' + q.number + '. ' + esc(m.review ? m.reviewAsk : q.stem) + '</b><span><i>Your answer</i>' + esc(t[a]) + '<em>' + (ok ? 'Correct' : 'Not correct') + '</em></span>' + (ok ? '' : '<span><i>Correct answer</i>' + esc(t[q.correct[0]]) + '</span>') + '</li>';
            }).join(''); openModal('reviewModal');
          };
          host.querySelector('.report__score').appendChild(rv);
        }
        if (/[?&]qa=1/.test(location.search)) {   // reviewers only: ?qa=1 shows the LMS payload
          var btn = h('button.btn.btn--secondary.btn--qa', {}, 'LMS payload');
          btn.onclick = function () { $('payloadView').textContent = JSON.stringify(r.payload, null, 2); openModal('payloadModal'); };
          host.appendChild(btn);
        }
      }
    }
  };

  function val(x) { return typeof x === 'function' ? x() : x; }
  function to(screen) { S.screen = screen; line = 0; save(); render(); }

  function buttons() {
    var sc = SCREENS[S.screen], label = val(sc.next), ok = !sc.ready || sc.ready();
    $('footbar').hidden = label === null;   // the report has nowhere further to go
    $('btnNextLabel').textContent = label || '';
    $('btnNext').disabled = !ok || busy; $('btnNext').classList.toggle('is-ready', ok && !busy);
  }
  /* header: three milestone badges and a task counter. Footer: the six tasks of this milestone. */
  function trail() {
    var ch = chapter(), b = badges(), n = finished();
    $('trail').innerHTML = CHAPTERS.map(function (c, i) {
      return '<li class="' + (b > i ? 'is-got' : '') + (ch === i + 1 ? ' is-current' : '') + '">' + img('Badges/' + c.pic) + '<span class="sr-only">' + c.badge + ' badge: ' + (b > i ? 'earned' : 'not earned yet') + '</span></li>';
    }).join('');
    $('trail').hidden = $('count').hidden = S.screen === 'cover'; $('countNum').textContent = n;
    var on = S.screen === 'mission'; $('steps').hidden = !on;
    if (on) {
      var from = Math.floor(S.currentIndex / 6) * 6;
      $('steps').innerHTML = Q.slice(from, from + 6).map(function (q, i) {
        var done = S.lockedQids[q.qid], now = from + i === S.currentIndex;
        return '<li class="' + (done ? 'is-done' : '') + (now ? ' is-now' : '') + '"' + (now ? ' aria-current="step"' : '') + '><b>' + (done && !now ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : q.number) + '</b><span class="sr-only">Task ' + q.number + (done ? ', complete' : now ? ', current' : ', not started') + '</span></li>';
      }).join('');
    }
  }
  function render() {
    var sc = SCREENS[S.screen];
    App.Voice.stop();
    $('app').dataset.chapter = chapter();
    host.innerHTML = ''; host.className = 'stage-host is-' + S.screen;
    $('stageTitle').textContent = val(sc.title); $('taskText').textContent = val(sc.task); $('taskText').classList.toggle('is-long', val(sc.task).length > 112);
    $('actText').textContent = sc.act ? val(sc.act) : ''; $('actText').hidden = !sc.act; document.title = val(sc.title) + ' | Media Quest, Level 3 LC EOS';
    locked = false; $('gate').hidden = S.screen !== 'mission';
    sc.draw(); trail(); buttons();
    void host.offsetWidth; host.classList.add('enter');
    if (S.screen === 'mission') listenFirst();
  }

  /* The question is read out first (never the options). Everything stays on screen, but
     nothing in the task responds until the clip ends; the loading bar in the footer follows
     the clip's real length. */
  function question() { return window.NARRATION[mission().qid]; }
  function listenFirst() {
    var g = $('gate'), root = host.querySelector('.scene');
    locked = true; root.inert = true; buttons(); host.classList.add('is-locked'); g.classList.remove('is-open');
    $('gateText').textContent = 'Listen first…'; $('btnListen').disabled = true;
    App.Voice.say(question(), mission().qid, {
      tick: function (part, left) {
        var s = Math.ceil(left); $('gateFill').style.width = part * 100 + '%'; $('gateBar').setAttribute('aria-valuenow', Math.round(part * 100));
        $('gateTime').textContent = s ? Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2) : '';
      },
      done: function () {
        opened(root); App.sound('place');
      }
    });
  }
  function opened(root) {
    locked = false; root.inert = false; host.classList.remove('is-locked'); $('gate').classList.add('is-open');
    $('gateFill').style.width = '100%'; $('gateBar').setAttribute('aria-valuenow', 100); $('gateTime').textContent = '';
    $('gateText').textContent = 'Your turn!'; $('btnListen').disabled = false; buttons();
  }

  /* "Task complete" clapperboard: the same for every response */
  function stamped(n, then) {
    var m = $('stamped'); busy = true; buttons(); trail(); App.Voice.stop(); App.sound('stamp');
    m.innerHTML = '<div class="clap"><i></i><p><small>Task ' + n + '</small>Complete</p></div>'; m.classList.add('is-show'); m.setAttribute('aria-hidden', 'false');
    setTimeout(function () { m.classList.remove('is-show'); m.setAttribute('aria-hidden', 'true'); busy = false; then(); $('workspace').focus({ preventScroll: true }); }, 1250);
  }

  var opener = null;
  function openModal(id) { opener = document.activeElement; $(id).hidden = false; $(id).querySelector('.btn').focus(); }
  function closeModals() { $('helpModal').hidden = $('payloadModal').hidden = $('reviewModal').hidden = true; if (opener) opener.focus(); opener = null; }

  function fit() {
    var vw = window.innerWidth, vh = window.innerHeight, sc = App.scale = Math.min(vw / 1280, vh / 720);
    $('app').style.transform = 'translate(' + (-640 * sc) + 'px,' + (-360 * sc) + 'px) scale(' + sc + ')';
    $('rotateMsg').classList.toggle('is-show', vh > vw && vw < 700);
  }

  function boot() {
    host = $('stageHost');
    var init = LMSAdapter.init(), old = init.savedState;
    if (init.mode !== 'standalone' && old && old.submitted) { S = old; S.screen = 'report'; } else fresh(init.learnerId);
    fit(); window.addEventListener('resize', fit);
    document.addEventListener('dragstart', function (e) { e.preventDefault(); });
    $('btnNext').onclick = function () { var sc = SCREENS[S.screen]; if (busy || (sc.ready && !sc.ready())) return; App.sound('tap'); sc.go(); };
    $('btnListen').onclick = function () { App.Voice.say(question(), mission().qid); };
    ['pointerdown', 'click', 'keydown'].forEach(function (n) {
      host.addEventListener(n, function (e) {
        if (!locked) return;
        e.stopPropagation(); if (e.key !== 'Tab') e.preventDefault();
        if (n === 'pointerdown') { var g = $('gate'); g.classList.remove('is-nudged'); void g.offsetWidth; g.classList.add('is-nudged'); }
      }, true);
    });
    $('btnSound').onclick = function () {
      var m = App.mute(!App.mute()), b = $('btnSound'); b.classList.toggle('is-muted', m); b.setAttribute('aria-pressed', m);
      b.setAttribute('aria-label', m ? 'Turn sound on' : 'Mute sound'); b.dataset.tip = m ? 'Sound off' : 'Sound on'; if (!m) App.sound('tap');
    };
    $('btnHelp').onclick = function () { openModal('helpModal'); };
    $('btnHelpClose').onclick = $('btnPayloadClose').onclick = $('btnReviewClose').onclick = closeModals;
    $('btnFull').hidden = !document.fullscreenEnabled;
    $('btnFull').onclick = function () { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); };
    document.addEventListener('keydown', function (e) {
      var open = document.querySelector('.modal:not([hidden])'); if (!open) return;
      if (e.key === 'Escape') closeModals();
      if (e.key === 'Tab') { e.preventDefault(); open.querySelector('.btn').focus(); }
    });
    var tip = $('tooltip');
    document.querySelectorAll('[data-tip]').forEach(function (b) {
      function show() { var r = b.getBoundingClientRect(); tip.textContent = b.dataset.tip; tip.style.left = r.left + r.width / 2 + 'px'; tip.style.top = r.bottom + 8 + 'px'; tip.classList.add('is-show'); }
      function hide() { tip.classList.remove('is-show'); }
      b.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') show(); });
      b.addEventListener('focus', function () { if (b.matches(':focus-visible')) show(); });
      ['pointerleave', 'blur', 'click'].forEach(function (n) { b.addEventListener(n, hide); });
    });
    render();
    App.Bgm.start();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
