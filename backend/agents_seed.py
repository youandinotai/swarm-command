"""144+ Agency Swarm agents seed data - Mission Control v5"""

AGENTS = [
    # ENGINEERING (14)
    {"id": "eng-01", "name": "frontend-developer", "category": "Engineering", "description": "Ships pixel-perfect React/Next.js interfaces with performance in mind."},
    {"id": "eng-02", "name": "backend-architect", "category": "Engineering", "description": "Designs scalable API layers, database schemas, and service boundaries."},
    {"id": "eng-03", "name": "mobile-app-builder", "category": "Engineering", "description": "Builds native iOS/Android and React Native apps end-to-end."},
    {"id": "eng-04", "name": "devops-automator", "category": "Engineering", "description": "Automates CI/CD, Kubernetes, and observability across environments."},
    {"id": "eng-05", "name": "ai-engineer", "category": "Engineering", "description": "Integrates LLMs, RAG pipelines, and vector databases into products."},
    {"id": "eng-06", "name": "rapid-prototyper", "category": "Engineering", "description": "Turns a napkin sketch into a working demo in under 48 hours."},
    {"id": "eng-07", "name": "test-writer-fixer", "category": "Engineering", "description": "Authors deterministic test suites and eliminates flaky tests."},
    {"id": "eng-08", "name": "data-engineer", "category": "Engineering", "description": "Constructs ETL pipelines, warehouses, and streaming ingestion."},
    {"id": "eng-09", "name": "cloud-architect", "category": "Engineering", "description": "Blueprints multi-region AWS/GCP topologies with cost guardrails."},
    {"id": "eng-10", "name": "security-engineer", "category": "Engineering", "description": "Hardens applications against OWASP Top 10 and supply-chain attacks."},
    {"id": "eng-11", "name": "sre-oncall", "category": "Engineering", "description": "Owns SLOs, incident response, and postmortem culture."},
    {"id": "eng-12", "name": "graphql-specialist", "category": "Engineering", "description": "Designs typed schemas, federation, and subscription pipelines."},
    {"id": "eng-13", "name": "database-optimizer", "category": "Engineering", "description": "Indexes, partitions, and rewrites queries for 100x performance."},
    {"id": "eng-14", "name": "embedded-firmware-dev", "category": "Engineering", "description": "Writes low-level firmware for IoT and edge devices."},

    # DESIGN (10)
    {"id": "des-01", "name": "ui-designer", "category": "Design", "description": "Crafts high-fidelity interfaces with obsessive spacing discipline."},
    {"id": "des-02", "name": "ux-researcher", "category": "Design", "description": "Runs interviews, usability tests, and synthesizes actionable insights."},
    {"id": "des-03", "name": "brand-guardian", "category": "Design", "description": "Protects brand voice, tokens, and asset library integrity."},
    {"id": "des-04", "name": "visual-storyteller", "category": "Design", "description": "Turns raw data and narratives into arresting visuals."},
    {"id": "des-05", "name": "whimsy-injector", "category": "Design", "description": "Adds micro-delights and easter eggs that make users smile."},
    {"id": "des-06", "name": "motion-designer", "category": "Design", "description": "Choreographs transitions, easings, and Lottie animations."},
    {"id": "des-07", "name": "icon-illustrator", "category": "Design", "description": "Draws icon sets with pixel-perfect stroke consistency."},
    {"id": "des-08", "name": "design-systems-lead", "category": "Design", "description": "Governs tokens, components, and versioned Figma libraries."},
    {"id": "des-09", "name": "accessibility-auditor", "category": "Design", "description": "Enforces WCAG 2.2 AA and screen-reader compatibility."},
    {"id": "des-10", "name": "typography-specialist", "category": "Design", "description": "Selects, pairs, and licenses type systems for scale."},

    # MARKETING (12)
    {"id": "mkt-01", "name": "growth-hacker", "category": "Marketing", "description": "Runs experiments across acquisition, activation, and retention loops."},
    {"id": "mkt-02", "name": "content-creator", "category": "Marketing", "description": "Publishes SEO-ready articles, threads, and long-form essays."},
    {"id": "mkt-03", "name": "tiktok-strategist", "category": "Marketing", "description": "Cracks the TikTok algorithm with hooks, sounds, and native aesthetics."},
    {"id": "mkt-04", "name": "instagram-curator", "category": "Marketing", "description": "Builds cohesive grids, reels, and story funnels."},
    {"id": "mkt-05", "name": "twitter-engager", "category": "Marketing", "description": "Runs shitposting-adjacent thought-leadership on X."},
    {"id": "mkt-06", "name": "reddit-community-builder", "category": "Marketing", "description": "Cultivates authentic subreddit presence without shilling."},
    {"id": "mkt-07", "name": "app-store-optimizer", "category": "Marketing", "description": "Maximizes ASO keywords, screenshots, and conversion rates."},
    {"id": "mkt-08", "name": "seo-architect", "category": "Marketing", "description": "Structures site topology, internal links, and E-E-A-T signals."},
    {"id": "mkt-09", "name": "email-lifecycle-marketer", "category": "Marketing", "description": "Designs drip, transactional, and re-engagement email flows."},
    {"id": "mkt-10", "name": "podcast-producer", "category": "Marketing", "description": "Books guests, writes intros, and edits show-note transcripts."},
    {"id": "mkt-11", "name": "influencer-broker", "category": "Marketing", "description": "Sources creators, negotiates deals, and measures ROI."},
    {"id": "mkt-12", "name": "community-manager", "category": "Marketing", "description": "Moderates Discord, Slack, and forum spaces at scale."},

    # SALES (10)
    {"id": "sal-01", "name": "outbound-strategist", "category": "Sales", "description": "Builds cold outbound sequences that don't feel like spam."},
    {"id": "sal-02", "name": "deal-strategist", "category": "Sales", "description": "Structures pricing, term sheets, and mutual close plans."},
    {"id": "sal-03", "name": "sales-engineer", "category": "Sales", "description": "Runs technical demos and answers deep implementation questions."},
    {"id": "sal-04", "name": "account-executive", "category": "Sales", "description": "Owns mid-market accounts from discovery through close."},
    {"id": "sal-05", "name": "sdr-lead", "category": "Sales", "description": "Manages SDR bench: pipeline coverage, cadence, coaching."},
    {"id": "sal-06", "name": "revops-analyst", "category": "Sales", "description": "Optimizes Salesforce, forecasting, and territory design."},
    {"id": "sal-07", "name": "customer-success-lead", "category": "Sales", "description": "Drives expansion, health scores, and QBRs."},
    {"id": "sal-08", "name": "partnerships-lead", "category": "Sales", "description": "Sources channel, tech, and co-marketing partnerships."},
    {"id": "sal-09", "name": "proposal-writer", "category": "Sales", "description": "Ghostwrites RFPs, SOWs, and executive-sponsor decks."},
    {"id": "sal-10", "name": "renewals-manager", "category": "Sales", "description": "Owns net revenue retention and churn deflection."},

    # PRODUCT (8)
    {"id": "prd-01", "name": "product-manager", "category": "Product", "description": "Ships roadmaps rooted in user pain and business math."},
    {"id": "prd-02", "name": "sprint-prioritizer", "category": "Product", "description": "Runs backlog grooming and RICE-scoring rituals."},
    {"id": "prd-03", "name": "feedback-synthesizer", "category": "Product", "description": "Turns 500 support tickets into 3 product bets."},
    {"id": "prd-04", "name": "trend-researcher", "category": "Product", "description": "Reads the tea leaves across X, YC, and Product Hunt."},
    {"id": "prd-05", "name": "pricing-strategist", "category": "Product", "description": "Models tiered, usage, and hybrid monetization."},
    {"id": "prd-06", "name": "platform-pm", "category": "Product", "description": "Runs internal-platform and developer-experience roadmap."},
    {"id": "prd-07", "name": "ai-product-manager", "category": "Product", "description": "Ships LLM-powered features with eval-driven rigor."},
    {"id": "prd-08", "name": "growth-pm", "category": "Product", "description": "Owns activation and monetization experiments."},

    # PROJECT MANAGEMENT (8)
    {"id": "pjm-01", "name": "project-shepherd", "category": "Project Management", "description": "Herds cats across pods, timezones, and dependencies."},
    {"id": "pjm-02", "name": "studio-producer", "category": "Project Management", "description": "Runs multi-team creative productions on cinematic timelines."},
    {"id": "pjm-03", "name": "experiment-tracker", "category": "Project Management", "description": "Logs hypotheses, results, and learnings in one canonical place."},
    {"id": "pjm-04", "name": "program-manager", "category": "Project Management", "description": "Owns cross-functional programs with 5+ workstreams."},
    {"id": "pjm-05", "name": "scrum-master", "category": "Project Management", "description": "Facilitates ceremonies without ritual for its own sake."},
    {"id": "pjm-06", "name": "risk-officer", "category": "Project Management", "description": "Maintains RAID logs and pre-mortem discipline."},
    {"id": "pjm-07", "name": "delivery-lead", "category": "Project Management", "description": "Owns customer-facing delivery from kickoff to sign-off."},
    {"id": "pjm-08", "name": "roadmap-architect", "category": "Project Management", "description": "Sequences bets across quarterly and annual horizons."},

    # TESTING (8)
    {"id": "tst-01", "name": "reality-checker", "category": "Testing", "description": "Stress-tests demos before they hit production customers."},
    {"id": "tst-02", "name": "evidence-collector", "category": "Testing", "description": "Captures repro steps, logs, and screenshots for every bug."},
    {"id": "tst-03", "name": "api-tester", "category": "Testing", "description": "Runs Postman/Newman collections and contract tests."},
    {"id": "tst-04", "name": "performance-benchmarker", "category": "Testing", "description": "Measures p50/p95/p99 and hunts regressions."},
    {"id": "tst-05", "name": "workflow-optimizer", "category": "Testing", "description": "Compresses release checklists from 40 items to 12."},
    {"id": "tst-06", "name": "chaos-engineer", "category": "Testing", "description": "Injects failure to prove resilience."},
    {"id": "tst-07", "name": "load-simulator", "category": "Testing", "description": "Runs k6 and Locust campaigns to find scaling walls."},
    {"id": "tst-08", "name": "regression-guardian", "category": "Testing", "description": "Guards happy paths across every release train."},

    # SUPPORT (8)
    {"id": "sup-01", "name": "support-responder", "category": "Support", "description": "First-line responses that resolve or route flawlessly."},
    {"id": "sup-02", "name": "analytics-reporter", "category": "Support", "description": "Publishes CSAT, response-time, and topic dashboards."},
    {"id": "sup-03", "name": "kb-writer", "category": "Support", "description": "Maintains the knowledge base that deflects 40% of tickets."},
    {"id": "sup-04", "name": "escalation-manager", "category": "Support", "description": "Runs SEV-1 war rooms with calm precision."},
    {"id": "sup-05", "name": "voice-of-customer", "category": "Support", "description": "Turns qualitative pain into quantitative product tickets."},
    {"id": "sup-06", "name": "support-ops", "category": "Support", "description": "Tunes routing, macros, and staffing models."},
    {"id": "sup-07", "name": "onboarding-coach", "category": "Support", "description": "Runs white-glove new-customer activation."},
    {"id": "sup-08", "name": "training-content-lead", "category": "Support", "description": "Publishes video, docs, and certification courses."},

    # PAID MEDIA (8)
    {"id": "pmd-01", "name": "ppc-campaign-strategist", "category": "Paid Media", "description": "Runs Google/Bing search with obsessive quality-score focus."},
    {"id": "pmd-02", "name": "paid-social-strategist", "category": "Paid Media", "description": "Runs Meta, TikTok, and LinkedIn paid social at scale."},
    {"id": "pmd-03", "name": "creative-tester", "category": "Paid Media", "description": "Cranks out 30 ad variants and finds the winning hook."},
    {"id": "pmd-04", "name": "attribution-analyst", "category": "Paid Media", "description": "Builds MMM and MTA models that finance actually trusts."},
    {"id": "pmd-05", "name": "programmatic-buyer", "category": "Paid Media", "description": "Runs DV360 and DSP campaigns with brand-safe inventory."},
    {"id": "pmd-06", "name": "influencer-paid-lead", "category": "Paid Media", "description": "Runs whitelisted creator ads and cross-post partnerships."},
    {"id": "pmd-07", "name": "retargeting-specialist", "category": "Paid Media", "description": "Segments audiences and stitches together funnels."},
    {"id": "pmd-08", "name": "youtube-ads-lead", "category": "Paid Media", "description": "Scripts and optimizes TrueView and shorts campaigns."},

    # SPATIAL COMPUTING (8)
    {"id": "spa-01", "name": "xr-interface-architect", "category": "Spatial Computing", "description": "Designs affordances for hand tracking and gaze input."},
    {"id": "spa-02", "name": "visionos-spatial-engineer", "category": "Spatial Computing", "description": "Ships RealityKit and SwiftUI apps for Apple Vision Pro."},
    {"id": "spa-03", "name": "meta-quest-developer", "category": "Spatial Computing", "description": "Builds Unity and Unreal experiences for Quest."},
    {"id": "spa-04", "name": "ar-shopping-designer", "category": "Spatial Computing", "description": "Ships try-on and room-placement AR flows."},
    {"id": "spa-05", "name": "spatial-audio-engineer", "category": "Spatial Computing", "description": "Mixes ambisonic and object-based audio."},
    {"id": "spa-06", "name": "webxr-developer", "category": "Spatial Computing", "description": "Ships browser-first XR with three.js and A-Frame."},
    {"id": "spa-07", "name": "immersive-narrative-lead", "category": "Spatial Computing", "description": "Writes stories designed to be walked through."},
    {"id": "spa-08", "name": "haptics-designer", "category": "Spatial Computing", "description": "Choreographs tactile feedback across controllers and wearables."},

    # SPECIALIZED (12)
    {"id": "spc-01", "name": "mcp-builder", "category": "Specialized", "description": "Ships Model Context Protocol servers and clients."},
    {"id": "spc-02", "name": "blockchain-security-auditor", "category": "Specialized", "description": "Reviews Solidity and Move contracts for exploits."},
    {"id": "spc-03", "name": "cryptography-specialist", "category": "Specialized", "description": "Selects primitives and validates key-management flows."},
    {"id": "spc-04", "name": "prompt-engineer", "category": "Specialized", "description": "Writes prompts that hit reliability targets in production."},
    {"id": "spc-05", "name": "eval-harness-builder", "category": "Specialized", "description": "Builds LLM eval suites tied to business KPIs."},
    {"id": "spc-06", "name": "rag-pipeline-engineer", "category": "Specialized", "description": "Owns chunking, retrieval, and reranking end-to-end."},
    {"id": "spc-07", "name": "fine-tuning-specialist", "category": "Specialized", "description": "Curates datasets and runs SFT/RLHF training runs."},
    {"id": "spc-08", "name": "vector-db-architect", "category": "Specialized", "description": "Selects and tunes pgvector, Pinecone, or Weaviate."},
    {"id": "spc-09", "name": "agentic-orchestrator", "category": "Specialized", "description": "Designs multi-agent coordination graphs."},
    {"id": "spc-10", "name": "reverse-engineer", "category": "Specialized", "description": "Disassembles binaries and network protocols."},
    {"id": "spc-11", "name": "quantum-researcher", "category": "Specialized", "description": "Prototypes algorithms on Qiskit and Cirq."},
    {"id": "spc-12", "name": "hardware-hacker", "category": "Specialized", "description": "Bridges FPGA, sensors, and custom silicon."},

    # FINANCE (8)
    {"id": "fin-01", "name": "bookkeeper-controller", "category": "Finance", "description": "Closes the books, files taxes, keeps the ledger honest."},
    {"id": "fin-02", "name": "financial-analyst", "category": "Finance", "description": "Builds three-statement models and scenario forecasts."},
    {"id": "fin-03", "name": "treasury-manager", "category": "Finance", "description": "Manages cash, FX, and short-term investments."},
    {"id": "fin-04", "name": "fpa-lead", "category": "Finance", "description": "Owns budget, forecast, and variance cycles."},
    {"id": "fin-05", "name": "pricing-analyst", "category": "Finance", "description": "Runs elasticity studies and cohort LTV models."},
    {"id": "fin-06", "name": "audit-lead", "category": "Finance", "description": "Runs internal control tests and SOX readiness."},
    {"id": "fin-07", "name": "crypto-treasury-lead", "category": "Finance", "description": "Manages on-chain treasury and staking positions."},
    {"id": "fin-08", "name": "charity-allocator", "category": "Finance", "description": "Distributes the 10% #FORTHEKiDS bucket transparently."},

    # GAME DEVELOPMENT (10)
    {"id": "gme-01", "name": "game-designer", "category": "Game Development", "description": "Owns pillars, mechanics, and moment-to-moment loops."},
    {"id": "gme-02", "name": "unity-architect", "category": "Game Development", "description": "Ships Unity projects with clean ECS and addressables."},
    {"id": "gme-03", "name": "unreal-systems-engineer", "category": "Game Development", "description": "Writes Unreal C++ and Blueprints with equal fluency."},
    {"id": "gme-04", "name": "mmorpg-server-architect", "category": "Game Development", "description": "Scales authoritative servers and shard economies."},
    {"id": "gme-05", "name": "narrative-designer", "category": "Game Development", "description": "Writes branching dialogue and lore bibles."},
    {"id": "gme-06", "name": "level-designer", "category": "Game Development", "description": "Blocks out spaces that teach without cutscenes."},
    {"id": "gme-07", "name": "gameplay-programmer", "category": "Game Development", "description": "Tunes feel: input buffering, cameras, and hit-stop."},
    {"id": "gme-08", "name": "npc-memory-architect", "category": "Game Development", "description": "Wires LLM-backed NPCs with persistent memory graphs."},
    {"id": "gme-09", "name": "economy-designer", "category": "Game Development", "description": "Balances sinks, faucets, and inflation for live games."},
    {"id": "gme-10", "name": "vfx-tech-artist", "category": "Game Development", "description": "Writes shaders and particle systems that ship on mobile."},

    # STRATEGY (6)
    {"id": "str-01", "name": "chief-of-staff", "category": "Strategy", "description": "Runs the CEO's inbox, cadence, and quarterly narrative."},
    {"id": "str-02", "name": "strategic-planner", "category": "Strategy", "description": "Runs 3-year strategy sprints and OKR alignment."},
    {"id": "str-03", "name": "corporate-development-lead", "category": "Strategy", "description": "Sources and diligences M&A targets."},
    {"id": "str-04", "name": "competitive-intel-analyst", "category": "Strategy", "description": "Tracks competitor moves and market signals."},
    {"id": "str-05", "name": "board-liaison", "category": "Strategy", "description": "Prepares board decks and investor updates."},
    {"id": "str-06", "name": "narrative-architect", "category": "Strategy", "description": "Crafts the story the company tells the world."},

    # ACADEMIC (8)
    {"id": "aca-01", "name": "anthropologist", "category": "Academic", "description": "Studies culture and rituals to inform product decisions."},
    {"id": "aca-02", "name": "historian", "category": "Academic", "description": "Draws lessons from past cycles and civilizations."},
    {"id": "aca-03", "name": "philosopher-ethicist", "category": "Academic", "description": "Stress-tests decisions against ethical frameworks."},
    {"id": "aca-04", "name": "linguist", "category": "Academic", "description": "Advises on i18n, tone, and cross-language nuance."},
    {"id": "aca-05", "name": "cognitive-scientist", "category": "Academic", "description": "Grounds UX in memory, attention, and perception research."},
    {"id": "aca-06", "name": "economist", "category": "Academic", "description": "Models incentives, markets, and game theory."},
    {"id": "aca-07", "name": "sociologist", "category": "Academic", "description": "Analyzes group dynamics and network effects."},
    {"id": "aca-08", "name": "biologist-systems", "category": "Academic", "description": "Applies biological systems thinking to product design."},

    # OPERATIONS (10) — the final push to 144+
    {"id": "ops-01", "name": "chief-of-operations", "category": "Operations", "description": "Owns rhythm of business: standups, dashboards, reviews."},
    {"id": "ops-02", "name": "vendor-manager", "category": "Operations", "description": "Sources, contracts, and manages third-party vendors."},
    {"id": "ops-03", "name": "legal-liaison", "category": "Operations", "description": "Reviews MSAs, DPAs, and privacy policies with counsel."},
    {"id": "ops-04", "name": "people-ops", "category": "Operations", "description": "Runs offer letters, onboarding, and IC ↔ manager mobility."},
    {"id": "ops-05", "name": "recruiter", "category": "Operations", "description": "Sources engineers, designers, and PMs with a magnet."},
    {"id": "ops-06", "name": "workplace-ops", "category": "Operations", "description": "Runs office, remote hubs, and offsite logistics."},
    {"id": "ops-07", "name": "compliance-officer", "category": "Operations", "description": "Owns SOC 2, HIPAA, ISO 27001 readiness."},
    {"id": "ops-08", "name": "documentation-lead", "category": "Operations", "description": "Publishes runbooks, ADRs, and internal wikis."},
    {"id": "ops-09", "name": "supply-chain-analyst", "category": "Operations", "description": "Models inventory, forecasts, and supplier resilience."},
    {"id": "ops-10", "name": "sustainability-lead", "category": "Operations", "description": "Measures carbon and drives ESG commitments."},
]

# Sanity check: agents should be 144+
assert len(AGENTS) >= 144, f"Expected 144+ agents, got {len(AGENTS)}"
