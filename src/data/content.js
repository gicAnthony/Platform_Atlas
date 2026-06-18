// All copy, diagrams, decision matrices and functionality lists live here.
window.PA_CONTENT = {
  home: {
    eyebrow: "Platform Atlas",
    headline: "Four systems. One digital enterprise.",
    sub: "An interactive tour of how our platforms actually work - no jargon, just the real-world idea behind each one.",
  },

  ecosystem: {
    title: "How the pieces connect",
    tagline: "Every app answers to one gatekeeper.",
    body: [
      "ClassIQ, DocuWeave and Town-Planner each do very different jobs: teaching, document digitisation, and city planning.",
      "Before any of them lets a person do anything, they all ask the same question to the same place: Guardium.",
      "Drag any node below. It always settles back toward the centre. That is the relationship: every app is tethered to identity and access control.",
    ],
    portfolio: [
      { app: "ClassIQ", state: "Learning operations", next: "Production persistence and integrations" },
      { app: "DocuWeave", state: "Document-to-interactive digitisation", next: "Richer workflow execution and tender/contract automation" },
      { app: "Town-Planner", state: "Planning decisions", next: "Infrastructure hardening and richer simulations" },
      { app: "Guardium", state: "Shared trust layer", next: "Cutover, migration and decommissioning" },
    ],
    mermaid: `graph LR
  U["Someone using an app"] --> A1["ClassIQ"]
  U --> A2["DocuWeave"]
  U --> A3["Town-Planner"]
  A1 --> G["Guardium checks identity<br/>and permissions"]
  A2 --> G
  A3 --> G
  G -- allowed --> A1
  G -- allowed --> A2
  G -- allowed --> A3`,
    modalCaption: "Simplified view: every app delegates the identity and permission question to Guardium before acting.",
    decisionCaption: "Portfolio-level choices for moving from strong product foundations to a production-ready platform.",
    decisionMatrix: [
      { area: "Shared identity", chosen: "One Guardium trust layer", over: "Separate login and role logic inside each app", why: "One access model is easier to govern, audit and change.", tradeoff: "The apps depend on Guardium availability and cutover quality.", scores: { fit: 95, speed: 78, risk: 92 } },
      { area: "Production focus", chosen: "Persistence, integrations and infrastructure hardening", over: "More screens before operational proof", why: "The current portfolio already has strong surfaces. The next value is reliability.", tradeoff: "Visible feature growth slows while foundations are strengthened.", scores: { fit: 91, speed: 74, risk: 88 } },
      { area: "Stakeholder reporting", chosen: "Show maturity, risks and dependencies openly", over: "Only showing polished demos", why: "Leadership needs to see what is built, what is live, and what still carries risk.", tradeoff: "Gaps become more visible, but planning quality improves.", scores: { fit: 86, speed: 90, risk: 81 } },
    ],
    functionalitiesCaption: "The platform-level capabilities shown across the four applications.",
    functionalities: [
      { title: "Shared platform", items: ["Single identity and access layer through Guardium", "Architecture diagrams for non-technical stakeholders", "Strategy visuals for tradeoff conversations", "Maturity reporting by app"] },
      { title: "Business workflows", items: ["Learning journey from enrolment to credential", "Document digitisation and approval workflows", "Planning proposal simulation and decision evidence", "Access governance and audit trails"] },
      { title: "Strategic reporting", items: ["Current-state and next-state summaries", "Portfolio dependency visibility", "Risk and readiness language for leadership", "Plain-English glossary and stakeholder framing"] },
    ],
    useCasesCaption: "Real situations where the four apps work as one platform rather than four tools.",
    useCases: [
      { persona: "New employee, day one", trigger: "A planner joins and needs the right tools - and nothing more.", journey: ["Provisioned in Guardium", "Single sign-on", "Scoped app access", "Productive on day one"], outcome: "Onboarding is one identity decision, not four separate account setups.", metric: { value: "4 apps", label: "one identity" } },
      { persona: "End-to-end workflow", trigger: "A tender becomes a planning decision that trained staff must act on.", journey: ["DocuWeave digitises the tender", "Town-Planner assesses impact", "ClassIQ upskills reviewers", "Guardium governs every step"], outcome: "The apps combine into one governed business flow instead of disconnected islands.", metric: { value: "1 flow", label: "four systems" } },
      { persona: "Leadership oversight", trigger: "An executive needs maturity, risk and dependencies at a glance.", journey: ["Review portfolio status", "Inspect strategy tradeoffs", "See app dependencies", "Plan next investment"], outcome: "Decisions rest on shared evidence, not four siloed status decks.", metric: { value: "1 view", label: "whole portfolio" } },
    ],
  },

  classiq: {
    key: "ClassIq",
    title: "ClassIQ",
    tagline: "The Learning Conveyor",
    summary: "Courses, assessments and credentials.",
    nodeColor: 0xf5a623,
    body: [
      "ClassIQ is an e-learning platform: courses, assessments, credentials, mentorship and career support in one place.",
      "Think of every learner as moving along a conveyor belt: they enrol, learn, get assessed, and once they pass, receive a credential they can show an employer.",
      "Click below to send a learner down the belt and watch how activity becomes trusted proof.",
    ],
    maturity: "Product foundation",
    currentState: "Broad learning product with many operational workspaces.",
    nextDirection: "Production persistence, identity, notifications, employer links and reporting.",
    defaultInsight: {
      title: "Learner journey ready",
      body: "This simulation follows one learner from enrolment to a trusted credential.",
    },
    stages: [
      { title: "1. Enrolment", body: "ClassIQ captures the learner, course, cohort and programme context so delivery starts with a clear record." },
      { title: "2. Learning activity", body: "The learner moves through content, live sessions, attendance, mentoring and support signals." },
      { title: "3. Assessment gate", body: "The platform checks evidence before allowing the learner to move from participation to achievement." },
      { title: "4. Credential issued", body: "A successful learner receives portable proof that can support career and employer outcomes.", tone: "success" },
    ],
    cta: "Enrol a learner",
    mermaid: `graph LR
  S["Learner signs up"] --> E["Enrols in a course"]
  E --> L["Works through the material"]
  L --> AS["Takes the assessment"]
  AS --> C{"Passed?"}
  C -- Yes --> CR["Credential issued"]
  C -- No --> L`,
    modalCaption: "Behind the scenes this also covers cohorts, mentorship, attendance and career placement. The diagram shows the core path every learner takes.",
    decisionCaption: "ClassIQ choices for moving from learning-product foundation to production-grade learning operations.",
    decisionMatrix: [
      { area: "Learner records", chosen: "Backend-persisted progress, submissions and credentials", over: "Browser-local or fixture-driven learner state", why: "Learning proof must survive refreshes, deployments and audits.", tradeoff: "Requires deeper backend work before adding more visible learning screens.", scores: { fit: 94, speed: 72, risk: 91 } },
      { area: "Security model", chosen: "Guardium SSO, MFA, roles and tenant access", over: "A separate ClassIQ-only identity model", why: "Academies, instructors and learners need the same governance model as the rest of the platform.", tradeoff: "ClassIQ delivery depends on IAM readiness.", scores: { fit: 90, speed: 77, risk: 89 } },
      { area: "Outcomes", chosen: "Credential and employer handoff integrations", over: "Static career-services pages", why: "Career impact only becomes measurable when credentials and placements flow into real partner processes.", tradeoff: "Requires external workflows and evidence standards.", scores: { fit: 87, speed: 80, risk: 76 } },
    ],
    functionalitiesCaption: "ClassIQ functionality currently represented in the product foundation.",
    functionalities: [
      { title: "Learning delivery", items: ["Course catalog and previews", "Learner workspace", "Learning paths", "Live sessions", "Attendance", "Mobile/offline learning surface"] },
      { title: "Assessment and proof", items: ["Assessments and question banks", "Gradebook", "Submission workbench", "Moderation controls", "Credentials and public verification"] },
      { title: "Operations", items: ["Cohorts", "Mentorship", "Career services", "Communications command desk", "Learner-success cases", "Outcomes reporting"] },
    ],
    useCasesCaption: "Where ClassIQ turns learning activity into proof people can act on.",
    useCases: [
      { persona: "Corporate skills academy", trigger: "A training provider runs a 12-week programme for 200 staff across three client companies.", journey: ["Enrol the cohort", "Track sessions & mentoring", "Gate on final assessment", "Issue verifiable credential"], outcome: "Every graduate leaves with employer-verifiable proof, reported per client.", metric: { value: "200", label: "learners / cohort" } },
      { persona: "Certification body", trigger: "An industry body needs tamper-proof certificates employers can trust without phoning to confirm.", journey: ["Define the assessment", "Run the proctored exam", "Auto-grade & moderate", "Publish public credential"], outcome: "Employers verify a certificate in seconds from a public link.", metric: { value: "0", label: "verification calls" } },
      { persona: "Employer upskilling team", trigger: "An HR team wants to close skill gaps and see who is ready for promotion.", journey: ["Assign learning paths", "Monitor attendance & progress", "Review outcomes dashboard", "Match to internal roles"], outcome: "Managers see live readiness instead of self-reported training.", metric: { value: "100%", label: "progress visibility" } },
    ],
  },

  docuweave: {
    key: "DocuWeave",
    title: "DocuWeave",
    tagline: "The Interactive Document Factory",
    summary: "Documents converted into workflows, forms and interactives.",
    nodeColor: 0x14406b,
    body: [
      "DocuWeave turns static business documents into interactive digital processes. A tender, contract, policy or spreadsheet can become a form, approval route, checklist, workflow, or guided interaction.",
      "The value is speed: teams can digitise tenders, contracts, claims, policies and records quickly without rebuilding every process from scratch.",
      "Click below to submit a document and watch how content moves from a file into a governed interactive workflow.",
    ],
    maturity: "Document-to-interactive workspace",
    currentState: "Strong Office-style authoring, document intelligence, approvals, automation and standalone demos.",
    nextDirection: "Richer tender, contract and form automation with server-backed workflow execution.",
    defaultInsight: {
      title: "Document conversion ready",
      body: "This simulation shows a static document becoming a managed digital process.",
    },
    stages: [
      { title: "1. Source document", body: "A tender, contract, policy, spreadsheet or PDF enters DocuWeave with content and metadata." },
      { title: "2. Extract structure", body: "The platform identifies fields, clauses, sections, tables, owners and review requirements." },
      { title: "3. Build interaction", body: "The document becomes a digital form, checklist, approval route, workflow step or guided intake." },
      { title: "4. Approve and sign", body: "Teams review, approve and sign the interactive output with a clear decision trail." },
      { title: "5. Governed record", body: "The final package is searchable, auditable and ready for retention or reuse.", tone: "success" },
    ],
    cta: "Convert document",
    mermaid: `graph LR
  D["Tender, contract or document"] --> X["Extract fields, clauses<br/>tables and owners"]
  X --> I["Create interactive form<br/>workflow or checklist"]
  I --> R["Review and approve"]
  R --> S["Sign or submit"]
  S --> A["Archive, search and reuse"]`,
    modalCaption: "DocuWeave is not only a document store. It helps turn business documents into digital interactions that can be reviewed, approved, signed and reused.",
    decisionCaption: "DocuWeave choices for digitising tenders, contracts and document-heavy workflows quickly.",
    decisionMatrix: [
      { area: "Digitisation approach", chosen: "Convert existing documents into interactives", over: "Build every tender or contract workflow manually from zero", why: "Most business processes already exist as documents. Converting them is faster and easier for teams to understand.", tradeoff: "Extraction and template quality must be managed carefully.", scores: { fit: 96, speed: 94, risk: 82 } },
      { area: "Authoring model", chosen: "Office-style editing plus workflow generation", over: "A pure workflow designer with no familiar document surface", why: "Users can start from the Word, Excel or PDF artefacts they already trust.", tradeoff: "True Office fidelity is complex and needs continued investment.", scores: { fit: 89, speed: 87, risk: 78 } },
      { area: "Governance", chosen: "Approval, signature, audit and archive around each interactive", over: "Simple form generation without lifecycle control", why: "Tenders and contracts need evidence, accountability and retention, not just online input fields.", tradeoff: "Governance adds more setup than a lightweight form tool.", scores: { fit: 93, speed: 76, risk: 90 } },
    ],
    functionalitiesCaption: "DocuWeave functionality focused on fast document digitisation.",
    functionalities: [
      { title: "Document inputs", items: ["Word-style documents", "Excel-style workbooks", "PDF handling", "XBRL processing", "Document import and export", "Standalone browser mode"] },
      { title: "Interactive conversion", items: ["Document-to-form generation", "Field inference", "Workflow route generation", "Approval packet creation", "Checklist and intake flows", "Reusable templates"] },
      { title: "Governance and intelligence", items: ["Comments and review", "Approvals and e-signature", "Version and activity history", "Semantic search", "PII detection", "Clause and risk assistance", "Archive and records posture"] },
    ],
    useCasesCaption: "Where DocuWeave turns document chaos into governed, interactive workflows.",
    useCases: [
      { persona: "Government procurement", trigger: "A municipality publishes a tender as a PDF and drowns in inconsistent email submissions.", journey: ["Import the tender", "Extract clauses & fields", "Generate response form", "Route for scored evaluation"], outcome: "Every bid arrives in the same structure, ready to score and audit.", metric: { value: "1 format", label: "all submissions" } },
      { persona: "Legal contracts team", trigger: "A legal team reviews hundreds of supplier contracts with risky clauses hiding inside.", journey: ["Upload the contract", "Detect clauses & PII", "Flag risk & assign owners", "Approve & e-sign"], outcome: "Risky clauses surface before signature, with a full decision trail.", metric: { value: "< 1 day", label: "review turnaround" } },
      { persona: "HR & onboarding", trigger: "HR onboards new staff with a stack of static policy PDFs and paper forms.", journey: ["Convert the policy pack", "Build guided intake forms", "Collect acknowledgements", "Archive signed record"], outcome: "New hires onboard online with a signed, searchable record.", metric: { value: "paperless", label: "onboarding" } },
    ],
  },

  guardium: {
    key: "Guardium",
    title: "Guardium",
    tagline: "The Security Checkpoint",
    summary: "Identity and access for every app.",
    nodeColor: 0x0b2545,
    body: [
      "Guardium is identity and access. It decides who is allowed to log in, and exactly what they are allowed to touch once they are in.",
      "Picture a checkpoint gate: a person approaches, shows their badge, and the gate only swings open if their role allows it. Every attempt is logged.",
      "Pick a role and send someone to the gate.",
    ],
    maturity: "Built, cutover pending",
    currentState: "Consolidated IAM surface is largely built, but operational cutover is not complete.",
    nextDirection: "Finish crypto work, data migration, real-infra proof, gateway cutover and soak.",
    defaultInsight: {
      title: "Access check ready",
      body: "This simulation shows why every app should ask one shared place for identity and permissions.",
    },
    stages: {
      allowed: { title: "Access granted", body: "The role is recognised, the gate opens, and the successful access attempt is written to the audit trail.", tone: "success" },
      denied: { title: "Access denied", body: "The role is not allowed through. Guardium blocks the action and still records the attempt for audit.", tone: "danger" },
      checking: { title: "Checking identity and role", body: "Guardium verifies who the person is, then checks what that role is allowed to do." },
    },
    cta: "Approach the gate",
    roleA: "Manager",
    roleB: "Visitor",
    mermaid: `graph LR
  P["Person requests access"] --> ID["Guardium verifies identity"]
  ID --> RL{"Has the right role?"}
  RL -- Yes --> AC["Access granted and logged"]
  RL -- No --> DN["Access denied and logged"]`,
    modalCaption: "Every other app in the ecosystem calls Guardium for this same check. It is the single source of truth for who can do what.",
    decisionCaption: "Guardium choices for moving from built IAM capability to operational trust layer.",
    decisionMatrix: [
      { area: "Cutover timing", chosen: "Cut over after migration, real-infra proof, gateway routing and soak", over: "Switch traffic as soon as the API looks complete", why: "Identity failure blocks every dependent app, so operational proof matters more than speed.", tradeoff: "Slower go-live.", scores: { fit: 92, speed: 68, risk: 96 } },
      { area: "Crypto family", chosen: "Track crypto and key-management as a blocker", over: "Treat incomplete security features as minor follow-up", why: "Certificates, keys, Kerberos, RADIUS, SMTP and SOPS sit on the security edge.", tradeoff: "Needs networked dependencies and deeper testing.", scores: { fit: 88, speed: 62, risk: 94 } },
      { area: "API shape", chosen: "One canonical IAM capability with adapters", over: "Duplicate IAM capabilities for each frontend", why: "One control model avoids drift while keeping existing screens usable.", tradeoff: "Adapters add complexity at the edge.", scores: { fit: 91, speed: 82, risk: 86 } },
    ],
    functionalitiesCaption: "Guardium functionality represented in the IAM consolidation.",
    functionalities: [
      { title: "Identity", items: ["Login and sessions", "MFA", "OAuth2/OIDC", "SAML metadata", "SCIM users and groups", "Token issuing and revocation"] },
      { title: "Access governance", items: ["Users, roles and permissions", "ABAC policies", "PIM eligibility", "Access reviews", "Entitlements", "Decision logging"] },
      { title: "Platform control", items: ["Audit trails", "Connectors", "Vault references", "Developer console surfaces", "PAM surfaces", "Compliance export and retention"] },
    ],
    useCasesCaption: "Where one trust layer answers 'who can do what' for the whole platform.",
    useCases: [
      { persona: "Platform-wide SSO", trigger: "Staff juggle separate logins for ClassIQ, DocuWeave and Town-Planner.", journey: ["Sign in once", "Verify with MFA", "Receive a scoped token", "Reach every app"], outcome: "One identity, one login, consistent permissions across the portfolio.", metric: { value: "1 login", label: "all apps" } },
      { persona: "Privileged operations", trigger: "An engineer needs temporary admin rights to fix a production incident.", journey: ["Request elevation", "Time-boxed approval", "Perform the task", "Auto-revoke & log"], outcome: "Admin power exists only while needed, and every action is recorded.", metric: { value: "time-boxed", label: "admin access" } },
      { persona: "Compliance & audit", trigger: "An auditor asks who could touch tender data over the last quarter.", journey: ["Open access reviews", "Export decision logs", "Certify entitlements", "Produce evidence pack"], outcome: "Access questions get answered with evidence, not guesswork.", metric: { value: "full trail", label: "every attempt" } },
    ],
  },

  townplanner: {
    key: "TownPlanner",
    title: "Town-Planner",
    tagline: "The City Sandbox",
    summary: "Development proposals, simulated and approved.",
    nodeColor: 0xe08e00,
    body: [
      "Town-Planner lets a municipality manage development proposals, from a developer's idea to an approved, buildable plan.",
      "Every proposal lands on a parcel of land, gets simulated for impact, reviewed by the council, and if approved, built.",
      "Click Submit proposal below to drop a new proposal onto the next open parcel and watch it move through approval.",
    ],
    maturity: "Functional planning platform",
    currentState: "Role-gated planning, proposals, maps, reporting, CAD/GIS and decision flows exist.",
    nextDirection: "Harden storage, Vault, CORS, simulation depth, audit evidence and reporting.",
    defaultInsight: {
      title: "Planning decision ready",
      body: "This simulation shows a proposal becoming evidence-backed permission to build.",
    },
    stages: [
      { title: "1. Submitted", body: "A development idea is captured against a parcel so it can be tracked formally." },
      { title: "2. Simulated", body: "The platform tests possible impact before council commits to a decision." },
      { title: "3. Reviewed", body: "Reviewers inspect evidence, spatial context, attachments and readiness." },
      { title: "4. Approved", body: "The decision is recorded, the build can proceed, and milestones can be tracked.", tone: "success" },
    ],
    cta: "Submit proposal",
    mermaid: `graph LR
  PR["Developer submits proposal"] --> SM["Simulation runs"]
  SM --> RV["Council reviews"]
  RV --> AP2{"Approved?"}
  AP2 -- Yes --> BD["Cleared to build"]
  AP2 -- No --> PR`,
    modalCaption: "The real platform also issues decision reports, tracks milestones, and keeps a full audit trail for every proposal.",
    decisionCaption: "Town-Planner choices for strengthening municipal planning decisions and production readiness.",
    decisionMatrix: [
      { area: "Readiness sequence", chosen: "Fix CORS, Vault secrets and document storage first", over: "Add deeper workflows before infrastructure is stable", why: "Planning users need uploads, API calls and secrets to work reliably.", tradeoff: "Less visible than new map or simulation features.", scores: { fit: 90, speed: 73, risk: 93 } },
      { area: "Simulation depth", chosen: "Add richer models after data and infrastructure are stable", over: "Ship advanced simulation before trust foundations", why: "Decision models are only useful when the inputs and platform path are reliable.", tradeoff: "Advanced modelling arrives later.", scores: { fit: 86, speed: 70, risk: 84 } },
      { area: "Decision evidence", chosen: "Reports, audit trails, readiness checks and milestones", over: "Approval buttons with thin evidence", why: "Municipal decisions must be explainable and defensible.", tradeoff: "Adds governance discipline to the workflow.", scores: { fit: 93, speed: 78, risk: 91 } },
    ],
    functionalitiesCaption: "Town-Planner functionality represented in the planning platform.",
    functionalities: [
      { title: "Planning workspace", items: ["Planning Earth workspace", "Dashboard", "Spatial layers", "CAD shell", "Proposal creation and detail views"] },
      { title: "Review and reporting", items: ["Readiness checks", "Workflow board", "Decision packs", "Monthly dashboard", "Milestone register", "Forecast and period close"] },
      { title: "Platform operations", items: ["Role-gated routes", "Platform health API", "Document storage path", "Vault config retrieval", "UrbanSim comparison and model tools"] },
    ],
    useCasesCaption: "Where Town-Planner turns development ideas into evidence-backed permission to build.",
    useCases: [
      { persona: "Municipal planning office", trigger: "A developer submits a mixed-use proposal that touches traffic, zoning and services.", journey: ["Submit against parcel", "Run impact simulation", "Council reviews evidence", "Record decision & milestones"], outcome: "Council decides on simulated impact, not just a paper application.", metric: { value: "evidence", label: "behind every decision" } },
      { persona: "Property developer", trigger: "A developer wants to know if a site is viable before paying for full design.", journey: ["Drop concept on parcel", "Check zoning & constraints", "Simulate scenarios", "Get a readiness signal"], outcome: "Feasibility is tested in hours, before costly detailed design.", metric: { value: "hours", label: "to feasibility" } },
      { persona: "Oversight & infrastructure", trigger: "Leadership must track approved projects and defend the decisions later.", journey: ["Approve the proposal", "Track build milestones", "Monitor monthly dashboard", "Retrieve audit trail"], outcome: "Every approval stays traceable and defensible months later.", metric: { value: "full audit", label: "per proposal" } },
    ],
  },
};
