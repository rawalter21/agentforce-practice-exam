// ============ GOVERNANCE & OBSERVABILITY ============
QUESTIONS.push(
  {
    id: "gov1",
    category: "governance-observability",
    type: "multi",
    question: "What data does the generative AI audit trail capture? (Select all that apply)",
    options: [
      { text: "Prompt ID and user data identifying who triggered each interaction", correct: true, why: "Correct." },
      { text: "Prompt text, including the PII-masked prompt where masking applies", correct: true, why: "Correct." },
      { text: "Safety and toxicity scores from Trust Layer processing", correct: true, why: "Correct." },
      { text: "User feedback such as thumbs up/down and accept/modify/decline actions", correct: true, why: "Correct. Feedback complements the audit trail." },
      { text: "The LLM provider's internal model weights and parameters", correct: false, why: "Incorrect. Audit trails capture interaction data, never provider internals." },
      { text: "The full text of every LLM response before masking is applied", correct: false, why: "Incorrect. PII is masked before storage, never retained in raw form." },
      { text: "Billing charges incurred by each generative AI invocation", correct: false, why: "Incorrect. Cost data isn't part of the audit trail." },
      { text: "The complete source code of the agent's Flows and Apex", correct: false, why: "Incorrect. The trail records interactions, not component source code." }
    ],
    explanation: "Audit and feedback data: prompt IDs, user data, prompt text (masked where applicable), safety/toxicity scores, and user feedback reactions/actions — stored and analyzed in Data 360.",
    source: "Trailhead: Data Cloud-Powered Agentforce (Generative AI Audit and Feedback Trail)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/data-cloud-powered-agentforce/enable-trusted-agents-with-data-cloud"
  },
  {
    id: "gov2",
    category: "governance-observability",
    type: "single",
    question: "Your compliance team needs proof that AI usage complies with security, privacy, and regulatory policies. Which capability provides this?",
    options: [
      { text: "The Einstein Trust Layer audit trail (Generative AI Audit and Feedback Trail)", correct: true, why: "Correct. It tracks prompt activity through each step as metadata for compliance." },
      { text: "Agentforce Analytics adoption dashboards", correct: false, why: "Incorrect. Dashboards measure usage/quality trends, not compliance evidence." },
      { text: "The Setup Audit Trail for field tracking", correct: false, why: "Incorrect. That tracks setup/metadata changes, not gen AI interactions." },
      { text: "The Digital Wallet usage reports", correct: false, why: "Incorrect. Cost tracking, not compliance." }
    ],
    explanation: "The generative AI audit trail exists specifically for compliance: tracking AI agent actions and outputs to demonstrate policy adherence.",
    source: "Salesforce: How Does Agentforce Work (Data Protection); Trailhead: Meet the Einstein Trust Layer",
    sourceUrl: "https://www.salesforce.com/agentforce/how-it-works/"
  },
  {
    id: "gov3",
    category: "governance-observability",
    type: "single",
    question: "A customer complains that no generative AI audit data appears in their org. What is the most likely explanation?",
    options: [
      { text: "Audit data collection is off until the customer turns it on", correct: true, why: "Correct. The trail is off by default — collection must be enabled." },
      { text: "Audit data is only available in Enterprise and Unlimited editions", correct: false, why: "Incorrect. Edition isn't the documented reason." },
      { text: "The LLM provider deletes audit records immediately", correct: false, why: "Incorrect. Audit data is stored on the Salesforce/Data 360 side." },
      { text: "Audit trails only work for prompt templates, not for agents", correct: false, why: "Incorrect. Agent interactions are audited too, once collection is on." }
    ],
    explanation: "Common gotcha: the Generative AI Audit and Feedback Trail requires enabling data collection — it doesn't populate automatically.",
    source: "Salesforce Help / CloudCompliance overview: audit trail 'Off until you turn on collection'",
    sourceUrl: "https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_data_model.htm&language=en_US&type=5"
  },
  {
    id: "gov4",
    category: "governance-observability",
    type: "single",
    question: "Where are Agentforce Analytics insights (adoption, acceptance rates, user trends) stored and displayed?",
    options: [
      { text: "Collected and processed in Data 360, shown via its dashboards and reports", correct: true, why: "Correct. Analytics is built natively on Data 360 with pre-built and custom views." },
      { text: "In the Einstein Trust Layer setup pages", correct: false, why: "Incorrect. Trust Layer setup configures protections, not analytics." },
      { text: "In Salesforce Setup → Reports only", correct: false, why: "Incorrect. Reporting is via Data 360 dashboards/reports." },
      { text: "On the LLM provider's analytics console", correct: false, why: "Incorrect. Providers retain nothing — analytics are Salesforce-side." }
    ],
    explanation: "Agentforce Analytics: data collected per turn/event, aggregated in a unified Data 360 data model, visualized with pre-built insight dashboards and custom ones.",
    source: "Trailhead: Get Started with Agent Monitoring; Data Cloud-Powered Agentforce (Agentforce Analytics)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },
  {
    id: "gov5",
    category: "governance-observability",
    type: "single",
    question: "How does the Testing phase differ from the Monitor phase of the agent lifecycle?",
    options: [
      { text: "Testing uses designed cases in the lab; monitoring observes real-world use over time", correct: true, why: "Correct. Testing = pre-release validation; monitoring = ongoing field observation." },
      { text: "Testing happens in production; monitoring happens in sandboxes", correct: false, why: "Incorrect. It's the reverse — testing is sandbox, monitoring is production." },
      { text: "They are the same activity under different names", correct: false, why: "Incorrect. They serve different purposes at different lifecycle stages." },
      { text: "Monitoring only measures cost and credit consumption", correct: false, why: "Incorrect. Cost is the Digital Wallet's focus; monitoring is broader." }
    ],
    explanation: "Lifecycle: build → test (lab, designed cases, fix before release) → deploy → monitor (field conditions, trends, continuous improvement loop).",
    source: "Trailhead: Get Started with Agent Monitoring",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },
  {
    id: "gov6",
    category: "governance-observability",
    type: "single",
    question: "The service team reports the agent resolved 34% of incoming cases without human help. Which monitoring metric category does this represent?",
    options: [
      { text: "Effectiveness — case deflection rate", correct: true, why: "Correct. Deflection rate is the headline effectiveness metric." },
      { text: "Usage — session and interaction volume", correct: false, why: "Incorrect. Usage measures volume, not resolution outcomes." },
      { text: "Health — error rates and stability", correct: false, why: "Incorrect. Health covers technical stability." },
      { text: "Trust — instruction adherence and safety", correct: false, why: "Incorrect. Trust covers adherence and safety scores." }
    ],
    explanation: "Metric categories: effectiveness (deflection %), usage (sessions), quality (retrieval scores), health (errors), trust (adherence), satisfaction, voice.",
    source: "Trailhead: Get Started with Agent Monitoring (Measurement Categories)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },
  {
    id: "gov7",
    category: "governance-observability",
    type: "single",
    question: "A compliance officer suspects the agent isn't always following the instructions configured in its topics during live conversations, even though cases still get resolved. Which metric confirms whether the agent behaves as configured?",
    options: [
      { text: "Instruction adherence rate from Trust Layer scores", correct: true, why: "Correct. Adherence measures whether responses follow configured instructions." },
      { text: "Case resolution rate from session analytics", correct: false, why: "Incorrect. Resolution measures outcomes, not instruction following." },
      { text: "Knowledge retrieval score from search quality", correct: false, why: "Incorrect. Retrieval scores measure grounding quality, not adherence." },
      { text: "Escalation rate from conversation handoffs", correct: false, why: "Incorrect. Escalation counts handoffs, not adherence to instructions." }
    ],
    explanation: "Trust-category metrics such as instruction adherence, derived from Trust Layer scoring, answer 'is the agent behaving as configured?' Outcome metrics like resolution rate can look healthy even when the agent ignores its instructions.",
    source: "Trailhead: Get Started with Agent Monitoring (Trust category; Trust Layer scores data source)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },
  {
    id: "gov8",
    category: "governance-observability",
    type: "single",
    question: "The CFO wants monthly visibility into what the Agentforce investment is costing in usage. Which tool provides this?",
    options: [
      { text: "Digital Wallet — Flex Credit consumption tracking", correct: true, why: "Correct. The Digital Wallet provides transparent usage/cost management." },
      { text: "Utterance Analysis", correct: false, why: "Incorrect. That answers response-quality/coverage questions." },
      { text: "Session tracing", correct: false, why: "Incorrect. Tracing explains individual conversations, not aggregate cost." },
      { text: "Testing Center run history", correct: false, why: "Incorrect. Test runs don't consume Flex Credits and aren't cost reports." }
    ],
    explanation: "Quality vs cost: Utterance Analysis = 'are we handling what users ask'; Digital Wallet = 'what is agent usage costing (Flex Credits)'.",
    source: "Trailhead: Get Started with Agent Monitoring",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },
  {
    id: "gov9",
    category: "governance-observability",
    type: "single",
    question: "How does the audit trail and feedback store in sandboxes support a 'closed loop' for AI improvement?",
    options: [
      { text: "Teams iterate on prompts and actions based on recorded feedback, then re-test", correct: true, why: "Correct. Observe feedback → adjust → re-test → redeploy is the loop." },
      { text: "Feedback automatically rewrites the agent's instructions for you", correct: false, why: "Incorrect. Humans make the adjustments; feedback informs them." },
      { text: "The LLM provider uses feedback to update their models", correct: false, why: "Incorrect. Zero data retention prohibits provider-side model updates." },
      { text: "Feedback deletes low-scoring conversations automatically", correct: false, why: "Incorrect. Feedback is recorded for analysis, not deletion." }
    ],
    explanation: "Closed loop: sandbox audit/feedback data enables testing-observing-improving iterations — the same data sources power both Testing Center evaluation and production monitoring.",
    source: "Trailhead: Get Started with Agent Monitoring",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },
  {
    id: "gov10",
    category: "governance-observability",
    type: "single",
    question: "What does Agentforce Observability (per the Summer '26 certification maintenance materials) provide?",
    options: [
      { text: "Refined analytics, key metrics, troubleshooting tools, and custom scorers", correct: true, why: "Correct. Observability supports post-deployment monitoring and improvement." },
      { text: "Automatic bug fixes for agent instructions", correct: false, why: "Incorrect. It provides insight — humans make changes." },
      { text: "A replacement for the Einstein Trust Layer", correct: false, why: "Incorrect. Observability complements Trust Layer protections." },
      { text: "Deployment automation for sandbox environments", correct: false, why: "Incorrect. Deployment uses change sets/DevOps Center/CLI." }
    ],
    explanation: "Summer '26 focus: Agent Script (reliability), Agentforce Grid (design/test/manage AI workflows), and Agentforce Observability (metrics, troubleshooting, custom scorers) for post-deployment improvement.",
    source: "Trailhead: Maintain Your Agentforce Specialist Certification for Summer '26",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-specialist-certification-maintenance-summer-26/maintain-your-agentforce-specialist-certification-for-summer-26"
  },
  {
    id: "gov11",
    category: "governance-observability",
    type: "single",
    question: "Agent activity logs and measurement data for agent monitoring are collected and aggregated where?",
    options: [
      { text: "In a unified Data 360 model, from tracing, audit/feedback, and Trust scores", correct: true, why: "Correct. Logs are captured per turn/event and aggregated in Data 360." },
      { text: "In separate per-feature logs that cannot be joined together", correct: false, why: "Incorrect. The unified model exists precisely to join these sources." },
      { text: "On the LLM provider's servers", correct: false, why: "Incorrect. Providers retain nothing." },
      { text: "In the agent's metadata records", correct: false, why: "Incorrect. Metadata defines the agent; activity data lives in Data 360." }
    ],
    explanation: "Data collection: session tracing + audit/feedback + Trust Layer scores → unified Data 360 data model → analytics dashboards.",
    source: "Trailhead: Get Started with Agent Monitoring (How Agent Data Is Collected and Stored)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },
  {
    id: "gov12",
    category: "governance-observability",
    type: "single",
    question: "User satisfaction (thumbs up/down) feedback as a monitoring metric is available for which agent type?",
    options: [
      { text: "Employee Agent only", correct: true, why: "Correct. The monitoring docs list satisfaction as Employee Agent-only." },
      { text: "Service Agent only", correct: false, why: "Incorrect. It's documented for Employee Agents." },
      { text: "All agent types equally", correct: false, why: "Incorrect. There's a documented restriction." },
      { text: "Voice agents only", correct: false, why: "Incorrect. Voice metrics (interruption rates) are a separate category." }
    ],
    explanation: "Exam-detail question: satisfaction metrics are tied to Employee Agents; voice agents have their own metrics (e.g., interruption rates).",
    source: "Trailhead: Get Started with Agent Monitoring (Measurement Categories)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },
  {
    id: "gov13",
    category: "governance-observability",
    type: "single",
    question: "Which monitoring metric is specific to voice agents?",
    options: [
      { text: "Interruption rate", correct: true, why: "Correct. Voice-category metrics measure how often users interrupt the agent." },
      { text: "Case deflection rate", correct: false, why: "Incorrect. An effectiveness metric for service scenarios." },
      { text: "Instruction adherence rate", correct: false, why: "Incorrect. A trust metric applicable across agent types." },
      { text: "Knowledge retrieval score", correct: false, why: "Incorrect. A quality metric for RAG-grounded agents generally." }
    ],
    explanation: "Voice measurement category: interruption rates and similar interaction metrics for voice-channel agents.",
    source: "Trailhead: Get Started with Agent Monitoring (Voice category)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },
  {
    id: "gov14",
    category: "governance-observability",
    type: "multi",
    question: "Which of the following are benefits of ongoing agent monitoring (vs one-time testing)? (Select all that apply)",
    options: [
      { text: "Detecting trends and patterns from diverse, unexpected real-world conditions", correct: true, why: "Correct." },
      { text: "Identifying where to make the agent more resilient, reliable, and effective", correct: true, why: "Correct." },
      { text: "Supporting continuous iteration through the Agentforce lifecycle", correct: true, why: "Correct." },
      { text: "Eliminating the need for the Agentforce Testing Center", correct: false, why: "Incorrect. Testing and monitoring complement each other." },
      { text: "Guaranteeing the agent never fails in production", correct: false, why: "Incorrect. Monitoring reduces risk; it can't guarantee perfection." },
      { text: "Replacing the need to write clear agent instructions upfront", correct: false, why: "Incorrect. Monitoring complements good design; it doesn't replace it." },
      { text: "Auto-correcting prompts every time the agent misroutes a request", correct: false, why: "Incorrect. Monitoring surfaces issues; admins make the fixes." }
    ],
    explanation: "Monitoring's value: real-world trend detection, improvement identification, and continuous lifecycle iteration — alongside (not instead of) testing.",
    source: "Trailhead: Get Started with Agent Monitoring; Salesforce Press Release (continuous iteration)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },
  {
    id: "gov15",
    category: "governance-observability",
    type: "single",
    question: "Leadership asks: 'Is anyone actually using the agent, and how often?' Which analytics answer this?",
    options: [
      { text: "Agentforce Analytics adoption and usage metrics (e.g., unique sessions)", correct: true, why: "Correct. Adoption/usage analytics show who uses the agent and how often." },
      { text: "Utterance Analysis", correct: false, why: "Incorrect. That covers what users ask, not adoption volume." },
      { text: "Digital Wallet", correct: false, why: "Incorrect. Cost/Flex Credits, not adoption." },
      { text: "Debug logs", correct: false, why: "Incorrect. Transaction-level troubleshooting, not adoption reporting." }
    ],
    explanation: "Adoption/usage dashboards answer 'who and how often'; Utterance Analysis answers 'what and did we handle it'; Digital Wallet answers 'what does it cost'.",
    source: "AI-201 observability guidance; Trailhead: Get Started with Agent Monitoring (Usage category)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },
  {
    id: "gov16",
    category: "governance-observability",
    type: "single",
    question: "Agentforce Analytics and Utterance Analysis are built natively on which technology?",
    options: [
      { text: "Data 360 (formerly Data Cloud)", correct: true, why: "Correct. The observability solutions are built natively on Data 360." },
      { text: "Salesforce Reports only", correct: false, why: "Incorrect. Reporting surfaces Data 360 data; Data 360 is underneath." },
      { text: "The LLM provider's analytics API", correct: false, why: "Incorrect. Providers retain no data." },
      { text: "Marketing Cloud", correct: false, why: "Incorrect. Unrelated product." }
    ],
    explanation: "Agentforce Analytics and Utterance Analysis are natively built on Data 360 — consistent with audit trails, feedback, and monitoring all flowing into Data 360.",
    source: "Trailhead: Get Started with Agent Monitoring",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },
  {
    id: "gov17",
    category: "governance-observability",
    type: "single",
    question: "You need to investigate why the agent behaved a certain way in one specific conversation — which topic it chose, which action it ran. Which tool gives you that step-by-step view?",
    options: [
      { text: "Agentforce Session Tracing", correct: true, why: "Correct. Tracing captures inputs, decisions, actions, and outputs per session." },
      { text: "Agentforce Analytics adoption dashboards", correct: false, why: "Incorrect. Dashboards show aggregate trends, not single-session internals." },
      { text: "The Digital Wallet", correct: false, why: "Incorrect. Digital Wallet tracks Flex Credits — cost, not internals." },
      { text: "Agentforce Testing Center run history", correct: false, why: "Incorrect. That covers sandbox test runs, not live conversations." }
    ],
    explanation: "Investigating a specific conversation = session tracing. Observing trends across conversations = Agentforce Analytics; cost = Digital Wallet.",
    source: "Trailhead: Get Started with Agent Monitoring (session tracing data source)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },
  {
    id: "gov18",
    category: "governance-observability",
    type: "single",
    question: "Your CIO asks which tool answers 'what are users asking for, and did the agent handle it — including requests it couldn't handle?'",
    options: [
      { text: "Agentforce Analytics Utterance Analysis", correct: true, why: "Correct. It surfaces unhandled utterances and topics needing work." },
      { text: "Digital Wallet", correct: false, why: "Incorrect. That answers the cost question, not coverage." },
      { text: "Debug logs", correct: false, why: "Incorrect. A troubleshooting tool, not aggregate request analysis." },
      { text: "Field History Tracking", correct: false, why: "Incorrect. It monitors record field changes, unrelated to utterances." }
    ],
    explanation: "Quality vs cost: Utterance Analysis answers 'what are users asking and are we handling it'; Digital Wallet answers 'what is it costing'.",
    source: "Trailhead: Get Started with Agent Monitoring",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },
  {
    id: "gov19",
    category: "governance-observability",
    type: "multi",
    question: "What must be enabled/installed to collect agent activity data for Agentforce Analytics and monitoring? (Select all that apply)",
    options: [
      { text: "Agentforce Session Tracing", correct: true, why: "Correct. Captures per-turn conversation detail." },
      { text: "Audit and Feedback data collection", correct: true, why: "Correct. Trust scores and user feedback feed analytics." },
      { text: "Knowledge/RAG Quality Data and Metrics", correct: true, why: "Correct. Retrieval quality metrics feed the quality category." },
      { text: "Analytics apps for the individual agent types", correct: true, why: "Correct. Part of the setup prerequisites." },
      { text: "A second production org dedicated to reporting", correct: false, why: "Incorrect. Analytics are collected in Data 360 within your org." },
      { text: "A dedicated Einstein GPT license for every reporting user", correct: false, why: "Incorrect. No separate per-user license is part of the collection setup." },
      { text: "Nightly exports of agent data to an external data warehouse", correct: false, why: "Incorrect. Analytics aggregate in Data 360 inside your org." },
      { text: "Enabling Shield Platform Encryption on the conversation objects", correct: false, why: "Incorrect. Encryption protects data at rest; it's not a collection prerequisite." }
    ],
    explanation: "Monitoring prerequisites: turn on Session Tracing, Audit and Feedback, and Knowledge/RAG Quality data, plus install the analytics apps. Data is collected per turn/event and aggregated in a unified Data 360 model.",
    source: "Trailhead: Get Started with Agent Monitoring (How Agent Data Is Collected and Stored)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },
  {
    id: "gov20",
    category: "governance-observability",
    type: "multi",
    question: "Which of the following are measurement categories used to evaluate agent performance in the Monitor phase? (Select all that apply)",
    options: [
      { text: "Effectiveness — e.g., rates of case deflection", correct: true, why: "Correct." },
      { text: "Health — e.g., error rates", correct: true, why: "Correct." },
      { text: "Trust — e.g., instruction adherence rates", correct: true, why: "Correct." },
      { text: "Quality — e.g., knowledge retrieval scores", correct: true, why: "Correct." },
      { text: "Profit margin per conversation", correct: false, why: "Incorrect. Financial margin is a business metric, not a monitor category." },
      { text: "Compliance — e.g., audits of regulated data handling", correct: false, why: "Incorrect. Not one of the Monitor-phase categories in the guidance." },
      { text: "Revenue — e.g., deals closed through agent conversations", correct: false, why: "Incorrect. A business outcome metric, not a monitor category." },
      { text: "Infrastructure — e.g., server uptime in each region", correct: false, why: "Incorrect. Platform uptime isn't an agent monitor category." }
    ],
    explanation: "Monitor-phase categories: effectiveness, usage, quality, health, trust, user satisfaction (Employee Agent), and voice metrics (e.g., interruption rates).",
    source: "Trailhead: Get Started with Agent Monitoring",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },
  {
    id: "gov21",
    category: "governance-observability",
    type: "single",
    question: "What does a knowledge retrieval score help an admin evaluate?",
    options: [
      { text: "How well the agent retrieves relevant knowledge to ground answers", correct: true, why: "Correct. The score measures grounding quality of retrieved knowledge." },
      { text: "How quickly the model generates each token in a response", correct: false, why: "Incorrect. That is a latency metric, not a retrieval quality score." },
      { text: "How many users have favorited the agent in the app catalog", correct: false, why: "Incorrect. Adoption counts aren't quality metrics." },
      { text: "How much storage the agent's conversation history consumes", correct: false, why: "Incorrect. Storage usage is unrelated to retrieval quality." }
    ],
    explanation: "Knowledge retrieval score is a quality metric showing how effectively the agent finds and uses relevant knowledge to ground its answers — low scores point to knowledge gaps.",
    source: "Agentforce observability and quality metrics documentation",
    sourceUrl: "https://developer.salesforce.com/docs/ai/agentforce/guide/agent-analytics.html"
  },
  {
    id: "gov22",
    category: "governance-observability",
    type: "single",
    question: "Which metric shows how often the agent hands conversations off to human agents?",
    options: [
      { text: "The escalation or handoff rate across conversations", correct: true, why: "Correct. Handoff rate measures human escalation frequency." },
      { text: "The number of knowledge articles linked to topics", correct: false, why: "Incorrect. Article counts don't measure escalations." },
      { text: "The average length of the agent's responses", correct: false, why: "Incorrect. Response length is unrelated to handoffs." },
      { text: "The total storage used by conversation transcripts", correct: false, why: "Incorrect. Storage usage isn't an escalation metric." }
    ],
    explanation: "The escalation (handoff) rate measures how often the agent routes conversations to humans, a key signal for containment and agent quality.",
    source: "Trailhead: Get Started with Agent Monitoring",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },
  {
    id: "gov23",
    category: "governance-observability",
    type: "single",
    question: "What is Salesforce's policy regarding customer data and foundation model training?",
    options: [
      { text: "Customer data is not used to train the foundation models", correct: true, why: "Correct. Customer data is excluded from model training." },
      { text: "Customer data improves models unless admins opt out", correct: false, why: "Incorrect. There is no opt-out because training use doesn't exist." },
      { text: "Only masked data may be used for model training", correct: false, why: "Incorrect. Masking protects prompts; training use is excluded." },
      { text: "Training use depends on the org's Flex Credit tier", correct: false, why: "Incorrect. Consumption tiers don't change data policy." }
    ],
    explanation: "Under the Einstein Trust Layer and Salesforce's data commitments, customer data is not used to train foundation models.",
    source: "Trailhead: Meet the Einstein Trust Layer",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/meet-the-einstein-trust-layer"
  },
  {
    id: "gov24",
    category: "governance-observability",
    type: "single",
    question: "In Agentforce Analytics, what does the acceptance rate metric indicate?",
    options: [
      { text: "How often users accept or act on the agent's suggestions", correct: true, why: "Correct. Acceptance rate reflects user trust in outputs." },
      { text: "How often the underlying model accepts incoming prompts", correct: false, why: "Incorrect. Models don't have an acceptance rate metric." },
      { text: "The percentage of users who install the agent app", correct: false, why: "Incorrect. That describes adoption, not acceptance." },
      { text: "How many actions the planner selects per conversation", correct: false, why: "Incorrect. Planner selections aren't user acceptance." }
    ],
    explanation: "Acceptance rate reflects how often users accept or act on the agent's outputs, a signal of trust in what the agent produces.",
    source: "Trailhead: Get Started with Agent Monitoring",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },
  {
    id: "gov25",
    category: "governance-observability",
    type: "multi",
    question: "Which of the following support responsible AI governance in Agentforce? (Select all that apply)",
    options: [
      { text: "The generative AI audit trail records AI activity", correct: true, why: "Correct. Audit trails provide accountability records." },
      { text: "The Einstein Trust Layer applies security and masking", correct: true, why: "Correct. The Trust Layer protects data in the prompt lifecycle." },
      { text: "Topic scope and guardrails constrain agent behavior", correct: true, why: "Correct. Scope and guardrails limit what agents do." },
      { text: "User feedback highlights conversations that need review", correct: true, why: "Correct. Feedback surfaces problems for improvement." },
      { text: "Foundation models retrain automatically on org data", correct: false, why: "Incorrect. Customer data is never used for training." },
      { text: "Audit logs can be disabled to reduce storage costs", correct: false, why: "Incorrect. Auditability is a governance requirement." },
      { text: "Guardrails are optional and off by default in production", correct: false, why: "Incorrect. Guardrails are a core safety mechanism." },
      { text: "Customer data is shared across all Salesforce tenants", correct: false, why: "Incorrect. Tenant isolation is fundamental." }
    ],
    explanation: "Governance combines auditability, Trust Layer protections, behavioral guardrails, and feedback loops. It never involves cross-tenant data sharing or automatic retraining on customer data.",
    source: "Trailhead: Meet the Einstein Trust Layer",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/meet-the-einstein-trust-layer"
  },
  {
    id: "gov26",
    category: "governance-observability",
    type: "single",
    question: "Users repeatedly down-vote the agent's answers on one topic. What is the recommended response?",
    options: [
      { text: "Review those conversations, then refine topic instructions", correct: true, why: "Correct. Feedback drives targeted review and refinement." },
      { text: "Disable the topic so users stop submitting feedback", correct: false, why: "Incorrect. Hiding the topic hides the problem, not fixes it." },
      { text: "Ignore feedback because thumbs don't affect the model", correct: false, why: "Incorrect. Feedback is a core improvement signal." },
      { text: "Replace the topic with a static FAQ page immediately", correct: false, why: "Incorrect. That abandons the agent instead of improving it." }
    ],
    explanation: "Negative feedback is a signal, not noise: review the flagged conversations, identify the gap, and improve instructions or grounding as part of the closed improvement loop.",
    source: "Trailhead: Get Started with Agent Monitoring",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },
  {
    id: "gov27",
    category: "governance-observability",
    type: "single",
    question: "An admin updates a prompt template in production. What should monitoring focus on afterward?",
    options: [
      { text: "Quality metrics for the affected topic before and after", correct: true, why: "Correct. Compare metrics around the change window." },
      { text: "Only the number of users who opened the template", correct: false, why: "Incorrect. Template views don't measure answer quality." },
      { text: "Storage growth caused by the template edit", correct: false, why: "Incorrect. Storage isn't affected meaningfully by edits." },
      { text: "Nothing, because template changes don't affect outcomes", correct: false, why: "Incorrect. Template changes directly shape answers." }
    ],
    explanation: "After a production change, compare pre- and post-change metrics (resolution, feedback, retrieval quality) for the affected scope to confirm the update helped.",
    source: "Trailhead: Get Started with Agent Monitoring",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },
  {
    id: "gov28",
    category: "governance-observability",
    type: "single",
    question: "What ensures an agent's grounded answers respect each user's data access?",
    options: [
      { text: "Data access enforcement applies sharing rules at runtime", correct: true, why: "Correct. Enforcement happens when data is retrieved." },
      { text: "The LLM is instructed to hide restricted records", correct: false, why: "Incorrect. Instructions can't enforce access control." },
      { text: "Admins pre-approve every answer before delivery", correct: false, why: "Incorrect. Pre-approval doesn't scale to conversations." },
      { text: "Grounding bypasses sharing rules for speed", correct: false, why: "Incorrect. Speed never overrides access enforcement." }
    ],
    explanation: "Trusted-agent grounding enforces the user's permissions and sharing rules when retrieving data, so answers never exceed what the user is allowed to see.",
    source: "Trailhead: Enable Trusted Agents with Data Cloud",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/data-cloud-powered-agentforce/enable-trusted-agents-with-data-cloud"
  },
  {
    id: "gov29",
    category: "governance-observability",
    type: "multi",
    question: "Which of the following describe how user feedback improves an agent over time? (Select all that apply)",
    options: [
      { text: "Flagged conversations reveal where answers fall short", correct: true, why: "Correct. Feedback pinpoints weak conversations." },
      { text: "Recurring gaps guide updates to instructions and grounding", correct: true, why: "Correct. Patterns in feedback drive targeted fixes." },
      { text: "Failed utterances can become new cases in the test suite", correct: true, why: "Correct. Failures feed regression coverage." },
      { text: "Feedback automatically rewrites the foundation model", correct: false, why: "Incorrect. Models are not rewritten from feedback." },
      { text: "Feedback lets the agent bypass its configured guardrails", correct: false, why: "Incorrect. Guardrails are not influenced by feedback." },
      { text: "Positive feedback deletes the underlying conversation", correct: false, why: "Incorrect. Ratings don't delete conversation data." },
      { text: "Feedback changes other users' permissions automatically", correct: false, why: "Incorrect. Feedback never alters permissions." }
    ],
    explanation: "Feedback feeds a closed improvement loop: review flagged conversations, refine instructions and grounding, and add failures to test suites. It never modifies models, guardrails, or permissions automatically.",
    source: "Trailhead: Get Started with Agent Monitoring",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },
  {
    id: "gov30",
    category: "governance-observability",
    type: "single",
    question: "Utterance analysis shows users repeatedly asking for something the agent can't handle. How does this support agent optimization?",
    options: [
      { text: "It reveals gaps to add topics, actions, or knowledge", correct: true, why: "Correct. Unmet requests point directly at optimization targets." },
      { text: "It automatically rewrites the agent's instructions", correct: false, why: "Incorrect. Analysis informs changes; admins make them." },
      { text: "It increases Flex Credits for heavier usage", correct: false, why: "Incorrect. Usage analysis doesn't change billing." },
      { text: "It identifies which users need more training", correct: false, why: "Incorrect. The signal is about agent capability gaps." }
    ],
    explanation: "Utterance analysis surfaces what users ask for and what the agent couldn't handle, giving teams concrete targets for adding topics, actions, or grounding to optimize the agent.",
    source: "Trailhead: Get Started with Agent Monitoring",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },
  {
    id: "gov31",
    category: "governance-observability",
    type: "single",
    question: "Leadership wants the agent to resolve more cases next quarter. Which combination supports that goal?",
    options: [
      { text: "Analytics trends and utterance analysis guide improvements", correct: true, why: "Correct. Data-driven optimization improves resolution over time." },
      { text: "Adding more guardrails to force resolutions", correct: false, why: "Incorrect. Guardrails constrain behavior; they don't improve it." },
      { text: "Raising the passing threshold in Testing Center", correct: false, why: "Incorrect. Test thresholds don't change production outcomes." },
      { text: "Deploying a second agent to split the workload", correct: false, why: "Incorrect. Splitting workload doesn't address capability gaps." }
    ],
    explanation: "Optimization is data-driven: analytics trends and utterance analysis reveal where the agent falls short, and teams refine topics, actions, and grounding to raise resolution rates.",
    source: "Trailhead: Get Started with Agent Monitoring",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  }
);
