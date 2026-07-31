// [code, name, region] - static list used for client-side autocomplete and
// for turning the /v2/visa/map country-code buckets into readable results.
const COUNTRIES = [
["DZ","Algeria","Africa"],["AO","Angola","Africa"],["BJ","Benin","Africa"],["BW","Botswana","Africa"],
["BF","Burkina Faso","Africa"],["BI","Burundi","Africa"],["CV","Cabo Verde","Africa"],["CM","Cameroon","Africa"],
["CF","Central African Republic","Africa"],["TD","Chad","Africa"],["KM","Comoros","Africa"],["CG","Congo","Africa"],
["CD","DR Congo","Africa"],["CI","Cote d'Ivoire","Africa"],["DJ","Djibouti","Africa"],["EG","Egypt","Africa"],
["GQ","Equatorial Guinea","Africa"],["ER","Eritrea","Africa"],["SZ","Eswatini","Africa"],["ET","Ethiopia","Africa"],
["GA","Gabon","Africa"],["GM","Gambia","Africa"],["GH","Ghana","Africa"],["GN","Guinea","Africa"],
["GW","Guinea-Bissau","Africa"],["KE","Kenya","Africa"],["LS","Lesotho","Africa"],["LR","Liberia","Africa"],
["LY","Libya","Africa"],["MG","Madagascar","Africa"],["MW","Malawi","Africa"],["ML","Mali","Africa"],
["MR","Mauritania","Africa"],["MU","Mauritius","Africa"],["MA","Morocco","Africa"],["MZ","Mozambique","Africa"],
["NA","Namibia","Africa"],["NE","Niger","Africa"],["NG","Nigeria","Africa"],["RW","Rwanda","Africa"],
["ST","Sao Tome and Principe","Africa"],["SN","Senegal","Africa"],["SC","Seychelles","Africa"],["SL","Sierra Leone","Africa"],
["SO","Somalia","Africa"],["ZA","South Africa","Africa"],["SS","South Sudan","Africa"],["SD","Sudan","Africa"],
["TZ","Tanzania","Africa"],["TG","Togo","Africa"],["TN","Tunisia","Africa"],["UG","Uganda","Africa"],
["EH","Western Sahara","Africa"],["ZM","Zambia","Africa"],["ZW","Zimbabwe","Africa"],
["AF","Afghanistan","Asia"],["AM","Armenia","Asia"],["AZ","Azerbaijan","Asia"],["BH","Bahrain","Asia"],
["BD","Bangladesh","Asia"],["BT","Bhutan","Asia"],["BN","Brunei","Asia"],["KH","Cambodia","Asia"],
["CN","China","Asia"],["GE","Georgia","Asia"],["HK","Hong Kong","Asia"],["IN","India","Asia"],
["ID","Indonesia","Asia"],["IR","Iran","Asia"],["IQ","Iraq","Asia"],["IL","Israel","Asia"],
["JP","Japan","Asia"],["JO","Jordan","Asia"],["KZ","Kazakhstan","Asia"],["KW","Kuwait","Asia"],
["KG","Kyrgyzstan","Asia"],["LA","Laos","Asia"],["LB","Lebanon","Asia"],["MO","Macao","Asia"],
["MY","Malaysia","Asia"],["MV","Maldives","Asia"],["MN","Mongolia","Asia"],["MM","Myanmar","Asia"],
["NP","Nepal","Asia"],["KP","North Korea","Asia"],["OM","Oman","Asia"],["PK","Pakistan","Asia"],
["PS","Palestine","Asia"],["PH","Philippines","Asia"],["QA","Qatar","Asia"],["SA","Saudi Arabia","Asia"],
["SG","Singapore","Asia"],["KR","South Korea","Asia"],["LK","Sri Lanka","Asia"],["SY","Syria","Asia"],
["TW","Taiwan","Asia"],["TJ","Tajikistan","Asia"],["TH","Thailand","Asia"],["TL","Timor-Leste","Asia"],
["TR","Turkey","Asia"],["TM","Turkmenistan","Asia"],["AE","United Arab Emirates","Asia"],["UZ","Uzbekistan","Asia"],
["VN","Vietnam","Asia"],["YE","Yemen","Asia"],
["AL","Albania","Europe"],["AD","Andorra","Europe"],["AT","Austria","Europe"],["BY","Belarus","Europe"],
["BE","Belgium","Europe"],["BA","Bosnia and Herzegovina","Europe"],["BG","Bulgaria","Europe"],["HR","Croatia","Europe"],
["CY","Cyprus","Europe"],["CZ","Czechia","Europe"],["DK","Denmark","Europe"],["EE","Estonia","Europe"],
["FO","Faroe Islands","Europe"],["FI","Finland","Europe"],["FR","France","Europe"],["DE","Germany","Europe"],
["GI","Gibraltar","Europe"],["GR","Greece","Europe"],["GL","Greenland","Europe"],["GG","Guernsey","Europe"],
["HU","Hungary","Europe"],["IS","Iceland","Europe"],["IE","Ireland","Europe"],["IM","Isle of Man","Europe"],
["IT","Italy","Europe"],["JE","Jersey","Europe"],["XK","Kosovo","Europe"],["LV","Latvia","Europe"],
["LI","Liechtenstein","Europe"],["LT","Lithuania","Europe"],["LU","Luxembourg","Europe"],["MT","Malta","Europe"],
["MD","Moldova","Europe"],["MC","Monaco","Europe"],["ME","Montenegro","Europe"],["NL","Netherlands","Europe"],
["MK","North Macedonia","Europe"],["NO","Norway","Europe"],["PL","Poland","Europe"],["PT","Portugal","Europe"],
["RO","Romania","Europe"],["RU","Russia","Europe"],["SM","San Marino","Europe"],["RS","Serbia","Europe"],
["SK","Slovakia","Europe"],["SI","Slovenia","Europe"],["ES","Spain","Europe"],["SE","Sweden","Europe"],
["CH","Switzerland","Europe"],["UA","Ukraine","Europe"],["GB","United Kingdom","Europe"],["VA","Vatican City","Europe"],
["AI","Anguilla","North America"],["AG","Antigua and Barbuda","North America"],["AW","Aruba","North America"],
["BS","Bahamas","North America"],["BB","Barbados","North America"],["BZ","Belize","North America"],
["BM","Bermuda","North America"],["VG","British Virgin Islands","North America"],["CA","Canada","North America"],
["KY","Cayman Islands","North America"],["CR","Costa Rica","North America"],["CU","Cuba","North America"],
["CW","Curacao","North America"],["DM","Dominica","North America"],["DO","Dominican Republic","North America"],
["SV","El Salvador","North America"],["GD","Grenada","North America"],["GP","Guadeloupe","North America"],
["GT","Guatemala","North America"],["HT","Haiti","North America"],["HN","Honduras","North America"],
["JM","Jamaica","North America"],["MQ","Martinique","North America"],["MX","Mexico","North America"],
["MS","Montserrat","North America"],["NI","Nicaragua","North America"],["PA","Panama","North America"],
["PR","Puerto Rico","North America"],["KN","Saint Kitts and Nevis","North America"],["LC","Saint Lucia","North America"],
["MF","Saint Martin","North America"],["VC","Saint Vincent and the Grenadines","North America"],
["SX","Sint Maarten","North America"],["TC","Turks and Caicos Islands","North America"],
["TT","Trinidad and Tobago","North America"],["US","United States","North America"],
["AR","Argentina","South America"],["BO","Bolivia","South America"],["BR","Brazil","South America"],
["CL","Chile","South America"],["CO","Colombia","South America"],["EC","Ecuador","South America"],
["GF","French Guiana","South America"],["GY","Guyana","South America"],["PY","Paraguay","South America"],
["PE","Peru","South America"],["SR","Suriname","South America"],["UY","Uruguay","South America"],
["VE","Venezuela","South America"],
["AU","Australia","Oceania"],["FJ","Fiji","Oceania"],["PF","French Polynesia","Oceania"],["KI","Kiribati","Oceania"],
["MH","Marshall Islands","Oceania"],["FM","Micronesia","Oceania"],["NC","New Caledonia","Oceania"],
["NR","Nauru","Oceania"],["NZ","New Zealand","Oceania"],["PW","Palau","Oceania"],["PG","Papua New Guinea","Oceania"],
["WS","Samoa","Oceania"],["SB","Solomon Islands","Oceania"],["TO","Tonga","Oceania"],["TV","Tuvalu","Oceania"],
["VU","Vanuatu","Oceania"]
];

const COUNTRY_BY_CODE = {};
COUNTRIES.forEach(([code, name, region]) => COUNTRY_BY_CODE[code] = { name, region });

const CATEGORY = {
  green:  { label: "Visa Free",       cls: "vc-badge-free",     filter: "free" },
  blue:   { label: "Visa on Arrival", cls: "vc-badge-voa",       filter: "voa" },
  yellow: { label: "eTA Required",    cls: "vc-badge-eta",       filter: "eta" },
  red:    { label: "Visa Required",   cls: "vc-badge-required", filter: "required" }
};

function debounce(fn, delay) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}

function keyConfigured() {
  return typeof API_KEY === "string" && API_KEY && API_KEY !== "YOUR_KEY_HERE";
}

async function apiRequest(path, body) {
  if (!keyConfigured()) throw new Error("CONFIG_MISSING");
  let res;
  try {
    res = await fetch(CONFIG.API_BASE_URL + path, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-RapidAPI-Host": "visa-requirement.p.rapidapi.com",
        "X-RapidAPI-Key": CONFIG.RAPIDAPI_KEY
      },
      body: JSON.stringify(body)
    });
  } catch (e) {
    throw new Error("Network error - please check your connection and try again.");
  }
  let json;
  try { json = await res.json(); } catch (e) { throw new Error("The API returned an invalid response."); }
  if (!res.ok || json.error) throw new Error(json.message || `API error (${res.status})`);
  return json.data;
}

class VisaApp {
  constructor() {
    this.checkFrom = null;
    this.checkTo = null;
    this.browseOrigin = null;
    this.results = [];
    this.page = 1;
    this.pageSize = 12;
    this.viewMode = "grid";

    this.cacheDom();
    this.bindEvents();
    this.setupAutocomplete(this.fromInput, this.fromList, code => this.checkFrom = code);
    this.setupAutocomplete(this.toInput, this.toList, code => this.checkTo = code);
    this.setupAutocomplete(this.originInput, this.originList, code => this.browseOrigin = code);

    if (!keyConfigured()) this.configWarning.hidden = false;
  }

  cacheDom() {
    this.configWarning = document.getElementById("config-warning");
    this.fromInput = document.getElementById("from-country");
    this.toInput = document.getElementById("to-country");
    this.fromList = document.getElementById("from-country-list");
    this.toList = document.getElementById("to-country-list");
    this.checkBtn = document.getElementById("check-btn");
    this.checkLoading = document.getElementById("check-loading");
    this.checkError = document.getElementById("check-error");
    this.checkErrorMsg = document.getElementById("check-error-msg");
    this.checkRetry = document.getElementById("check-retry");
    this.checkResult = document.getElementById("check-result");

    this.originInput = document.getElementById("origin-country");
    this.originList = document.getElementById("origin-country-list");
    this.filterVisa = document.getElementById("filter-visa");
    this.filterRegion = document.getElementById("filter-region");
    this.sortBy = document.getElementById("sort-by");
    this.searchBtn = document.getElementById("search-btn");
    this.browseLoading = document.getElementById("browse-loading");
    this.browseError = document.getElementById("browse-error");
    this.browseErrorMsg = document.getElementById("browse-error-msg");
    this.browseRetry = document.getElementById("browse-retry");

    this.stats = document.getElementById("stats");
    this.statTotal = document.getElementById("stat-total");
    this.statFree = document.getElementById("stat-free");
    this.statRequired = document.getElementById("stat-required");

    this.resultsSection = document.getElementById("results-section");
    this.resultsContainer = document.getElementById("results-container");
    this.viewGridBtn = document.getElementById("view-grid");
    this.viewListBtn = document.getElementById("view-list");
    this.prevBtn = document.getElementById("prev-page");
    this.nextBtn = document.getElementById("next-page");
    this.pageLabel = document.getElementById("page-label");

    this.modalOverlay = document.getElementById("modal-overlay");
    this.modalBody = document.getElementById("modal-body");
    this.modalClose = document.getElementById("modal-close");
  }

  bindEvents() {
    this.checkBtn.addEventListener("click", () => this.runCheck());
    this.checkRetry.addEventListener("click", () => this.runCheck());
    this.searchBtn.addEventListener("click", () => this.runSearch());
    this.browseRetry.addEventListener("click", () => this.runSearch());

    [this.filterVisa, this.filterRegion, this.sortBy].forEach(el =>
      el.addEventListener("change", () => { this.page = 1; this.renderResults(); }));

    this.viewGridBtn.addEventListener("click", () => this.setView("grid"));
    this.viewListBtn.addEventListener("click", () => this.setView("list"));
    this.prevBtn.addEventListener("click", () => { if (this.page > 1) { this.page--; this.renderResults(); } });
    this.nextBtn.addEventListener("click", () => {
      if (this.page < this.totalPages()) { this.page++; this.renderResults(); }
    });

    this.modalClose.addEventListener("click", () => this.closeModal());
    this.modalOverlay.addEventListener("click", e => { if (e.target === this.modalOverlay) this.closeModal(); });
  }

  setupAutocomplete(input, list, onSelect) {
    const render = debounce(() => {
      const q = input.value.trim().toLowerCase();
      if (!q) { list.classList.remove("vc-open"); list.innerHTML = ""; return; }
      const matches = COUNTRIES.filter(c => c[1].toLowerCase().includes(q)).slice(0, 8);
      if (!matches.length) { list.classList.remove("vc-open"); list.innerHTML = ""; return; }
      list.innerHTML = matches.map(c => `<div class="vc-suggestion-item" data-code="${c[0]}">${c[1]}</div>`).join("");
      list.classList.add("vc-open");
    }, 200);

    input.addEventListener("input", () => { input.dataset.code = ""; render(); });
    list.addEventListener("click", e => {
      const item = e.target.closest(".vc-suggestion-item");
      if (!item) return;
      input.value = item.textContent;
      input.dataset.code = item.dataset.code;
      onSelect(item.dataset.code);
      list.classList.remove("vc-open");
    });
    document.addEventListener("click", e => {
      if (e.target !== input) list.classList.remove("vc-open");
    });
  }

  // ---- Check Specific Destination ----

  async runCheck() {
    const from = this.fromInput.dataset.code;
    const to = this.toInput.dataset.code;
    if (!from || !to) { alert("Please pick a country from the suggestions for both fields."); return; }

    this.checkError.hidden = true;
    this.checkResult.hidden = true;
    this.checkLoading.hidden = false;
    this.checkBtn.disabled = true;
    try {
      const data = await apiRequest("/v2/visa/check", { passport: from, destination: to });
      this.checkResult.innerHTML = this.buildDetailHtml(data);
      this.checkResult.hidden = false;
    } catch (e) {
      this.checkErrorMsg.textContent = this.friendlyError(e);
      this.checkError.hidden = false;
    } finally {
      this.checkLoading.hidden = true;
      this.checkBtn.disabled = false;
    }
  }

  friendlyError(e) {
    if (e.message === "CONFIG_MISSING") return "No API key configured - add one to api-key.js.";
    return e.message || "Something went wrong. Please try again.";
  }

  buildDetailHtml(data) {
    const p = data.passport, d = data.destination, vr = data.visa_rules || {}, mr = data.mandatory_registration;
    const rule = color => CATEGORY[color] || CATEGORY.red;

    let html = `<div class="vc-detail-block"><h3>${p.name} &rarr; ${d.name}</h3>
      <div class="vc-detail-row"><span>Capital</span><span>${d.capital || "-"}</span></div>
      <div class="vc-detail-row"><span>Currency</span><span>${d.currency || "-"} (${d.currency_code || "-"})</span></div>
      <div class="vc-detail-row"><span>Population</span><span>${d.population ? d.population.toLocaleString() : "-"}</span></div>
      <div class="vc-detail-row"><span>Area</span><span>${d.area_km2 ? d.area_km2.toLocaleString() + " km2" : "-"}</span></div>
      <div class="vc-detail-row"><span>Phone Code</span><span>${d.phone_code || "-"}</span></div>
      <div class="vc-detail-row"><span>Time Zone</span><span>${d.timezone || "-"}</span></div>
      <div class="vc-detail-row"><span>Passport Validity</span><span>${d.passport_validity || "-"}</span></div>
    </div>`;

    html += `<div class="vc-detail-block"><h3>Visa Rules</h3>`;
    if (vr.primary_rule) {
      const c = rule(vr.primary_rule.color);
      html += `<div class="vc-rule-line"><span class="vc-badge ${c.cls}">${vr.primary_rule.name}</span>
        <span>${vr.primary_rule.duration || ""}</span>
        ${vr.primary_rule.link ? `<a href="${vr.primary_rule.link}" target="_blank" rel="noopener">Source</a>` : ""}</div>`;
    }
    if (vr.secondary_rule) {
      const c = rule(vr.secondary_rule.color);
      html += `<div class="vc-rule-line"><span class="vc-badge ${c.cls}">${vr.secondary_rule.name}</span>
        <span>${vr.secondary_rule.duration || ""}</span>
        ${vr.secondary_rule.link ? `<a href="${vr.secondary_rule.link}" target="_blank" rel="noopener">Source</a>` : ""}</div>`;
    }
    if (vr.exception_rule) {
      const ex = vr.exception_rule;
      html += `<p style="font-size:.85rem;color:#78716c">Exception: ${ex.exception_type_name || ""} ${(ex.country_codes||[]).join(", ")} &rarr; ${ex.name}</p>`;
    }
    html += `</div>`;

    if (mr) {
      html += `<div class="vc-detail-block"><h3>Mandatory Registration</h3>
        <div class="vc-rule-line"><i class="fa-solid fa-file-signature"></i> ${mr.name}
        ${mr.link ? `<a href="${mr.link}" target="_blank" rel="noopener">Details</a>` : ""}</div></div>`;
    }
    return html;
  }

  // ---- Browse All Destinations ----

  async runSearch() {
    const origin = this.originInput.dataset.code;
    if (!origin) { alert("Please pick a country from the suggestions."); return; }

    this.browseError.hidden = true;
    this.resultsSection.hidden = true;
    this.stats.hidden = true;
    this.browseLoading.hidden = false;
    this.searchBtn.disabled = true;
    try {
      const data = await apiRequest("/v2/visa/map", { passport: origin });
      this.results = this.flattenMap(data.colors || {});
      this.page = 1;
      this.renderStats();
      this.renderResults();
      this.stats.hidden = false;
      this.resultsSection.hidden = false;
    } catch (e) {
      this.browseErrorMsg.textContent = this.friendlyError(e);
      this.browseError.hidden = false;
    } finally {
      this.browseLoading.hidden = true;
      this.searchBtn.disabled = false;
    }
  }

  flattenMap(colors) {
    const out = [];
    Object.keys(colors).forEach(color => {
      const codes = colors[color] ? colors[color].split(",") : [];
      codes.forEach(code => {
        const info = COUNTRY_BY_CODE[code];
        out.push({ code, name: info ? info.name : code, region: info ? info.region : "Other", color });
      });
    });
    return out;
  }

  renderStats() {
    this.statTotal.textContent = this.results.length;
    this.statFree.textContent = this.results.filter(r => r.color === "green").length;
    this.statRequired.textContent = this.results.filter(r => r.color === "red").length;
  }

  filteredSorted() {
    let list = [...this.results];
    const visa = this.filterVisa.value, region = this.filterRegion.value, sort = this.sortBy.value;
    if (visa !== "all") list = list.filter(r => CATEGORY[r.color].filter === visa);
    if (region !== "all") list = list.filter(r => r.region === region);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "region") list.sort((a, b) => a.region.localeCompare(b.region));
    else if (sort === "requirement") list.sort((a, b) => CATEGORY[a.color].label.localeCompare(CATEGORY[b.color].label));
    return list;
  }

  totalPages() {
    return Math.max(1, Math.ceil(this.filteredSorted().length / this.pageSize));
  }

  renderResults() {
    const list = this.filteredSorted();
    const totalPages = Math.max(1, Math.ceil(list.length / this.pageSize));
    if (this.page > totalPages) this.page = totalPages;
    const start = (this.page - 1) * this.pageSize;
    const pageItems = list.slice(start, start + this.pageSize);

    this.resultsContainer.className = this.viewMode === "grid" ? "vc-results-grid" : "vc-results-list";
    this.resultsContainer.innerHTML = pageItems.map(item => {
      const c = CATEGORY[item.color] || CATEGORY.red;
      return `<div class="vc-card" data-code="${item.code}">
        <p class="vc-card-name">${item.name}</p>
        <span class="vc-badge ${c.cls}">${c.label}</span>
        <p class="vc-card-region">${item.region}</p>
      </div>`;
    }).join("") || `<p>No destinations match your filters.</p>`;

    this.resultsContainer.querySelectorAll(".vc-card").forEach(card =>
      card.addEventListener("click", () => this.openModal(card.dataset.code)));

    this.pageLabel.textContent = `Page ${this.page} of ${totalPages}`;
    this.prevBtn.disabled = this.page <= 1;
    this.nextBtn.disabled = this.page >= totalPages;
  }

  setView(mode) {
    this.viewMode = mode;
    this.viewGridBtn.classList.toggle("vc-active", mode === "grid");
    this.viewListBtn.classList.toggle("vc-active", mode === "list");
    this.renderResults();
  }

  async openModal(code) {
    this.modalBody.innerHTML = `<div class="vc-loading"><div class="vc-spinner"></div><p>Loading visa requirements...</p></div>`;
    this.modalOverlay.hidden = false;
    try {
      const data = await apiRequest("/v2/visa/check", { passport: this.browseOrigin, destination: code });
      this.modalBody.innerHTML = this.buildDetailHtml(data);
    } catch (e) {
      this.modalBody.innerHTML = `<div class="vc-error"><i class="fa-solid fa-triangle-exclamation"></i>
        <p>${this.friendlyError(e)}</p>
        <button class="vc-btn vc-btn-outline" id="modal-retry">Retry</button></div>`;
      document.getElementById("modal-retry").addEventListener("click", () => this.openModal(code));
    }
  }

  closeModal() { this.modalOverlay.hidden = true; }
}

document.addEventListener("DOMContentLoaded", () => new VisaApp());
