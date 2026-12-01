(function () {
  const KP = window.KP;
  const $ = id => document.getElementById(id);
  const J = KP.jerseys;
  const R = KP.priceRules;
  const canvas = $("preview");
  const ctx = canvas.getContext("2d");
  const S = 2; // canvas px per SVG unit (viewBox 400x460 -> 800x920)

  /* ---------------- state (from URL, validated) ---------------- */
  const p = new URLSearchParams(location.search);
  const pick = (val, list, key = "id") => (list.find(x => x[key] === val) || list[0])[key];
  const cleanName = s => (s || "").toUpperCase().replace(/[^A-Z .'\-]/g, "").replace(/\s+/g, " ").slice(0, 12);
  const cleanNum = s => (s || "").replace(/\D/g, "").slice(0, 2);

  const startJersey = J.find(j => j.id === p.get("j")) || J[0];
  const state = {
    j: startJersey.id,
    name: cleanName(p.get("n")),
    number: cleanNum(p.get("no")),
    font: pick(p.get("f"), KP.fonts),
    colour: KP.textColours.some(c => c.id === p.get("c")) ? p.get("c") : (startJersey.text || "white"),
    outline: p.get("o") === "1",
    layout: pick(p.get("l"), KP.layouts),
    size: startJersey.sizes.includes(p.get("s")) ? p.get("s") : (startJersey.sizes.includes("L") ? "L" : startJersey.sizes[0]),
    qty: Math.min(50, Math.max(1, parseInt(p.get("q"), 10) || 1)),
    method: R.methods[p.get("m")] ? p.get("m") : "print",
    version: KP.versionsOf(startJersey).includes(p.get("v")) ? p.get("v") : KP.versionsOf(startJersey)[0],
    view: "back",
  };
  if (p.get("ref") === "wa") $("sharedBanner").hidden = false;

  const jersey = () => J.find(j => j.id === state.j);
  const font = () => KP.fonts.find(f => f.id === state.font);
  const colour = () => KP.textColours.find(c => c.id === state.colour);
  const layout = () => KP.layouts.find(l => l.id === state.layout);

  /* ---------------- build controls ---------------- */
  $("dJersey").innerHTML = J.map(j => `<option value="${j.id}">${j.club} ${j.season} ${j.kit} — ${KP.versionsOf(j).length > 1 ? "from " : ""}${KP.fmt(KP.minPrice(j))}</option>`).join("");

  $("dFont").innerHTML = KP.fonts.map(f =>
    `<button type="button" role="radio" data-v="${f.id}" class="opt"><span class="font-sample" style="font-family:'${f.family}'">AB 10</span><small>${f.label}</small></button>`).join("");

  $("dColour").innerHTML = KP.textColours.map(c =>
    `<button type="button" role="radio" data-v="${c.id}" class="swatch" style="--sw:${c.hex}" title="${c.label}" aria-label="${c.label}"></button>`).join("");

  const layoutIcon = {
    classic: `<svg viewBox="0 0 40 40"><rect x="10" y="8" width="20" height="4" rx="1"/><rect x="13" y="16" width="14" height="16" rx="2"/></svg>`,
    arched: `<svg viewBox="0 0 40 40"><path d="M8 14 Q20 4 32 14" stroke-width="4" fill="none" stroke="currentColor" stroke-linecap="round"/><rect x="13" y="17" width="14" height="16" rx="2"/></svg>`,
    low: `<svg viewBox="0 0 40 40"><rect x="13" y="6" width="14" height="16" rx="2"/><rect x="10" y="27" width="20" height="4" rx="1"/></svg>`,
  };
  $("dLayout").innerHTML = KP.layouts.map(l =>
    `<button type="button" role="radio" data-v="${l.id}" class="opt">${layoutIcon[l.id]}<small>${l.label}</small></button>`).join("");

  $("outlinePrice").textContent = R.outlineExtra ? `(+${KP.fmt(R.outlineExtra)})` : "(free)";

  function buildSizes() {
    const j = jersey();
    $("dSize").innerHTML = KP.sizeGuide.map(s => {
      const ok = j.sizes.includes(s.size);
      const extra = R.sizeSurcharge[s.size];
      return `<option value="${s.size}" ${ok ? "" : "disabled"}>${s.size}${extra ? ` (+${(extra / 1000)}k)` : ""}${ok ? "" : " — out of stock"}</option>`;
    }).join("");
    if (!j.sizes.includes(state.size)) state.size = j.sizes.includes("L") ? "L" : j.sizes[0];
    $("dSize").value = state.size;
  }

  function methodsHTML() {
    return Object.entries(R.methods).map(([id, m]) =>
      `<button type="button" role="radio" data-v="${id}" class="opt method"><strong>${m.label}</strong><small>+${KP.fmt(m.perJersey)} for name &amp; number</small></button>`).join("");
  }
  function versionsHTML() {
    return KP.versionsOf(jersey()).map(v => {
      const x = R.versions[v];
      return `<button type="button" role="radio" data-v="${v}" class="opt method"><strong>${x.label} — ${KP.fmt(x.price)}</strong><small>${x.note}</small></button>`;
    }).join("");
  }

  function syncRadios(groupId, value) {
    document.querySelectorAll(`#${groupId} [role=radio]`).forEach(b => {
      const on = b.dataset.v === value;
      b.classList.toggle("active", on);
      b.setAttribute("aria-checked", on);
    });
  }

  /* ---------------- canvas drawing ---------------- */
  const imgCache = new Map();
  function jerseyImage(j, view) {
    const key = j.id + view + (j.photo || "");
    if (imgCache.has(key)) return Promise.resolve(imgCache.get(key));
    return new Promise(res => {
      const img = new Image();
      img.onload = () => { imgCache.set(key, img); res(img); };
      img.onerror = () => res(null);
      if (j.photo && view === "front") img.src = j.photo;
      else img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(KP.jerseySVG(j, { view }));
    });
  }

  function luminance(hex) {
    const n = parseInt(hex.slice(1), 16);
    const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
    return .2126 * r + .7152 * g + .0722 * b;
  }

  function setFont(size) {
    const f = font();
    ctx.font = `${size * S}px "${f.family}"`;
    if ("letterSpacing" in ctx) ctx.letterSpacing = (f.spacing * S) + "px";
  }
  // shrink font until text fits maxWidth (SVG units)
  function fitSize(text, size, maxW) {
    setFont(size);
    while (size > 10 && ctx.measureText(text).width > maxW * S) { size -= 1; setFont(size); }
    return size;
  }
  function paintText(drawFn) {
    const c = colour().hex;
    if (state.outline) {
      ctx.lineJoin = "round";
      ctx.strokeStyle = luminance(c) > 0.4 ? "#111111" : "#ffffff";
      ctx.lineWidth = 5 * S;
      drawFn("stroke");
    }
    ctx.fillStyle = c;
    drawFn("fill");
  }
  function straight(text, x, y) {
    paintText(mode => mode === "stroke" ? ctx.strokeText(text, x * S, y * S) : ctx.fillText(text, x * S, y * S));
  }
  function arched(text, cx, cy, r) {
    // characters placed along an arc whose top is at (cx, cy - r)
    const chars = [...text];
    const widths = chars.map(ch => ctx.measureText(ch).width / S);
    const total = widths.reduce((a, b) => a + b, 0);
    let a = -Math.PI / 2 - (total / r) / 2;
    const prevSpacing = ctx.letterSpacing;
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
    chars.forEach((ch, i) => {
      const w = widths[i];
      const mid = a + (w / 2) / r;
      ctx.save();
      ctx.translate((cx + r * Math.cos(mid)) * S, (cy + r * Math.sin(mid)) * S);
      ctx.rotate(mid + Math.PI / 2);
      paintText(mode => mode === "stroke" ? ctx.strokeText(ch, 0, 0) : ctx.fillText(ch, 0, 0));
      ctx.restore();
      a += w / r;
    });
    if ("letterSpacing" in ctx) ctx.letterSpacing = prevSpacing;
  }

  function drawLettering() {
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    const name = state.name.trim();
    const num = state.number;
    const L = state.layout;
    if (L === "classic") {
      if (name) { fitSize(name, 36, 220); straight(name, 200, 126); }
      if (num) { fitSize(num, 170, 210); straight(num, 200, 312); }
    } else if (L === "arched") {
      if (name) { fitSize(name, 34, 190); arched(name, 200, 300, 172); }
      if (num) { fitSize(num, 165, 210); straight(num, 200, 318); }
    } else {
      if (num) { fitSize(num, 160, 210); straight(num, 200, 262); }
      if (name) { fitSize(name, 32, 220); straight(name, 200, 312); }
    }
  }

  let drawToken = 0;
  async function draw() {
    const token = ++drawToken;
    const j = jersey();
    const f = font();
    try { await document.fonts.load(`40px "${f.family}"`); } catch (e) { /* offline: fallback font */ }
    const img = await jerseyImage(j, state.view);
    if (token !== drawToken) return; // a newer draw started
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Front with a real photo: show the photo on a light card and blend its white
    // background away (same multiply technique as the catalogue cards).
    const photoFront = !!(j.photo && state.view === "front");
    $("frontPhoto").hidden = !photoFront;
    canvas.hidden = photoFront;
    canvas.closest(".preview-card").classList.toggle("light", photoFront);
    if (photoFront) {
      if (!$("frontPhoto").src.endsWith(j.photo)) $("frontPhoto").src = j.photo;
      $("frontPhoto").alt = `${j.club} ${j.season} ${j.kit} shirt, front`;
    } else if (img) ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    if (state.view === "back") drawLettering();
    const bits = [j.club + " " + j.season, state.name.trim() || "No name", state.number ? "#" + state.number : "No number"];
    $("previewCaption").textContent = bits.join(" · ");
  }

  /* ---------------- quote, links, URL ---------------- */
  function designParams(extra = {}) {
    const q = new URLSearchParams({ j: state.j, v: state.version, n: state.name.trim(), no: state.number, f: state.font, c: state.colour, l: state.layout, s: state.size, q: state.qty, m: state.method });
    if (state.outline) q.set("o", "1");
    for (const [k, v] of Object.entries(extra)) q.set(k, v);
    return q;
  }
  function designLink() {
    return location.origin + location.pathname + "?" + designParams({ ref: "wa" }).toString();
  }

  function orderMessage(q) {
    const j = jersey();
    const m = R.methods[state.method];
    return [
      `Hi ${KP.business.name}! I'd like to order:`,
      ``,
      `• Jersey: ${j.club} ${j.season} ${j.kit} — ${R.versions[q.version].label} (${j.id})`,
      `• Size: ${state.size}  × ${q.qty}`,
      `• Name: ${state.name.trim() || "(none)"}`,
      `• Number: ${state.number || "(none)"}`,
      `• Font: ${font().label} | Colour: ${colour().label}${state.outline ? " + outline" : ""}`,
      `• Layout: ${layout().label} | Finish: ${m.label}`,
      `• Quote: ${KP.fmt(q.total)} (excl. delivery)${q.discount ? ` (incl. ${R.bulk.percentOff}% team discount)` : ""}`,
      ``,
      `My design: ${designLink()}`,
    ].join("\n");
  }

  function update() {
    const j = jersey();
    const q = KP.calcQuote(j, state);
    $("quoteLines").innerHTML = q.lines.map(l => `<li><span>${l.label}</span><span>${KP.fmt(l.amount)}</span></li>`).join("") +
      (q.qty > 1 ? `<li class="sub"><span>${KP.fmt(q.unit)} × ${q.qty}</span><span>${KP.fmt(q.subtotal)}</span></li>` : "") +
      (q.discount ? `<li class="disc"><span>Team discount (${R.bulk.percentOff}%)</span><span>−${KP.fmt(q.discount)}</span></li>` : "");
    $("quoteTotal").textContent = KP.fmt(q.total);
    $("mobileTotal").textContent = KP.fmt(q.total);
    const need = R.bulk.minQty - q.qty;
    $("bulkHint").textContent = !R.bulk.percentOff ? "" : q.discount ? `Team discount applied.` : need <= 2 && need > 0 ? `Add ${need} more for ${R.bulk.percentOff}% off the whole order.` : `${R.bulk.percentOff}% off orders of ${R.bulk.minQty}+ jerseys.`;
    const wa = KP.waLink(orderMessage(q));
    $("orderBtn").href = wa;
    $("mobileOrder").href = wa;
    $("jerseyInfo").textContent = `${j.league} · ${j.kit} kit · Sizes in stock: ${j.sizes.join(", ")}`;
    $("nameCount").textContent = `${state.name.length}/12`;
    $("dMethod").innerHTML = methodsHTML();
    $("dVersion").innerHTML = versionsHTML();
    syncRadios("dVersion", state.version);
    syncRadios("dFont", state.font);
    syncRadios("dColour", state.colour);
    syncRadios("dLayout", state.layout);
    syncRadios("dMethod", state.method);
    history.replaceState(null, "", "?" + designParams(p.get("ref") === "wa" ? { ref: "wa" } : {}).toString() + location.hash);
    draw();
  }

  /* ---------------- events ---------------- */
  $("dJersey").addEventListener("change", e => {
    state.j = e.target.value;
    state.colour = jersey().text || state.colour;
    if (!KP.versionsOf(jersey()).includes(state.version)) state.version = KP.versionsOf(jersey())[0];
    buildSizes(); update();
  });
  $("dName").addEventListener("input", e => {
    const v = cleanName(e.target.value);
    if (v !== e.target.value.toUpperCase()) flash("Only letters, spaces, . ' and - are allowed");
    e.target.value = v; state.name = v; update();
  });
  $("dNumber").addEventListener("input", e => { const v = cleanNum(e.target.value); e.target.value = v; state.number = v; update(); });
  const radio = (id, key) => $(id).addEventListener("click", e => {
    const b = e.target.closest("[role=radio]"); if (!b) return;
    state[key] = b.dataset.v; update();
  });
  radio("dFont", "font"); radio("dColour", "colour"); radio("dLayout", "layout"); radio("dMethod", "method"); radio("dVersion", "version");
  $("dOutline").addEventListener("change", e => { state.outline = e.target.checked; update(); });
  $("dSize").addEventListener("change", e => { state.size = e.target.value; update(); });
  const setQty = v => { state.qty = Math.min(50, Math.max(1, v || 1)); $("dQty").value = state.qty; update(); };
  $("dQty").addEventListener("change", e => setQty(parseInt(e.target.value, 10)));
  $("qtyMinus").addEventListener("click", () => setQty(state.qty - 1));
  $("qtyPlus").addEventListener("click", () => setQty(state.qty + 1));
  document.querySelectorAll(".view-toggle button").forEach(b => b.addEventListener("click", () => {
    state.view = b.dataset.view;
    document.querySelectorAll(".view-toggle button").forEach(x => { x.classList.toggle("active", x === b); x.setAttribute("aria-selected", x === b); });
    draw();
  }));

  /* ---- design image: shareable PNG with the spec printed on it ---- */
  async function designImageBlob() {
    const prevView = state.view;
    state.view = "back"; await draw();
    const W = 1080, H = 1350, out = document.createElement("canvas");
    out.width = W; out.height = H;
    const c = out.getContext("2d");
    c.fillStyle = "#0e0f12"; c.fillRect(0, 0, W, H);
    const g = c.createRadialGradient(W / 2, 520, 50, W / 2, 520, 620);
    g.addColorStop(0, "#2a2d36"); g.addColorStop(1, "#0e0f12");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.drawImage(canvas, (W - 800) / 2, 60, 800, 920);
    const j = jersey(), q = KP.calcQuote(j, state);
    c.textAlign = "left"; c.fillStyle = "#ffc629"; c.font = '64px "Bebas Neue", Arial';
    c.fillText(`${j.club} ${j.season}`.toUpperCase(), 80, 1080);
    c.fillStyle = "#ffffff"; c.font = '30px Arial';
    c.fillText(`Name: ${state.name.trim() || "—"}   Number: ${state.number || "—"}   Size: ${state.size} × ${q.qty}`, 80, 1136);
    c.fillText(`${R.versions[q.version].label} · ${font().label} · ${colour().label}${state.outline ? " + outline" : ""} · ${layout().label} · ${R.methods[state.method].label}`, 80, 1180);
    c.fillStyle = "#ffc629"; c.font = 'bold 34px Arial';
    c.fillText(`Quote: ${KP.fmt(q.total)}`, 80, 1240);
    c.fillStyle = "#8a8f99"; c.font = '24px Arial';
    c.fillText(`${KP.business.name} · design ${new Date().toISOString().slice(0, 10)}`, 80, 1300);
    if (prevView !== "back") { state.view = prevView; draw(); }
    return new Promise(res => out.toBlob(res, "image/png"));
  }
  const fileName = () => `KPKits-${state.j}-${(state.name.trim() || "design").replace(/\W+/g, "")}${state.number}.png`;
  const canShareFiles = !!(navigator.canShare && navigator.canShare({ files: [new File([""], "x.png", { type: "image/png" })] }));
  if (canShareFiles) $("shareImgLabel").textContent = "Share design image";
  $("shareImg").addEventListener("click", async () => {
    const blob = await designImageBlob();
    const file = new File([blob], fileName(), { type: "image/png" });
    if (canShareFiles) {
      try { await navigator.share({ files: [file], title: "My KP Kits design", text: designLink() }); return; }
      catch (e) { if (e.name === "AbortError") return; }
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = file.name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    flash("Design image saved");
  });
  $("copyLink").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(designLink()); flash("Design link copied"); }
    catch (e) { prompt("Copy this link:", designLink()); }
  });

  let toastT;
  function flash(msg) {
    const t = $("toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ---------------- init ---------------- */
  $("dJersey").value = state.j;
  $("dName").value = state.name;
  $("dNumber").value = state.number;
  $("dOutline").checked = state.outline;
  $("dQty").value = state.qty;
  buildSizes();
  update();
  document.fonts && document.fonts.ready.then(draw);
})();
