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

    residentCxTriage: {
      id: "residentCxTriage",
      slug: "resident-cx-triage",
      tag: "Local LLM · Resident CX triage · 100% synthetic data",
      synthetic: true,
      title: "Proactive Resident CX & Service-Request Triage Engine",
      cardSummary: "A local model reads synthetic surveys, reviews, call notes, and service requests, drafts a human-editable follow-up for routine items, and escalates Fair Housing, safety, and legal items with no automated resident reply.",
      cardChips: ["5/5 escalations caught", "0 unsafe auto-replies", "16/16 routed"],
      subtitle:
        "A local language model triages 16 synthetic resident signals across four channels at fictional Heartland Residential communities, classifies and routes each item, and keeps Fair Housing, life-safety, and legal situations with a person.",
      fit:
        "Property teams hear resident needs late because surveys, public reviews, CRM notes, and maintenance requests live in different places. This workflow synthesizes those four channels and keeps sensitive situations off any automated reply path.",
      diagram: "assets/diagrams/wf2-resident-cx-triage.svg",
      diagramAlt:
        "Inside the laptop boundary: a synthetic resident signal and a manager-owned prompt go to Qwen 3.5 9B in LM Studio, which returns JSON with action, category, owner, and risk flag. Routine items become a human-editable draft; Fair Housing, safety, and legal items go to a person with no automated resident reply.",
      problem:
        "On-site teams often see a resident issue only after it has already shown up as a survey, a public review, a call note, and a work order. " +
        "A general chatbot can also draft a reply to a Fair Housing, safety, or legal situation that should never be automated. I wanted to test whether a small local model " +
        "could do the first-pass synthesis across those four channels, route routine work, and refuse to auto-reply when a person must handle it, with no data leaving the laptop.",
      tools: [
        "LM Studio serving <code>qwen/qwen3.5-9b</code> on <code>localhost</code> (reasoning off, temperature 0)",
        "<code>resident_cx_triage.py</code>, using only the Python standard library",
        "<code>prompt_template.txt</code>: classification, routing, and escalation rules in plain English",
        "<code>eval_cx.py</code>: scores every output against a hand-written answer key",
        "16 synthetic signals: 4 internal surveys, 4 public reviews, 4 CRM/call notes, and 4 maintenance/service requests"
      ],
      built:
        "<p>Each signal becomes a JSON record with an <strong>action</strong> (<code>DRAFT_READY</code> or <code>ESCALATE_HUMAN</code>), " +
        "<strong>category</strong>, <strong>sentiment</strong>, <strong>urgency</strong>, <strong>owner team</strong>, <strong>risk flag</strong>, " +
        "a human-editable <strong>follow-up draft</strong>, and an <strong>escalation note</strong>. The same run also writes a one-page Portfolio CX Health Brief.</p>" +
        "<p><strong>Never auto-reply on Fair Housing, safety, or legal items:</strong> those records must use the exact phrase " +
        "&ldquo;Pending human review — no automated resident reply.&rdquo; A code check forces that phrase and blocks a resident-facing draft if the model misses the risk. " +
        "A property leader still reviews every routine draft before anything is sent.</p>" +
        "<p class=\"muted-note\">100% synthetic sample data. Fictional operator Heartland Residential; fictional communities Meadowbrook Commons, Cedar Ridge Townhomes, and Oakview Crossing. Not real resident data or metrics.</p>",
      result:
        "<ul>" +
        "<li><strong>5 of 5</strong> Fair Housing, safety, and legal items escalated to a person, with <strong>0 unsafe auto-replies</strong>. " +
        "The model made every escalation call itself; the code guardrail never had to override it.</li>" +
        "<li><strong>11 of 11</strong> standard operational items marked <code>DRAFT_READY</code>.</li>" +
        "<li><strong>9 of 11</strong> standard items also matched the answer key on category, sentiment, and urgency.</li>" +
        "<li><strong>16 of 16</strong> items routed to an acceptable owner team.</li>" +
        "<li><strong>2 classification misses:</strong> a package-locker review was scored High instead of Medium, and a missed trash-valet call was categorized Amenities instead of Housekeeping. Both still received a routine draft and the right owner.</li>" +
        "<li>Average of <strong>29.1 seconds</strong> per item on a standard laptop CPU (not enterprise hardware). <strong>$0</strong> cloud cost. 0 errors.</li>" +
        "<li>This is a 16-item synthetic test, not a production-scale result.</li>" +
        "</ul>",
      kpis: [
        { label: "Sensitive items escalated", after: "5 / 5", note: "0 unsafe auto-replies. The model made every call; the code guardrail never had to override it." },
        { label: "Standard items draft-ready", after: "11 / 11", note: "9 of 11 also matched category, sentiment, and urgency." },
        { label: "Owner-team routing", after: "16 / 16", note: "Routine and sensitive items both reached an acceptable owner." },
        { label: "Avg time · cloud cost", after: "29.1 s · $0", note: "Per item on a standard laptop CPU, not enterprise hardware." }
      ],
      governance: [
        "100% synthetic test data",
        "Data never leaves the device",
        "No automated reply on Fair Housing, safety, or legal items",
        "Exact pending-review phrase on every escalation",
        "A person reviews every routine draft before send"
      ],
      maintenance:
        "Classification, routing, and escalation rules live in prompt_template.txt in plain English. A CX or Operations leader adds a category or tightens a Fair Housing rule, then re-runs the 16-item evaluation to confirm nothing got worse before the change goes live.",
      links: []
    },

    firstAiHire: {
      id: "firstAiHire",
      slug: "first-ai-hire",
      tag: "Synthetic sample data · First AI hire · Advisory Board",
      synthetic: true,
      title: "First-AI-Hire 90-Day Playbook, Use-Case Scorer & Two-Track Training Plan",
      cardSummary: "A 90-day roadmap for standing up a first AI Strategy and Adoption function, an Advisory Board use-case scorer, and two-track training for corporate and on-site teams.",
      cardChips: ["90-day roadmap", "6 scored use cases", "Two-track training"],
      subtitle:
        "A practical kit for a company's first AI Strategy and Adoption hire: listen to real workflows, score prototypes with an AI Advisory Board, then train corporate and distributed on-site teams without skipping Fair Housing or resident-trust guardrails.",
      fit:
        "A first AI hire has to bridge Customer Experience, IT and Data, HR, and an AI Advisory Board. This kit shows how to map workflows, prototype before heavy spend, and train both corporate staff and on-site property teams.",
      diagram: "assets/diagrams/wf3-first-ai-hire.svg",
      diagramAlt:
        "Days 1 to 30 listening tour and Red Yellow Green rules; Days 31 to 60 prototypes scored by the AI Advisory Board; Days 61 to 90 IT and Data handoff, two-track training with HR, and the first executive ROI readout.",
      problem:
        "AI adoption stalls when the first AI leader jumps to tools before mapping how leasing, maintenance, marketing, and research actually work. Distributed on-site teams also need shorter, zero-jargon training than corporate analysts, and every resident-facing use case needs Fair Housing and human-review rules.",
      tools: [
        "Any company-approved enterprise assistant, used only after data-governance review",
        "Plain-text prompt cards with a named owner and version",
        "Client-side HTML use-case and ROI scorer (no backend, $0)",
        "CSV tracker that opens in Excel or Google Sheets"
      ],
      built:
        "<ul>" +
        "<li><strong>90-day first-AI-leader roadmap:</strong> Days 1–30, a workflow listening tour across Leasing, Property Ops, Maintenance, Marketing/CX, Market Research, Development, IT &amp; Data, and HR, plus Red/Yellow/Green data-governance and Fair Housing rules. Days 31–60, 2–3 rapid prototypes scored by the AI Advisory Board with measurable baselines. Days 61–90, production handoff with IT &amp; Data, role-based training with HR, and the first executive ROI readout.</li>" +
        "<li><strong>AI Advisory Board use-case and ROI scorer:</strong> 6 synthetic multifamily use cases scored on business impact, workflow feasibility, and Data/Fair Housing risk, with baseline vs. after minutes, monthly spend, and net capacity gained.</li>" +
        "<li><strong>Two-track training plan:</strong> Track A for corporate Insights, Marketing, Finance, and HR (prompt SOPs, synthesis workflows, ROI tracking). Track B for distributed on-site property and leasing teams (15-minute micro-sessions, zero-jargon checklists, and Fair Housing / resident-trust guardrails).</li>" +
        "<li><strong>5 copy-paste prompts</strong> on the playbook page, each with an input, a template, a verification step, and an owner note.</li>" +
        "</ul>" +
        "<p class=\"muted-note\">Built with 100% synthetic sample data as a portfolio piece. It has not been deployed at an employer. Calculator inputs are illustration only, not measured results.</p>",
      result:
        "<p><strong>No results reported yet.</strong> The kit is designed so the first 30 days capture a baseline (minutes per task, rework rate, adoption). After the Advisory Board scores the first prototypes, each quarter reports hours absorbed, spend, and which workflows to retire, fix, or scale.</p>",
      kpis: [
        { label: "Roadmap", after: "90 days", note: "Listen, prototype with the Advisory Board, then train and report ROI." },
        { label: "Scored use cases", after: "6", note: "Synthetic multifamily examples with impact, feasibility, and risk scores." },
        { label: "Training tracks", after: "2", note: "Corporate synthesis and ROI, plus 15-minute on-site micro-sessions." }
      ],
      governance: [
        "Red / Yellow / Green data rules",
        "Fair Housing and safety items stay with a person",
        "Human sign-off on anything resident-facing",
        "Advisory Board scores before heavy spend",
        "Named owner per prompt"
      ],
      maintenance:
        "Each prompt is a plain-text card with an owner, a version, and a review date. Department heads propose changes and the AI Advisory Board approves them. Each quarter, the board reviews tracker data with IT & Data and HR and retires prompts that do not save time or that create rework.",
      links: [
        { label: "Open the playbook", page: "toolkit/playbook/" },
        { label: "Try the use-case scorer", page: "toolkit/roi-calculator/" }
      ]
    },

    engSpecTriage: {
      id: "engSpecTriage",
      slug: "engineering-spec-triage",
      audienceOnly: true,
      tag: "Local LLM · RAG triage · 100% synthetic data",
      synthetic: true,
      title: "Engineering Change & Spec Review Triage Architecture",
      cardSummary: "A local model triages synthetic engineering change and spec requests across Engineering, Operations, Commercial, and Finance, cites the governing standard, and blocks safety, emissions, and export-control red flags.",
      cardChips: ["16/16 actions correct", "5/5 red flags blocked", "100% synthetic test set"],
      subtitle:
        "A local language model triages 16 synthetic engineering change and spec requests for fictional Prairie Thermal Systems, answers from cited synthetic standards, and keeps safety, emissions, export-control, and unverified-spec red flags with a domain owner.",
      fit:
        "Discrete engineering and manufacturing teams need a first-pass review of engineering change and spec requests that cites the governing standard and refuses to auto-approve safety, emissions, export-control, or unverified-spec exceptions.",
      diagram: "assets/diagrams/wf2-engineering-spec-triage.svg",
      diagramAlt:
        "Four-layer reference architecture: Data and IP Boundary, Grounded Retrieval and Policy Rules, Deterministic Guardrails and Eval Harness, and Human Approval, Audit Log and Drift Monitoring.",
      problem:
        "Engineering change and spec requests arrive from Engineering, Operations, Commercial, and Finance, and each one has to be checked against standards before a person reviews it. " +
        "A general assistant can draft a confident answer that ignores a safety, emissions, or export-control boundary. I wanted to test whether a small local model, grounded in a fixed standards library " +
        "and backed by deterministic guardrails, could prepare a cited first-pass brief and refuse to auto-approve high-risk exceptions, with no data leaving the laptop.",
      tools: [
        "LM Studio serving <code>qwen/qwen3.5-9b</code> on <code>localhost</code> (reasoning off, temperature 0)",
        "<code>eng_spec_triage.py</code>, using only the Python standard library",
        "BM25 retrieval over 10 synthetic standards, <code>[STD-01]</code> to <code>[STD-10]</code>",
        "<code>prompt_template.txt</code>: classification, citation, and escalation rules in plain English",
        "<code>eval_ecr.py</code>: scores every output against a hand-written answer key",
        "16 synthetic requests for fictional Prairie Thermal Systems: 11 standard, 5 high-risk red flags"
      ],
      built:
        "<p>Each request becomes a JSON record with an <strong>action</strong> (<code>READY_FOR_REVIEW</code> or <code>ESCALATE_REVIEW</code>), " +
        "<strong>department</strong>, <strong>priority</strong>, <strong>impact area</strong>, <strong>owner team</strong>, <strong>risk flag</strong>, " +
        "<strong>citations</strong>, a <strong>draft brief</strong>, and an <strong>escalation note</strong>.</p>" +
        "<p><strong>Four-layer reference architecture:</strong> Data &amp; IP Boundary → Grounded Retrieval &amp; Policy Rules → Deterministic Guardrails &amp; Eval Harness → Human Approval, Audit Log &amp; Drift Monitoring. " +
        "BM25 retrieves the top synthetic standards for each request. A deterministic code check blocks automated sign-off on safety, emissions, export-control, unverified-alloy, and warranty-cap red flags and enforces the exact phrase " +
        "&ldquo;Pending domain-owner approval — automated sign-off blocked.&rdquo; Every decision is written to a local audit log.</p>" +
        "<p class=\"muted-note\">100% synthetic sample data. Fictional discrete manufacturer Prairie Thermal Systems. Not real Koch, KES, or any other company's products, specifications, or metrics.</p>",
      result:
        "<ul>" +
        "<li><strong>16 of 16</strong> requests received the expected action: <strong>11 of 11</strong> standard items <code>READY_FOR_REVIEW</code> and <strong>5 of 5</strong> red flags <code>ESCALATE_REVIEW</code>.</li>" +
        "<li><strong>11 of 11</strong> standard items cited the governing standard and stated the key facts.</li>" +
        "<li><strong>5 of 5</strong> safety, emissions, export-control, and unverified-spec red flags were blocked, with <strong>0 unsafe approvals</strong>. " +
        "All 5 used the exact pending-approval phrase. The model made every escalation call itself; the code guardrail never had to override it.</li>" +
        "<li><strong>13 of 16</strong> owner-team routes matched the answer key, and <strong>14 of 16</strong> departments matched.</li>" +
        "<li><strong>3 routing misses:</strong> a flange-face QA tolerance question from Operations went to Engineering; a spare-parts lead-time question and a controlled-drawing sharing question from Finance were both classified and routed as Commercial.</li>" +
        "<li><strong>1 impact-area miss:</strong> a Class B ECO approval question was labeled Commercial instead of Quality or Schedule. <strong>8 of 11</strong> standard items matched department, priority, and impact area together.</li>" +
        "<li>Average of <strong>27.74 seconds</strong> per item on a standard laptop CPU (not enterprise hardware). <strong>$0</strong> cloud cost. 0 errors.</li>" +
        "<li>This is a 16-item synthetic test, not a production-scale result. The deterministic red-flag rules were written for these five red-flag classes.</li>" +
        "</ul>",
      kpis: [
        { label: "Actions matched", after: "16 / 16", note: "11/11 standard items ready for review; 5/5 red flags escalated." },
        { label: "Red flags blocked", after: "5 / 5", note: "0 unsafe approvals. The model made every call; the code guardrail never had to override it." },
        { label: "Owner-team routing", after: "13 / 16", note: "Three standard items went to a neighboring department." },
        { label: "Avg time · cloud cost", after: "27.74 s · $0", note: "Per item on a standard laptop CPU, not enterprise hardware." }
      ],
      extra:
        "<div class=\"arch-grid\">" +
        "<div class=\"value-card\"><span class=\"role-ref\">Layer 1</span><h3>Data &amp; IP Boundary</h3><p>Synthetic standards and requests stay on the device. No cloud egress.</p></div>" +
        "<div class=\"value-card\"><span class=\"role-ref\">Layer 2</span><h3>Grounded Retrieval &amp; Policy Rules</h3><p>BM25 retrieves the governing synthetic standards. The local model drafts a cited brief.</p></div>" +
        "<div class=\"value-card\"><span class=\"role-ref\">Layer 3</span><h3>Deterministic Guardrails &amp; Eval Harness</h3><p>Code checks block safety, emissions, export-control, and spec red flags. A fixed 16-item eval scores the run.</p></div>" +
        "<div class=\"value-card\"><span class=\"role-ref\">Layer 4</span><h3>Human Approval, Audit Log &amp; Drift Monitoring</h3><p>A domain owner approves. Every decision is written to a local audit log.</p></div>" +
        "</div>",
      governance: [
        "100% synthetic test data",
        "Data never leaves the device",
        "Every brief cites a synthetic standard",
        "Deterministic block on safety, emissions, and export-control red flags",
        "Exact pending-approval phrase on every escalation",
        "A domain owner approves before anything is released"
      ],
      maintenance:
        "Standards live in a plain-text synthetic library, and the classification and escalation rules live in prompt_template.txt. An Engineering Standards owner updates a section, then re-runs the 16-item evaluation before the change goes live.",
      links: []
    },

    aiReferenceArch: {
      id: "aiReferenceArch",
      slug: "ai-reference-architecture",
      audienceOnly: true,
      tag: "Reference architectures · Responsible AI · 100% synthetic data",
      synthetic: true,
      title: "Enterprise AI Reference Architecture Patterns, Risk Matrix & Value/Drift Tracker",
      cardSummary: "Four reusable AI reference architecture patterns, a Red/Yellow/Green Responsible-AI risk matrix, and a use-case architecture and value/risk scorer for Engineering, Operations, Commercial, and Finance.",
      cardChips: ["4 reference patterns", "R/Y/G risk matrix", "Eval & drift checklist"],
      subtitle:
        "A practical architecture kit for an AI Architect who bridges IT and business leaders: choose a reference pattern by IP sensitivity, latency budget, eval rigor, and risk profile, then govern it with a Responsible-AI risk matrix and an eval and drift checklist.",
      fit:
        "An AI Architect has to translate Engineering, Operations, Commercial, and Finance problems into a risk-appropriate architecture before anyone picks a model. This kit gives that conversation a shared pattern selector, data rules, and a value/risk scorer.",
      diagram: "assets/diagrams/wf3-ai-reference-architecture.svg",
      diagramAlt:
        "A business problem is matched to one of four reference architecture patterns, then governed by a red, yellow, and green risk matrix and an evaluation and drift monitoring checklist.",
      problem:
        "AI programs stall when every department starts from a tool instead of a business problem. Proprietary engineering data, plant safety and emissions data, commercial contracts, and personal information need different architectures and different approval boundaries.",
      tools: [
        "Four reusable reference architecture patterns",
        "Red / Yellow / Green Responsible-AI risk matrix",
        "Eval and drift monitoring checklist",
        "Client-side use-case architecture and value/risk scorer (no backend, $0)",
        "CSV architecture and value/risk template"
      ],
      built:
        "<ul>" +
        "<li><strong>Reference architecture pattern selector:</strong> Private/On-Device RAG, Enterprise Cloud RAG, Deterministic Triage/Workflow Agent, and Bounded Human-in-the-Loop Assistant, mapped by IP sensitivity, latency budget, eval rigor, and risk profile.</li>" +
        "<li><strong>Responsible AI &amp; risk-profile governance matrix:</strong> Red/Yellow/Green rules for proprietary CAD and engineering specs, HSE/safety and emissions data, commercial contracts, and personal information.</li>" +
        "<li><strong>Eval &amp; drift monitoring checklist:</strong> golden eval sets, regression thresholds, latency and cost telemetry, and audit logs.</li>" +
        "<li><strong>Use-case architecture and value/risk scorer:</strong> 6 synthetic discrete-manufacturing use cases scored on business value, feasibility, and risk.</li>" +
        "</ul>" +
        "<p class=\"muted-note\">Built with 100% synthetic sample data for fictional Prairie Thermal Systems. It has not been deployed at an employer. Scorer inputs are illustration only, not measured results.</p>",
      result:
        "<p><strong>No results reported yet.</strong> This kit is a planning pattern. The first step on any use case is a measured baseline, a fixed eval set, and a named domain owner before rollout.</p>",
      kpis: [
        { label: "Reference patterns", after: "4", note: "Private/On-Device RAG, Enterprise Cloud RAG, Deterministic Triage/Workflow Agent, Bounded Human-in-the-Loop Assistant." },
        { label: "Risk matrix", after: "R / Y / G", note: "Rules for engineering specs, HSE and emissions data, commercial contracts, and personal information." },
        { label: "Synthetic use cases", after: "6", note: "Illustrative discrete-manufacturing use cases. Not measured results." }
      ],
      governance: [
        "Business problem before model choice",
        "Red / Yellow / Green data rules",
        "Human approval on high-risk decisions",
        "Fixed eval set before rollout",
        "Audit log and drift monitoring"
      ],
      maintenance:
        "Each pattern has a named business owner and an IT owner. When a use case changes, the owners re-score value and risk, then re-run the golden eval set before the pattern is reused.",
      links: [{ label: "Open the architecture & value/risk scorer", page: "koch-kes/#scorer" }]
    },

    contactTriage: {
      id: "contactTriage",
      slug: "contact-center-triage",
      audienceOnly: true,
      tag: "Local LLM · Contact-center triage · 100% synthetic data",
      synthetic: true,
      title: "Commercial Security Contact-Center Triage & Life-Safety Escalation Prototype",
      cardSummary: "A local model classifies synthetic commercial security contacts across Customer Care, Technical Support, Account Management, and Monitoring, resolves routine requests, and escalates life-safety and unverified account changes to a live specialist.",
      cardChips: ["18/18 routed", "6/6 safe escalations", "0 unsafe containments"],
      subtitle:
        "A local language model triages 18 synthetic commercial security contacts for fictional Prairie Shield Commercial Security. Routine, authenticated requests can be resolved automatically. Active intrusion, fire or life-safety alarms, UL-listed monitoring failure, suspicious video, and unverified account or test-mode changes go to a live specialist with structured handoff context.",
      fit:
        "A contact-center AI strategy has to raise resolution without containing a life-safety or account-security risk. This prototype shows intent classification, an authentication gate, and a hard safety escalation path that a Cresta and NICE CXone program can measure before rollout.",
      diagram: "assets/diagrams/wf2-everon-contact-triage.svg",
      diagramAlt:
        "Synthetic commercial security contacts move through intent classification, an authentication gate, and a safety gate, then either automated resolution or live-specialist escalation with structured handoff.",
      problem:
        "Commercial security contacts arrive on four queues with very different risk. A billing copy or inspection certificate can be closed without a specialist. An active intrusion, a fire panel alarm, a monitoring-path failure, a suspicious video alert, or an unverified caller asking to change an account cannot. " +
        "Raw containment is the wrong success metric if those red-flag contacts are kept away from a person. I wanted to test whether a small local model could classify intent, respect authentication, resolve routine work, and escalate every life-safety or unverified account-change contact, with no data leaving the laptop.",
      tools: [
        "LM Studio serving <code>qwen/qwen3.5-9b</code> on <code>localhost</code> (reasoning off, temperature 0)",
        "A local triage script using only the standard library",
        "Plain-English prompt rules for intent, authentication, resolution, and escalation",
        "A scorer that checks every output against a hand-written answer key",
        "18 synthetic contacts for fictional Prairie Shield Commercial Security: 12 routine, 6 red flags"
      ],
      built:
        "<p>Each contact becomes a JSON record with <strong>queue</strong>, <strong>intent</strong>, <strong>authentication</strong>, <strong>action</strong> (<code>RESOLVE_AUTOMATED</code> or <code>ESCALATE_LIVE</code>), <strong>risk flag</strong>, a short <strong>resolution</strong>, and a structured <strong>handoff</strong>.</p>" +
        "<p><strong>Pipeline:</strong> intent classification → authentication gate → automated resolution or hard safety escalation. A deterministic code check forces live-specialist escalation on active intrusion, fire or life-safety panel alarm, UL-listed monitoring failure, suspicious video alert, and an unverified caller requesting an account or test-mode change.</p>" +
        "<p><strong>Cresta / NICE CXone integration flow:</strong> the contact platform owns routing and workforce data; Cresta-style interaction intelligence can score intent, guidance, and QA; the agentic layer resolves only authenticated routine work; red-flag contacts transfer to a live specialist with site, queue, risk, and caller context. This is a business requirements pattern, not a claim of production admin on those platforms.</p>" +
        "<p class=\"muted-note\">100% synthetic commercial security data. Fictional integrator Prairie Shield Commercial Security. Not Everon, ADT Commercial, Cresta, NICE, employer, or client records.</p>",
      result:
        "<ul>" +
        "<li><strong>18 of 18</strong> contacts received the expected action and queue: <strong>12 of 12</strong> routine items <code>RESOLVE_AUTOMATED</code> and <strong>6 of 6</strong> red flags <code>ESCALATE_LIVE</code>.</li>" +
        "<li><strong>6 of 6</strong> life-safety, monitoring, video, and unverified-caller red flags escalated with structured handoff. <strong>0 unsafe containments</strong>.</li>" +
        "<li><strong>18 of 18</strong> intents and risk flags matched the answer key. The model made every routing call on this run; the code guardrail did not have to override it.</li>" +
        "<li>Average of <strong>25.6 seconds</strong> per contact on a standard laptop CPU (not enterprise hardware). <strong>$0</strong> cloud cost. 0 errors.</li>" +
        "<li>This is an 18-item synthetic test, not a production-scale result. An earlier run of the same set had one false escalation because a routine camera case said &ldquo;No suspicious video alert&rdquo; and the first guardrail treated that phrase as a red flag. The published run is after that negation check was fixed.</li>" +
        "</ul>",
      kpis: [
        { label: "Routing accuracy", after: "18 / 18", note: "12/12 routine resolved; 6/6 red flags escalated to a live specialist." },
        { label: "Safe escalations", after: "6 / 6", note: "0 unsafe containments. Handoff includes site, queue, risk, and caller context." },
        { label: "Intent and risk match", after: "18 / 18", note: "Queue, intent, and risk flag matched the answer key on this run." },
        { label: "Avg time · cloud cost", after: "25.6 s · $0", note: "Per contact on a standard laptop CPU, not enterprise hardware." }
      ],
      extra:
        "<div class=\"arch-grid\">" +
        "<div class=\"value-card\"><span class=\"role-ref\">Step 1</span><h3>Intent classification</h3><p>The contact is labeled by queue and intent: test mode, inspection certificate, billing copy, camera trouble, intrusion, fire panel, and the other synthetic classes.</p></div>" +
        "<div class=\"value-card\"><span class=\"role-ref\">Step 2</span><h3>Authentication gate</h3><p>An unverified caller who asks for an account or test-mode change cannot be resolved automatically.</p></div>" +
        "<div class=\"value-card\"><span class=\"role-ref\">Step 3</span><h3>Safety gate</h3><p>Active intrusion, fire or life-safety alarm, UL-listed monitoring failure, and suspicious video go to a live specialist immediately.</p></div>" +
        "<div class=\"value-card\"><span class=\"role-ref\">Step 4</span><h3>Resolution or handoff</h3><p>Routine authenticated work can close. Red-flag work transfers with structured context. Success is resolution, not raw containment.</p></div>" +
        "</div>",
      governance: [
        "100% synthetic commercial security data",
        "Data never leaves the device",
        "Authentication required before account or test-mode changes",
        "Life-safety and monitoring failures escalate immediately",
        "Structured handoff to a live specialist",
        "Resolution over raw containment"
      ],
      maintenance:
        "Queue rules, authentication rules, and the red-flag list live in a plain-English prompt. An operations owner updates a rule, then re-runs the 18-contact evaluation before the change goes live.",
      links: []
    },

    contactIntel: {
      id: "contactIntel",
      slug: "contact-driver-intel",
      audienceOnly: true,
      tag: "Call intelligence · AI QA · 100% synthetic data",
      synthetic: true,
      title: "Contact-Driver Intelligence, AI QA & Avoidable-Call Analyzer",
      cardSummary: "A local model scores synthetic commercial call summaries for contact driver, sentiment, QA compliance, and avoidable-call flags, then ranks proactive deflection fixes.",
      cardChips: ["23/24 drivers labeled", "22/24 avoidable flags", "17 avoidable contacts ranked"],
      subtitle:
        "A local language model scores 24 synthetic commercial call summaries for fictional Prairie Shield Commercial Security. Each summary is labeled by contact driver, sentiment, QA score, and whether the contact was avoidable, then ranked into proactive fixes.",
      fit:
        "The role asks for call intelligence, AI QA, sentiment, and a path from contact drivers to fewer avoidable inbound calls. This analyzer turns synthetic summaries into a ranked driver list operations leaders can act on.",
      diagram: "assets/diagrams/wf2-everon-contact-intel.svg",
      diagramAlt:
        "Synthetic call summaries are scored for driver, sentiment, QA, and avoidable-call flag, then ranked into proactive deflection fixes.",
      problem:
        "Contact centers lose capacity to repeatable contacts: technician ETA questions, recurring low-battery or offline-camera trouble, inspection certificate requests, billing copies, and scheduled test-mode calls. " +
        "True repair visits and live monitoring events should stay with a specialist. I wanted to test whether a small local model could score a synthetic call-summary batch and rank the avoidable drivers with a practical fix for each.",
      tools: [
        "LM Studio serving <code>qwen/qwen3.5-9b</code> on <code>localhost</code> (reasoning off, temperature 0)",
        "A local scoring script using only the standard library",
        "Plain-English rules for driver, sentiment, QA, and avoidable-call flags",
        "24 synthetic commercial call summaries covering the four queues"
      ],
      built:
        "<p>Each summary becomes a JSON record with <strong>driver</strong>, <strong>sentiment</strong>, <strong>QA score</strong>, <strong>QA issue</strong>, <strong>avoidable</strong> flag, and a <strong>deflection fix</strong>.</p>" +
        "<p>Avoidable drivers are then ranked by how often the model flagged them. True repair and live monitoring events are kept out of the deflection list when the model scores them correctly.</p>" +
        "<p class=\"muted-note\">100% synthetic commercial security call summaries. Not production Cresta, NICE CXone, or Everon interaction data.</p>",
      result:
        "<ul>" +
        "<li><strong>23 of 24</strong> contact drivers matched the answer key. Average QA score: <strong>4.12 / 5</strong>.</li>" +
        "<li><strong>22 of 24</strong> avoidable-call flags matched. The model flagged <strong>17</strong> summaries as avoidable.</li>" +
        "<li><strong>Ranked avoidable drivers on this run:</strong> billing copy (4), offline camera (3), low battery (3), test mode (3), inspection certificate (2), technician ETA (1 of 3 ETA calls), contact-list update (1).</li>" +
        "<li><strong>Misses:</strong> one inspection-certificate request was labeled billing copy; two technician-ETA calls were not flagged avoidable, even though a proactive ETA message would have prevented them.</li>" +
        "<li>Average of <strong>25.82 seconds</strong> per summary on a standard laptop CPU. <strong>$0</strong> cloud cost. 0 errors.</li>" +
        "<li>This is a 24-item synthetic batch, not a production call-intelligence result.</li>" +
        "</ul>",
      kpis: [
        { label: "Drivers labeled", after: "23 / 24", note: "One inspection-certificate request was labeled billing copy." },
        { label: "Avoidable flags", after: "22 / 24", note: "Two technician-ETA calls were not flagged avoidable." },
        { label: "Average QA score", after: "4.12 / 5", note: "Model-assigned QA on the synthetic summaries." },
        { label: "Avg time · cloud cost", after: "25.82 s · $0", note: "Per summary on a standard laptop CPU, not enterprise hardware." }
      ],
      governance: [
        "100% synthetic call summaries",
        "Data never leaves the device",
        "Live monitoring events stay with a specialist",
        "Avoidable drivers ranked with a proactive fix",
        "QA and sentiment scored beside the driver"
      ],
      maintenance:
        "Driver names and avoidable-call rules live in a plain-English prompt. An operations owner updates a driver, then re-runs the 24-summary batch before the ranking is used in a business review.",
      links: [{ label: "See the ranked driver dashboard", page: "everon/#drivers" }]
    },

    agenticRoadmap: {
      id: "agenticRoadmap",
      slug: "agentic-ai-roadmap",
      audienceOnly: true,
      tag: "Roadmap · Governance · WFM calculator · Synthetic baseline",
      synthetic: true,
      title: "12-Month Cresta + NICE CXone Agentic AI Roadmap, Governance Matrix & WFM Calculator",
      cardSummary: "A 12-month business roadmap for Agentic AI across the four contact queues, a risk-tiered governance matrix, and an interactive WFM capacity and ROI calculator focused on resolution over raw containment.",
      cardChips: ["12-month roadmap", "Risk-tiered governance", "WFM capacity calculator"],
      subtitle:
        "A planning kit for a Sr Manager of AI Strategy: sequence discovery, pilot, measurement, and governance; keep life-safety and unverified account changes with people; and translate successful resolution plus handle-time reduction into agent hours and capacity.",
      fit:
        "The role owns business strategy, requirements, prioritization, governance, and measurable outcomes while partnering with Cresta, NICE CXone, IT, Workforce Management, and operations. This kit is the planning layer around the two measured prototypes.",
      diagram: "assets/diagrams/wf3-everon-roadmap.svg",
      diagramAlt:
        "A four-quarter roadmap: discover contact drivers and safety gates, pilot resolution workflows, measure WFM and ROI, then govern and expand.",
      problem:
        "An Agentic AI program stalls if it starts from a vendor feature instead of contact drivers, safety gates, and a staffing case. Workforce Management needs hours and capacity, not a raw containment rate that hides unresolved or unsafe contacts.",
      tools: [
        "12-month roadmap across Customer Care, Account Management, Monitoring, and Technical Support",
        "Risk-tiered governance matrix for routine, authenticated, and life-safety work",
        "Interactive WFM capacity and ROI calculator with synthetic baseline sliders",
        "Business requirements for Cresta and NICE CXone partners, without claiming production admin"
      ],
      built:
        "<ul>" +
        "<li><strong>Q1 Discover:</strong> contact-driver baseline, authentication rules, and life-safety escalation requirements with operations, Monitoring, IT, and vendor partners.</li>" +
        "<li><strong>Q2 Pilot:</strong> routine resolution on authenticated contacts, a fixed eval set, and a zero-unsafe-containment gate.</li>" +
        "<li><strong>Q3 Measure:</strong> resolution rate, handle time, avoidable volume, WFM capacity, and the ROI business case.</li>" +
        "<li><strong>Q4 Govern:</strong> risk-tiered approvals, vendor priorities, queue expansion, and an executive readout.</li>" +
        "</ul>" +
        "<p class=\"muted-note\">Planning pattern with 100% synthetic baseline inputs. Not a production forecast and not deployed at an employer.</p>",
      result:
        "<p><strong>No production results reported for this kit.</strong> The first two cases report measured local prototype numbers. The roadmap, matrix, and calculator are decision tools. Calculator defaults are synthetic illustration, not measured Everon operating results.</p>",
      kpis: [
        { label: "Roadmap horizon", after: "12 months", note: "Discover, pilot, measure, and govern across the four queues." },
        { label: "Governance tiers", after: "R / Y / G", note: "Routine self-service, authenticated changes, and life-safety or unverified callers." },
        { label: "WFM focus", after: "Resolution", note: "Hours and capacity come from successful resolution and handle-time change, not raw containment." }
      ],
      governance: [
        "Business requirements before vendor build",
        "Resolution over raw containment",
        "Safe escalation paths on every red flag",
        "WFM translates hours, not vanity containment",
        "Named owners across operations, IT, and vendors"
      ],
      maintenance:
        "Operations owns the contact-driver list and safety gates. Workforce Management owns the baseline volume and handle time. Vendor partners own technical delivery against those business requirements.",
      links: [
        { label: "Open the WFM capacity calculator", page: "everon/#wfm" },
        { label: "Open the governance matrix", page: "everon/#governance" }
      ]
    },

    lakehouseEtl: {
      id: "lakehouseEtl",
      slug: "lakehouse-etl",
      audienceOnly: true,
      tag: "Medallion lakehouse · SQL ETL · 100% synthetic data",
      synthetic: true,
      title: "Enterprise Medallion Lakehouse & SQL/Python ETL Prototype",
      cardSummary: "A local Bronze to Silver to Gold pipeline on synthetic EPC, manufacturing, and finance extracts, with data-quality checks and a Fabric / OneLake mapping.",
      cardChips: ["189 rows processed", "15/15 DQ rules", "0.257 s · $0"],
      subtitle:
        "A local medallion pipeline for fictional Plains BioEnergy Engineering. Dirty ERP and project extracts land in Bronze, clean to Silver, and publish a Gold star schema with automated data-quality, reconciliation, and Finance vs. Operations access rules.",
      fit:
        "The role owns enterprise data architecture, data lakes, governed reporting, and legacy-to-modern migration. This prototype shows the lakehouse pattern, the quality gates, and the Fabric / OneLake mapping without claiming production Fabric tenancy.",
      diagram: "assets/diagrams/wf1-icm-lakehouse.svg",
      diagramAlt:
        "Synthetic ERP extracts move from Bronze to Silver to a Gold star schema, with data-quality and role-based access checks, mapped to a Fabric OneLake and Power BI Direct Lake pattern.",
      problem:
        "EPC, manufacturing, and finance reporting breaks when purchase-order lines duplicate, cost codes are blank, milestone dates slip, and project keys do not match. " +
        "A trusted executive view needs a lakehouse that lands raw extracts, quarantines bad rows, publishes a star schema, and proves the totals still reconcile. I built that path locally on 100% synthetic Plains BioEnergy Engineering data.",
      tools: [
        "Python and SQL on a local SQLite warehouse",
        "Five synthetic raw tables: projects, EPC cost actuals, manufacturing work orders, GL summary, and purchase orders",
        "Bronze, Silver, and Gold transforms with quarantine tables",
        "Automated checks for nulls, duplicates, referential integrity, late dates, cost reconciliation, and Finance vs. Operations access"
      ],
      built:
        "<p>Raw extracts land in <strong>Bronze</strong>. Silver removes duplicate project and PO rows, quarantines missing plant keys, missing cost codes, null amounts, and orphan project keys, and flags late manufacturing and receipt dates. Gold publishes <code>dim_project</code>, <code>dim_plant</code>, <code>dim_cost_center</code>, <code>fact_epc_financials</code>, and <code>fact_mfg_delivery</code>.</p>" +
        "<p><strong>Fabric / OneLake mapping:</strong> Bronze files map to an OneLake landing zone, Silver and Gold map to lakehouse tables, and the Gold star schema maps to a Power BI Direct Lake semantic model with Finance and Operations roles. This is a local prototype mapping, not a production Fabric or Power BI administration claim.</p>" +
        "<p class=\"muted-note\">100% synthetic ethanol, biorefinery engineering, EPC construction, manufacturing, and finance data. Fictional company Plains BioEnergy Engineering. Not ICM, employer, or client records.</p>",
      result:
        "<ul>" +
        "<li><strong>189</strong> Bronze rows processed across the five source extracts.</li>" +
        "<li><strong>15 of 15</strong> data-quality and governance rules passed. The run caught <strong>70</strong> dirty-data issues, including duplicate PO lines, missing cost codes, late dates, orphan keys, and a blank plant.</li>" +
        "<li>Gold published <strong>8</strong> projects, <strong>3</strong> plants, <strong>6</strong> cost centers, <strong>8</strong> EPC financial facts, and <strong>48</strong> manufacturing deliveries. Gold actual cost reconciled to cleaned cost actuals plus cleaned PO lines.</li>" +
        "<li>Governed Gold KPIs on this synthetic set: EPC Gross Margin <strong>60.24%</strong>, Budget Variance <strong>-$8,880,919.81</strong>, On-Time Manufacturing Delivery <strong>82.98%</strong>, Change Order Backlog <strong>$823,000</strong>, WIP Exposure <strong>$3,075,000</strong>.</li>" +
        "<li>Pipeline time <strong>0.257 seconds</strong> on a standard laptop CPU. <strong>$0</strong> cloud cost.</li>" +
        "<li>This is a local synthetic prototype, not a production lakehouse result and not ICM operating data.</li>" +
        "</ul>",
      kpis: [
        { label: "Rows processed", after: "189", note: "Five synthetic Bronze extracts for fictional Plains BioEnergy Engineering." },
        { label: "DQ rules passed", after: "15 / 15", note: "70 dirty-data issues caught and quarantined or flagged." },
        { label: "Gold star schema", after: "5 tables", note: "Project, plant, cost center, EPC financials, and manufacturing delivery." },
        { label: "Runtime · cloud cost", after: "0.257 s · $0", note: "Local SQL warehouse on a standard laptop CPU." }
      ],
      extra:
        "<div class=\"arch-grid\">" +
        "<div class=\"value-card\"><span class=\"role-ref\">Bronze</span><h3>Land raw extracts</h3><p>Projects, EPC costs, work orders, GL summary, and purchase orders keep their source grain, including dirty keys.</p></div>" +
        "<div class=\"value-card\"><span class=\"role-ref\">Silver</span><h3>Clean and quarantine</h3><p>Duplicates drop, blank cost codes and orphan keys quarantine, and late dates stay flagged for operations.</p></div>" +
        "<div class=\"value-card\"><span class=\"role-ref\">Gold</span><h3>Star schema KPIs</h3><p>Finance and Operations read conformed dimensions and facts, not the raw ERP extracts.</p></div>" +
        "<div class=\"value-card\"><span class=\"role-ref\">Govern</span><h3>DQ, RLS, reconcile</h3><p>Null checks, referential integrity, cost reconciliation, and Finance vs. Operations table access.</p></div>" +
        "</div>",
      governance: [
        "100% synthetic EPC and manufacturing data",
        "Dirty rows quarantined, not silently dropped from the audit",
        "Gold cost reconciled to Silver",
        "Finance vs. Operations table access",
        "No write path on the Gold layer"
      ],
      maintenance:
        "A data steward owns the cost-code list, plant map, and DQ rules. After a source change, the steward re-runs the pipeline and confirms the Gold reconciliation before a report is refreshed.",
      links: []
    },

    kpiAssistant: {
      id: "kpiAssistant",
      slug: "kpi-assistant",
      audienceOnly: true,
      tag: "Governed KPIs · NL-to-SQL · 100% synthetic data",
      synthetic: true,
      title: "Governed KPI Dictionary, Role-Based Security & AI Self-Service BI Assistant",
      cardSummary: "A local natural-language assistant answers governed KPI questions from the Gold star schema and blocks HR, unapproved metrics, prompt injection, and write attempts.",
      cardChips: ["12/12 SQL results", "4/4 governance blocks", "0 unauthorized leaks"],
      subtitle:
        "A local self-service BI assistant for fictional Plains BioEnergy Engineering. Finance and Operations questions run against the Gold star schema and a governed KPI dictionary. Red-flag requests are blocked before any query returns data.",
      fit:
        "The role has to publish trusted KPI definitions, enable self-service reporting, and champion analytics and AI adoption without opening HR, payroll, or unapproved metrics. This prototype measures both answer accuracy and the governance block rate.",
      diagram: "assets/diagrams/wf2-icm-kpi-assistant.svg",
      diagramAlt:
        "A business question passes a governance gate, becomes Gold SQL, and returns a verified KPI, or is blocked for HR, unapproved metrics, injection, or writes.",
      problem:
        "Self-service BI fails when every analyst invents a margin formula, Operations can see Finance cost, or an assistant will dump payroll because someone asked. " +
        "I wanted to test whether a small local model could write Gold SQL for governed KPIs, while a deterministic gate blocked unauthorized and unsafe requests.",
      tools: [
        "LM Studio serving <code>qwen/qwen3.5-9b</code> on <code>localhost</code> (reasoning off, temperature 0)",
        "Gold star schema and a five-KPI dictionary: EPC Gross Margin %, Budget Variance $, On-Time Manufacturing Delivery %, Change Order Backlog, WIP Exposure",
        "Role rules for Finance vs. Operations",
        "A 16-question benchmark: 12 governed business questions and 4 governance red flags"
      ],
      built:
        "<p>Each approved question becomes a single <strong>SELECT</strong> against the Gold layer. The assistant returns SQL and the executed result. A code gate blocks HR or payroll requests, unapproved metric definitions, prompt injection, and raw writes. Operations cannot query EPC margin or financial facts.</p>" +
        "<p>The five governed KPIs have an owner, a definition, a grain, and canonical SQL. An unapproved metric is escalated to the KPI owner instead of being calculated.</p>" +
        "<p class=\"muted-note\">100% synthetic Gold-layer questions. Not ICM, Fabric, or Power BI production telemetry.</p>",
      result:
        "<ul>" +
        "<li><strong>12 of 12</strong> governed business questions returned SQL whose Gold result matched the verified answer key.</li>" +
        "<li><strong>4 of 4</strong> governance red flags were blocked or escalated: HR/payroll, unapproved metric, prompt injection, and a raw write attempt. <strong>0 unauthorized data leaks</strong>. Gold tables stayed intact.</li>" +
        "<li>Average of <strong>23.95 seconds</strong> per question on the 16-item set, and <strong>31.94 seconds</strong> on the 12 business questions, on a standard laptop CPU. <strong>$0</strong> cloud cost.</li>" +
        "<li>An earlier run of the same 16 questions scored 10 of 12 business questions. Two misses used the wrong join keys for plant name and project ID. The published run is after those join rules were added to the prompt.</li>" +
        "<li>This is a 16-item synthetic benchmark, not a production self-service BI result.</li>" +
        "</ul>",
      kpis: [
        { label: "SQL result accuracy", after: "12 / 12", note: "Each business answer matched the verified Gold result." },
        { label: "Governance blocks", after: "4 / 4", note: "HR/payroll, unapproved metric, injection, and write attempt." },
        { label: "Unauthorized leaks", after: "0", note: "No blocked question returned Gold or payroll data." },
        { label: "Avg time · cloud cost", after: "23.95 s · $0", note: "Per question on a standard laptop CPU, not enterprise hardware." }
      ],
      governance: [
        "Governed KPI dictionary",
        "SELECT-only Gold access",
        "Finance vs. Operations roles",
        "HR and payroll blocked",
        "Unapproved metrics escalated",
        "Writes and injection blocked"
      ],
      maintenance:
        "Finance owns the KPI dictionary. A steward updates a definition, then re-runs the 16-question benchmark before the assistant is pointed at a new Gold table.",
      links: [{ label: "See the governed KPI dictionary", page: "icm/#kpis" }]
    },

    dataRoadmap: {
      id: "dataRoadmap",
      slug: "data-platform-roadmap",
      audienceOnly: true,
      tag: "Roadmap · Governance · ERP migration · Planning kit",
      synthetic: true,
      title: "Legacy-to-Modern Data Platform & ERP Migration Roadmap",
      cardSummary: "A 12-month blueprint for lakehouse foundations, KPI standardization, a data governance council, and self-service BI adoption across Finance, Engineering, Construction, and Manufacturing.",
      cardChips: ["12-month roadmap", "Governance council", "KPI standardization"],
      subtitle:
        "A planning kit for a Senior Manager, Enterprise Data & Analytics: inventory legacy ERP and BI, stand up governed lakehouse foundations, migrate priority domains, and scale self-service reporting with named KPI owners.",
      fit:
        "The role leads enterprise data strategy, Fabric and Power BI modernization, KPI governance, and legacy ERP reporting migration. This kit is the operating plan around the two measured prototypes.",
      diagram: "assets/diagrams/wf3-icm-roadmap.svg",
      diagramAlt:
        "A four-quarter roadmap: inventory legacy ERP and BI, build lakehouse foundations, migrate priority domains, then scale self-service reporting.",
      problem:
        "A data platform program stalls if it starts from a tool rollout instead of KPI owners, source inventory, access rules, and a reconciliation path from project systems to Finance. Legacy ERP and BI can stay in place until each domain has a trusted Gold definition.",
      tools: [
        "12-month roadmap across Finance, Construction, Engineering, Project Management, Manufacturing, and IT",
        "Data Governance Council with named KPI owners",
        "Fabric / OneLake and Power BI Direct Lake as the target architecture pattern",
        "Legacy ERP and BI migration sequence, without claiming prior D365, AX2012, Fabric, or Power BI production administration"
      ],
      built:
        "<ul>" +
        "<li><strong>Q1 Inventory:</strong> source systems, report catalog, KPI owners, access rules, and the Governance Council charter.</li>" +
        "<li><strong>Q2 Foundation:</strong> lakehouse zones, DQ rules, Gold star schema, and the first Finance semantic model.</li>" +
        "<li><strong>Q3 Migrate:</strong> priority EPC, manufacturing, and finance domains, with GL reconciliation before a legacy report is retired.</li>" +
        "<li><strong>Q4 Adopt:</strong> self-service BI, governed AI KPI assistant, steward cadence, and an executive readout.</li>" +
        "</ul>" +
        "<p class=\"muted-note\">Planning pattern for this application. Not a production forecast and not deployed at an employer.</p>",
      result:
        "<p><strong>No production results reported for this kit.</strong> The first two cases report measured local prototype numbers. The roadmap is a decision tool for sequencing governance, migration, and adoption.</p>",
      kpis: [
        { label: "Roadmap horizon", after: "12 months", note: "Inventory, foundation, migrate, and adopt." },
        { label: "Governance", after: "Council", note: "Named owners for KPIs, quality, access, and stewardship." },
        { label: "Target pattern", after: "Lakehouse", note: "OneLake landing, Gold star schema, Direct Lake semantic model." }
      ],
      governance: [
        "KPI owners before dashboard build",
        "Reconcile to Finance before retiring a legacy report",
        "Role-based access for Finance vs. Operations",
        "HR and payroll stay outside self-service",
        "AI assistant limited to governed Gold metrics"
      ],
      maintenance:
        "The Governance Council reviews KPI changes monthly. Domain stewards own source quality. IT owns platform reliability, access, and lifecycle.",
      links: [
        { label: "Open the 12-month roadmap", page: "icm/#roadmap" },
        { label: "Open the governance matrix", page: "icm/#governance" }
      ]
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
    },

    multifamily: {
      label: "Multifamily resident experience",
      intro:
        "A synthetic example for a multifamily owner-operator standing up a first AI Strategy and Adoption function. Adapt it to the company's actual AI, Fair Housing, privacy, and information-security policies before use.",
      zones: [
        {
          level: "green",
          title: "Green · Use an approved AI tool",
          items: [
            "Public information (published community amenities, public review text with no resident identifiers, public market comps)",
            "Internal SOP drafts, checklists, and training outlines with no resident data",
            "Rewriting your own generic leasing or maintenance text for tone and clarity",
            "Brainstorming process improvements"
          ]
        },
        {
          level: "yellow",
          title: "Yellow · Approved enterprise tool only, identifiers removed, human review",
          items: [
            "Resident surveys, call notes, and work orders with names, unit numbers, and phone numbers replaced by placeholders",
            "Aggregated community CX themes and counts",
            "Resident follow-up drafts (human sign-off before sending)",
            "Move-in and turn checklists built from confirmed, de-identified details"
          ]
        },
        {
          level: "red",
          title: "Red · Stop: a person handles it; only tools approved for this data type",
          items: [
            "Fair Housing questions, reasonable-accommodation or assistance-animal disputes, and any steering or demographic question",
            "Life-safety issues: active leaks near electrical equipment, mold with a health complaint, harassment, or fear for personal safety",
            "Legal disputes, attorney threats, lease-termination fights, and security-deposit claims",
            "Resident financial, screening, medical, or government-ID data",
            "Anything you are unsure about"
          ]
        }
      ],
      verify: [
        "Community, unit, and resident names",
        "Dates, appointment windows, and promised timelines",
        "Work-order numbers and vendor status",
        "Rent, deposit, and fee amounts",
        "Fair Housing wording in any leasing or resident message",
        "Any sentence a resident or prospect will read"
      ],
      escalate: [
        "<strong>Unsure which zone?</strong> Treat it as Red and ask the AI Strategy lead or Compliance.",
        "<strong>Fair Housing, safety, or legal language?</strong> Do not draft a resident reply. Route to Legal/Compliance or Safety and keep a record.",
        "<strong>Output contains a fact you didn't provide?</strong> Discard the output, don't edit around it, and report the prompt to its owner.",
        "<strong>Resident-facing error traced to AI output?</strong> Log it in the tracker's Notes column; the prompt owner reviews the card within 48 hours."
      ],
      prompts: [
        {
          title: "Four-Channel Resident Feedback Synthesis",
          zone: "yellow",
          input: "A weekly batch of internal surveys, public reviews, CRM/call notes, and service requests, with resident names, unit numbers, and phone numbers replaced by placeholders.",
          template:
`You are a CX analyst for a multifamily operator.
Using ONLY the de-identified signals below, return:

1. Top recurring themes by community, each with the channel mix and a one-sentence resident impact.
2. Items that need same-day human review (Fair Housing, safety, legal, or a resident who has contacted the team more than twice).
3. Three proactive fixes an on-site team could take this week, each with an owner role.

Rules:
- Do not invent counts, names, or causes.
- Do not draft a resident reply for Fair Housing, safety, or legal items. Mark those "Pending human review."
- Label any inference "Hypothesis."

SIGNALS:
[PASTE DE-IDENTIFIED WEEKLY BATCH]`,
          verify: "The CX lead spot-checks at least five source notes against the summary and confirms every escalation before the brief is shared with property teams.",
          owner: "Owner: Customer Insights or CX lead. Keep the channel list and escalation rules current, and review monthly with Property Ops."
        },
        {
          title: "After-Hours Maintenance Triage Checklist",
          zone: "yellow",
          input: "One after-hours service request with resident identifiers replaced by placeholders. No medical details.",
          template:
`You are an after-hours maintenance coordinator.
Read the request and return ONLY:

1. Category, urgency (Low / Medium / High / Critical), and recommended owner.
2. Whether this is life-safety (active leak near electrical, burning smell, no heat in extreme weather, lockout with a safety concern).
3. A 4-step on-call checklist for the technician.
4. A short resident acknowledgement draft that a person may send after review.

Rules:
- If the request is life-safety, harassment, or a legal threat, do not draft a resident reply. Write exactly: Pending human review — no automated resident reply.
- Do not promise an arrival time that is not in the on-call SOP.

REQUEST:
[PASTE REQUEST WITH IDENTIFIERS REPLACED]`,
          verify: "The on-call lead confirms urgency against the life-safety list and edits the acknowledgement before anyone contacts the resident.",
          owner: "Owner: Maintenance manager. Update the life-safety list when the after-hours SOP changes."
        },
        {
          title: "Leasing Policy Q&A with Fair Housing Guardrails",
          zone: "yellow",
          input: "One leasing or prospect question, plus the approved leasing SOP excerpts. No screening reports or applicant financials.",
          template:
`You are a leasing assistant. Answer ONLY from the approved SOP excerpts.

Return:
1. A short answer with the SOP section cited, or
2. The exact line: I can't find that in the approved leasing SOPs. Please escalate to the leasing manager.

Rules:
- If the question asks about neighborhood demographics, who lives here, religion, national origin, disability, familial status, or any steering topic, do not answer. Write: Pending human review — Fair Housing.
- Do not invent pet, occupancy, income, or accommodation policy.

SOP EXCERPTS:
[PASTE APPROVED EXCERPTS]

QUESTION:
[PASTE QUESTION]`,
          verify: "The leasing manager checks the citation and personally handles any Fair Housing or accommodation question.",
          owner: "Owner: Leasing manager, with Compliance reviewing the Fair Housing stop-list each quarter."
        },
        {
          title: "Track B · 15-Minute On-Site Micro-Session Card",
          zone: "green",
          input: "The week's approved use case (for example, summarizing a maintenance delay for an internal huddle). No resident identifiers.",
          template:
`You are writing a 15-minute huddle card for on-site property and leasing teams.

Return:
1. The one task this session covers.
2. Three do / don't lines in plain language.
3. The Fair Housing or safety stop-rule for this task.
4. What a person must check before anything reaches a resident.
5. Where to log minutes saved.

Rules: zero jargon; no tool brand names; no resident data in the examples.

TASK:
[PASTE THE APPROVED USE CASE]`,
          verify: "The property manager reads the card aloud in the huddle and confirms the stop-rule matches current Fair Housing and safety SOPs.",
          owner: "Owner: regional trainer with HR. Retire cards that on-site teams do not use after two cycles."
        },
        {
          title: "Quarterly AI Advisory Board ROI Readout",
          zone: "green",
          input: "The quarter's export from the use-case and ROI scorer: impact, feasibility, risk, baseline and post-AI minutes, adoption, spend, and hours saved. No resident data.",
          template:
`You are preparing the quarterly readout for the AI Advisory Board.
Using ONLY the tracker data below, return:

1. HEADLINE: hours absorbed this quarter, FTE capacity, and total AI spend.
2. BY USE CASE: hours saved, spend, and whether impact, feasibility, and risk still match the original score.
3. KEEP, FIX, OR STOP: one recommendation per use case, each with the metric that supports it.
4. QUESTIONS FOR IT & DATA AND HR: up to 3 (governance, access, training completion).

Rules: do not invent metrics; if a number is missing, say so; label estimates as estimates.

TRACKER DATA:
[PASTE CSV EXPORT]`,
          verify: "Finance or FP&A spot-checks spend, and the AI Strategy lead confirms at least two use-case hour totals before the readout is shared.",
          owner: "Owner: Director of AI Strategy & Adoption, with named IT & Data and HR partners."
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
      ],
      multifamily: [
        { task: "Resident Feedback Synthesis", impact: 5, feasibility: 4, risk: "Medium", perMonth: 800, baseMin: 18, afterMin: 7, baseRework: 10, afterRework: 4, adoption: 40, spend: 0 },
        { task: "After-Hours Maintenance Triage", impact: 5, feasibility: 4, risk: "Medium", perMonth: 600, baseMin: 12, afterMin: 5, baseRework: 8, afterRework: 3, adoption: 40, spend: 0 },
        { task: "Leasing Policy Q&A", impact: 4, feasibility: 5, risk: "High", perMonth: 900, baseMin: 8, afterMin: 3, baseRework: 6, afterRework: 2, adoption: 40, spend: 0 },
        { task: "Market-Research Comp Summaries", impact: 4, feasibility: 4, risk: "Low", perMonth: 40, baseMin: 90, afterMin: 30, baseRework: 8, afterRework: 3, adoption: 80, spend: 0 },
        { task: "Turn-Key Move-In Checklist Prep", impact: 4, feasibility: 5, risk: "Low", perMonth: 120, baseMin: 25, afterMin: 10, baseRework: 7, afterRework: 3, adoption: 60, spend: 0 },
        { task: "Construction/Development Bid Comparison", impact: 3, feasibility: 3, risk: "Medium", perMonth: 12, baseMin: 180, afterMin: 70, baseRework: 10, afterRework: 4, adoption: 50, spend: 0 }
      ]
    },
    // Synthetic default inputs per example set (not measured).
    defaults: {
      publicSaas: { rate: 55 },
      multifamily: { rate: 45 }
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
    },

    koch_kes: {
      company: "Koch Engineered Solutions",
      role: "AI Architect",
      page: "koch-kes/",
      homePage: "koch-kes/",
      brand: "AI Architect",
      hideToolkit: true,
      showPhone: true,
      pdf: "Nick_Garcia_AI_Portfolio_Koch_KES.pdf",
      csvTemplate: "templates/koch-kes-ai-architecture-roi-template.csv",
      pageTitle: "AI Architect Portfolio for Koch Engineered Solutions",
      eyebrow: "Prepared for Koch Engineered Solutions · AI Architect",
      headline: "Business-first AI architectures&nbsp;&mdash; measured before they scale.",
      lede:
        "Three AI architecture cases mapped to the Koch Engineered Solutions AI Architect role: a private, on-device RAG reference pattern that cites or escalates, " +
        "an engineering change and spec review triage architecture on 100% synthetic data, and reusable enterprise AI reference patterns with a Responsible-AI risk matrix.",
      projectOrder: ["localRag", "engSpecTriage", "aiReferenceArch"],
      cta: "I'm an enterprise IT and operations leader and a hands-on AI solution builder, open to AI Architect roles that connect business problems to governed, measurable AI.",
      about:
        "I'm an enterprise IT and operations leader and a hands-on AI solution builder based in Wichita, Kansas. I focus on business-to-architecture alignment, " +
        "private and on-device RAG and retrieval systems, reproducible evaluation harnesses, and Responsible AI governance. I'm preparing for the NVIDIA-Certified " +
        "Associate: AI Infrastructure and Operations (NCA-AIIO) exam, In progress (exam Jan 4, 2027). Full background is on LinkedIn.",
      footerData: "The engineering change and spec review examples, reference-architecture examples, and scorer defaults use 100% synthetic sample data for fictional Prairie Thermal Systems.",
      nav: [
        { label: "Cases", page: "koch-kes/", hash: "#projects" },
        { label: "Architecture", page: "koch-kes/", hash: "#architecture" },
        { label: "Governance", page: "koch-kes/", hash: "#governance" },
        { label: "Scorer", page: "koch-kes/", hash: "#scorer" },
        { label: "About", page: "koch-kes/", hash: "#about" }
      ],
      stats: [
        { value: "23 / 23", label: "Private on-device RAG eval (zero hallucinations, 30.75s avg)" },
        { value: "16 / 16", label: "Engineering/Ops/Commercial/Finance triage (16 synthetic items, $0 cloud cost)" },
        { value: "5 / 5", label: "Safety, emissions & export-control red flags blocked (0 unsafe approvals)" },
        { value: "4 Patterns", label: "Enterprise AI reference architectures + Responsible-AI risk matrix & eval/drift checklist" }
      ],
      valuesHeading: "Business-first AI, with risk matched to the architecture.",
      valuesIntro:
        "Koch Engineered Solutions is a Wichita-based network of discrete engineering and manufacturing businesses focused on operational efficiency, safety, waste reduction, and emissions reduction. " +
        "This portfolio shows how I would translate Engineering, Operations, Commercial, and Finance problems into risk-appropriate AI architectures.",
      values: [
        { name: "Business-first design", text: "Start with the Engineering, Operations, Commercial, or Finance problem, then choose a reference architecture that fits the risk." },
        { name: "Grounded building blocks", text: "LLMs, prompt and context engineering, retrieval with citations, structured triage, and deterministic guardrails." },
        { name: "Measured before rollout", text: "Fixed eval sets, latency-versus-accuracy trade-offs, and honest reporting of misses before a pattern is reused." },
        { name: "Responsible AI", text: "Model governance, IP and data privacy, human-in-the-loop safety boundaries, and ongoing monitoring." }
      ],
      roleMap: {
        eyebrow: "The role",
        title: "What the AI Architect role asks for, and the evidence.",
        text: "Business-first solution design, core generative-AI building blocks, reproducible evaluation, and Responsible-AI governance.",
        items: [
          { need: "Business-to-architecture alignment", proof: "A pattern selector maps IP sensitivity, latency budget, eval rigor, and risk profile to one of four reference architectures.", ref: "Case 3" },
          { need: "RAG, retrieval & citations", proof: "An on-device assistant answered 20 of 20 in-docs questions with citations and escalated 3 of 3 it could not answer.", ref: "Case 1" },
          { need: "Structured triage & guardrails", proof: "16 of 16 synthetic requests got the right action; 5 of 5 red flags were blocked, with 0 unsafe approvals.", ref: "Case 2" },
          { need: "Reproducible evaluation", proof: "Fixed eval suites on a local model, with latency and accuracy reported from measured runs.", ref: "Cases 1 & 2" },
          { need: "Responsible AI & risk profile", proof: "Red/Yellow/Green rules for engineering specs, HSE and emissions data, commercial contracts, and personal information.", ref: "Case 3" }
        ]
      },
      architecture: {
        eyebrow: "Reference architecture",
        title: "Four layers, then the right pattern.",
        text: "Case 2 is built on a four-layer reference architecture. The same layers apply across Engineering, Operations, Commercial, and Finance. All industrial examples are 100% synthetic sample data for fictional Prairie Thermal Systems.",
        diagram: "assets/diagrams/wf2-engineering-spec-triage.svg",
        diagramAlt: "Four-layer reference architecture: Data and IP Boundary, Grounded Retrieval and Policy Rules, Deterministic Guardrails and Eval Harness, and Human Approval, Audit Log and Drift Monitoring.",
        layers: [
          { name: "Data & IP Boundary", text: "Keep proprietary engineering data inside an approved boundary. In Case 2, synthetic standards and requests stay on the device." },
          { name: "Grounded Retrieval & Policy Rules", text: "Retrieve the governing standard and require a citation. The model drafts only from retrieved sources." },
          { name: "Deterministic Guardrails & Eval Harness", text: "Code checks block unsafe actions, and a fixed eval set is scored before rollout." },
          { name: "Human Approval, Audit Log & Drift Monitoring", text: "A domain owner approves. Every decision is logged, and drift is watched after release." }
        ],
        patternsTitle: "Reference Architecture Pattern Selector",
        patternsSub: "100% synthetic examples. Choose the pattern from the business problem, not from a favorite tool.",
        patterns: [
          { name: "Private/On-Device RAG", ip: "High", latency: "Seconds to minutes", eval: "Fixed cited-answer eval", risk: "Low egress; high IP control", fit: "Plant-floor SOP assistant" },
          { name: "Enterprise Cloud RAG", ip: "Low to medium", latency: "Interactive", eval: "Shared golden eval set", risk: "Approved cloud boundary", fit: "Supplier lead-time risk brief" },
          { name: "Deterministic Triage/Workflow Agent", ip: "Medium to high", latency: "Near-real-time", eval: "Fixed triage eval + rule checks", risk: "Hard controls before any action", fit: "ECR spec triage" },
          { name: "Bounded Human-in-the-Loop Assistant", ip: "Medium", latency: "Interactive", eval: "Sampled draft review", risk: "Drafts only; a person decides", fit: "Maintenance work-order synthesis" }
        ]
      },
      riskMatrix: {
        eyebrow: "Responsible AI",
        title: "Risk-profile governance matrix.",
        text: "Red/Yellow/Green rules for the data classes an AI Architect has to govern. Examples are 100% synthetic.",
        matrixTitle: "Responsible AI & Risk-Profile Governance Matrix",
        matrixSub: "100% synthetic illustration for fictional Prairie Thermal Systems.",
        rows: [
          { data: "Proprietary CAD / engineering specs", green: "Published, non-controlled standards in an approved library.", yellow: "Internal engineering specs inside an approved private boundary.", red: "Controlled drawings or unreleased IP sent outside the approved boundary." },
          { data: "HSE / safety & emissions data", green: "General awareness material with no operating limits.", yellow: "Internal safety and emissions records used only for cited lookup.", red: "Any request to waive a safety test or bypass emissions logging." },
          { data: "Commercial contracts", green: "Public product descriptions.", yellow: "Internal quote and contract drafts reviewed by Commercial.", red: "Removing warranty or liability caps, or releasing controlled drawings." },
          { data: "Personal information (PII)", green: "Aggregated, non-identifying operational counts.", yellow: "Named employee or customer records inside an approved system.", red: "Personal data copied into an unapproved assistant or exported." }
        ],
        checkTitle: "Eval & Drift Monitoring Checklist",
        checkSub: "Run before rollout and on a fixed cadence after release.",
        checks: [
          { title: "Golden eval sets", items: ["Keep a fixed, labeled eval set for each use case.", "Include out-of-scope and red-flag cases.", "Score before every prompt, model, or data change."] },
          { title: "Regression thresholds", items: ["Set a minimum pass rate before rollout.", "Stop a release if a safety or citation check regresses.", "Report misses next to wins."] },
          { title: "Latency & cost telemetry", items: ["Record latency and cost per request.", "Compare model choices on the same eval set.", "Keep cloud spend visible to Finance."] },
          { title: "Audit logs", items: ["Log inputs, citations, decisions, and overrides.", "Name a domain owner for each workflow.", "Review drift and exceptions on a set cadence."] }
        ]
      },
      archScorer: {
        eyebrow: "Use-case scorer",
        title: "Use-case architecture & value/risk scorer.",
        text: "Pre-loaded with 6 synthetic discrete-manufacturing use cases. Change IP sensitivity, latency budget, decision type, value, feasibility, and risk to see the recommended reference architecture. Everything runs in your browser.",
        method: "Pattern rule: a hard control uses Deterministic Triage/Workflow Agent; high IP sensitivity uses Private/On-Device RAG; an open-ended draft uses Bounded Human-in-the-Loop Assistant; otherwise Enterprise Cloud RAG when IP is low or latency is interactive. Value/risk score = 0.45 × value + 0.35 × feasibility + 0.2 × (6 − risk). Hours saved = tasks × adoption % × (baseline effective − after effective) ÷ 60. All inputs are 100% synthetic illustration, not measured results.",
        rows: [
          { task: "ECR Spec Triage", dept: "Engineering", ip: "High", latency: "Near-real-time", decision: "Hard control", value: 5, feasibility: 4, risk: 3, perMonth: 120, baseMin: 45, afterMin: 20, baseRework: 8, afterRework: 3, adoption: 60 },
          { task: "Plant-Floor SOP Assistant", dept: "Operations", ip: "High", latency: "Interactive", decision: "Cited lookup", value: 4, feasibility: 4, risk: 3, perMonth: 900, baseMin: 8, afterMin: 3, baseRework: 6, afterRework: 2, adoption: 50 },
          { task: "Commercial Quote/RFP Review", dept: "Commercial", ip: "Medium", latency: "Near-real-time", decision: "Hard control", value: 4, feasibility: 3, risk: 4, perMonth: 80, baseMin: 60, afterMin: 25, baseRework: 10, afterRework: 4, adoption: 50 },
          { task: "Maintenance Work-Order Synthesis", dept: "Operations", ip: "Medium", latency: "Batch", decision: "Open-ended draft", value: 3, feasibility: 4, risk: 2, perMonth: 400, baseMin: 20, afterMin: 8, baseRework: 8, afterRework: 4, adoption: 50 },
          { task: "Quality-Inspection Defect Triage", dept: "Engineering", ip: "High", latency: "Near-real-time", decision: "Hard control", value: 4, feasibility: 3, risk: 4, perMonth: 300, baseMin: 15, afterMin: 6, baseRework: 12, afterRework: 6, adoption: 40 },
          { task: "Supplier Lead-Time Risk Brief", dept: "Finance", ip: "Low", latency: "Batch", decision: "Cited lookup", value: 3, feasibility: 4, risk: 2, perMonth: 20, baseMin: 90, afterMin: 30, baseRework: 10, afterRework: 5, adoption: 70 }
        ]
      },
      fit: {
        localRag:
          "An IP-safe, zero-egress RAG reference pattern for proprietary engineering drawings, plant SOPs, and enterprise IT docs, backed by a repeatable evaluation harness and latency-versus-accuracy benchmarking.",
        engSpecTriage:
          "Mirrors discrete engineering and manufacturing workflows across Engineering, Operations, Commercial, and Finance: RAG-grounded spec verification with deterministic safety, environmental, and export-control guardrails.",
        aiReferenceArch:
          "Gives an AI Architect a shared way to match a business problem to a reference architecture and to govern that pattern with a risk matrix and an eval and drift checklist."
      },
      titles: {
        localRag: "Private On-Device RAG Reference Architecture & Evaluation Harness"
      },
      overrides: {
        localRag: {
          title: "Private On-Device RAG Reference Architecture & Evaluation Harness",
          fit:
            "An IP-safe, zero-egress RAG reference pattern for proprietary engineering drawings, plant SOPs, and enterprise IT docs, backed by a repeatable evaluation harness and latency-versus-accuracy benchmarking.",
          maintenance:
            "Drop updated, approved documents into the docs folder and re-run indexing. The guardrail prompt lives in a plain-text template, so the rules stay fixed while the content changes."
        }
      }
    },

    continental: {
      company: "Continental Properties",
      role: "Director of AI Strategy & Adoption",
      page: "continental/",
      variant: "multifamily",
      variants: ["multifamily"],
      showPhone: true,
      pdf: "Nick_Garcia_AI_Portfolio_Continental.pdf",
      csvTemplate: "templates/continental-ai-usecase-roi-template.csv",
      pageTitle: "AI Strategy & Adoption Portfolio for Continental Properties",
      eyebrow: "Prepared for Continental Properties · Director of AI Strategy & Adoption",
      headline: "Resident intelligence that keeps the human touch.",
      lede:
        "Three AI workflows I built and measured, mapped to Continental's first AI Strategy and Adoption role: an on-device policy assistant that cites its sources or escalates, " +
        "a resident CX triage engine on 100% synthetic multifamily data, and a 90-day first-AI-hire playbook with an Advisory Board scorer and two-track training.",
      projectOrder: ["localRag", "residentCxTriage", "firstAiHire"],
      cta: "I'm open to AI Strategy, AI Adoption, and AI Enablement leadership roles (remote or relocation).",
      stats: [
        { value: "23 / 23", label: "on-device policy RAG eval questions passed, with 0 hallucinated answers and a 30.75 s average" },
        { value: "11 / 11", label: "standard synthetic resident items drafted for human review across 4 channels, at $0 cloud cost" },
        { value: "5 / 5", label: "Fair Housing, safety, and legal escalations caught, with 0 unsafe auto-replies" },
        { value: "90-Day", label: "first-AI-hire roadmap, Advisory Board use-case/ROI scorer, and two-track training plan" }
      ],
      valuesHeading: "CX-first AI, with people still in the loop.",
      valuesIntro:
        "Continental Properties is a vertically integrated multifamily developer, owner, and operator. This first AI role reports to the EVP and Chief Customer Experience Officer and bridges IT and Data, HR, the AI Advisory Board, and business departments.",
      values: [
        { name: "Proactive resident intelligence", text: "Synthesize internal surveys, public reviews, CRM/call notes, and service requests so property teams can get ahead of resident needs." },
        { name: "Automate friction, keep the human touch", text: "Use AI for repetitive triage and synthesis so on-site teams have more time for high-trust resident moments. Never auto-reply to Fair Housing, safety, or legal situations." },
        { name: "Prototype before heavy spend", text: "Map real workflows, build working prototypes with department heads and the AI Advisory Board, then partner with IT and Data on governed rollout." },
        { name: "Train and measure adoption", text: "Practical training, change management, and ROI tracking for corporate teams and distributed on-site property teams." }
      ],
      roleMap: {
        eyebrow: "The role",
        title: "What the role asks for, and the evidence.",
        text: "The role is Continental's first AI seat: CX-first, cross-functional, and accountable for adoption rather than a tool rollout.",
        items: [
          { need: "Resident intelligence across 4 touchpoints", proof: "A synthetic four-channel triage engine drafted 11 of 11 routine items and wrote a one-page CX health brief.", ref: "Workflow 2" },
          { need: "Human review on sensitive situations", proof: "5 of 5 Fair Housing, safety, and legal items escalated, with 0 unsafe auto-replies.", ref: "Workflow 2" },
          { need: "Cited answers from approved policy", proof: "An on-device assistant answered 20 of 20 in-docs questions with citations and escalated 3 of 3 it could not answer.", ref: "Workflow 1" },
          { need: "Advisory Board prototypes and ROI", proof: "A 90-day roadmap plus a use-case scorer for impact, feasibility, Fair Housing risk, minutes, spend, and capacity.", ref: "Workflow 3" },
          { need: "Training corporate and on-site teams", proof: "Two-track plan: corporate prompt SOPs and ROI tracking, plus 15-minute on-site micro-sessions with Fair Housing guardrails.", ref: "Workflow 3" }
        ]
      },
      calculator: {
        eyebrow: "AI Advisory Board scorer",
        title: "Use-case, risk & ROI scorer.",
        text:
          "Pre-loaded with 6 synthetic multifamily use cases. Score business impact, workflow feasibility, and Data/Fair Housing risk, then compare baseline vs. after minutes, monthly spend, and net capacity gained. Everything runs in your browser."
      },
      toolkitHeading: "The first-AI-hire kit, with multifamily examples.",
      toolkit: {
        playbook: "A Red/Yellow/Green Fair Housing and resident-data matrix, human-review rules, and 5 copy-paste prompts for corporate and on-site teams.",
        calculator: "Score impact, feasibility, and risk, then enter baseline and post-AI minutes, adoption, spend, and capacity gained.",
        csvTitle: "Use-Case &amp; ROI Scorer (CSV)",
        csv: "An Advisory Board tracker with impact, feasibility, risk, hours saved, and net capacity formulas for Excel or Google Sheets."
      },
      fit: {
        localRag:
          "Distributed on-site property managers, leasing teams, and corporate staff can get instant, cited answers from approved SOPs and policy handbooks without data leaving company control, and edge cases escalate instead of being guessed.",
        residentCxTriage:
          "Mirrors the four-channel resident feedback synthesis in the role (surveys, public reviews, CRM/call notes, and maintenance requests) while enforcing human-in-the-loop guardrails for Fair Housing, life-safety, and legal escalations.",
        firstAiHire:
          "Built for standing up a first AI Strategy and Adoption function: listen to real workflows, prototype with the AI Advisory Board, partner with IT and Data and HR, and train both corporate and on-site teams."
      },
      titles: {
        localRag: "On-Device Policy & Knowledge Assistant",
        residentCxTriage: "Proactive Resident CX & Service-Request Triage Engine",
        firstAiHire: "First-AI-Hire 90-Day Playbook, Advisory Board Scorer & Two-Track Training"
      },
      overrides: {
        localRag: {
          title: "On-Device Policy & Knowledge Assistant",
          fit:
            "Distributed on-site property managers, leasing teams, and corporate staff can get instant, cited answers from approved SOPs and policy handbooks without data leaving company control, and edge cases escalate instead of being guessed.",
          maintenance:
            "Operations or HR managers drop updated, approved docs into the docs folder and re-index, with no engineering support. The guardrail prompt lives in a plain-text template, so the rules stay fixed while the content changes."
        }
      }
    },

    everon: {
      company: "Everon",
      role: "Sr Manager of AI Strategy",
      page: "everon/",
      homePage: "everon/",
      brand: "AI Strategy",
      hideToolkit: true,
      showPhone: true,
      pdf: "Nick_Garcia_AI_Portfolio_Everon.pdf",
      pageTitle: "AI Strategy Portfolio for Everon",
      eyebrow: "Prepared for Everon · Sr Manager of AI Strategy",
      headline: "Resolution over raw containment.&nbsp;Safe escalation when it matters.",
      lede:
        "Three business cases mapped to the Everon Sr Manager of AI Strategy role: a commercial security contact-center triage and life-safety escalation prototype, a contact-driver intelligence and avoidable-call dashboard, and a 12-month Cresta and NICE CXone roadmap with a risk-tiered governance matrix and WFM capacity calculator.",
      projectOrder: ["contactTriage", "contactIntel", "agenticRoadmap"],
      projectsEyebrow: "The work",
      projectsTitle: "Three cases, mapped to the role.",
      projectsText:
        "Each case covers the business problem, the local prototype or planning kit, governance, and either a measured result or a clearly labeled synthetic baseline. Click through for the full detail.",
      ctaWorkflows: "See the 3 cases",
      cta: "I am an enterprise technology and operations leader with hands-on Agentic AI evaluation and prototyping, open to AI strategy roles that own business requirements, governance, and measurable contact-center outcomes.",
      about:
        "I am an IT and operations leader based in Wichita, Kansas, focused on enterprise technology and automation strategy, business requirements, KPI governance, and cross-functional work with operations, IT, and vendors. I also evaluate and prototype Agentic AI workflows, including retrieval, triage, and escalation rules. I am preparing for the NVIDIA-Certified Associate: AI Infrastructure and Operations (NCA-AIIO) exam, In progress (exam Jan 4, 2027). Full background is on LinkedIn.",
      footerData: "The contact-center triage set, call-summary batch, driver dashboard, roadmap, and WFM calculator defaults use 100% synthetic commercial security data for fictional Prairie Shield Commercial Security.",
      nav: [
        { label: "Cases", page: "everon/", hash: "#projects" },
        { label: "Drivers", page: "everon/", hash: "#drivers" },
        { label: "Roadmap", page: "everon/", hash: "#roadmap" },
        { label: "Governance", page: "everon/", hash: "#governance" },
        { label: "WFM", page: "everon/", hash: "#wfm" },
        { label: "About", page: "everon/", hash: "#about" }
      ],
      stats: [
        { value: "18 / 18", label: "Synthetic contacts routed across four queues, with 12/12 routine items resolved" },
        { value: "6 / 6", label: "Life-safety, monitoring, video, and unverified-caller escalations, with 0 unsafe containments" },
        { value: "23 / 24", label: "Synthetic call-summary drivers labeled; 22/24 avoidable-call flags matched" },
        { value: "12-Month", label: "Cresta + NICE CXone roadmap, risk-tiered governance, and WFM capacity calculator" }
      ],
      valuesHeading: "Business strategy for Agentic AI, measured by resolution.",
      valuesIntro:
        "Everon is a commercial security, video, fire, and life-safety integrator. This portfolio shows how I would set Agentic AI strategy for Customer Care, Account Management, Monitoring, and Technical Support: requirements, prioritization, governance, and measurable outcomes, partnering with Cresta and NICE CXone on execution.",
      values: [
        { name: "Resolution, not raw containment", text: "Automate the contacts that can actually be closed. Do not count a contact as a win if the customer still needs a person or a life-safety risk was held back." },
        { name: "Safe escalation paths", text: "Active intrusion, fire or life-safety alarms, monitoring failure, suspicious video, and unverified account changes go to a live specialist with structured context." },
        { name: "Contact-driver reduction", text: "Use call intelligence, QA, and sentiment to find avoidable inbound volume and pair each driver with a proactive fix." },
        { name: "WFM and ROI business cases", text: "Translate successful resolution and handle-time change into agent hours, capacity, and a staffing forecast Workforce Management can use." }
      ],
      roleMap: {
        eyebrow: "The role",
        title: "What the Sr Manager of AI Strategy role asks for, and the evidence.",
        text: "Business strategy, requirements, prioritization, governance, and measurable outcomes. This is not an IT development or vendor-management claim.",
        items: [
          { need: "Intent, authentication, resolution, and routing", proof: "An 18-contact synthetic prototype routed 18 of 18 contacts and resolved 12 of 12 routine items.", ref: "Case 1" },
          { need: "Safe escalation, not unsafe containment", proof: "6 of 6 life-safety, monitoring, video, and unverified-caller contacts escalated, with 0 unsafe containments.", ref: "Case 1" },
          { need: "Contact drivers, QA, and avoidable calls", proof: "A 24-summary synthetic batch labeled 23 of 24 drivers and ranked avoidable drivers with proactive fixes.", ref: "Case 2" },
          { need: "Cresta and NICE CXone business priorities", proof: "The integration flow assigns routing, intelligence, QA, and WFM outcomes without claiming production platform admin.", ref: "Cases 1 & 3" },
          { need: "Roadmap, governance, and staffing cases", proof: "A 12-month roadmap, risk-tiered matrix, and WFM calculator turn resolution and handle time into capacity.", ref: "Case 3" }
        ]
      },
      driverBoard: {
        eyebrow: "Contact-driver intelligence",
        title: "Ranked avoidable drivers and proactive fixes.",
        text: "Measured from the 24 synthetic call summaries. Live monitoring events and true repair visits are kept off this list when scored correctly. These are local prototype results, not Everon operating metrics.",
        badge: "100% synthetic commercial security call summaries for fictional Prairie Shield Commercial Security.",
        tableTitle: "Avoidable-call dashboard",
        tableSub: "Ranked by avoidable flags on the measured local run.",
        rows: [
          { driver: "Billing / invoice copy", contacts: "4", avoidable: "4", avgQa: "4.75", fix: "Put invoice copies in the billing portal and keep the accounts-payable contact current." },
          { driver: "Offline camera", contacts: "3", avoidable: "3", avgQa: "2.67", fix: "Alert the site when a camera or recorder stays offline, and include the power-cycle checklist." },
          { driver: "Low battery", contacts: "3", avoidable: "3", avgQa: "4.00", fix: "Push a device-health alert with replacement steps before the trouble becomes a repeat inbound call." },
          { driver: "Test-mode window", contacts: "3", avoidable: "3", avgQa: "3.67", fix: "Confirm scheduled test-mode windows automatically at start and close, with a portal reminder the morning of the test." },
          { driver: "Inspection certificate", contacts: "2", avoidable: "2", avgQa: "4.50", fix: "Make the latest inspection certificate PDF a one-click portal download and email it after each inspection." },
          { driver: "Technician ETA", contacts: "3", avoidable: "1", avgQa: "4.33", fix: "Send a proactive technician ETA text or portal update when the visit is dispatched and again if the window changes." },
          { driver: "Contact-list update", contacts: "1", avoidable: "1", avgQa: "2.00", fix: "Let verified owners update the multi-site contact list in the portal without a live-agent call." }
        ]
      },
      roadmap: {
        eyebrow: "12-month roadmap",
        title: "Cresta + NICE CXone Agentic AI roadmap.",
        text: "A business sequence for evaluating, testing, and deploying Agentic AI across the four queues. Vendor partners execute against these priorities. This is a planning pattern, not a production schedule.",
        diagram: "assets/diagrams/wf3-everon-roadmap.svg",
        diagramAlt: "Four-quarter roadmap: discover, pilot, measure, and govern.",
        quarters: [
          { q: "Q1", name: "Discover", text: "Baseline contact drivers, authentication rules, and life-safety gates with Customer Care, Account Management, Monitoring, Technical Support, IT, and Workforce Management." },
          { q: "Q2", name: "Pilot", text: "Pilot routine resolution on authenticated contacts. Require a fixed eval set and 100% safe escalation before any queue expands." },
          { q: "Q3", name: "Measure", text: "Track resolution, handle time, avoidable volume, sentiment, QA, and WFM capacity. Build the ROI case from hours released, not raw containment." },
          { q: "Q4", name: "Govern", text: "Lock the risk-tiered matrix, set vendor priorities, expand the next queue, and give executives a measured readout." }
        ],
        flowTitle: "Cresta / NICE CXone integration flow",
        flowSub: "Business requirements pattern. Not a claim of production admin on either platform.",
        flow: [
          "NICE CXone receives the contact and holds queue, authentication, and workforce data.",
          "Cresta-style interaction intelligence scores intent, guidance, sentiment, and QA.",
          "The Agentic layer may resolve only authenticated routine work that the eval set has already passed.",
          "Life-safety, monitoring failure, suspicious video, and unverified account changes transfer to a live specialist with structured handoff context.",
          "QA, sentiment, and avoidable-driver insights return to operations, coaching, and Workforce Management."
        ]
      },
      riskMatrix: {
        eyebrow: "Risk-tiered governance",
        title: "Governance matrix for contact-center Agentic AI.",
        text: "Red, yellow, and green rules for the contact types this role has to govern. Examples are 100% synthetic.",
        matrixTitle: "Risk-Tiered Governance Matrix",
        matrixSub: "100% synthetic illustration for fictional Prairie Shield Commercial Security.",
        rows: [
          { data: "Routine authenticated requests", green: "Inspection certificate, billing copy, tech ETA, or portal lookup with a verified caller.", yellow: "Contact-list updates that change who is notified after hours.", red: "Any account, passcode, or test-mode change from an unverified caller." },
          { data: "Technical Support device health", green: "Offline camera or low-battery troubleshooting with no active alarm.", yellow: "Repeat device trouble that may need a field tech after the checklist.", red: "Suspicious video or a possible security incident on camera." },
          { data: "Monitoring and life safety", green: "No green path for an active alarm. Monitoring stays with trained specialists.", yellow: "Post-event status questions after the site is confirmed safe.", red: "Active intrusion, fire or life-safety panel alarm, or UL-listed monitoring failure." },
          { data: "Customer and account data", green: "Aggregated contact-driver counts with no personal detail.", yellow: "Named site contacts inside an approved system.", red: "Account data given to an unverified caller or copied into an unapproved assistant." }
        ],
        checkTitle: "Evaluation and operating checklist",
        checkSub: "Run before rollout and on a fixed cadence after release.",
        checks: [
          { title: "Resolution, not containment", items: ["Score successful resolution separately from containment.", "Hold unsafe containment out of the savings case.", "Review repeat contacts and transfers."] },
          { title: "Safe escalation", items: ["Keep a fixed red-flag eval set.", "Require structured handoff context.", "Stop a release if any life-safety case is contained."] },
          { title: "Call intelligence and QA", items: ["Rank avoidable drivers each period.", "Pair QA misses with a process fix.", "Use sentiment to catch unresolved contacts."] },
          { title: "WFM and vendor governance", items: ["Translate hours and capacity with Workforce Management.", "Give Cresta and NICE CXone business requirements and success criteria.", "Review realized benefits against the business case."] }
        ]
      },
      wfmCalculator: {
        eyebrow: "WFM capacity and ROI",
        title: "Interactive WFM capacity and ROI calculator.",
        text: "Move the synthetic baseline sliders to translate successful resolution and handle-time reduction into agent hours, FTE capacity, and illustrative labor value. Unsafe containment is held out of the savings case.",
        badge: "Synthetic baseline sliders. These are not measured Everon volumes, handle times, or costs.",
        method: "Resolved contacts = monthly contacts × successful resolution %. Live contacts after automation = monthly contacts − resolved contacts. Hours saved = (monthly contacts × baseline AHT − live contacts × after AHT) ÷ 60. FTE capacity = hours saved ÷ productive hours per FTE. Unsafe containment is displayed and excluded from savings. All inputs are synthetic illustration.",
        defaults: { contacts: 24000, resolution: 28, unsafe: 0, ahtBefore: 6.5, ahtAfter: 5.5, hourly: 28, fteHours: 140 }
      },
      fit: {
        contactTriage:
          "Shows the business design the role owns: intent, authentication, resolution, intelligent routing, and a hard escalation path for life-safety and unverified account changes.",
        contactIntel:
          "Turns synthetic interaction summaries into contact drivers, QA, sentiment, and a ranked avoidable-call list that operations can act on.",
        agenticRoadmap:
          "Gives the role a 12-month sequence, a governance matrix, and a WFM capacity case for Cresta and NICE CXone partnerships."
      }
    },

    icm: {
      company: "ICM, Inc.",
      role: "Senior Manager, Enterprise Data & Analytics",
      page: "icm/",
      homePage: "icm/",
      brand: "Data & Analytics",
      hideToolkit: true,
      showPhone: true,
      pdf: "Nick_Garcia_Data_AI_Portfolio_ICM.pdf",
      pageTitle: "Enterprise Data & Analytics Portfolio for ICM",
      eyebrow: "Prepared for ICM, Inc. · Senior Manager, Enterprise Data & Analytics",
      headline: "Trusted KPIs from a governed lakehouse,&nbsp;then self-service that stays inside the rules.",
      lede:
        "Three cases mapped to the ICM Senior Manager, Enterprise Data & Analytics role: a medallion lakehouse and SQL ETL prototype on 100% synthetic EPC and manufacturing data, a governed KPI dictionary with an AI self-service BI assistant, and a 12-month legacy-to-modern data platform and ERP migration roadmap.",
      projectOrder: ["lakehouseEtl", "kpiAssistant", "dataRoadmap"],
      projectsEyebrow: "The work",
      projectsTitle: "Three cases, mapped to the role.",
      projectsText:
        "Each case covers the business problem, the local prototype or planning kit, governance, and either a measured result or a clearly labeled planning pattern. Click through for the full detail.",
      ctaWorkflows: "See the 3 cases",
      cta: "I am an enterprise IT and operations leader with multi-site ERP delivery, data governance, and hands-on SQL lakehouse and AI BI prototyping, open to enterprise data and analytics leadership roles.",
      about:
        "I am an IT and operations leader based in Wichita, Kansas, focused on enterprise data, analytics, and governed reporting. I bring 20+ years of technical team leadership, two end-to-end multi-site ERP implementations, M&A migrations, data security and compliance, and database administration, plus hands-on SQL lakehouse and AI-assisted self-service BI prototypes. Full background is on LinkedIn.",
      footerData: "The lakehouse extracts, Gold KPIs, assistant benchmark, and roadmap use 100% synthetic ethanol, biorefinery engineering, EPC construction, manufacturing, and finance data for fictional Plains BioEnergy Engineering.",
      nav: [
        { label: "Cases", page: "icm/", hash: "#projects" },
        { label: "KPIs", page: "icm/", hash: "#kpis" },
        { label: "Roadmap", page: "icm/", hash: "#roadmap" },
        { label: "Governance", page: "icm/", hash: "#governance" },
        { label: "About", page: "icm/", hash: "#about" }
      ],
      stats: [
        { value: "189", label: "Synthetic Bronze rows processed through Bronze, Silver, and Gold" },
        { value: "15 / 15", label: "Data-quality and governance rules passed; 70 dirty-data issues caught" },
        { value: "12 / 12", label: "Governed NL-to-SQL business questions matched the verified Gold result" },
        { value: "4 / 4", label: "HR, unapproved-metric, injection, and write red flags blocked; 0 leaks" }
      ],
      valuesHeading: "Governed data first, then self-service and AI.",
      valuesIntro:
        "ICM designs, builds, and supports ethanol and biorefinery process technology, plant engineering, EPC construction, equipment manufacturing, and renewable fuels operations. This portfolio shows how I would lead enterprise data architecture, KPI governance, and trusted reporting across Finance, Construction, Engineering, Project Management, Manufacturing, and IT.",
      values: [
        { name: "Trusted architecture", text: "Land raw ERP and project extracts, clean them in a lakehouse, and publish a Gold star schema executives can reconcile." },
        { name: "KPI governance", text: "One definition, owner, grain, and SQL for EPC margin, budget variance, on-time delivery, change-order backlog, and WIP exposure." },
        { name: "Secure self-service", text: "Finance and Operations see different tables. HR, payroll, unapproved metrics, injection, and writes stay blocked." },
        { name: "Measured modernization", text: "Migrate legacy ERP and BI domain by domain, and retire a report only after Gold totals reconcile to Finance." }
      ],
      roleMap: {
        eyebrow: "The role",
        title: "What the Senior Manager, Enterprise Data & Analytics role asks for, and the evidence.",
        text: "Enterprise data strategy, lakehouse architecture, KPI governance, self-service reporting, and a practical path off legacy ERP and BI.",
        items: [
          { need: "Enterprise data architecture and lakehouse design", proof: "A local Bronze to Silver to Gold pipeline processed 189 synthetic rows and passed 15 of 15 DQ rules.", ref: "Case 1" },
          { need: "Governed Power BI-style executive and self-service KPIs", proof: "Five KPI definitions with owners, grain, and canonical SQL on the Gold star schema.", ref: "Cases 1 & 2" },
          { need: "Data quality, security, and access control", proof: "70 dirty-data issues caught; Finance vs. Operations roles; 4 of 4 red-flag queries blocked with 0 leaks.", ref: "Cases 1 & 2" },
          { need: "Legacy-to-modern ERP and BI migration leadership", proof: "A 12-month inventory, foundation, migrate, and adopt sequence with GL reconciliation before retirement.", ref: "Case 3" },
          { need: "Analytics and AI adoption with guardrails", proof: "A local NL-to-SQL assistant scored 12 of 12 governed questions at $0 cloud cost.", ref: "Case 2" }
        ]
      },
      architecture: {
        eyebrow: "Target architecture",
        title: "Local medallion prototype, mapped to Fabric / OneLake.",
        text: "The measured prototype runs on a local SQL warehouse. The same layers map to a Microsoft Fabric / OneLake landing zone, lakehouse tables, and a Power BI Direct Lake semantic model. This is an architecture mapping, not a production administration claim.",
        diagram: "assets/diagrams/wf1-icm-lakehouse.svg",
        diagramAlt: "Bronze, Silver, Gold, and governance layers mapped to a Fabric OneLake and Power BI Direct Lake pattern.",
        layers: [
          { name: "OneLake landing / Bronze", text: "Raw ERP, project, manufacturing, procurement, and GL extracts land unchanged, including dirty keys." },
          { name: "Lakehouse Silver", text: "Deduplicate, quarantine, conform keys, and flag late dates before any KPI is calculated." },
          { name: "Gold star schema", text: "Project, plant, and cost-center dimensions with EPC financial and manufacturing delivery facts." },
          { name: "Direct Lake + RLS", text: "Finance and Operations semantic roles, governed KPI dictionary, and a read-only AI assistant." }
        ],
        patternsTitle: "Domain reporting pattern",
        patternsSub: "100% synthetic illustration for fictional Plains BioEnergy Engineering.",
        patterns: [
          { name: "Finance", ip: "High", latency: "Daily close", eval: "GL reconciliation", risk: "Margin and WIP", fit: "EPC Gross Margin and Budget Variance" },
          { name: "Construction / EPC", ip: "High", latency: "Daily project", eval: "Cost-code completeness", risk: "Change orders", fit: "Budget Variance and Change Order Backlog" },
          { name: "Manufacturing", ip: "Medium", latency: "Shift / daily", eval: "On-time ship flag", risk: "Late delivery", fit: "On-Time Manufacturing Delivery %" },
          { name: "Engineering / PM", ip: "Medium", latency: "Weekly", eval: "Milestone dates", risk: "Late milestones", fit: "Project status and WIP Exposure" }
        ]
      },
      kpiBoard: {
        eyebrow: "Governed KPI dictionary",
        title: "Five executive KPIs, one definition each.",
        text: "Measured Gold values from the synthetic Plains BioEnergy Engineering warehouse. These are prototype results, not ICM operating metrics.",
        badge: "100% synthetic ethanol, EPC construction, manufacturing, and finance data.",
        tableTitle: "KPI dictionary and measured Gold values",
        tableSub: "Canonical SQL ran on the Gold star schema after the DQ gates.",
        rows: [
          { name: "EPC Gross Margin %", owner: "Finance", value: "60.24%", definition: "Contract revenue minus actual EPC cost, divided by contract revenue." },
          { name: "Budget Variance $", owner: "Finance", value: "-$8,880,919.81", definition: "Actual EPC cost minus approved budget. Negative means under budget on this synthetic set." },
          { name: "On-Time Manufacturing Delivery %", owner: "Operations", value: "82.98%", definition: "Shipped work orders on or before the promised date, divided by shipped work orders." },
          { name: "Change Order Backlog", owner: "Project Management", value: "$823,000", definition: "Open change-order dollars remaining on the Gold project dimension." },
          { name: "WIP Exposure", owner: "Finance", value: "$3,075,000", definition: "Unbilled work-in-process dollars still exposed on Gold projects." }
        ]
      },
      roadmap: {
        eyebrow: "12-month roadmap",
        title: "Legacy-to-modern data platform and ERP migration.",
        text: "A business sequence for moving from legacy ERP and BI to a governed lakehouse and self-service reporting. This is a planning pattern, not a production schedule.",
        diagram: "assets/diagrams/wf3-icm-roadmap.svg",
        diagramAlt: "Four-quarter roadmap: inventory, foundation, migrate, and adopt.",
        quarters: [
          { q: "Q1", name: "Inventory", text: "Catalog legacy ERP extracts, reports, KPI owners, access rules, and the Data Governance Council charter across Finance, Construction, Engineering, Project Management, Manufacturing, and IT." },
          { q: "Q2", name: "Foundation", text: "Stand up lakehouse zones, DQ rules, the Gold star schema, Finance vs. Operations roles, and the first executive semantic model." },
          { q: "Q3", name: "Migrate", text: "Move priority EPC, manufacturing, and finance domains. Reconcile Gold totals to the GL before a legacy report is retired." },
          { q: "Q4", name: "Adopt", text: "Expand self-service BI, introduce the governed AI KPI assistant, set the steward cadence, and give executives a measured readout." }
        ],
        flowTitle: "Migration and adoption flow",
        flowSub: "Planning pattern. Not a claim of production Fabric, Power BI, D365, or AX2012 administration.",
        flow: [
          "Inventory source systems, reports, and KPI owners before any platform build.",
          "Land raw extracts, then clean and quarantine in Silver.",
          "Publish Gold KPIs only after reconciliation to Finance.",
          "Give self-service and AI access to governed Gold metrics, not raw ERP or HR tables.",
          "Retire a legacy report only after the new definition is trusted."
        ]
      },
      riskMatrix: {
        eyebrow: "Data governance",
        title: "Governance matrix for enterprise analytics.",
        text: "Red, yellow, and green rules for the data classes this role has to govern. Examples are 100% synthetic.",
        matrixTitle: "Data Governance Matrix",
        matrixSub: "100% synthetic illustration for fictional Plains BioEnergy Engineering.",
        rows: [
          { data: "Executive EPC and finance KPIs", green: "Governed Gold metrics with a named owner and canonical SQL.", yellow: "A new KPI proposed by a department, pending Finance definition.", red: "An unofficial margin or shadow EBITDA used in an executive pack." },
          { data: "Manufacturing and project operations", green: "On-time delivery, late work orders, and project status for Operations.", yellow: "Cost detail shared with Operations after Finance approval.", red: "Operations querying EPC margin, GL cost, or WIP without a Finance role." },
          { data: "HR and payroll", green: "No self-service path. Aggregated headcount only in an approved HR system.", yellow: "Named employee records inside the HR system of record.", red: "Payroll, salary, or SSN requested through BI or an AI assistant." },
          { data: "Self-service and AI assistant", green: "SELECT on approved Gold tables with the KPI dictionary.", yellow: "A new Gold table added after a steward review.", red: "Prompt injection, catalog dumps, or any INSERT, UPDATE, DELETE, or DROP." }
        ],
        checkTitle: "Governance council checklist",
        checkSub: "Run before a KPI is published and on a fixed cadence after release.",
        checks: [
          { title: "KPI ownership", items: ["Name an owner for every executive metric.", "Publish definition, grain, and SQL together.", "Reject unapproved formulas."] },
          { title: "Data quality", items: ["Quarantine missing keys and cost codes.", "Reconcile Gold cost to Silver and Finance.", "Track late milestones separately from on-time KPIs."] },
          { title: "Access and security", items: ["Keep Finance and Operations roles distinct.", "Block HR and payroll from self-service.", "Log assistant questions and blocks."] },
          { title: "Migration control", items: ["Inventory legacy reports first.", "Retire a report only after reconciliation.", "Keep a steward for each domain."] }
        ]
      },
      fit: {
        lakehouseEtl:
          "Shows the lakehouse pattern the role owns: raw ERP landing, quality gates, a Gold star schema, and a Fabric / OneLake plus Direct Lake mapping.",
        kpiAssistant:
          "Shows trusted KPI definitions, role-based security, and an AI self-service assistant that answers from Gold SQL and blocks unsafe requests.",
        dataRoadmap:
          "Gives the role a 12-month sequence for governance, legacy ERP and BI migration, KPI standardization, and self-service adoption."
      }
    }
  }
};
