// Duel Wheeled: the rules, with no page code. The projector runs these.
self.DW = (() => {
  const CATS = [
    { id: "gk", name: "General Knowledge", short: "Knowledge", color: "#0a8a45" }, { id: "sport", name: "Sports", short: "Sports", color: "#d85a00" },
    { id: "wise", name: "Wise Guys", short: "Wise Guys", color: "#14141c" }, { id: "pop", name: "Pop Culture", short: "Pop Culture", color: "#d11a78" },
    { id: "geo", name: "Geography / History", short: "Geo / History", color: "#0b78d0" }];
  const MINIS = [
    { id: "life", name: "Lifeline", how: "One hard question, and you have to play. Right wins a heart. Wrong loses one." },
    { id: "hot", name: "Hot Potato", how: "Go around the room naming answers. Stall, repeat or miss and you lose a heart." },
    { id: "ball", name: "Ballpark", how: "Everyone guesses a number. The furthest guess loses a heart. A tie for furthest is safe." },
    { id: "pic", name: "Picture This", how: "Two clocks, 45 seconds each. Name the picture to stop yours. A pass costs 3 seconds. First to zero loses a heart." },
    { id: "hit", name: "The Hit List", how: "Vote for who faces the question. Wrong, they lose a heart. Right, they take one from someone who voted for them." }];
  const HEARTS = 3, MAX = 15, DUEL_QS = 3, CLOCK = 45, PASS = 3;
  const FINAL = [10, 10, 10, 10, 10, 7]; // the Final Duel clock: 10 seconds for the first 5 questions, then 7 for the rest
  const T = { purgeQ: 10, finalBet: 15, duelQ: 10, lifeQ: 15, hot: [10, 8, 6], ball: 25, picPick: 15, hitVote: 20, hitQ: 10, hitPick: 15 };
  const clone = x => JSON.parse(JSON.stringify(x));
  const any = (a, r) => a[Math.floor(r() * a.length)];
  const shuffle = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const alive = s => s.order.filter(i => s.players[i]?.hearts > 0);
  const nm = (s, i) => s.players[i]?.name || "Someone";
  const mv = (s, m, i) => m[i] && m[i].seq === s.seq ? m[i].move : undefined;
  const go = (s, phase, dur) => { s.phase = phase; s.dur = dur || 0; s.seq++; return s; };

  const create = (host, code, now) => ({ v: 1, code, host, createdAt: now, phase: "lobby", seq: 1, dur: 0, players: {}, order: [], kicked: [], used: [], turn: "", chal: "", round: 0, g: {}, res: null });
  function add(s, id, name, char, bot) {
    if (s.players[id] || s.order.length >= MAX || s.phase !== "lobby" || (char !== "guest" && s.order.some(i => s.players[i].char === char))) return s; // one of each avatar
    s = clone(s); s.players[id] = { name, char, hearts: HEARTS, bot: !!bot }; s.order.push(id); return s;
  }
  // The Trivia Wheel: one big section per category with a mini game between each.
  // The weights are the odds in percent. Five of each, so they should add up to 100.
  const WEIGHT = { category: 14, mini: 6 };
  const weight = x => CATS.some(c => c.id === x) ? WEIGHT.category : WEIGHT.mini;
  function slices(s) {
    const two = alive(s).length < 3;
    return CATS.flatMap((c, i) => [c.id, MINIS[i].id === "hit" && two ? "ball" : MINIS[i].id]);
  }
  // Every round (one turn for each player still alive) has at least one mini game.
  // Until one has come up, the chance rises as turns run out, reaching 100% on the last turn.
  // This is the normal wheel with mini-free rounds thrown out, so every seat has the same chance.
  const isMini = x => MINIS.some(m => m.id === x);
  function miniChance(s) {
    const p = WEIGHT.mini / (WEIGHT.mini + WEIGHT.category); if (s.mini) return p;
    const left = s.order.slice(s.order.indexOf(s.turn)).filter(i => s.players[i].hearts > 0).length;
    return p / (1 - (1 - p) ** Math.max(1, left));
  }
  // The Trivia Wheel deals from two shuffled bags, one of the 5 categories and one of the 5 mini games.
  // Each category comes up once in every 5 category spins and each mini game once in every 5 mini game spins,
  // and nothing lands twice in a row. Whether a spin is a category or a mini game still follows the odds above.
  function land(s, items, r) {
    // Within the first 25 spins every category and every mini game is guaranteed: when spins run short, the missing kind is forced.
    s.spins = (s.spins || 0) + 1; s.seen = s.seen || [];
    const needM = MINIS.filter(m => !s.seen.includes(m.id) && items.includes(m.id)).length, needC = CATS.filter(c => !s.seen.includes(c.id)).length, left = 26 - s.spins;
    let want = r() < miniChance(s); if (left > 0 && needM >= left) want = true; else if (left > 0 && needC + needM >= left) want = needC === 0 ? true : needM === 0 ? false : want;
    const kind = want ? MINIS.map(m => m.id) : CATS.map(c => c.id), key = want ? "bagM" : "bagC";
    const ok = x => items.includes(x) && x !== s.last;
    let pool = (s[key] || []).filter(ok);
    if (!pool.length) { s[key] = kind.slice(); pool = s[key].filter(ok); }
    if (!pool.length) pool = [...new Set(items)].filter(x => x !== s.last);
    const id = pool[Math.floor(r() * pool.length)];
    s[key] = (s[key] || []).filter(x => x !== id); s.last = id; if (!s.seen.includes(id)) s.seen.push(id);
    const spots = items.map((y, i) => i).filter(i => items[i] === id);
    return spots[Math.floor(r() * spots.length)];
  }
  function draw(s, list, r) {
    const fresh = list.filter(q => !s.used.includes(q[0])), q = any(fresh.length ? fresh : list, r);
    s.used.push(q[0]); const o = shuffle(q.slice(1, 4), r); return { q: q[0], o, a: o.indexOf(q[1]) };
  }
  const ready = (s, wheel) => { s.g = { wheel }; return go(s, "ready"); };
  function beginTurn(s, id) {
    s.turn = id; s.round++; s.res = null; const a = alive(s);
    if (a.length === 2) { s.chal = a.find(x => x !== id); return ready(s, "trivia"); }
    s.chal = ""; return ready(s, "duel");
  }
  function start(s, r) {
    s = clone(s); s.order = shuffle(s.order, r); s.round = 0; s.lap = 1; s.mini = false; s.final = false; s.stats = {}; s.picDone = []; s.bagC = []; s.bagM = []; s.last = ""; s.spins = 0; s.seen = []; const start = s.order.length > 8 ? 2 : HEARTS; s.order.forEach(i => s.players[i].hearts = start); // up to 8 players start on 3 hearts, 9 or more on 2
    return s.order.length === 2 ? final(s) : beginTurn(s, s.order[0]);
  }
  // The Final Duel: the last two, both reset to exactly 3 hearts
  const jury = s => s.order.filter(i => !(s.players[i].hearts > 0));
  function final(s) {
    const a = alive(s); s.final = true; s.turn = a.includes(s.turn) ? s.turn : a[0]; s.chal = a.find(i => i !== s.turn); s.res = null;
    a.forEach(i => s.players[i].hearts = HEARTS); s.g = { game: "final" }; return go(s, "intro");
  }
  function finalQ(s, cat, c, r) { const n = (s.g.n || 0) + 1; s.g = { game: "final", bets: s.g.bets || {}, n, cat, q: draw(s, c.q[cat], r) }; return go(s, "finalQ", FINAL[Math.min(n - 1, FINAL.length - 1)]); }
  function spin(s, wheel, items, r) { s.g = { ...s.g, wheel, items, hit: wheel === "trivia" ? land(s, items, r) : Math.floor(r() * items.length), j: (r() - .5) * .8 }; return go(s, "spun"); }
  // the recap: duels won, hearts taken from others, hearts won back through Lifeline
  function stat(s, ids, k) { s.stats = s.stats || {}; [].concat(ids).forEach(i => { if (i == null || i === "") return; const x = s.stats[i] = s.stats[i] || { duels: 0, taken: 0, gained: 0, right: 0 }; x[k] = (x[k] || 0) + 1; }); }
  function settle(s, lose, why, gain, over, by) {
    if (lose) s.players[lose].hearts--; if (gain) { s.players[gain].hearts++; stat(s, gain, "gained"); } if (lose && by) stat(s, by, "taken");
    s.res = { lose: lose || "", gain: gain || "", why, out: !!lose && s.players[lose].hearts <= 0, over: over || "" };
    return go(s, "result");
  }
  const norm = t => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/^the\s+/, "").replace(/&/g, "and").replace(/[^a-z0-9]/g, "");
  function near(a, b) { // one typo allowed in longer words
    if (a === b) return true; if (Math.min(a.length, b.length) < 6 || Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, e = 0;
    while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++e > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } }
    return e + (a.length - i) + (b.length - j) <= 1;
  }
  function match(topic, text) {
    const n = norm(text); if (!n) return -1;
    const x = topic.a.findIndex(v => v.some(y => norm(y) === n)); return x >= 0 ? x : topic.a.findIndex(v => v.some(y => near(norm(y), n)));
  }
  function passOn(s) { const a = alive(s); s.g.holder = a[(a.indexOf(s.g.holder) + 1) % a.length]; return hotGo(s); }
  const hotGo = s => { s.res = null; return go(s, "hot", T.hot[Math.min(2, Math.floor(s.g.said.length / alive(s).length))]); };

  function begin(s, c, r) {
    if (s.g.game === "purge") { s.g = { game: "purge", q: draw(s, c.purge || c.hard, r) }; return go(s, "purgeQ", T.purgeQ); }
    if (s.g.game === "final") { if (jury(s).length) { s.g = { game: "final", bets: {} }; return go(s, "finalBet", T.finalBet); } return finalQ(s, any(CATS, r).id, c, r); }
    const id = s.g.game, cat = CATS.find(x => x.id === id);
    if (cat) { s.g = { game: "duel", cat: id, n: 1, q: draw(s, c.q[id], r) }; return go(s, "duelQ", T.duelQ); }
    if (id === "life") { s.g = { game: id, q: draw(s, c.hard, r) }; return go(s, "lifeQ", T.lifeQ); }
    if (id === "hot") { const t = c.potato.map((_, i) => i), f = t.filter(i => !s.used.includes("hot" + i)), k = any(f.length ? f : t, r); s.used.push("hot" + k); s.g = { game: id, topic: k, name: c.potato[k].name, said: [], holder: s.turn }; return hotGo(s); }
    if (id === "ball") { const f = c.ball.filter(b => !s.used.includes(b.q)), b = any(f.length ? f : c.ball, r); s.used.push(b.q); s.g = { game: id, ...b }; return go(s, "ball", T.ball); }
    if (id === "pic") { const t = c.pics.map((_, i) => i), f = t.filter(i => !(s.picDone || []).includes(i)); s.g = { game: id, themes: shuffle(f.length ? f : t, r).slice(0, 3) }; /* a category played once this game is not offered again */ return go(s, "picPick", T.picPick); }
    s.g = { game: "hit" }; return go(s, "hitVote", T.hitVote);
  }
  const hitQ = (s, t, c, r) => { const k = any(Object.keys(c.q), r); s.g = { game: "hit", votes: s.g.votes, target: t, cat: k, q: draw(s, c.q[k], r) }; return go(s, "hitQ", T.hitQ); };

  // Everything that has to happen when a step is finished
  function advance(s, m, c, r) {
    s = clone(s); const g = s.g, me = i => mv(s, m, i);
    switch (s.phase) {
      case "lobby": return start(s, r);
      case "ready": return g.wheel === "duel" ? spin(s, "duel", alive(s).filter(i => i !== s.turn), r) : spin(s, "trivia", slices(s), r);
      case "spun":
        if (g.wheel === "duel") { s.chal = g.items[g.hit]; return ready(s, "trivia"); }
        if (g.wheel === "tie") return hitQ(s, g.items[g.hit], c, r);
        s.g = { game: g.items[g.hit] }; if (isMini(s.g.game)) s.mini = true; return go(s, "intro");
      case "intro": return begin(s, c, r);
      case "duelQ": {
        const p = me(s.turn), q = me(s.chal); g.p = p ?? -1; g.c = q ?? -1; g.pOk = p === g.q.a; g.cOk = q === g.q.a; g.hit = !g.pOk && g.cOk; g.safe = g.pOk && !g.cOk; if (g.pOk) stat(s, s.turn, "right"); if (g.cOk) stat(s, s.chal, "right"); return go(s, "duelR");
      }
      case "duelR":
        if (g.hit) { stat(s, s.chal, "duels"); return settle(s, s.turn, `${nm(s, s.chal)} had the answer and ${nm(s, s.turn)} didn't.`, "", "", s.chal); }
        if (g.safe) { stat(s, s.turn, "duels"); return settle(s, "", `${nm(s, s.turn)} beat ${nm(s, s.chal)} and keeps every heart.`); }
        if (g.n >= DUEL_QS) { stat(s, s.turn, "duels"); return settle(s, "", `${nm(s, s.turn)} survived all three questions and keeps every heart.`); }
        g.n++; g.q = draw(s, c.q[g.cat], r); return go(s, "duelQ", T.duelQ);
      case "purgeQ": {
        // everyone who misses loses a heart, but The Purge can't leave fewer than 2 standing
        const a = alive(s); g.picks = {}; a.forEach(i => { const m = me(i); g.picks[i] = m ?? -1; if (m === g.q.a) stat(s, i, "right"); });
        const miss = a.filter(i => g.picks[i] !== g.q.a), dead = miss.filter(i => s.players[i].hearts <= 1);
        g.spared = a.length - dead.length < 2 ? dead : []; g.hit = miss.filter(i => !g.spared.includes(i)); g.hit.forEach(i => s.players[i].hearts--);
        g.out = g.hit.filter(i => s.players[i].hearts <= 0); return go(s, "purgeR");
      }
      case "purgeR": {
        const a = alive(s); if (a.length < 2) return go(s, "over"); if (a.length === 2 && !s.final) return final(s);
        let i = s.order.indexOf(s.next); while (!(s.players[s.order[i]].hearts > 0)) i = (i + 1) % s.order.length; return beginTurn(s, s.order[i]);
      }
      case "finalBet": { jury(s).forEach(i => { const b = me(i); if (b === s.turn || b === s.chal) g.bets[i] = b; }); return finalQ(s, any(CATS, r).id, c, r); }
      case "finalQ": {
        const p = me(s.turn), q = me(s.chal); g.p = p ?? -1; g.c = q ?? -1; g.pOk = p === g.q.a; g.cOk = q === g.q.a; if (g.pOk) stat(s, s.turn, "right"); if (g.cOk) stat(s, s.chal, "right");
        g.lose = g.pOk && !g.cOk ? s.chal : g.cOk && !g.pOk ? s.turn : ""; if (g.lose) { s.players[g.lose].hearts--; stat(s, g.lose === s.turn ? s.chal : s.turn, "taken"); }
        // the jury's pick for the next category: most votes wins, ties and no votes go to chance
        const n = {}; jury(s).forEach(i => { const v = me(i); if (CATS.some(x => x.id === v)) n[v] = (n[v] || 0) + 1; });
        const top = Math.max(0, ...Object.values(n)), picks = top ? Object.keys(n).filter(k => n[k] === top) : CATS.map(x => x.id);
        g.next = any(picks, r); g.votes = top; return go(s, "finalR");
      }
      case "finalR": {
        if (g.lose && s.players[g.lose].hearts <= 0) { s.res = { lose: g.lose, gain: "", why: `${nm(s, g.lose === s.turn ? s.chal : s.turn)} wins The Final Duel.`, out: true, over: "" }; return go(s, "result"); }
        return finalQ(s, g.next, c, r);
      }
      case "lifeQ": g.p = me(s.turn) ?? -1; g.pOk = g.p === g.q.a; if (g.pOk) stat(s, s.turn, "right"); return go(s, "lifeR");
      case "lifeR": return g.pOk ? settle(s, "", `${nm(s, s.turn)} won the gamble.`, s.turn) : settle(s, s.turn, `${nm(s, s.turn)} lost the gamble.`);
      case "hot": {
        const t = c.potato[g.topic], text = String(me(g.holder) ?? "").trim().slice(0, 40), who = nm(s, g.holder);
        if (!text) return settle(s, g.holder, `${who} ran out of time.`);
        const k = match(t, text);
        if (k < 0) return settle(s, g.holder, `"${text}" isn't on the list.`, "", text);
        if (g.said.some(x => x.k === k)) return settle(s, g.holder, `${t.a[k][0]} was already taken.`);
        g.said.push({ id: g.holder, k, t: t.a[k][0] });
        return g.said.length >= t.a.length ? settle(s, "", "You named every one. Everybody is safe.") : passOn(s);
      }
      case "ball": {
        g.rows = alive(s).map(i => { const v = me(i), ok = typeof v === "number" && isFinite(v); return { id: i, v: ok ? v : null, d: ok ? Math.abs(v - g.a) : 1e15 }; }).sort((a, b) => a.d - b.d);
        const l = g.rows[g.rows.length - 1], p = g.rows[g.rows.length - 2]; g.lose = !p || l.d > p.d ? l.id : ""; return go(s, "ballR");
      }
      case "ballR": return g.lose ? settle(s, g.lose, `${nm(s, g.lose)} was furthest off.`) : settle(s, "", "A tie for furthest. Everybody is safe.");
      case "picPick": {
        const p = me(s.chal), t = g.themes.includes(p) ? p : any(g.themes, r); s.picDone = [...(s.picDone || []), t];
        s.g = { game: "pic", theme: t, name: c.pics[t].name, deck: shuffle(c.pics[t].items.map((_, i) => i), r), i: 0, left: { [s.turn]: CLOCK, [s.chal]: CLOCK }, on: s.turn, last: "" }; return go(s, "pic");
      }
      case "hitVote": {
        const v = {}, n = {}; s.order.forEach(i => { const t = me(i); if (t !== i && s.players[t]?.hearts > 0) { v[i] = t; n[t] = (n[t] || 0) + 1; } });
        g.votes = v; const top = Math.max(0, ...Object.values(n)), tied = top ? Object.keys(n).filter(i => n[i] === top) : alive(s);
        return tied.length > 1 ? spin(s, "tie", tied, r) : hitQ(s, tied[0], c, r);
      }
      case "hitQ": g.p = me(g.target) ?? -1; g.pOk = g.p === g.q.a; if (g.pOk) stat(s, g.target, "right"); return go(s, "hitR");
      case "hitR": {
        if (!g.pOk) return settle(s, g.target, `${nm(s, g.target)} was put on the list and missed.`, "", "", s.order.filter(i => g.votes[i] === g.target));
        g.foes = alive(s).filter(i => i !== g.target && g.votes[i] === g.target);
        return g.foes.length ? go(s, "hitPick", T.hitPick) : settle(s, "", "Nobody left alive voted for them, so there is no revenge to take.");
      }
      case "hitPick": { const p = me(g.target), t = g.foes.includes(p) ? p : any(g.foes, r); return settle(s, t, `${nm(s, g.target)} got revenge on ${nm(s, t)}.`, "", "", g.target); }
      case "result": {
        if (alive(s).length < 2) return go(s, "over");
        if (alive(s).length === 2 && !s.final) return final(s);
        const was = s.order.indexOf(s.turn); let i = was; do i = (i + 1) % s.order.length; while (!(s.players[s.order[i]].hearts > 0)); if (i <= was) { s.lap = (s.lap || 1) + 1; s.mini = false; s.next = s.order[i]; s.res = null; s.turn = ""; s.chal = ""; s.g = { game: "purge" }; return go(s, "intro"); } return beginTurn(s, s.order[i]);
      }
    }
    return s;
  }
  // Picture This: cmd is right, pass or zero; spent is the seconds used on this picture
  function picture(s, cmd, spent, c) {
    s = clone(s); const g = s.g, on = g.on; g.left[on] = Math.max(0, g.left[on] - spent - (cmd === "pass" ? PASS : 0));
    if (cmd === "zero" || g.left[on] <= 0) { g.left[on] = 0; return settle(s, on, `${nm(s, on)}'s clock hit zero.`, "", "", on === s.turn ? s.chal : s.turn); }
    g.last = c.pics[g.theme].items[g.deck[g.i]].a; g.i = (g.i + 1) % g.deck.length;
    if (cmd === "right") g.on = on === s.turn ? s.chal : s.turn;
    return go(s, "pic");
  }
  // The host says the Hot Potato answer should have counted
  function overrule(s) {
    if (!s.res?.over) return s; s = clone(s); s.players[s.res.lose].hearts++; s.g.said.push({ id: s.res.lose, k: -1 - s.g.said.length, t: s.res.over }); return passOn(s);
  }
  // Who has to act now
  function need(s) {
    const g = s.g;
    switch (s.phase) {
      case "ready": case "lifeQ": return [s.turn];
      case "duelQ": return [s.turn, s.chal];
      case "purgeQ": return alive(s);
      case "finalBet": return jury(s);
      case "finalQ": return [s.turn, s.chal, ...jury(s)];
      case "hot": return [g.holder];
      case "ball": return alive(s);
      case "picPick": return [s.chal];
      case "hitVote": return s.order.slice();
      case "hitQ": case "hitPick": return [g.target];
    }
    return [];
  }
  function bot(s, id, c, r) {
    const g = s.g, ans = p => r() < p ? g.q.a : (g.q.a + 1 + Math.floor(r() * 2)) % 3;
    switch (s.phase) {
      case "ready": return "spin";
      case "purgeQ": return ans(.45);
      case "finalBet": return r() < .5 ? s.turn : s.chal;
      case "finalQ": return id === s.turn || id === s.chal ? ans(.7) : any(CATS, r).id;
      case "duelQ": case "hitQ": return ans(.65);
      case "lifeQ": return ans(.5);
      case "hot": { const t = c.potato[g.topic].a, x = r(); if (x < .06) return ""; if (x < .1 && g.said.length) return g.said[0].t; const f = t.filter((_, k) => !g.said.some(y => y.k === k)); return any(f, r)[0]; }
      case "ball": return Math.round(g.a < 2100 && g.a > 1900 ? g.a + (r() - .5) * 40 : g.a * Math.exp((r() - .5) * 1.4));
      case "picPick": return any(g.themes, r);
      case "hitVote": return any(alive(s).filter(i => i !== id), r);
      case "hitPick": return any(g.foes, r);
    }
  }
  // who has to act before the game moves on early (the jury's category vote never holds up a question)
  const must = s => s.phase === "finalQ" ? [s.turn, s.chal] : need(s);
  return { FINAL, final, jury, must, CATS, MINIS, HEARTS, MAX, DUEL_QS, CLOCK, PASS, alive, create, add, slices, weight, advance, picture, overrule, need, bot, match, mv, nm, clone };
})();
