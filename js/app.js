// ─── CONFIG ─────────────────────────────────────────────────────────────────
// Replace with your Google Apps Script Web App URL after deployment
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec";

// ─── INIT ───────────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  renderCards("all");
  renderSpecTable("all", "");
  renderVersions();
  initNav();
  initFilters();
  initSearch();

});

// ─── NAVBAR ─────────────────────────────────────────────────────────────────
function initNav() {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
  });

  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    hamburger.classList.toggle("active");
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      hamburger.classList.remove("active");
    });
  });
}

// ─── PRODUCT CARDS — FAMILY GROUPED WITH HERO IMAGE ─────────────────────────
function renderCards(filter) {
  const container = document.getElementById("productsContainer");
  const families = filter === "all"
    ? ["wave","pilot","control","modi","tablet","ex"]
    : [filter];

  container.innerHTML = families.map((fam, fi) => {
    const meta = FAMILY_META[fam];
    const products = PRODUCTS.filter(p => p.family === fam);
    if (!products.length) return "";

    const heroImg = FAMILY_IMAGES[fam] || "";
    const divider = fi > 0 ? '<hr class="family-divider">' : "";

    const cards = products.map(p => {
      const imgSrc = MODEL_IMAGES[p.id] || FAMILY_IMAGES[p.family] || "";
      const imgBlock = imgSrc
        ? `<div class="card-img-wrap"><img src="${imgSrc}" alt="${p.name}" loading="lazy" onerror="this.parentElement.innerHTML='<div class=card-img-placeholder>🖥</div>'"></div>`
        : `<div class="card-img-wrap"><div class="card-img-placeholder">🖥</div></div>`;
      const badge = p.badge ? `<span class="card-badge" style="background:${meta.color}">${p.badge}</span>` : "";
      const featureTags = p.features.slice(0,3).map(f => `<span class="feature-tag">${f}</span>`).join("");
      const osBadges = p.os.slice(0,2).map(o => `<span class="os-tag">${o}</span>`).join("");
      return `
      <div class="product-card" data-family="${p.family}">
        ${imgBlock}
        <div class="card-header" style="border-left:3px solid ${meta.color}">
          <div class="card-family" style="color:${meta.color}">${meta.label}</div>
          <div class="card-name">${p.name} ${badge}</div>
          <div class="card-tagline">${p.tagline}</div>
        </div>
        <div class="card-body">
          <div class="card-specs">
            <div class="spec-row"><span class="spec-k">Screen</span><span class="spec-v">${p.screen}</span></div>
            <div class="spec-row"><span class="spec-k">Resolution</span><span class="spec-v">${p.resolution}</span></div>
            <div class="spec-row"><span class="spec-k">IP Rating</span><span class="spec-v spec-ip">${p.ip}</span></div>
            <div class="spec-row"><span class="spec-k">Housing</span><span class="spec-v">${p.housing.split("·")[0].trim()}</span></div>
          </div>
          <div class="card-features">${featureTags}</div>
          <div class="card-os">${osBadges}</div>
          <div class="card-use">📌 ${p.use}</div>
        </div>
        <div class="card-footer">
          <a href="${p.url}" target="_blank" class="btn-card-link">View Datasheet ↗</a>
        </div>
      </div>`;
    }).join("");

    return `
    ${divider}
    <div class="family-section" id="family-${fam}">
      <div class="family-hero">
        <img src="${heroImg}" alt="${meta.label} HMI Systems" loading="lazy"
             onerror="this.style.display='none'">
        <div class="family-hero-overlay">
          <div class="family-hero-text">
            <div class="family-hero-label" style="color:${meta.color}">${meta.label}</div>
            <div class="family-hero-name">${meta.label} Series</div>
            <div class="family-hero-desc">${meta.desc}</div>
          </div>
        </div>
      </div>
      <div class="cards-grid">${cards}</div>
    </div>`;
  }).join("");
}

function initFilters() {
  document.getElementById("filterTabs").addEventListener("click", e => {
    if (!e.target.matches(".tab")) return;
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    e.target.classList.add("active");
    renderCards(e.target.dataset.filter);
  });

  document.getElementById("familyFilter").addEventListener("change", e => {
    const search = document.getElementById("searchInput").value.toLowerCase();
    renderSpecTable(e.target.value, search);
  });
}

// ─── SPEC TABLE ─────────────────────────────────────────────────────────────
function renderSpecTable(familyFilter, search) {
  const tbody = document.getElementById("specTbody");
  let data = PRODUCTS;

  if (familyFilter !== "all") data = data.filter(p => p.family === familyFilter);
  if (search) {
    data = data.filter(p =>
      [p.name, p.family, p.screen, p.resolution, p.ip, p.use, ...p.os]
        .some(v => v.toLowerCase().includes(search))
    );
  }

  tbody.innerHTML = data.map(p => {
    const meta = FAMILY_META[p.family];
    const osBadges = p.os.map(o => `<span class="os-tag-sm">${o}</span>`).join("");
    return `
    <tr>
      <td><strong>${p.name}</strong><br><small class="muted">${p.tagline}</small></td>
      <td><span class="family-badge" style="background:${meta.bg};color:${meta.color};border:1px solid ${meta.color}40">${meta.label}</span></td>
      <td>${p.screen}</td>
      <td>${p.resolution}</td>
      <td><span class="ip-badge">${p.ip}</span></td>
      <td><small>${p.housing}</small></td>
      <td><small>${p.cpu}</small></td>
      <td>${osBadges}</td>
      <td><small class="muted">${p.use}</small></td>
    </tr>`;
  }).join("");

  if (!data.length) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:2rem;color:#94a3b8">No results found</td></tr>`;
  }
}

function initSearch() {
  document.getElementById("searchInput").addEventListener("input", e => {
    const family = document.getElementById("familyFilter").value;
    renderSpecTable(family, e.target.value.toLowerCase());
  });
}

// ─── VERSIONS ───────────────────────────────────────────────────────────────
function renderVersions() {
  const colorMap = {
    blue: { bg: "#EFF6FF", border: "#3B82F6", text: "#1D4ED8" },
    green: { bg: "#F0FDF4", border: "#22C55E", text: "#15803D" },
    amber: { bg: "#FFFBEB", border: "#F59E0B", text: "#B45309" },
    gray: { bg: "#F8FAFC", border: "#94A3B8", text: "#475569" }
  };

  document.getElementById("versionsGrid").innerHTML = VERSIONS.map(v => {
    const c = colorMap[v.color];
    const hl = v.highlight ? "version-card highlight" : "version-card";
    const hlBadge = v.highlight ? `<span class="recommended-badge">Recommended</span>` : "";
    return `
    <div class="${hl}" style="border-top:3px solid ${c.border}">
      ${hlBadge}
      <div class="ver-icon">${v.icon}</div>
      <div class="ver-name" style="color:${c.text}">${v.name}</div>
      <div class="ver-tagline">${v.tagline}</div>
      <div class="ver-specs">
        <div class="ver-spec-row"><span>CPU</span><span>${v.cpu}</span></div>
        <div class="ver-spec-row small"><span></span><span class="muted">${v.ghz}</span></div>
        <div class="ver-spec-row"><span>RAM</span><span>${v.ram}</span></div>
        <div class="ver-spec-row"><span>Storage</span><span>${v.storage}</span></div>
        <div class="ver-spec-row"><span>USB</span><span>${v.usb}</span></div>
        <div class="ver-spec-row"><span>Ethernet</span><span>${v.eth}</span></div>
        <div class="ver-spec-row"><span>DisplayPort</span><span>${v.dp}</span></div>
      </div>
      <div class="ver-use"><strong>Best for:</strong> ${v.bestFor}</div>
      <div class="ver-note">${v.note}</div>
    </div>`;
  }).join("");
}

// ─── INQUIRY PREFILL ────────────────────────────────────────────────────────
function prefillInquiry(productName) {
  const select = document.querySelector('[name="product"]');
  if (select) {
    for (let opt of select.options) {
      if (opt.text.includes(productName.replace(/\s+\d+$/, "").trim())) {
        select.value = opt.value;
        break;
      }
    }
  }
  document.getElementById("inquiry").scrollIntoView({ behavior: "smooth" });
}

// ─── SMOOTH SCROLL ───────────────────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    const target = document.querySelector(a.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// ─── HERO CARDS ──────────────────────────────────────────────────────────────
function renderHeroCards() {
  const featured = ["wave221", "pilot324", "control321", "modi110"];
  const container = document.getElementById("heroCards");
  if (!container) return;
  container.innerHTML = featured.map(id => {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return "";
    const meta = FAMILY_META[p.family];
    return `
    <div class="hero-card">
      <div class="hero-card-accent" style="background:${meta.color}"></div>
      <div class="hero-card-info">
        <div class="hero-card-name">${p.name} <span style="font-size:.75rem;font-weight:500;color:#999">${p.screen}</span></div>
        <div class="hero-card-desc">${p.tagline}</div>
      </div>
      <div class="hero-card-ip">${p.ip}</div>
    </div>`;
  }).join("");
}

document.addEventListener("DOMContentLoaded", () => { renderHeroCards(); });
