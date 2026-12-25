{
const { esc, CHARS, GUEST, icon, frame, hearts, wheel, flag } = ART, $ = i => document.getElementById(i), R = Math.random, now = () => Date.now();
const C = { q: TRIVIA, purge: PURGE, hard: HARD, potato: POTATO, ball: BALLPARK, pics: PICS };
const BASE = DW.clone(TRIVIA);
const ls = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
const FB = !!self.FIREBASE_CONFIG, TBL = "ptables"; // the public game keeps its tables apart from the friends' version
 let hostPin = "", remotePin = "", pinMode = false;
let mode = "title", local = true, S = null, seats = {}, me = "you", uid = null, db = null, canWrite = false, unsub = [], synced = false, mine, mineSeq = -1, t0 = 0, seen = "", plans = {}, dead = false, quiet = false, char = null, remote = { n: 0 }, rq = Promise.resolve(), sq = Promise.resolve(), logged = "", lastBeat = 0, spinDone = false, landed = 0, book = "", msg = "";
const isProj = () => mode === "proj" || mode === "demo";
const BOTS = ["Ace", "Blaze", "Coach", "Dutch", "Echo", "Flash", "Ghost", "Hawk", "Iggy", "Jinx", "Kit", "Lucky", "Moose", "Nova", "Ozzy", "Pip", "Rex", "Sky", "Tank", "Ziggy"];
const isLook = c => !!c && typeof c === "object";
const botName = s => BOTS.find(n => !s.order.some(i => s.players[i].name === n)) || "Bot " + (s.order.length + 1);
let myName = ls.get("dw-name", ""), editing = false, draft = null; // draft: the face shown before a player makes their own
const myLook = () => char || (draft = draft || LOOKS.start());
const guestName = s => { const n = s.order.map(i => s.players[i].name); let k = 1; while (n.includes(k > 1 ? "Guest " + k : "Guest")) k++; return k > 1 ? "Guest " + k : "Guest"; };
const sd = () => !!S?.final && DW.alive(S).every(i => P(i).hearts === 1), P = i => S.players[i], nm = i => esc(DW.nm(S, i)), cat = i => DW.CATS.find(c => c.id === i) || DW.MINIS.find(c => c.id === i);

/* ---------- sound ---------- */
let ac = null;
const wake = () => { try { ac = ac || new AudioContext(); ac.resume(); } catch {} };
function tone(f, d, type = "sine", v = .12, at = 0, to) {
  if (!ac || quiet || !isProj()) return; const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d);
}
let nb = null; // a second of noise, for cracks, whooshes and crowds
function noise(d, f, q, v, at = 0, rise = .005, type = "bandpass") {
  if (!ac || quiet || !isProj()) return; const t = ac.currentTime + at, s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain();
  if (!nb) { nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const x = nb.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
  s.buffer = nb; s.loop = true; fl.type = type; fl.frequency.value = f; fl.Q.value = q; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + rise); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  s.connect(fl).connect(g).connect(ac.destination); s.start(t); s.stop(t + d + .05);
}
const snd = { purgeShow: () => { const P = SHOWS.PG;
    tone(140, 3, "sawtooth", .05, .2, 620); tone(70, 3, "sawtooth", .03, .2, 310); // the siren winds up
    for (let t = 3.2; t < P.peak; t += 1.5) { tone(620, .75, "sawtooth", .03, t, 480); tone(480, .75, "sawtooth", .03, t + .75, 620); }
    for (let t = 3.4; t < P.peak; t += .62) { tone(55, .12, "sine", .3, t); tone(50, .1, "sine", .22, t + .14); } // heartbeats on the corner
    tone(480, 1.2, "sawtooth", .07, P.peak, 980); tone(240, 1.2, "sawtooth", .05, P.peak, 490); noise(1.2, 600, .5, .1, P.peak, .6);
    noise(.6, 160, .7, .7, P.title, .003); tone(45, 1.2, "sine", .5, P.title); [147, 156, 208].forEach(f => tone(f, 1.6, "sawtooth", .05, P.title + .05)); },
  siren: () => { for (let i = 0; i < 3; i++) { tone(520, .55, "sawtooth", .07, i * 1.1, 880); tone(880, .55, "sawtooth", .07, i * 1.1 + .55, 520); } noise(.5, 180, .7, .5, 3.3, .005); tone(55, .9, "sine", .4, 3.3); },
  win: () => { const W = SHOWS.WN;
    noise(.4, 7000, .8, .04, 0, .05, "highpass"); noise(.35, 2500, .4, .9, W.bang, .001); tone(60, .5, "sine", .5, W.bang, 30); tone(2600, .5, "sine", .05, W.bang + .1, 900);
    noise(.6, 1500, .6, .06, W.bang + .1, .2); noise(.3, 250, .7, .35, W.bang + .95, .005); noise(.4, 900, .5, .05, W.bang + .96, .1); tone(90, .35, "sine", .25, W.bang + 1.2, 50);
    tone(196, 1.4, "sine", .12, W.face); [523, 659, 784].forEach((f, i) => tone(f, .5, "sine", .06, W.face + .2 + i * .22)); // a whistle as the smoke curls
    noise(.7, 1200, .4, .12, 2.9, .2); for (let i = 0; i < 10; i++) noise(.03, 4000, 2, .06, W.spin + i * .045, .002, "highpass"); noise(.12, 300, .8, .3, W.holster + .3, .01);
    noise(.3, 300, .7, .4, W.poster + .25, .005); noise(.3, 200, .7, .6, W.stamp + .14, .003); tone(55, .5, "sine", .4, W.stamp + .14);
    noise(.4, 3000, .5, .2, W.whip - .1, .3); // the whip to the stage
    [262, 330, 392, 523, 392, 523, 659].forEach((f, i) => tone(f, i > 5 ? 1.4 : .18, "square", .06, W.stage + .2 + i * (i > 3 ? .16 : .13)));
    [W.boom, W.boom + .7].forEach(t => { noise(.4, 200, .6, .6, t, .002); noise(.8, 5000, .5, .12, t + .05, .01, "highpass"); });
    noise(4.5, 1100, .3, .16, W.boom + .1, .6); tone(200, 1, "sawtooth", .03, W.trophy, 600); tone(1568, .8, "triangle", .08, W.crown + .3); tone(2093, .9, "triangle", .06, W.crown + .38);
    [262, 330, 392, 523].forEach(f => tone(f, 2.4, "sawtooth", .045, W.champ)); },
  west: () => { const F = SHOWS.FD;
    // a lonely whistle for each cowboy, the second one lower
    [[0, .3, 880, 1175], [1, .62, 1175, 0], [2, .82, 1109, 0], [3, 1.02, 880, 0], [4, 1.38, 659, 880]].forEach(([, t, f, g]) => { tone(f, .3, "sine", .07, t, g || undefined); tone(f, .3, "sine", .07, t + F.cut1, g ? g * .75 : undefined); });
    [0, 1].forEach(k => { const b = k * F.cut1; [82, 123, 110, 82].forEach((f, i) => tone(f, .5, "sawtooth", .07, b + .2 + i * .42)); });
    noise(F.draw - F.wide + 1, 500, .5, .06, F.wide, .8); // wind down main street
    for (let i = 1; i <= SHOWS.PACES; i++) { const t = F.walk + i * SHOWS.PACE - .05; tone(70, .12, "sine", .35, t, 45); noise(.08, 6500, .9, .06, t + .02, .002, "highpass"); tone(3300, .08, "triangle", .02, t + .03); tone(i % 2 ? 82 : 110, .3, "sawtooth", .06, t); }
    [F.stare1, F.stare2].forEach(t => { tone(196, 1.6, "sine", .14, t); tone(392, 1.2, "sine", .05, t); tone(588, .8, "sine", .03, t); }); // the town bell
    tone(294, F.draw - F.hand1 + .1, "square", .05, F.hand1); tone(311, F.draw - F.hand1 + .1, "square", .04, F.hand1); noise(F.draw - F.hand1, 7000, .8, .05, F.hand1, .05, "highpass");
    noise(.35, 2500, .4, .9, F.title, .001); tone(60, .5, "sine", .5, F.title, 30); tone(2400, .6, "sine", .04, F.title + .12, 700);
    [196, 247, 294, 392].forEach((f, i) => tone(f, i === 3 ? 1 : .2, "sawtooth", .07, F.title + .35 + i * .14)); },
  hit: run => { [.15, .5, .75].forEach(x => tone(120, .07, "sawtooth", .05, x)); tone(60, 4.6, "sine", .0, 1);
    for (let b = 1.1; b < SHOWS.HL.out; b += .55 - (b - 1) * .06) { tone(55, .12, "sine", .3, b); tone(50, .1, "sine", .22, b + .14); }
    run.stops.forEach(s => tone(1800, .06, "square", .04, s.at + s.move));
    for (let i = 0; i < 6; i++) tone(1400, .05, "square", .04, SHOWS.HL.marks + i * .14); tone(80, .9, "sawtooth", .06, SHOWS.HL.marks, 40);
    noise(.5, 160, .7, .6, SHOWS.HL.stamp + .17, .004); tone(48, .7, "sine", .4, SHOWS.HL.stamp + .17); [220, 208, 196, 147].forEach((f, i) => tone(f, i === 3 ? .9 : .2, "sawtooth", .06, SHOWS.HL.stamp + .5 + i * .14)); },
  pic: run => { run.flashes.forEach((f, i) => { tone(900, .5, "sine", .03, f - .6, 3200); noise(.06, 5000, .6, .25, f, .002, "highpass"); noise(.12, 1200, .8, .12, f + .05, .01); if (i < 3) tone(110, .5, "square", .05, f + .1, 95); });
    [0, 1].forEach(i => tone(i ? 330 : 262, .3, "square", .07, SHOWS.PT.vs + i * .08)); noise(.4, 200, .7, .4, SHOWS.PT.vs, .005);
    for (let k = 0; k < 4; k++) tone(1200, .05, "square", .04, SHOWS.PT.clock + .5 + k * .62); [262, 330, 392, 523].forEach((f, i) => tone(f, i === 3 ? .8 : .16, "triangle", .08, SHOWS.PT.title + i * .1)); },
  hot: run => { noise(2.2, 5000, .5, .04, .2, .3, "highpass"); tone(90, .2, "square", .12, SHOWS.HT.door); noise(.3, 3000, .6, .08, SHOWS.HT.cut - .02, .02);
    run.tosses.forEach((q, i) => { noise(Math.min(.3, q.dur), 1800, .8, .07, q.at, .05); tone(700 + i * 40, .22, "square", .06, q.at + q.dur, 240); });
    noise(1.2, 300, .6, .5, run.burn, .01); noise(3.5, 900, .4, .18, run.burn + .1, .4); noise(3, 4500, .5, .05, run.burn + .2, .3, "highpass"); [196, 247, 294, 392].forEach((f, i) => tone(f, i === 3 ? .8 : .18, "sawtooth", .06, SHOWS.HT.title + i * .12)); },
  life: () => { const L = SHOWS.LT; SHOWS.BEATS.forEach(b => { if (b < L.flat || b >= L.shock + .5) tone(b > L.shock ? 1046 : 988, .1, "sine", .1, b); }); tone(988, L.shock - L.flat - .15, "sine", .09, L.flat); tone(520, .1, "sine", .001, 0);
    noise(.25, 3000, .6, .08, L.cut1 - .02, .02); noise(.25, 3000, .6, .08, L.cut2 - .02, .02); tone(500, .7, "sine", .06, L.charge, 3200); tone(3200, .35, "sine", .05, L.charge + .7); tone(220, .25, "square", .08, L.clear);
    noise(.3, 3200, .5, .7, L.shock, .002, "highpass"); tone(70, .35, "sawtooth", .3, L.shock, 40); [262, 330, 392, 523].forEach((f, i) => tone(f, i === 3 ? .8 : .18, "triangle", .12, L.title + i * .12)); },
  homer: () => { [[392, 0], [523, .17], [659, .34], [784, .51], [659, .78], [784, .92]].forEach(([f, t], i) => tone(f, i === 5 ? .55 : .15, "square", .05, .1 + t)); const T = SHOWS.T; noise(.25, 3000, .6, .08, T.cut1 - .02, .02); noise(.25, 3000, .6, .08, T.cut2 - .02, .02); noise(.5, 1400, .7, .12, T.release - .05, .25); noise(.12, 2600, .6, .9, T.contact, .002, "highpass"); tone(130, .14, "triangle", .45, T.contact, 55); noise(4, 800, .5, .3, T.contact + .05, .7); noise(3.3, 2400, .9, .1, T.contact + .2, .5); [523, 659, 784, 1047].forEach((f, i) => tone(f, i === 3 ? .7 : .16, "triangle", .13, T.title + i * .13)); SHOWS.FW.map(f => f[3]).forEach(t => { noise(.3, 300, .7, .5, t, .003); noise(1, 5200, .6, .05, t + .06, .03, "highpass"); }); }, tick: () => tone(900, .035, "square", .05), beat: () => { tone(62, .16, "sine", .5, 0, 38); tone(55, .18, "sine", .38, .19, 34); }, land: () => [262, 330, 392].forEach((f, i) => tone(f, .5, "triangle", .12, i * .09)), good: () => [392, 523, 659].forEach((f, i) => tone(f, .35, "triangle", .14, i * .1)), bad: () => { tone(180, .9, "sawtooth", .13, 0, 45); tone(90, 1.1, "square", .07, .05, 30); }, roll: () => [...Array(26)].forEach((_, i) => tone(110, .05, "triangle", .05 + i * .004, i * .06)) };

/* ---------- projector: what each step looks like ---------- */
const WC = ["#d85a00", "#0a8a45", "#d8101f", "#0b78d0"], wc = (i, n) => WC[i && i === n - 1 && i % 4 === 0 ? 1 : i % 4];
const wheelItems = (kind, items) => items.map((x, i) => kind === "trivia" ? { label: cat(x).short || cat(x).name, icon: x, quiet: !cat(x).color, w: DW.weight(x), color: cat(x).color || "#ffd400" } : { label: DW.nm(S, x), char: P(x).char, color: wc(i, items.length) });
const mug = (i, c, x = "") => `<div class="mug ${c}">${frame(P(i).char)}<div>${nm(i)}</div>${x}</div>`;
const long = q => q.length > 52 ? " l" : "";
const fuse = `<div class="fuse"><i data-fuse></i></div>`;
const opts = (q, rev, picks = []) => `<div class="opts ${rev ? "rev" : ""}">${q.o.map((o, i) => `<div class="opt ${rev && i === q.a ? "ok" : ""}"><em>${"ABC"[i]}</em><span class="ot">${esc(o)}</span>${rev ? `<u>${picks.filter(p => p[1] === i).map(p => nm(p[0])).join(", ")}</u>` : ""}</div>`).join("")}</div>`;
const face = mid => `<div class="face">${mug(S.turn, "")}<div class="mid card" style="width:100%">${mid}</div>${mug(S.chal, "c")}</div>`;
const solo = (i, mid) => `<div class="card"><div class="face">${mug(i, "")}<div class="mid card" style="width:100%">${mid}</div><div></div></div>`;
function stage() {
  const g = S.g;
  switch (S.phase) {
    case "lobby": { const n = S.order.length;
      return `<div class="card">${local ? `<h2 class="t1">Meet the players</h2><p class="sub">You're up against five bots. The side panel is your phone.</p>` : `<p class="sub">Open the game link on your phone, tap Join and type</p><div class="code d">${esc(S.code)}</div>`}<p class="sub">${n ? `${n} players in${n < 2 ? ". You need at least two." : ""}` : "Waiting for players"}</p>${local ? `<button class="b" data-act="next" id="p-next" ${n < 2 ? "disabled" : ""}>Start the show</button>` : `<p class="sub">${S.captain && P(S.captain) ? `${nm(S.captain)} is the captain and starts the show from their phone.` : "The first person to join is the captain. They run the game from their phone."}</p>`}</div>`; }
    case "ready": case "spun": {
      const w = g.wheel, items = g.items || (w === "duel" ? DW.alive(S).filter(i => i !== S.turn) : DW.slices(S)), cap = w === "duel" ? `${nm(S.turn)}, spin The Duel Wheel` : w === "tie" ? "The vote is tied. Let the wheel decide." : S.chal && `${nm(S.turn)} vs ${nm(S.chal)}`;
      const size = w === "trivia" ? "min(112cqh,94cqw)" : "min(66cqh,80cqw)";
      return `<div class="wheel" id="wheel" style="--w:${size}">${wheel(wheelItems(w, items))}</div><div class="cap ${w === "trivia" ? "slim" : ""}" id="cap">${cap}${w === "trivia" ? `<small>${S.phase === "ready" ? `${nm(S.turn)}, spin The Trivia Wheel` : "The Trivia Wheel"}</small>` : ""}</div>`;
    }
    case "intro": if (g.game === "purge") return `<div class="card pop purge"><p class="sub">${S.lap > 1 ? `End of round ${S.lap - 1}` : "The siren is going off"}</p><h2 class="t1">The Purge</h2><p class="sub">Everyone still standing answers the same hard question on their phone. Miss it and you lose a heart. Nobody is safe.</p></div>`;
    if (g.game === "final") return face(`<p class="sub">The last two standing</p><h2 class="t1 pop">The Final Duel</h2><p class="sub">Both back to 3 hearts. Same question, same time, on your phones. Miss when they don't and you lose a heart. 10 seconds a question, then 7 from question 6.</p>`);
    { const c = cat(g.game), mini = !c.color;
      return mini ? `<div class="card pop">${icon(g.game)}<p class="sub">Mini game</p><h2 class="t1">${esc(c.name)}</h2><p class="sub">${esc(c.how)}</p></div>` : face(`${icon(g.game)}<h2 class="t1 pop">${esc(c.name)}</h2><p class="sub">Only ${nm(S.turn)}'s heart is on the line</p>`); }
    case "duelQ": return `<div class="card">${face(`<p class="sub">${esc(cat(g.cat).name)}, question ${g.n} of ${DW.DUEL_QS}</p><h2 class="t2${long(g.q.q)}">${esc(g.q.q)}</h2><div class="sec" data-sec></div>`)}${opts(g.q)}</div>`;
    case "duelR": return `<div class="card">${face(`<h2 class="t2${long(g.q.q)}">${esc(g.q.q)}</h2><p class="sub late"><strong>${g.hit ? `${nm(S.chal)} takes the heart` : g.safe ? `${nm(S.turn)} wins the duel` : (g.pOk ? "Both right. " : "Both wrong. ") + (g.n < DW.DUEL_QS ? "Go again" : nm(S.turn) + " survives")}</strong></p>`)}${opts(g.q, 1, [[S.turn, g.p], [S.chal, g.c]])}</div>`;
    case "purgeQ": return `<div class="card purge"><p class="sub">The Purge. ${DW.alive(S).length} players, one question</p><h2 class="t2${long(g.q.q)}">${esc(g.q.q)}</h2><div class="sec" data-sec></div>${opts(g.q)}</div>`;
    case "purgeR": { const line = (t, ids) => ids.length ? `<p class="sub late"><strong>${t}</strong> ${ids.map(nm).join(", ")}</p>` : "";
      return `<div class="card purge"><h2 class="t2${long(g.q.q)}">${esc(g.q.q)}</h2>${opts(g.q, 1, Object.entries(g.picks))}${g.hit.length || g.spared.length ? line("Lost a heart:", g.hit.filter(i => !g.out.includes(i))) + line("Purged:", g.out) + line("Spared, since The Purge can't end the game:", g.spared) : `<p class="sub late"><strong>Everyone survived The Purge.</strong></p>`}</div>`; }
    case "finalBet": return `<div class="card"><p class="sub">The Final Duel</p><h2 class="t1">Who takes it all?</h2><p class="sub">${DW.jury(S).map(nm).join(", ")}: call the winner on your phones.</p><div class="face">${mug(S.turn, "")}<div class="sec" data-sec></div>${mug(S.chal, "c")}</div></div>`;
    case "finalQ": return `<div class="card">${face(`<p class="sub">The Final Duel, question ${g.n}. ${esc(cat(g.cat).name)}${sd() ? ". <strong>Sudden death</strong>" : ""}</p><h2 class="t2${long(g.q.q)}">${esc(g.q.q)}</h2><div class="sec" data-sec></div>`)}${opts(g.q)}</div>`;
    case "finalR": return `<div class="card">${face(`<h2 class="t2${long(g.q.q)}">${esc(g.q.q)}</h2><p class="sub late"><strong>${g.lose ? `${nm(g.lose)} loses a heart` : g.pOk ? "Both right. Next question" : "Both wrong. Next question"}</strong></p>${DW.jury(S).length ? `<p class="sub late">${g.votes ? "The jury picked" : "Up next"}: ${esc(cat(g.next).name)}</p>` : ""}`)}${opts(g.q, 1, [[S.turn, g.p], [S.chal, g.c]])}</div>`;
    case "lifeQ": case "hitQ": { const i = g.target || S.turn; return solo(i, `<p class="sub">${g.target ? "The Hit List: " + esc(cat(g.cat).name) : "Lifeline: win a heart or lose one"}</p><h2 class="t2${long(g.q.q)}">${esc(g.q.q)}</h2><div class="sec" data-sec></div>`) + opts(g.q) + "</div>"; }
    case "lifeR": case "hitR": { const i = g.target || S.turn; return solo(i, `<h2 class="t2${long(g.q.q)}">${esc(g.q.q)}</h2><p class="sub late"><strong>${g.p < 0 ? "Out of time." : g.pOk ? "Right." : "Wrong."} ${g.target && g.pOk ? "Now the votes come out." : ""}</strong></p>${g.target && g.pOk ? `<p class="sub late">Voted for ${nm(i)}: ${Object.keys(g.votes).filter(v => g.votes[v] === i).map(nm).join(", ") || "nobody"}</p>` : ""}`) + opts(g.q, 1, [[i, g.p]]) + "</div>"; }
    case "hot": return solo(g.holder, `<p class="sub">Hot Potato</p><h2 class="t2">${esc(g.name)}</h2><div class="sec" data-sec></div>`) + `<div class="said">${g.said.slice(-24).map(x => `<span>${esc(x.t)}</span>`).join("")}</div></div>`;
    case "ball": return `<div class="card"><p class="sub">Ballpark: furthest guess loses a heart</p><h2 class="t2${long(g.q)}">${esc(g.q)}</h2><div class="sec" data-sec></div>${fuse}</div>`;
    case "ballR": return `<div class="card"><p class="sub">${esc(g.q)}</p><h2 class="t1 pop">${fmt(g.a)}</h2><div class="rows ${g.rows.length > 6 ? "two" : ""}">${g.rows.map((r, i) => `<div class="${r.id === g.lose ? "bad" : ""}" style="animation-delay:${.8 + i * (g.rows.length > 6 ? .5 : .9)}s;${g.rows.length > 7 ? "padding-block:0" : ""}"><span>${nm(r.id)}</span><span>${r.v === null ? "No guess" : fmt(r.v)}</span></div>`).join("")}</div></div>`;
    case "picPick": return face(`<p class="sub">Picture This</p><h2 class="t2">${nm(S.chal)}, pick the theme</h2><div class="opts">${g.themes.map(t => `<div class="opt"><span class="ot">${esc(PICS[t].name)}</span></div>`).join("")}</div><div class="sec" data-sec></div>`);
    case "pic": { const it = PICS[g.theme].items[g.deck[g.i]], k = i => `<div class="clk ${g.on === i ? "on" : ""}" ${g.on === i ? "data-clk" : ""}>${Math.ceil(g.left[i])}</div>`;
      return `<div class="face">${mug(S.turn, "", k(S.turn))}<div class="mid card" style="width:100%"><p class="sub">${esc(g.name)}. <strong>${nm(g.on)} is up</strong></p><div class="pic${PICS[g.theme].img ? " img" : PICS[g.theme].emo ? " emo" : ""}${PICS[g.theme].white ? " white" : ""}">${PICS[g.theme].img ? `<img src="${esc(it.p)}" alt="">` : PICS[g.theme].emo ? it.p.map(f => `<img src="pics/emoji/${esc(f)}.webp" alt="">`).join("") : PICS[g.theme].flag ? flag(it.p) : esc(it.p)}</div>${PICS[g.theme].img || PICS[g.theme].emo ? preload(g) : ""}<p class="sub">${g.last ? "Last one: " + esc(g.last) : mode === "demo" && g.on === me ? "Type it in" : "Shout it out"}</p></div>${mug(S.chal, "c", k(S.chal))}</div>`; }
    case "hitVote": return `<div class="card"><p class="sub">The Hit List</p><h2 class="t1">Who's got to go?</h2><p class="sub">Vote in secret. Eliminated players vote too.</p><div class="sec" data-sec></div>${fuse}</div>`;
    case "hitPick": return solo(g.target, `<h2 class="t2">${nm(g.target)}, take your revenge</h2><p class="sub">They voted for you: ${g.foes.map(nm).join(", ")}</p><div class="sec" data-sec></div>`) + "</div>";
    case "result": { const r = S.res, i = r.lose || r.gain || S.turn;
      return `<div class="card"><div class="huge mug ${r.lose ? "hit" : "pop"}">${frame(P(i).char)}</div><h2 class="t1">${r.out ? `${nm(i)} is out` : r.lose ? `${nm(i)} loses a heart` : r.gain ? `${nm(i)} wins a heart` : "Safe"}</h2><p class="sub">${esc(r.why)}</p></div>`; }
    case "over": { const w = DW.alive(S)[0]; const b = S.g.bets || {}, right = Object.keys(b).filter(i => b[i] === w); return `<div class="card"><div class="huge mug pop">${frame(P(w).char)}</div><h2 class="t1">${nm(w)} wins it all</h2><p class="sub">${S.final ? "Champion of The Final Duel" : `Last one alive after ${S.round} turns`}.</p>${recap()}</div>`; }
  }
  return "";
}
const fmt = n => n >= 1800 && n <= 2100 && Number.isInteger(n) ? String(n) : Number(n).toLocaleString("en-US");
// the recap on the winning screen: the best at each thing (ties share it), and who called the winner
function recap() {
  const st = S.stats || {}, b = S.g.bets || {}, w = DW.alive(S)[0], right = Object.keys(b).filter(i => b[i] === w);
  const best = (k, label, unit) => { const n = Math.max(0, ...S.order.map(i => st[i]?.[k] || 0)); if (!n) return ""; const who = S.order.filter(i => (st[i]?.[k] || 0) === n);
    return `<div class="aw"><small>${label}</small><b>${who.map(nm).join(" &amp; ")}</b><span>${n} ${unit(n)}</span></div>`; };
  const tiles = [best("right", "The genius", n => n === 1 ? "question right" : "questions right"), best("duels", "Duel king", n => n === 1 ? "duel won" : "duels won"), best("taken", "The assassin", n => n === 1 ? "heart taken" : "hearts taken"), best("gained", "Comeback kid", n => n === 1 ? "heart won back" : "hearts won back"),
    Object.keys(b).length ? `<div class="aw"><small>Called it</small><b>${right.length ? right.map(nm).join(", ") : "Nobody"}</b><span>${right.length ? "picked the champ" : "saw it coming"}</span></div>` : ""].join("");
  return tiles ? `<div class="recap">${tiles}</div>` : "";
}
const NEXT = { purgeR: () => DW.alive(S).length === 2 ? "On to The Final Duel" : "Next round", finalR: () => S.g.lose && P(S.g.lose).hearts <= 0 ? "Continue" : "Next question", intro: "Start", duelR: () => S.g.hit || S.g.safe || S.g.n >= 3 ? "Continue" : "Next question", lifeR: "Continue", hitR: "Continue", ballR: "Continue", result: () => DW.alive(S).length < 2 ? "Crown the winner" : "Next turn", ready: "Spin for them", over: "Play again" };
function controls() {
  let h = ""; const n = NEXT[S.phase], b = (a, t, q = " q") => `<button class="b${q}" data-act="${a}" id="c-${a}">${t}</button>`;
  if (mode === "proj") { if (document.fullscreenEnabled || document.webkitFullscreenEnabled) h += b("full", fullNow() ? "Exit full screen" : "Full screen"); return h + b("menu", "Menu"); } // the TV is a display: the captain runs the game
  if (n && !(S.phase === "ready" && mode === "demo" && S.turn === me)) h += b(S.phase === "over" ? "again" : "next", typeof n === "function" ? n() : n, "");
  if (S.phase === "pic" && mode !== "demo") h += b("right", "Correct", "") + b("pass", "Pass, −3 s");
  if (S.phase === "result" && S.res.over) h += b("overrule", "Count that answer");
  if (document.fullscreenEnabled || document.webkitFullscreenEnabled) h += b("full", fullNow() ? "Exit full screen" : "Full screen");
  return h + b("menu", "Menu");
}
const fullNow = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
const fullLabel = () => { const el = $("c-full"); if (el) el.textContent = fullNow() ? "Exit full screen" : "Full screen"; if ($("ctl")) $("ctl")._h = null; };
addEventListener("fullscreenchange", fullLabel); addEventListener("webkitfullscreenchange", fullLabel);
// Shrink an answer's text until its longest word fits its box, so no answer is ever cut off.
function fit(el) {
  for (const t of el.querySelectorAll(".opt .ot")) {
    t.style.fontSize = ""; const box = t.parentElement, w = box.clientWidth - 6;
    let k = 1; while (k > .42 && (t.scrollWidth > w || t.offsetWidth > w)) { k -= .06; t.style.fontSize = k + "em"; }
  }
}
addEventListener("resize", () => document.querySelectorAll(".opts").forEach(o => fit(o.parentElement)));
document.fonts?.ready.then(() => document.querySelectorAll(".opts").forEach(o => fit(o.parentElement)));
const put = (el, h) => { if (el._h !== h) { const f = document.activeElement?.id; el._h = h; el.innerHTML = h; if (h.includes("ot\"")) fit(el); if (f && f !== "title" && el.querySelector("#" + CSS.escape(f))) $(f).focus({ preventScroll: true }); } };
function rail() {
  const s = S, waitDone = i => DW.need(s).includes(i) && DW.mv(s, seats, i) !== undefined && s.phase !== "ready";
  $("rail").className = s.order.length > 8 ? "many" : "";
  put($("rail"), s.order.map(i => `<button class="por ${s.phase !== "lobby" && i === (s.g.holder || s.g.target || s.turn) && s.phase !== "over" ? "turn" : ""} ${i === s.chal && !["hot", "ball", "hit", "life"].includes(s.g.game) ? "chal" : ""} ${P(i).hearts > 0 ? "" : "dead"} ${waitDone(i) ? "in" : ""}" data-p="${esc(i)}" aria-label="${nm(i)}, ${P(i).hearts} hearts. Host options">${frame(P(i).char)}<span>${i === s.captain && !local ? "★ " : ""}${nm(i)}</span>${hearts(P(i).hearts)}</button>`).join(""));
}
function draw() {
  const a = $("app"); a.className = mode === "demo" ? "demo" : mode === "join" || mode === "phone" || mode === "remote" ? "join" : "";
  $("title").hidden = mode !== "title"; $("phone").hidden = mode === "title" || mode === "proj";
  for (const i of ["stage", "rail", "ctl", "tag"]) $(i).hidden = !isProj();
  if (S) {
    const key = S.code + S.seq;
    if (key !== seen) {
      seen = key; t0 = now(); plans = {}; spinDone = false; landed = 0; lastBeat = 0; if (mineSeq !== S.seq) { const x = DW.mv(S, seats, me); mine = x; mineSeq = S.seq; }
      if (isProj()) {
        $("stage").className = S.g.wheel === "trivia" && (S.phase === "ready" || S.phase === "spun") ? "big" : S.phase === "ready" || S.phase === "spun" ? "w" : "";
        $("stage")._h = null; put($("stage"), stage()); put($("ctl"), controls());
        $("tag").innerHTML = S.phase === "lobby" ? "<b>Duel Wheeled</b>" : `<b>Duel Wheeled</b><span>${local ? "Solo game" : "Code " + esc(S.code)}. Round ${S.lap || 1}, turn ${S.round}</span>`;
        if (S.phase === "spun") spinWheel();
        if (S.phase === "intro" && S.g.game === "purge" && still) snd.siren();
        if (S.phase === "result") (S.res.lose ? snd.bad : snd.good)();
        if (S.phase === "over" && !S.final) { snd.land(); snd.good(); }
        if (/R$/.test(S.phase) && S.phase !== "ballR") snd.roll();
        if (show && show !== S.seq) endShow();
        if ((S.phase === "intro" || S.phase === "over" && S.final) && show !== S.seq) playShow();
      }
      if (mode === "demo" || mode === "proj") for (const i of DW.need(S)) if (P(i)?.bot) plans[i] = now() + (S.phase === "ready" ? 1600 : 1500 + R() * 4500);
      if (S.phase === "pic" && P(S.g.on)?.bot) plans.pic = now() + 1200 + R() * 3600;
    }
    if (isProj()) { if (S.phase === "lobby") put($("stage"), stage()); rail(); } // the lobby changes as people join
  }
  if (!$("phone").hidden) { phone(); if (S?.phase === "pic" && mode === "demo" && S.g.on === me && document.activeElement?.id !== "pic-in") $("pic-in")?.focus({ preventScroll: true }); }
}
function spinWheel() {
  const g = S.g, n = g.items.length, seq = S.seq, el = $("wheel").querySelector(".spin"), ptr = $("wheel").querySelector(".ptr"), one = n === 1;
  // where each section starts and ends, in degrees
  const ws = g.items.map(x => g.wheel === "trivia" ? DW.weight(x) : 1), sum = ws.reduce((a, b) => a + b, 0), edge = [0]; ws.forEach(w => edge.push(edge[edge.length - 1] + w * 360 / sum));
  const passed = a => { const d = a % 360; return Math.floor(a / 360) * n + edge.filter(e => e > 0 && 360 - e < d).length; };
  const end = one ? 360 * 4 : 360 * (g.wheel === "trivia" ? 5 : 4) + 360 - (edge[g.hit] + (.5 + g.j) * (edge[g.hit + 1] - edge[g.hit])), T = still ? 400 : g.wheel === "trivia" ? 7200 : 5200, st = performance.now(); let last = 0;
  const f = t => {
    if (!S || S.seq !== seq) return; const x = Math.min(1, (t - st) / T), a = end * (1 - Math.pow(1 - x, 3.4)), k = passed(a);
    el.setAttribute("transform", `rotate(${a} 100 100)`); if (k !== last) { last = k; snd.tick(); if (!still) ptr.style.rotate = "-16deg"; } else ptr.style.rotate = "0deg";
    if (x < 1) return requestAnimationFrame(f);
    spinDone = true; landed = now(); snd.land(); const w = g.items[g.hit], c = $("cap"); ptr.style.rotate = "0deg"; c.classList.remove("slim"); c.classList.add("pop");
    c.innerHTML = g.wheel === "trivia" ? `${icon(w)}${esc(cat(w).name)}<small>${cat(w).color ? `${nm(S.turn)} vs ${nm(S.chal)}` : "Mini game"}</small>` : `${nm(w)}<small>${g.wheel === "tie" ? "is on the list" : `is coming for ${nm(S.turn)}`}</small>`;
  };
  requestAnimationFrame(f);
}

/* ---------- mini game intros on the projector ---------- */
// Ballpark opens with close-ups of a random pitcher and the player at bat, then a home run, then the title card.
let show = 0, showT = [], stopShow = null;
function endShow() {
  showT.forEach(clearTimeout); showT = []; stopShow?.(); stopShow = null; if (!show) return; show = 0; $("show").innerHTML = ""; $("show").className = "";
  if (S && isProj()) { $("stage")._h = null; put($("stage"), stage()); put($("ctl"), controls()); }
}
// Each intro: who plays the lead (the player whose turn it is) and who is picked at random to join them.
const SHOW = {
  ball: { make: (lead, other, fit) => SHOWS.ballpark({ bat: P(lead).char, pitch: P(other).char, name: DW.nm(S, lead), pname: DW.nm(S, other), fit }), play: el => SHOWS.play(el), sound: () => snd.homer() },
  life: { make: (lead, other, fit) => SHOWS.lifeline({ pat: P(lead).char, doc: P(other).char, name: DW.nm(S, lead), dname: DW.nm(S, other), fit }), play: el => SHOWS.playLife(el), sound: () => snd.life() },
  // everyone still in the game behind the counter, the chef (the player whose turn it is) first
  hot: { make(lead, other, fit) { this.o = { order: [lead, ...DW.alive(S).filter(i => i !== lead)].map(i => ({ c: P(i).char })), name: DW.nm(S, lead), fit, seed: S.seq }; return SHOWS.hotPotato(this.o); },
    play(el) { return SHOWS.playHot(el, this.o); }, sound(run) { snd.hot(run); } },
  pic: { make: (lead, other, fit) => SHOWS.pictureThis({ pc: P(lead).char, cc: P(other).char, name: DW.nm(S, lead), dname: DW.nm(S, other), fit }), play: el => SHOWS.playPic(el), sound: run => snd.pic(run) },
  // everyone still in the game stands in the lineup
  hit: { make(lead, other, fit) { this.o = { order: DW.alive(S).map(i => ({ c: P(i).char })), fit, seed: S.seq + 3 }; return SHOWS.hitList(this.o); },
    play(el) { return SHOWS.playHit(el, this.o); }, sound(run) { snd.hit(run); } },
  win: { make: (lead, other, fit) => SHOWS.winner({ w: P(lead).char, l: P(other).char, others: S.order.filter(i => i !== lead).map(i => P(i).char), name: DW.nm(S, lead), fit }), play: el => SHOWS.playWin(el), sound: () => snd.win(), len: 12.1 },
  // everyone still standing waits on the street corner
  purge: { make(lead, other, fit) { this.o = { order: DW.alive(S).map(i => ({ c: P(i).char })), fit, seed: S.seq }; return SHOWS.purge(this.o); }, play(el) { return SHOWS.playPurge(el, this.o); }, sound: () => snd.purgeShow() },
  final: { make: (lead, other, fit) => SHOWS.finalDuel({ a: P(lead).char, b: P(other).char, name: DW.nm(S, lead), bname: DW.nm(S, other), fit }), play: el => SHOWS.playFinal(el), sound: () => snd.west() }
};
function playShow() {
  // the winner's show plays on the winning screen; every other one before a mini game (or The Final Duel)
  const won = S.phase === "over", kind = SHOW[won ? "win" : S.g.game], lead = won ? DW.alive(S)[0] : S.turn;
  if (still || !isProj() || !(S.phase === "intro" || won && S.final) || !kind || lead === undefined) return;
  const others = S.order.filter(i => i !== lead), other = won ? (S.res?.lose ?? others[0]) : S.g.game === "final" ? S.chal : others[Math.floor(R() * others.length)], room = $("room");
  if (other === undefined) return;
  show = S.seq; const el = $("show");
  el.innerHTML = kind.make(lead, other, room.clientWidth / room.clientHeight > 1.45 ? "slice" : "meet");
  stopShow = kind.play(el); el.className = "on"; put($("ctl"), `<button class="b q" data-act="skip" id="c-skip">Skip</button>`); kind.sound(stopShow);
  const len = (kind.len || 10.1) * 1000; showT.push(setTimeout(() => el.classList.add("out"), len - 500), setTimeout(endShow, len));
}

/* ---------- phone ---------- */
const mv = (v, t, c = "a") => `<button class="b ${c} ${mine === v ? "sel" : ""}" data-mv='${esc(JSON.stringify(v))}' id="m-${esc(String(v).replace(/\W/g, "_"))}">${t}</button>`;
function phone() {
  const el = $("phone");
  if (mode === "join") return;
  if (mode === "remote") return put(el, remoteView());
  if (!S) return put(el, "<h2>Finding the game…</h2>");
  const p = P(me); if (!p) return put(el, `<h2>${S.phase === "lobby" ? "Joining…" : "The game has started"}</h2><p>${S.phase === "lobby" ? "You'll appear on the big screen in a moment." : "Watch the big screen. You can join the next one."}</p><button class="b q" data-act="leave">Leave</button>`);
  const g = S.g, need = DW.need(S).includes(me), on = p.hearts > 0, q = x => `<div class="fuse"><i data-fuse></i></div><h2>${esc(x.q)}</h2><div class="go">${x.o.map((o, i) => mv(i, `${"ABC"[i]}. ${esc(o)}`)).join("")}</div>${mine !== undefined ? "<p class='note'>Locked in. Don't let anyone see your screen.</p>" : ""}`;
  let h = "";
  if (S.phase === "lobby") h = `<h2>You're in, ${nm(me)}</h2><p>${S.captain === me ? "You're the captain. Start the show when everyone is in." : `Watch the big screen. ${S.captain && P(S.captain) ? nm(S.captain) : "The captain"} starts when everyone is in.`}</p>`;
  else if (S.phase === "ready" && need) h = `<h2>It's your turn</h2><div class="go">${mv("spin", g.wheel === "duel" ? "Spin The Duel Wheel" : "Spin The Trivia Wheel", "huge-go")}</div>`;
  else if (need && S.phase === "finalBet") h = `<div class="fuse"><i data-fuse></i></div><h2>Who takes it all?</h2><div class="go">${mv(S.turn, nm(S.turn))}${mv(S.chal, nm(S.chal))}</div><p class="note">Bragging rights only.</p>`;
  else if (need && S.phase === "finalQ" && !on) h = `<div class="fuse"><i data-fuse></i></div><h2>You're the jury</h2><p>Pick the next category.</p><div class="go">${DW.CATS.map(c => mv(c.id, esc(c.name))).join("")}</div>`;
  else if (need && g.q?.o) h = q(g.q);
  else if (need && S.phase === "hot") h = `<div class="fuse"><i data-fuse></i></div><h2>${esc(g.name)}</h2><form data-f="hot"><label for="hot-in">Your answer<input id="hot-in" maxlength="40" autocomplete="off" autocapitalize="words" enterkeyhint="send"></label><button class="b">Throw it</button></form>`;
  else if (need && S.phase === "ball") h = `<div class="fuse"><i data-fuse></i></div><h2>${esc(g.q)}</h2>${mine !== undefined ? `<p>You said <strong>${fmt(mine)}</strong>. No take-backs.</p>` : `<form data-f="ball"><label for="ball-in">Your guess${g.u ? " in " + esc(g.u) : ""}<input id="ball-in" inputmode="decimal" maxlength="12" autocomplete="off" enterkeyhint="send"></label><button class="b">Lock it in</button></form>`}`;
  else if (need && S.phase === "picPick") h = `<h2>Pick the theme</h2><div class="go">${g.themes.map(t => mv(t, esc(PICS[t].name))).join("")}</div>`;
  else if (need && S.phase === "hitVote") h = `<div class="fuse"><i data-fuse></i></div><h2>Who's got to go?</h2><div class="go">${DW.alive(S).filter(i => i !== me).map(i => mv(i, nm(i))).join("")}</div><p class="note">If they get their question right, they'll see who voted for them.</p>`;
  else if (need && S.phase === "hitPick") h = `<div class="fuse"><i data-fuse></i></div><h2>Take a heart from…</h2><div class="go">${g.foes.map(i => mv(i, nm(i))).join("")}</div>`;
  else if (S.phase === "pic") h = g.on === me ? (mode === "demo" || mode === "phone" ? `<h2>Your clock is running</h2><form data-f="pic"><label for="pic-in">What is it?<input id="pic-in" maxlength="40" autocomplete="off" autocapitalize="words" enterkeyhint="send"></label><button class="b">Guess</button></form><button class="b q c" data-act="picpass">Pass, −3 seconds</button><p class="note" id="pic-msg" role="status"></p>` : `<h2>Your clock is running</h2><p>Shout it out. Say "pass" to skip for 3 seconds.</p>`) : `<h2>${nm(g.on)} is up</h2><p>${[S.turn, S.chal].includes(me) ? "Get ready. You're next." : "Not a word from you."}</p>`;
  else if (S.phase === "result" && [S.res.lose, S.res.gain].includes(me)) h = `<h2>${S.res.gain === me ? "You won a heart" : S.res.out ? "You're out" : "You lost a heart"}</h2><p>${S.res.out ? "You still get a vote in The Hit List. Use it." : esc(S.res.why)}</p>`;
  else if (S.phase === "over") h = DW.alive(S)[0] === me ? "<h2>You win it all</h2>" : `<h2>${nm(DW.alive(S)[0])} wins</h2>`;
  else if (!on) h = "<h2>You're out</h2><p>Watch the big screen. You still get a vote if The Hit List comes up.</p>";
  else if (S.phase !== "ready" && S.phase !== "spun" && S.chal === me && S.g.cat) h = `<h2>Take them out</h2><p>If ${nm(S.turn)} misses and you don't, they lose a heart.</p>`;
  else if (S.g.game === "purge" || S.phase === "purgeR") h = S.phase === "purgeR" ? `<h2>Eyes on the big screen</h2><p>${S.g.hit.includes(me) ? (p.hearts > 0 ? "You lost a heart." : "You got purged.") : on ? "You survived The Purge." : "The Purge results are up."}</p>` : on ? `<h2>The Purge is coming</h2><p>Get ready to answer on your phone.</p>` : `<h2>Eyes on the big screen</h2><p>The Purge is on.</p>`;
  else h = `<h2>Eyes on the big screen</h2><p>It's ${S.turn === me ? "your" : nm(S.turn) + "'s"} turn.</p>`;
  put(el, `<div class="me">${frame(p.char)}<div>${S.captain === me && mode === "phone" ? "★ " : ""}${nm(me)}${hearts(p.hearts)}</div></div>${h}${mode === "phone" && S.captain === me ? captainBar() : ""}${mode === "demo" ? "" : `<button class="b q" data-act="leave" style="margin-top:auto;align-self:start">Leave</button>`}`);
  if ((S.phase === "hot" || S.phase === "ball") && need && el._f !== S.seq) { el._f = S.seq; el.querySelector("input")?.focus({ preventScroll: true }); }
}
// The captain runs the game from their phone: start, move on, skip a show, add bots, play again, end the game.
function captainBar() {
  const n = NEXT[S.phase], b = (c, t, k = "q") => `<button class="b ${k}" data-cmd="${c}" id="cap-${c}">${t}</button>`;
  let h = S.phase === "lobby" ? b("next", "Start the show", "c") + b("bot", "Add a bot") : S.phase === "over" ? b("again", "Play again", "c") : n ? b("next", typeof n === "function" ? n() : n, "c") : "";
  if (S.phase === "result" && S.res?.over) h += b("overrule", "Count that answer");
  if (S.phase === "intro" || S.phase === "over" && S.final) h += b("skip", "Skip the show");
  return `<div class="capt"><p class="note">Captain</p><div class="go">${h}${S.phase !== "lobby" ? b("end", "End game") : ""}</div></div>`;
}
function remoteView() {
  if (!S) return "<h2>Finding your game…</h2>";
  const g = S.g, n = NEXT[S.phase], a = S.phase === "pic" ? PICS[g.theme].items[g.deck[g.i]].a : g.q?.o ? g.q.o[g.q.a] : S.phase === "ball" ? fmt(g.a) : "";
  return `<div class="me">Host remote, game ${esc(S.code)}</div>${a ? `<p>The answer is</p><h2>${esc(a)}</h2>` : `<h2>${S.phase === "lobby" ? `${S.order.length} players in` : S.phase === "result" ? esc(S.res.why) : `${nm(S.turn)}'s turn`}</h2>`}
  <div class="go">${S.phase === "pic" ? `<p>${nm(g.on)} is up</p><button class="b huge-go" data-cmd="right">Correct</button><button class="b q c" data-cmd="pass">Pass, −3 seconds</button>` : S.phase === "lobby" ? `<button class="b c" data-cmd="next">Start the show</button>` : n ? `<button class="b huge-go" data-cmd="${S.phase === "over" ? "again" : "next"}">${typeof n === "function" ? n() : n}</button>` : "<p>Waiting on the players.</p>"}${S.phase === "result" && S.res.over ? `<button class="b q c" data-cmd="overrule">Count that answer</button>` : ""}</div><button class="b q" data-act="leave" style="margin-top:auto;align-self:start">Close remote</button>`;
}
let table = null, peek = null, myTable = false;
const takenBy = s => s ? s.order.map(i => s.players[i].char).filter(c => c !== GUEST) : [];
function picker() {
  return `<div class="mycard"><div class="frame big">${frame(myLook())}</div><div><label for="j-name">Your name<input id="j-name" maxlength="12" value="${esc(myName)}" autocomplete="off" autocapitalize="words"></label><button type="button" class="b q" data-act="avatar" id="b-avatar">${char ? "Change avatar" : "Make your avatar"}</button></div></div>`;
}
let soloForm = false, joinCode = "";
function joinForm(solo) {
  $("phone")._h = null; soloForm = !!solo; if (solo) pinMode = false;
  put($("phone"), `<h2>Who are you?</h2><form data-f="${solo ? "solo" : "join"}">${solo ? "" : `<label for="j-code">Code from the big screen<input id="j-code" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" style="text-transform:uppercase;letter-spacing:.2em" value="${esc(joinCode)}"></label>`}<div id="grid">${picker()}</div><button class="b">${solo ? "Start solo game" : "Join"}</button><p class="note" role="status">${esc(msg)}</p></form><button class="b q" data-act="leave" style="align-self:start">Back</button>`);
}
// Once the code is in, show which avatars are already taken
function look(code) {
  peek?.(); peek = null; table = null; myTable = false;
  joinCode = code;
}

/* ---------- running the game (projector only) ---------- */
function save(s) {
  if (s === S) return; S = s; if (S.phase === "lobby" || S.phase === "over") {} else ls.set("dw-used", S.used.slice(-170));
  draw(); if (local) return;
  rq = rq.then(() => db.doc(TBL + "/" + s.code).set(s)).catch(() => db.doc(TBL + "/" + s.code).set(s)).catch(() => { $("tag").innerHTML = "<b>Connection trouble</b><span>Phones may be behind. Still trying.</span>"; });
}
const spent = () => (now() - t0) / 1000;
function pickCaptain() { // the first player still at the table runs the game; returns true if it changed
  const c = S.order.find(i => !P(i).bot && seats[i] && !seats[i].gone) || "";
  if (c === (S.captain || "")) return false; const s = DW.clone(S); s.captain = c; save(s); return true;
}
function cmd(c) {
  if (!S || !isProj()) return;
  if (show && (c === "next" || c === "skip")) return endShow();
  if (S.phase === "pic") { if ((c === "right" || c === "pass") && spent() > .35) { (c === "right" ? snd.good : snd.tick)(); save(DW.picture(S, c, spent(), C)); } return; }
  if (c === "again" && S.phase === "over") { const s = DW.clone(S); s.phase = "lobby"; s.seq++; s.turn = s.chal = ""; s.g = {}; s.res = null; s.order.forEach(i => s.players[i].hearts = DW.HEARTS); s.order = s.order.filter(i => local || s.players[i].bot || (seats[i] && !seats[i].gone)); for (const i in s.players) if (!s.order.includes(i)) delete s.players[i]; return save(s); }
  if (c === "overrule" && S.phase === "result") return save(DW.overrule(S));
  if (c !== "next" || !NEXT[S.phase] && S.phase !== "lobby") return;
  if (S.phase === "over" || (S.phase === "lobby" && S.order.length < 2)) return;
  save(DW.advance(S, seats, C, R));
}
function tick() {
  if (!S) return; const g = S.g, t = spent(), pic = S.phase === "pic", total = pic ? g.left[g.on] : S.dur, left = total - t;
  if (total) {
    document.querySelectorAll("[data-fuse]").forEach(e => e.style.width = Math.max(0, 100 * left / total) + "%");
    document.querySelectorAll("[data-sec]").forEach(e => { e.textContent = Math.max(0, Math.ceil(left)); e.classList.toggle("low", left < 4); });
    document.querySelectorAll("[data-clk]").forEach(e => e.textContent = Math.max(0, left).toFixed(left < 10 ? 1 : 0));
  }
  if (!isProj() || dead) return;
  $("room").classList.toggle("sd", !!(sd() && ["finalQ", "finalR"].includes(S.phase)) || S.g?.game === "purge");
  $("room").classList.toggle("won", S.phase === "over" && !!recap());
  if (total) { const gap = Math.max(S.final ? 260 : 330, Math.min(1000, left * 95) * (S.final ? .4 + .2 * Math.min(...DW.alive(S).map(i => P(i).hearts)) : 1)); if (left > 0 && now() - lastBeat > gap) { lastBeat = now(); snd.beat(); } }
  $("danger").className = total && left < (pic ? 8 : 4) && left > 0 ? "on" : "";
  if (!local && !synced) return;
  if (!local && pickCaptain()) return;
  if (S.phase === "lobby" && !local) { let s = S; for (const i in seats) if (!seats[i].gone && !s.kicked.includes(i)) s = isLook(seats[i].char) ? DW.add(s, i, String(seats[i].name || "Player").slice(0, 12), LOOKS.clean(seats[i].char)) : s; if (s !== S) return save(s); }
  if (S.phase === "lobby") return;
  if (pickCaptain()) return;
  for (const i in plans) if (now() > plans[i]) { delete plans[i]; if (i === "pic") { if (pic) return cmd(R() < .86 ? "right" : "pass"); } else seats = { ...seats, [i]: { seq: S.seq, move: DW.bot(S, i, C, R) } }; draw(); }
  if (pic) { const x = seats[g.on]; if (!local && x && x.seq === S.seq && (x.move === "right" || x.move === "pass")) return cmd(x.move); return void (left <= 0 && save(DW.picture(S, "zero", t, C))); }
  if (S.phase === "spun") return void (spinDone && now() - landed > 2000 && save(DW.advance(S, seats, C, R)));
  const need = DW.need(S); if (!need.length) return;
  const wait = (DW.must(S)).filter(i => DW.mv(S, seats, i) === undefined && !(seats[i]?.gone && S.phase !== "ready"));
  if ((!wait.length && t > (S.phase === "hot" || S.phase === "ready" ? .4 : 1.4)) || (S.dur && left < -.9)) save(DW.advance(S, seats, C, R));
}
setInterval(tick, 100);

/* ---------- connecting ---------- */
const stop = () => { peek?.(); peek = null; table = null; myTable = false; unsub.forEach(f => f()); unsub = []; synced = false; };
function watchTable(code, onGone) {
  let first = true;
  unsub.push(db.doc(TBL + "/" + code).onSnapshot(n => {
    if (!n.exists) { if (!n.metadata.fromCache) onGone(); return; }
    if (mode === "proj") { if (first && !n.metadata.fromCache) { first = false; synced = true; if (!S) { S = DW.clone(n.data()); draw(); } } return; }
    S = DW.clone(n.data()); draw();
  }, () => onGone("Lost the connection. Reload to come back.")));
}
function hostTable(code, fresh) {
  stop(); mode = "proj"; local = false; seats = {}; remote = { n: 0 }; let firstR = true;
  ls.set("dw-at", { code, role: "host" });
  const go = () => {
    watchTable(code, () => {});
    unsub.push(db.collection(`${TBL}/${code}/seats`).onSnapshot(n => { const bots = Object.fromEntries(Object.entries(seats).filter(([i]) => S?.players[i]?.bot)); seats = { ...bots }; n.docs.forEach(d => { const x = d.data(); seats[d.id] = { ...x, move: x.move ?? undefined }; }); if (S) draw(); }, () => {}));
    unsub.push(db.doc(`${TBL}/${code}/remote/main`).onSnapshot(n => { const r = n.data() || { n: 0 }; if (firstR) { firstR = false; remote = r; return; } if (r.n !== remote.n) { remote = r; if (S && r.by && r.by === S.captain) captainCmd(r); } }, () => {}));
  };
  if (!fresh) { S = null; draw(); if (FB) db.doc(`${TBL}/${code}/keys/main`).get().then(k => { hostPin = k.data()?.pin || ""; }, () => {}); return go(); }
  S = DW.create(uid, code, now()); S.used = ls.get("dw-used", []); seen = ""; draw();
  if (FB) hostPin = String(1000 + Math.floor(Math.random() * 9000));
  db.doc(TBL + "/" + code).set(S).then(() => FB && db.doc(`${TBL}/${code}/keys/main`).set({ pin: hostPin })).then(go, () => { leave(); say(FB ? "That didn't save. Check the internet and try again." : "That didn't save. You may need to be invited as an Editor."); });
}
function captainCmd(r) { // what the captain's phone asks for
  if (r.cmd === "skip") return show && endShow();
  if (r.cmd === "end") return leave();
  if (r.cmd === "bot") return S.phase === "lobby" && ACT.bot();
  if (r.seq === S.seq) cmd(r.cmd);
}
function sit(code, name, c) {
  stop(); S = null; seen = ""; local = false; me = uid; seats = {}; const n = { name, char: c, seq: -1, move: null, at: now() };
  return db.doc(TBL + "/" + code).get().then(t => {
    if (!t.exists) throw "No game has that code. Check the big screen.";
    if (t.data().host === uid) { mode = "remote"; ls.set("dw-at", { code, role: "remote" }); watchTable(code, gone); return; }
    return db.doc(`${TBL}/${code}/seats/${uid}`).set(n).then(() => { mode = "phone"; seats = { [me]: n }; ls.set("dw-at", { code, role: "phone", name, c }); watchTable(code, gone); }, () => { throw FB ? "That didn't save. Check the internet and try again." : "That didn't save. Ask the host to invite you as an Editor."; });
  });
}
function sitRemote(code, pin) {
  stop(); S = null; seen = ""; local = false; me = uid; seats = {};
  return db.doc(TBL + "/" + code).get().then(t => {
    if (!t.exists) throw "No game has that code. Check the big screen.";
    return db.doc(`${TBL}/${code}/remote/main`).set({ n: 0, cmd: "", seq: -1, pin }).then(() => { mode = "remote"; remotePin = pin; pinMode = false; ls.set("dw-at", { code, role: "remote", pin }); watchTable(code, gone); }, () => { throw "That PIN didn't match. Check the host menu on the big screen."; });
  });
}
const gone = m => { if (mode === "title") return; leave(true); say(m || "That game has closed."); };
function leave(closed) {
  if (!local && S && !closed) {
    if (mode === "proj") db.doc(TBL + "/" + S.code).delete().catch(() => {});
    if (mode === "phone") db.doc(`${TBL}/${S.code}/seats/${me}`).set({ name: P(me)?.name || "", char: 0, gone: true, seq: -1, move: null, at: now() }).catch(() => {});
  }
  showT.forEach(clearTimeout); stopShow?.(); stopShow = null; show = 0; $("show").innerHTML = ""; $("show").className = "";
  stop(); ls.set("dw-at", null); S = null; seen = ""; seats = {}; mode = "title"; local = true; $("danger").className = ""; $("phone")._h = null; draw();
}
function demo() {
  stop(); mode = "demo"; local = true; me = "you"; seats = {}; seen = "";
  let s = DW.create("you", "SOLO", now()); s.used = ls.get("dw-used", []); s = DW.add(s, "you", myName || "You", myLook());
  for (let k = 0; k < 5; k++) s = DW.add(s, "bot" + k, botName(s), LOOKS.random(), true);
  S = null; save(s);
}
function act(v) { // a player's move
  if (!S || !DW.need(S).includes(me) || DW.mv(S, seats, me) !== undefined && (S.phase === "ready" || S.phase === "hot" || S.phase === "ball")) return;
  mine = v; mineSeq = S.seq; const x = { name: P(me).name, char: P(me).char, seq: S.seq, move: v, at: now() }; seats = { ...seats, [me]: x }; draw();
  if (!local) { const code = S.code; sq = sq.then(() => db.doc(`${TBL}/${code}/seats/${me}`).set(x)).catch(() => db.doc(`${TBL}/${code}/seats/${me}`).set(x)).catch(() => {}); }
}
const say = m => { $("net").textContent = m; };
function picSend(v) { // a phone's Picture This answer: the TV reads it from the seat and moves the clock on
  if (!S || S.phase !== "pic" || S.g.on !== me || seats[me]?.seq === S.seq) return;
  const x = { name: P(me).name, char: P(me).char, seq: S.seq, move: v, at: now() }; seats = { ...seats, [me]: x }; const code = S.code;
  sq = sq.then(() => db.doc(`${TBL}/${code}/seats/${me}`).set(x)).catch(() => {});
}

/* ---------- host menus ---------- */
const dlg = $("dlg"), open = h => { dlg.innerHTML = h; if (!dlg.open) dlg.showModal(); };
function playerMenu(i) { open(`<h2>${nm(i)}</h2>${hearts(P(i).hearts)}<label for="d-name">Name<input id="d-name" maxlength="12" value="${nm(i)}"></label><div class="row"><button class="b q" data-host="name" data-i="${esc(i)}">Save name</button><button class="b q" data-host="up" data-i="${esc(i)}">Give a heart</button><button class="b q" data-host="down" data-i="${esc(i)}" ${P(i).hearts ? "" : "disabled"}>Take a heart</button>${S.phase === "lobby" ? `<button class="b" data-host="kick" data-i="${esc(i)}">Remove</button>` : ""}</div><button class="b" data-act="close">Done</button>`); }
function hostDo(k, i) {
  const s = DW.clone(S), p = s.players[i]; if (!p) return;
  if (k === "name") p.name = $("d-name").value.trim().slice(0, 12) || p.name;
  if (k === "up") p.hearts++;
  if (k === "down") { if (p.hearts < 2 && DW.alive(s).length < 3 && S.phase !== "lobby") return; p.hearts--; }
  if (k === "kick") { delete s.players[i]; s.order = s.order.filter(x => x !== i); s.kicked.push(i); }
  S = s; $("stage")._h = null; put($("stage"), stage()); rail(); if (!local) rq = rq.then(() => db.doc(TBL + "/" + s.code).set(s)).catch(() => {});
  if (!$("phone").hidden) phone(); k === "kick" ? dlg.close() : playerMenu(i);
}
// the next few pictures load ahead so nothing flickers on the TV
function preload(g) { const T = PICS[g.theme]; for (let k = 1; k <= 3; k++) { const it = T.items[g.deck[g.i + k]]; if (it) for (const src of T.emo ? it.p.map(f => `pics/emoji/${f}.webp`) : [it.p]) if (!preload[src]) { preload[src] = new Image(); preload[src].src = src; } } return ""; }
function menu() { open(`<h2>${local ? "Menu" : "TV menu"}</h2><p>${local ? "Space or Enter moves the game on." : `The captain runs the game from their phone. Game code <strong>${esc(S.code)}</strong>.`}</p><div class="row"><button class="b q" data-act="mute">${quiet ? "Turn sound on" : "Turn sound off"}</button><button class="b q" data-act="full">Full screen</button>${local ? `<button class="b q" data-act="peek">Try a mini game</button>` : ""}<button class="b" data-act="leave">End this game</button></div><button class="b q" data-act="close">Back to the game</button><p class="note">Flag artwork from flag-icons (MIT). Emoji from Twemoji by X Corp. (CC-BY 4.0). State outlines from us-atlas (ISC), based on US Census Bureau data.</p>`); }
function bookView(note = "") { open(`<h2>Question book</h2><p>One per line. Your questions replace the built-in ones for that category once it has five or more.</p><p>Category | Question | Right answer | Wrong | Wrong</p><label for="bk">Your questions<textarea id="bk" spellcheck="true" placeholder="Wise Guys | Who still owes everyone for dinner? | … | … | …">${esc(book)}</textarea></label><p role="status">${esc(note || DW.CATS.map(c => `${c.name}: ${parse(book).ok[c.id]?.length || 0}`).join(", "))}</p><div class="row"><button class="b" data-act="savebook">Save questions</button><button class="b q" data-act="close">Close</button></div>`); }
function parse(t) {
  const ok = {}, bad = [], key = x => x.toLowerCase().replace(/[^a-z]/g, "");
  t.split("\n").forEach((l, n) => { if (!l.trim()) return; const [k, ...q] = l.split("|").map(x => x.trim()), c = DW.CATS.find(c => key(c.name) === key(k) || c.id === key(k) || (c.id === "geo" && ["geography", "history"].includes(key(k)))); if (!c || q.length < 4 || q.slice(0, 4).some(x => !x) || new Set(q.slice(1, 4)).size < 3) bad.push(n + 1); else (ok[c.id] = ok[c.id] || []).push(q.slice(0, 4)); });
  return { ok, bad };
}
function useBook(t) { book = t; const { ok } = parse(t); for (const c of DW.CATS) C.q[c.id] = ok[c.id]?.length >= 5 ? ok[c.id] : BASE[c.id]; }

/* ---------- events ---------- */
const ACT = {
  host() { if (!uid || !canWrite) return say(uid ? "You can watch but not host. Ask the owner to invite you as an Editor." : "Hosting needs you to be signed in to Claude. Solo play works anywhere."); hostTable([...Array(4)].map(() => "ABCDEFGHJKLMNPQRSTUVWXYZ"[Math.floor(R() * 24)]).join(""), true); },
  repick() { const c = S.code; leave(true); mode = "join"; msg = ""; draw(); joinForm(); $("j-code").value = c; look(c); },
  join() { mode = "join"; pinMode = false; msg = uid ? "" : FB ? "Still connecting. Give it a second." : "Joining needs you to be signed in to Claude."; draw(); joinForm(); },
  demo() { mode = "join"; msg = "You'll play against five bots."; draw(); joinForm(true); }, leave: () => { dlg.open && dlg.close(); leave(); }, menu, book: () => bookView(), close: () => dlg.close(),
  mute() { quiet = !quiet; menu(); }, full() { if (dlg.open) dlg.close(); const d = document, e = d.documentElement; (fullNow() ? (d.exitFullscreen || d.webkitExitFullscreen).call(d) : (e.requestFullscreen || e.webkitRequestFullscreen).call(e))?.catch?.(() => {}); },
  bot() { save(DW.add(S, "bot" + now(), botName(S), LOOKS.random(), true)); },
  avatar() { // open the avatar creator in place of the join form
    const solo = soloForm; myName = $("j-name")?.value.trim() || myName; joinCode = $("j-code")?.value.trim().toUpperCase() || joinCode; editing = true; $("phone")._h = null;
    CREATOR.open($("phone"), myLook(), (a, n) => { char = a; if (n) myName = n; ls.set("dw-look", a); ls.set("dw-name", myName); editing = false; $("phone").onclick = null; joinForm(solo); }, myName);
  },
  picpass() { if (S?.phase === "pic" && S.g.on === me) mode === "phone" ? picSend("pass") : cmd("pass"); },
  peek() { open(`<h2>Try a mini game</h2><p>Jumps straight to one, with you in it. Solo games only.</p><div class="row">${DW.MINIS.map(m => `<button class="b q try" data-act="try" data-g="${m.id}">${icon(m.id)}${esc(m.name)}</button>`).join("")}</div><p>Or Picture This in one category:</p><div class="row">${PICS.map((p, i) => `<button class="b q try" data-act="try" data-g="pic" data-pt="${i}">${esc(p.name)}</button>`).join("")}</div><div class="row"><button class="b q try" data-act="try" data-g="purge">The Purge</button><button class="b q try" data-act="try" data-g="final">The Final Duel</button></div><button class="b" data-act="close">Back to the game</button>`); },
  try(b) { // solo only: put the player in the hot seat and start that mini game
    let s = DW.clone(S); if (s.phase === "lobby" || s.phase === "over") s = DW.advance({ ...s, phase: "lobby" }, {}, C, R);
    s.order.forEach(i => { if (s.players[i].hearts < 1) s.players[i].hearts = 1; });
    if (b.dataset.g === "final") { s.order.filter(i => i !== me).slice(1).forEach(i => s.players[i].hearts = 0); s.turn = me; s = DW.final(s); s.seq++; dlg.close(); return save(s); }
    if (b.dataset.g === "purge") { s.next = me; s.turn = s.chal = ""; s.res = null; s.g = { game: "purge" }; s.phase = "intro"; s.seq++; dlg.close(); return save(s); }
    if (b.dataset.pt) s.picDone = PICS.map((_, i) => i).filter(i => i !== +b.dataset.pt); /* only the chosen category is left to offer */
    s.turn = me; s.chal = s.order.find(i => i !== me); s.res = null; s.g = { game: b.dataset.g }; s.mini = true; s.phase = "intro"; s.dur = 0; s.seq++; dlg.close(); save(s);
  },
  hostpin() { pinMode = !pinMode; put($("grid"), picker()); if ($("j-tap")) $("j-tap").hidden = pinMode; if (pinMode) $("j-pin")?.focus(); },
  savebook() { const t = $("bk").value, { bad } = parse(t); useBook(t); /* web version: the first device to save the book becomes its editor */ if (db && uid) db.doc("book/main").set({ text: t }).catch(e => FB ? db.doc("admin/main").set({ owners: [uid] }).then(() => db.doc("book/main").set({ text: t })) : Promise.reject(e)).then(() => bookView(bad.length ? `Saved. These lines need fixing: ${bad.join(", ")}` : ""), () => bookView(FB ? "That didn't save. Only the device that first saved the book can change it. Copy your text before closing." : "That didn't save. Copy your text before closing.")); else { ls.set("dw-book", t); bookView(bad.length ? `These lines need fixing: ${bad.join(", ")}` : "Saved in this browser."); } }
};
document.addEventListener("click", e => {
  wake(); const b = e.target.closest("button"); if (!b || b.disabled) return; const d = b.dataset;
  if (d.mv !== undefined) return act(JSON.parse(d.mv));
  if (d.char) { char = d.char === GUEST ? GUEST : +d.char; document.querySelectorAll("[data-char]").forEach(x => { x.className = x === b ? "sel" : ""; x.setAttribute("aria-pressed", x === b); }); return; }
  if (d.cmd) { if (!S) return; if (d.cmd === "end" && !confirm("End the game for everyone?")) return; remote = { n: (remote.n || 0) + now() % 1e9, cmd: d.cmd, seq: S.seq, by: me }; sq = sq.then(() => db.doc(`${TBL}/${S.code}/remote/main`).set(remote)).catch(() => {}); return; }
  if (d.p) return playerMenu(d.p);
  if (d.host) return hostDo(d.host, d.i);
  if (d.act) (ACT[d.act] || (() => cmd(d.act)))(b);
});
document.addEventListener("input", e => { if (e.target.id === "j-code") look(e.target.value.trim().toUpperCase()); });
document.addEventListener("submit", e => {
  e.preventDefault(); const f = e.target.dataset.f, v = (e.target.querySelector("input")?.value || "").trim();
  if (f === "solo") { myName = $("j-name")?.value.trim() || myName; if (!char) { char = myLook(); ls.set("dw-look", char); } ls.set("dw-name", myName); return demo(); }
  if (f === "hot" && v) act(v);
  if (f === "pic" && v && S?.phase === "pic" && S.g.on === me) { // solo Picture This: the game checks typed guesses itself
    const it = PICS[S.g.theme].items[S.g.deck[S.g.i]], inp = e.target.querySelector("input"), st = $("pic-msg");
    if (DW.match({ a: [[it.a, ...(it.alt || [])]] }, v) === 0) { inp.value = ""; mode === "phone" ? picSend("right") : cmd("right"); } else { inp.value = ""; snd.tick(); if (st) st.textContent = `Not "${v}". Keep going.`; }
  }
  if (f === "ball") { const n = parseFloat(v.replace(/[, ]/g, "")); if (isFinite(n)) act(n); }
  if (f === "join") {
    const code = v.toUpperCase(), name = ($("j-name")?.value || "").trim().slice(0, 12), st = e.target.querySelector("[role=status]");
    if (!uid) return void (st.textContent = FB ? "Still connecting. Try again in a moment." : "Joining needs you to be signed in to Claude."); if (!/^[A-Z]{4}$/.test(code)) return void (st.textContent = "The code is four letters.");
    if (pinMode) { const pin = ($("j-pin")?.value || "").trim(); if (!/^\d{4}$/.test(pin)) return void (st.textContent = "The PIN is four numbers."); st.textContent = "Connecting…"; return void sitRemote(code, pin).then(draw, m => { mode = "join"; st.textContent = typeof m === "string" ? m : "That didn't work. Try again."; }); } if (!name) return void (st.textContent = "Type your name."); if (!char) return void (st.textContent = "Make your avatar first.");
    myName = name; ls.set("dw-name", name); ls.set("dw-look", char); st.textContent = "Joining…"; sit(code, name, char).then(draw, m => { mode = "join"; st.textContent = typeof m === "string" ? m : FB ? "That didn't work. Check the internet and try again." : "That didn't work. Try again."; });
  }
});
document.addEventListener("keydown", e => {
  if (!isProj() || !S || dlg.open || e.repeat || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  if (S.phase === "pic") { if (mode !== "demo") { if (e.key === "c" || e.key === "C") cmd("right"); if (e.key === "p" || e.key === "P") cmd("pass"); } return; }
  if ((e.key === " " || e.key === "Enter") && e.target.tagName !== "BUTTON") { e.preventDefault(); cmd(S.phase === "over" ? "again" : "next"); }
});

/* ---------- start ---------- */
char = ls.get("dw-look", null); if (!isLook(char)) char = null; else char = LOOKS.clean(char);
{ const n = [0, 1, 2, 3, 4, 5], [a, , b] = $("pair").children; a.className = b.className = "wheel";
  const r = (k => () => (k = (k * 16807) % 2147483647) / 2147483647)(7); a.innerHTML = wheel(n.map(i => ({ label: BOTS[i * 3], char: LOOKS.random(r), color: wc(i, 6) }))); b.innerHTML = wheel(wheelItems("trivia", DW.slices({ order: ["a", "b", "c"], players: { a: { hearts: 1 }, b: { hearts: 1 }, c: { hearts: 1 } } }))); }
function boot(d) { if (d?.S && d.demo) { mode = "demo"; me = "you"; S = d.S; seats = d.seats || {}; } draw(); }
const hot = window.claude?.hot; hot?.snapshot?.(() => mode === "demo" ? { demo: 1, S, seats } : {}); draw(); if (hot?.ready) hot.ready(boot); else boot(hot?.data);
(async () => {
  if (FB) { // web version: Firebase, with a silent anonymous sign-in on every device
    try {
      firebase.initializeApp(self.FIREBASE_CONFIG); const fs = firebase.firestore(); fs.settings({ ignoreUndefinedProperties: true, merge: true });
      const a = firebase.auth(); await a.setPersistence(/[?&]guest\b/.test(location.search) ? firebase.auth.Auth.Persistence.NONE : firebase.auth.Auth.Persistence.LOCAL).catch(() => {}); /* ?guest gives this tab its own identity, for testing several phones in one browser */
      const cur = await new Promise(res => { const off = a.onAuthStateChanged(x => { off(); res(x); }); });
      uid = (cur || (await a.signInAnonymously()).user).uid; db = fs; canWrite = true;
    } catch (e) { return say(`Couldn't reach the game server. Check the internet and reload. (${String(e?.code || e?.message || e).slice(0, 80)})`); }
    say("Put this screen on the TV, or join a game from your phone.");
  } else {
  let d = null, u = null; try { [d, u] = await Promise.all([window.claude?.use?.("db"), window.claude?.use?.("user")]); } catch {}
  uid = d && u ? await u.id() : null; if (!uid) return say("Solo play works here. Hosting and joining need you to be signed in.");
  db = d; canWrite = await u.can("data.write") !== false; say(canWrite ? "Put this screen on the projector and host, or join from your phone." : "To play, ask the owner to invite you as an Editor.");
  }
  const at = ls.get("dw-at", null); if (!at || mode !== "title") return;
  const t = await db.doc(TBL + "/" + at.code).get().catch(() => null); if (!t?.exists || now() - t.data().createdAt > 12 * 36e5) return ls.set("dw-at", null); if (mode !== "title") return;
  if (at.role === "host" && t.data().host === uid) hostTable(at.code, false); else if (at.role === "phone") sit(at.code, at.name || "Player", at.c || 0).then(draw, () => leave(true));
})();
}
