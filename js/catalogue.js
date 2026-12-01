(function () {
  const KP = window.KP;
  const J = KP.jerseys;
  const $ = id => document.getElementById(id);
  const ALL_SIZES = KP.sizeGuide.map(s => s.size);

  /* ---------- header / static bits ---------- */
  $("headerWa").href = KP.waLink("Hi KP Kits! I have a question about your jerseys.");
  $("statCount").textContent = J.length;
  $("faqTurnaround").textContent = `Usually ${KP.business.turnaround}. Team orders of 5+ may take a little longer — we will confirm the date on WhatsApp.`;
  $("faqPrices").textContent = Object.values(KP.priceRules.versions).map(v => `${v.label} (${v.note.toLowerCase()}): ${KP.fmt(v.price)}`).join(" · ") + ". Current kits come in Normal or Fan version; retro shirts are Vintage.";
  $("footLoc").textContent = KP.business.location;
  $("sizeRows").innerHTML = KP.sizeGuide.map(s => {
    const extra = KP.priceRules.sizeSurcharge[s.size];
    return `<tr><td><strong>${s.size}</strong></td><td>${s.chest}</td><td>${s.length}</td><td>${extra ? "+" + KP.fmt(extra) : "—"}</td></tr>`;
  }).join("");

  /* ---------- hero: three personalised backs ---------- */
  const heroPicks = [
    { id: "fc-barcelona-2010-home", name: "KATO", num: "10", font: "Bebas Neue", col: "#edbb00" },
    { id: "arsenal-2005-home", name: "NAMBI", num: "7", font: "Graduate", col: "#d4b25a" },
    { id: "uga-24h", name: "CRANES", num: "9", font: "Russo One", col: "#111111" },
  ];
  $("heroArt").innerHTML = heroPicks.map((p, i) => {
    const j = J.find(x => x.id === p.id) || J[i];
    const extra = `<text x="200" y="122" text-anchor="middle" font-family="${p.font}" font-size="34" letter-spacing="2" fill="${p.col}">${p.name}</text>
      <text x="200" y="300" text-anchor="middle" font-family="${p.font}" font-size="160" fill="${p.col}">${p.num}</text>`;
    return `<div class="hero-shirt s${i}">${KP.jerseySVG(j, { view: "back", extra })}</div>`;
  }).join("");

  /* ---------- filter controls ---------- */
  const clubs = [...new Set(J.map(j => j.club))].sort((a, b) => a.localeCompare(b));
  $("fClub").insertAdjacentHTML("beforeend", clubs.map(c => `<option>${c}</option>`).join(""));
  const years = [...new Set(J.map(j => j.year))].sort((a, b) => b - a);
  $("fYear").insertAdjacentHTML("beforeend", years.map(y => `<option value="${y}">${y}</option>`).join(""));
  $("fSize").innerHTML = ALL_SIZES.map(s => `<button type="button" class="chip" data-size="${s}" aria-pressed="false">${s}</button>`).join("");

  const prices = J.map(j => KP.minPrice(j));
  const minP = Math.floor(Math.min(...prices) / 5000) * 5000;
  const maxP = Math.ceil(Math.max(...prices) / 5000) * 5000;
  const fPrice = $("fPrice");
  fPrice.min = minP; fPrice.max = maxP; fPrice.value = maxP;

  const state = { q: "", club: "", year: "", sizes: new Set(), max: maxP, sort: "featured" };

  /* ---------- render ---------- */
  function card(j) {
    const sizeQS = state.sizes.size === 1 ? "&s=" + [...state.sizes][0] : "";
    const sizes = ALL_SIZES.map(s => {
      const has = j.sizes.includes(s);
      return `<li class="${has ? "" : "out"}${state.sizes.has(s) && has ? " match" : ""}" title="${has ? "In stock" : "Out of stock"}">${s}</li>`;
    }).join("");
    return `<article class="card">
      <a class="card-img" href="designer.html?j=${j.id}${sizeQS}" aria-label="Customise ${j.club} ${j.season} ${j.kit}">
        ${j.tag ? `<span class="tag tag-${j.tag.toLowerCase()}">${j.tag}</span>` : ""}
        <div class="img front">${KP.jerseyImageHTML(j, "front")}</div>
      </a>
      <div class="card-body">
        <p class="card-meta">${j.league} · ${j.kit} · ${KP.versionsOf(j).map(v => KP.priceRules.versions[v].label).join(" / ")}</p>
        <h3>${j.club} <span>${j.season}</span></h3>
        <ul class="sizes-mini" aria-label="Sizes">${sizes}</ul>
        <div class="card-foot">
          <span class="price">${KP.versionsOf(j).length > 1 ? "<small>from</small> " : ""}${KP.fmt(KP.minPrice(j))}</span>
          <a class="btn btn-primary btn-sm" href="designer.html?j=${j.id}${sizeQS}">Customise</a>
        </div>
      </div>
    </article>`;
  }

  function apply() {
    const q = state.q.toLowerCase();
    let list = J.filter(j =>
      (!q || `${j.club} ${j.league} ${j.season} ${j.kit}`.toLowerCase().includes(q)) &&
      (!state.club || j.club === state.club) &&
      (!state.year || String(j.year) === state.year) &&
      (!state.sizes.size || [...state.sizes].every(s => j.sizes.includes(s))) &&
      KP.minPrice(j) <= state.max);
    const sorters = {
      "price-asc": (a, b) => KP.minPrice(a) - KP.minPrice(b),
      "price-desc": (a, b) => KP.minPrice(b) - KP.minPrice(a),
      "year-desc": (a, b) => b.year - a.year,
      "year-asc": (a, b) => a.year - b.year,
    };
    if (sorters[state.sort]) list = list.slice().sort(sorters[state.sort]);
    $("grid").innerHTML = list.map(card).join("");
    $("empty").hidden = list.length > 0;
    $("resultCount").textContent = `${list.length} of ${J.length} jerseys`;
    $("fPriceOut").textContent = KP.fmt(state.max);
  }

  /* ---------- events ---------- */
  $("fSearch").addEventListener("input", e => { state.q = e.target.value.trim(); apply(); });
  $("fClub").addEventListener("change", e => { state.club = e.target.value; apply(); });
  $("fYear").addEventListener("change", e => { state.year = e.target.value; apply(); });
  $("fSort").addEventListener("change", e => { state.sort = e.target.value; apply(); });
  fPrice.addEventListener("input", e => { state.max = +e.target.value; apply(); });
  $("fSize").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    const s = b.dataset.size;
    state.sizes.has(s) ? state.sizes.delete(s) : state.sizes.add(s);
    b.setAttribute("aria-pressed", state.sizes.has(s));
    apply();
  });
  function reset() {
    Object.assign(state, { q: "", club: "", year: "", max: maxP, sort: "featured" });
    state.sizes.clear();
    $("filters").reset(); fPrice.value = maxP;
    document.querySelectorAll("#fSize .chip").forEach(c => c.setAttribute("aria-pressed", "false"));
    apply();
  }
  $("fReset").addEventListener("click", reset);
  $("emptyReset").addEventListener("click", reset);
  $("filtersToggle").addEventListener("click", e => {
    const open = $("filters").classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open);
  });

  apply();
})();
