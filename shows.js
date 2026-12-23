// Short animations that play on the projector before a mini game's title card.
// Each scene is drawn on a 1600 x 900 stage and moved frame by frame by its play function.
self.SHOWS = (() => {
  const { esc, portrait, tint } = ART, K = "#14141c", LF = `font-family="'Lilita One',Impact,sans-serif"`, RF = `font-family="Rubik,sans-serif" font-weight="800"`;
  const at = (c, x, y, w, bare) => portrait(c, bare).replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" height="${w * 1.2}" `);
  const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647; // same crowd every time
  const f1 = v => v.toFixed(1);
  // a darker team colour where the avatar's background is too light to read on white
  const deep = hex => { const n = parseInt(hex.slice(1, 7), 16), c = [n >> 16, n >> 8 & 255, n & 255], l = (.3 * c[0] + .59 * c[1] + .11 * c[2]) / 255; return l < .55 ? hex : "#" + c.map(v => Math.round(v * .6).toString(16).padStart(2, "0")).join(""); };
  const ball = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#bfc3cc" stroke-width="${r * .1}"/><path d="M${x - r * .55} ${y - r * .8}Q${x - r * .15} ${y} ${x - r * .55} ${y + r * .8}M${x + r * .55} ${y - r * .8}Q${x + r * .15} ${y} ${x + r * .55} ${y + r * .8}" stroke="#e0302a" stroke-width="${r * .17}" fill="none"/>`;

  function board(o) {
    const fs = Math.min(58, 262 / (Math.max(3, o.name.length) * .62)), bulbs = [];
    for (let x = 578; x <= 1022; x += 37) bulbs.push(`<circle class="bp-b${bulbs.length % 2}" cx="${x}" cy="31" r="6" fill="#ffd400"/><circle class="bp-b${(bulbs.length + 1) % 2}" cx="${x}" cy="239" r="6" fill="#ffd400"/>`);
    return `<rect x="560" y="18" width="480" height="234" rx="16" fill="${K}"/>${bulbs.join("")}<rect x="578" y="44" width="444" height="182" rx="8" fill="#0b1240"/>${at(o.bat, 592, 50, 142)}
      <text x="752" y="84" ${RF} font-size="22" fill="#ffd400">NOW BATTING</text><text x="750" y="${84 + fs * .95}" ${LF} font-size="${f1(fs)}" fill="#fff">${esc(o.name.toUpperCase())}</text><text x="752" y="186" ${RF} font-size="18" fill="#8fa6ff">PITCHING</text><text x="752" y="214" ${LF} font-size="27" fill="#fff">${esc(o.pname.toUpperCase())}</text>`;
  }
  function stadium() {
    const r = rnd(11), shirts = ["#e01a2b", "#ffd400", "#fff", "#0b78d0", "#14141c", "#0a8a45", "#d11a78", "#ff7a1a"], skins = ["#f1bd9c", "#e0a77f", "#c98f64", "#8d5a3c", "#f4c9ad"], fans = [], flash = [], stars = [];
    for (let row = 0; row < 7; row++) for (let x = -400; x < 2000; x += 21) { const cx = x + r() * 8 + (row % 2) * 10, y = 300 + row * 17 + r() * 3; fans.push(`<circle cx="${f1(cx)}" cy="${f1(y + 10)}" r="9.500" fill="${shirts[r() * 8 | 0]}"/><circle cx="${f1(cx)}" cy="${f1(y)}" r="6.500" fill="${skins[r() * 5 | 0]}"/>`); if (r() < .07) flash.push(`<circle class="bp-flash" style="animation-delay:${f1(5.2 + r() * 3.2)}s;animation-duration:${f1(.9 + r() * .9)}s" cx="${f1(cx)}" cy="${f1(y)}" r="7" fill="#fff"/>`); }
    for (let i = 0; i < 150; i++) stars.push(`<circle cx="${f1(r() * 2400 - 400)}" cy="${f1(r() * 1170 - 900)}" r="${f1(1 + r() * 1.8)}" fill="#fff" opacity="${f1(.35 + r() * .55)}"/>`);
    const tower = x => `<circle cx="${x}" cy="86" r="200" fill="url(#bpGlow)"/><path d="M${x - 8} 120H${x + 8}V300H${x - 8}Z" fill="#232857"/><rect x="${x - 84}" y="46" width="168" height="80" rx="8" fill="#232857"/>${[0, 1, 2].map(j => [0, 1, 2, 3, 4, 5].map(i => `<circle cx="${x - 65 + i * 26}" cy="${62 + j * 24}" r="9" fill="#fffbe0"/>`).join("")).join("")}`;
    return `<rect x="-400" y="-900" width="2400" height="1800" fill="url(#bpSky)"/>${stars.join("")}${tower(110)}${tower(1490)}
      <path d="M-400 280Q800 236 2000 280V430H-400Z" fill="#161b45"/>${fans.join("")}${flash.join("")}<path d="M-400 416H2000V470H-400Z" fill="#0f5c35"/><path d="M-400 412H2000V421H-400Z" fill="#ffd400"/><text x="250" y="458" ${LF} font-size="32" fill="#fff">405</text><text x="1310" y="458" ${LF} font-size="32" fill="#fff">380</text>
      <rect x="-400" y="470" width="2400" height="600" fill="url(#bpGrass)"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="-400" y="${470 + i * 54}" width="2400" height="27" fill="#ffffff0c"/>`).join("")}
      <ellipse cx="350" cy="660" rx="210" ry="36" fill="#c8864e"/><ellipse cx="350" cy="652" rx="110" ry="17" fill="#d6996a"/><rect x="330" y="645" width="40" height="7" rx="2" fill="#fff"/>
      <ellipse cx="1180" cy="880" rx="440" ry="54" fill="#c8864e"/><path d="M930 896L965 858H1170L1200 896" stroke="#fff" stroke-opacity=".75" stroke-width="5" fill="none"/><path d="M1018 866H1090L1097 876L1054 889L1011 876Z" fill="#fff"/>`;
  }

  /* ---------- players: a jointed body with the avatar's head on top ---------- */
  // Local units: x points the way the player faces, y down, 0 is the ground. Angles: 0 down, 90 forward, 180 up.
  const rad = d => d * Math.PI / 180, add = (a, b) => [a[0] + b[0], a[1] + b[1]], mul = (a, s) => [a[0] * s, a[1] * s], mix = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  const V = (d, l) => [Math.sin(rad(d)) * l, Math.cos(rad(d)) * l], LEN = { th: 104, sh: 100, ua: 64, fa: 60 };
  const shade = (hex, f) => { const n = parseInt(hex.slice(1, 7), 16); return "#" + [n >> 16, n >> 8 & 255, n & 255].map(v => Math.round(v * f).toString(16).padStart(2, "0")).join(""); };
  // two bones from A towards C; pick chooses which way the middle joint bends
  function ik(A, C, l1, l2, pick) {
    const dx = C[0] - A[0], dy = C[1] - A[1], e = Math.hypot(dx, dy) || .01, d = Math.min(Math.max(e, Math.abs(l1 - l2) + .5), l1 + l2 - .5);
    const base = Math.atan2(dy, dx), a = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
    const J = pick([A[0] + Math.cos(base + a) * l1, A[1] + Math.sin(base + a) * l1], [A[0] + Math.cos(base - a) * l1, A[1] + Math.sin(base - a) * l1]);
    const g = Math.hypot(C[0] - J[0], C[1] - J[1]) || .01; return [J, [J[0] + (C[0] - J[0]) / g * l2, J[1] + (C[1] - J[1]) / g * l2]];
  }
  const fwd = (a, b) => a[0] > b[0] ? a : b, low = (a, b) => a[1] > b[1] ? a : b, back = (a, b) => a[0] < b[0] ? a : b, high = (a, b) => a[1] < b[1] ? a : b, PICK = { fwd, low, back, high };
  function capsule(A, B, r1, r2) {
    const d = Math.hypot(B[0] - A[0], B[1] - A[1]) || .01, n = [-(B[1] - A[1]) / d, (B[0] - A[0]) / d], P = (p, r, s) => f1(p[0] + n[0] * r * s) + " " + f1(p[1] + n[1] * r * s);
    return `M${P(A, r1, 1)}L${P(B, r2, 1)}A${f1(r2)} ${f1(r2)} 0 0 0 ${P(B, r2, -1)}L${P(A, r1, -1)}A${f1(r1)} ${f1(r1)} 0 0 0 ${P(A, r1, 1)}Z`;
  }
  const SHOE = `<path d="M-14 -9Q2 -16 24 -8Q36 -2 32 7H-16Q-22 -2 -14 -9Z" fill="${K}"/><path d="M-16 4H31" stroke="#fff" stroke-width="2.600"/>`;
  // far limbs are drawn behind the body and a shade darker; slot holds a bat or glove drawn before the head
  // farFront: both arms go in front of the body, and under the head (a batter: hands by the back ear, front arm under the chin)
  function figure(id, c, team, suit, gloves, slot = "", extra = "", farFront = false) {
    const { skin } = tint(c), e = (n, fill) => `<path id="${id}${n}" fill="${fill}"/>`, d = h => shade(h, .8);
    const leg = (i, s) => `${e("sk" + i, s(team))}<g id="${id}f${i}">${SHOE}</g>${e("lt" + i, s(suit))}${e("lk" + i, s(suit))}`;
    const arm = (i, s) => `${e("au" + i, s(skin))}${e("al" + i, s(skin))}${e("as" + i, s(team))}<circle id="${id}h${i}" fill="${gloves ? s(team) : s(skin)}"/>`;
    return `<g>${farFront ? "" : arm(0, d)}${leg(0, d)}${e("to", suit)}<path id="${id}pi" fill="none" stroke="${team}"/><circle id="${id}hp" fill="${suit}"/>${leg(1, h => h)}<path id="${id}be" stroke="${K}" fill="none" stroke-linecap="round"/>${slot}${farFront ? arm(0, d) + arm(1, h => h) : ""}
      <g id="${id}hd">${portrait(c, true).replace("<svg ", '<svg x="-70" y="-129" width="140" height="168" ')}</g>${farFront ? "" : arm(1, h => h)}${extra}</g>`;
  }
  // where every joint is for a pose q: { p pelvis, lean, ba/fa ankles, ft foot angles, arms [far, near] as {ik:[x,y]} or {fk:[upper, fore]} from the shoulder,
  // sh: how far each shoulder sits towards the front of the chest, bend: which way each elbow points ("low", "high", "fwd" or "back") }
  function solve(q) {
    const u = [Math.sin(rad(q.lean)), -Math.cos(rad(q.lean))], n = [-u[1], u[0]], P = q.p, S = add(P, mul(u, 135)), N = add(P, mul(u, 150));
    const legs = [q.ba, q.fa].map(A => { const [K, F] = ik(P, A, LEN.th, LEN.sh, fwd); return { K, A: F, M: mix(K, F, .32) }; });
    const arms = q.arms.map((a, i) => { const Sh = add(S, mul(n, (q.sh || [0, 0])[i])); if (a.fk) { const E = add(Sh, V(a.fk[0], LEN.ua)); return { Sh, E, H: add(E, V(a.fk[1], LEN.fa)) }; } const [E, H] = ik(Sh, add(S, a.ik), LEN.ua, LEN.fa, PICK[(q.bend || [])[i]] || low); return { Sh, E, H }; });
    return { u, n, P, S, N, legs, arms };
  }
  function draw(F, q) {
    const s = solve(q), k = F.k, W = p => [F.x + k * F.dir * p[0], F.y + k * p[1]], Wt = p => W(p).map(f1).join(" "), set = (n, a, v) => F.el(n).setAttribute(a, v), { u, n, P, S, N } = s;
    s.legs.forEach((l, i) => { set("sk" + i, "d", capsule(W(l.M), W(l.A), 15 * k, 12 * k)); set("lt" + i, "d", capsule(W(P), W(l.K), 22 * k, 17 * k)); set("lk" + i, "d", capsule(W(l.K), W(l.M), 17 * k, 15.500 * k)); set("f" + i, "transform", `translate(${Wt(add(l.A, [0, 10]))}) scale(${f1(k * F.dir * 1.1)} ${f1(k * 1.1)}) rotate(${(q.ft || [0, 0])[i]})`); });
    s.arms.forEach((a, i) => { set("au" + i, "d", capsule(W(a.Sh), W(a.E), 12.500 * k, 10.500 * k)); set("al" + i, "d", capsule(W(a.E), W(a.H), 10 * k, 8.500 * k)); set("as" + i, "d", capsule(W(a.Sh), W(mix(a.Sh, a.E, .5)), 16 * k, 14 * k)); const h = W(a.H); set("h" + i, "cx", f1(h[0])); set("h" + i, "cy", f1(h[1])); set("h" + i, "r", f1(11 * k)); });
    const at = (a, b) => add(add(P, mul(u, a)), mul(n, b));
    set("to", "d", `M${Wt(at(0, 28))}Q${Wt(at(78, 46))} ${Wt(at(135, 30))}Q${Wt(at(161, 0))} ${Wt(at(135, -32))}Q${Wt(at(72, -36))} ${Wt(at(0, -31))}Z`);
    set("pi", "d", `M${Wt(at(12, 28))}Q${Wt(at(78, 44))} ${Wt(at(133, 28))}`); set("pi", "stroke-width", f1(4 * k));
    const hp = W(P); set("hp", "cx", f1(hp[0])); set("hp", "cy", f1(hp[1])); set("hp", "r", f1(30 * k));
    set("be", "d", `M${Wt(at(11, -31))}L${Wt(at(11, 28))}`); set("be", "stroke-width", f1(10 * k));
    set("hd", "transform", `translate(${Wt(N)}) rotate(${f1(F.dir * (q.lean * .4 + (q.tilt || 0)))}) scale(${k})`);
    return { s, W };
  }

  /* ---------- timing ---------- */
  const ease = { io: x => x < .5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2, i: x => x * x * x, o: x => 1 - (1 - x) ** 3, l: x => x };
  // keys: [time, value, easing to the next key]; values are numbers or [x, y]
  const track = keys => t => {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const [t0, v0, e = "io"] = keys[i - 1], [t1, v1] = keys[i], f = ease[e]((t - t0) / (t1 - t0)); return Array.isArray(v0) ? v0.map((v, j) => v + (v1[j] - v) * f) : v0 + (v1 - v0) * f; }
    return keys[keys.length - 1][1];
  };
  // Ballpark, in seconds: pitcher close-up to 1.6, batter close-up to 3.2, windup from 3.6, release 4.62, contact 5.15,
  // the ball leaves the park at 6.9, the camera pans up into the fireworks, and BALLPARK lands at 7.8
  const T = { cut1: 1.6, cut2: 3.2, release: 4.62, contact: 5.15, flip: 5.9, land: 6.9, pan: 7, title: 7.8 };
  const FW = [[270, 95, "#ffd400", 6.9, 125], [150, 210, "#ff4b5c", 7.15, 95], [1360, 120, "#7fd4ff", 7.3, 120], [420, -330, "#ff4b5c", 7.55, 140], [1180, -400, "#7fd4ff", 7.75, 150], [800, -560, "#ffd400", 7.95, 170], [230, -520, "#9dff8a", 8.25, 120], [1400, -580, "#ff7ad9", 8.45, 130], [640, -180, "#fff", 8.7, 110]];
  const P_ = { p: track([[0, [0, -192]], [3.6, [0, -192]], [4.08, [-6, -202]], [4.45, [62, -166], "o"], [4.62, [66, -164]], [5, [80, -172]], [5.8, [62, -186]]]),
    lean: track([[0, -2], [3.6, -2], [4.08, -9], [4.45, 6, "i"], [4.62, 20, "o"], [5, 30], [5.8, 14]]),
    fa: track([[0, [42, -18]], [3.6, [42, -18]], [4.08, [16, -150]], [4.45, [170, -18], "o"]]), ff: track([[0, 0], [3.6, 0], [4.08, 35], [4.4, -4], [4.5, 0]]),
    ba: track([[0, [-44, -18]], [4.62, [-44, -18]], [5, [30, -56]], [5.35, [72, -18]]]),
    a1: track([[0, 20], [3.6, 20], [4.08, 28], [4.45, -110, "i"], [4.62, -210, "o"], [5, -318], [5.8, -345]]), a2: track([[0, 150], [3.6, 150], [4.08, 158], [4.45, 180, "i"], [4.62, 120, "o"], [5, 30], [5.8, 8]]),
    glove: track([[0, [50, 14]], [3.6, [50, 14]], [4.08, [44, 4]], [4.45, [100, -14]], [4.62, [70, 10]], [5, [30, 34]], [5.8, [38, 26]]]), tilt: track([[0, 0], [5.3, 0], [5.9, -14]]) };
  function pitcherPose(t) {
    const idle = t < 3.6 ? Math.sin(t * 2.6) : 0;
    return { p: P_.p(t), lean: P_.lean(t) + idle * 1.5, ba: P_.ba(t), fa: P_.fa(t), ft: [0, P_.ff(t)], tilt: P_.tilt(t) + idle * 3, arms: [{ ik: P_.glove(t) }, { fk: [P_.a1(t), P_.a2(t)] }] };
  }
  const B_ = { p: track([[0, [0, -185]], [4.4, [0, -185]], [4.85, [-10, -182]], [5.15, [25, -178], "o"], [5.45, [30, -182]], [6.5, [20, -190]]]),
    lean: track([[0, 14], [4.4, 14], [4.85, 16, "i"], [5.15, 4, "o"], [5.45, -6], [6.5, 2]]), fa: track([[0, [92, -18]], [4.4, [92, -18]], [4.7, [80, -40]], [4.98, [114, -18], "o"]]),
    hands: track([[0, [72, -40]], [4.4, [72, -40]], [4.85, [60, -46], "i"], [5.02, [26, 30], "l"], [5.15, [44, 60], "o"], [5.45, [56, -46]], [5.9, [50, -40]]]),
    bat: track([[0, -138], [4.4, -138], [4.85, -150, "i"], [5.02, -20, "l"], [5.15, 90, "o"], [5.45, 165], [5.9, 175]]), tilt: track([[0, 0], [5.25, 0], [5.6, -12]]),
    up: track([[5.9, 0], [6.35, 1]]) };
  const fsOf = th => 1 - .6 * Math.max(0, Math.cos(rad(th))); // the bat looks shorter when it points at the camera
  function batterPose(t) {
    const w = t < 3.4 ? 1 : Math.max(0, 1 - (t - 3.4) / .4), hands = add(B_.hands(t), [4 * Math.sin(t * 5) * w, 3 * Math.cos(t * 5) * w]), th = B_.bat(t) + 9 * Math.sin(t * 5.5) * w, up = B_.up(t);
    let far = add(hands, V(th, -9)), near = add(hands, V(th, 9)); if (up) { far = mix(far, [30, -150], up); near = mix(near, [10, 108], up); }
    const hop = t > 6.4 ? Math.abs(Math.sin((t - 6.4) * 7)) * 7 : 0, p = add(B_.p(t), [0, 2.5 * Math.sin(t * 6) * w - hop]);
    // hands up beside his head on the pitcher's side, the near arm across his chest from the far shoulder with its elbow down,
    // the other elbow raised and pointing out; the bat angles up behind his head
    return { p, lean: B_.lean(t), ba: [-82, -18], fa: B_.fa(t), tilt: B_.tilt(t), hands, th, sh: [12, -12], bend: [t < 4.95 ? "high" : "low", "low"], arms: [{ ik: near }, { ik: far }] };
  }
  const BAT = `<path d="M-4.500 -14L-5.500 70Q-13 150 -12.500 210Q-12 225 0 225Q12 225 12.500 210Q13 150 5.500 70L4.500 -14Z" fill="#c98d4c"/><ellipse cy="-17" rx="8.500" ry="4.500" fill="#7a4a1e"/><path d="M5 110Q8 160 7 205" stroke="#e7b77d" stroke-width="3.500" fill="none" stroke-linecap="round"/>`;
  const GLOVE = `<path d="M-16 -6Q-21 -27 -2 -29Q19 -31 23 -12Q27 7 10 17Q-11 23 -16 -6Z" fill="#8a4b22"/><path d="M-8 -20Q-12 -2 2 10M6 -24Q4 -6 16 4" stroke="#5c2f12" stroke-width="2.600" fill="none" stroke-linecap="round"/>`;
  const SWEET = 160;
  // world position of the batter's sweet spot, and the pitcher's throwing hand, at time t
  const PF = { x: 330, y: 645, k: .55, dir: 1 }, BF = { x: 1290, y: 862, k: 1, dir: -1 }, Wf = (F, p) => [F.x + F.k * F.dir * p[0], F.y + F.k * p[1]];
  const sweetAt = t => { const q = batterPose(t), s = solve(q); return Wf(BF, add(add(s.S, q.hands), V(q.th, SWEET))); };
  const releaseAt = t => { const q = pitcherPose(t), s = solve(q); return Wf(PF, add(s.arms[1].H, V(q.arms[1].fk[1], 9))); };

  const fwMark = (id, col, r) => `<g id="${id}" opacity="0">${[...Array(16)].map((_, i) => { const a = i * Math.PI / 8, c = Math.cos(a), s = Math.sin(a); return `<path d="M${f1(c * r * .25)} ${f1(s * r * .25)}L${f1(c * r)} ${f1(s * r)}" stroke="${col}" stroke-width="${f1(r / 13)}" stroke-linecap="round"/><circle cx="${f1(c * r * 1.13)}" cy="${f1(s * r * 1.13)}" r="${f1(r / 15)}" fill="#fff"/>`; }).join("")}</g>`;

  // Ballpark: a close-up of the pitcher (picked at random), then the batter (whoever's turn it is),
  // then the wide shot as the batter hits a home run, then up into the sky for the name. About 10 seconds; run it with play().
  // o: { bat, pitch } avatars, { name, pname } names, fit "slice" (fill) or "meet" (show it all)
  function ballpark(o) {
    const tp = deep(tint(o.pitch).team), tb = deep(tint(o.bat).team);
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid ${o.fit}" aria-hidden="true"><defs><linearGradient id="bpSky" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="#050828"/><stop offset=".66" stop-color="#1d2f8f"/></linearGradient><linearGradient id="bpGrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a9147"/><stop offset="1" stop-color="#1b6e33"/></linearGradient><radialGradient id="bpGlow"><stop offset="0" stop-color="#fffbe0" stop-opacity=".5"/><stop offset="1" stop-color="#fffbe0" stop-opacity="0"/></radialGradient></defs>
      <g id="bpCam">${stadium()}${board(o)}<path id="bpTrail" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/>
      <g id="bpP">${figure("bpP-", o.pitch, tp, "#cdd2dc", false, "", `<g id="bpPglove">${GLOVE}</g><g id="bpPball">${ball(0, 0, 10)}</g>`)}</g>
      <g id="bpPitch" opacity="0">${ball(0, 0, 11)}</g>
      <g id="bpB">${figure("bpB-", o.bat, tb, "#f7f5ef", true, `<path id="bpSmear" fill="#fff" opacity="0"/><g id="bpBat">${BAT}</g>`, "", true)}</g>
      <g id="bpHit" opacity="0">${ball(0, 0, 12)}</g>
      <g id="bpCrack" opacity="0"><path d="${[...Array(20)].map((_, i) => { const a = i * Math.PI / 10, q = i % 2 ? 34 : 92; return (i ? "L" : "M") + f1(Math.cos(a) * q) + " " + f1(Math.sin(a) * q); }).join("")}Z" fill="#ffd400" stroke="#fff" stroke-width="6"/></g>
      <g id="bpCrackT" opacity="0"><text text-anchor="middle" ${LF} font-size="78" fill="#fff" stroke="${K}" stroke-width="12" paint-order="stroke">CRACK!</text></g>
      ${FW.map((f, i) => fwMark("bpFw" + i, f[2], f[4])).join("")}</g></svg>
      <div class="bp-lt bp-lt1"><small>On the mound</small><b>${esc(o.pname)}</b></div><div class="bp-lt bp-lt2"><small>At the plate</small><b>${esc(o.name)}</b></div><div class="bp-hr"><b>Ballpark</b></div>`;
  }
  // Starts the animation inside root (which holds ballpark()'s markup), drawn at the screen's own frame rate. Returns a function that stops it.
  function play(root) {
    const g = id => root.querySelector("#" + id), mk = (F, id) => ({ ...F, el: n => g(id + n) }), PIT = mk(PF, "bpP-"), BAT_ = mk(BF, "bpB-");
    const C = sweetAt(T.contact), R0 = releaseAt(T.release), E = [270, 95], C1 = [790, 40], tips = [];
    const bez = u => [(1 - u) ** 2 * C[0] + 2 * (1 - u) * u * C1[0] + u * u * E[0], (1 - u) ** 2 * C[1] + 2 * (1 - u) * u * C1[1] + u * u * E[1]];
    const hitU = t => 1 - (1 - Math.min(1, Math.max(0, (t - T.contact) / (T.land - T.contact)))) ** 2;
    const put = (id, tr, op) => { const e = g(id); if (tr !== null) e.setAttribute("transform", tr); if (op !== undefined) e.setAttribute("opacity", op); };
    let flip = null, raf = 0; const start = performance.now();
    const render = t => {
      // camera: close-up on the pitcher, close-up on the batter, then the wide shot settling in
      let s, cx, cy;
      if (t < T.cut1) { s = 2.45 + .25 * ease.io(t / T.cut1); cx = 340; cy = 522; }
      else if (t < T.cut2) { s = 1.3 + .12 * ease.io((t - T.cut1) / (T.cut2 - T.cut1)); cx = 1230; cy = 600; }
      else { s = 1 + .1 * (1 - ease.o(Math.min(1, (t - T.cut2) / .9))); cx = 800; cy = 450 - 920 * ease.io(Math.min(1, Math.max(0, (t - T.pan) / 1.3))); }
      // the stadium runs from -400 to 2000 across, and the sky goes up to -900
      cx = Math.min(Math.max(cx, 800 / s - 400), 2000 - 800 / s); cy = Math.min(Math.max(cy, 450 / s - 900), 900 - 450 / s);
      const sh = t > T.contact && t < T.contact + .4 ? (1 - (t - T.contact) / .4) * 12 : 0;
      g("bpCam").setAttribute("transform", `translate(${f1(800 - s * cx + (Math.random() - .5) * sh)} ${f1(450 - s * cy + (Math.random() - .5) * sh)}) scale(${s.toFixed(4)})`);
      // pitcher
      const pq = pitcherPose(t), pd = draw(PIT, pq), ph = pd.s.arms[1].H;
      put("bpPglove", `translate(${pd.W(pd.s.arms[0].H).map(f1).join(" ")}) scale(${PF.k} ${PF.k})`);
      put("bpPball", `translate(${pd.W(add(ph, V(pq.arms[1].fk[1], 9))).map(f1).join(" ")}) scale(${PF.k})`, t < T.release ? 1 : 0);
      if (t >= T.release && t < T.contact) { const f = (t - T.release) / (T.contact - T.release), p = mix(R0, C, f); put("bpPitch", `translate(${f1(p[0])} ${f1(p[1] - Math.sin(f * Math.PI) * 34)}) scale(${(.55 + .5 * f).toFixed(3)})`, 1); } else put("bpPitch", null, 0);
      // batter and bat
      const bq = batterPose(t), bd = draw(BAT_, bq), grip = bd.W(add(bd.s.S, bq.hands)), fs = fsOf(bq.th);
      if (t < T.flip) {
        put("bpBat", `translate(${grip.map(f1).join(" ")}) rotate(${f1(-BF.dir * bq.th)}) scale(1 ${fs.toFixed(3)})`, 1);
        const tip = add(grip, mul([BF.dir * Math.sin(rad(bq.th)), Math.cos(rad(bq.th))], 222 * fs)); tips.push(tip); if (tips.length > 5) tips.shift();
        const fast = t > 4.95 && t < 5.4; g("bpSmear").setAttribute("d", fast ? `M${grip.map(f1).join(" ")}L${tips.map(p => p.map(f1).join(" ")).join("L")}Z` : ""); g("bpSmear").setAttribute("opacity", fast ? .22 : 0);
      } else {
        if (!flip) flip = { g: grip, a: -BF.dir * bq.th, fs };
        const d = t - T.flip; put("bpBat", `translate(${f1(flip.g[0] + 250 * d)} ${f1(flip.g[1] - 560 * d + 760 * d * d)}) rotate(${f1(flip.a + 820 * d)})`, Math.max(0, 1 - Math.max(0, d - .55) / .3));
      }
      // the hit
      if (t >= T.contact) {
        const u = hitU(t), p = bez(u); put("bpHit", `translate(${f1(p[0])} ${f1(p[1])}) scale(${(1.15 - .95 * u).toFixed(3)})`, u < .97 ? 1 : 0);
        g("bpTrail").setAttribute("d", "M" + [...Array(25)].map((_, i) => bez(u * i / 24).map(f1).join(" ")).join("L")); g("bpTrail").setAttribute("opacity", f1(.5 * Math.max(0, Math.min(1, 1 - (t - T.land) / .7))));
        const c = Math.min(1, (t - T.contact) / .6); put("bpCrack", `translate(${C.map(f1).join(" ")}) scale(${(.3 + 1.3 * ease.o(c)).toFixed(3)})`, (1 - c).toFixed(2));
        const pop = Math.min(1, (t - T.contact) / .3), over = 1 + Math.sin(pop * Math.PI) * .25; put("bpCrackT", `translate(${f1(C[0] + 60)} ${f1(C[1] - 120)}) rotate(-9) scale(${(pop * over).toFixed(3)})`, Math.max(0, Math.min(1, 1 - (t - 6) / .4)).toFixed(2));
      }
      FW.forEach((f, i) => { const d = (t - f[3]) / 1.3; put("bpFw" + i, `translate(${f[0]} ${f[1]}) scale(${d > 0 ? (.05 + .95 * ease.o(Math.min(1, d))).toFixed(3) : 0})`, d > 0 && d < 1 ? (d < .6 ? 1 : (1 - d) / .4).toFixed(2) : 0); });
    };
    const frame = now => { render((now - start) / 1000); raf = requestAnimationFrame(frame); };
    raf = requestAnimationFrame(frame);
    // stop() ends it; stop.at(t) draws the moment t seconds in, for stepping through it frame by frame
    return Object.assign(() => cancelAnimationFrame(raf), { at: render });
  }

  /* ---------- Lifeline: a hospital room ---------- */
  // Patient close-up to 1.6 s, doctor close-up to 3.2 s, flatline at 4.8, "CLEAR!" at 5.45, the shock at 5.8,
  // the camera pushes into the monitor from 6.5, and LIFELINE lights up at 7.5.
  const LT = { cut1: 1.6, cut2: 3.2, flat: 4.8, charge: 5, clear: 5.45, shock: 5.8, zoom: 6.5, title: 7.5 };
  const BEATS = [.2, 1, 1.8, 2.65, 3.55, 4.25, 5.8, 6.55, 7.25, 7.95, 8.65, 9.35];
  const pulse = d => d < 0 || d > .5 ? 0 : d < .08 ? .12 * Math.sin(Math.PI * d / .08) : d < .1 ? 0 : d < .12 ? -.15 : d < .135 ? -.15 + 1.15 * (d - .12) / .015 : d < .15 ? 1 - 1.35 * (d - .135) / .015 : d < .18 ? -.35 + .35 * (d - .15) / .03 : d < .3 ? 0 : d < .45 ? .25 * Math.sin(Math.PI * (d - .3) / .15) : 0;
  const ekg = s => BEATS.reduce((a, b) => a + pulse(s - b) * (b === LT.shock ? 1.5 : 1), 0);
  const MON = { x: 660, y: 130, w: 260, h: 200 }; // the monitor's screen
  function room() {
    const r = rnd(5), tiles = [];
    for (let i = 0; i < 9; i++) tiles.push(`<path d="M-400 ${f1(600 + i * i * 4.5 + i * 8)}H2000" stroke="#aeb9c7" stroke-width="2"/>`);
    for (let x = -400; x <= 2000; x += 120) tiles.push(`<path d="M${x} 600L${f1(800 + (x - 800) * 1.7)} 900" stroke="#aeb9c7" stroke-width="2"/>`);
    const stars = [...Array(14)].map(() => `<circle cx="${f1(110 + r() * 240)}" cy="${f1(125 + r() * 240)}" r="${f1(1 + r() * 1.5)}" fill="#fff" opacity=".8"/>`).join("");
    return `<rect x="-400" y="-400" width="2400" height="1000" fill="#bfe0dc"/><rect x="-400" y="430" width="2400" height="170" fill="#a9d1cc"/><rect x="-400" y="425" width="2400" height="10" fill="#e6f2f0"/><rect x="-400" y="585" width="2400" height="18" fill="#7fa9a3"/>
      <rect x="-400" y="600" width="2400" height="500" fill="#d3dbe5"/>${tiles.join("")}
      <rect x="90" y="100" width="280" height="300" rx="6" fill="#e9f0f2"/><rect x="104" y="114" width="252" height="272" fill="#13204a"/>${stars}<circle cx="300" cy="170" r="30" fill="#fff4c2"/><circle cx="314" cy="160" r="26" fill="#13204a"/><path d="M230 114V386M104 250H356" stroke="#e9f0f2" stroke-width="10"/>
      <path d="M-400 60H560" stroke="#9aa5b1" stroke-width="6"/><path d="M-60 66Q-20 330 -60 600H200Q170 330 200 66Z" fill="#8fd1b6"/><path d="M-10 70Q20 330 -10 590M60 70Q90 330 60 590M130 70Q160 330 130 590" stroke="#74b99c" stroke-width="5" fill="none"/>
      <rect x="1410" y="600" width="180" height="250" rx="12" fill="#e2534a"/><rect x="1428" y="620" width="144" height="70" rx="6" fill="#14141c"/><path d="M1436 660L1460 660L1468 640L1478 676L1488 655H1564" stroke="#ffd400" stroke-width="3" fill="none"/><circle cx="1450" cy="720" r="12" fill="#ffd400"/><rect x="1480" y="710" width="76" height="22" rx="5" fill="#fff"/><circle cx="1430" cy="860" r="13" fill="#3b3f4a"/><circle cx="1570" cy="860" r="13" fill="#3b3f4a"/>
      <path d="M790 60V130" stroke="#8b95a3" stroke-width="12"/><rect x="${MON.x - 18}" y="${MON.y - 18}" width="${MON.w + 36}" height="${MON.h + 36}" rx="16" fill="#2c3240"/><rect x="${MON.x}" y="${MON.y}" width="${MON.w}" height="${MON.h}" rx="6" fill="#06140e"/>${[0, 1, 2, 3].map(i => `<path d="M${MON.x} ${MON.y + 40 + i * 40}H${MON.x + MON.w}" stroke="#0f2a1e" stroke-width="1.500"/>`).join("")}
      <text x="${MON.x + 12}" y="${MON.y + 26}" ${RF} font-size="15" fill="#33e07a">ECG II</text><text x="${MON.x + 168}" y="${MON.y + 26}" ${RF} font-size="15" fill="#33e07a">HR</text><text id="lfHR" x="${MON.x + 248}" y="${MON.y + 30}" text-anchor="end" ${LF} font-size="30" fill="#33e07a">72</text>
      <path id="lfTrace" fill="none" stroke="#33e07a" stroke-width="2.600" stroke-linejoin="round"/><circle id="lfDot" r="4" fill="#bfffd6"/>`;
  }
  function bed(c) {
    return `<path d="M1100 600V870M1100 600H1070" stroke="#9aa5b1" stroke-width="6"/><path d="M1078 230H1122" stroke="#9aa5b1" stroke-width="5"/><path d="M1100 230V600" stroke="#9aa5b1" stroke-width="5"/><path d="M1084 236Q1078 300 1100 320Q1122 300 1116 236Z" fill="#dff3ff" stroke="#b9d4e6" stroke-width="2"/><path d="M1100 320Q1110 420 1020 470" stroke="#b9d4e6" stroke-width="2.500" fill="none"/>
      <rect x="410" y="560" width="670" height="40" rx="8" fill="#b7c0cc"/><path d="M430 600V840M1060 600V840" stroke="#8b95a3" stroke-width="12"/><circle cx="430" cy="852" r="14" fill="#3b3f4a"/><circle cx="1060" cy="852" r="14" fill="#3b3f4a"/><rect x="396" y="470" width="20" height="150" rx="8" fill="#8b95a3"/><rect x="1076" y="380" width="20" height="240" rx="8" fill="#8b95a3"/>
      <g id="lfPat"><path d="M420 520H1070V566H420Z" fill="#f4f6f8"/><path d="M900 520L1066 380V520Z" fill="#f4f6f8"/><path d="M930 455Q1000 380 1070 392L1066 470Q1000 470 930 500Z" fill="#fff"/>
      <path d="M915 488Q960 452 1008 470L1020 520H905Z" fill="#9fd0ea"/>${[0, 1, 2, 3, 4].map(i => `<circle cx="${925 + i * 18}" cy="${500 - i * 5}" r="3" fill="#5ea7cf"/>`).join("")}
      <g transform="translate(985 470) rotate(-14)">${portrait(c, true).replace("<svg ", '<svg x="-70" y="-129" width="140" height="168" ')}</g>
      <path d="M418 506Q470 470 560 492Q650 452 700 498Q800 488 900 500Q930 502 960 512L960 566H418Z" fill="#7fb9e8"/><path d="M418 506Q470 470 560 492Q650 452 700 498Q800 488 900 500Q930 502 960 512" stroke="#fff" stroke-width="9" fill="none"/></g>`;
  }
  const PADDLE = `<rect x="-8" y="-6" width="26" height="12" rx="5" fill="#2c3240"/><rect x="14" y="-22" width="12" height="44" rx="4" fill="#c3cad6"/><rect x="24" y="-20" width="4" height="40" rx="2" fill="#eef1f5"/>`;
  const DF = { x: 1240, y: 862, k: 1, dir: -1 };
  const D_ = { p: track([[0, [0, -200]], [LT.clear + .05, [0, -200]], [5.75, [150, -176], "o"], [6.25, [150, -176]], [6.9, [50, -196]]]),
    lean: track([[0, 4], [LT.charge, 4], [5.4, -8], [5.75, 32, "o"], [6.25, 32], [6.9, 8]]),
    fa: track([[0, [40, -18]], [LT.clear + .05, [40, -18]], [5.72, [178, -18], "o"], [6.25, [178, -18]], [6.9, [90, -18]]]),
    ba: track([[0, [-40, -18]], [LT.clear + .05, [-40, -18]], [5.78, [70, -18]], [6.9, [-20, -18]]]),
    hands: track([[0, [32, 38]], [LT.charge, [32, 38]], [5.4, [54, -66], "o"], [LT.clear + .05, [56, -70]], [5.75, [90, -72], "i"], [6.25, [90, -72]], [6.9, [40, 26]]]),
    tilt: track([[0, 0], [LT.clear, 0], [5.55, -8], [6.2, 6]]) };
  function doctorPose(t) {
    const rub = t < 3.4 ? Math.sin(t * 16) * 12 : 0, h = D_.hands(t);
    return { p: D_.p(t), lean: D_.lean(t), fa: D_.fa(t), ba: D_.ba(t), tilt: D_.tilt(t), arms: [{ ik: add(h, [4, 10 - rub]) }, { ik: add(h, [0, rub]) }] };
  }
  // Lifeline: o { pat, doc } avatars, { name, dname } names, fit
  function lifeline(o) {
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid ${o.fit}" aria-hidden="true"><g id="lfCam">${room()}${bed(o.pat)}
      <path id="lfCord0" stroke="#3b3f4a" stroke-width="5" fill="none"/><path id="lfCord1" stroke="#3b3f4a" stroke-width="5" fill="none"/>
      <g id="lfD">${figure("lfD-", o.doc, "#1f6f68", "#3aa9a0", false)}</g><g id="lfPad0">${PADDLE}</g><g id="lfPad1">${PADDLE}</g>
      <g id="lfZap" opacity="0">${[...Array(10)].map((_, i) => { const a = i * Math.PI / 5; return `<path d="M${f1(Math.cos(a) * 20)} ${f1(Math.sin(a) * 20)}L${f1(Math.cos(a + .2) * 55)} ${f1(Math.sin(a + .2) * 55)}L${f1(Math.cos(a - .1) * 80)} ${f1(Math.sin(a - .1) * 80)}" stroke="#ffe86b" stroke-width="6" fill="none" stroke-linejoin="round"/>`; }).join("")}</g>
      <g id="lfClear" opacity="0"><text text-anchor="middle" ${LF} font-size="96" fill="#fff" stroke="${K}" stroke-width="14" paint-order="stroke">CLEAR!</text></g></g>
      <rect id="lfRed" x="-400" y="-400" width="2400" height="1700" fill="#ff1f2e" opacity="0"/><rect id="lfFlash" x="-400" y="-400" width="2400" height="1700" fill="#fff" opacity="0"/></svg>
      <div class="bp-lt bp-lt1"><small>In critical condition</small><b>${esc(o.name)}</b></div><div class="bp-lt bp-lt2"><small>On call</small><b>Dr. ${esc(o.dname)}</b></div><div class="lf-title"><b>Lifeline</b></div>`;
  }
  function playLife(root) {
    const g = id => root.querySelector("#" + id), DOC = { ...DF, el: n => g("lfD-" + n) }, CART = [[1440, 700], [1470, 705]];
    let raf = 0; const start = performance.now();
    const render = t => {
      let s, cx, cy;
      if (t < LT.cut1) { s = 2 + .2 * ease.io(t / LT.cut1); cx = 880; cy = 345; }
      else if (t < LT.cut2) { s = 1.45 + .12 * ease.io((t - LT.cut1) / (LT.cut2 - LT.cut1)); cx = 1230; cy = 600; }
      else if (t < LT.zoom) { s = 1.04 + .06 * ease.o(Math.min(1, (t - LT.cut2) / 3)) ; cx = 820; cy = 480; }
      else { const z = ease.io(Math.min(1, (t - LT.zoom) / 1.1)); s = 1.1 + (5.4 - 1.1) * z; cx = 820 + (MON.x + MON.w / 2 - 820) * z; cy = 480 + (MON.y + MON.h / 2 - 480) * z; }
      cx = Math.min(Math.max(cx, 800 / s - 400), 2000 - 800 / s); cy = Math.min(Math.max(cy, 450 / s - 400), 900 - 450 / s);
      const sh = t > LT.shock && t < LT.shock + .35 ? (1 - (t - LT.shock) / .35) * 16 : 0;
      g("lfCam").setAttribute("transform", `translate(${f1(800 - s * cx + (Math.random() - .5) * sh)} ${f1(450 - s * cy + (Math.random() - .5) * sh)}) scale(${s.toFixed(4)})`);
      // the heart monitor: a trace scrolling right to left, two seconds wide, flat between the flatline and the shock
      const pts = []; for (let x = 0; x <= 240; x += 1.5) { const tt = t - (240 - x) / 120, v = tt > LT.flat && tt < LT.shock ? 0 : ekg(tt); pts.push(f1(MON.x + 10 + x) + " " + f1(MON.y + 120 - v * 62)); }
      g("lfTrace").setAttribute("d", "M" + pts.join("L")); const last = pts[pts.length - 1].split(" "); g("lfDot").setAttribute("cx", last[0]); g("lfDot").setAttribute("cy", last[1]);
      const dead = t > LT.flat && t < LT.shock, hr = t < LT.flat ? Math.round(72 - 34 * Math.max(0, (t - 2.6) / 2.2)) : dead ? 0 : 88;
      g("lfHR").textContent = dead ? (t * 3 % 1 < .5 ? "0" : "") : hr; ["lfTrace", "lfDot", "lfHR"].forEach(id => g(id).setAttribute(id === "lfTrace" ? "stroke" : "fill", dead ? "#ff4b5c" : id === "lfDot" ? "#bfffd6" : "#33e07a"));
      g("lfRed").setAttribute("opacity", dead ? f1(.1 + .1 * Math.sin(t * 12)) : 0);
      // the doctor and the paddles
      const d = draw(DOC, doctorPose(t)), hands = d.s.arms.map(a => d.W(a.H));
      hands.forEach((h, i) => { g("lfPad" + i).setAttribute("transform", `translate(${h.map(f1).join(" ")}) scale(${DF.dir * 1.7} 1.7)`); g("lfCord" + i).setAttribute("d", `M${CART[i].join(" ")}Q${f1((CART[i][0] + h[0]) / 2)} ${f1(Math.max(CART[i][1], h[1]) + 150)} ${h.map(f1).join(" ")}`); });
      // CLEAR!, the shock and the jolt
      const pop = Math.min(1, Math.max(0, (t - LT.clear) / .25));
      g("lfClear").setAttribute("transform", `translate(1180 320) rotate(-6) scale(${(pop * (1 + Math.sin(pop * Math.PI) * .25)).toFixed(3)})`); g("lfClear").setAttribute("opacity", t < LT.clear ? 0 : Math.max(0, Math.min(1, 1 - (t - 6.3) / .3)).toFixed(2));
      const z = (t - LT.shock) / .35; g("lfFlash").setAttribute("opacity", z > 0 && z < 1 ? (1 - z).toFixed(2) : 0);
      g("lfZap").setAttribute("transform", `translate(940 496) scale(${z > 0 && z < 1 ? (.6 + z).toFixed(2) : 1})`); g("lfZap").setAttribute("opacity", z > 0 && z < 1.4 ? (1 - z / 1.4).toFixed(2) : 0);
      const j = t > LT.shock && t < LT.shock + .5 ? Math.sin((t - LT.shock) / .5 * Math.PI) * 34 : 0; g("lfPat").setAttribute("transform", `translate(0 ${f1(-j)})`);
    };
    const frame = now => { render((now - start) / 1000); raf = requestAnimationFrame(frame); };
    raf = requestAnimationFrame(frame);
    return Object.assign(() => cancelAnimationFrame(raf), { at: render });
  }

  /* ---------- Hot Potato: everyone behind a kitchen counter ---------- */
  // Oven close-up to 2.2 s, tosses from 2.4 speeding up, the last catch (back to the chef) bursts into flame,
  // the fire climbs from 5.9 while the camera pans up, and HOT POTATO lands at 7.2.
  const HT = { cut: 2.2, door: .3, tray: .7, first: 2.45, title: 7.2 };
  const SAYS = ["OUCH!", "HOT!", "YOW!", "AAH!", "HOT HOT!", "EEK!"];
  const POT = `<g class="hp-glow"><circle r="34" fill="#ff8a1f" opacity=".35"/></g><ellipse rx="25" ry="17" fill="#b5793d"/><ellipse rx="25" ry="17" fill="#ff6a1f" opacity=".35"/><path d="M-14 -4h4M2 6h4M10 -8h3M-4 -10h3" stroke="#6d431b" stroke-width="3" stroke-linecap="round"/><path d="M-12 -12Q-4 -18 8 -14" stroke="#ffd7a0" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const FLAME = (h, w) => `<path d="M${-w} 0Q${-w * 1.1} ${-h * .45} ${-w * .2} ${-h * .7}Q${-w * .5} ${-h * .4} 0 ${-h}Q${w * .6} ${-h * .55} ${w * .35} ${-h * .3}Q${w * 1.15} ${-h * .5} ${w} 0Z" fill="url(#hpFire)"/><path d="M${-w * .45} 0Q${-w * .5} ${-h * .3} 0 ${-h * .55}Q${w * .5} ${-h * .3} ${w * .45} 0Z" fill="#fff3a8"/>`;
  function kitchen() {
    const tiles = []; for (let y = -900; y < 640; y += 40) for (let x = -400 + (y / 40 % 2 ? 0 : 40); x < 2000; x += 80) tiles.push(`<rect x="${x}" y="${y}" width="78" height="38" rx="3" fill="#f4f1ea"/>`);
    return `<rect x="-400" y="-900" width="2400" height="1600" fill="#d9d3c6"/>${tiles.join("")}
      <rect x="40" y="120" width="380" height="120" rx="10" fill="#9aa3b2"/><path d="M40 240L0 330H460L420 240Z" fill="#b5bdc9"/><rect x="0" y="326" width="460" height="10" fill="#8b95a3"/>
      <rect x="880" y="70" width="640" height="190" rx="10" fill="#2f6f7a"/>${[0, 1, 2, 3].map(i => `<rect x="${896 + i * 156}" y="86" width="142" height="158" rx="6" fill="#3a8693"/><circle cx="${956 + i * 156}" cy="230" r="6" fill="#e6c46a"/>`).join("")}
      <path d="M600 90H820" stroke="#5c4a3a" stroke-width="8"/>${[620, 690, 760].map((x, i) => `<path d="M${x} 90V${120 + i * 10}" stroke="#5c4a3a" stroke-width="4"/><circle cx="${x}" cy="${150 + i * 10}" r="${26 - i * 3}" fill="#3b3f4a"/><rect x="${x - 4}" y="${120 + i * 10}" width="8" height="10" fill="#3b3f4a"/>`).join("")}
      <circle cx="1650" cy="160" r="54" fill="#fff" stroke="#3b3f4a" stroke-width="8"/><path d="M1650 160V124M1650 160L1676 172" stroke="#14141c" stroke-width="6" stroke-linecap="round"/>`;
  }
  // the counter goes in front of the players; the oven is built into its left end
  function counter() {
    return `<rect x="-400" y="636" width="2400" height="300" fill="#6b4a33"/><rect x="-400" y="628" width="2400" height="22" rx="6" fill="#eef0f2"/><rect x="-400" y="650" width="2400" height="8" fill="#c9ced6"/>${[...Array(12)].map((_, i) => `<rect x="${430 + i * 140}" y="690" width="120" height="170" rx="8" fill="#7a5640"/><rect x="${474 + i * 140}" y="712" width="32" height="7" rx="3" fill="#e6c46a"/>`).join("")}
      <rect x="40" y="660" width="380" height="230" rx="12" fill="#2c3240"/><rect x="60" y="672" width="340" height="18" rx="4" fill="#14141c"/>${[0, 1, 2, 3].map(i => `<circle cx="${100 + i * 70}" cy="681" r="7" fill="#c3cad6"/>`).join("")}
      <rect x="66" y="700" width="328" height="176" rx="8" fill="#1a0b05"/><rect x="66" y="700" width="328" height="176" rx="8" fill="url(#hpOven)" opacity="0" id="hpGlow"/><path d="M90 840H370M90 800H370" stroke="#ff5a1f" stroke-width="5" opacity=".7"/>
      <g id="hpDoor"><rect x="62" y="696" width="336" height="184" rx="10" fill="#3b4252"/><rect x="92" y="722" width="276" height="120" rx="8" fill="#14141c"/><rect x="92" y="722" width="276" height="120" rx="8" fill="#ff7a1f" opacity=".25"/><rect x="110" y="704" width="240" height="12" rx="6" fill="#c3cad6"/></g>`;
  }
  // one player behind the counter: shoulders in their own colour, the head, and two hands that come up to catch
  function slot(i, c, x, k, chef) {
    const { skin, team } = tint(c), hand = chef ? "#d8101f" : skin;
    return `<g id="hpS${i}" transform="translate(${f1(x)} 640) scale(${k.toFixed(3)})"><path d="M-86 10Q-84 -60 -30 -66H30Q84 -60 86 10Z" fill="${team}"/><path d="M-30 -66Q0 -50 30 -66" stroke="#0003" stroke-width="5" fill="none"/>
      <g id="hpH${i}"><g transform="translate(0 -60)">${portrait(c, true).replace("<svg ", '<svg x="-70" y="-129" width="140" height="168" ')}</g><ellipse id="hpSoot${i}" cx="0" cy="-110" rx="62" ry="70" fill="#1d120c" opacity="0"/></g>
      <circle id="hpL${i}" r="${chef ? 22 : 17}" fill="${hand}"/><circle id="hpR${i}" r="${chef ? 22 : 17}" fill="${hand}"/></g>`;
  }
  // o: { order: [{ c, name }] players behind the counter (the chef first), chef: index of the chef, name, fit, seed }
  function hotPotato(o) {
    const n = o.order.length, k = Math.min(1, 1000 / Math.max(1, n - 1) / 170), xs = o.order.map((_, i) => n === 1 ? 560 : 560 + i * Math.min(240, 960 / (n - 1)));
    o.xs = xs; o.k = k;
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid ${o.fit}" aria-hidden="true"><defs><linearGradient id="hpOven" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffcf4a"/><stop offset=".6" stop-color="#ff5a1f"/><stop offset="1" stop-color="#7a1a05"/></linearGradient><linearGradient id="hpFire" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffe14a"/><stop offset=".45" stop-color="#ff7a1f"/><stop offset="1" stop-color="#d8101f"/></linearGradient><radialGradient id="hpHeat"><stop offset="0" stop-color="#ff8a1f" stop-opacity=".9"/><stop offset="1" stop-color="#ff3a1f" stop-opacity="0"/></radialGradient></defs>
      <g id="hpCam">${kitchen()}<rect id="hpRed" x="-400" y="-900" width="2400" height="1600" fill="#5a0d05" opacity="0"/>${o.order.map((p, i) => slot(i, p.c, xs[i], k, i === 0)).join("")}${counter()}
      <g id="hpTray"><rect x="-90" y="-8" width="180" height="16" rx="5" fill="#9aa3b2"/></g><g id="hpPot">${POT}</g>
      <g id="hpFireOn" opacity="0">${[[-70, 150, 44], [-30, 210, 54], [20, 250, 60], [66, 190, 48], [0, 160, 40]].map(([x, h, w], i) => `<g transform="translate(${x} 0)"><g class="hpF" data-i="${i}">${FLAME(h, w)}</g></g>`).join("")}</g>
      ${[...Array(8)].map((_, i) => `<g id="hpSay${i}" opacity="0"><text text-anchor="middle" ${LF} font-size="46" fill="#fff" stroke="${K}" stroke-width="9" paint-order="stroke"></text></g>`).join("")}
      <g id="hpWall">${[...Array(13)].map((_, i) => `<g transform="translate(${-300 + i * 180} 700)"><g class="hpW" data-i="${i}">${FLAME(1500 + (i * 397 % 5) * 120, 170)}</g></g>`).join("")}</g></g></svg>
      <div class="bp-lt bp-lt1"><small>Fresh out the oven</small><b>${esc(o.name)}</b></div><div class="hp-title"><b>Hot Potato</b></div>`;
  }
  // the tosses: from the chef to others at random, faster each time, the last one back to the chef
  function tosses(n, seed) {
    const r = rnd(seed), list = []; let from = 0, at = HT.first, dur = .62;
    for (let i = 0; i < 8; i++) { let to = i === 7 || n < 2 ? 0 : 1 + Math.floor(r() * (n - 1)); if (to === from && n > 2) to = 1 + (to % (n - 1)); list.push({ from, to, at, dur }); at += dur; from = to; dur = Math.max(.2, dur * .84); }
    return list;
  }
  function playHot(root, o) {
    const g = id => root.querySelector("#" + id), n = o.order.length, k = o.k, xs = o.xs, T_ = tosses(n, o.seed || 7), r = rnd(3), says = T_.map(() => SAYS[Math.floor(r() * SAYS.length)]);
    T_.forEach((s, i) => g("hpSay" + i).firstChild.textContent = says[i]);
    const last = T_[T_.length - 1], burn = last.at + last.dur, hand = i => [xs[i], 640 - 58 * k], mid = (xs[0] + xs[n - 1]) / 2;
    let raf = 0; const start = performance.now();
    const render = t => {
      // camera: the oven and the chef, then everyone, then up with the fire
      let s, cx, cy;
      if (t < HT.cut) { s = 1.75 + .15 * ease.io(t / HT.cut); cx = 360; cy = 590; }
      else { const p = ease.io(Math.min(1, Math.max(0, (t - (burn + .5)) / 1.4))); s = 1.32 + .06 * (1 - ease.o(Math.min(1, (t - HT.cut) / .8))) - .32 * p; cx = mid + (800 - mid) * p; cy = 520 - 970 * p; }
      cx = Math.min(Math.max(cx, 800 / s - 400), 2000 - 800 / s); cy = Math.min(Math.max(cy, 450 / s - 900), 900 - 450 / s);
      const sh = t > burn && t < burn + .4 ? (1 - (t - burn) / .4) * 14 : 0;
      g("hpCam").setAttribute("transform", `translate(${f1(800 - s * cx + (Math.random() - .5) * sh)} ${f1(450 - s * cy + (Math.random() - .5) * sh)}) scale(${s.toFixed(4)})`);
      // the oven door drops open and the tray slides out to the chef
      const d = ease.o(Math.min(1, Math.max(0, (t - HT.door) / .45))); g("hpDoor").setAttribute("transform", `translate(0 880) scale(1 ${(1 - 1.22 * d).toFixed(3)}) translate(0 -880)`); g("hpGlow").setAttribute("opacity", (d * (.85 + .15 * Math.sin(t * 9))).toFixed(2));
      const tr = ease.io(Math.min(1, Math.max(0, (t - HT.tray) / .8))), trayAt = mix([230, 790], [xs[0], 640 - 40 * k], tr);
      g("hpTray").setAttribute("transform", `translate(${trayAt.map(f1).join(" ")})`); g("hpTray").setAttribute("opacity", t < HT.cut ? 1 : 0);
      // where the potato is
      let pot, spin = 0, holder = t < HT.first ? 0 : -1;
      if (t < HT.cut) pot = add(trayAt, [0, -18]);
      else if (t < HT.first) pot = hand(0);
      else { const s1 = T_.find(q => t < q.at + q.dur) || last; const u = Math.min(1, (t - s1.at) / s1.dur), A = hand(s1.from), B = hand(s1.to), h = 90 + Math.abs(B[0] - A[0]) * .22; pot = [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u - 4 * h * u * (1 - u)]; spin = u * 540; if (t >= burn) { pot = hand(0); holder = 0; } }
      g("hpPot").setAttribute("transform", `translate(${pot.map(f1).join(" ")}) rotate(${f1(spin)}) scale(${(1 + .05 * Math.sin(t * 20)).toFixed(3)})`); g("hpPot").setAttribute("opacity", t > burn + .35 ? 0 : 1);
      // hands come up to catch and the head jolts; the chef holds it up at the start
      o.order.forEach((_, i) => {
        let up = i === 0 && t < HT.first + .05 ? Math.min(1, Math.max(0, (t - 1.1) / .3)) : 0, jolt = 0;
        T_.forEach(q => { const c = q.at + q.dur; if (q.to === i) { up = Math.max(up, 1 - Math.min(1, Math.abs(t - c + .05) / .22)); if (t > c && t < c + .35) jolt = Math.sin((t - c) * 40) * (1 - (t - c) / .35) * 9; } if (q.from === i && t > q.at - .1 && t < q.at + .1) up = Math.max(up, 1 - Math.abs(t - q.at) / .1); });
        if (i === 0 && t > burn - .2) up = 1;
        const y = 70 - 125 * up; g("hpL" + i).setAttribute("transform", `translate(-46 ${f1(y)})`); g("hpR" + i).setAttribute("transform", `translate(46 ${f1(y)})`);
        g("hpH" + i).setAttribute("transform", `rotate(${f1(jolt)})`); g("hpSoot" + i).setAttribute("opacity", i === 0 && t > burn ? Math.min(.55, (t - burn) * 2).toFixed(2) : 0);
      });
      T_.forEach((q, i) => { const c = q.at + q.dur, p = (t - c) / .6, el = g("hpSay" + i); el.setAttribute("opacity", p > 0 && p < 1 ? (p < .7 ? 1 : (1 - p) / .3).toFixed(2) : 0); el.setAttribute("transform", `translate(${f1(xs[q.to] + (i % 2 ? 60 : -60) * k)} ${f1(640 - 250 * k - p * 30)}) rotate(${i % 2 ? 8 : -8}) scale(${(k * Math.min(1, p * 5)).toFixed(3)})`); });
      // it bursts into flame on the chef, then the fire climbs the wall
      const fo = g("hpFireOn"); fo.setAttribute("opacity", t > burn ? 1 : 0); fo.setAttribute("transform", `translate(${f1(xs[0])} ${f1(640 - 70 * k)}) scale(${(k * Math.min(1, Math.max(0, (t - burn) / .25))).toFixed(3)})`);
      root.querySelectorAll(".hpF").forEach(f => f.setAttribute("transform", `scale(1 ${(.85 + .2 * Math.sin(t * 22 + +f.dataset.i * 2)).toFixed(3)})`));
      const w = Math.min(1, Math.max(0, (t - (burn + .4)) / 1.6)); root.querySelectorAll(".hpW").forEach(f => { const i = +f.dataset.i; f.setAttribute("transform", `scale(${(1 + .06 * Math.sin(t * 9 + i)).toFixed(3)} ${(ease.o(w) * (.9 + .12 * Math.sin(t * 14 + i * 1.7))).toFixed(3)})`); });
      g("hpRed").setAttribute("opacity", (w * .75).toFixed(2));
    };
    const frame = now => { render((now - start) / 1000); raf = requestAnimationFrame(frame); };
    raf = requestAnimationFrame(frame);
    return Object.assign(() => cancelAnimationFrame(raf), { at: render, tosses: T_, burn });
  }

  /* ---------- Picture This: an instant camera snaps both players ---------- */
  // flash 1 at .6 (the player whose turn it is), flash 2 at 3.0 (the challenger), VS at 5.3, clocks at 5.6,
  // the last photo flies out at 6.6 and develops into PICTURE THIS at 7.5
  const PT = { f1: .6, f2: 3.0, vs: 5.3, clock: 5.6, f3: 6.6, title: 7.5 };
  const CAM = { x: 800, y: 300 }, SPOT = [[390, 560, -6], [1210, 560, 5]];
  function photo(id, c, name) {
    const { team } = tint(c);
    return `<g id="${id}"><g transform="translate(-150 -180)"><rect x="6" y="10" width="300" height="360" rx="6" fill="#0006"/><rect width="300" height="360" rx="6" fill="#fbfaf3"/>
      <clipPath id="${id}C"><rect x="20" y="20" width="260" height="260"/></clipPath><g clip-path="url(#${id}C)"><rect x="20" y="20" width="260" height="260" fill="${team}"/><rect x="20" y="20" width="260" height="130" fill="#fff" opacity=".14"/>
      ${c == null ? "" : portrait(c, true).replace("<svg ", '<svg x="40" y="44" width="220" height="264" ')}<rect id="${id}D" x="20" y="20" width="260" height="260" fill="#17151f"/></g>
      <clipPath id="${id}W"><rect id="${id}Wr" x="0" y="290" width="0" height="70"/></clipPath><text x="150" y="338" text-anchor="middle" ${LF} font-size="40" fill="#1d1d2b" clip-path="url(#${id}W)" transform="rotate(-2 150 330)">${esc((name || "").toUpperCase())}</text></g></g>`;
  }
  // o: { pc, cc } avatars of the player whose turn it is and the challenger, name, dname, fit
  function pictureThis(o) {
    const fs = n => Math.min(40, 460 / Math.max(6, n.length));
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid ${o.fit}" aria-hidden="true"><defs><radialGradient id="ptBg" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#3a2f6b"/><stop offset=".55" stop-color="#1a1440"/><stop offset="1" stop-color="#07061a"/></radialGradient>
      <linearGradient id="ptBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="ptLens"><stop offset="0" stop-color="#6d7cff"/><stop offset=".35" stop-color="#1b1f3a"/><stop offset="1" stop-color="#05060d"/></radialGradient></defs>
      <g id="ptCam"><rect x="-400" y="-400" width="2400" height="1700" fill="url(#ptBg)"/>${[300, 1300].map(x => `<path d="M${x} -60L${x - 260} 960H${x + 260}Z" fill="url(#ptBeam)"/>`).join("")}
      ${[...Array(24)].map((_, i) => { const r = rnd(11 + i); return `<circle cx="${f1(-300 + r() * 2200)}" cy="${f1(-200 + r() * 1200)}" r="${f1(2 + r() * 4)}" fill="#fff" opacity="${(.15 + r() * .3).toFixed(2)}"/>`; }).join("")}
      <rect x="-400" y="800" width="2400" height="500" fill="#0c0a24"/><path d="M-400 800H2000" stroke="#ffd400" stroke-width="6"/>
      ${photo("pt1", o.pc, o.name)}${photo("pt2", o.cc, o.dname)}
      <g id="ptBody" transform="translate(${CAM.x} ${CAM.y})"><rect x="-290" y="-160" width="580" height="320" rx="44" fill="#f2efe6"/><rect x="-290" y="40" width="580" height="120" rx="0" fill="#2a2a33"/><path d="M-290 40V116Q-290 160 -246 160H246Q290 160 290 116V40Z" fill="#2a2a33"/>
        ${["#e8322b", "#f28a1c", "#f7cf1d", "#3fae49", "#2a7fd4"].map((col, i) => `<rect x="${-28 + i * 12}" y="-160" width="12" height="200" fill="${col}"/>`).join("")}
        <rect x="-250" y="-130" width="120" height="70" rx="12" fill="#2a2a33"/><rect id="ptFlashWin" x="-240" y="-122" width="100" height="54" rx="8" fill="#dfe6ff"/><rect x="150" y="-128" width="90" height="62" rx="10" fill="#2a2a33"/><rect x="162" y="-118" width="66" height="42" rx="6" fill="#4b5a8f"/>
        <circle r="122" fill="#1d1d26"/><circle r="104" fill="#3a3a46"/><circle id="ptLensG" r="84" fill="url(#ptLens)"/><circle cx="-28" cy="-30" r="18" fill="#fff" opacity=".55"/><circle cx="24" cy="26" r="7" fill="#fff" opacity=".3"/>
        <rect x="-200" y="138" width="400" height="12" rx="6" fill="#0b0b10"/><circle cx="230" cy="-150" r="22" fill="#e8322b" id="ptBtn"/></g>
      <g id="ptVS" opacity="0"><circle r="86" fill="#ffd400"/><circle r="86" fill="none" stroke="${K}" stroke-width="10"/><text y="30" text-anchor="middle" ${LF} font-size="88" fill="${K}">VS</text></g>
      ${[0, 1].map(i => `<g id="ptClk${i}" opacity="0" transform="translate(${SPOT[i][0]} 818)"><rect x="-120" y="-44" width="240" height="88" rx="16" fill="${K}" stroke="${i ? "#8fa6ff" : "#ffd400"}" stroke-width="6"/><text id="ptT${i}" y="28" text-anchor="middle" ${LF} font-size="72" fill="${i ? "#fff" : "#ffd400"}">0:45</text></g>`).join("")}
      <g id="pt3" opacity="0"><g transform="translate(-150 -180)"><rect x="8" y="14" width="300" height="360" rx="6" fill="#0008"/><rect width="300" height="360" rx="6" fill="#fbfaf3"/><rect id="pt3P" x="20" y="20" width="260" height="260" fill="#17151f"/>
        <g id="pt3T" opacity="0"><rect x="20" y="20" width="260" height="260" fill="#0b2a8a"/>${[...Array(9)].map((_, i) => `<path d="M150 150L${f1(150 + 260 * Math.cos(i * .7))} ${f1(150 + 260 * Math.sin(i * .7))}L${f1(150 + 260 * Math.cos(i * .7 + .3))} ${f1(150 + 260 * Math.sin(i * .7 + .3))}Z" fill="#1d4ed8" clip-path="url(#pt3K)"/>`).join("")}<clipPath id="pt3K"><rect x="20" y="20" width="260" height="260"/></clipPath>
        <g id="pt3S"><text x="150" y="146" text-anchor="middle" ${LF} font-size="68" fill="#fff" stroke="${K}" stroke-width="10" paint-order="stroke">PICTURE</text><text x="150" y="222" text-anchor="middle" ${LF} font-size="86" fill="#ffd400" stroke="${K}" stroke-width="10" paint-order="stroke">THIS</text></g></g>
        <text x="150" y="338" text-anchor="middle" ${LF} font-size="34" fill="#1d1d2b" transform="rotate(-2 150 330)">MINI GAME</text></g></g>
      <rect id="ptFlash" x="-400" y="-400" width="2400" height="1700" fill="#fff" opacity="0"/></g></svg>`;
  }
  function playPic(root) {
    const g = id => root.querySelector("#" + id), cl = (x, a, b) => Math.min(b, Math.max(a, x)), u = (t, a, d) => cl((t - a) / d, 0, 1);
    let raf = 0; const start = performance.now(), flashes = [PT.f1, PT.f2, PT.f3, PT.f3 + .18];
    // a photo: ejects from the slot (0 to .55 s), then flies to its spot (.55 to 1.15), develops (.9 to 2.3), name written (2.0 to 2.5)
    const snap = (id, t0, spot, t) => {
      const e = ease.o(u(t, t0 + .05, .5)), f = ease.io(u(t, t0 + .55, .6)), a = [CAM.x, CAM.y + 270 * e], s = .75 + .25 * f;
      const p = mix(a, [spot[0], spot[1]], f), wob = f < 1 ? Math.sin(f * Math.PI) * -18 : 0;
      g(id).setAttribute("transform", `translate(${p.map(f1).join(" ")}) rotate(${f1(spot[2] * f + wob)}) scale(${s.toFixed(3)})`);
      g(id + "D").setAttribute("opacity", (1 - ease.io(u(t, t0 + .9, 1.4))).toFixed(3)); g(id + "Wr").setAttribute("width", f1(300 * u(t, t0 + 2.0, .5)));
    };
    const render = t => {
      const fl = Math.max(0, ...flashes.map(f => t >= f ? 1 - (t - f) / .35 : 0));
      g("ptFlash").setAttribute("opacity", (fl * .9).toFixed(2)); g("ptFlashWin").setAttribute("fill", fl > .1 ? "#fff" : "#dfe6ff");
      g("ptBtn").setAttribute("transform", `translate(0 ${flashes.some(f => t > f - .15 && t < f) ? 6 : 0})`);
      // camera: close on the camera for the first flash, then the whole set, a small shake on each flash
      const s = 1.5 - .5 * ease.io(u(t, 1.1, 1.0)) + .04 * fl, cx = 800, cy = 380 + 70 * ease.io(u(t, 1.1, 1.0)), j = fl * 6;
      g("ptCam").setAttribute("transform", `translate(${f1(800 - s * cx + (Math.random() - .5) * j)} ${f1(450 - s * cy + (Math.random() - .5) * j)}) scale(${s.toFixed(4)})`);
      snap("pt1", PT.f1, SPOT[0], t); snap("pt2", PT.f2, SPOT[1], t);
      const v = u(t, PT.vs, .35); g("ptVS").setAttribute("opacity", v > 0 ? 1 : 0); g("ptVS").setAttribute("transform", `translate(800 560) rotate(${f1(-10 + 10 * v)}) scale(${(v < 1 ? 2.2 - 1.2 * ease.o(v) : 1 + .04 * Math.sin(t * 8)).toFixed(3)})`);
      [0, 1].forEach(i => { const c = u(t, PT.clock + i * .15, .3); g("ptClk" + i).setAttribute("opacity", c.toFixed(2)); g("ptClk" + i).setAttribute("transform", `translate(${SPOT[i][0]} ${f1(818 + 60 * (1 - ease.o(c)))})`); });
      // the turn player's clock starts running
      const left = Math.max(0, 45 - Math.max(0, t - (PT.clock + .5)) * 1.6); g("ptT0").textContent = `0:${String(Math.ceil(left)).padStart(2, "0")}`;
      // the last photo shoots out at the viewer and develops into the title
      const q = ease.o(u(t, PT.f3, .75)), P3 = g("pt3");
      P3.setAttribute("opacity", t >= PT.f3 ? 1 : 0); P3.setAttribute("transform", `translate(${f1(800)} ${f1(CAM.y + 150 + 20 * q)}) rotate(${f1(-540 * (1 - q) - 3)}) scale(${(.3 + 2.05 * q).toFixed(3)})`);
      const d = u(t, PT.title - .45, .5), tt = u(t, PT.title, .4); g("pt3T").setAttribute("opacity", d.toFixed(2));
      g("pt3S").setAttribute("transform", `translate(150 150) scale(${(tt < 1 ? .2 + .8 * ease.o(tt) + .15 * Math.sin(tt * Math.PI) : 1 + .03 * Math.sin(t * 6)).toFixed(3)}) translate(-150 -150)`); g("pt3S").setAttribute("opacity", tt > 0 ? 1 : 0);
    };
    const frame = now => { render((now - start) / 1000); raf = requestAnimationFrame(frame); };
    raf = requestAnimationFrame(frame);
    return Object.assign(() => cancelAnimationFrame(raf), { at: render, flashes });
  }

  /* ---------- The Hit List: a police lineup under a sniper scope ---------- */
  // lights flicker on to 1.0, the scope sweeps from 1.0 and speeds up, targets land on every face from 6.0, the stamp at 7.3
  const HL = { on: 1.0, out: 5.6, marks: 6.0, stamp: 7.3 };
  function hitList(o) {
    const n = o.order.length, sp = n === 1 ? 0 : Math.min(300, 1180 / (n - 1)), k = Math.min(1.3, (n === 1 ? 300 : sp) / 200), xs = o.order.map((_, i) => 800 + (i - (n - 1) / 2) * sp);
    o.xs = xs; o.k = k; const hy = 800 - 250 * k;
    o.hy = hy;
    const chart = [...Array(8)].map((_, i) => { const y = 760 - i * 90; return `<path d="M-400 ${y}H2000" stroke="#c9cfd8" stroke-width="${i % 2 ? 2 : 4}"/>${i % 2 ? "" : [120, 1480].map(x => `<text x="${x}" y="${y - 10}" text-anchor="middle" ${LF} font-size="30" fill="#c9cfd8">${4 + i / 2}'0"</text>`).join("")}`; }).join("");
    const guy = (p, i) => { const { team } = tint(p.c); return `<g transform="translate(${f1(xs[i])} 800) scale(${k.toFixed(3)})"><path d="M-110 0Q-108 -190 -40 -206H40Q108 -190 110 0Z" fill="${team}"/><path d="M-40 -206Q0 -186 40 -206" stroke="#0003" stroke-width="6" fill="none"/>
      <g transform="translate(0 -200)">${portrait(p.c, true).replace("<svg ", '<svg x="-80" y="-148" width="160" height="192" ')}</g><rect x="-74" y="-130" width="148" height="80" rx="6" fill="#14141c" stroke="#f4f1ea" stroke-width="4"/><text y="-76" text-anchor="middle" ${LF} font-size="46" fill="#f4f1ea">${i + 1}</text>
      <g class="hlMk" data-i="${i}" opacity="0" transform="translate(0 -250)"><circle r="78" fill="none" stroke="#e8101f" stroke-width="9"/><path d="M0 -104V-50M0 50V104M-104 0H-50M50 0H104" stroke="#e8101f" stroke-width="9" stroke-linecap="round"/></g></g>`; };
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid ${o.fit}" aria-hidden="true"><defs><mask id="hlM"><rect x="-400" y="-400" width="2400" height="1700" fill="#fff"/><circle id="hlHole" r="190" fill="#000"/></mask><radialGradient id="hlRim"><stop offset=".86" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
      <g id="hlCam"><rect x="-400" y="-400" width="2400" height="1700" fill="#5d6574"/>${chart}<rect x="-400" y="800" width="2400" height="500" fill="#2b2f38"/><path d="M-400 800H2000" stroke="#1b1e24" stroke-width="8"/>
      ${o.order.map(guy).join("")}<rect id="hlTint" x="-400" y="-400" width="2400" height="1700" fill="#7a0010" opacity="0"/>
      <g id="hlScope"><rect x="-400" y="-400" width="2400" height="1700" fill="#050507" opacity=".94" mask="url(#hlM)"/><g id="hlX"><circle r="190" fill="url(#hlRim)"/><circle r="190" fill="none" stroke="#050507" stroke-width="10"/><path d="M-190 0H-24M24 0H190M0 -190V-24M0 24V190" stroke="#050507" stroke-width="4"/>${[-120, -80, -40, 40, 80, 120].map(d => `<path d="M${d} -8V8M-8 ${d}H8" stroke="#050507" stroke-width="4"/>`).join("")}<circle id="hlDot" r="7" fill="#ff1a2b"/></g></g>
      <rect id="hlDark" x="-400" y="-400" width="2400" height="1700" fill="#000" opacity="1"/>
      <g id="hlStamp" opacity="0"><g transform="rotate(-8)"><rect x="-560" y="-120" width="1120" height="240" rx="22" fill="none" stroke="#e8101f" stroke-width="22"/><rect x="-530" y="-92" width="1060" height="184" rx="12" fill="none" stroke="#e8101f" stroke-width="6"/><text y="56" text-anchor="middle" ${LF} font-size="160" fill="#e8101f" letter-spacing="4">THE HIT LIST</text></g></g></g></svg>`;
  }
  // where the scope stops: random faces, never the same twice running, each stop shorter
  function sweep(n, seed) {
    const r = rnd(seed), list = []; let at = HL.on + .15, prev = -1, move = .5, hold = .55;
    while (at < HL.out - .2) { let i = Math.floor(r() * n); if (i === prev && n > 1) i = (i + 1) % n; list.push({ i, at, move, hold }); at += move + hold; prev = i; move = Math.max(.18, move * .85); hold = Math.max(.12, hold * .8); }
    return list;
  }
  function playHit(root, o) {
    const g = id => root.querySelector("#" + id), cl = (x, a, b) => Math.min(b, Math.max(a, x)), u = (t, a, d) => cl((t - a) / d, 0, 1), n = o.order.length, xs = o.xs, hy = o.hy;
    const stops = sweep(n, o.seed || 5), marks = [...root.querySelectorAll(".hlMk")];
    let raf = 0; const start = performance.now();
    const render = t => {
      // the lights buzz on
      const fl = t < HL.on ? ([.15, .3, .5, .55, .75, .8].some(x => t > x && t < x + .06) ? .1 : 1) : 0; g("hlDark").setAttribute("opacity", fl);
      // the scope: from the middle to each stop, a slight drift while it holds
      let p = [800, hy];
      for (const s of stops) { if (t < s.at) break; const from = p, to = [xs[s.i], hy]; const m = ease.io(u(t, s.at, s.move)); p = mix(from, to, m); }
      p = add(p, [Math.sin(t * 3.1) * 6, Math.cos(t * 2.3) * 5]);
      const open = ease.i(u(t, HL.out, .6)), r = 190 + 1700 * open;
      g("hlHole").setAttribute("cx", f1(p[0])); g("hlHole").setAttribute("cy", f1(p[1])); g("hlHole").setAttribute("r", f1(r));
      g("hlX").setAttribute("transform", `translate(${p.map(f1).join(" ")}) scale(${(r / 190).toFixed(3)})`); g("hlScope").setAttribute("opacity", t < HL.out + .6 ? 1 : 0);
      const locked = stops.some(s => t > s.at + s.move && t < s.at + s.move + s.hold); g("hlDot").setAttribute("opacity", locked && t % .2 < .12 ? 1 : .35);
      const s = 1 + .04 * Math.sin(t * .7) * (1 - open);
      // every face gets a target, then the stamp slams down
      marks.forEach((m, i) => { const q = u(t, HL.marks + i * Math.min(.14, 1 / n), .25); m.setAttribute("opacity", q > 0 ? 1 : 0); m.setAttribute("transform", `translate(0 -250) scale(${(2 - ease.o(q)).toFixed(3)}) rotate(${f1(90 * (1 - q) + t * 20)})`); });
      g("hlTint").setAttribute("opacity", (.35 * u(t, HL.marks, .8)).toFixed(2));
      const st = u(t, HL.stamp, .18), sh = t > HL.stamp + .18 && t < HL.stamp + .5 ? (1 - (t - HL.stamp - .18) / .32) * 16 : 0;
      g("hlStamp").setAttribute("opacity", st > 0 ? 1 : 0); g("hlStamp").setAttribute("transform", `translate(800 ${f1(Math.max(170, hy - 230))}) scale(${(st < 1 ? 3 - 2 * ease.i(st) : 1).toFixed(3)})`);
      g("hlCam").setAttribute("transform", `translate(${f1(800 - s * 800 + (Math.random() - .5) * sh)} ${f1(450 - s * 450 + (Math.random() - .5) * sh)}) scale(${s.toFixed(4)})`);
    };
    const frame = now => { render((now - start) / 1000); raf = requestAnimationFrame(frame); };
    raf = requestAnimationFrame(frame);
    return Object.assign(() => cancelAnimationFrame(raf), { at: render, stops });
  }

  /* ---------- The Final Duel: high noon on main street ---------- */
  // close-ups of each cowboy, they back away from each other pace by pace, a menacing stare each,
  // hands over the holsters, then they draw and THE FINAL DUEL lands
  const FD = { cut1: 2.0, wide: 3.7, walk: 4.0, stare1: 6.0, stare2: 6.6, hand1: 7.2, hand2: 7.5, draw: 7.8, title: 7.9 };
  const GROUND = 770, FK = .92, PACES = 5, PACE = .38;
  // a cowboy, feet at 0, facing the camera; flip puts the gun hand on the other side
  const HAT = col => `<path d="M-46 0Q-50 -58 -26 -66Q0 -54 26 -66Q50 -58 46 0Z" fill="${col}"/><path d="M-46 -10Q0 4 46 -10V0H-46Z" fill="#2d1a0d"/><path d="M-118 8Q-100 -14 -48 -4Q0 6 48 -4Q100 -14 118 8Q112 20 60 12Q0 4 -60 12Q-112 20 -118 8Z" fill="${col}"/><path d="M-118 8Q-112 20 -60 12Q0 4 60 12Q112 20 118 8" fill="none" stroke="#0004" stroke-width="4"/>`;
  function cowboy(id, c, flip, hat, vest) {
    const { skin, team } = tint(c), m = flip ? -1 : 1, jean = "#34466e", boot = "#5a3218";
    const leg = (s) => `<g id="${id}L${s}" transform="translate(${18 * s} -190)"><rect x="-21" y="0" width="42" height="168" rx="19" fill="${jean}"/><path d="M-22 150H22V178Q22 190 10 190H${s * m > 0 ? 44 : -44}Q${s * m > 0 ? 50 : -50} 178 ${s * m > 0 ? 34 : -34} 172H-22Z" fill="${boot}" transform="scale(${m} 1)"/><path d="M-22 186H22" stroke="#2d1a0d" stroke-width="6"/></g>`;
    const arm = (s, gun) => `<g id="${id}A${gun ? "g" : "o"}" transform="translate(${64 * s} -340)"><rect x="-17" y="-8" width="34" height="140" rx="16" fill="${team}"/><rect x="-17" y="96" width="34" height="18" fill="#0002"/>
      ${gun ? `<g id="${id}Gun" opacity="0" transform="translate(0 150)"><rect x="-9" y="-6" width="18" height="34" rx="4" fill="#4a2a14"/><rect x="-7" y="24" width="14" height="70" rx="3" fill="#7d8594"/><rect x="-11" y="20" width="22" height="20" rx="4" fill="#5d6574"/><circle cy="96" r="0" fill="#ffe14a" id="${id}Pop"/></g>` : ""}
      <circle id="${id}H${gun ? "g" : "o"}" cy="150" r="20" fill="${skin}"/></g>`;
    return `<g id="${id}"><ellipse cx="0" cy="6" rx="120" ry="16" fill="#0003"/><g transform="scale(${m} 1)">${leg(-1)}${leg(1)}
      <path d="M-62 -352Q-70 -260 -54 -186H54Q70 -260 62 -352Q0 -372 -62 -352Z" fill="${team}"/><path d="M-62 -352Q-72 -262 -56 -196H-14L-22 -330Q-30 -352 -62 -352Z" fill="${vest}"/><path d="M62 -352Q72 -262 56 -196H14L22 -330Q30 -352 62 -352Z" fill="${vest}"/>
      <circle cx="-34" cy="-300" r="9" fill="#e6c46a"/><path d="M-34 -312l3 8h8l-6 5 2 8-7-5-7 5 2-8-6-5h8z" fill="#e6c46a"/>
      <rect x="-60" y="-204" width="120" height="22" rx="4" fill="#2d1a0d"/><rect x="-14" y="-206" width="28" height="26" rx="4" fill="#e6c46a"/><rect x="-7" y="-199" width="14" height="12" rx="2" fill="#2d1a0d"/>
      <g transform="translate(96 -196) rotate(-8)"><path d="M-16 0H18L12 86Q0 96 -10 86Z" fill="#6b3a1a"/><path d="M-12 12H14" stroke="#3d200d" stroke-width="3"/><g id="${id}Grip"><rect x="-8" y="-40" width="18" height="44" rx="5" fill="#4a2a14"/><rect x="-11" y="-6" width="24" height="14" rx="4" fill="#5d6574"/></g></g>
      ${arm(-1, false)}${arm(1, true)}</g>
      <g transform="translate(0 -350)">${portrait(c, true).replace("<svg ", '<svg x="-78" y="-147" width="156" height="187" ')}
        <g id="${id}Mean" opacity="0"><path d="M-36 -79L-6 -70M36 -79L6 -70" stroke="#2a1a10" stroke-width="7" stroke-linecap="round"/><path d="M-26 -74H-8V-64H-26ZM8 -74H26V-64H8Z" fill="${skin}"/><path d="M-26 -64H-8M8 -64H26" stroke="#2a1a10" stroke-width="3"/></g>
        <g id="${id}Hat" transform="translate(0 -94)">${HAT(hat)}</g></g></g>`;
  }
  function town() {
    const shop = (x, w, h, col, sign, door) => `<g transform="translate(${x} ${GROUND - 40})"><rect x="0" y="${-h}" width="${w}" height="${h}" fill="${col}"/><rect x="0" y="${-h - 30}" width="${w}" height="34" fill="${col}"/><path d="M0 ${-h - 30}H${w}" stroke="#0003" stroke-width="6"/>
      ${[...Array(Math.floor(w / 26))].map((_, i) => `<path d="M${13 + i * 26} ${-h}V0" stroke="#0001" stroke-width="3"/>`).join("")}<rect x="${w / 2 - 150}" y="${-h + 16}" width="300" height="64" rx="6" fill="#2d1a0d"/><text x="${w / 2}" y="${-h + 64}" text-anchor="middle" ${LF} font-size="44" fill="#f2d28a">${sign}</text>
      <rect x="${w / 2 - (door ? 60 : 44)}" y="-150" width="${door ? 120 : 88}" height="150" fill="#3d200d"/>${door ? `<path d="M${w / 2 - 58} -110H${w / 2 - 2}V-40H${w / 2 - 58}ZM${w / 2 + 2} -110H${w / 2 + 58}V-40H${w / 2 + 2}Z" fill="#8a5a2b"/>` : ""}
      ${[w * .14, w * .86].map(cx => `<rect x="${cx - 40}" y="-200" width="80" height="80" fill="#1d2a3a"/><path d="M${cx} -200V-120M${cx - 40} -160H${cx + 40}" stroke="${col}" stroke-width="6"/>`).join("")}<rect x="-10" y="-12" width="${w + 20}" height="14" fill="#6b4320"/></g>`;
    return `<rect x="-400" y="-500" width="2400" height="${GROUND + 500}" fill="url(#fdSky)"/><circle cx="800" cy="250" r="150" fill="#fff1b8"/><circle cx="800" cy="250" r="230" fill="#ffd36b" opacity=".35"/>
      <path d="M-400 560L-260 470H-60L40 560ZM260 560L360 440H560L640 520L700 560ZM1000 560L1080 480H1240L1300 430H1460L1560 560ZM1700 560L1800 480H1960L2000 560Z" fill="#b5532a"/><path d="M-400 600Q400 540 2000 600V${GROUND}H-400Z" fill="#d98a4a"/>
      ${shop(-380, 420, 330, "#a8652f", "BANK")}${shop(60, 380, 300, "#c07a3c", "SALOON", 1)}${shop(1160, 380, 300, "#9a5a2a", "JAIL")}${shop(1560, 420, 330, "#b86e34", "HOTEL", 1)}
      <rect x="-400" y="${GROUND - 40}" width="2400" height="600" fill="#e2b06a"/>${[...Array(40)].map((_, i) => { const r = rnd(7 + i); return `<ellipse cx="${f1(-380 + r() * 2360)}" cy="${f1(GROUND - 20 + r() * 300)}" rx="${f1(10 + r() * 30)}" ry="${f1(3 + r() * 4)}" fill="#c9924e" opacity=".7"/>`; }).join("")}`;
  }
  // o: { a, b } avatars (a is the player whose turn it is), name, bname, fit
  function finalDuel(o) {
    const lt = (n, small, name, x) => `<g id="fdLt${n}" opacity="0" transform="translate(${x} 770)"><rect x="0" y="-70" width="${Math.max(360, 60 + name.length * 34)}" height="92" rx="10" fill="#2d1a0d" stroke="#e6c46a" stroke-width="5"/><text x="26" y="-36" ${RF} font-size="22" fill="#e6c46a">${small}</text><text x="24" y="8" ${LF} font-size="48" fill="#fff">${esc(name.toUpperCase())}</text></g>`;
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid ${o.fit}" aria-hidden="true"><defs><linearGradient id="fdSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b6fc4"/><stop offset=".5" stop-color="#f2a65a"/><stop offset="1" stop-color="#ffd98a"/></linearGradient></defs>
      <g id="fdCam">${town()}<g id="fdTw"><circle r="46" fill="none" stroke="#9a6a2a" stroke-width="5" stroke-dasharray="20 9"/><circle r="30" fill="none" stroke="#b9853f" stroke-width="5" stroke-dasharray="14 7"/><path d="M-40 -10Q0 30 40 -14M-30 26Q0 -30 34 22" stroke="#9a6a2a" stroke-width="4" fill="none"/></g>
      <g id="fdDust"></g>${cowboy("fdA", o.a, false, "#3a2414", "#6b3a1a")}${cowboy("fdB", o.b, true, "#1d1d22", "#3a3f4a")}</g>
      <text id="fdPace" x="800" y="200" text-anchor="middle" ${LF} font-size="150" fill="#fff" stroke="#2d1a0d" stroke-width="16" paint-order="stroke" opacity="0"></text>
      ${lt(1, "SADDLED UP", o.name, 60)}${lt(2, "THE CHALLENGER", o.bname, 60)}<path id="fdBars" d="M-3000 -3000H4600V110H-3000ZM-3000 790H4600V3900H-3000Z" fill="#000" opacity="0"/><rect id="fdFlash" x="-400" y="-400" width="2400" height="1700" fill="#fff" opacity="0"/>
      <g id="fdTitle" opacity="0" transform="translate(800 450)"><text y="-30" text-anchor="middle" ${LF} font-size="96" fill="#f2d28a" stroke="#2d1a0d" stroke-width="16" paint-order="stroke">THE FINAL</text><text y="130" text-anchor="middle" ${LF} font-size="210" fill="#d8101f" stroke="#2d1a0d" stroke-width="20" paint-order="stroke">DUEL</text></g></svg>`;
  }
  function playFinal(root) {
    const g = id => root.querySelector("#" + id), cl = (x, a, b) => Math.min(b, Math.max(a, x)), u = (t, a, d) => cl((t - a) / d, 0, 1);
    let raf = 0; const start = performance.now(), walkEnd = FD.walk + PACES * PACE;
    const where = t => { const w = u(t, FD.walk, PACES * PACE) * PACES, step = Math.floor(w), part = ease.io(w - step), d = (Math.min(step, PACES) + (step < PACES ? part : 0)) * 84; return { d, step, part, moving: t > FD.walk && t < walkEnd }; };
    const pose = (id, x, t, side) => {
      const W = where(t), sw = W.moving ? Math.sin(W.part * Math.PI) * 22 * (W.step % 2 ? 1 : -1) : 0, bob = W.moving ? -Math.sin(W.part * Math.PI) * 10 : 0;
      g(id).setAttribute("transform", `translate(${f1(x - side * W.d)} ${f1(GROUND + bob)}) scale(${FK})`);
      g(id + "L-1").setAttribute("transform", `translate(-18 -190) rotate(${f1(sw)})`); g(id + "L1").setAttribute("transform", `translate(18 -190) rotate(${f1(-sw)})`);
      // the gun arm: hangs, hovers over the holster, grips, then draws up toward the other cowboy
      const hover = u(t, FD.stare1 - .3, .5), dr = ease.o(u(t, FD.draw, .22)), twitch = t > FD.hand1 && t < FD.draw ? Math.sin(t * 38) * 3 : 0;
      g(id + "Ag").setAttribute("transform", `translate(64 -340) rotate(${f1(-14 * hover + twitch - 78 * dr + (W.moving ? -sw * .5 : 4 * (1 - hover)))})`);
      g(id + "Ao").setAttribute("transform", `translate(-64 -340) rotate(${f1(W.moving ? sw * .5 : 6)})`);
      g(id + "Gun").setAttribute("opacity", dr > .2 ? 1 : 0); g(id + "Grip").setAttribute("opacity", dr > .2 ? 0 : 1);
      g(id + "Hg").setAttribute("r", f1(20 + (t > FD.hand1 && t < FD.draw ? 2 * Math.abs(Math.sin(t * 19)) : 0)));
      g(id + "Mean").setAttribute("opacity", t > FD.stare1 - .1 ? 1 : 0);
      return x - side * W.d;
    };
    const render = t => {
      const ax = pose("fdA", 730, t, 1), bx = pose("fdB", 870, t, -1);
      // each close-up shows one cowboy alone
      g("fdB").setAttribute("opacity", t < FD.cut1 ? 0 : 1); g("fdA").setAttribute("opacity", t >= FD.cut1 && t < FD.wide ? 0 : 1);
      const head = GROUND - FK * 400, hip = GROUND - FK * 220, eyes = GROUND - FK * 420;
      // the shots
      let s, cx, cy;
      if (t < FD.cut1) { s = 2.6 + .25 * ease.io(t / FD.cut1); cx = ax; cy = head + 40; }
      else if (t < FD.wide) { s = 2.6 + .25 * ease.io((t - FD.cut1) / (FD.wide - FD.cut1)); cx = bx; cy = head + 40; }
      else if (t < FD.stare1) { const p = ease.io(u(t, FD.wide, 1.2)); s = 1.6 - .55 * p; cx = 800; cy = GROUND - 330 + 60 * p; }
      else if (t < FD.stare2) { s = 5.2 + .6 * u(t, FD.stare1, .6); cx = ax; cy = eyes; }
      else if (t < FD.hand1) { s = 5.2 + .6 * u(t, FD.stare2, .6); cx = bx; cy = eyes; }
      else if (t < FD.hand2) { s = 3.6; cx = ax + FK * 96; cy = hip + 30; }
      else if (t < FD.draw) { s = 3.6; cx = bx - FK * 96; cy = hip + 30; }
      else { const p = ease.o(u(t, FD.draw, .3)); s = 1.25 - .2 * p; cx = 800; cy = GROUND - 300; }
      cx = cl(cx, 800 / s - 400, 2000 - 800 / s); cy = cl(cy, 450 / s - 500, GROUND + 560 - 450 / s);
      const sh = t > FD.title && t < FD.title + .4 ? (1 - (t - FD.title) / .4) * 18 : 0;
      g("fdCam").setAttribute("transform", `translate(${f1(800 - s * cx + (Math.random() - .5) * sh)} ${f1(450 - s * cy + (Math.random() - .5) * sh)}) scale(${s.toFixed(4)})`);
      // a tumbleweed rolls through the wide shot
      const tw = u(t, FD.wide - .2, 3.2); g("fdTw").setAttribute("transform", `translate(${f1(1900 - 2300 * tw)} ${f1(GROUND - 46 - Math.abs(Math.sin(tw * 14)) * 40)}) rotate(${f1(-tw * 1400)})`);
      const W = where(t); g("fdPace").textContent = W.step >= 1 && W.step <= PACES ? String(W.step) : ""; g("fdPace").setAttribute("opacity", t > FD.walk && t < walkEnd + .35 && W.step >= 1 ? (1 - W.part * .5).toFixed(2) : 0);
      [[1, .25, FD.cut1 - .15], [2, FD.cut1 + .25, FD.wide - .15]].forEach(([n, a, b]) => { const v = Math.min(u(t, a, .3), 1 - u(t, b, .2)); g("fdLt" + n).setAttribute("opacity", v.toFixed(2)); g("fdLt" + n).setAttribute("transform", `translate(${f1(60 - 80 * (1 - ease.o(v)))} 770)`); });
      // letterbox bars for the stare-down
      g("fdBars").setAttribute("opacity", t > FD.stare1 && t < FD.draw ? 1 : 0);
      const fl = t > FD.title ? Math.max(0, 1 - (t - FD.title) / .35) : 0; g("fdFlash").setAttribute("opacity", (fl * .85).toFixed(2));
      ["fdA", "fdB"].forEach(id => g(id + "Pop").setAttribute("r", t > FD.title && t < FD.title + .15 ? 30 : 0));
      const ti = u(t, FD.title, .3); g("fdTitle").setAttribute("opacity", ti > 0 ? 1 : 0); g("fdTitle").setAttribute("transform", `translate(800 ${f1(430)}) scale(${(ti < 1 ? 2.6 - 1.6 * ease.o(ti) : 1 + .02 * Math.sin(t * 5)).toFixed(3)})`);
    };
    const frame = now => { render((now - start) / 1000); raf = requestAnimationFrame(frame); };
    raf = requestAnimationFrame(frame);
    return Object.assign(() => cancelAnimationFrame(raf), { at: render });
  }

  /* ---------- The winner: a shootout on main street, then the game show finale ---------- */
  const WN = { draw: .5, bang: .75, hatCut: 1.5, face: 2.3, raise: 2.4, spin: 3.5, holster: 4.0, poster: 4.5, stamp: 5.0, whip: 5.8, stage: 6.1, boom: 6.5, trophy: 7.0, crown: 8.1, champ: 8.5, len: 11.6 };
  const AX = 310, BX = 1290, CONF = ["#ffd400", "#e8101f", "#2a7fd4", "#3fae49", "#fff", "#f28a1c", "#c64bd4"];
  // o: { w, l, others: [chars], name, fit }
  function winner(o) {
    const { team } = tint(o.w), r = rnd(21), bust = (c, k, id) => { const { team: tm } = tint(c); return `<g ${id ? `id="${id}"` : ""} transform="scale(${k})"><path d="M-110 0Q-108 -190 -40 -206H40Q108 -190 110 0Z" fill="${tm}"/><g transform="translate(0 -200)">${portrait(c, true).replace("<svg ", '<svg x="-80" y="-148" width="160" height="192" ')}</g></g>`; };
    const conf = [...Array(140)].map((_, i) => `<rect class="wnC" x="-9" y="-5" width="18" height="10" rx="2" fill="${CONF[i % CONF.length]}" opacity="0"/>`).join("");
    const crowd = o.others.map((c, i) => { const n = o.others.length, x = 800 + (i - (n - 1) / 2) * Math.min(150, 1400 / Math.max(1, n)); return `<g class="wnFan" data-i="${i}" data-x="${f1(x)}">${bust(c, .55)}<circle class="wnHl" r="17" fill="${tint(c).skin}"/><circle class="wnHr" r="17" fill="${tint(c).skin}"/></g>`; }).join("");
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid ${o.fit}" aria-hidden="true"><defs><linearGradient id="fdSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b6fc4"/><stop offset=".5" stop-color="#f2a65a"/><stop offset="1" stop-color="#ffd98a"/></linearGradient>
      <radialGradient id="wnBg" cx=".5" cy=".4" r=".75"><stop offset="0" stop-color="#2b3bd6"/><stop offset=".6" stop-color="#121a6e"/><stop offset="1" stop-color="#05082a"/></radialGradient><linearGradient id="wnGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1a8"/><stop offset=".45" stop-color="#ffd400"/><stop offset="1" stop-color="#c98a00"/></linearGradient>
      <linearGradient id="wnBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient></defs>
      <g id="wnA"><g id="wnCam">${town()}<g id="wnHatFly" opacity="0">${HAT("#1d1d22")}</g><g id="wnGunDrop" opacity="0"><rect x="-9" y="-6" width="18" height="34" rx="4" fill="#4a2a14"/><rect x="-7" y="24" width="14" height="70" rx="3" fill="#7d8594"/></g><g id="wnDust" opacity="0">${[-50, -18, 20, 52].map((x, i) => `<circle cx="${x}" cy="${-10 - i % 2 * 12}" r="${26 + i * 4}" fill="#e8cf9c"/>`).join("")}</g>
        ${cowboy("wnW", o.w, false, "#3a2414", "#6b3a1a")}${cowboy("wnL", o.l, true, "#1d1d22", "#3a3f4a")}${[...Array(7)].map((_, i) => `<circle class="wnSm" r="14" fill="#f4f1ea" opacity="0"/>`).join("")}</g>
        <path id="wnBars" d="M-3000 -3000H4600V110H-3000ZM-3000 790H4600V3900H-3000Z" fill="#000" opacity="0"/>
        <g id="wnPoster" opacity="0"><g transform="rotate(-3)"><rect x="-300" y="-400" width="600" height="800" rx="8" fill="#e9d3a2"/><rect x="-300" y="-400" width="600" height="800" rx="8" fill="none" stroke="#b88a4a" stroke-width="10"/><path d="M-300 -330Q-280 -360 -240 -350M260 380Q290 360 300 330" stroke="#c9a46a" stroke-width="6" fill="none"/>
          <text y="-290" text-anchor="middle" ${LF} font-size="120" fill="#3d200d">WANTED</text><rect x="-190" y="-250" width="380" height="380" fill="${team}" stroke="#3d200d" stroke-width="8"/><g transform="translate(0 130)">${portrait(o.w, true).replace("<svg ", '<svg x="-170" y="-360" width="340" height="408" ')}</g><rect x="-190" y="-250" width="380" height="380" fill="none" stroke="#3d200d" stroke-width="8"/>
          <text y="210" text-anchor="middle" ${LF} font-size="${Math.min(84, 900 / Math.max(6, o.name.length))}" fill="#3d200d">${esc(o.name.toUpperCase())}</text><text y="272" text-anchor="middle" ${LF} font-size="36" fill="#6b3a1a">REWARD: BRAGGING RIGHTS</text>
          <g id="wnStamp" opacity="0"><g transform="rotate(-14)"><rect x="-270" y="-70" width="540" height="140" rx="14" fill="none" stroke="#d8101f" stroke-width="14"/><text y="40" text-anchor="middle" ${LF} font-size="112" fill="#d8101f">CHAMPION</text></g></g></g></g></g>
      <g id="wnB" opacity="0"><rect x="-1200" y="-900" width="4000" height="2700" fill="url(#wnBg)"/>${[...Array(26)].map((_, i) => `<circle class="wnBulb" data-i="${i}" cx="${-100 + i * 72}" cy="26" r="16" fill="#ffe9a8"/>`).join("")}
        <path id="wnBeam" d="M690 -40H910L1060 900H540Z" fill="url(#wnBeam)" opacity="0"/><rect x="-1200" y="760" width="4000" height="1200" fill="#0a0f45"/><path d="M-1200 760H2800" stroke="#ffd400" stroke-width="6"/>
        <g transform="translate(800 640)"><g id="wnStar"><path d="M-150 0Q-146 -128 -52 -146H52Q146 -128 150 0Z" fill="${team}"/><path d="M-52 -146Q0 -124 52 -146" stroke="#0003" stroke-width="6" fill="none"/><g transform="translate(0 -140)">${portrait(o.w, true).replace("<svg ", '<svg x="-100" y="-185" width="200" height="240" ')}</g></g></g><g id="wnCrown" opacity="0"><path d="M-74 0L-86 -70L-40 -32L0 -86L40 -32L86 -70L74 0Z" fill="url(#wnGold)" stroke="#8a5a00" stroke-width="5"/><rect x="-78" y="-8" width="156" height="22" rx="6" fill="url(#wnGold)" stroke="#8a5a00" stroke-width="5"/>${[-44, 0, 44].map(x => `<circle cx="${x}" cy="3" r="7" fill="#e8101f"/>`).join("")}</g>
        <g transform="translate(800 760)"><rect x="-260" y="-130" width="520" height="300" rx="10" fill="url(#wnGold)"/><rect x="-260" y="-130" width="520" height="34" fill="#fff" opacity=".35"/><text y="-24" text-anchor="middle" ${LF} font-size="${Math.min(100, 1100 / Math.max(5, o.name.length))}" fill="#3d200d">${esc(o.name.toUpperCase())}</text></g>
        <g id="wnTrophy" opacity="0"><path d="M-70 -200H70Q70 -80 0 -60Q-70 -80 -70 -200Z" fill="url(#wnGold)" stroke="#8a5a00" stroke-width="5"/><path d="M-70 -180Q-120 -180 -110 -130Q-100 -96 -56 -96M70 -180Q120 -180 110 -130Q100 -96 56 -96" fill="none" stroke="#c98a00" stroke-width="12"/><rect x="-12" y="-62" width="24" height="40" fill="#c98a00"/><rect x="-56" y="-24" width="112" height="28" rx="6" fill="url(#wnGold)" stroke="#8a5a00" stroke-width="5"/><path d="M-40 -186Q-30 -110 0 -96" stroke="#fff" stroke-width="8" opacity=".5" fill="none"/></g>
        ${crowd}<text id="wnChamp" x="800" y="190" text-anchor="middle" ${LF} font-size="140" fill="url(#wnGold)" stroke="#3d200d" stroke-width="14" paint-order="stroke" opacity="0">CHAMPION</text>${conf}</g>
      <path id="wnWhip" d="M-3000 -3000H4600V3900H-3000Z" fill="#fff" opacity="0"/></svg>`;
  }
  function playWin(root) {
    const g = id => root.querySelector("#" + id), cl = (x, a, b) => Math.min(b, Math.max(a, x)), u = (t, a, d) => cl((t - a) / d, 0, 1);
    const R2 = rnd(4), conf = [...root.querySelectorAll(".wnC")].map((el, i) => { const left = i % 2 === 0; return { el, x: left ? 60 : 1540, y: 920, vx: (left ? 1 : -1) * (300 + R2() * 700), vy: -(900 + R2() * 700), spin: (R2() - .5) * 1400, t0: WN.boom + (i < 70 ? 0 : .7) + R2() * .15, w: R2() * 6 }; });
    const fans = [...root.querySelectorAll(".wnFan")], smoke = [...root.querySelectorAll(".wnSm")], bulbs = [...root.querySelectorAll(".wnBulb")];
    const set = (id, a) => g(id).setAttribute("transform", a), rad = Math.PI / 180;
    let raf = 0; const start = performance.now();
    const render = t => {
      // ---- the shootout
      const hover = u(t, 0, .4), dw = ease.o(u(t, WN.draw, .2));
      let wa = -10 * hover - 82 * dw + (t < WN.draw ? Math.sin(t * 38) * 3 : 0), spin = 0;
      const up = ease.io(u(t, WN.raise, .35)), hol = ease.io(u(t, WN.holster, .35)); wa = wa + (-168 + 92) * up; wa = wa * (1 - hol);
      if (t > WN.spin) spin = 720 * ease.io(u(t, WN.spin, .45));
      set("wnW", `translate(${AX} ${GROUND}) scale(${FK})`); set("wnWAg", `translate(64 -340) rotate(${f1(wa)})`); set("wnWAo", "translate(-64 -340) rotate(6)"); set("wnWGun", `translate(0 150) rotate(${f1(spin)})`);
      g("wnWGun").setAttribute("opacity", t > WN.draw + .1 && hol < .9 ? 1 : 0); g("wnWGrip").setAttribute("opacity", t > WN.draw + .1 && hol < .9 ? 0 : 1);
      g("wnWPop").setAttribute("r", t > WN.bang && t < WN.bang + .12 ? 34 : 0); g("wnWMean").setAttribute("opacity", t < WN.face ? 1 : 0);
      // the loser is a beat slow, then the hat goes and the gun drops
      const la = t < WN.bang ? -45 * ease.o(u(t, WN.draw + .1, .25)) : -45 * (1 - ease.o(u(t, WN.bang, .3)));
      const jolt = t > WN.bang && t < WN.bang + .5 ? Math.sin((t - WN.bang) * 30) * (1 - (t - WN.bang) / .5) * 6 : 0;
      set("wnL", `translate(${BX} ${GROUND}) scale(${FK}) rotate(${f1(jolt)} 0 -100)`); set("wnLAg", `translate(64 -340) rotate(${f1(la)})`); set("wnLAo", "translate(-64 -340) rotate(6)");
      g("wnLGun").setAttribute("opacity", t > WN.draw + .15 && t < WN.bang ? 1 : 0); g("wnLGrip").setAttribute("opacity", t < WN.draw + .15 ? 1 : 0); g("wnLHat").setAttribute("opacity", t < WN.bang ? 1 : 0); g("wnLMean").setAttribute("opacity", t < WN.bang ? 1 : 0);
      const hf = u(t, WN.bang, .95), h0 = [BX, GROUND - FK * 444], h1 = [BX + 210, GROUND - 14];
      g("wnHatFly").setAttribute("opacity", t > WN.bang ? 1 : 0); set("wnHatFly", `translate(${f1(h0[0] + (h1[0] - h0[0]) * hf)} ${f1(h0[1] + (h1[1] - h0[1]) * hf - 260 * Math.sin(hf * Math.PI))}) rotate(${f1(1080 * ease.o(hf))}) scale(${FK})`);
      const gd = u(t, WN.bang, .5), g0 = [BX - 156, GROUND - 215]; g("wnGunDrop").setAttribute("opacity", t > WN.bang && t < WN.poster ? 1 : 0); set("wnGunDrop", `translate(${f1(g0[0] - 60 * gd)} ${f1(g0[1] + (GROUND - 20 - g0[1]) * gd * gd)}) rotate(${f1(-30 - 260 * gd)}) scale(${FK})`);
      const ds = u(t, WN.bang + .95, .7); g("wnDust").setAttribute("opacity", ds > 0 && ds < 1 ? (1 - ds).toFixed(2) : 0); set("wnDust", `translate(${h1[0]} ${GROUND}) scale(${(.6 + ds * .9).toFixed(2)})`);
      // smoke curls off the barrel while it is held up
      const m = [AX + FK * (64 + 246 * Math.sin(-wa * rad)), GROUND - FK * (340 + 246 * Math.cos(wa * rad) * -1)];
      smoke.forEach((s, i) => { const a = (t - WN.raise - .25 - i * .14), p = a / 1.4, blown = t > 2.9 ? (t - 2.9) * 160 : 0; s.setAttribute("opacity", p > 0 && p < 1 && t < WN.spin + .2 ? ((1 - p) * .8).toFixed(2) : 0); s.setAttribute("cx", f1(m[0] + Math.sin(a * 5 + i) * 10 + blown)); s.setAttribute("cy", f1(m[1] - p * 120)); s.setAttribute("r", f1(Math.max(1, 10 + p * 26))); });
      // the camera: wide for the draw, the hat in the dirt, the winner's smoking gun, then wide for the poster
      let s, cx, cy;
      if (t < WN.hatCut) { s = 1.15; cx = 800; cy = GROUND - 300; }
      else if (t < WN.face) { s = 3; cx = h1[0] - 40; cy = GROUND - 80; }
      else if (t < WN.poster) { s = 2.5 + .2 * u(t, WN.face, 2); cx = AX + 60; cy = GROUND - FK * 420; }
      else { s = 1.05; cx = 800; cy = GROUND - 320; }
      cx = cl(cx, 800 / s - 400, 2000 - 800 / s); cy = cl(cy, 450 / s - 500, GROUND + 560 - 450 / s);
      const sh = t > WN.bang && t < WN.bang + .3 ? (1 - (t - WN.bang) / .3) * 14 : t > WN.stamp && t < WN.stamp + .3 ? (1 - (t - WN.stamp) / .3) * 12 : 0;
      set("wnCam", `translate(${f1(800 - s * cx + (Math.random() - .5) * sh)} ${f1(450 - s * cy + (Math.random() - .5) * sh)}) scale(${s.toFixed(4)})`);
      g("wnBars").setAttribute("opacity", t > WN.face && t < WN.poster ? 1 : 0);
      const po = u(t, WN.poster, .3); g("wnPoster").setAttribute("opacity", po > 0 ? 1 : 0); set("wnPoster", `translate(800 450) scale(${(po < 1 ? .1 + .9 * ease.o(po) : 1).toFixed(3)}) rotate(${f1(-200 * (1 - ease.o(po)))})`);
      const sp = u(t, WN.stamp, .16); g("wnStamp").setAttribute("opacity", sp > 0 ? 1 : 0); set("wnStamp", `translate(0 -40) scale(${(sp < 1 ? 2.6 - 1.6 * ease.i(sp) : 1).toFixed(3)})`);
      // ---- the whip over to the game show stage
      const wp = u(t, WN.whip, .3); set("wnA", `translate(${f1(-2200 * ease.i(wp))} 0)`); g("wnA").setAttribute("opacity", wp < 1 ? 1 : 0);
      g("wnWhip").setAttribute("opacity", (Math.max(0, 1 - Math.abs(t - WN.stage) / .2) * .9).toFixed(2));
      const sb = t >= WN.stage; g("wnB").setAttribute("opacity", sb ? 1 : 0);
      if (!sb) return;
      const lit = u(t, WN.stage + .2, .3); g("wnBeam").setAttribute("opacity", lit.toFixed(2));
      bulbs.forEach((b, i) => b.setAttribute("opacity", (i + Math.floor(t * 8)) % 3 ? .35 : 1));
      set("wnStar", `scale(1.25) translate(0 ${f1(Math.sin(t * 4) * 3)})`);
      const tr = ease.o(u(t, WN.trophy, .9)); g("wnTrophy").setAttribute("opacity", tr > 0 ? 1 : 0); set("wnTrophy", `translate(1250 ${f1(1000 - 330 * tr)}) scale(1.4) rotate(${f1(Math.sin(t * 3) * 3)})`);
      // the crown drops onto the winner's head and bounces
      const cr = u(t, WN.crown, .5), hy = 640 - 1.25 * 288 + 1.25 * Math.sin(t * 4) * 3, bounce = cr < 1 ? (cr < .6 ? -600 * (1 - cr / .6) ** 2 : -30 * Math.sin((cr - .6) / .4 * Math.PI)) : 0;
      g("wnCrown").setAttribute("opacity", t > WN.crown ? 1 : 0); set("wnCrown", `translate(800 ${f1(hy + bounce)}) rotate(${f1(-6 + 6 * cr)})`);
      const ch = u(t, WN.champ, .35); g("wnChamp").setAttribute("opacity", ch > 0 ? 1 : 0); g("wnChamp").setAttribute("transform", `translate(800 190) scale(${(ch < 1 ? 2.4 - 1.4 * ease.o(ch) : 1 + .03 * Math.sin(t * 5)).toFixed(3)}) translate(-800 -190)`);
      fans.forEach((f, i) => { const x = +f.dataset.x, jump = Math.abs(Math.sin(t * 7 + i * 1.3)) * 22 * u(t, WN.boom, .3), clap = Math.abs(Math.sin(t * 11 + i)) * 24;
        f.setAttribute("transform", `translate(${x} ${f1(1000 - jump)})`); f.querySelector(".wnHl").setAttribute("transform", `translate(${f1(-30 + clap)} -150)`); f.querySelector(".wnHr").setAttribute("transform", `translate(${f1(30 - clap)} -150)`); });
      conf.forEach(c => { const a = t - c.t0; if (a < 0) return c.el.setAttribute("opacity", 0); const drag = Math.min(a, 1.2), x = c.x + c.vx * drag * .8 + Math.sin(a * 4 + c.w) * 30 * a, y = c.y + c.vy * drag + .5 * 1500 * drag * drag + Math.max(0, a - 1.2) * 140;
        c.el.setAttribute("opacity", y < 1000 ? 1 : 0); c.el.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(c.spin * a)}) scale(1 ${Math.cos(a * 9 + c.w).toFixed(2)})`); });
    };
    const frame = now => { render((now - start) / 1000); raf = requestAnimationFrame(frame); };
    raf = requestAnimationFrame(frame);
    return Object.assign(() => cancelAnimationFrame(raf), { at: render });
  }

  /* ---------- The Purge: a siren winds up over a city at night ---------- */
  // the skyline goes dark window by window under a sweeping red beam, everyone standing waits on a street corner
  // under a red searchlight, the siren peaks, and THE PURGE slams in at 7.4
  const PG = { street: 3.2, peak: 6.2, title: 7.4 };
  function purge(o) {
    const r = rnd(o.seed || 13), n = o.order.length, sp = n === 1 ? 0 : Math.min(250, 1100 / (n - 1)), k = Math.min(1.6, (n === 1 ? 300 : sp) / 150);
    o.xs = o.order.map((_, i) => 800 + (i - (n - 1) / 2) * sp); o.k = k;
    // the skyline: buildings with lit windows that go dark one by one
    const blds = [], wins = []; let x = -420;
    while (x < 2000) { const w = 120 + r() * 140, h = 220 + r() * 380, top = 640 - h; blds.push(`<rect x="${f1(x)}" y="${f1(top)}" width="${f1(w)}" height="${f1(h + 300)}" fill="${["#0d1030", "#11143a", "#0a0c26"][Math.floor(r() * 3)]}"/>`);
      if (r() < .35) blds.push(`<rect x="${f1(x + w / 2 - 3)}" y="${f1(top - 60)}" width="6" height="60" fill="#0d1030"/><circle cx="${f1(x + w / 2)}" cy="${f1(top - 62)}" r="5" fill="#ff2d3c" class="pgAir"/>`);
      for (let yy = top + 24; yy < 610; yy += 38) for (let xx = x + 16; xx < x + w - 24; xx += 30) if (r() < .55) wins.push(`<rect class="pgWin" data-t="${(.4 + r() * 2.6).toFixed(2)}" x="${f1(xx)}" y="${f1(yy)}" width="16" height="22" fill="#ffd36b"/>`);
      x += w + 8 + r() * 20; }
    const bust = (p, i) => { const { team } = tint(p.c); return `<g class="pgGuy" data-i="${i}" transform="translate(${f1(o.xs[i])} 820) scale(${k.toFixed(3)})"><path d="M-110 0Q-108 -190 -40 -206H40Q108 -190 110 0Z" fill="${team}"/><g class="pgHead"><g transform="translate(0 -200)">${portrait(p.c, true).replace("<svg ", '<svg x="-80" y="-148" width="160" height="192" ')}</g><path class="pgSweat" d="M66 -282Q74 -266 66 -258Q58 -266 66 -282Z" fill="#9fd8ff" opacity="0"/></g></g>`; };
    const SIREN = `<g id="pgSiren" transform="translate(420 360) scale(1.5)"><rect x="-14" y="0" width="28" height="700" fill="#4a5060"/><rect x="-40" y="-14" width="80" height="22" rx="6" fill="#3a3f4c"/>
      <g id="pgHorns">${[-1, 1].map(s => `<g transform="scale(${s} 1)"><path d="M20 -70L118 -110V-6L20 -40Z" fill="#c9ced8"/><ellipse cx="118" cy="-58" rx="14" ry="52" fill="#2a2e38"/><path d="M20 -70L118 -110" stroke="#eef0f4" stroke-width="5"/></g>`).join("")}</g>
      <rect x="-30" y="-92" width="60" height="78" rx="12" fill="#a9afbb"/><circle cy="-112" r="22" fill="#d8101f" id="pgBeacon"/><circle cy="-112" r="60" fill="#ff2d3c" opacity="0" id="pgGlow"/></g>`;
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid ${o.fit}" aria-hidden="true"><defs><linearGradient id="pgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05061a"/><stop offset=".7" stop-color="#1a1240"/><stop offset="1" stop-color="#3a1030"/></linearGradient>
      <radialGradient id="pgBeamG" cx="0" cy=".5" r="1"><stop offset="0" stop-color="#ff2d3c" stop-opacity=".75"/><stop offset="1" stop-color="#ff2d3c" stop-opacity="0"/></radialGradient><radialGradient id="pgSpot"><stop offset="0" stop-color="#ff3b47" stop-opacity=".55"/><stop offset=".7" stop-color="#ff3b47" stop-opacity=".25"/><stop offset="1" stop-color="#ff3b47" stop-opacity="0"/></radialGradient></defs>
      <g id="pgCity"><rect x="-500" y="-600" width="2600" height="2000" fill="url(#pgSky)"/>${[...Array(40)].map(() => `<circle cx="${f1(-400 + r() * 2400)}" cy="${f1(-400 + r() * 760)}" r="${f1(1 + r() * 2.4)}" fill="#fff" opacity="${(.3 + r() * .6).toFixed(2)}"/>`).join("")}<circle cx="1290" cy="120" r="70" fill="#f4ecd6"/><circle cx="1316" cy="104" r="66" fill="url(#pgSky)"/>
        ${blds.join("")}${wins.join("")}<rect x="-500" y="640" width="2600" height="800" fill="#07081a"/><g id="pgBeam" transform="translate(420 240)"><path d="M0 0L1700 -260V260Z" fill="url(#pgBeamG)"/><path d="M0 0L-1700 -260V260Z" fill="url(#pgBeamG)" transform="scale(1 1)"/></g>${SIREN}</g>
      <g id="pgStreet" opacity="0"><rect x="-500" y="-600" width="2600" height="2000" fill="#14101e"/>${[...Array(18)].map((_, i) => `<rect x="${-400 + (i % 6) * 420}" y="${-200 + Math.floor(i / 6) * 260}" width="160" height="120" rx="6" fill="#1d1730"/>`).join("")}
        <path d="M1460 820V220Q1460 180 1500 180H1560" stroke="#3a3f4c" stroke-width="18" fill="none"/><path d="M1520 180H1600L1580 210H1540Z" fill="#3a3f4c"/><path d="M1540 210L1440 820H1700L1580 210Z" fill="#ffd36b" opacity=".07"/>
        <rect x="-500" y="820" width="2600" height="40" fill="#3a3646"/><rect x="-500" y="860" width="2600" height="600" fill="#1c1a24"/>${o.order.map(bust).join("")}
        <rect id="pgDim" x="-500" y="-600" width="2600" height="2000" fill="#000" opacity=".35"/><ellipse id="pgSpotE" rx="320" ry="460" fill="url(#pgSpot)"/></g>
      <rect id="pgRed" x="-500" y="-600" width="2600" height="2000" fill="#d8101f" opacity="0"/>
      <g id="pgTitle" opacity="0" transform="translate(800 450)"><text y="70" text-anchor="middle" ${LF} font-size="230" fill="#ff2d3c" stroke="#2a0005" stroke-width="18" paint-order="stroke" letter-spacing="6">THE PURGE</text><text y="70" text-anchor="middle" ${LF} font-size="230" fill="none" stroke="#ffb3b8" stroke-width="3" opacity=".6" letter-spacing="6">THE PURGE</text>
        <path d="M-520 -40L-470 10L-500 60L-440 120M-120 -110L-90 -40L-140 20L-100 90M230 -100L270 -20L220 40L280 110M520 -60L480 20L530 70" stroke="#2a0005" stroke-width="9" fill="none" stroke-linecap="round"/></g></svg>`;
  }
  function playPurge(root, o) {
    const g = id => root.querySelector("#" + id), cl = (x, a, b) => Math.min(b, Math.max(a, x)), u = (t, a, d) => cl((t - a) / d, 0, 1);
    const wins = [...root.querySelectorAll(".pgWin")].map(e => [e, +e.dataset.t]), guys = [...root.querySelectorAll(".pgGuy")], air = [...root.querySelectorAll(".pgAir")], xs = o.xs;
    let raf = 0; const start = performance.now();
    const render = t => {
      const city = t < PG.street || t >= PG.peak, wind = u(t, .2, 2.6), spin = t * (2 + 9 * wind) + (t > PG.peak ? (t - PG.peak) * 14 : 0);
      g("pgCity").setAttribute("opacity", city ? 1 : 0); g("pgStreet").setAttribute("opacity", city ? 0 : 1);
      // the camera: wide on the skyline, then close on the siren as it peaks
      const pk = ease.io(u(t, PG.peak, .9)), s = t < PG.street ? 1 + .05 * u(t, 0, PG.street) : 1 + 1.4 * pk, sh = t > PG.peak ? Math.min(1, t - PG.peak) * 10 : 0;
      const cx = 800 + (420 - 800) * pk, cy = 450 + (250 - 450) * pk;
      g("pgCity").setAttribute("transform", `translate(${f1(800 - s * cx + (Math.random() - .5) * sh)} ${f1(450 - s * cy + (Math.random() - .5) * sh)}) scale(${s.toFixed(3)})`);
      g("pgHorns").setAttribute("transform", `scale(${Math.cos(spin).toFixed(3)} 1)`);
      g("pgBeam").setAttribute("transform", `translate(420 240) rotate(${f1(Math.sin(spin * .5) * 35)})`); g("pgBeam").setAttribute("opacity", (wind * (.6 + .4 * Math.abs(Math.sin(spin)))).toFixed(2));
      const bl = .5 + .5 * Math.sin(t * 12); g("pgBeacon").setAttribute("fill", bl > .5 ? "#ff4050" : "#8a0010"); g("pgGlow").setAttribute("opacity", (wind * bl * .6).toFixed(2));
      wins.forEach(([e, d]) => e.setAttribute("opacity", t > d ? 0 : 1)); air.forEach(e => e.setAttribute("opacity", bl > .5 ? 1 : .2));
      // the street corner: everyone waits, glancing around, while the red searchlight passes over them
      if (!city) {
        const p = u(t, PG.street + .2, PG.peak - PG.street - .4), lx = xs.length ? xs[0] - 260 + (xs[xs.length - 1] - xs[0] + 520) * (.5 - .5 * Math.cos(p * Math.PI * 2)) : 800;
        g("pgSpotE").setAttribute("cx", f1(lx)); g("pgSpotE").setAttribute("cy", "620");
        guys.forEach((e, i) => { const near = Math.max(0, 1 - Math.abs(xs[i] - lx) / 260), look = Math.sin(t * 3 + i * 1.7) * 7 - near * 4;
          e.querySelector(".pgHead").setAttribute("transform", `translate(${f1(look)} ${f1(near * 6)})`); e.querySelector(".pgSweat").setAttribute("opacity", near > .4 || (t * 2 + i) % 3 < .6 ? 1 : 0); });
      }
      const red = t > PG.peak ? (.15 + .25 * Math.max(0, Math.sin((t - PG.peak) * 9))) * (t < PG.title ? 1 : .9) : 0; g("pgRed").setAttribute("opacity", (t > PG.title && t < PG.title + .25 ? .85 : red).toFixed(2));
      const ti = u(t, PG.title, .3); g("pgTitle").setAttribute("opacity", ti > 0 ? 1 : 0); g("pgTitle").setAttribute("transform", `translate(${f1(800 + (t > PG.title && t < PG.title + .4 ? (Math.random() - .5) * 16 : 0))} 450) scale(${(ti < 1 ? 2.6 - 1.6 * ease.o(ti) : 1 + .02 * Math.sin(t * 6)).toFixed(3)})`);
    };
    const frame = now => { render((now - start) / 1000); raf = requestAnimationFrame(frame); };
    raf = requestAnimationFrame(frame);
    return Object.assign(() => cancelAnimationFrame(raf), { at: render });
  }
  return { ballpark, play, T, FW, lifeline, playLife, LT, BEATS, hotPotato, playHot, HT, tosses, pictureThis, playPic, PT, hitList, playHit, HL, finalDuel, playFinal, FD, PACES, PACE, winner, playWin, WN, purge, playPurge, PG };
})();
