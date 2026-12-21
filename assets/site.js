/*
  Renders every page from window.PORTFOLIO (data.js).
  Each HTML page sets on <body>:
    data-page="home | project | playbook | calculator | audience"
    data-root="relative path to site root, e.g. ../../"
    data-project="<project id>"   (project pages)
    data-audience="<audience key>" (tailored landing pages)
  Any page opened with ?for=<audience key> shows that employer's tailored wording and keeps it while navigating.
*/
(function () {
  "use strict";

  const P = window.PORTFOLIO;
  const body = document.body;
  const ROOT = body.dataset.root || "./";
  const PAGE = body.dataset.page;
  const params = new URLSearchParams(location.search);
  const AUD_KEY = body.dataset.audience || (P.audiences[params.get("for")] ? params.get("for") : null);
  const AUD = AUD_KEY ? P.audiences[AUD_KEY] : null;
  const ORDER = (AUD && AUD.projectOrder) || P.projectOrder;
  const STATS = (AUD && AUD.stats) || P.stats;

  const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ESC[c]);
  const $ = (sel) => document.querySelector(sel);
  const asset = (path) => ROOT + path;
  const link = (page, hash) => ROOT + (page || "") + (AUD_KEY ? "?for=" + AUD_KEY : "") + (hash || "");
  const generalLink = (page, hash) => ROOT + (page || "") + (hash || "");
  const telHref = (p) => "tel:+1" + p.replace(/\D/g, "");

  function projectTitle(p) {
    return (AUD && AUD.titles && AUD.titles[p.id]) || p.title;
  }
  function projectFit(p) {
    return (AUD && AUD.fit && AUD.fit[p.id]) || p.fit;
  }
  function currentVariant() {
    const v = params.get("industry");
    if (v && P.playbook[v]) return v;
    return (AUD && AUD.variant) || "general";
  }

  /* ---------- shell ---------- */

  function renderShell() {
    const header = document.createElement("header");
    header.className = "topbar";
    header.innerHTML = `
      <div class="container">
        <a class="brand" href="${link("")}">${esc(P.person.short)} <span>· AI Enablement</span></a>
        <nav class="nav" aria-label="Main">
          <a href="${link("", "#projects")}">Projects</a>
          <a href="${link("toolkit/playbook/")}"${PAGE === "playbook" ? ' aria-current="page"' : ""}>Playbook</a>
          <a href="${link("toolkit/roi-calculator/")}"${PAGE === "calculator" ? ' aria-current="page"' : ""}>ROI Calculator</a>
          <a href="${link("", "#about")}">About</a>
          <a class="btn primary small" href="mailto:${esc(P.person.email)}">Contact</a>
        </nav>
      </div>`;
    body.prepend(header);

    if (AUD && PAGE !== "audience") {
      const bar = document.createElement("div");
      bar.className = "aud-bar";
      bar.innerHTML = `<div class="container">
        <span>Tailored view for <strong>${esc(AUD.company)}</strong> · ${esc(AUD.role)}</span>
        <span><a href="${asset(AUD.page)}">${esc(AUD.company)} overview</a> · <a href="${generalLink(relPath())}">General version</a></span>
      </div>`;
      header.after(bar);
    }

    const skip = document.createElement("a");
    skip.className = "skip-link";
    skip.href = "#main";
    skip.textContent = "Skip to content";
    body.prepend(skip);

    renderFooter();
  }

  function relPath() {
    const map = { home: "", playbook: "toolkit/playbook/", calculator: "toolkit/roi-calculator/" };
    if (PAGE === "project") return "work/" + P.projects[body.dataset.project].slug + "/";
    return map[PAGE] || "";
  }

  function renderFooter() {
    const p = P.person;
    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.id = "contact";
    footer.innerHTML = `
      <div class="container footer-grid">
        <div>
          <h2>${esc(p.name)}</h2>
          <p>AI Enablement · ${esc(p.location)}</p>
          <p><a href="mailto:${esc(p.email)}">${esc(p.email)}</a>${AUD && AUD.showPhone ? ` · <a href="${telHref(p.phone)}">${esc(p.phone)}</a>` : ""}</p>
          <p><a href="${esc(p.linkedinUrl)}" target="_blank" rel="noopener">${esc(p.linkedin)}</a> · <a href="${esc(p.githubUrl)}" target="_blank" rel="noopener">${esc(p.github)}</a></p>
        </div>
        <div class="honesty">
          <h3>Data &amp; honesty notes</h3>
          <ul>
            <li>No employer, client, or proprietary data appears anywhere in this portfolio.</li>
            <li>${ORDER.includes("intakeTriage") ? "The intake triage test set, enablement kit, playbook," : "The enablement kit, playbook,"} and calculator defaults use 100% synthetic sample data.</li>
            <li>All metrics come from my own builds and logs.${ORDER.includes("multiAgent") ? " The 40+ hours/week figure is my own estimate, not a timed study." : ""} Response times were measured on a standard laptop CPU, not enterprise hardware.</li>
          </ul>
        </div>
      </div>`;
    body.append(footer);
  }

  /* ---------- shared blocks ---------- */

  function statsBlock() {
    return `<div class="hero-stats" aria-label="Headline results">${STATS
      .map((s, i) => `<div class="stat${i === STATS.length - 1 && STATS.length % 2 ? " wide" : ""}"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`)
      .join("")}</div>`;
  }

  function projectCards(showFit) {
    return `<div class="project-grid">${ORDER
      .map((id) => {
        const p = P.projects[id];
        return `<a class="project-card" href="${link("work/" + p.slug + "/")}">
          <div class="pc-thumb"><img src="${asset(p.diagram)}" alt="" loading="lazy"></div>
          <div class="pc-body">
            <span class="wf-tag${p.synthetic ? " synthetic" : ""}">${esc(p.tag)}</span>
            <h3>${esc(projectTitle(p))}</h3>
            <p>${esc(showFit ? projectFit(p) : p.cardSummary)}</p>
            <ul class="pc-chips">${p.cardChips.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
            <span class="pc-more">Read the case study <span aria-hidden="true">&rarr;</span></span>
          </div>
        </a>`;
      })
      .join("")}</div>`;
  }

  function toolkitCards() {
    return `<div class="tool-grid">
      <a class="tool-card" href="${link("toolkit/playbook/")}">
        <span class="tool-icon" aria-hidden="true">&#9776;</span>
        <h3>Manager Enablement Playbook</h3>
        <p>A Green/Yellow/Red When-to-Use-AI checklist, human-verification rules, and 5 copy-paste prompts with owners.</p>
        <span class="pc-more">Open the playbook &rarr;</span>
      </a>
      <a class="tool-card" href="${link("toolkit/roi-calculator/")}">
        <span class="tool-icon" aria-hidden="true">&#8721;</span>
        <h3>Baseline-to-ROI Calculator</h3>
        <p>Enter baseline and post-AI minutes, rework, and adoption to see hours and FTE capacity absorbed per quarter.</p>
        <span class="pc-more">Try the calculator &rarr;</span>
      </a>
      <a class="tool-card" href="${asset(P.links.csvTemplate)}" download>
        <span class="tool-icon" aria-hidden="true">&#8681;</span>
        <h3>ROI &amp; Adoption Tracker (CSV)</h3>
        <p>A departmental KPI tracker with built-in formulas for Excel or Google Sheets.</p>
        <span class="pc-more">Download the template &darr;</span>
      </a>
    </div>`;
  }

  function contactCta(heading) {
    const p = P.person;
    return `<section class="block cta-block"><div class="container cta-inner">
      <div><h2>${heading || "Let's talk about AI enablement on your team."}</h2>
      <p>I'm open to AI Enablement, AI Operations, and IT leadership roles (remote or relocation).</p></div>
      <div class="cta-row">
        <a class="btn primary" href="mailto:${esc(p.email)}">Email me</a>
        <a class="btn ghost" href="${esc(p.linkedinUrl)}" target="_blank" rel="noopener">LinkedIn</a>
      </div>
    </div></section>`;
  }

  function sectionHead(eyebrow, title, text, extra) {
    return `<div class="section-head"><p class="eyebrow">${eyebrow}</p><h2>${title}</h2>${text ? `<p>${text}</p>` : ""}${extra || ""}</div>`;
  }

  /* ---------- workflow detail ---------- */

  function renderKpi(k) {
    const note = k.note ? `<p class="kpi-note">${esc(k.note)}</p>` : "";
    if (k.before) {
      return `<div class="kpi"><div class="kpi-label">${esc(k.label)}</div>
        <div class="kpi-ba">
          <div class="kpi-b"><small>Before</small><strong>${esc(k.before)}</strong></div>
          <div class="kpi-arrow" aria-hidden="true">&rarr;</div>
          <div class="kpi-a"><small>After</small><strong>${esc(k.after)}</strong></div>
        </div>${note}</div>`;
    }
    return `<div class="kpi"><div class="kpi-label">${esc(k.label)}</div><div class="kpi-value">${esc(k.after)}</div>${note}</div>`;
  }

  function embedUrl(url) {
    const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{6,})/);
    return m ? "https://www.youtube-nocookie.com/embed/" + m[1] : null;
  }

  function recordingBlock(p) {
    if (!p.showRecording || !P.links.recordingUrl) return "";
    const src = embedUrl(P.links.recordingUrl);
    const inner = src
      ? `<div class="video"><iframe src="${esc(src)}" title="60-second live demo" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`
      : `<a class="btn ghost" href="${esc(P.links.recordingUrl)}" target="_blank" rel="noopener">Watch the 60-second recording</a>`;
    return `<div class="recording"><h5>60-second live recording</h5>${inner}</div>`;
  }

  function workflowArticle(p) {
    const links = (p.links || [])
      .map((l) => {
        if (l.hrefKey) return `<a class="btn ghost small" href="${esc(P.links[l.hrefKey])}" target="_blank" rel="noopener">${esc(l.label)} &#8599;</a>`;
        return `<a class="btn ghost small" href="${link(l.page)}">${esc(l.label)}</a>`;
      })
      .join("");
    const fitLabel = AUD ? `Why it matters for ${esc(AUD.company)}:` : "Why it matters:";
    return `
      <article class="workflow">
        <div class="wf-visual">
          <figure class="diagram"><img src="${asset(p.diagram)}" alt="${esc(p.diagramAlt)}" width="760" height="250"></figure>
          <div class="kpi-grid" style="--kpi-cols:${p.kpis.length}">${p.kpis.map(renderKpi).join("")}</div>
        </div>
        <p class="fit"><strong>${fitLabel}</strong> ${esc(projectFit(p))}</p>
        <div class="rubric">
          <section class="rubric-cell"><h4><span class="n">1</span>The Problem</h4><p>${p.problem}</p></section>
          <section class="rubric-cell"><h4><span class="n">2</span>The Tools Used</h4><ul>${p.tools.map((t) => `<li>${t}</li>`).join("")}</ul></section>
          <section class="rubric-cell"><h4><span class="n">3</span>What I Built</h4>${p.built}</section>
          <section class="rubric-cell result"><h4><span class="n">4</span>The Measured Result</h4>${p.result}</section>
        </div>
        <div class="wf-foot">
          <div><h5>Governance, confidentiality &amp; human review</h5><ul class="chips">${p.governance.map((g) => `<li>${esc(g)}</li>`).join("")}</ul></div>
          <div><h5>How a nontechnical manager maintains it</h5><p>${esc(p.maintenance)}</p></div>
        </div>
        ${recordingBlock(p)}
        ${links ? `<div class="wf-links">${links}</div>` : ""}
      </article>`;
  }

  /* ---------- pages ---------- */

  function pageHome() {
    const h = P.home;
    const p = P.person;
    $("#main").innerHTML = `
      <section class="hero"><div class="container hero-grid">
        <div>
          <p class="eyebrow">${h.eyebrow}</p>
          <h1>${h.headline}</h1>
          <p class="lede">${h.lede}</p>
          <p class="contact-line"><strong>${esc(p.name)}</strong> · ${esc(p.location)} · <a href="mailto:${esc(p.email)}">${esc(p.email)}</a> ·
            <a href="${esc(p.linkedinUrl)}" target="_blank" rel="noopener">${esc(p.linkedin)}</a></p>
          <div class="cta-row">
            <a class="btn primary" href="#projects">See the projects</a>
            <a class="btn light" href="${esc(P.links.demo)}" target="_blank" rel="noopener">Watch the demo</a>
            <a class="btn light" href="mailto:${esc(p.email)}">Email me</a>
          </div>
        </div>
        ${statsBlock()}
      </div></section>

      <section class="block alt" id="projects"><div class="container">
        ${sectionHead("Projects", "Three AI workflows, each measured.",
          "Each case study follows the same four parts: the problem, the tools used, what I built (including governance and how a nontechnical manager maintains it), and the measured result.")}
        ${projectCards(false)}
      </div></section>

      <section class="block" id="toolkit"><div class="container">
        ${sectionHead("Toolkit", "Ready-to-use enablement tools.",
          "Working pieces from the enablement kit. Use them as-is or adapt them, and switch between general and litigation-support examples.")}
        ${toolkitCards()}
      </div></section>

      <section class="block alt" id="approach"><div class="container">
        ${sectionHead("How I work", "Principles behind every build.")}
        <div class="principles">${h.principles.map((x, i) => `<div class="principle"><span class="p-num">${i + 1}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div>`).join("")}</div>
      </div></section>

      <section class="block" id="about"><div class="container about">
        ${sectionHead("About", esc(p.name))}
        <p>${esc(h.about)}</p>
        <p><a href="${esc(p.linkedinUrl)}" target="_blank" rel="noopener">View my LinkedIn profile &#8599;</a></p>
      </div></section>

      ${contactCta()}`;
  }

  function pageProject() {
    const id = body.dataset.project;
    const p = P.projects[id];
    const order = ORDER.includes(id) ? ORDER : Object.keys(P.projects);
    const i = order.indexOf(id);
    const prev = P.projects[order[(i - 1 + order.length) % order.length]];
    const next = P.projects[order[(i + 1) % order.length]];
    document.title = `${projectTitle(p)} | ${P.person.name}`;
    $("#main").innerHTML = `
      <section class="page-hero"><div class="container">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="${link("")}">Home</a> / <a href="${link("", "#projects")}">Projects</a> / <span>Case study ${i + 1} of ${order.length}</span></nav>
        <div class="wf-meta"><span class="wf-num">Project ${i + 1}</span><span class="wf-tag${p.synthetic ? " synthetic" : ""}">${esc(p.tag)}</span></div>
        <h1>${esc(projectTitle(p))}</h1>
        <p class="lede">${esc(p.subtitle)}</p>
      </div></section>
      <section class="block alt tight"><div class="container">
        ${workflowArticle(p)}
        <nav class="pager" aria-label="More projects">
          <a href="${link("work/" + prev.slug + "/")}"><small>&larr; Previous</small><span>${esc(projectTitle(prev))}</span></a>
          <a href="${link("work/" + next.slug + "/")}" class="next"><small>Next &rarr;</small><span>${esc(projectTitle(next))}</span></a>
        </nav>
      </div></section>
      ${contactCta()}`;
  }

  function variantToggle(active) {
    return `<div class="variant" role="group" aria-label="Example industry">
      <span>Examples for:</span>
      ${P.variantOrder.map((v) => `<button type="button" data-variant="${v}" aria-pressed="${v === active}">${esc(P.playbook[v].label)}</button>`).join("")}
    </div>`;
  }

  function bindVariant(onChange) {
    document.querySelectorAll("[data-variant]").forEach((b) =>
      b.addEventListener("click", () => {
        params.set("industry", b.dataset.variant);
        history.replaceState(null, "", location.pathname + "?" + params.toString() + location.hash);
        onChange(b.dataset.variant);
      })
    );
  }

  function pagePlaybook() {
    const render = (variant) => {
      const pb = P.playbook[variant];
      const zones = pb.zones.map((z) => `<div class="zone ${esc(z.level)}"><h4>${esc(z.title)}</h4><ul>${z.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("");
      const prompts = pb.prompts.map((p, i) => `
        <details class="prompt">
          <summary><span class="p-num">${i + 1}</span><span class="p-title">${esc(p.title)}</span><span class="zone-pill ${esc(p.zone)}">${esc(p.zone)} data</span><span class="chev" aria-hidden="true"></span></summary>
          <div class="prompt-body">
            <div><h5>Input</h5><p>${esc(p.input)}</p></div>
            <div><div class="pre-head"><h5>Prompt template</h5><button class="btn ghost small copy-btn" type="button" data-copy="${i}">Copy prompt</button></div><pre>${esc(p.template)}</pre></div>
            <div class="two-col">
              <div class="verify-box"><h5>Verification step</h5><p>${esc(p.verify)}</p></div>
              <div class="owner-box"><h5>Owner maintenance note</h5><p>${esc(p.owner)}</p></div>
            </div>
          </div>
        </details>`).join("");

      $("#main").innerHTML = `
        <section class="page-hero"><div class="container">
          <nav class="crumbs" aria-label="Breadcrumb"><a href="${link("")}">Home</a> / <a href="${link("", "#toolkit")}">Toolkit</a> / <span>Playbook</span></nav>
          <h1>Manager Enablement Playbook</h1>
          <p class="lede">${esc(pb.intro)}</p>
          <span class="badge-synthetic">Synthetic Operations Example — No Proprietary Data</span>
          ${variantToggle(variant)}
        </div></section>
        <section class="block alt tight"><div class="container">
          <div class="panel">
            <div class="panel-head"><h3>When to Use AI + Human Review Checklist</h3><span class="panel-sub">One page. Post it next to the prompt library.</span></div>
            <div class="matrix">${zones}</div>
            <div class="checklist-cols">
              <div class="check-card"><h4>Always verify by hand before use or sending</h4><ul class="checks">${pb.verify.map((v) => `<li>${esc(v)}</li>`).join("")}</ul></div>
              <div class="check-card"><h4>Escalation rules</h4><ol class="escalate">${pb.escalate.map((e) => `<li>${e}</li>`).join("")}</ol></div>
            </div>
          </div>
          <div class="panel">
            <div class="panel-head"><h3>5 Copy-Paste Prompts for Nontechnical Managers</h3><span class="panel-sub">Each card has an input, a template, a verification step, and an owner note. Use only your company-approved AI tool.</span></div>
            <div class="prompt-tools no-print"><button class="btn ghost small" type="button" id="expand-all">Expand all</button><button class="btn ghost small" type="button" id="collapse-all">Collapse all</button></div>
            ${prompts}
          </div>
          <div class="next-step"><span>Next: measure the impact.</span><a class="btn primary" href="${link("toolkit/roi-calculator/")}${AUD_KEY ? "&" : "?"}industry=${variant}">Open the ROI calculator &rarr;</a></div>
        </div></section>`;

      document.querySelectorAll(".copy-btn").forEach((btn) => btn.addEventListener("click", () => copyText(pb.prompts[+btn.dataset.copy].template, btn)));
      $("#expand-all").addEventListener("click", () => document.querySelectorAll("details.prompt").forEach((d) => (d.open = true)));
      $("#collapse-all").addEventListener("click", () => document.querySelectorAll("details.prompt").forEach((d) => (d.open = false)));
      bindVariant(render);
    };
    render(currentVariant());
  }

  function copyText(text, btn) {
    const done = () => { const old = btn.textContent; btn.textContent = "Copied ✓"; setTimeout(() => (btn.textContent = old), 1600); };
    const fallback = () => {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { /* no-op */ }
      ta.remove();
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  }

  /* ---------- ROI calculator ---------- */

  const FIELDS = [
    { key: "task", label: "Workflow / task", type: "text" },
    { key: "perMonth", label: "Tasks / month", step: 1 },
    { key: "baseMin", label: "Baseline min / task", step: 0.5 },
    { key: "afterMin", label: "Post-AI min / task", step: 0.5 },
    { key: "baseRework", label: "Baseline rework %", step: 0.5 },
    { key: "afterRework", label: "Post-AI rework %", step: 0.5 },
    { key: "adoption", label: "Adoption %", step: 1 }
  ];
  let rows = [];
  let settings = {};
  let calcVariant = "general";
  const num = (v) => (Number.isFinite(+v) ? +v : 0);
  const fmt = (n, d = 1) => n.toLocaleString(undefined, { minimumFractionDigits: d, maximumFractionDigits: d });

  function rowSaved(r) {
    const b = num(r.baseMin) * (1 + num(r.baseRework) / 100);
    const a = num(r.afterMin) * (1 + num(r.afterRework) / 100);
    return (num(r.perMonth) * (num(r.adoption) / 100) * (b - a)) / 60;
  }

  function resetCalc() {
    rows = P.calculator.rows[calcVariant].map((r) => Object.assign({}, r));
    settings = { fte: P.calculator.fteHoursPerMonth || 160, rate: P.calculator.hourlyCost || 0 };
  }

  function pageCalculator() {
    calcVariant = currentVariant();
    resetCalc();
    $("#main").innerHTML = `
      <section class="page-hero"><div class="container">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="${link("")}">Home</a> / <a href="${link("", "#toolkit")}">Toolkit</a> / <span>ROI Calculator</span></nav>
        <h1>Baseline-to-ROI &amp; Adoption Calculator</h1>
        <p class="lede">Enter a team's baseline minutes per task, post-AI minutes, rework rates, and adoption to see monthly hours saved and the
        quarterly capacity absorbed without adding headcount. Everything runs in your browser, with no backend and no data sent anywhere.</p>
        <span class="badge-synthetic">Pre-filled with synthetic example inputs. These are not measured results; replace them with your team's baseline.</span>
        ${variantToggle(calcVariant)}
      </div></section>
      <section class="block alt tight"><div class="container">
        <div class="calc">
          <div class="calc-global">
            <label>FTE hours / month <input type="number" min="1" step="1" id="calc-fte"></label>
            <label>Loaded hourly cost, optional ($) <input type="number" min="0" step="1" id="calc-rate"></label>
          </div>
          <div class="calc-table-wrap"><table class="calc-table">
            <thead><tr>${FIELDS.map((f) => `<th scope="col">${esc(f.label)}</th>`).join("")}<th scope="col">Hours saved / month</th><th class="no-print"><span class="sr-only">Remove</span></th></tr></thead>
            <tbody id="calc-body"></tbody>
          </table></div>
          <div class="calc-actions">
            <button class="btn ghost small" type="button" id="calc-add">+ Add task</button>
            <button class="btn ghost small" type="button" id="calc-reset">Reset to synthetic example</button>
            <button class="btn primary small" type="button" id="calc-export">Download my numbers (CSV)</button>
            <a class="btn ghost small" href="${asset(P.links.csvTemplate)}" download>Download blank tracker template (CSV)</a>
          </div>
          <div class="calc-results" id="calc-results" aria-live="polite"></div>
          <p class="calc-method">Method: effective minutes = minutes &times; (1 + rework %). Hours saved per month = tasks &times; adoption % &times;
          (baseline effective &minus; post-AI effective) &divide; 60. Quarterly = &times; 3. FTE capacity = quarterly hours &divide; (FTE hours/month &times; 3).</p>
        </div>
        <div class="next-step"><span>Need the prompts behind these tasks?</span><a class="btn primary" href="${link("toolkit/playbook/")}">Open the playbook &rarr;</a></div>
      </div></section>`;

    $("#calc-add").addEventListener("click", () => { rows.push({ task: "New task", perMonth: 0, baseMin: 0, afterMin: 0, baseRework: 0, afterRework: 0, adoption: 0 }); drawRows(); });
    $("#calc-reset").addEventListener("click", () => { resetCalc(); syncSettings(); drawRows(); });
    $("#calc-export").addEventListener("click", exportCsv);
    $("#calc-fte").addEventListener("input", (e) => { settings.fte = num(e.target.value) || 160; drawResults(); });
    $("#calc-rate").addEventListener("input", (e) => { settings.rate = num(e.target.value); drawResults(); });
    bindVariant((v) => {
      calcVariant = v;
      document.querySelectorAll("[data-variant]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.variant === v));
      resetCalc(); syncSettings(); drawRows();
    });
    syncSettings();
    drawRows();
  }

  function syncSettings() {
    $("#calc-fte").value = settings.fte;
    $("#calc-rate").value = settings.rate || "";
  }

  function drawRows() {
    const tb = $("#calc-body");
    tb.innerHTML = rows.map((r, i) => `<tr>
      ${FIELDS.map((f) => f.type === "text"
        ? `<td><input type="text" aria-label="${esc(f.label)}" data-i="${i}" data-k="${f.key}" value="${esc(r[f.key])}"></td>`
        : `<td><input type="number" min="0" step="${f.step}" aria-label="${esc(f.label)}" data-i="${i}" data-k="${f.key}" value="${esc(r[f.key])}"></td>`).join("")}
      <td class="saved" id="saved-${i}"></td>
      <td class="no-print"><button class="row-del" type="button" data-del="${i}" aria-label="Remove row">&times;</button></td>
    </tr>`).join("");
    tb.querySelectorAll("input").forEach((inp) => inp.addEventListener("input", (e) => {
      const { i, k } = e.target.dataset;
      rows[+i][k] = e.target.type === "number" ? num(e.target.value) : e.target.value;
      drawResults();
    }));
    tb.querySelectorAll(".row-del").forEach((b) => b.addEventListener("click", () => { rows.splice(+b.dataset.del, 1); drawRows(); }));
    drawResults();
  }

  function totals() {
    let monthly = 0, tasks = 0, rb = 0, ra = 0, ad = 0;
    rows.forEach((r, i) => {
      const s = rowSaved(r);
      monthly += s;
      const t = num(r.perMonth);
      tasks += t; rb += t * num(r.baseRework); ra += t * num(r.afterRework); ad += t * num(r.adoption);
      const cell = document.getElementById("saved-" + i);
      if (cell) cell.textContent = fmt(s);
    });
    const quarterly = monthly * 3;
    return {
      monthly, quarterly,
      fte: quarterly / (settings.fte * 3),
      reworkB: tasks ? rb / tasks : 0,
      reworkA: tasks ? ra / tasks : 0,
      adoption: tasks ? ad / tasks : 0,
      value: settings.rate > 0 ? quarterly * settings.rate : null
    };
  }

  function drawResults() {
    const t = totals();
    const cards = [
      { v: fmt(t.monthly), l: "hours saved per month" },
      { v: fmt(t.quarterly), l: "hours absorbed per quarter" },
      { v: fmt(t.fte, 2), l: "FTE capacity absorbed per quarter, without adding headcount" },
      { v: `${fmt(t.reworkB)}% → ${fmt(t.reworkA)}%`, l: `task-weighted rework rate · adoption ${fmt(t.adoption, 0)}%` }
    ];
    if (t.value !== null) cards.push({ v: "$" + fmt(t.value, 0), l: "quarterly capacity value at the loaded hourly cost" });
    $("#calc-results").innerHTML = cards.map((c) => `<div class="result-card"><b>${esc(c.v)}</b><span>${esc(c.l)}</span></div>`).join("");
  }

  function csvCell(v) {
    const s = String(v == null ? "" : v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  }

  function exportCsv() {
    const header = ["Workflow / Task", "Tasks per Month", "Baseline Min per Task", "Post-AI Min per Task", "Baseline Rework Rate (%)",
      "Post-AI Rework Rate (%)", "Adoption Rate (%)", "Hours Saved per Month", "Quarterly Hours Absorbed", "FTE Capacity Absorbed per Quarter"];
    const lines = [header.map(csvCell).join(",")];
    rows.forEach((r) => {
      const m = rowSaved(r);
      lines.push([r.task, r.perMonth, r.baseMin, r.afterMin, r.baseRework, r.afterRework, r.adoption,
        m.toFixed(1), (m * 3).toFixed(1), ((m * 3) / (settings.fte * 3)).toFixed(3)].map(csvCell).join(","));
    });
    const t = totals();
    lines.push(["TOTAL", "", "", "", t.reworkB.toFixed(1), t.reworkA.toFixed(1), t.adoption.toFixed(0),
      t.monthly.toFixed(1), t.quarterly.toFixed(1), t.fte.toFixed(3)].map(csvCell).join(","));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/csv;charset=utf-8" }));
    a.download = "ai-roi-adoption-tracker.csv";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 0);
  }

  /* ---------- tailored landing page ---------- */

  function pageAudience() {
    const a = AUD;
    const p = P.person;
    document.title = `${p.name} | AI Enablement Portfolio for ${a.company}`;
    $("#main").innerHTML = `
      <section class="hero"><div class="container hero-grid">
        <div>
          <p class="eyebrow">${esc(a.eyebrow)}</p>
          <h1>${a.headline}</h1>
          <p class="lede">${esc(a.lede)}</p>
          <p class="contact-line"><strong>${esc(p.name)}</strong> · ${esc(p.location)} · <a href="mailto:${esc(p.email)}">${esc(p.email)}</a>
            ${a.showPhone ? ` · <a href="${telHref(p.phone)}">${esc(p.phone)}</a>` : ""} ·
            <a href="${esc(p.linkedinUrl)}" target="_blank" rel="noopener">${esc(p.linkedin)}</a></p>
          <div class="cta-row">
            <a class="btn primary" href="#projects">See the 3 workflows</a>
            ${a.pdf ? `<a class="btn light" href="${esc(a.pdf)}" download>Download 2-page PDF</a>` : ""}
            <a class="btn light" href="${esc(P.links.demo)}" target="_blank" rel="noopener">Watch the demo</a>
          </div>
        </div>
        ${statsBlock()}
      </div></section>

      <section class="block"><div class="container">
        ${sectionHead("Why " + esc(a.company), "Built around accuracy, confidentiality, and people.", esc(a.valuesIntro))}
        <div class="values-grid">${a.values.map((v) => `<div class="value-card"><h3>${esc(v.name)}</h3><p>${esc(v.text)}</p></div>`).join("")}</div>
      </div></section>

      <section class="block alt" id="projects"><div class="container">
        ${sectionHead("The workflows", "Three AI workflows, mapped to the role.",
          "Each case study covers the problem, the tools used, what I built (including governance and how a nontechnical manager maintains it), and the measured result. Click through for the full detail.")}
        ${projectCards(true)}
      </div></section>

      <section class="block"><div class="container">
        ${sectionHead("Toolkit", "The enablement kit, with litigation-support examples.")}
        ${toolkitCards()}
      </div></section>

      ${contactCta(`I'd welcome a conversation about the ${esc(a.role)} role.`)}`;
  }

  /* ---------- print & init ---------- */

  let printOpened = [];
  window.addEventListener("beforeprint", () => {
    printOpened = [...document.querySelectorAll("details:not([open])")];
    printOpened.forEach((d) => (d.open = true));
  });
  window.addEventListener("afterprint", () => { printOpened.forEach((d) => (d.open = false)); printOpened = []; });

  function init() {
    renderShell();
    ({ home: pageHome, project: pageProject, playbook: pagePlaybook, calculator: pageCalculator, audience: pageAudience }[PAGE] || pageHome)();
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) el.scrollIntoView();
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
