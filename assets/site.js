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
  const VARIANTS = (AUD && AUD.variants) || P.variantOrder;
  const CSV_TEMPLATE = (AUD && AUD.csvTemplate) || P.links.csvTemplate;

  const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ESC[c]);
  const $ = (sel) => document.querySelector(sel);
  const asset = (path) => ROOT + path;
  const link = (page, hash) => {
    if (AUD && AUD.homePage && !page) return ROOT + AUD.homePage + (hash || "");
    return ROOT + (page || "") + (AUD_KEY ? "?for=" + AUD_KEY : "") + (hash || "");
  };
  const generalLink = (page, hash) => ROOT + (page || "") + (hash || "");
  const telHref = (p) => "tel:+1" + p.replace(/\D/g, "");

  function proj(id) {
    const o = AUD && AUD.overrides && AUD.overrides[id];
    return o ? Object.assign({}, P.projects[id], o) : P.projects[id];
  }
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
        <a class="brand" href="${AUD && AUD.brand && AUD.page ? asset(AUD.page) : link("")}">${esc(P.person.short)} <span>· ${esc((AUD && AUD.brand) || "AI Enablement")}</span></a>
        <nav class="nav" aria-label="Main">
          ${AUD && AUD.nav ? AUD.nav.map((n) => `<a href="${n.page ? asset(n.page) + (n.hash || "") : link("", n.hash)}">${esc(n.label)}</a>`).join("") : `<a href="${link("", "#projects")}">Projects</a>
          <a href="${link("toolkit/playbook/")}"${PAGE === "playbook" ? ' aria-current="page"' : ""}>Playbook</a>
          <a href="${link("toolkit/roi-calculator/")}"${PAGE === "calculator" ? ' aria-current="page"' : ""}>ROI Calculator</a>
          <a href="${link("", "#about")}">About</a>`}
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
          <p>${esc((AUD && AUD.brand) || "AI Enablement")} · ${esc(p.location)}</p>
          <p><a href="mailto:${esc(p.email)}">${esc(p.email)}</a>${AUD && AUD.showPhone ? ` · <a href="${telHref(p.phone)}">${esc(p.phone)}</a>` : ""}</p>
          <p><a href="${esc(p.linkedinUrl)}" target="_blank" rel="noopener">${esc(p.linkedin)}</a> · <a href="${esc(p.githubUrl)}" target="_blank" rel="noopener">${esc(p.github)}</a></p>
        </div>
        <div class="honesty">
          <h3>Data &amp; honesty notes</h3>
          <ul>
            <li>No employer, client, or proprietary data appears anywhere in this portfolio.</li>
            <li>${AUD && AUD.footerData ? esc(AUD.footerData) : (ORDER.includes("intakeTriage") ? "The intake triage test set, enablement kit, playbook," : ORDER.includes("rfpTriage") ? "The RFP triage fact sheet and test questions, enablement kit, playbook," : ORDER.includes("residentCxTriage") ? "The resident CX test set, first-AI-hire kit, playbook," : "The enablement kit, playbook,") + " and calculator defaults use 100% synthetic sample data."}</li>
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
        const p = proj(id);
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
    const t = Object.assign({
      playbook: "A Green/Yellow/Red When-to-Use-AI checklist, human-verification rules, and 5 copy-paste prompts with owners.",
      calculator: "Enter baseline and post-AI minutes, rework, and adoption to see hours and FTE capacity absorbed per quarter.",
      csvTitle: "ROI &amp; Adoption Tracker (CSV)",
      csv: "A departmental KPI tracker with built-in formulas for Excel or Google Sheets."
    }, AUD && AUD.toolkit);
    return `<div class="tool-grid">
      <a class="tool-card" href="${link("toolkit/playbook/")}">
        <span class="tool-icon" aria-hidden="true">&#9776;</span>
        <h3>Manager Enablement Playbook</h3>
        <p>${esc(t.playbook)}</p>
        <span class="pc-more">Open the playbook &rarr;</span>
      </a>
      <a class="tool-card" href="${link("toolkit/roi-calculator/")}">
        <span class="tool-icon" aria-hidden="true">&#8721;</span>
        <h3>Baseline-to-ROI Calculator</h3>
        <p>${esc(t.calculator)}</p>
        <span class="pc-more">Try the calculator &rarr;</span>
      </a>
      <a class="tool-card" href="${asset(CSV_TEMPLATE)}" download>
        <span class="tool-icon" aria-hidden="true">&#8681;</span>
        <h3>${t.csvTitle}</h3>
        <p>${esc(t.csv)}</p>
        <span class="pc-more">Download the template &darr;</span>
      </a>
    </div>`;
  }

  function contactCta(heading) {
    const p = P.person;
    const cta = (AUD && AUD.cta) || "I'm open to AI Enablement, AI Operations, and IT leadership roles (remote or relocation).";
    return `<section class="block cta-block"><div class="container cta-inner">
      <div><h2>${heading || (AUD ? "Let's talk about the " + esc(AUD.role) + " role." : "Let's talk about AI enablement on your team.")}</h2>
      <p>${esc(cta)}</p></div>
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
        if (l.page && l.page.includes("#")) {
          const [pg, hash] = l.page.split("#");
          return `<a class="btn ghost small" href="${link(pg, "#" + hash)}">${esc(l.label)}</a>`;
        }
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
        ${recordingBlock(p)}${p.extra ? `\n        <div class="wf-extra">${p.extra}</div>` : ""}
        ${links ? `<div class="wf-links">${links}</div>` : ""}
      </article>`;
  }

  /* ---------- pages ---------- */

  function pageHome() {
    if (AUD && AUD.homePage) {
      location.replace(ROOT + AUD.homePage + location.hash);
      return;
    }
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
    const p = proj(id);
    const order = ORDER.includes(id) ? ORDER : Object.keys(P.projects).filter((k) => !P.projects[k].audienceOnly);
    const i = order.indexOf(id);
    const prev = proj(order[(i - 1 + order.length) % order.length]);
    const next = proj(order[(i + 1) % order.length]);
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
      ${VARIANTS.map((v) => `<button type="button" data-variant="${v}" aria-pressed="${v === active}">${esc(P.playbook[v].label)}</button>`).join("")}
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
  // Example sets whose rows carry a "spend" value also track department, model route, and monthly AI spend.
  const SPEND_LEAD = [{ key: "dept", label: "Department", type: "text" }];
  const SPEND_TAIL = [
    { key: "route", label: "Model route", type: "select", options: ["Local", "Fast cloud", "Frontier"] },
    { key: "spend", label: "AI spend / month ($)", step: 1 }
  ];
  const SPEND_ONLY = [{ key: "spend", label: "AI spend / month ($)", step: 1 }];
  const SCORE_LEAD = [
    { key: "impact", label: "Business impact (1-5)", step: 1 },
    { key: "feasibility", label: "Workflow feasibility (1-5)", step: 1 },
    { key: "risk", label: "Data / Fair Housing risk", type: "select", options: ["Low", "Medium", "High"] }
  ];
  const CSV_LABELS = {
    dept: "Department", task: "Workflow / Task", perMonth: "Tasks per Month", baseMin: "Baseline Min per Task",
    afterMin: "Post-AI Min per Task", baseRework: "Baseline Rework Rate (%)", afterRework: "Post-AI Rework Rate (%)",
    adoption: "Adoption Rate (%)", route: "Model Route",     spend: "Monthly AI Spend ($)",
    impact: "Business Impact (1-5)",
    feasibility: "Workflow Feasibility (1-5)",
    risk: "Data / Fair Housing Risk"
  };
  let rows = [];
  let settings = {};
  let calcVariant = "general";
  let fields = FIELDS;
  let withSpend = false;
  let withScore = false;
  let withRoute = false;
  const num = (v) => (Number.isFinite(+v) ? +v : 0);
  const fmt = (n, d = 1) => n.toLocaleString(undefined, { minimumFractionDigits: d, maximumFractionDigits: d });
  const money = (n, d = 0) => (n < 0 ? "−$" : "$") + fmt(Math.abs(n), d);

  function rowSaved(r) {
    const b = num(r.baseMin) * (1 + num(r.baseRework) / 100);
    const a = num(r.afterMin) * (1 + num(r.afterRework) / 100);
    return (num(r.perMonth) * (num(r.adoption) / 100) * (b - a)) / 60;
  }

  function resetCalc() {
    rows = P.calculator.rows[calcVariant].map((r) => Object.assign({}, r));
    withSpend = rows.some((r) => "spend" in r);
    withScore = rows.some((r) => "impact" in r);
    withRoute = rows.some((r) => "route" in r);
    fields = FIELDS.slice();
    if (withScore) fields = SCORE_LEAD.concat(fields);
    if (withSpend && withRoute && rows.some((r) => "dept" in r)) fields = SPEND_LEAD.concat(fields, SPEND_TAIL);
    else if (withSpend && withRoute) fields = fields.concat(SPEND_TAIL);
    else if (withSpend) fields = fields.concat(SPEND_ONLY);
    const d = (P.calculator.defaults && P.calculator.defaults[calcVariant]) || {};
    settings = { fte: d.fte || P.calculator.fteHoursPerMonth || 160, rate: d.rate != null ? d.rate : P.calculator.hourlyCost || 0 };
  }

  function blankRow() {
    const r = { task: "New task", perMonth: 0, baseMin: 0, afterMin: 0, baseRework: 0, afterRework: 0, adoption: 0 };
    if (withScore) Object.assign(r, { impact: 3, feasibility: 3, risk: "Medium" });
    if (withSpend && withRoute && rows.some((row) => "dept" in row)) return Object.assign({ dept: "" }, r, { route: "Local", spend: 0 });
    if (withSpend && withRoute) return Object.assign(r, { route: "Local", spend: 0 });
    if (withSpend) return Object.assign(r, { spend: 0 });
    return r;
  }

  function calcMarkup() {
    return `<div class="calc">
          <div class="calc-global">
            <label>FTE hours / month <input type="number" min="1" step="1" id="calc-fte"></label>
            <label>Loaded hourly cost, optional ($) <input type="number" min="0" step="1" id="calc-rate"></label>
          </div>
          <div class="calc-table-wrap"><table class="calc-table">
            <thead id="calc-head"></thead>
            <tbody id="calc-body"></tbody>
          </table></div>
          <div class="calc-actions">
            <button class="btn ghost small" type="button" id="calc-add">+ Add task</button>
            <button class="btn ghost small" type="button" id="calc-reset">Reset to synthetic example</button>
            <button class="btn primary small" type="button" id="calc-export">Download my numbers (CSV)</button>
            <a class="btn ghost small" href="${asset(CSV_TEMPLATE)}" download>Download blank tracker template (CSV)</a>
          </div>
          <div class="calc-results" id="calc-results" aria-live="polite"></div>
          <p class="calc-method" id="calc-method"></p>
        </div>`;
  }

  function initCalc(variant) {
    calcVariant = variant;
    resetCalc();
    $("#calc-add").addEventListener("click", () => { rows.push(blankRow()); drawRows(); });
    $("#calc-reset").addEventListener("click", () => { resetCalc(); syncSettings(); drawRows(); });
    $("#calc-export").addEventListener("click", exportCsv);
    $("#calc-fte").addEventListener("input", (e) => { settings.fte = num(e.target.value) || 160; drawResults(); });
    $("#calc-rate").addEventListener("input", (e) => { settings.rate = num(e.target.value); drawResults(); });
    syncSettings();
    drawRows();
  }

  function pageCalculator() {
    const variant = currentVariant();
    $("#main").innerHTML = `
      <section class="page-hero"><div class="container">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="${link("")}">Home</a> / <a href="${link("", "#toolkit")}">Toolkit</a> / <span>ROI Calculator</span></nav>
        <h1>Baseline-to-ROI &amp; Adoption Calculator</h1>
        <p class="lede">Enter a team's baseline minutes per task, post-AI minutes, rework rates, and adoption to see monthly hours saved and the
        quarterly capacity absorbed without adding headcount. Everything runs in your browser, with no backend and no data sent anywhere.</p>
        <span class="badge-synthetic">Pre-filled with synthetic example inputs. These are not measured results; replace them with your team's baseline.</span>
        ${variantToggle(variant)}
      </div></section>
      <section class="block alt tight"><div class="container">
        ${calcMarkup()}
        <div class="next-step"><span>Need the prompts behind these tasks?</span><a class="btn primary" href="${link("toolkit/playbook/")}">Open the playbook &rarr;</a></div>
      </div></section>`;
    initCalc(variant);
    bindVariant((v) => {
      calcVariant = v;
      document.querySelectorAll("[data-variant]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.variant === v));
      resetCalc(); syncSettings(); drawRows();
    });
  }

  function syncSettings() {
    $("#calc-fte").value = settings.fte;
    $("#calc-rate").value = settings.rate || "";
  }

  function cellInput(f, r, i) {
    const attrs = `aria-label="${esc(f.label)}" data-i="${i}" data-k="${f.key}"`;
    if (f.type === "select") {
      return `<td><select ${attrs}>${f.options.map((o) => `<option${o === r[f.key] ? " selected" : ""}>${esc(o)}</option>`).join("")}</select></td>`;
    }
    if (f.type === "text") return `<td><input type="text" ${attrs} value="${esc(r[f.key])}"></td>`;
    return `<td><input type="number" min="0" step="${f.step}" ${attrs} value="${esc(r[f.key])}"></td>`;
  }

  function drawRows() {
    document.querySelector(".calc-table").classList.toggle("with-spend", withSpend);
    document.querySelector(".calc-table").classList.toggle("with-score", withScore);
    $("#calc-head").innerHTML = `<tr>${fields.map((f) => `<th scope="col">${esc(f.label)}</th>`).join("")}<th scope="col">Hours saved / month</th><th class="no-print"><span class="sr-only">Remove</span></th></tr>`;
    $("#calc-method").innerHTML = "Method: effective minutes = minutes &times; (1 + rework %). Hours saved per month = tasks &times; adoption % &times; " +
      "(baseline effective &minus; post-AI effective) &divide; 60. Quarterly = &times; 3. FTE capacity = quarterly hours &divide; (FTE hours/month &times; 3)." +
      (withSpend ? " AI spend per hour saved = monthly AI spend &divide; hours saved. Net value = hours saved &times; loaded hourly cost &minus; AI spend." : "") +
      (withScore ? " Business impact, workflow feasibility, and Data / Fair Housing risk are Advisory Board scores for prioritizing prototypes. They are not measured results." : "");
    const tb = $("#calc-body");
    tb.innerHTML = rows.map((r, i) => `<tr>
      ${fields.map((f) => cellInput(f, r, i)).join("")}
      <td class="saved" id="saved-${i}"></td>
      <td class="no-print"><button class="row-del" type="button" data-del="${i}" aria-label="Remove row">&times;</button></td>
    </tr>`).join("");
    tb.querySelectorAll("input, select").forEach((inp) => inp.addEventListener(inp.tagName === "SELECT" ? "change" : "input", (e) => {
      const { i, k } = e.target.dataset;
      rows[+i][k] = e.target.type === "number" ? num(e.target.value) : e.target.value;
      drawResults();
    }));
    tb.querySelectorAll(".row-del").forEach((b) => b.addEventListener("click", () => { rows.splice(+b.dataset.del, 1); drawRows(); }));
    drawResults();
  }

  function totals() {
    let monthly = 0, tasks = 0, rb = 0, ra = 0, ad = 0, spend = 0, local = 0;
    rows.forEach((r, i) => {
      const s = rowSaved(r);
      monthly += s;
      const t = num(r.perMonth);
      tasks += t; rb += t * num(r.baseRework); ra += t * num(r.afterRework); ad += t * num(r.adoption);
      spend += num(r.spend);
      if (r.route === "Local") local += 1;
      const cell = document.getElementById("saved-" + i);
      if (cell) cell.textContent = fmt(s);
    });
    const quarterly = monthly * 3;
    return {
      monthly, quarterly, spend, local,
      fte: quarterly / (settings.fte * 3),
      reworkB: tasks ? rb / tasks : 0,
      reworkA: tasks ? ra / tasks : 0,
      adoption: tasks ? ad / tasks : 0,
      value: settings.rate > 0 ? quarterly * settings.rate : null,
      perHour: monthly > 0 ? spend / monthly : null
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
    if (withSpend) {
      cards.push({ v: money(t.spend), l: "AI spend per month (tokens, hosting, and licenses)" + (t.perHour !== null ? ` · ${money(t.perHour, 2)} per hour saved` : "") });
    }
    if (withRoute) {
      cards.push({ v: `${t.local} of ${rows.length}`, l: "workflows routed to local models; frontier models reserved for synthesis and complex reasoning" });
    }
    if (t.value !== null) cards.push({ v: money(t.value), l: "quarterly capacity value at the loaded hourly cost" });
    if (withSpend && t.value !== null) cards.push({ v: money(t.value - t.spend * 3), l: "net quarterly value after AI spend" });
    $("#calc-results").innerHTML = cards.map((c) => `<div class="result-card"><b>${esc(c.v)}</b><span>${esc(c.l)}</span></div>`).join("");
  }

  function csvCell(v) {
    const s = String(v == null ? "" : v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  }

  function exportCsv() {
    const header = fields.map((f) => CSV_LABELS[f.key]).concat(["Hours Saved per Month", "Quarterly Hours Absorbed", "FTE Capacity Absorbed per Quarter"]);
    if (withSpend) header.push("AI Spend per Hour Saved ($)", "Net Monthly Value After AI Spend ($)");
    const lines = [header.map(csvCell).join(",")];
    rows.forEach((r) => {
      const m = rowSaved(r);
      const line = fields.map((f) => r[f.key]).concat([m.toFixed(1), (m * 3).toFixed(1), ((m * 3) / (settings.fte * 3)).toFixed(3)]);
      if (withSpend) line.push(m > 0 ? (num(r.spend) / m).toFixed(2) : "", settings.rate > 0 ? (m * settings.rate - num(r.spend)).toFixed(0) : "");
      lines.push(line.map(csvCell).join(","));
    });
    const t = totals();
    const totalCells = { baseRework: t.reworkB.toFixed(1), afterRework: t.reworkA.toFixed(1), adoption: t.adoption.toFixed(0), spend: t.spend.toFixed(0) };
    const total = fields.map((f, i) => (i === 0 ? "TOTAL" : totalCells[f.key] || "")).concat([t.monthly.toFixed(1), t.quarterly.toFixed(1), t.fte.toFixed(3)]);
    if (withSpend) total.push(t.perHour !== null ? t.perHour.toFixed(2) : "", t.value !== null ? (t.value / 3 - t.spend).toFixed(0) : "");
    lines.push(total.map(csvCell).join(","));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/csv;charset=utf-8" }));
    a.download = withScore ? "ai-usecase-roi-scorer.csv" : withSpend ? "ai-spend-roi-tracker.csv" : "ai-roi-adoption-tracker.csv";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 0);
  }

  /* ---------- tailored landing page ---------- */

  function pageAudience() {
    const a = AUD;
    const p = P.person;
    document.title = `${p.name} | ${a.pageTitle || "AI Enablement Portfolio for " + a.company}`;
    const sections = [
      (alt) => `<section class="block${alt}"><div class="container">
        ${sectionHead("Why " + esc(a.company), a.valuesHeading || "Built around accuracy, confidentiality, and people.", esc(a.valuesIntro))}
        <div class="values-grid${a.values.length === 5 ? " five" : ""}">${a.values.map((v) => `<div class="value-card"><h3>${esc(v.name)}</h3><p>${esc(v.text)}</p></div>`).join("")}</div>
      </div></section>`,
      a.roleMap && ((alt) => roleMapBlock(a.roleMap, alt)),
      (alt) => `<section class="block${alt}" id="projects"><div class="container">
        ${sectionHead(a.projectsEyebrow || "The workflows", a.projectsTitle || "Three AI workflows, mapped to the role.",
          a.projectsText || "Each case study covers the problem, the tools used, what I built (including governance and how a nontechnical manager maintains it), and the measured result. Click through for the full detail.")}
        ${projectCards(true)}
      </div></section>`,
      a.principles && ((alt) => principlesBlock(a.principles, alt)),
      a.architecture && ((alt) => architectureBlock(a.architecture, alt)),
      a.driverBoard && ((alt) => driverBoardBlock(a.driverBoard, alt)),
      a.kpiBoard && ((alt) => kpiBoardBlock(a.kpiBoard, alt)),
      a.roadmap && ((alt) => roadmapBlock(a.roadmap, alt)),
      a.riskMatrix && ((alt) => riskMatrixBlock(a.riskMatrix, alt)),
      a.archScorer && ((alt) => archScorerBlock(a.archScorer, alt)),
      a.wfmCalculator && ((alt) => wfmCalculatorBlock(a.wfmCalculator, alt)),
      a.calculator && ((alt) => `<section class="block${alt}" id="calculator"><div class="container">
        ${sectionHead(a.calculator.eyebrow, a.calculator.title, esc(a.calculator.text))}
        <span class="badge-synthetic">Pre-filled with synthetic example inputs. These are not measured results; replace them with your team's baseline.</span>
        <div class="calc-embed">${calcMarkup()}</div>
      </div></section>`),
      !a.hideToolkit && ((alt) => `<section class="block${alt}"><div class="container">
        ${sectionHead("Toolkit", a.toolkitHeading || "The enablement kit, with litigation-support examples.")}
        ${toolkitCards()}
      </div></section>`)
    ].filter(Boolean);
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
            <a class="btn primary" href="#projects">${esc(a.ctaWorkflows || "See the 3 workflows")}</a>
            ${a.pdf ? `<a class="btn light" href="${esc(a.pdf)}" download>Download 2-page PDF</a>` : ""}
            <a class="btn light" href="${esc(P.links.demo)}" target="_blank" rel="noopener">Watch the demo</a>
          </div>
        </div>
        ${statsBlock()}
      </div></section>

      ${sections.map((section, i) => section(i % 2 ? " alt" : "")).join("")}
${a.about ? `      <section class="block" id="about"><div class="container about">
        ${sectionHead("About", esc(p.name))}
        <p>${esc(a.about)}</p>
        <p><a href="${esc(p.linkedinUrl)}" target="_blank" rel="noopener">View my LinkedIn profile &#8599;</a></p>
      </div></section>
` : ""}
      ${contactCta(`I'd welcome a conversation about the ${esc(a.role)} role.`)}`;
    if (a.calculator) initCalc(a.variant);
    if (a.archScorer) initArchScorer(a.archScorer);
    if (a.wfmCalculator) initWfmCalculator(a.wfmCalculator);
  }

  function driverBoardBlock(m, alt) {
    return `<section class="block${alt}" id="drivers"><div class="container">
        ${sectionHead(m.eyebrow, m.title, esc(m.text))}
        <span class="badge-synthetic">${esc(m.badge)}</span>
        <div class="panel">
          <div class="panel-head"><h3>${esc(m.tableTitle)}</h3><span class="panel-sub">${esc(m.tableSub)}</span></div>
          <div class="calc-table-wrap"><table class="arch-table">
            <thead><tr><th scope="col">Rank</th><th scope="col">Avoidable driver</th><th scope="col">Synthetic contacts</th><th scope="col">Avoidable flags</th><th scope="col">Avg QA</th><th scope="col">Proactive fix</th></tr></thead>
            <tbody>${m.rows.map((x, i) => `<tr><th scope="row">${i + 1}</th><td>${esc(x.driver)}</td><td>${esc(x.contacts)}</td><td>${esc(x.avoidable)}</td><td>${esc(x.avgQa)}</td><td>${esc(x.fix)}</td></tr>`).join("")}</tbody>
          </table></div>
        </div>
      </div></section>`;
  }

  function kpiBoardBlock(m, alt) {
    return `<section class="block${alt}" id="kpis"><div class="container">
        ${sectionHead(m.eyebrow, m.title, esc(m.text))}
        <span class="badge-synthetic">${esc(m.badge)}</span>
        <div class="panel">
          <div class="panel-head"><h3>${esc(m.tableTitle)}</h3><span class="panel-sub">${esc(m.tableSub)}</span></div>
          <div class="calc-table-wrap"><table class="arch-table">
            <thead><tr><th scope="col">KPI</th><th scope="col">Owner</th><th scope="col">Measured Gold value</th><th scope="col">Definition</th></tr></thead>
            <tbody>${m.rows.map((x) => `<tr><th scope="row">${esc(x.name)}</th><td>${esc(x.owner)}</td><td>${esc(x.value)}</td><td>${esc(x.definition)}</td></tr>`).join("")}</tbody>
          </table></div>
        </div>
      </div></section>`;
  }

  function roadmapBlock(m, alt) {
    return `<section class="block${alt}" id="roadmap"><div class="container">
        ${sectionHead(m.eyebrow, m.title, esc(m.text))}
        <figure class="diagram arch-diagram"><img src="${asset(m.diagram)}" alt="${esc(m.diagramAlt)}"></figure>
        <div class="arch-grid">${m.quarters.map((x) => `<div class="value-card"><span class="role-ref">${esc(x.q)}</span><h3>${esc(x.name)}</h3><p>${esc(x.text)}</p></div>`).join("")}</div>
        <div class="panel">
          <div class="panel-head"><h3>${esc(m.flowTitle)}</h3><span class="panel-sub">${esc(m.flowSub)}</span></div>
          <ol class="escalate">${m.flow.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
        </div>
      </div></section>`;
  }

  function wfmCalculatorBlock(m, alt) {
    return `<section class="block${alt}" id="wfm"><div class="container">
        ${sectionHead(m.eyebrow, m.title, esc(m.text))}
        <span class="badge-synthetic">${esc(m.badge)}</span>
        <div class="calc calc-embed wfm-calc">
          <div class="wfm-sliders" id="wfm-sliders"></div>
          <div class="calc-results" id="wfm-results" aria-live="polite"></div>
          <p class="calc-method">${esc(m.method)}</p>
        </div>
      </div></section>`;
  }

  function initWfmCalculator(cfg) {
    const fields = [
      { key: "contacts", label: "Monthly inbound contacts", min: 1000, max: 80000, step: 500 },
      { key: "resolution", label: "Successful automated resolution %", min: 0, max: 70, step: 1 },
      { key: "unsafe", label: "Unsafe containment held out of savings %", min: 0, max: 20, step: 1 },
      { key: "ahtBefore", label: "Baseline handle time (minutes)", min: 3, max: 15, step: 0.5 },
      { key: "ahtAfter", label: "Handle time after AI assist (minutes)", min: 2, max: 15, step: 0.5 },
      { key: "hourly", label: "Loaded cost per agent hour ($)", min: 15, max: 60, step: 1 },
      { key: "fteHours", label: "Productive hours per FTE / month", min: 80, max: 180, step: 5 }
    ];
    const state = Object.assign({}, cfg.defaults);
    const draw = () => {
      $("#wfm-sliders").innerHTML = fields.map((f) => `
        <label class="wfm-field">
          <span>${esc(f.label)} <b id="wfm-val-${f.key}">${esc(state[f.key])}</b></span>
          <input type="range" min="${f.min}" max="${f.max}" step="${f.step}" value="${esc(state[f.key])}" data-k="${f.key}" aria-label="${esc(f.label)}">
        </label>`).join("");
      $("#wfm-sliders").querySelectorAll("input").forEach((inp) => inp.addEventListener("input", (e) => {
        state[e.target.dataset.k] = num(e.target.value);
        const label = document.getElementById("wfm-val-" + e.target.dataset.k);
        if (label) label.textContent = e.target.value;
        drawWfmResults(state);
      }));
      drawWfmResults(state);
    };
    draw();
  }

  function drawWfmResults(state) {
    const contacts = num(state.contacts);
    const resolution = num(state.resolution) / 100;
    const unsafe = num(state.unsafe) / 100;
    const ahtBefore = num(state.ahtBefore);
    const ahtAfter = Math.min(num(state.ahtAfter), ahtBefore);
    const hourly = num(state.hourly);
    const fteHours = Math.max(num(state.fteHours), 1);
    const resolved = contacts * resolution;
    const heldOut = contacts * unsafe;
    const liveAfter = Math.max(contacts - resolved, 0);
    const hoursBefore = contacts * ahtBefore / 60;
    const hoursAfter = liveAfter * ahtAfter / 60;
    const hoursSaved = Math.max(hoursBefore - hoursAfter, 0);
    const fte = hoursSaved / fteHours;
    const dollars = hoursSaved * hourly;
    const cards = [
      { v: fmt(resolved, 0), l: "contacts resolved by automation, not merely contained" },
      { v: fmt(heldOut, 0), l: "unsafe containments excluded from the savings case" },
      { v: fmt(hoursSaved, 0), l: "agent hours released per month" },
      { v: fmt(fte, 2), l: "FTE capacity released for live specialists" },
      { v: "$" + fmt(dollars, 0), l: "illustrative monthly labor value" }
    ];
    $("#wfm-results").innerHTML = cards.map((c) => `<div class="result-card"><b>${esc(c.v)}</b><span>${esc(c.l)}</span></div>`).join("");
  }

  function architectureBlock(m, alt) {
    return `<section class="block${alt}" id="architecture"><div class="container">
        ${sectionHead(m.eyebrow, m.title, esc(m.text))}
        <figure class="diagram arch-diagram"><img src="${asset(m.diagram)}" alt="${esc(m.diagramAlt)}"></figure>
        <div class="arch-grid">${m.layers.map((x, i) => `<div class="value-card"><span class="role-ref">Layer ${i + 1}</span><h3>${esc(x.name)}</h3><p>${esc(x.text)}</p></div>`).join("")}</div>
        <div class="panel arch-panel">
          <div class="panel-head"><h3>${esc(m.patternsTitle)}</h3><span class="panel-sub">${esc(m.patternsSub)}</span></div>
          <div class="calc-table-wrap"><table class="arch-table">
            <thead><tr><th scope="col">Pattern</th><th scope="col">IP sensitivity</th><th scope="col">Latency budget</th><th scope="col">Eval rigor</th><th scope="col">Risk profile</th><th scope="col">Synthetic fit</th></tr></thead>
            <tbody>${m.patterns.map((x) => `<tr><th scope="row">${esc(x.name)}</th><td>${esc(x.ip)}</td><td>${esc(x.latency)}</td><td>${esc(x.eval)}</td><td>${esc(x.risk)}</td><td>${esc(x.fit)}</td></tr>`).join("")}</tbody>
          </table></div>
        </div>
      </div></section>`;
  }

  function riskMatrixBlock(m, alt) {
    return `<section class="block${alt}" id="governance"><div class="container">
        ${sectionHead(m.eyebrow, m.title, esc(m.text))}
        <div class="panel">
          <div class="panel-head"><h3>${esc(m.matrixTitle)}</h3><span class="panel-sub">${esc(m.matrixSub)}</span></div>
          <div class="calc-table-wrap"><table class="arch-table">
            <thead><tr><th scope="col">Data class</th><th scope="col">Green</th><th scope="col">Yellow</th><th scope="col">Red</th></tr></thead>
            <tbody>${m.rows.map((x) => `<tr><th scope="row">${esc(x.data)}</th><td class="z-green">${esc(x.green)}</td><td class="z-yellow">${esc(x.yellow)}</td><td class="z-red">${esc(x.red)}</td></tr>`).join("")}</tbody>
          </table></div>
        </div>
        <div class="panel">
          <div class="panel-head"><h3>${esc(m.checkTitle)}</h3><span class="panel-sub">${esc(m.checkSub)}</span></div>
          <div class="checklist-cols">${m.checks.map((c) => `<div class="check-card"><h4>${esc(c.title)}</h4><ul class="checks">${c.items.map((v) => `<li>${esc(v)}</li>`).join("")}</ul></div>`).join("")}</div>
        </div>
      </div></section>`;
  }

  /* ---------- architecture & value/risk scorer (opt-in per audience) ---------- */

  const ARCH_PATTERNS = [
    "Private/On-Device RAG",
    "Enterprise Cloud RAG",
    "Deterministic Triage/Workflow Agent",
    "Bounded Human-in-the-Loop Assistant"
  ];
  let archRows = [];
  let archCfg = null;

  function recommendPattern(r) {
    if (r.decision === "Hard control") return "Deterministic Triage/Workflow Agent";
    if (r.ip === "High") return "Private/On-Device RAG";
    if (r.decision === "Open-ended draft") return "Bounded Human-in-the-Loop Assistant";
    if (r.ip === "Low" || r.latency === "Interactive") return "Enterprise Cloud RAG";
    return "Private/On-Device RAG";
  }

  function archScore(r) {
    const value = num(r.value);
    const feasibility = num(r.feasibility);
    const risk = num(r.risk);
    const score = (value * 0.45 + feasibility * 0.35 + (6 - risk) * 0.2);
    const hours = rowSaved(r);
    return { score, hours };
  }

  function archScorerBlock(m, alt) {
    return `<section class="block${alt}" id="scorer"><div class="container">
        ${sectionHead(m.eyebrow, m.title, esc(m.text))}
        <span class="badge-synthetic">100% synthetic sample data for fictional Prairie Thermal Systems. Scores and minutes are illustration only, not measured results.</span>
        <div class="calc calc-embed">
          <div class="calc-table-wrap"><table class="calc-table arch-scorer">
            <thead id="arch-head"></thead>
            <tbody id="arch-body"></tbody>
          </table></div>
          <div class="calc-actions">
            <button class="btn ghost small" type="button" id="arch-reset">Reset to synthetic example</button>
            <button class="btn primary small" type="button" id="arch-export">Download my scores (CSV)</button>
            <a class="btn ghost small" href="${asset(CSV_TEMPLATE)}" download>Download architecture &amp; value/risk template (CSV)</a>
          </div>
          <div class="calc-results" id="arch-results" aria-live="polite"></div>
          <p class="calc-method" id="arch-method"></p>
        </div>
      </div></section>`;
  }

  function initArchScorer(cfg) {
    archCfg = cfg;
    archRows = cfg.rows.map((r) => Object.assign({}, r));
    const fields = [
      { key: "task", label: "Use case", type: "text" },
      { key: "dept", label: "Department", type: "text" },
      { key: "ip", label: "IP sensitivity", type: "select", options: ["Low", "Medium", "High"] },
      { key: "latency", label: "Latency budget", type: "select", options: ["Interactive", "Near-real-time", "Batch"] },
      { key: "decision", label: "Decision type", type: "select", options: ["Cited lookup", "Hard control", "Open-ended draft"] },
      { key: "value", label: "Value (1-5)", step: 1 },
      { key: "feasibility", label: "Feasibility (1-5)", step: 1 },
      { key: "risk", label: "Risk (1-5)", step: 1 }
    ];
    const draw = () => {
      $("#arch-head").innerHTML = `<tr>${fields.map((f) => `<th scope="col">${esc(f.label)}</th>`).join("")}<th scope="col">Recommended pattern</th><th scope="col">Value/risk score</th><th scope="col">Hours saved / month</th></tr>`;
      $("#arch-body").innerHTML = archRows.map((r, i) => `<tr>
        ${fields.map((f) => {
          const attrs = `aria-label="${esc(f.label)}" data-i="${i}" data-k="${f.key}"`;
          if (f.type === "select") return `<td><select ${attrs}>${f.options.map((o) => `<option${o === r[f.key] ? " selected" : ""}>${esc(o)}</option>`).join("")}</select></td>`;
          if (f.type === "text") return `<td><input type="text" ${attrs} value="${esc(r[f.key])}"></td>`;
          return `<td><input type="number" min="0" step="${f.step}" ${attrs} value="${esc(r[f.key])}"></td>`;
        }).join("")}
        <td id="arch-pat-${i}"></td><td class="saved" id="arch-score-${i}"></td><td class="saved" id="arch-hours-${i}"></td>
      </tr>`).join("");
      document.querySelectorAll("#arch-body input, #arch-body select").forEach((inp) => inp.addEventListener(inp.tagName === "SELECT" ? "change" : "input", (e) => {
        const { i, k } = e.target.dataset;
        archRows[+i][k] = e.target.type === "number" ? num(e.target.value) : e.target.value;
        drawArchResults();
      }));
      drawArchResults();
    };
    draw();
    $("#arch-reset").addEventListener("click", () => { archRows = archCfg.rows.map((r) => Object.assign({}, r)); draw(); });
    $("#arch-export").addEventListener("click", () => {
      const header = ["Use Case", "Department", "IP Sensitivity", "Latency Budget", "Decision Type", "Business Value (1-5)", "Feasibility (1-5)", "Risk (1-5)", "Tasks per Month", "Baseline Min per Task", "After Min per Task", "Adoption %", "Recommended Pattern", "Value/Risk Score", "Hours Saved per Month"];
      const lines = [header.map(csvCell).join(",")];
      archRows.forEach((r) => {
        const s = archScore(r);
        lines.push([r.task, r.dept, r.ip, r.latency, r.decision, r.value, r.feasibility, r.risk, r.perMonth, r.baseMin, r.afterMin, r.adoption, recommendPattern(r), s.score.toFixed(2), s.hours.toFixed(1)].map(csvCell).join(","));
      });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/csv;charset=utf-8" }));
      a.download = "ai-architecture-value-risk-scorer.csv";
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 0);
    });
    $("#arch-method").textContent = cfg.method;
  }

  function drawArchResults() {
    let hours = 0, value = 0;
    const counts = {};
    ARCH_PATTERNS.forEach((p) => (counts[p] = 0));
    archRows.forEach((r, i) => {
      const s = archScore(r);
      const pat = recommendPattern(r);
      counts[pat] += 1;
      hours += s.hours;
      value += s.score;
      document.getElementById("arch-pat-" + i).textContent = pat;
      document.getElementById("arch-score-" + i).textContent = fmt(s.score, 1) + " / 5";
      document.getElementById("arch-hours-" + i).textContent = fmt(s.hours);
    });
    const cards = [
      { v: fmt(archRows.length ? value / archRows.length : 0, 1) + " / 5", l: "average value/risk score across these synthetic use cases" },
      { v: fmt(hours), l: "illustrative hours saved per month" }
    ].concat(ARCH_PATTERNS.map((p) => ({ v: String(counts[p]), l: p })));
    $("#arch-results").innerHTML = cards.map((c) => `<div class="result-card"><b>${esc(c.v)}</b><span>${esc(c.l)}</span></div>`).join("");
  }

  function roleMapBlock(m, alt) {
    return `<section class="block${alt}"><div class="container">
        ${sectionHead(m.eyebrow, m.title, esc(m.text))}
        <div class="values-grid${m.items.length === 5 ? " five" : ""}">${m.items.map((x) => `<div class="value-card role-card"><h3>${esc(x.need)}</h3><p>${esc(x.proof)}</p><span class="role-ref">${esc(x.ref)}</span></div>`).join("")}</div>
      </div></section>`;
  }

  function principlesBlock(pr, alt) {
    return `<section class="block${alt}" id="principles"><div class="container">
        ${sectionHead(pr.eyebrow, pr.title, esc(pr.text))}
        <div class="principles">${pr.items.map((x, i) => `<div class="principle"><span class="p-num">${i + 1}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div>`).join("")}</div>
      </div></section>`;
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
