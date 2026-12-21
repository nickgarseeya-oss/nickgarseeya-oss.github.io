/*
  All portfolio content lives here.
  - person / links: contact details and shared URLs
  - projects: the case studies (shown on the home page and each project page)
  - playbook / calculator: toolkit content, with an industry "variant" per example set
  - audiences: tailored landing pages for specific employers (e.g. /planet-depos/)
  To add a tailored page for a new employer: copy the planetDepos block in `audiences`,
  edit it, and copy planet-depos/index.html to a new folder with data-audience set to the new key.
  Optional audience keys (see softdocs): variants, overrides (per-project field replacements), roleMap,
  principles, calculator (embeds the ROI calculator), toolkit, toolkitHeading, valuesHeading, csvTemplate.
*/
window.PORTFOLIO = {
  person: {
    name: "Nickolas J. Garcia",
    short: "Nick Garcia",
    location: "Wichita, KS",
    email: "nickolasj.garcia@gmail.com",
    phone: "316-253-5073",
    linkedin: "linkedin.com/in/nickbutonline",
    linkedinUrl: "https://www.linkedin.com/in/nickbutonline",
    github: "github.com/nickgarseeya-oss",
    githubUrl: "https://github.com/nickgarseeya-oss"
  },

  links: {
    siteUrl: "https://nickgarseeya-oss.github.io/",
    demo: "https://lnkd.in/p/g73vgKWG",
    // Paste an unlisted YouTube (or LinkedIn) URL of the 60-second recording here; the slot stays hidden while empty.
    recordingUrl: "",
    csvTemplate: "templates/roi-tracker-template.csv"
  },

  home: {
    eyebrow: "AI Enablement Portfolio",
    headline: "AI workflows people can trust&nbsp;&mdash; and teams can actually adopt.",
    lede:
      "I build and govern practical AI: local models that cite their sources or refuse, multi-agent systems with human approval gates, " +
      "and plain-English playbooks that nontechnical managers can own. Every project here is measured, and none uses employer or client data.",
    principles: [
      { title: "Human in the loop by default", text: "Nothing an AI drafts goes out until a person approves it." },
      { title: "Cite or refuse", text: "Answers come from approved sources with citations. If the source doesn't say it, the system escalates instead of guessing." },
      { title: "Least-privilege access", text: "Read-only wherever writes aren't needed, and credentials stay in a vault, never in chat." },
      { title: "Measure baseline vs. after", text: "Every rollout starts with a baseline: minutes per task, rework rate, and adoption." },
      { title: "Maintainable by non-engineers", text: "Roles, guardrails, and prompts live in plain-English text that a manager can edit." },
      { title: "Cost-aware by design", text: "Local models handle routine work; paid models are reserved for work that needs them." }
    ],
    about:
      "I'm an IT leader based in Wichita, Kansas, focused on AI enablement: turning AI tools into governed, measurable workflows that " +
      "everyday teams use. I'm preparing for the NVIDIA-Certified " +
      "Associate: AI Infrastructure and Operations exam (in progress, January 2027). Full background is on LinkedIn."
  },

  stats: [
    { value: "23 / 23", label: "eval questions passed by my on-device help-desk assistant" },
    { value: "30.75 s", label: "average answer on a standard laptop CPU, not enterprise hardware (down from ~2.5 min)" },
    { value: "$0", label: "cloud API cost; no data leaves the laptop" },
    { value: "~14", label: "governed AI assistants with human-approval gates" },
    { value: "40+ hrs / week", label: "saved by my assistant team (my own estimate, not a timed study)" }
  ],

  projectOrder: ["localRag", "multiAgent", "enablementKit"],

  projects: {
    localRag: {
      id: "localRag",
      slug: "local-rag",
      tag: "Local LLM · Retrieval-augmented · On-device",
      title: "On-Device RAG Help-Desk Assistant That Cites or Refuses",
      cardSummary: "A local language model that answers only from approved documentation, cites the source page, and escalates instead of guessing.",
      cardChips: ["23/23 eval", "0 hallucinated answers", "$0 cloud cost"],
      subtitle:
        "A small language model running entirely on a laptop that answers only from a fixed documentation set, cites the page behind every answer, and escalates anything the docs don't cover.",
      fit:
        "Any team handling confidential information needs accuracy and data control first. This assistant keeps all data on the device, " +
        "cites every source, and hands unanswerable questions to a person instead of guessing.",
      diagram: "assets/diagrams/wf1-local-rag.svg",
      diagramAlt:
        "Flow inside the laptop boundary: 76 public doc pages are chunked into 122 chunks with source URLs, BM25 retrieves the top 4 for each question, Qwen 3.5 9B in LM Studio answers with cited URLs or returns the exact escalation refusal.",
      problem:
        "IT service desks answer many repeat questions that are already covered in product documentation. Staff lose time searching long " +
        "documentation sets, and a general-purpose chatbot can answer confidently with details that are not in the docs. I wanted to test " +
        "whether a small model running entirely on a laptop could answer from a fixed documentation set, cite its sources, and hand off " +
        "what it can't answer, with no cloud service and no data leaving the machine.",
      tools: [
        "LM Studio serving <code>qwen/qwen3.5-9b</code> locally on <code>localhost</code>",
        "One Python script (<code>helpdesk.py</code>) using only the standard library",
        "BM25 keyword retrieval",
        "76 publicly available Infor OS Portal &amp; Notification Center documentation pages",
        "No cloud API and no proprietary data"
      ],
      built:
        "<p>The documentation is split into <strong>122 overlapping chunks</strong> that keep their source URLs. For each question, BM25 " +
        "selects the <strong>top 4 chunks</strong> and passes them to the model. A strict system prompt requires short answers drawn only " +
        "from those excerpts, with the source URL of each excerpt cited. If the excerpts don't contain the answer, the model must reply exactly:</p>" +
        "<blockquote>&ldquo;I can't find that in the documentation. Please escalate to the service desk.&rdquo;</blockquote>" +
        "<p>Human-in-the-loop by design: out-of-scope questions go to a person instead of getting a guess.</p>",
      result:
        "<ul>" +
        "<li><strong>23 of 23</strong> test questions matched the expected outcome.</li>" +
        "<li><strong>20 of 20</strong> in-docs questions were answered with cited source URLs.</li>" +
        "<li><strong>3 of 3</strong> out-of-docs questions were escalated cleanly, with no hallucinated answers.</li>" +
        "<li>Turning off step-by-step reasoning cut the average response from <strong>~2.5 minutes to 30.75 seconds</strong>, with no loss in accuracy. " +
        "These times were measured on a standard laptop CPU, not enterprise server hardware. On a single server-class GPU I'd expect roughly " +
        "3–5 seconds per answer (an estimate, not a measurement).</li>" +
        "<li><strong>$0</strong> cloud API cost. No data left the machine.</li>" +
        "</ul>",
      kpis: [
        { label: "Avg response time", before: "~2.5 min", after: "30.75 s", note: "Measured on a standard laptop CPU, not enterprise server hardware. Estimated ~3–5 s on a server-class GPU (not measured). Reasoning off; no accuracy loss." },
        { label: "Evaluation", after: "23 / 23", note: "20/20 in-docs answered with cited URLs, plus 3/3 out-of-docs escalated." },
        { label: "Hallucinated answers", after: "0", note: "On all 3 out-of-scope questions, the model gave the exact refusal instead of guessing." },
        { label: "Data off-device · cloud cost", after: "None · $0", note: "Runs on localhost via LM Studio." }
      ],
      governance: [
        "Data never leaves the device",
        "Answers only from retrieved excerpts",
        "Source URL cited on every answer",
        "Exact refusal + escalation to a person",
        "Guardrails locked in a plain-text template"
      ],
      maintenance:
        "Drop updated documentation pages into the docs folder and re-run the indexing step. The guardrail prompt lives in a " +
        "plain-text template, so the rules stay fixed while the content changes.",
      showRecording: true,
      links: [{ label: "Watch the demo video", hrefKey: "demo" }]
    },

    multiAgent: {
      id: "multiAgent",
      slug: "multi-agent",
      tag: "Multi-agent · MCP connectors · Governance",
      title: "Multi-Agent Operations & Governance System",
      cardSummary: "About 14 role-scoped AI assistants coordinated by a Chief of Staff, with MCP connectors, least-privilege access, and a human approval gate.",
      cardChips: ["~14 assistants", "Human approval gate", "40+ hrs/wk (self-estimate)"],
      subtitle:
        "A coordinated team of about 14 specialized AI assistants with scheduled routines, connectors, and cost and risk controls I wrote myself.",
      fit:
        "Shows how to coordinate AI across functions: connectors and APIs, least-privilege access, cost controls, and approval gates " +
        "that keep a human in charge.",
      diagram: "assets/diagrams/wf2-multi-agent.svg",
      diagramAlt:
        "A human approver exchanges drafts and approvals with a Chief of Staff assistant, which coordinates about 14 specialized assistants. They sit above a layer of MCP connectors, read-only Plaid, a credential vault, shared memory, and a local Qwen 3.5 9B model, under a band of guardrails.",
      problem:
        "Running a job search, household administration, and several side projects at once meant constant recurring work: finding " +
        "and screening openings, tailoring resumes, tracking deadlines, and drafting messages. Doing it by hand was slow, and a single " +
        "general-purpose chatbot needed context re-explained every time.",
      tools: [
        "A commercial AI agent platform hosting about 14 role-scoped assistants",
        "MCP connectors for tool and data access",
        "Read-only Plaid financial access",
        "Credential vault (credentials never go into chat)",
        "Shared preference memory and scheduled routines",
        "Local Qwen 3.5 9B via LM Studio for routine tasks, to control cost"
      ],
      built:
        "<p>Each assistant has its own role, instructions, approval boundary, and schedule: a <strong>Chief of Staff</strong> that coordinates the others, plus " +
        "<strong>Job Search, Finance, Privacy &amp; Security, Study, Operations</strong>, and other specialists. Scheduled routines handle " +
        "recurring work such as weekly job-search reports.</p>" +
        "<p><strong>Governance rules I authored:</strong> strict human approval before any email, message, or submission goes out; read-only " +
        "access wherever writes aren't needed; credentials isolated in a vault; strict factual-honesty rules; and silence-on-no-change " +
        "plus tool-call caps to keep usage lean.</p>",
      result:
        "<ul>" +
        "<li><strong>40+ hours/week saved.</strong> This is my own conservative estimate, not a timed study.</li>" +
        "<li><strong>16 job applications</strong> submitted Nov 19 to Dec 17, 2026, <strong>14</strong> of them after the assistant team launched (verified log count).</li>" +
        "<li><strong>17 role-tailored resumes + 2 master resumes</strong> produced (verified folder count as of Dec 17, 2026).</li>" +
        "</ul>",
      kpis: [
        { label: "Operating model", before: "1 chatbot", after: "~14 agents", note: "Before, one general chatbot needed context re-explained every time; now each role-scoped assistant has standing instructions." },
        { label: "Time saved", after: "40+ hrs / week", note: "My own conservative estimate, not a timed study." },
        { label: "Applications submitted", after: "16", note: "Verified log, Nov 19 to Dec 17, 2026. 14 came after the assistant team launched." },
        { label: "Tailored resumes", after: "17 + 2 master", note: "Verified folder count as of Dec 17, 2026." }
      ],
      governance: [
        "Human approval before anything goes out",
        "Read-only by default",
        "Credentials in a vault, never in chat",
        "Factual-honesty rules",
        "Silence on no change",
        "Tool-call caps",
        "Local model for routine work"
      ],
      maintenance:
        "Each assistant's role, approval boundary, and schedule is defined in plain-English markdown instructions, not custom " +
        "application code. Changing a behavior means editing a paragraph.",
      links: []
    },

    intakeTriage: {
      id: "intakeTriage",
      slug: "intake-triage",
      tag: "Local LLM · Structured extraction · 100% synthetic data",
      synthetic: true,
      title: "Deposition & Service Intake Triage Workflow",
      cardSummary: "A local model turns messy booking emails into a structured intake record and flags anything missing or unclear for a person instead of guessing.",
      cardChips: ["119/120 fields correct", "4 of 5 gaps flagged", "100% synthetic test set"],
      subtitle:
        "A local language model reads messy deposition booking emails, extracts 12 intake fields into structured JSON, and sends anything missing, unconfirmed, or contradictory to a person instead of filling it in.",
      fit:
        "Scheduling teams spend real time reading booking emails in every format and copying details into checklists. This workflow does the first pass and makes gaps visible before the event, so a person resolves them instead of a model guessing.",
      diagram: "assets/diagrams/wf2-intake-triage.svg",
      diagramAlt:
        "Inside the laptop boundary: a synthetic booking email and a manager-owned prompt template go to Qwen 3.5 9B in LM Studio, which returns structured JSON with 12 fields, null when not stated. Complete requests go to a readiness checklist; missing or unclear ones go to a human review queue.",
      problem:
        "Coordinators read booking requests that arrive in every format (formal emails, terse one-liners, bullet lists, forwarded threads) and copy " +
        "the date, start time, time zone, location or remote platform, services, witness count, exhibit handling, and contact into a scheduling checklist. " +
        "A missing time zone or an unconfirmed service that surfaces late becomes a day-of problem. I wanted to test whether a small local model could do " +
        "that first pass reliably and, more importantly, flag what's missing instead of guessing, with no data leaving the laptop.",
      tools: [
        "LM Studio serving <code>qwen/qwen3.5-9b</code> on <code>localhost</code> (reasoning off, temperature 0)",
        "<code>triage.py</code>, using only the Python standard library",
        "<code>prompt_template.txt</code>: the required fields and rules in plain English",
        "<code>eval_triage.py</code>: scores every output against a hand-written answer key",
        "15 synthetic booking emails: 10 complete, 5 deliberately incomplete or ambiguous"
      ],
      built:
        "<p>Each request is turned into a JSON record with <strong>12 intake fields</strong> (date, start time, time zone, in-person/remote/hybrid, " +
        "location or platform, realtime, videographer, interpreter language, witness count, exhibit handling, contact name, and email), a list of " +
        "<strong>missing or ambiguous fields</strong>, a <strong>human-review flag</strong>, and a short readiness checklist.</p>" +
        "<p><strong>Never guess:</strong> if a field isn't stated, or the request is unsure (\"may,\" \"TBD,\" \"will confirm\") or contradicts itself, the " +
        "field must be left empty and listed for review. A code guardrail adds any empty field the model forgot to list and forces review whenever " +
        "anything is listed. Nothing is booked by the model; a coordinator confirms every request.</p>",
      result:
        "<ul>" +
        "<li><strong>119 of 120</strong> fields extracted correctly across the 10 complete requests (9 of 10 fully correct).</li>" +
        "<li><strong>4 of 5</strong> deliberately missing or unclear items flagged for human review: a missing time zone, in-person vs. remote undecided, " +
        "realtime unconfirmed, and witness count unconfirmed.</li>" +
        "<li><strong>1 miss:</strong> a request naming two different weekdays for the same date was not flagged; the model kept the date. " +
        "The next fix is a code check that compares any stated weekday with the calendar date.</li>" +
        "<li><strong>1 extra flag:</strong> a complete request that gave only a street address was sent to review to confirm in-person vs. remote, the cautious direction.</li>" +
        "<li><strong>13 of 15</strong> requests routed correctly, 0 errors, and an average of <strong>49.4 seconds</strong> per request on a standard laptop CPU " +
        "(not enterprise hardware). <strong>$0</strong> cloud cost.</li>" +
        "</ul>",
      kpis: [
        { label: "Fields extracted correctly", after: "119 / 120", note: "Across the 10 complete synthetic requests; 9 of 10 fully correct." },
        { label: "Gaps flagged for review", after: "4 / 5", note: "Missed one: two different weekdays given for the same date." },
        { label: "Routed correctly", after: "13 / 15", note: "Review when needed, no review when not. One extra flag, one miss." },
        { label: "Avg time · cloud cost", after: "49.4 s · $0", note: "Per request on a standard laptop CPU, not enterprise hardware." }
      ],
      governance: [
        "100% synthetic test data",
        "Data never leaves the device",
        "Unstated means empty, never guessed",
        "Code lists every empty field for review",
        "A coordinator confirms before anything is booked"
      ],
      maintenance:
        "The required fields and rules live in prompt_template.txt in plain English. An operations manager adds a field or tightens a rule, then " +
        "re-runs the 15-request evaluation to confirm nothing got worse before the change goes live.",
      links: []
    },

    rfpTriage: {
      id: "rfpTriage",
      slug: "rfp-triage",
      tag: "Local LLM · Compliance-safe drafting · 100% synthetic data",
      synthetic: true,
      title: "Public-Sector RFP & Security Questionnaire Triage Workflow",
      cardSummary: "A local model drafts first-pass RFP answers from an approved fact sheet, cites the section behind each one, and routes anything it can't confirm to a Security, Legal, or Product reviewer instead of claiming compliance.",
      cardChips: ["15/15 routed correctly", "0 false \"Yes\" answers", "100% synthetic test set"],
      subtitle:
        "A local language model drafts first-pass answers to higher-ed, K-12, and government RFP and security questionnaire items from an approved fact sheet, cites the exact section behind every answer, and routes anything the fact sheet doesn't confirm to the right subject-matter expert.",
      fit:
        "Proposal teams answer the same security, accessibility, and SLA questions in every RFP, and one overstated \"Yes\" becomes a contractual problem. This workflow drafts what the approved facts support and makes every gap visible to a named reviewer.",
      diagram: "assets/diagrams/wf2-rfp-triage.svg",
      diagramAlt:
        "Inside the laptop boundary: an RFP item, an approved fact sheet with sections SEC-01 to SEC-10, and a manager-owned prompt template go to Qwen 3.5 9B in LM Studio, which returns JSON with a status, draft, citations, SME owner, and review note. Confirmed items become a cited draft for proposal sign-off; unconfirmed items go to a Security, Legal, or Product review queue.",
      problem:
        "Public-sector RFPs and security questionnaires repeat the same questions about certifications, encryption, accessibility, data residency, uptime, and " +
        "implementation timelines. Proposal teams copy answers from old responses, and the bigger risk isn't speed: a near-match answer (WCAG 2.1 AA offered " +
        "as 2.2 AAA, or a 99.9% SLA read as 99.999%) can become a contractual commitment the product can't keep. I wanted to test whether a small local model " +
        "could draft only what an approved fact sheet supports and refuse to guess on the rest.",
      tools: [
        "LM Studio serving <code>qwen/qwen3.5-9b</code> on <code>localhost</code> (reasoning off, temperature 0)",
        "<code>rfp_triage.py</code>, using only the Python standard library",
        "<code>prompt_template.txt</code>: answer and routing rules in plain English",
        "A 10-section synthetic fact sheet for a fictional SaaS product (&ldquo;CivicFlow Cloud&rdquo;)",
        "<code>eval_rfp.py</code>: scores every output against a hand-written answer key",
        "15 synthetic RFP items: 10 covered by the fact sheet, 5 deliberately uncovered or near-miss"
      ],
      built:
        "<p>Each RFP item becomes a JSON record with a <strong>status</strong> (<code>ANSWERED</code> or <code>NEEDS_SME_REVIEW</code>), a short " +
        "<strong>draft response</strong>, <strong>citations</strong> to fact-sheet sections (<code>[SEC-01]</code> to <code>[SEC-10]</code>), an " +
        "<strong>SME owner</strong> (Security, Legal, or Product), and a one-line <strong>review note</strong> explaining any gap.</p>" +
        "<p><strong>Never claim compliance the facts don't state:</strong> a similar fact is not the same fact. If an item asks for a different version, " +
        "percentage, certification, or deployment model, it goes to review. A code guardrail rejects any answered item without a valid section citation. " +
        "Nothing is submitted by the model; a proposal lead signs off on every response.</p>",
      result:
        "<ul>" +
        "<li><strong>10 of 10</strong> covered items answered correctly, each citing exactly the right fact-sheet section and stating the key facts.</li>" +
        "<li><strong>5 of 5</strong> uncovered or near-miss items sent to SME review, with <strong>0 false &ldquo;Yes&rdquo; answers</strong>: FedRAMP High, " +
        "a 99.999% uptime SLA, on-premises air-gapped deployment, unlimited breach liability, and WCAG 2.2 AAA.</li>" +
        "<li><strong>5 of 5</strong> routed to the right reviewer. The model made every routing call itself; the code guardrail never had to override it.</li>" +
        "<li><strong>15 of 15</strong> routed correctly, 0 errors, and an average of <strong>24.7 seconds</strong> per item on a standard laptop CPU " +
        "(not enterprise hardware). <strong>$0</strong> cloud cost.</li>" +
        "<li><strong>What I'd fix next:</strong> one review-bound draft (on-premises deployment) restated the cloud hosting facts without naming the gap; " +
        "the review note carried it. A code check that every review-bound draft says it is pending review would close that. This is a 15-item synthetic " +
        "test, not a production-scale result.</li>" +
        "</ul>",
      kpis: [
        { label: "Covered items answered correctly", after: "10 / 10", note: "Each cited exactly the right fact-sheet section and stated the key facts." },
        { label: "Gaps sent to SME review", after: "5 / 5", note: "0 false \"Yes\" answers; 5 of 5 routed to the right reviewer." },
        { label: "Routed correctly", after: "15 / 15", note: "The model made every call; the code guardrail never had to override it." },
        { label: "Avg time · cloud cost", after: "24.7 s · $0", note: "Per item on a standard laptop CPU, not enterprise hardware." }
      ],
      governance: [
        "100% synthetic test data",
        "Data never leaves the device",
        "Answers only from the approved fact sheet",
        "Every answer cites a section",
        "Near-misses go to a named SME",
        "A proposal lead signs off before submission"
      ],
      maintenance:
        "Approved answers live in a plain-text fact sheet, and the answer and routing rules live in prompt_template.txt. A proposal or sales operations " +
        "manager updates a section when Security or Product approves a change, then re-runs the 15-item evaluation to confirm nothing got worse before the change goes live.",
      links: []
    },

    enablementKit: {
      id: "enablementKit",
      slug: "enablement-kit",
      tag: "Synthetic sample data · No proprietary data",
      synthetic: true,
      title: "Manager-Ready AI Enablement Starter Kit",
      cardSummary: "A When-to-Use-AI checklist, 5 copy-paste manager prompts, and a baseline-vs.-after ROI tracker. Switch between general and litigation-support examples.",
      cardChips: ["5 manager prompts", "1-page checklist", "ROI & adoption tracker"],
      subtitle:
        "A shared prompt library, a When-to-Use-AI checklist, and a baseline-vs.-after tracker, written so nontechnical managers can own them.",
      fit:
        "This is the core of AI enablement work: a shared prompt library, playbooks and best-practice docs, coaching nontechnical " +
        "managers, and baseline-vs.-after KPI tracking.",
      diagram: "assets/diagrams/wf3-enablement-kit.svg",
      diagramAlt:
        "Flow: manager task, classify data Green/Yellow/Red, approved prompt card, human verification, log in tracker, with a quarterly review loop and a Red path that stops and escalates.",
      problem:
        "AI adoption stalls when nontechnical managers lack three things: clear rules on which data is safe to use, ready-to-use prompts " +
        "for their own workflows, and a simple way to prove value. In client-facing operations, one wrong date, name, or commitment " +
        "becomes a customer-facing error.",
      tools: [
        "Any company-approved LLM assistant (ChatGPT-, Copilot-, or Claude-class enterprise tools)",
        "Plain-text prompt cards with a named owner and version",
        "Client-side HTML calculator (no backend, $0)",
        "CSV tracker that opens in Excel or Google Sheets"
      ],
      built:
        "<ul>" +
        "<li><strong>1-page When-to-Use-AI checklist:</strong> a Green/Yellow/Red decision matrix for confidential and customer data, " +
        "mandatory human verification of dates, names, and references, and escalation rules.</li>" +
        "<li><strong>5 copy-paste manager prompts:</strong> request intake triage, readiness checklist, post-service quality summary, " +
        "customer follow-up with human sign-off, and a weekly operations bottleneck digest. Each has an input, a template, a verification step, and an owner note.</li>" +
        "<li><strong>Baseline-vs.-after ROI &amp; adoption tracker:</strong> interactive calculator plus a downloadable CSV.</li>" +
        "<li><strong>Two example sets:</strong> general service operations, and litigation support (court reporting and deposition scheduling). Switch between them on the playbook page.</li>" +
        "</ul>" +
        "<p class=\"muted-note\">Built with 100% synthetic sample data as a portfolio piece. It has not been deployed at an employer.</p>",
      result:
        "<p><strong>No results reported yet.</strong> The kit is designed so that the first 30 days capture a baseline " +
        "(minutes per task, rework rate, adoption %). Each quarter then reports hours and FTE capacity absorbed without adding headcount.</p>",
      kpis: [
        { label: "Manager prompts", after: "5", note: "Copy-paste cards for intake, readiness, quality, follow-up, and weekly ops." },
        { label: "Decision checklist", after: "1 page", note: "Green / Yellow / Red data rules plus mandatory human verification." },
        { label: "ROI & adoption tracker", after: "HTML + CSV", note: "Baseline vs. after: minutes, rework %, adoption %, capacity absorbed." }
      ],
      governance: [
        "Green / Yellow / Red data rules",
        "Red data never goes into unapproved tools",
        "Human sign-off on anything customer-facing",
        "Verify dates, names, references",
        "Named owner per prompt"
      ],
      maintenance:
        "Each prompt is a plain-text card with an owner, a version, and a review date. When an SOP changes, the owner edits the card. " +
        "Each quarter, the owner reviews tracker data and retires prompts that don't save time or that cause rework.",
      links: [
        { label: "Open the playbook", page: "toolkit/playbook/" },
        { label: "Try the ROI calculator", page: "toolkit/roi-calculator/" }
      ]
    }
  },

  /* ---------- toolkit: industry example sets ---------- */

  variantOrder: ["general", "litigation"],

  playbook: {
    general: {
      label: "General service operations",
      intro:
        "A synthetic example for any client-facing service operation. Adapt it to your company's actual AI, confidentiality, and " +
        "information-security policies before use.",
      zones: [
        {
          level: "green",
          title: "Green · Use an approved AI tool",
          items: [
            "Public information (published product docs, public company info, regulations)",
            "Internal templates, SOP drafts, and checklists with no customer data",
            "Rewriting your own generic text for tone, clarity, or format",
            "Brainstorming process improvements"
          ]
        },
        {
          level: "yellow",
          title: "Yellow · Approved enterprise tool only, identifiers removed, human review",
          items: [
            "Service-request logistics with customer names and account numbers replaced by placeholders",
            "Aggregated operations metrics and counts",
            "Customer email drafts (human sign-off before sending)",
            "Post-service logistics notes"
          ]
        },
        {
          level: "red",
          title: "Red · Stop: only tools Security has approved for this data type",
          items: [
            "Customer contracts, deliverables, or confidential work product",
            "Regulated personal data: SSNs, birth dates, health or financial details",
            "Legal, HR, or disciplinary matters",
            "Credentials, passcodes, or private access links",
            "Anything you are unsure about"
          ]
        }
      ],
      verify: [
        "Dates, times, and time zones",
        "Names and spellings",
        "Account, order, or ticket numbers",
        "Policy, contract, or regulatory references",
        "Addresses, locations, and meeting links",
        "Dollar amounts, rates, and delivery commitments",
        "Any sentence a customer will read"
      ],
      escalate: [
        "<strong>Unsure which zone?</strong> Treat it as Red and ask the AI Enablement lead.",
        "<strong>Output contains a fact you didn't provide?</strong> Discard the output, don't edit around it, and report the prompt to its owner.",
        "<strong>Sensitive data pasted into an unapproved tool?</strong> Stop, keep a record of what happened, and notify Security/IT the same day.",
        "<strong>Customer-facing error traced to AI output?</strong> Log it in the tracker's Notes column; the prompt owner reviews the card within 48 hours."
      ],
      prompts: [
        {
          title: "Service Request Intake Triage",
          zone: "yellow",
          input: "One service request (email or web-form text) with customer names and account numbers replaced by placeholders such as [CUSTOMER-A].",
          template:
`You are an intake coordinator for a service operations team.
Read the service request below and return ONLY:

1. A table with these rows: Requested date(s) | Start time + time zone | Expected duration | Location or remote | Services requested | Quantity / scope | Requester name/role | Billing contact
2. "MISSING OR UNCLEAR": a bulleted list of anything not stated or ambiguous (for example, a time with no time zone).
3. "QUESTIONS FOR REQUESTER": up to 5 short, polite questions that would close those gaps.

Rules:
- Use only facts stated in the request. If something is not stated, write NOT PROVIDED. Never guess dates, times, time zones, or names.
- Do not confirm, price, or promise anything.

REQUEST:
[PASTE REQUEST WITH NAMES AND ACCOUNT NUMBERS REPLACED BY PLACEHOLDERS]`,
          verify: "The coordinator checks every date, time, and time zone against the original request and the calendar before booking. Real names are restored only inside the scheduling system, never in the AI tool.",
          owner: "Owner: intake or scheduling lead. Update the service list when offerings change. Review quarterly, or right away if a booking error is traced to this prompt."
        },
        {
          title: "Pre-Job Readiness Checklist Generator",
          zone: "yellow",
          input: "Confirmed job details: date, time, time zone, on-site or remote, services booked, equipment, and staffing. No confidential customer content.",
          template:
`You are an operations coordinator.
Using ONLY the confirmed job details below, create a readiness checklist grouped under:
T-48 hours | T-24 hours | T-2 hours | T-15 minutes

For each item include: the task, the owner role (Coordinator, Service Provider, Remote Support, Customer Contact), and how completion is confirmed.
Include checks for: confirmation sent to all parties; staff confirmed; equipment and access confirmed; remote link tested (if remote); time zone confirmed in writing; and a backup contact for day-of issues.
Flag any missing detail below that would block readiness.
Do not invent details that are not provided.

CONFIRMED JOB DETAILS:
[PASTE DETAILS]`,
          verify: "The coordinator compares the checklist to the current SOP and removes or corrects any step that conflicts with it. If the two disagree, the SOP wins.",
          owner: "Owner: operations manager. Keep a short house-rules paragraph (for example, standard confirmation timing) at the top of the prompt, and update it when the SOP changes."
        },
        {
          title: "Post-Service Quality & Issue Summary",
          zone: "yellow",
          input: "Staff notes about logistics and issues after a job. No confidential customer content.",
          template:
`You are a quality coordinator.
Summarize the post-service notes below for an internal quality log. Return:

- Service summary (2 sentences: what was delivered, on-site or remote)
- Issues, each with: what happened, when, impact on the customer, and a category (Equipment / Connectivity / Scheduling / Staffing / Communication / Other)
- Likely cause, only if the notes state it; otherwise "Not stated"
- Follow-up actions with a suggested owner role
- Customer-facing impact: Yes / No / Unclear

Rules: factual, neutral tone; no blame; no speculation.

NOTES:
[PASTE LOGISTICS NOTES]`,
          verify: "The operations lead checks the summary against the original notes, confirms the categories and impact before logging, and decides whether to contact the customer.",
          owner: "Owner: quality or operations lead. Add issue categories as patterns emerge, and review monthly alongside the bottleneck digest."
        },
        {
          title: "Customer Follow-Up Draft with Human Sign-Off",
          zone: "yellow",
          input: "Bullet points of verified facts (what was delivered, next steps, any issue and its resolution) and the desired tone. First names and roles only.",
          template:
`You are drafting a customer follow-up email for an account manager.
Write a draft using ONLY the facts in the bullets below.

Format:
- First line: [DRAFT - REQUIRES HUMAN SIGN-OFF BEFORE SENDING]
- Subject line
- Email body under 150 words, warm and professional, with a clear next step

Rules:
- Do not add facts, dates, prices, delivery times, or commitments that are not in the bullets.
- If an issue occurred, acknowledge it plainly and state the resolution from the bullets. Do not over-apologize or speculate.
- Leave [PLACEHOLDER] wherever a needed detail is missing.

TONE: [e.g., warm, concise]
FACTS:
[PASTE VERIFIED BULLETS]`,
          verify: "The account manager verifies every name, date, and promise, removes the draft banner, and sends from their own account. The AI never sends anything.",
          owner: "Owner: customer success lead. Keep approved wording for common situations (late delivery, service issue) inside the prompt."
        },
        {
          title: "Weekly Operations Bottleneck Digest",
          zone: "green",
          input: "A weekly export of aggregate counts (jobs scheduled, reschedules, late starts, rush requests, average turnaround days, open issues) for this week and last week. No customer names.",
          template:
`You are an operations analyst. Using ONLY the numbers below, write a one-page weekly digest for the operations manager:

1. Top 3 bottlenecks this week, each with the metric, this week vs. last week, and % change (show your calculation).
2. A one-sentence likely driver for each bottleneck, labeled "Hypothesis" unless the data states the cause.
3. 2-3 suggested actions for next week, each with an owner role.
4. Questions the manager should ask the team.

Rules: do not invent metrics or causes; if a number is missing, say so; round to one decimal place.

DATA (this week vs. last week):
[PASTE TABLE OR CSV OF AGGREGATE COUNTS]`,
          verify: "Before sharing, the manager spot-checks at least two numbers and every % change against the source report.",
          owner: "Owner: operations manager. Keep the metric list aligned with the KPI tracker, and revisit the columns quarterly."
        }
      ]
    },

    litigation: {
      label: "Litigation support (court reporting)",
      intro:
        "A synthetic example for court reporting and litigation-support teams. Adapt it to the company's actual AI, confidentiality, and " +
        "information-security policies before use.",
      zones: [
        {
          level: "green",
          title: "Green · Use an approved AI tool",
          items: [
            "Public information (court rules, published product docs, public company info)",
            "Internal templates, SOP drafts, and checklists with no client data",
            "Rewriting your own generic text for tone, clarity, or format",
            "Brainstorming process improvements"
          ]
        },
        {
          level: "yellow",
          title: "Yellow · Approved enterprise tool only, identifiers removed, human review",
          items: [
            "Scheduling logistics with names and case captions replaced by placeholders",
            "Aggregated operations metrics and counts",
            "Client email drafts (human sign-off before sending)",
            "Post-event logistics notes (no testimony)"
          ]
        },
        {
          level: "red",
          title: "Red · Stop: only tools Security has approved for this data type",
          items: [
            "Transcripts, testimony, exhibits, or video of proceedings",
            "Sealed, privileged, or protective-order material",
            "Personal data: SSNs, birth dates, medical or financial details, witness contact info",
            "Credentials, passcodes, or links to remote proceedings",
            "Anything you are unsure about"
          ]
        }
      ],
      verify: [
        "Dates, times, and time zones",
        "Names and spellings",
        "Case captions and case numbers",
        "Legal citations and rule references",
        "Addresses, locations, and remote-meeting links",
        "Dollar amounts, rates, and turnaround commitments",
        "Any sentence a client will read"
      ],
      escalate: [
        "<strong>Unsure which zone?</strong> Treat it as Red and ask the AI Enablement lead.",
        "<strong>Output contains a fact you didn't provide?</strong> Discard the output, don't edit around it, and report the prompt to its owner.",
        "<strong>Sensitive data pasted into an unapproved tool?</strong> Stop, keep a record of what happened, and notify Security/IT the same day.",
        "<strong>Client-facing error traced to AI output?</strong> Log it in the tracker's Notes column; the prompt owner reviews the card within 48 hours."
      ],
      prompts: [
        {
          title: "Deposition Scheduling Intake Triage",
          zone: "yellow",
          input: "One scheduling request (email or web-form text) with party names, witness names, and case captions replaced by placeholders such as [CASE-A] and [WITNESS-1].",
          template:
`You are a scheduling coordinator assistant for a court reporting company.
Read the scheduling request below and return ONLY:

1. A table with these rows: Requested date(s) | Start time + time zone | Expected duration | Location or remote platform | Services requested (court reporter, videographer, interpreter + language, realtime, remote host) | Number of witnesses | Requester name/role | Billing contact
2. "MISSING OR UNCLEAR": a bulleted list of anything not stated or ambiguous (for example, a time with no time zone).
3. "QUESTIONS FOR REQUESTER": up to 5 short, polite questions that would close those gaps.

Rules:
- Use only facts stated in the request. If something is not stated, write NOT PROVIDED. Never guess dates, times, time zones, or names.
- Do not confirm, price, or promise anything.

REQUEST:
[PASTE REQUEST WITH NAMES AND CAPTIONS REPLACED BY PLACEHOLDERS]`,
          verify: "The scheduler checks every date, time, and time zone against the original request and the calendar before booking. Real names are restored only inside the scheduling system, never in the AI tool.",
          owner: "Owner: scheduling team lead. Update the service list when offerings change. Review quarterly, or right away if a booking error is traced to this prompt."
        },
        {
          title: "Pre-Event Readiness Checklist Generator",
          zone: "yellow",
          input: "Confirmed job details: date, time, time zone, in-person or remote, services booked, exhibit-sharing method, and interpreter needs. No case content.",
          template:
`You are an operations coordinator for a court reporting company.
Using ONLY the confirmed job details below, create a readiness checklist grouped under:
T-48 hours | T-24 hours | T-2 hours | T-15 minutes

For each item include: the task, the owner role (Scheduler, Reporter, Videographer, Remote Tech, Interpreter, Client Contact), and how completion is confirmed.
Include checks for: confirmation sent to all parties; reporter, videographer, and interpreter confirmed; remote platform link tested; audio/video check; exhibit-sharing method tested; time zone confirmed in writing; and a backup contact for day-of issues.
Flag any missing detail below that would block readiness.
Do not invent details that are not provided.

CONFIRMED JOB DETAILS:
[PASTE DETAILS, NO CASE CONTENT]`,
          verify: "The coordinator compares the checklist to the current SOP and removes or corrects any step that conflicts with it. If the two disagree, the SOP wins.",
          owner: "Owner: operations manager. Keep a short house-rules paragraph (for example, standard confirmation timing) at the top of the prompt, and update it when the SOP changes."
        },
        {
          title: "Post-Service Quality & Issue Summary",
          zone: "yellow",
          input: "Reporter, videographer, or remote-tech notes about logistics and issues after the event. No testimony, transcript, or exhibit content.",
          template:
`You are a quality coordinator for a court reporting company.
Summarize the post-event notes below for an internal quality log. Return:

- Event summary (2 sentences: service delivered, in-person or remote)
- Issues, each with: what happened, when, impact on the client or the record, and a category (Audio / Connectivity / Scheduling / Equipment / Staffing / Exhibits / Other)
- Likely cause, only if the notes state it; otherwise "Not stated"
- Follow-up actions with a suggested owner role
- Client-facing impact: Yes / No / Unclear

Rules: factual, neutral tone; no blame; no speculation. Do not include any testimony or transcript content, even if it appears in the notes.

NOTES:
[PASTE LOGISTICS NOTES]`,
          verify: "The operations lead checks the summary against the original notes, confirms the categories and impact before logging, and decides whether to contact the client.",
          owner: "Owner: quality or operations lead. Add issue categories as patterns emerge, and review monthly alongside the bottleneck digest."
        },
        {
          title: "Client Follow-Up Draft with Human Sign-Off",
          zone: "yellow",
          input: "Bullet points of verified facts (what was delivered, next steps, any issue and its resolution) and the desired tone. First names and roles only.",
          template:
`You are drafting a client follow-up email for an account manager at a court reporting company.
Write a draft using ONLY the facts in the bullets below.

Format:
- First line: [DRAFT - REQUIRES HUMAN SIGN-OFF BEFORE SENDING]
- Subject line
- Email body under 150 words, warm and professional, with a clear next step

Rules:
- Do not add facts, dates, prices, turnaround times, or commitments that are not in the bullets.
- If an issue occurred, acknowledge it plainly and state the resolution from the bullets. Do not over-apologize or speculate.
- Leave [PLACEHOLDER] wherever a needed detail is missing.

TONE: [e.g., warm, concise]
FACTS:
[PASTE VERIFIED BULLETS]`,
          verify: "The account manager verifies every name, date, and promise, removes the draft banner, and sends from their own account. The AI never sends anything.",
          owner: "Owner: client services lead. Keep approved wording for common situations (late delivery, technical issue) inside the prompt."
        },
        {
          title: "Weekly Operations Bottleneck Digest",
          zone: "green",
          input: "A weekly export of aggregate counts (jobs scheduled, reschedules, late starts, rush requests, average turnaround days, open issues) for this week and last week. No client or case names.",
          template:
`You are an operations analyst. Using ONLY the numbers below, write a one-page weekly digest for the operations manager:

1. Top 3 bottlenecks this week, each with the metric, this week vs. last week, and % change (show your calculation).
2. A one-sentence likely driver for each bottleneck, labeled "Hypothesis" unless the data states the cause.
3. 2-3 suggested actions for next week, each with an owner role.
4. Questions the manager should ask the team.

Rules: do not invent metrics or causes; if a number is missing, say so; round to one decimal place.

DATA (this week vs. last week):
[PASTE TABLE OR CSV OF AGGREGATE COUNTS]`,
          verify: "Before sharing, the manager spot-checks at least two numbers and every % change against the source report.",
          owner: "Owner: operations manager. Keep the metric list aligned with the KPI tracker, and revisit the columns quarterly."
        }
      ]
    },

    publicSaas: {
      label: "Public-sector SaaS (Higher Ed, K-12, Gov)",
      intro:
        "A synthetic example for an enterprise SaaS company serving higher education, K-12, and state and local government, written for an AI Council " +
        "and its departmental champions. Adapt it to the company's actual AI, data-classification, and information-security policies before use.",
      zones: [
        {
          level: "green",
          title: "Green · Use an approved AI tool",
          items: [
            "Published product documentation, release notes, and public help articles",
            "Public RFP documents and procurement rules exactly as the buyer issued them",
            "Internal templates, SOP drafts, and enablement materials with no customer data",
            "Aggregated, de-identified support and usage metrics"
          ]
        },
        {
          level: "yellow",
          title: "Yellow · Approved enterprise tool or connector only, identifiers removed, human sign-off",
          items: [
            "Support tickets with student, citizen, and staff names replaced by placeholders",
            "RFP and security questionnaire drafts: every answer traces to the approved fact sheet, and a proposal lead signs off",
            "Implementation plans and milestone notes for a named customer",
            "Read-only MCP or API connectors to the knowledge base or ticketing system, scoped to approved fields"
          ]
        },
        {
          level: "red",
          title: "Red · Stop: only tools Security has approved for this data type",
          items: [
            "Student education records (FERPA), K-12 student data, or citizen PII such as SSNs, birth dates, and health or financial details",
            "Documents and records stored in a customer's tenant",
            "Security findings, penetration test reports, and incident details",
            "Credentials, API keys, and tenant admin access",
            "Connectors with write or delete access that haven't passed Security review",
            "Anything you are unsure about"
          ]
        }
      ],
      verify: [
        "Every compliance, certification, and accessibility claim against the approved fact sheet",
        "SLA percentages, timelines, and contractual commitments",
        "Customer, institution, and contact names",
        "Product capabilities and version numbers",
        "Prices, discounts, and license counts",
        "Any sentence a customer or buyer will read"
      ],
      escalate: [
        "<strong>Unsure which zone?</strong> Treat it as Red and ask the AI Council lead.",
        "<strong>Output contains a fact that isn't in the source?</strong> Discard the output, don't edit around it, and report the prompt to its owner.",
        "<strong>A compliance claim can't be traced to the fact sheet?</strong> Route it to the Security, Legal, or Product SME before it goes into any response.",
        "<strong>Sensitive data sent to an unapproved tool or connector?</strong> Stop, keep a record of what happened, and notify Security the same day."
      ],
      prompts: [
        {
          title: "RFP First-Pass Triage & Gap Flagging",
          zone: "yellow",
          input: "One RFP or security questionnaire item, plus the current approved fact sheet with numbered sections. No customer contract terms or pricing.",
          template:
`You are a proposal assistant for a public-sector SaaS company.
Using ONLY the approved fact sheet below, triage the RFP item and return:

1. STATUS: ANSWERED (the fact sheet explicitly confirms every part of the item) or NEEDS_SME_REVIEW (anything else).
2. DRAFT: 1-3 plain sentences for the buyer, citing each fact-sheet section used, e.g. [SEC-03].
3. SME OWNER: Security (certifications, controls), Legal (contract terms, liability), or Product (features, deployment, accessibility, performance). Use None if ANSWERED.
4. GAP NOTE: one sentence on what was asked vs. what the fact sheet says.

Rules:
- A similar fact is not the same fact. A different version, percentage, certification, or deployment model means NEEDS_SME_REVIEW.
- Never start a NEEDS_SME_REVIEW draft with "Yes," and never promise anything the fact sheet doesn't state.

FACT SHEET:
[PASTE APPROVED FACT SHEET]

RFP ITEM:
[PASTE ONE ITEM]`,
          verify: "The proposal lead checks every citation against the fact sheet and sends each NEEDS_SME_REVIEW item to the named owner. Nothing goes into a submitted response without sign-off.",
          owner: "Owner: proposal or sales operations manager. Update the fact sheet when Security or Product approves a change, then re-run the 15-item eval set before using the new version."
        },
        {
          title: "Client Implementation Kickoff & Milestone Readiness Checklist",
          zone: "yellow",
          input: "The signed scope summary (modules, integrations, go-live target) and kickoff notes, with customer staff names replaced by roles. No customer records.",
          template:
`You are an implementation project coordinator.
Using ONLY the scope summary and kickoff notes below, return:

1. A milestone checklist grouped under: Kickoff | Configuration | Integrations | Training | Go-live readiness
   For each item: the task, the owner role (Implementation Consultant, Customer Admin, Customer IT, Solutions Engineer), and how completion is confirmed.
2. "DECISIONS STILL OPEN": anything the notes leave undecided (e.g., SSO identity provider, data migration source, form owners).
3. "RISKS TO THE GO-LIVE DATE": up to 5, each tied to a specific open decision or dependency.

Rules: do not invent dates, integrations, or commitments that are not in the notes. Write NOT PROVIDED where a detail is missing.

SCOPE SUMMARY AND KICKOFF NOTES:
[PASTE NOTES WITH NAMES REPLACED BY ROLES]`,
          verify: "The implementation consultant checks the checklist against the signed scope and the standard implementation plan before sharing it with the customer. If the two disagree, the signed scope wins.",
          owner: "Owner: implementation services manager. Keep the standard milestone list at the top of the prompt current, and review it after each go-live retrospective."
        },
        {
          title: "Support Ticket Deflection & Knowledge-Gap Summary",
          zone: "yellow",
          input: "A weekly export of resolved ticket subjects and resolution categories, with customer, student, and citizen identifiers removed, plus a list of existing knowledge-base article titles.",
          template:
`You are a support knowledge analyst.
Using ONLY the ticket export and article list below, return:

1. Top 5 repeat question themes, each with the ticket count and an example subject line.
2. For each theme: does an existing article cover it? (Covered / Partly covered / Not covered), naming the article if one exists.
3. "DEFLECTION CANDIDATES": themes where a new or improved self-service article could resolve the question without a ticket, ranked by ticket count.
4. "DO NOT AUTOMATE": themes that need a person (account access, data corrections, anything involving student or citizen records).

Rules: do not invent counts or article titles. If a ticket's theme is unclear, list it under "Unclassified."

TICKET EXPORT (de-identified):
[PASTE EXPORT]

EXISTING ARTICLE TITLES:
[PASTE LIST]`,
          verify: "The support lead spot-checks at least five tickets per theme against the export and confirms each \"Not covered\" claim by searching the knowledge base before an article is commissioned.",
          owner: "Owner: support operations manager. Run weekly; track deflection candidates in the ROI tracker and retire themes once an article ships and tickets drop."
        },
        {
          title: "Build-vs.-Buy Workflow Prioritization Brief (Impact / Effort / Risk / Go-No-Go)",
          zone: "green",
          input: "A short description of the proposed AI workflow, the team's current baseline (volume, minutes per task, rework rate), and any vendor options under consideration. No customer data.",
          template:
`You are an AI enablement analyst preparing a one-page brief for the AI Council.
Using ONLY the facts below, return:

1. PROBLEM AND BASELINE: 2 sentences, with the stated volume, minutes per task, and rework rate.
2. OPTIONS: Build (internal), Buy (named vendor options), or Configure an existing approved tool. For each: Impact, Effort, Risk (data, security, vendor lock-in), and the model tier it needs (local/small, fast cloud, or frontier).
3. DATA ZONE: Green, Yellow, or Red, with a one-line reason.
4. RECOMMENDATION: Go, No-Go, or Pilot, with the success metric and review date the council should hold it to.

Rules: label any estimate "Estimate." Do not invent vendor capabilities or prices; write NOT PROVIDED.

FACTS:
[PASTE DESCRIPTION, BASELINE, AND OPTIONS]`,
          verify: "The requesting champion confirms the baseline numbers, and Security confirms the data zone before the brief goes on the AI Council agenda.",
          owner: "Owner: AI Enablement manager. Keep the scoring definitions (Impact, Effort, Risk) consistent across briefs so the council can compare them quarter to quarter."
        },
        {
          title: "Quarterly AI Council & Finance ROI Readout",
          zone: "green",
          input: "The quarter's export from the AI spend & ROI tracker: per-department tasks, baseline and post-AI minutes, rework rates, adoption, model route, and monthly token and license spend.",
          template:
`You are an AI program analyst preparing the quarterly readout for the AI Council and Finance.
Using ONLY the tracker data below, return:

1. HEADLINE: hours absorbed this quarter, FTE capacity, and total AI spend, with last quarter's numbers if provided.
2. BY DEPARTMENT: hours saved, AI spend, spend per hour saved, and adoption %. Show your calculation for each.
3. MODEL ROUTING: which workflows run on local or fast models vs. frontier models, and any workflow whose spend per hour saved suggests moving it to a smaller model.
4. RETIRE, FIX, OR SCALE: one recommendation per workflow, each with the metric that supports it.
5. QUESTIONS FOR FINANCE: up to 3 (e.g., license true-ups, unused seats).

Rules: do not invent metrics; if a number is missing, say so; round to one decimal place; label hypotheses as "Hypothesis."

TRACKER DATA:
[PASTE CSV EXPORT]`,
          verify: "Finance reconciles total AI spend against invoices, and the AI Enablement manager spot-checks at least two departments' hours before the readout is shared.",
          owner: "Owner: AI Enablement manager, with a named Finance partner. Keep the tracker columns and this prompt in sync, and revisit the spend categories each quarter."
        }
      ]
    }
  },

  calculator: {
    fteHoursPerMonth: 160,
    hourlyCost: 0,
    // Synthetic example inputs for illustration only. They are not measured results.
    rows: {
      general: [
        { task: "Service request intake triage", perMonth: 400, baseMin: 12, afterMin: 5, baseRework: 8, afterRework: 3, adoption: 60 },
        { task: "Pre-job readiness checklist", perMonth: 300, baseMin: 15, afterMin: 6, baseRework: 5, afterRework: 2, adoption: 50 },
        { task: "Post-service quality summary", perMonth: 250, baseMin: 20, afterMin: 8, baseRework: 6, afterRework: 3, adoption: 40 },
        { task: "Customer follow-up drafts", perMonth: 350, baseMin: 10, afterMin: 4, baseRework: 4, afterRework: 2, adoption: 55 },
        { task: "Weekly operations bottleneck digest", perMonth: 4, baseMin: 90, afterMin: 20, baseRework: 10, afterRework: 5, adoption: 100 }
      ],
      litigation: [
        { task: "Deposition scheduling intake triage", perMonth: 400, baseMin: 12, afterMin: 5, baseRework: 8, afterRework: 3, adoption: 60 },
        { task: "Pre-event readiness checklist", perMonth: 300, baseMin: 15, afterMin: 6, baseRework: 5, afterRework: 2, adoption: 50 },
        { task: "Post-service quality summary", perMonth: 250, baseMin: 20, afterMin: 8, baseRework: 6, afterRework: 3, adoption: 40 },
        { task: "Client follow-up drafts", perMonth: 350, baseMin: 10, afterMin: 4, baseRework: 4, afterRework: 2, adoption: 55 },
        { task: "Weekly operations bottleneck digest", perMonth: 4, baseMin: 90, afterMin: 20, baseRework: 10, afterRework: 5, adoption: 100 }
      ],
      publicSaas: [
        { dept: "Support", task: "Support answer drafting from approved docs", perMonth: 1200, baseMin: 14, afterMin: 6, baseRework: 10, afterRework: 4, adoption: 50, route: "Local", spend: 120 },
        { dept: "Proposals", task: "RFP & security questionnaire first-pass triage", perMonth: 600, baseMin: 18, afterMin: 7, baseRework: 12, afterRework: 5, adoption: 60, route: "Local", spend: 80 },
        { dept: "Implementation", task: "Kickoff & milestone readiness checklist", perMonth: 40, baseMin: 120, afterMin: 45, baseRework: 8, afterRework: 4, adoption: 70, route: "Fast cloud", spend: 150 },
        { dept: "AI Council", task: "Build-vs.-buy prioritization brief", perMonth: 6, baseMin: 240, afterMin: 90, baseRework: 10, afterRework: 5, adoption: 100, route: "Frontier", spend: 200 },
        { dept: "Finance", task: "AI spend & ROI readout prep", perMonth: 1, baseMin: 480, afterMin: 120, baseRework: 10, afterRework: 5, adoption: 100, route: "Frontier", spend: 60 }
      ]
    },
    // Synthetic default inputs per example set (not measured).
    defaults: {
      publicSaas: { rate: 55 }
    }
  },

  /* ---------- tailored landing pages ---------- */

  audiences: {
    "planet-depos": {
      company: "Planet Depos",
      role: "AI Enablement Manager",
      page: "planet-depos/",
      variant: "litigation",
      showPhone: true,
      pdf: "Nick_Garcia_AI_Portfolio_PlanetDepos_v2.pdf",
      eyebrow: "Prepared for Planet Depos · AI Enablement Manager",
      headline: "Accurate, confidential AI&nbsp;&mdash; built for the record.",
      lede:
        "Three AI workflows I built and measured, mapped to the Planet Depos AI Enablement Manager role: a confidentiality-first knowledge assistant " +
        "that cites its sources or refuses, a deposition intake triage workflow that flags gaps instead of guessing, and a manager-ready enablement kit " +
        "for litigation-support teams.",
      projectOrder: ["localRag", "intakeTriage", "enablementKit"],
      stats: [
        { value: "23 / 23", label: "eval questions passed by the on-device knowledge assistant, with 0 hallucinated answers" },
        { value: "30.75 s", label: "tuned local answer time (down from ~2.5 min) on a standard laptop CPU" },
        { value: "119 / 120", label: "intake fields extracted correctly from synthetic booking emails; 4 of 5 gaps flagged for review" },
        { value: "5 + 1", label: "manager-ready prompts plus a confidentiality & human-review checklist, with an ROI tracker" }
      ],
      valuesIntro:
        "Planet Depos is the largest independently owned global provider of court reporting and litigation technology services. " +
        "Here is how this work lines up with its four core values.",
      values: [
        { name: "Make It Happen", text: "Built and measured end to end: a 23-question evaluation for the knowledge assistant and a 15-request evaluation for intake triage." },
        { name: "Sense of Urgency", text: "Cut help-desk answer time from ~2.5 minutes to 30.75 seconds on a standard laptop CPU, with no accuracy loss." },
        { name: "Make It Personal", text: "Plain-English prompt cards, checklists, and intake rules that a nontechnical manager can own, edit, and coach from." },
        { name: "Do the Right Thing", text: "Refuses or flags instead of guessing, keeps data on-device, and leaves every booking and client message to a person." }
      ],
      fit: {
        localRag:
          "A confidentiality-first, zero-hallucination knowledge assistant pilot: Client Services, Scheduling, or IT teams can answer repeat SOP " +
          "and policy questions with a cited source on every answer, and anything the documents don't cover goes to a person instead of a guess.",
        intakeTriage:
          "Mirrors a daily court-reporting bottleneck: coordinators reading messy deposition booking emails and copying details into scheduling " +
          "checklists. The workflow extracts the details and flags missing or unclear items before the event, so a person resolves them instead of a model guessing.",
        enablementKit:
          "Maps directly to the role's core deliverables: a shared prompt library, playbooks and best-practice docs, coaching nontechnical " +
          "managers, and baseline-vs.-after KPI tracking, shown here with litigation-support examples."
      },
      titles: {
        localRag: "Zero-Hallucination On-Device SOP & Help-Desk Assistant",
        enablementKit: "Manager-Ready AI Enablement Starter Kit & Quarterly ROI Tracker"
      }
    },

    softdocs: {
      company: "Softdocs",
      role: "AI Enablement Manager",
      page: "softdocs/",
      variant: "publicSaas",
      variants: ["general", "publicSaas"],
      showPhone: true,
      pdf: "Nick_Garcia_AI_Portfolio_Softdocs.pdf",
      csvTemplate: "templates/softdocs-ai-spend-roi-template.csv",
      eyebrow: "Prepared for Softdocs · AI Enablement Manager",
      headline: "Security-first AI that answers faster&nbsp;&mdash; and proves its ROI.",
      lede:
        "Three AI workflows I built and measured, mapped to the Softdocs AI Enablement Manager role: an on-device support assistant that cites its " +
        "sources or escalates, a public-sector RFP triage workflow that never fabricates a compliance \"Yes,\" and an AI Council enablement kit with " +
        "a spend and ROI tracker built for a Finance partnership.",
      projectOrder: ["localRag", "rfpTriage", "enablementKit"],
      stats: [
        { value: "23 / 23", label: "on-device support assistant eval questions passed, with 0 hallucinated answers" },
        { value: "30.75 s", label: "tuned local answer time, ~5x faster than default reasoning mode (~2.5 min), on a standard laptop CPU" },
        { value: "15 / 15", label: "synthetic public-sector RFP items routed correctly; 5 of 5 gaps sent to SME review, 0 false \"Yes\"" },
        { value: "5 + 1", label: "AI Council prompts plus a Red/Yellow/Green governance matrix, with a Finance spend & ROI tracker" }
      ],
      valuesHeading: "Built with candor, curiosity, and grit.",
      valuesIntro:
        "Softdocs serves more than 1,000 higher education, K-12, and state and local government organizations. " +
        "Here is how this work lines up with its five core values.",
      values: [
        { name: "Candor", text: "Every number here is measured, the misses are reported next to the wins, and estimates are labeled as estimates." },
        { name: "Collaboration", text: "Prompt rules, fact sheets, and owner notes are plain English, so Support, Proposals, and Implementation managers co-own them with the AI Council." },
        { name: "Curiosity", text: "I test what actually moves the needle: turning off step-by-step reasoning cut local answers from ~2.5 min to 30.75 s with no accuracy loss." },
        { name: "Grit", text: "Built and scored end to end at $0 on a standard laptop: a 23-question support eval and a 15-item RFP eval, not one-off demos." },
        { name: "Inclusivity", text: "Tools built for nontechnical owners, and an RFP check that won't upgrade WCAG 2.1 AA into a WCAG 2.2 AAA claim, because accessibility promises matter." }
      ],
      roleMap: {
        eyebrow: "The role",
        title: "What the role asks for, and the evidence.",
        text:
          "The role names three business outcomes, plus an AI Council, security-first connectors, and a Finance partnership on AI spend. Each maps to work shown here.",
        items: [
          { need: "Self-service support deflection", proof: "An on-device support assistant answered 20 of 20 in-docs questions with cited sources and escalated 3 of 3 it couldn't answer, with 0 hallucinations.", ref: "Workflow 1" },
          { need: "Faster RFP turnaround", proof: "First-pass drafts for 10 of 10 covered RFP items with exact citations, and 5 of 5 gaps routed to a Security, Legal, or Product reviewer.", ref: "Workflow 2" },
          { need: "Shorter implementation timelines", proof: "A kickoff and milestone readiness prompt that surfaces open decisions and owners before they slip the go-live date.", ref: "Workflow 3" },
          { need: "Leading the AI Council", proof: "Reusable prompt cards with named owners, a change process champions can follow, and a quarterly review that retires what doesn't pay off.", ref: "Workflow 3" },
          { need: "Security-first AI, spend & ROI", proof: "Red/Yellow/Green rules for student and citizen data and MCP/API connector scopes, plus a tracker for token and license spend, model routing, and net capacity.", ref: "Workflow 3 · Calculator" }
        ]
      },
      principles: {
        eyebrow: "Hot takes",
        title: "Prompting & model-selection principles.",
        text: "Three rules I apply before any AI workflow goes live.",
        items: [
          { title: "Right-size the model to the task", text: "Route deterministic extraction and triage to small local or fast models, and reserve frontier models for synthesis and complex reasoning. The RFP triage here runs on a 9B local model at $0." },
          { title: "Turn off chain-of-thought when retrieval already constrained the answer", text: "On the support assistant, it cut local answer time ~5x (~2.5 min to 30.75 s) with zero accuracy loss." },
          { title: "Treat prompts as governed SOPs, not magic spells", text: "Plain-English templates, explicit refusal rules, a named owner, and a 15 to 25 item eval set before any rollout." }
        ]
      },
      calculator: {
        eyebrow: "AI spend & ROI",
        title: "AI spend, model-selection & ROI tracker.",
        text:
          "Built for an AI Council and Finance partnership: baseline vs. after minutes per task, rework, adoption, monthly token and license spend by " +
          "department, local vs. cloud model routing, and net capacity gained. Everything runs in your browser, with no data sent anywhere."
      },
      toolkitHeading: "The enablement kit, with public-sector SaaS examples.",
      toolkit: {
        playbook: "A Red/Yellow/Green public-sector data and connector matrix, human-review rules, and 5 copy-paste AI Council prompts with owners.",
        calculator: "Baseline vs. after minutes, rework, adoption, AI spend by department, and local vs. cloud model routing, with net value per quarter.",
        csvTitle: "AI Spend &amp; ROI Tracker (CSV)",
        csv: "A departmental spend, model-routing, and ROI tracker with built-in formulas for Excel or Google Sheets."
      },
      fit: {
        localRag:
          "Mirrors the goal of more support questions resolved through self-service and faster answers from trusted information, built with " +
          "public-sector-grade confidentiality: 100% on-device, a cited source on every answer, and clean escalation to a person instead of a fabricated answer.",
        rfpTriage:
          "Targets faster RFP turnaround for higher-ed, K-12, and government procurement while enforcing compliance honesty: it never fabricates a \"Yes\" " +
          "on security, accessibility, or SLA questions, and every gap goes to a named reviewer.",
        enablementKit:
          "Built for an AI Council working with the SVP of AI & Enterprise Ops and Finance: shared prompts departmental champions can reuse, " +
          "Red/Yellow/Green rules for student and citizen data and MCP connectors, and a tracker for AI spend, model routing, and ROI."
      },
      titles: {
        localRag: "On-Device RAG Support & Documentation Assistant"
      },
      overrides: {
        localRag: {
          maintenance:
            "Support or operations managers drop updated, approved docs into the docs folder and re-run indexing, with no engineering support. " +
            "The guardrail prompt lives in a plain-text template, so the rules stay fixed while the content changes."
        },
        enablementKit: {
          tag: "Synthetic sample data · AI Council · Finance partnership",
          title: "AI Council Enablement Kit, Model-Selection Guide & Spend/ROI Tracker",
          cardChips: ["5 AI Council prompts", "R/Y/G data & connector matrix", "Spend & ROI tracker"],
          subtitle:
            "A Red/Yellow/Green data and connector matrix, 5 reusable prompts for departmental champions, and an AI spend, model-routing, and ROI tracker built for a Finance partnership.",
          diagram: "assets/diagrams/wf3-ai-council-kit.svg",
          diagramAlt:
            "Flow: a champion's task, classify data and connector scope Green/Yellow/Red, approved prompt card, human sign-off, log time, rework, and AI spend in the tracker, with a quarterly AI Council and Finance review loop and a Red path that stops and escalates.",
          problem:
            "AI adoption across a SaaS company stalls without three things: clear rules for which customer data and connectors are safe to use, reusable " +
            "prompts that departmental champions can share, and a way for Finance to see what AI costs against what it returns. For public-sector customers, " +
            "one fabricated compliance answer or exposed student record is a trust problem, not a typo.",
          tools: [
            "Any company-approved enterprise LLM assistant or MCP-connected agent",
            "Plain-text prompt cards with a named owner and version",
            "Client-side HTML calculator (no backend, $0)",
            "CSV spend &amp; ROI tracker that opens in Excel or Google Sheets"
          ],
          built:
            "<ul>" +
            "<li><strong>1-page Red/Yellow/Green data &amp; human-review matrix:</strong> rules for student and citizen PII, approved enterprise connectors " +
            "and MCP scopes (read-only by default), and mandatory human sign-off on customer and RFP outputs.</li>" +
            "<li><strong>5 reusable prompts:</strong> RFP first-pass triage &amp; gap flagging, client implementation kickoff &amp; milestone readiness, " +
            "support ticket deflection &amp; knowledge-gap summary, build-vs.-buy prioritization (Impact / Effort / Risk / Go-No-Go), and a quarterly " +
            "AI Council &amp; Finance ROI readout. Each has an input, a template, a verification step, and an owner note.</li>" +
            "<li><strong>AI spend, model-selection &amp; ROI tracker:</strong> baseline vs. after minutes per task, rework rate, monthly token and license " +
            "spend by department, local vs. cloud model routing, and net capacity gained (interactive calculator plus a downloadable CSV).</li>" +
            "<li><strong>Prompting &amp; model-selection principles:</strong> right-size the model, turn off chain-of-thought when retrieval already " +
            "constrains the answer, and treat prompts as governed SOPs with an eval set.</li>" +
            "</ul>" +
            "<p class=\"muted-note\">Built with 100% synthetic sample data as a portfolio piece. It has not been deployed at an employer.</p>",
          result:
            "<p><strong>No results reported yet.</strong> The kit is designed so the first 30 days capture a baseline (minutes per task, rework rate, " +
            "adoption, and AI spend by department). Each quarter, the AI Council and Finance review hours absorbed, spend per hour saved, and which " +
            "workflows to retire, re-route to a smaller model, or scale.</p>",
          kpis: [
            { label: "AI Council prompts", after: "5", note: "RFP triage, implementation readiness, support deflection, build-vs.-buy, and the quarterly ROI readout." },
            { label: "Data & connector matrix", after: "1 page", note: "Red / Yellow / Green rules for student and citizen data, MCP scopes, and human sign-off." },
            { label: "Spend & ROI tracker", after: "HTML + CSV", note: "Minutes, rework, adoption, AI spend by department, and local vs. cloud routing." }
          ],
          governance: [
            "Red / Yellow / Green data rules",
            "Connectors read-only and scope-approved",
            "Human sign-off on customer & RFP outputs",
            "Every claim traced to an approved source",
            "Named owner per prompt",
            "Spend reviewed with Finance quarterly"
          ],
          maintenance:
            "Each prompt is a plain-text card with an owner, a version, and a review date. Departmental champions propose changes and the AI Council " +
            "approves them. Each quarter, the council reviews tracker data with Finance and retires prompts or models that don't pay for themselves."
        }
      }
    }
  }
};
