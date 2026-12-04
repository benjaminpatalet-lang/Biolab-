/* BIOLAB — stockage local : progression + réglages.
   localStorage ; si indisponible (navigation privée…), repli en mémoire (rien ne plante). */
(function (B) {
  'use strict';
  var KEY = 'biolab.data.v2', mem = null;

  function fresh() {
    return { v: 2, viewed: {}, results: [], topics: {},
      lab: { done: {}, ops: 0, sessions: 0 },
      settings: { theme: 'auto', motion: 'auto' } };
  }
  var data = null;

  function load() {
    var raw = null;
    try { raw = window.localStorage.getItem(KEY); } catch (e) { raw = mem; }
    var d = fresh();
    if (raw) {
      try {
        var p = JSON.parse(raw);
        if (p && typeof p === 'object') {
          d.viewed = p.viewed || {}; d.results = Array.isArray(p.results) ? p.results : [];
          d.topics = p.topics || {};
          d.lab = Object.assign(d.lab, p.lab || {}); d.lab.done = d.lab.done || {};
          d.settings = Object.assign(d.settings, p.settings || {});
        }
      } catch (e) { /* données illisibles : on repart de zéro */ }
    }
    return d;
  }

  function get() { if (!data) data = load(); return data; }

  function save() {
    var s = JSON.stringify(get());
    try { window.localStorage.setItem(KEY, s); } catch (e) { mem = s; }
  }

  function markViewed(id) {
    var d = get(); var first = !d.viewed[id];
    d.viewed[id] = { ts: Date.now(), n: ((d.viewed[id] && d.viewed[id].n) || 0) + 1 };
    save(); return first;
  }

  /* result = {ts, mode, mod, label, lvl, correct, total, pct, note} ; topicRes = [{topic, ok}] */
  function addResult(result, topicRes) {
    var d = get();
    d.results.push(result);
    if (d.results.length > 200) d.results.shift();
    (topicRes || []).forEach(function (r) {
      var t = d.topics[r.topic] || (d.topics[r.topic] = { ok: 0, ko: 0, last: true });
      if (r.ok) t.ok++; else t.ko++;
      t.last = !!r.ok;
    });
    save();
  }

  /* notion maîtrisée : au moins 2 bonnes réponses, ≥ 70 % de réussite et dernière réponse juste */
  function topicState(name) {
    var t = get().topics[name]; if (!t) return 'new';
    var tot = t.ok + t.ko, pct = t.ok / tot;
    if (t.ok >= 2 && pct >= 0.7 && t.last) return 'mastered';
    if (t.ko > 0) return 'review';
    return 'new';
  }

  /* enregistre une réponse isolée (mini-question d'un cours) sur une notion */
  function recordTopic(topic, ok) {
    var d = get(), t = d.topics[topic] || (d.topics[topic] = { ok: 0, ko: 0, last: true });
    if (ok) t.ok++; else t.ko++;
    t.last = !!ok; save();
  }

  function labOp() { get().lab.ops++; save(); }
  function labSession() { get().lab.sessions++; save(); }
  function setSetting(k, v) { get().settings[k] = v; save(); }
  function reset() {
    data = fresh();
    try { window.localStorage.removeItem(KEY); } catch (e) { mem = null; }
    save();
  }

  B.store = { get: get, save: save, markViewed: markViewed, addResult: addResult, recordTopic: recordTopic, topicState: topicState,
    labOp: labOp, labSession: labSession, setSetting: setSetting, reset: reset, KEY: KEY };
})(window.BIOLAB = window.BIOLAB || {});
