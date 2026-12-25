// The avatar creator: a big preview, a tab for each part, and tiles to tap.
// CREATOR.open(el, look, onSave) fills el; onSave(look) runs when the player taps Done.
self.CREATOR = (() => {
  const L = LOOKS, esc = v => String(v ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
  const sw = c => `<span class="sw" style="background:${c}"></span>`;
  // Each tab: the key it sets, and its tiles. A tile is a small avatar (for shapes) or a swatch (for colors).
  const TABS = [
    ["Face", "face", a => L.FACE.map((n, i) => [n, L.draw({ ...a, face: i })])],
    ["Skin", "skin", () => L.SKIN.map(([n, c]) => [n, sw(c)])],
    ["Eyes", "eye", () => L.EYE.map(([n, c]) => [n, sw(c)])],
    ["Short hair", "hair", a => L.HAIR.map(([n, , long], i) => [n, L.draw({ ...a, hair: i, hat: 0 }), i, long]).filter(t => !t[3])],
    ["Long hair", "hair", a => L.HAIR.map(([n, , long], i) => [n, L.draw({ ...a, hair: i, hat: 0 }), i, long]).filter(t => t[3])],
    ["Hair color", "hc", () => L.HAIRC.map(([n, c]) => [n, sw(c)])],
    ["Facial hair", "fh", a => L.FACIAL.map(([n], i) => [n, L.draw({ ...a, fh: i, hat: 0 })])],
    ["Beard color", "fhc", () => [["Match hair", `<span class="sw match">=</span>`]].concat(L.HAIRC.map(([n, c]) => [n, sw(c)])), 1],
    ["Hat", "hat", a => L.HAT.map(([n], i) => [n, L.draw({ ...a, hat: i })])],
    ["Hat color", "hatc", () => L.HATC.map((c, i) => ["Color " + (i + 1), sw(c)])],
    ["Glasses", "specs", a => L.SPECS.map((n, i) => [n, L.draw({ ...a, specs: i })])],
    ["Shirt", "shirt", a => L.SHIRT.map((n, i) => [n, L.draw({ ...a, shirt: i })])],
    ["Shirt color", "top", () => L.TOPC.map(([n, c]) => [n, sw(c)])],
    ["Smile", "mouth", a => L.MOUTH.map((n, i) => [n, L.draw({ ...a, mouth: i })])],
    ["Background", "bg", () => L.BG.map((c, i) => ["Color " + (i + 1), sw(c)])],
  ];
  function open(el, look, onSave, name) {
    let a = L.clean(look), tab = L.HAIR[L.clean(look).hair]?.[2] ? 4 : 3;
    const css = `<style>
.cr{display:flex;flex-direction:column;gap:10px;color:#fff;font-family:Rubik,system-ui,sans-serif;max-width:640px;margin:0 auto}
.cr .top{display:flex;gap:12px;align-items:center}.cr .big{width:120px;height:144px;border-radius:14px;overflow:hidden;border:4px solid #ffd400;flex:none;box-shadow:0 6px 0 #0005}
.cr .big svg{width:100%;height:100%;display:block}.cr .side{display:flex;flex-direction:column;gap:8px;flex:1;min-width:0}
.cr input{font:800 18px Rubik,system-ui,sans-serif;padding:10px 12px;border-radius:10px;border:3px solid #ffd400;background:#fff;color:#11112a;width:100%;box-sizing:border-box;text-transform:uppercase}
.cr .tabs{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;scrollbar-width:none}.cr .tabs::-webkit-scrollbar{display:none}
.cr .tabs button{flex:none;font:800 13px Rubik,system-ui,sans-serif;text-transform:uppercase;padding:8px 12px;border-radius:99px;border:2px solid #ffffff55;background:#0b1a86;color:#fff;cursor:pointer}
.cr .tabs button[aria-pressed=true]{background:#ffd400;color:#11112a;border-color:#ffd400}
.cr .grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;padding:2px 2px 76px}
.cr .t{display:block;width:100%;padding:0 0 4px;border:3px solid transparent;border-radius:10px;background:#ffffff14;cursor:pointer;color:#fff;font:600 10px/1.2 Rubik,system-ui,sans-serif;overflow:hidden;text-align:center}
.cr .t .pic{display:block;position:relative;width:100%;height:calc((min(100vw,640px) - 60px) / 4 * 1.2);margin-bottom:3px}
.cr .t .pic>*{position:absolute;inset:0;margin:auto}.cr .t .pic>svg{width:100%;height:100%}.cr .t .nm{display:block;padding:0 2px;min-height:12px}
.cr .t[aria-pressed=true]{border-color:#ffd400;background:#ffd40033}
.cr .sw{width:44px;height:44px;border-radius:50%;border:3px solid #fff;display:block;box-shadow:0 2px 0 #0006}.cr .sw.match{background:#0b1a86;font:800 22px/38px Rubik,sans-serif;text-align:center}
.cr .row{display:flex;gap:8px}.cr .row.end{position:sticky;bottom:8px;z-index:2}.cr .row button{flex:1;font:800 15px Rubik,system-ui,sans-serif;text-transform:uppercase;padding:12px;border-radius:12px;border:0;cursor:pointer;box-shadow:0 4px 0 #0006}
.cr .rand{background:#fff;color:#11112a}.cr .done{background:#ffd400;color:#11112a}
</style>`;
    const draw = () => {
      const [label, key, tiles] = TABS[tab];
      el.innerHTML = css + `<div class="cr">
<div class="top"><div class="big">${L.draw(a)}</div><div class="side"><label style="font:800 12px Rubik,sans-serif;text-transform:uppercase;opacity:.85">Your name<input id="cr-name" maxlength="12" value="${esc(name || "")}" autocomplete="off"></label>
<div class="row"><button type="button" class="rand" id="cr-rand">🎲 Random</button></div></div></div>
<div class="tabs" role="toolbar" aria-label="Avatar parts">${TABS.map((t, i) => `<button type="button" data-tab="${i}" aria-pressed="${i === tab}">${t[0]}</button>`).join("")}</div>
<div class="grid" role="group" aria-label="${esc(label)}">${tiles(a).map(([n, pic, val], i) => { const v = val ?? (TABS[tab][3] ? i - 1 : i), on = (a[key] ?? -1) === v; return `<button type="button" class="t" data-v="${v}" aria-pressed="${on}" title="${esc(n)}"><span class="pic">${pic}</span><span class="nm">${esc(n)}</span></button>`; }).join("")}</div>
<div class="row end"><button type="button" class="done" id="cr-done">Done</button></div></div>`;
      el.querySelector(`[data-tab="${tab}"]`)?.scrollIntoView({ block: "nearest", inline: "center" });
    };
    el.onclick = e => {
      const b = e.target.closest("button"); if (!b) return;
      name = el.querySelector("#cr-name")?.value ?? name;
      if (b.dataset.tab) { tab = +b.dataset.tab; draw(); }
      else if (b.dataset.v !== undefined) { a = { ...a, [TABS[tab][1]]: +b.dataset.v }; const y = scrollY; draw(); scrollTo(0, y); }
      else if (b.id === "cr-rand") { a = L.random(); draw(); }
      else if (b.id === "cr-done") onSave(a, (name || "").trim().slice(0, 12));
    };
    draw();
  }
  return { open, TABS };
})();
