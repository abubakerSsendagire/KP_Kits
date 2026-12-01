/* Shared helpers: jersey artwork, money formatting, quote calculation. */
(function () {
  const KP = window.KP;
  let uidCounter = 0;

  /* ------------------------------------------------------------------
     Jersey artwork (SVG). viewBox 0 0 400 440.
     view: "front" | "back". Returns an SVG string with no external refs,
     so it can be used inline AND drawn onto a <canvas>.
  ------------------------------------------------------------------ */
  function bodyPath(view) {
    const dip = view === "front" ? 66 : 42;
    return `M138,28 L70,46 L6,118 L46,172 L82,148 L80,418 Q200,434 320,418 L318,148 L354,172 L394,118 L330,46 L262,28 Q200,${dip} 138,28 Z`;
  }
  const SLEEVE_L = "M100,40 L70,46 L6,118 L46,172 L82,148 Q86,88 100,40 Z";
  const SLEEVE_R = "M300,40 L330,46 L394,118 L354,172 L318,148 Q314,88 300,40 Z";
  const CUFF_L = "M6,118 L46,172 L55,164 L15,110 Z";
  const CUFF_R = "M394,118 L354,172 L345,164 L385,110 Z";

  function patternLayer(j) {
    const alt = j.alt || j.base;
    let s = "";
    switch (j.pattern) {
      case "stripes": {
        const w = j.stripeW || 36;
        for (let x = 200 - w / 2 - w * 2 * 6; x < 420; x += w * 2) s += `<rect x="${x}" y="0" width="${w}" height="440" fill="${alt}"/>`;
        break;
      }
      case "pinstripe":
        for (let x = 200 - 22 * 10; x < 420; x += 22) s += `<rect x="${x}" y="0" width="3" height="440" fill="${alt}"/>`;
        break;
      case "hoops":
        for (let y = 60; y < 440; y += 76) s += `<rect x="0" y="${y}" width="400" height="38" fill="${alt}"/>`;
        break;
      case "halves":
        s = `<rect x="200" y="0" width="200" height="440" fill="${alt}"/>`;
        break;
      case "sash":
        s = `<polygon points="70,0 140,0 430,370 430,450 400,450" fill="${alt}"/>`;
        break;
      case "centerband":
        if (j.band2) s += `<rect x="138" y="0" width="124" height="440" fill="${j.band2}"/>`;
        s += `<rect x="148" y="0" width="104" height="440" fill="${alt}"/>`;
        break;
      case "chevron":
        s = `<polygon points="0,150 200,250 400,150 400,196 200,296 0,196" fill="${alt}"/>`;
        break;
      case "tribands": {
        const b = j.bands || [alt, j.base, alt];
        s = `<rect x="0" y="150" width="400" height="34" fill="${b[0]}"/><rect x="0" y="184" width="400" height="34" fill="${b[1]}"/><rect x="0" y="218" width="400" height="34" fill="${b[2]}"/>`;
        break;
      }
      case "gradient":
        s = `<rect x="0" y="0" width="400" height="440" fill="url(#g${j._u})"/>`;
        break;
    }
    return s;
  }

  function initials(name) {
    return name.replace(/[^A-Za-zÀ-ÿ ]/g, "").split(/\s+/).filter(Boolean).slice(0, 3).map(w => w[0]).join("").toUpperCase();
  }

  function jerseySVG(j, opts = {}) {
    const view = opts.view || "front";
    const u = ++uidCounter;
    const jj = Object.assign({}, j, { _u: u });
    const body = bodyPath(view);
    const trim = j.trim || "#ffffff";
    const crest = view === "front"
      ? `<g transform="translate(262,104)"><path d="M-17,-18 L17,-18 L17,4 Q17,18 0,26 Q-17,18 -17,4 Z" fill="${trim}" opacity=".95"/><path d="M-13,-14 L13,-14 L13,3 Q13,14 0,21 Q-13,14 -13,3 Z" fill="${j.base}"/><text x="0" y="5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="${initials(j.club).length > 2 ? 8 : 10}" fill="${trim}">${initials(j.club)}</text></g>
         <text x="138" y="110" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="13" fill="${trim}" opacity=".85" letter-spacing="1">KP</text>`
      : "";
    const collar = view === "front"
      ? `<path d="M138,28 Q200,46 262,28 Q200,66 138,28 Z" fill="#000" opacity=".35"/><path d="M138,28 Q200,66 262,28" fill="none" stroke="${trim}" stroke-width="9" stroke-linecap="round"/>`
      : `<path d="M138,28 Q200,42 262,28" fill="none" stroke="${trim}" stroke-width="9" stroke-linecap="round"/>`;
    const extra = opts.extra || "";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 460" role="img" aria-label="${(j.club + " " + j.season + " " + j.kit).replace(/"/g, "")} ${view}">
  <defs>
    <clipPath id="c${u}"><path d="${body}"/></clipPath>
    <linearGradient id="g${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${j.base}"/><stop offset="1" stop-color="${j.alt || j.base}"/></linearGradient>
    <linearGradient id="sh${u}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".22" stop-color="#000" stop-opacity="0"/>
      <stop offset=".5" stop-color="#fff" stop-opacity=".07"/><stop offset=".78" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>
    <linearGradient id="sv${u}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>
    <radialGradient id="sd${u}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  </defs>
  <ellipse cx="200" cy="440" rx="150" ry="14" fill="url(#sd${u})"/>
  <g clip-path="url(#c${u})">
    <rect x="0" y="0" width="400" height="460" fill="${j.base}"/>
    ${patternLayer(jj)}
    ${j.sleeve ? `<path d="${SLEEVE_L}" fill="${j.sleeve}"/><path d="${SLEEVE_R}" fill="${j.sleeve}"/>` : ""}
    <path d="${CUFF_L}" fill="${trim}"/><path d="${CUFF_R}" fill="${trim}"/>
    <rect x="0" y="0" width="400" height="460" fill="url(#sh${u})"/>
    <rect x="0" y="0" width="400" height="460" fill="url(#sv${u})"/>
    <path d="M100,40 Q86,88 82,148 M300,40 Q314,88 318,148" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="2"/>
    <path d="M120,240 Q150,300 128,380 M290,210 Q262,290 286,370" fill="none" stroke="#000" stroke-opacity=".07" stroke-width="10" stroke-linecap="round"/>
    ${crest}
  </g>
  ${collar}
  <path d="${body}" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="2" stroke-linejoin="round"/>
  ${extra}
</svg>`;
  }

  /* Image for a jersey: owner photo if provided, otherwise drawn artwork. */
  function jerseyImageHTML(j, view) {
    if (j.photo && view !== "back") return `<img src="${j.photo}" alt="${j.club} ${j.season} ${j.kit} shirt" loading="lazy">`;
    return jerseySVG(j, { view });
  }

  /* ------------------------------------------------------------------ */
  const fmt = n => KP.business.currency + " " + Math.round(n).toLocaleString("en-US");

  /* Jersey price by version */
  const versionsOf = j => (j.versions && j.versions.length ? j.versions : ["normal"]).filter(v => KP.priceRules.versions[v]);
  const priceOf = (j, v) => KP.priceRules.versions[versionsOf(j).includes(v) ? v : versionsOf(j)[0]].price;
  const minPrice = j => Math.min(...versionsOf(j).map(v => KP.priceRules.versions[v].price));

  /* Quote — applies the owner's price rules exactly. */
  function calcQuote(j, d) {
    const R = KP.priceRules;
    const m = R.methods[d.method] || R.methods.print;
    const version = versionsOf(j).includes(d.version) ? d.version : versionsOf(j)[0];
    const hasText = !!((d.name || "").trim() || String(d.number ?? "").replace(/\D/g, ""));
    const lines = [{ label: `Jersey — ${R.versions[version].label}`, amount: R.versions[version].price }];
    const sz = (R.sizeSurcharge || {})[d.size] || 0;
    if (sz) lines.push({ label: `Size ${d.size} surcharge`, amount: sz });
    if (hasText) lines.push({ label: `Name & number — ${m.label}`, amount: m.perJersey });
    if (d.outline && hasText && R.outlineExtra) lines.push({ label: "Outlined lettering", amount: R.outlineExtra });
    const unit = lines.reduce((a, l) => a + l.amount, 0);
    const qty = Math.max(1, parseInt(d.qty, 10) || 1);
    const subtotal = unit * qty;
    const discount = R.bulk.percentOff && qty >= R.bulk.minQty ? subtotal * R.bulk.percentOff / 100 : 0;
    const total = Math.round((subtotal - discount) / R.roundTo) * R.roundTo;
    return { lines, unit, qty, subtotal, discount, total, version };
  }

  function waLink(text) {
    return `https://wa.me/${KP.business.whatsapp}?text=${encodeURIComponent(text)}`;
  }

  Object.assign(window.KP, { jerseySVG, jerseyImageHTML, fmt, calcQuote, waLink, initials, versionsOf, priceOf, minPrice });
})();
