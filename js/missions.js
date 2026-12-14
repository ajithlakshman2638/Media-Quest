/* ==========================================================
   missions.js - the 18 studio tasks.
   Each task is a game layer over ONE item in content.js.
   `o` is always the ORIGINAL option index (0 = A, 1 = B, 2 = C) and
   api.set(o) records it. Nothing here knows or shows which option is
   correct: that stays in content.js / assessment.js.

   ask         the question shown in the task bar
   act         the one thing to do
   mount(root, api) builds the task and returns pick(o, log), which
               main.js calls to put a saved answer back on the screen.
   api.text    option wording from the sheet
   api.order   options in the learner's shuffled order
   api.set(o)  record a response (null clears it)
   api.log(x)  keep extra activity data (not scored)
   ========================================================== */
(function () {
  'use strict';
  var App = window.App, h = App.h, img = App.img;

  /* ---------- shared helpers ---------- */
  function scene(root, bg, cls) {
    root.className = 'scene ' + cls;
    root.innerHTML = '<div class="scene__bg" style="background-image:url(Assets/Images/Backgrounds/' + bg + '.webp)"></div>';
  }
  function add(root) { for (var i = 1; i < arguments.length; i++) root.appendChild(arguments[i]); }
  function person(name, cls) { return h('div.person.' + cls, {}, img('Characters/' + name)); }
  function again(n, cls) { n.classList.remove(cls); void n.offsetWidth; n.classList.add(cls); }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function mark(list, on, cls) { list.forEach(function (x) { x.classList.toggle(cls, x === on); x.setAttribute('aria-pressed', x === on); }); }
  function byOpt(list, o) { return list.filter(function (x) { return +x.dataset.o === o; })[0]; }
  function local(root, ev) { var r = root.getBoundingClientRect(); return [(ev.clientX - r.left) / App.scale, (ev.clientY - r.top) / App.scale]; }
  /* drag a fixed control (string, needle, lens) without a ghost copy */
  function track(el, onMove, onEnd) {
    el.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      try { el.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ }
      var moved = false, sx = e.clientX, sy = e.clientY;
      function mv(ev) { if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) return; moved = true; onMove(ev, sx, sy); }
      function up(ev) {
        el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
        if (moved) { el._dragged = true; setTimeout(function () { el._dragged = false; }, 0); }
        onEnd(ev, moved, sx, sy);
      }
      el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    });
  }
  function arrows(el, fn) {
    el.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (d) { e.preventDefault(); fn(d); }
    });
  }
  /* one button per option, in the learner's shuffled order */
  function options(api, sel, html) {
    return api.order.map(function (o, i) { return h('button.' + sel + '.' + sel + '--' + i, { 'data-o': o, 'aria-pressed': 'false' }, html(o, i)); });
  }
  /* pieces that go into ONE place: drag them there, or tap */
  function oneSlot(api, pieces, place) {
    function put(p) { mark(pieces, p, 'is-used'); place(+p.dataset.o, p, pieces.indexOf(p)); api.set(+p.dataset.o); }
    pieces.forEach(function (p) {
      App.drag(p, { onDrop: function (t) { if (t.dataset.drop === 'slot') put(p); }, onTap: function () { put(p); } });
    });
    return function (o) { put(byOpt(pieces, o)); };
  }
  function fill(slot, html) { slot.innerHTML = html; slot.classList.add('is-full'); again(slot, 'pop'); }

  var REEL = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="#3a3550"/><circle cx="50" cy="50" r="43" fill="none" stroke="#8d84ab" stroke-width="3"/><g fill="#d9d3ea"><circle cx="50" cy="24" r="12"/><circle cx="75" cy="42" r="12"/><circle cx="65" cy="71" r="12"/><circle cx="35" cy="71" r="12"/><circle cx="25" cy="42" r="12"/></g><circle cx="50" cy="50" r="7" fill="#f6a800"/></svg>';
  var MIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="2" width="7" height="12" rx="3.5" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';

  var M = App.MISSIONS = {};

  /* ================= Milestone 1: The Creative Newsroom ================= */

  /* 1 - load a reel into the projector */
  M['L3-LC-001'] = {
    title: 'Campaign Builder', ask: 'Why is storytelling an effective technique in print advertisements?', act: 'Load the film reel with the best reason into the projector.',
    mount: function (root, api) {
      scene(root, 'bg_newsroom', 't1');
      var screen = h('div.screen', {}, img('Pictures/ad_story') + '<h3>Every big race starts with one small step.</h3><p class="screen__cap">The story works because…</p>');
      var proj = h('div.projector', { 'data-drop': 'slot' }, '<b class="projector__lens"></b><span class="projector__reel projector__reel--back">' + REEL + '</span><span class="projector__reel projector__bay"><i>Reel</i></span><span class="projector__body"></span>');
      var tray = h('div.reels'), list = options(api, 'reel', function (o) { return REEL + '<span>' + api.text[o] + '</span>'; });
      list.forEach(function (n) { tray.appendChild(n); });
      add(root, screen, proj, tray);
      return oneSlot(api, list, function (o) {
        proj.querySelector('.projector__bay').innerHTML = REEL; proj.classList.add('is-full'); root.classList.add('is-on');
        var c = screen.querySelector('.screen__cap'); c.textContent = api.text[o]; c.classList.add('is-full'); again(screen, 'flicker'); App.sound('place');
      });
    }
  };

  /* 2 - hang a plank on the billboard */
  M['L3-LC-002'] = {
    title: 'Complete the Billboard', ask: 'Which option best completes this ad with aspirational language?', act: 'Lift one plank from the crane into the gap on the billboard.',
    mount: function (root, api) {
      scene(root, 'bg_street', 't2');
      var gap = h('div.gap', { 'data-drop': 'slot' }, '<i>Plank goes here</i>');
      var board = h('div.billboard', {}, img('Objects/shoe', 'billboard__shoe') + '<div class="billboard__text"><p>Our shoes are built for those who</p></div>');
      board.querySelector('.billboard__text').appendChild(gap);
      var crane = h('div.crane', {}, '<svg viewBox="0 0 420 498" aria-hidden="true"><path d="M0 24h420M0 52h420M14 24l28 28 28-28 28 28 28-28 28 28 28-28 28 28 28-28 28 28 28-28 28 28 28-28 28 28 28-28" fill="none" stroke="#e08a00" stroke-width="6"/><path d="M210 52v410" stroke="#4a4550" stroke-width="5"/><rect x="186" y="44" width="48" height="26" rx="6" fill="#4a4550"/></svg>');
      var list = options(api, 'plank', function (o) { return '<span>' + api.text[o] + '</span>'; });
      list.forEach(function (n) { crane.appendChild(n); });
      add(root, h('div.posts'), board, crane);
      return oneSlot(api, list, function (o) { fill(gap, '<b>' + api.text[o] + '</b>'); again(board, 'jolt'); App.sound('stamp'); });
    }
  };

  /* 3 - add a picture to the ad */
  M['L3-LC-003'] = {
    title: 'Upgrade the Campaign', ask: 'A shoe ad pairs an athlete with “Push Your Limits. Run Beyond”. What can be added to make it more persuasive?', act: 'Place one picture in the empty space on the ad.',
    mount: function (root, api) {
      scene(root, 'bg_newsroom', 't3');
      var pic = ['asset_close', 'asset_stat', 'asset_athlete'];
      var gap = h('div.adgap', { 'data-drop': 'slot' }, '<i>Empty space</i>');
      var ad = h('div.ad', {}, img('Pictures/ad_athlete', 'ad__pic') + '<h3>Push Your Limits. Run Beyond.</h3>'); ad.appendChild(gap);
      var tray = h('div.assets'), list = options(api, 'asset', function (o) { return img('Pictures/' + pic[o]) + '<span>' + api.text[o] + '</span>'; });
      list.forEach(function (n) { tray.appendChild(n); });
      add(root, ad, tray);
      return oneSlot(api, list, function (o) { fill(gap, img('Pictures/' + pic[o])); App.sound('place'); });
    }
  };

  /* 4 - sort three details; the place of the least important one is the scored true / false answer */
  M['L3-LC-004'] = {
    title: 'Newsroom Fact Sorter', reviewAsk: 'In news writing, where does the least important detail go?', review: ['At the beginning of the article', 'At the end of the article'], ask: 'In news writing, where should each detail go?', act: 'Sort all three details into the beginning or the end of the article. Drag them, or tap a detail and then a place.',
    mount: function (root, api) {
      scene(root, 'bg_newsroom', 't4');
      var facts = [['key', 'Key fact', 'The festival opens on Saturday at City Park.'], ['mid', 'Supporting detail', 'More than 40 young artists will perform.'], ['least', 'Least important detail', 'The stage curtains are purple.']];
      if (api.order.length && api.seed % 2) facts.reverse();
      function zone(key, name) {
        return h('div.zone', { 'data-drop': key, role: 'button', tabindex: '0', 'aria-label': name }, '<b>' + name + '</b>');
      }
      var zones = [zone('0', 'Beginning of the article'), zone('1', 'End of the article')];
      var page = h('div.page', {}, '<small>The Festival Times</small><h3>Creative Voices Festival Comes to Town</h3>');
      add(page, zones[0], h('div.page__mid', { 'aria-hidden': 'true' }, img('Pictures/news_stage') + '<span><i></i><i></i><i></i></span>'), zones[1]);
      var tray = h('div.facts', { 'data-drop': 'tray' }), at = {}, held = null;
      var chips = facts.map(function (f) { return h('button.fact', { 'data-key': f[0], 'aria-pressed': 'false' }, '<small>' + f[1] + '</small><span>' + f[2] + '</span>'); });
      function hold(c) { held = held === c ? null : c; mark(chips, held, 'is-held'); page.classList.toggle('is-waiting', !!held); }
      function paint() {
        chips.forEach(function (c) { var z = at[c.dataset.key]; var home = z === undefined ? tray : zones[z]; if (c.parentNode !== home) home.appendChild(c); });
        var all = Object.keys(at).length === 3;
        api.log({ key: at.key, mid: at.mid, least: at.least }); api.set(all ? at.least : null);
      }
      function put(c, z) { if (z === undefined) delete at[c.dataset.key]; else at[c.dataset.key] = z; if (held) hold(held); App.sound('place'); paint(); }
      chips.forEach(function (c) {
        App.drag(c, {
          onDrop: function (t) { if (t.dataset.drop === 'tray') put(c); else if (zones.indexOf(t) >= 0) put(c, zones.indexOf(t)); },
          onTap: function () { App.sound('tap'); hold(c); }
        });
      });
      zones.forEach(function (z, i) {
        z.addEventListener('click', function (e) { if (held && !e.target.closest('.fact')) put(held, i); });
        z.addEventListener('keydown', function (e) { if (e.target === z && held && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); put(held, i); } });
      });
      add(root, person('alex', 'p-alex'), page, tray); chips.forEach(function (c) { tray.appendChild(c); });
      return function (o, log) { at = { key: log ? log.key : 0, mid: log ? log.mid : 0, least: o }; paint(); };
    }
  };

  /* 5 - run the printing press */
  M['L3-LC-005'] = {
    title: 'Breaking News Editor', ask: 'A student is writing a news article about a school fire. Which opening sentence best follows news writing conventions?', act: 'Slide one plate into the printing press to print it as the opening line.',
    mount: function (root, api) {
      scene(root, 'bg_newsroom', 't5');
      var tray = h('div.plates'), list = options(api, 'plate', function (o) { return '<span>' + api.text[o] + '</span>'; });
      list.forEach(function (n) { tray.appendChild(n); });
      var press = h('div.press', { 'data-drop': 'slot' }, '<div class="press__top"><i>Plate goes in here</i></div><div class="press__rolls"><b></b><b></b></div><div class="press__out"></div>');
      var paper = h('div.paper', {}, '<small>Hillside School News</small><h3>Fire at Hillside School</h3><p class="paper__lead">The opening line prints here.</p>' + img('Pictures/news_fire') + '<div class="paper__lines"><i></i><i></i></div>');
      add(root, tray, press, paper);
      return oneSlot(api, list, function (o) {
        var p = paper.querySelector('.paper__lead'); p.textContent = api.text[o]; p.classList.add('is-full');
        press.classList.add('is-full'); again(press, 'is-running'); again(paper, 'is-printing'); App.sound('stamp');
      });
    }
  };

  /* 6 - stretch the red string */
  M['L3-LC-006'] = {
    title: 'Fix the News Report', ask: 'Your friend’s news article opens with a quote from a bystander before stating what happened. What is the key issue?', act: 'Stretch the red string from the article to one note.',
    mount: function (root, api) {
      scene(root, 'bg_newsroom', 't6');
      var board = h('div.cork', {}, '<article class="clip"><small>Draft</small><h3>Evening at the Bridge</h3><p class="clip__q">“I have never seen anything like it!” said a man walking his dog.</p><p>He comes here every evening at about six.</p><p>Flood water has damaged the town bridge, and it is now closed.</p></article>');
      var notes = h('div.notes'), list = options(api, 'note', function (o) { return '<i></i><span>' + api.text[o] + '</span>'; });
      list.forEach(function (n) { notes.appendChild(n); n.addEventListener('click', function () { join(n); }); });
      var wire = h('div.string', { 'aria-hidden': 'true' }, '<svg viewBox="0 0 1248 498"><path class="string__s"/><path/></svg>');
      var pin = h('button.pin', { 'aria-label': 'End of the red string. Choose a note to pin it to.' }), tied = null, A = [548, 110];
      add(root, board, notes, wire, pin);
      function draw(x, y) {
        var sag = 46, d = 'M' + A[0] + ' ' + A[1] + ' Q' + (A[0] + x) / 2 + ' ' + ((A[1] + y) / 2 + sag) + ' ' + x + ' ' + y;
        wire.querySelectorAll('path').forEach(function (p) { p.setAttribute('d', d); });
        pin.style.left = x + 'px'; pin.style.top = y + 'px';
      }
      function home() { if (tied) draw(notes.offsetLeft + tied.offsetLeft + 30, notes.offsetTop + tied.offsetTop + tied.offsetHeight / 2); else draw(636, 250); }
      function join(n) { tied = n; mark(list, n, 'is-tied'); home(); App.sound('place'); api.set(+n.dataset.o); }
      function under(ev) { pin.style.visibility = 'hidden'; var t = document.elementFromPoint(ev.clientX, ev.clientY); pin.style.visibility = ''; return t && t.closest('.note'); }
      track(pin, function (ev) { var p = local(root, ev), t = under(ev); draw(p[0], p[1]); list.forEach(function (x) { x.classList.toggle('is-over', x === t); }); },
        function (ev, moved) { list.forEach(function (x) { x.classList.remove('is-over'); }); var t = moved && ev.type === 'pointerup' && under(ev); if (t) join(t); else { home(); if (!moved) again(notes, 'is-hinting'); } });
      home();
      return function (o) { join(byOpt(list, o)); };
    }
  };

  /* ================= Milestone 2: The Sound and Pitch Studio ================= */

  /* 7 - put a record on the turntable */
  M['L3-LC-007'] = {
    title: 'Music Review Lab', ask: 'What is the primary purpose of using industry terminology in a music review?', act: 'Place one record on the turntable.',
    mount: function (root, api) {
      scene(root, 'bg_sound', 't7');
      var deck = h('div.deck', { 'data-drop': 'slot' }, img('Objects/record') + '<div class="deck__disc"></div><p class="deck__now">Now playing: nothing yet</p>');
      var tray = h('div.discs'), list = options(api, 'disc', function (o) { return '<b class="vinyl"></b><span>' + api.text[o] + '</span>'; });
      list.forEach(function (n) { tray.appendChild(n); });
      add(root, person('ryan', 'p-ryan'), h('div.sheet', {}, '<small>Music review</small><p>Her <b>falsetto</b> floats over a <b>syncopated</b> bassline, until a sudden <b>crescendo</b> fills the room.</p>'), deck, tray);
      return oneSlot(api, list, function (o, p, i) {
        deck.querySelector('.deck__disc').innerHTML = '<b class="vinyl vinyl--' + i + '"></b>'; deck.querySelector('.deck__now').textContent = api.text[o]; deck.classList.add('is-full'); again(deck, 'pop'); App.sound('place');
      });
    }
  };

  /* 8 - stomp on an effects pedal */
  M['L3-LC-008'] = {
    title: 'Review Enhancement Tool', ask: 'A reviewer describes a song as “emotional and powerful”. Which revision best demonstrates performance analysis?', act: 'Stomp on a pedal to rewrite the review.',
    mount: function (root, api) {
      scene(root, 'bg_sound', 't8');
      var amp = h('div.amp', {}, '<div class="amp__screen"><small>Song review</small><p class="amp__old">The song is emotional and powerful.</p><p class="amp__new" aria-live="polite">Your rewrite shows here.</p></div><div class="amp__eq" aria-hidden="true">' + new Array(15).join('<i></i>') + '</div>');
      var row = h('div.pedals'), list = options(api, 'pedal', function (o) { return '<em></em><span>' + api.text[o] + '</span><i></i>'; });
      list.forEach(function (n) { row.appendChild(n); n.addEventListener('click', function () { stomp(n); }); });
      add(root, amp, row);
      function stomp(n) {
        mark(list, n, 'is-on'); var p = amp.querySelector('.amp__new'); p.textContent = api.text[+n.dataset.o]; p.classList.add('is-full');
        amp.classList.add('is-on'); again(p, 'wipe'); again(n, 'is-hit'); App.sound('stamp'); api.set(+n.dataset.o);
      }
      return function (o) { stomp(byOpt(list, o)); };
    }
  };

  /* 9 - tune the radio */
  M['L3-LC-009'] = {
    title: 'Missing Review Component', ask: 'A music review praises a song’s lyrics but overlooks its production. What is the key limitation for a reader?', act: 'Slide the radio tuner to one station.',
    mount: function (root, api) {
      scene(root, 'bg_sound', 't9');
      var radio = h('div.radio', {}, '<div class="radio__grille" aria-hidden="true"></div>'), band = h('div.band-scale', {}, '<div class="band-scale__ticks" aria-hidden="true"></div>');
      var list = options(api, 'station', function (o) { return '<span>' + api.text[o] + '</span>'; });
      var needle = h('button.needle', { 'aria-label': 'Radio tuner. Use the arrow keys to move it.' }), knob = h('div.knob', { 'aria-hidden': 'true' }), W = 340, now = -1;
      list.forEach(function (n, i) { band.appendChild(n); n.addEventListener('click', function () { tune(i); }); });
      band.appendChild(needle); add(radio, band, knob);
      add(root, h('div.review', {}, '<small>Reader’s copy</small><h3>Review: “River Lights”</h3><p><b>Lyrics</b>The words are beautiful. Every verse paints a picture.</p><p><b>Production</b><u>Nothing written</u></p>'), radio);
      function at(x) { needle.style.left = x + 'px'; knob.style.transform = 'rotate(' + (x - W * 1.5) / 3.2 + 'deg)'; }
      function tune(i) {
        at(W * i + W / 2); mark(list, list[i], 'is-on'); radio.classList.add('is-on');
        if (now !== i) App.sound('place'); now = i; api.set(+list[i].dataset.o);
      }
      function x(ev) { return clamp(local(band, ev)[0], 20, W * 3 - 20); }
      track(needle, function (ev) { at(x(ev)); var k = clamp(Math.floor(x(ev) / W), 0, 2); list.forEach(function (n, i) { n.classList.toggle('is-over', i === k); }); },
        function (ev, moved) { list.forEach(function (n) { n.classList.remove('is-over'); }); if (moved) tune(clamp(Math.floor(x(ev) / W), 0, 2)); else again(list[Math.max(0, now)], 'is-hinted'); });
      arrows(needle, function (d) { tune(now < 0 ? (d > 0 ? 0 : 2) : clamp(now + d, 0, 2)); });
      at(W);
      return function (o) { tune(list.indexOf(byOpt(list, o))); };
    }
  };

  /* 10 - ride the lift */
  M['L3-LC-010'] = {
    title: 'Build a Pitch Profile', ask: 'What is the primary purpose of a value proposition in an elevator pitch?', act: 'Press a button to ride the lift to that floor.',
    mount: function (root, api) {
      scene(root, 'bg_lobby', 't10');
      add(root, h('div.plan', {}, '<small>Sam’s pitch profile</small><ol><li>Greeting</li><li class="is-key">Value proposition</li><li>Closing</li></ol>'));
      var tower = h('div.tower'), car = h('div.lift', { 'aria-hidden': 'true' }, img('Characters/sam') + '<b></b><b></b>');
      var list = options(api, 'floor', function (o, i) { return '<em>' + (3 - i) + '</em><span>' + api.text[o] + '</span><i></i>'; }), timer;
      list.forEach(function (n, i) { tower.appendChild(n); n.addEventListener('click', function () { ride(i); }); });
      tower.appendChild(h('div.ground', {}, '<span>Ground floor</span>')); tower.appendChild(car); root.appendChild(tower);
      function ride(i) {
        mark(list, list[i], 'is-on'); car.classList.remove('is-open'); car.style.top = 18 + i * 128 + 'px';
        clearTimeout(timer); timer = setTimeout(function () { car.classList.add('is-open'); }, 750);
        App.sound('place'); api.set(+list[i].dataset.o);
      }
      return function (o) { ride(list.indexOf(byOpt(list, o))); };
    }
  };

  /* 11 - pull down a fault switch */
  M['L3-LC-011'] = {
    title: 'Pitch Repair Workshop', ask: 'A person ends their elevator pitch with “I hope you’ll consider working with me”. What is the key weakness?', act: 'Pull down the switch for the fault you find.',
    mount: function (root, api) {
      scene(root, 'bg_lobby', 't11');
      add(root, h('div.script', {}, '<small>Pitch recording</small><p>“Hello! I design short animations that make science easy to understand.</p><p>Last year, three schools used my videos in class.</p><p class="is-key">I hope you’ll consider working with me.”</p>'));
      var box = h('div.fusebox', {}, '<h3>Pitch fault finder</h3>'), row = h('div.fuses');
      var list = options(api, 'fuse', function (o) { return '<em></em><span>' + api.text[o] + '</span><i><b></b></i>'; });
      list.forEach(function (n) {
        row.appendChild(n);
        track(n, function (ev, sx, sy) { if (ev.clientY - sy > 18 * App.scale) flip(n); }, function () {});
        n.addEventListener('click', function () { if (!n._dragged) flip(n); });
      });
      box.appendChild(row); root.appendChild(box);
      function flip(n) { if (n.classList.contains('is-on')) return; mark(list, n, 'is-on'); App.sound('stamp'); api.set(+n.dataset.o); }
      return function (o) { flip(byOpt(list, o)); };
    }
  };

  /* 12 - fire confetti at a banner */
  M['L3-LC-012'] = {
    title: 'Audience Simulator', ask: 'A student delivers an elevator pitch confidently but uses the same version for a teacher and an investor. What is the likely impact?', act: 'Aim the launcher and fire confetti at one banner. You can also tap a banner.',
    mount: function (root, api) {
      scene(root, 'bg_theatre', 't12');
      var same = '“Hello! My app helps people learn. It is fast, fun and simple.”';
      add(root, person('teacher', 'p-teacher'), person('investor', 'p-investor'), h('div.heard.heard--l', {}, '<small>To the teacher</small>' + same), h('div.heard.heard--r', {}, '<small>To the investor</small>' + same));
      var row = h('div.banners'), list = options(api, 'banner', function (o) { return '<span>' + api.text[o] + '</span>'; });
      list.forEach(function (n, i) { row.appendChild(n); n.addEventListener('click', function () { fire(i); }); });
      var gun = h('button.launcher', { 'aria-label': 'Confetti launcher. Use the arrow keys to aim and Enter to fire.' }, img('Objects/launcher')), P = [624, 470], aim = 1;
      add(root, row, gun);
      function angle(i) { return Math.atan2(210 + i * 414 - P[0], P[1] - 90) * 57.3; }
      function point(a) { gun.style.transform = 'rotate(' + a + 'deg)'; }
      function near(ev) { var p = local(root, ev), a = clamp(Math.atan2(p[0] - P[0], P[1] - p[1]) * 57.3, -55, 55); point(a); aim = a < -24 ? 0 : a > 24 ? 2 : 1; list.forEach(function (n, i) { n.classList.toggle('is-over', i === aim); }); }
      function fire(i) {
        aim = i; point(angle(i)); list.forEach(function (n) { n.classList.remove('is-over'); });
        mark(list, list[i], 'is-hit'); again(gun.firstChild, 'kick'); App.sound('stamp');
        if (!App.quiet && !App.reduced()) {
          var tx = 210 + i * 414, c = ['#f6a800', '#e5484d', '#2fa7a0', '#7b4fd0', '#fff'];
          for (var k = 0; k < 34; k++) {
            var s = h('i.conf', { style: 'background:' + c[k % 5] + ';left:' + P[0] + 'px;top:' + (P[1] - 130) + 'px;--x:' + (tx - P[0] + (k * 47 % 300) - 150) + 'px;--y:' + (-(P[1] - 210) + (k * 31 % 110)) + 'px;--r:' + (k * 83 % 720) + 'deg;animation-delay:' + k * 6 + 'ms' });
            s.addEventListener('animationend', function () { this.remove(); }); root.appendChild(s);
          }
        }
        api.set(+list[i].dataset.o);
      }
      track(gun, near, function (ev, moved) { if (moved && ev.type === 'pointerup') fire(aim); });
      gun.addEventListener('click', function () { if (!gun._dragged) fire(aim); });
      arrows(gun, function (d) { aim = clamp(aim + d, 0, 2); point(angle(aim)); list.forEach(function (n, i) { n.classList.toggle('is-over', i === aim); }); });
      return function (o) { fire(list.indexOf(byOpt(list, o))); };
    }
  };

  /* ================= Milestone 3: The Final Broadcast ================= */

  /* 13 - roll the drum, then record */
  M['L3-LC-013'] = {
    title: 'Podcast Preparation Desk', ask: 'What is the primary purpose of preparing follow-up questions before a podcast interview?', act: 'Roll the drum until your answer is in the yellow frame. Then press Record.',
    mount: function (root, api) {
      scene(root, 'bg_broadcast', 't13');
      var now = 1, saved = -1, R = 104, drum = h('div.drum', { tabindex: '0', role: 'group', 'aria-label': 'Answer drum. Use the up and down arrow keys.' });
      var list = options(api, 'roll', function (o) { return '<span>' + api.text[o] + '</span>'; });
      list.forEach(function (n, i) { drum.appendChild(n); n.tabIndex = -1; n.addEventListener('click', function () { if (!drum._dragged) turn(i); }); });
      drum.appendChild(h('div.drum__frame', { 'aria-hidden': 'true' }));
      var up = h('button.drum__btn', { 'aria-label': 'Roll up' }, '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15l7-7 7 7"/></svg>'), dn = h('button.drum__btn', { 'aria-label': 'Roll down' }, '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>');
      var rec = h('button.rec', {}, '<i></i><span>Record</span>'), live = h('p.sr-only', { 'aria-live': 'polite' });
      up.onclick = function () { turn((now + 2) % 3); }; dn.onclick = function () { turn((now + 1) % 3); };
      add(root, person('tara', 'p-tara'), h('div.console', {}, [h('h3', {}, 'We prepare follow-up questions…'), drum, h('div.drum__btns', {}, [up, dn]), rec, live]));
      function paint() {
        list.forEach(function (n, i) { var k = (i - now + 4) % 3 - 1; n.style.transform = 'translateY(' + (k * R) + 'px) scale(' + (k ? .92 : 1) + ')'; n.classList.toggle('is-mid', !k); n.classList.toggle('is-rec', i === saved); n.setAttribute('aria-pressed', i === saved); });
        rec.classList.toggle('is-on', saved === now); rec.querySelector('span').textContent = saved === now ? 'Recorded' : 'Record';
      }
      function turn(i) { if (i === now) return; now = i; App.sound('tap'); live.textContent = list[i].textContent; paint(); }
      arrows(drum, function (d) { turn((now + d + 3) % 3); });
      var y0 = 0; drum.addEventListener('pointerdown', function (e) { y0 = e.clientY; });
      drum.addEventListener('pointerup', function (e) { var d = e.clientY - y0; if (Math.abs(d) > 24 * App.scale) { drum._dragged = true; setTimeout(function () { drum._dragged = false; }, 0); turn((now + (d < 0 ? 1 : 2)) % 3); } });
      rec.onclick = function () { saved = now; paint(); App.sound('stamp'); api.set(+list[now].dataset.o); };
      paint();
      return function (o) { now = saved = list.indexOf(byOpt(list, o)); paint(); };
    }
  };

  /* 14 - choose the next shot */
  M['L3-LC-014'] = {
    title: 'Conversation Rescue', ask: 'An interviewer notices their guest is giving brief, closed answers. What should they do?', act: 'Put one picture on the studio monitor to show the next shot.',
    mount: function (root, api) {
      scene(root, 'bg_broadcast', 't14');
      var pic = ['cue_open', 'cue_next', 'cue_direct'];
      var next = h('div.monitor__in', { 'data-drop': 'slot' }, '<i>Next shot goes here</i>');
      var b = h('div.monitor.monitor--b', {}, '<b>Next shot</b>'); b.appendChild(next);
      add(root, h('div.monitor.monitor--a', {}, '<b>Live now</b><div class="monitor__in">' + img('Characters/guest') + '<p>“Yes.”</p><p>“No, not really.”</p><p>“It was fine.”</p></div>'), h('div.cutto', { 'aria-hidden': 'true' }, '<svg viewBox="0 0 60 40"><path d="M4 20h44M34 6l16 14-16 14"/></svg>'), b);
      var tray = h('div.shots'), list = options(api, 'shot', function (o) { return img('Pictures/' + pic[o]) + '<span>' + api.text[o] + '</span>'; });
      list.forEach(function (n) { tray.appendChild(n); }); root.appendChild(tray);
      return oneSlot(api, list, function (o) { fill(next, img('Pictures/' + pic[o])); App.sound('place'); });
    }
  };

  /* 15 - move the magnifier */
  M['L3-LC-015'] = {
    title: 'Interview Troubleshooter', ask: 'A guest hesitates to share deeper insights during a podcast. What should the interviewer evaluate first?', act: 'Move the magnifier over the thing you would check first.',
    mount: function (root, api) {
      scene(root, 'bg_broadcast', 't15');
      var pic = ['prop_brief', 'prop_chair', 'prop_cards'], row = h('div.props');
      var list = options(api, 'prop', function (o) { return '<b>' + img('Objects/' + pic[o]) + '</b><span>' + api.text[o] + '</span>'; });
      list.forEach(function (n) { row.appendChild(n); n.addEventListener('click', function () { look(n); }); });
      var lens = h('button.lens', { 'aria-label': 'Magnifier. Choose something to check.' }, '<i></i>'), on = null;
      add(root, person('guest', 'p-guest'), h('div.bubble.b-guest', {}, '<p>Um… I would rather not say.</p>'), row, lens);
      function at(x, y) { lens.style.left = x + 'px'; lens.style.top = y + 'px'; }
      function home() { if (on) at(row.offsetLeft + on.offsetLeft + on.offsetWidth / 2, row.offsetTop + 148); else at(330, 420); }
      function look(n) { on = n; mark(list, n, 'is-on'); lens.classList.add('is-set'); home(); App.sound('place'); api.set(+n.dataset.o); }
      function under(ev) { lens.style.visibility = 'hidden'; var t = document.elementFromPoint(ev.clientX, ev.clientY); lens.style.visibility = ''; return t && t.closest('.prop'); }
      track(lens, function (ev) { var p = local(root, ev), t = under(ev); lens.classList.add('is-moving'); at(p[0], p[1]); list.forEach(function (x) { x.classList.toggle('is-over', x === t); }); },
        function (ev, moved) { lens.classList.remove('is-moving'); list.forEach(function (x) { x.classList.remove('is-over'); }); var t = moved && ev.type === 'pointerup' && under(ev); if (t) look(t); else { home(); if (!moved) again(row, 'is-hinting'); } });
      home();
      return function (o) { look(byOpt(list, o)); };
    }
  };

  /* 16 - raise a curtain */
  M['L3-LC-016'] = {
    title: 'Script Editor', ask: 'What is a primary function of dialogue in a narrative text?', act: 'Raise one curtain to show your answer. Pull it up, or tap it.',
    mount: function (root, api) {
      scene(root, 'bg_set', 't16');
      var pic = ['cur_think', 'cur_setting', 'cur_narrator'], row = h('div.stages');
      var list = options(api, 'stagelet', function (o) { return '<b>' + img('Pictures/' + pic[o]) + '<i></i></b><span>' + api.text[o] + '</span>'; });
      list.forEach(function (n) {
        row.appendChild(n);
        track(n, function (ev, sx, sy) { if (sy - ev.clientY > 24 * App.scale) raise(n); }, function () {});
        n.addEventListener('click', function () { if (!n._dragged) raise(n); });
      });
      root.appendChild(row);
      function raise(n) { if (n.classList.contains('is-up')) return; mark(list, n, 'is-up'); App.sound('place'); api.set(+n.dataset.o); }
      return function (o) { raise(byOpt(list, o)); };
    }
  };

  /* 17 - cut a take into the film */
  M['L3-LC-017'] = {
    title: 'Direct the Scene', ask: 'Which sentence best demonstrates the “show, don’t tell” technique for nervousness?', act: 'Drop one take into the gap in the film.',
    mount: function (root, api) {
      scene(root, 'bg_set', 't17');
      var pic = ['aria_walk', 'aria_hands', 'aria_wings'];
      var gap = h('div.frame.frame--gap', { 'data-drop': 'slot' }, '<i>Missing take</i>');
      var film = h('div.film', {}, [h('div.frame', {}, img('Pictures/aria_door') + '<p>Aria waited outside the stage door.</p>'), gap, h('div.frame', {}, img('Pictures/aria_crowd') + '<p>The whole theatre went quiet.</p>')]);
      var tray = h('div.takes'), list = options(api, 'take', function (o, i) { return '<em>Take ' + (i + 1) + '</em>' + img('Pictures/' + pic[o]) + '<span>' + api.text[o] + '</span>'; });
      list.forEach(function (n) { tray.appendChild(n); });
      add(root, film, tray);
      return oneSlot(api, list, function (o) { fill(gap, img('Pictures/' + pic[o]) + '<p>' + api.text[o] + '</p>'); App.sound('place'); });
    }
  };

  /* 18 - record a line for the mystery scene */
  M['L3-LC-018'] = {
    title: 'Mystery Film Director', ask: 'A writer wants to build tension in a mystery. Which dialogue best achieves this?', act: 'Press a red button to record that line into the scene.',
    mount: function (root, api) {
      scene(root, 'bg_set', 't18');
      var view = h('div.night', {}, '<div class="night__bg" style="background-image:url(Assets/Images/Backgrounds/bg_mystery.webp)"></div>' + img('Characters/duo', 'night__duo') + '<p class="night__say">The next line goes here…</p><b class="night__rec">Scene 7</b>');
      var tray = h('div.lines'), timer = null;
      var list = options(api, 'line', function (o) { return '<i>' + MIC + '</i><span>' + api.text[o] + '</span><u></u>'; });
      list.forEach(function (n) { tray.appendChild(n); n.addEventListener('click', function () { record(n); }); });
      add(root, view, tray);
      function show(n) {
        list.forEach(function (x) { x.classList.remove('is-live'); }); mark(list, n, 'is-done'); view.classList.remove('is-live');
        var s = view.querySelector('.night__say'); s.textContent = api.text[+n.dataset.o]; s.classList.add('is-full'); again(s, 'pop'); App.sound('place'); api.set(+n.dataset.o);
      }
      function record(n) {
        clearTimeout(timer); list.forEach(function (x) { x.classList.toggle('is-live', x === n); }); view.classList.add('is-live'); App.sound('tap');
        timer = setTimeout(function () { if (n.isConnected) show(n); }, App.reduced() ? 200 : 1100);
      }
      return function (o) { show(byOpt(list, o)); };
    }
  };
})();
