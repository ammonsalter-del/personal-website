// ============================================================
// THE BOT DETECTIVE: CONTRIBUTIONS SHIM, FOR BOTH CASES
//
// Keeps the game of players who chose "Contribute my game", in the
// game's Supabase tables, anonymously.
//
// Made on the model of The Slingshot's Trajectory shim:
//   - loaded AFTER the game, with its own <script> tag, on the page
//     of Case 1 and on the page of Case 2;
//   - no change to the game: it only reads the game's state (S and
//     DATA) and the player's choice, never changes them;
//   - if this file is removed, or Supabase is down or refuses a
//     record, the game plays exactly the same and the player sees
//     nothing;
//   - to remove: delete this file and its <script> tag.
//
// What it sends, and only if the player chose "Contribute my game":
//   Case 1, once a game, when the tenth word list is stamped:
//     which ten lists were shown and the HUMAN or BOT stamp on each.
//   Case 2, once a game, when the fifth case is stamped:
//     the player's idea (problem and solution), the five case
//     numbers, the novelty and feasibility score given to each, and
//     the HUMAN or BOT stamp on each. Nothing when the sample idea
//     is used (it is someone else's).
//   Case 2, once more in the same game, when the panel's casebook
//     entry is accepted: the seven judges' marks on the player's idea.
// The database counts how many stamps were right. Nothing else is
// sent: no names, no cookies. The shim stores nothing in the browser.
// ============================================================

(function () {
  'use strict';

  // ==================== CONFIG ====================
  // Paste the project's address and its public (anon) key here, from
  // Supabase: Project Settings, API. Until both are filled in, the
  // shim sends nothing.
  var SUPABASE_URL = 'https://jmtzeijwjbpellxybhdv.supabase.co';       // e.g. https://abcdefghijklmnop.supabase.co
  var SUPABASE_ANON_KEY = 'sb_publishable_Wk-bzbKKWNCMx6Y9AC-BNQ_0R3WVB06';     // the anon (public) key, never the service_role key

  var CHOICE_KEY = 'botdetective-contribute-v1';     // where the game keeps the player's choice: 'yes' or 'no'
  var CASES = 5, LISTS = 10;
  var MAX_PROBLEM = 2000;   // the same caps as the table's checks
  var MAX_SOLUTION = 3000;

  var configured = /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(SUPABASE_URL) &&
    SUPABASE_ANON_KEY.length > 20 && SUPABASE_ANON_KEY.indexOf('PASTE') !== 0;

  // What has been sent in this game. The game makes new arrays for
  // every game, so a replay can be sent once more. Kept in memory
  // only, never in the browser's storage.
  var sentStamps = null, sentId = null, sentPanel = null, sentAnswers = null;

  // ==================== READ THE GAME ====================
  // S and DATA are the game's own top-level constants. Read, never changed.
  function state() {
    try { return typeof S === 'undefined' ? null : S; } catch (e) { return null; }
  }
  function data() {
    try { return typeof DATA === 'undefined' ? null : DATA; } catch (e) { return null; }
  }
  // The player's choice, as the game keeps it. Case 2 also holds it in S.share.
  function contributes(s) {
    if (s && s.share === true) return true;
    if (s && s.share === false) return false;
    try { return window.localStorage.getItem(CHOICE_KEY) === 'yes'; } catch (e) { return false; }
  }

  var squash = function (t) { return String(t == null ? '' : t).replace(/\s+/g, ' ').trim(); };
  function isScore(v) { return v === 1 || v === 2 || v === 3 || v === 4 || v === 5; }
  function newId() {
    try { if (window.crypto && typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID(); } catch (e) {}
    try {                                              // the same kind of random number, made by hand
      var b = window.crypto.getRandomValues(new Uint8Array(16)), h = '';
      b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
      for (var i = 0; i < 16; i++) h += (b[i] < 16 ? '0' : '') + b[i].toString(16);
      return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
    } catch (e) {}
    return null;
  }

  // ==================== CASE 2: THE IDEA, SCORES AND STAMPS ====================
  function case2Record(s, d) {
    if (!contributes(s)) return null;                  // "Keep for myself", or no choice
    if (s.usedSample) return null;                     // the sample idea: someone else's
    var problem = String(s.idea && s.idea.problem || '').trim();
    var solution = String(s.idea && s.idea.solution || '').trim();
    if (!problem || !solution) return null;
    if (d.sample && squash(problem) === squash(d.sample.problem) && squash(solution) === squash(d.sample.solution)) return null;
    if (problem.length > MAX_PROBLEM || solution.length > MAX_SOLUTION) return null;
    var cases = d.cases || [];
    if (cases.length !== CASES || !s.stamps || s.stamps.length !== CASES || !s.marks || s.marks.length !== CASES) return null;
    var rec = { idea_problem: problem, idea_solution: solution, case_ids: [], novelty: [], feasibility: [], stamps: [] };
    for (var k = 0; k < CASES; k++) {
      var id = cases[k] && cases[k].id, m = s.marks[k] || {}, st = s.stamps[k];
      if (!(id > 0) || Math.floor(id) !== id || !isScore(m.novelty) || !isScore(m.feasibility)) return null;
      if (st !== 'human' && st !== 'bot') return null;
      rec.case_ids.push(id);
      rec.novelty.push(m.novelty);
      rec.feasibility.push(m.feasibility);
      rec.stamps.push(st === 'bot' ? 'BOT' : 'HUMAN');
    }
    return rec;
  }

  // ==================== CASE 2: THE PANEL'S MARKS ====================
  function panelRecord(s) {
    var p = s.panel;
    if (!sentId || !p || p.length !== 7 || s.panelForSample) return null;   // not the player's own idea's marks
    var judges = [];
    for (var k = 0; k < 7; k++) {
      var m = p[k] || {};
      if (!isScore(m.novelty) || !isScore(m.feasibility) || !isScore(m.environmental) || !isScore(m.financial) || !isScore(m.quality)) return null;
      judges.push({ name: String(m.name || '').slice(0, 40), novelty: m.novelty, feasibility: m.feasibility,
        environmental: m.environmental, financial: m.financial, quality: m.quality, reason: String(m.reason || '').slice(0, 1500) });
    }
    return { contribution_id: sentId, judges: judges };
  }

  // ==================== CASE 1: THE STAMPS ON THE TEN LISTS ====================
  function case1Record(s) {
    if (!contributes(s)) return null;
    var r = s.rounds, a = s.answers;
    if (!r || !a || r.length !== LISTS || a.length !== LISTS) return null;
    var rec = { list_kinds: [], list_idx: [], stamps: [] };
    for (var k = 0; k < LISTS; k++) {
      var rd = r[k] || {};
      if ((rd.kind !== 'human' && rd.kind !== 'bot') || !(rd.idx >= 0) || Math.floor(rd.idx) !== rd.idx) return null;
      if (a[k] !== 'human' && a[k] !== 'bot') return null;
      rec.list_kinds.push(rd.kind);
      rec.list_idx.push(rd.idx);
      rec.stamps.push(a[k] === 'bot' ? 'BOT' : 'HUMAN');
    }
    return rec;
  }

  // ==================== SEND ====================
  function send(table, rec) {
    try {
      if (typeof fetch !== 'function') return;
      var headers = { 'apikey': SUPABASE_ANON_KEY, 'Content-Type': 'application/json', 'Prefer': 'return=minimal' };
      // A legacy anon key (a long token starting eyJ) also goes as the
      // bearer; the newer publishable key (sb_publishable_...) does not.
      if (SUPABASE_ANON_KEY.indexOf('eyJ') === 0) headers.Authorization = 'Bearer ' + SUPABASE_ANON_KEY;
      fetch(SUPABASE_URL.replace(/\/$/, '') + '/rest/v1/' + table, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(rec),
        credentials: 'omit',
        cache: 'no-store',
        referrerPolicy: 'no-referrer'
      }).then(function () {}, function () {});       // silent either way
    } catch (e) {
      // silent: the game is unaffected
    }
  }

  // ==================== WATCH THE GAME ====================
  // The game's own handlers run first (on the buttons themselves);
  // this listener on the document runs after them, when the stamp or
  // the panel's marks are already in S.
  function onClick(e) {
    try {
      var t = e.target;
      if (!configured || !t || !t.closest) return;
      var s = state();
      if (!s) return;
      if (t.closest('.vbtn')) {
        onStamp(s);
      } else if (t.closest('#toReport')) {             // Case 2: the casebook entry was pasted back
        if (!s.panel || sentPanel === s.panel || s.stamps !== sentStamps) return;
        var rp = panelRecord(s);
        if (rp) { sentPanel = s.panel; send('panel_marks', rp); }
      }
    } catch (err) {
      // silent: the game is unaffected
    }
  }

  // A stamp has been recorded. Case 2 records its stamp only once the
  // writer has come back from the database, and then says so with the
  // event below; Case 1 records it at the click.
  function onStamp(s) {
    try {
      if (!configured) return;
      s = s || state();
      if (!s) return;
      {
        var d = data();
        if (s.rounds && s.answers) {                   // Case 1
          if (s.answers.length !== LISTS || sentAnswers === s.answers) return;
          sentAnswers = s.answers;                     // one record a game, whatever happens next
          var r1 = case1Record(s);
          if (r1) send('case1_stamps', r1);
        } else if (d && s.stamps) {                    // Case 2
          if (s.stamps.length !== CASES || sentStamps === s.stamps) return;
          sentStamps = s.stamps; sentId = null; sentPanel = null;
          var r2 = case2Record(s, d), id = r2 && newId();
          if (r2 && id) { r2.id = id; sentId = id; send('contributions', r2); }
        }
      }
    } catch (err) {
      // silent: the game is unaffected
    }
  }

  try {
    document.addEventListener('click', onClick, false);
    document.addEventListener('botdetective:stamped', function () { onStamp(); }, false);
  } catch (e) {
    // silent
  }
})();
