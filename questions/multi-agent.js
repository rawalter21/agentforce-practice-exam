// ============ MULTI-AGENT ORCHESTRATION ============
QUESTIONS.push(
  {
    id: "ma1",
    category: "multi-agent",
    type: "single",
    question: "In the Model Context Protocol (MCP), what do registered and allowlisted MCP server tools become when connected to an Agentforce agent?",
    options: [
      { text: "Agent actions the agent can invoke", correct: true, why: "Correct. Allowlisted server tools are surfaced as agent actions." },
      { text: "New topics with their own instructions and scopes", correct: false, why: "Incorrect. MCP tools map to actions; topics govern routing separately." },
      { text: "Prompt template merge fields", correct: false, why: "Incorrect. Merge fields pull record data; MCP tools are executable capabilities." },
      { text: "Search index chunks in Data 360", correct: false, why: "Incorrect. Indexing is a RAG concept, unrelated to MCP." }
    ],
    explanation: "MCP architecture: host (agent platform), client, server (external tools/data). Admins govern which servers/tools are allowed; approved tools become callable agent actions.",
    source: "Agentforce MCP documentation",
    sourceUrl: "https://developer.salesforce.com/docs/ai/agentforce/guide/mcp.html"
  },
  {
    id: "ma2",
    category: "multi-agent",
    type: "single",
    question: "When should you choose an MCP tool over delegating to another agent via A2A?",
    options: [
      { text: "For deterministic tool/data operations — use A2A only when reasoning is needed", correct: true, why: "Correct. The tool-vs-agent rule: tools for capabilities, A2A for reasoning delegation." },
      { text: "Whenever the capability belongs to a different vendor", correct: false, why: "Incorrect. Cross-vendor interop is precisely where A2A shines." },
      { text: "MCP tools are always faster, so prefer them for any task", correct: false, why: "Incorrect. The nature of the task decides, not speed." },
      { text: "When the task requires fine-tuning a model", correct: false, why: "Incorrect. Neither protocol involves model fine-tuning." }
    ],
    explanation: "Multi-agent orchestration rule of thumb: use MCP to connect tools and data; use A2A when you need to delegate to another reasoning agent — including third-party or cross-org agents.",
    source: "Trailhead: Cert Prep: Agentforce Specialist — Explore Multi-Agent Interoperability",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/cert-prep-agentforce-specialist/explore-multi-agent-interoperability"
  },
  {
    id: "ma3",
    category: "multi-agent",
    type: "multi",
    question: "Which of the following are part of the MCP architecture? (Select all that apply)",
    options: [
      { text: "Host", correct: true, why: "Correct. The AI application that runs and coordinates access." },
      { text: "Client", correct: true, why: "Correct. Maintains the connection and exchanges requests/responses." },
      { text: "Server", correct: true, why: "Correct. Exposes tools, resources, and data." },
      { text: "Broker", correct: false, why: "Incorrect. MCP's defined roles are host, client, and server." },
      { text: "Quorum", correct: false, why: "Incorrect. Not an MCP concept." },
      { text: "Orchestrator", correct: false, why: "Incorrect. MCP defines host, client, and server — not this role." },
      { text: "Proxy", correct: false, why: "Incorrect. Not one of MCP's three defined architecture roles." }
    ],
    explanation: "MCP uses a host/client/server model: the host application connects through clients to servers that expose tools and data.",
    source: "Agentforce MCP documentation",
    sourceUrl: "https://developer.salesforce.com/docs/ai/agentforce/guide/mcp.html"
  },
  {
    id: "ma4",
    category: "multi-agent",
    type: "single",
    question: "What is the primary purpose of the Model Context Protocol (MCP)?",
    options: [
      { text: "An open standard for connecting AI systems/agents to external tools and data", correct: true, why: "Correct. MCP standardizes how agents discover and use external capabilities." },
      { text: "A protocol for fine-tuning LLMs across multiple vendors", correct: false, why: "Incorrect. MCP is about tool/data connectivity, not model training." },
      { text: "A Salesforce-proprietary database connector", correct: false, why: "Incorrect. MCP is an open standard, not proprietary or database-only." },
      { text: "A replacement for the Einstein Trust Layer", correct: false, why: "Incorrect. Trust protections still apply; MCP adds connectivity." }
    ],
    explanation: "MCP = open standard connecting agents to external tools/data via host, client, and server components — with governance over which servers/tools are allowed.",
    source: "Agentforce MCP documentation",
    sourceUrl: "https://developer.salesforce.com/docs/ai/agentforce/guide/mcp.html"
  },
  {
    id: "ma5",
    category: "multi-agent",
    type: "single",
    question: "Who governs which MCP servers and tools an Agentforce agent can use?",
    options: [
      { text: "Admins — they register servers and allowlist the tools exposed as actions", correct: true, why: "Correct. Registration and allowlisting are admin governance steps." },
      { text: "End users, who can connect any server at will", correct: false, why: "Incorrect. Ungoverned server access would be a security hole." },
      { text: "The LLM provider automatically", correct: false, why: "Incorrect. Providers have no visibility into org tool configuration." },
      { text: "Nobody — all MCP tools are available to every agent", correct: false, why: "Incorrect. Allowlisting/governance is explicit." }
    ],
    explanation: "MCP governance: admins register servers and control which tools are exposed as agent actions — least privilege applies to external tools too.",
    source: "Agentforce MCP documentation",
    sourceUrl: "https://developer.salesforce.com/docs/ai/agentforce/guide/mcp.html"
  },
  {
    id: "ma6",
    category: "multi-agent",
    type: "multi",
    question: "Which of the following are benefits of open agent protocols like MCP and A2A? (Select all that apply)",
    options: [
      { text: "Interoperability across vendors and platforms without bespoke integrations", correct: true, why: "Correct." },
      { text: "Standardized ways to expose tools (MCP) and delegate to agents (A2A)", correct: true, why: "Correct." },
      { text: "Ecosystem growth — new tools and agents become usable through the same interfaces", correct: true, why: "Correct." },
      { text: "Automatic removal of all security governance", correct: false, why: "Incorrect. Governance remains essential with open standards." },
      { text: "Replacement of the Einstein Trust Layer", correct: false, why: "Incorrect. Trust protections operate independently." },
      { text: "Immunity from prompt injection because messages follow a standard", correct: false, why: "Incorrect. Standards don't remove attack risk; governance still applies." },
      { text: "Zero-configuration discovery of every tool in the ecosystem", correct: false, why: "Incorrect. Registration and allowlisting still govern what agents can use." }
    ],
    explanation: "Open protocols deliver interoperability and ecosystem benefits — while security governance and the Trust Layer remain the customer's and Salesforce's respective responsibilities.",
    source: "Agentforce interoperability documentation",
    sourceUrl: "https://www.salesforce.com/agentforce/resources/interoperability-guide"
  },
  {
    id: "ma7",
    category: "multi-agent",
    type: "single",
    question: "Within ONE Agentforce agent, you need a distinct verification step before discussing account details. Should this be a subagent (internal) or an external agent via A2A?",
    options: [
      { text: "A subagent — internal decomposition doesn't require cross-agent delegation", correct: true, why: "Correct. A2A is for delegating to a DIFFERENT reasoning agent." },
      { text: "An external agent via A2A, since verification is a separate job", correct: false, why: "Incorrect. A2A adds overhead for work inside the same agent's design." },
      { text: "Either — the two protocols are interchangeable", correct: false, why: "Incorrect. Subagents and A2A serve different scopes." },
      { text: "Neither — verification steps can't be modeled in Agentforce", correct: false, why: "Incorrect. Verification flows/subagents are a core pattern." }
    ],
    explanation: "Scope rule: subagents decompose work inside one agent; A2A delegates to separate reasoning agents across orgs/vendors. Match the mechanism to the boundary.",
    source: "Agentforce interoperability guidance; Trailhead: Diagnose and Fix Agent Routing (subagent design)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-behavior-troubleshooting-in-agentforce/resolve-routing-action-and-prompting-issues"
  },
  {
    id: "ma8",
    category: "multi-agent",
    type: "single",
    question: "A partner company runs its own Agentforce agent and wants to delegate billing questions from their agent to your company's agent. Which enables this?",
    options: [
      { text: "A2A (Agent-to-Agent) delegation across organizations", correct: true, why: "Correct. A2A delegates between reasoning agents, including across orgs." },
      { text: "MCP server registration", correct: false, why: "Incorrect. MCP connects tools/data, not another company's agent." },
      { text: "A shared Experience Cloud site", correct: false, why: "Incorrect. That's a channel, not an agent-delegation protocol." },
      { text: "Change sets", correct: false, why: "Incorrect. A deployment tool, unrelated to runtime interop." }
    ],
    explanation: "Cross-org agent collaboration is A2A's signature use case: delegate to another reasoning agent that performs its own reasoning.",
    source: "Agentforce interoperability documentation",
    sourceUrl: "https://www.salesforce.com/agentforce/resources/interoperability-guide"
  },
  {
    id: "ma9",
    category: "multi-agent",
    type: "multi",
    question: "Which scenarios call for A2A rather than an MCP tool? (Select all that apply)",
    options: [
      { text: "Delegating a task that requires another agent's own reasoning and planning", correct: true, why: "Correct." },
      { text: "Cross-org or cross-vendor agent collaboration", correct: true, why: "Correct." },
      { text: "Handing off a conversation to another agent that continues the reasoning", correct: true, why: "Correct. Testable via the Testing API." },
      { text: "Looking up a value in an external database", correct: false, why: "Incorrect. A deterministic lookup is a tool operation — MCP territory." },
      { text: "Calling a fixed REST endpoint with known parameters", correct: false, why: "Incorrect. Fixed-function calls are tools, not reasoning delegation." },
      { text: "Running a scheduled data sync between two orgs nightly", correct: false, why: "Incorrect. Scheduled sync is integration automation, not agent reasoning." },
      { text: "Rendering a PDF report from known template data", correct: false, why: "Incorrect. Deterministic document generation is a tool operation." }
    ],
    explanation: "Tool-vs-agent rule: deterministic operations (lookups, fixed API calls) → MCP tools; tasks needing another agent's reasoning/handoff → A2A.",
    source: "Agentforce interoperability guidance; Salesforce Developers: Agentforce Testing API (multi-agent handoff scenarios)",
    sourceUrl: "https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-get-started.html"
  },
  {
    id: "ma10",
    category: "multi-agent",
    type: "single",
    question: "You must verify that two agents hand off a conversation correctly mid-task. Which testing capability supports this?",
    options: [
      { text: "The Agentforce Testing API's support for multi-agent handoff scenarios", correct: true, why: "Correct. The API covers handoffs, conversation tests, and custom scorers." },
      { text: "Field History Tracking", correct: false, why: "Incorrect. Record field auditing, unrelated to agent handoffs." },
      { text: "The Digital Wallet", correct: false, why: "Incorrect. Cost tracking." },
      { text: "Manual email between the two agent admins", correct: false, why: "Incorrect. Not a testing capability." }
    ],
    explanation: "Multi-agent handoff testing is a documented Testing API capability — validating orchestration behavior before production.",
    source: "Salesforce Developers: Get Started with Agentforce Testing API",
    sourceUrl: "https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-get-started.html"
  },
  {
    id: "ma11",
    category: "multi-agent",
    type: "multi",
    question: "Which of the following are true about MCP in the Agentforce context? (Select all that apply)",
    options: [
      { text: "It is an open standard for connecting agents to external tools and data", correct: true, why: "Correct." },
      { text: "Servers expose tools that, once registered and allowlisted, become agent actions", correct: true, why: "Correct." },
      { text: "Admins govern which MCP servers and tools are allowed", correct: true, why: "Correct." },
      { text: "It delegates reasoning to other agents across vendors", correct: false, why: "Incorrect. That's A2A — MCP handles tools/data." },
      { text: "It stores customer data inside the LLM", correct: false, why: "Incorrect. Zero data retention and Trust Layer protections apply." },
      { text: "It requires each agent to run its own copy of the model", correct: false, why: "Incorrect. MCP connects to tools; models are hosted by providers." },
      { text: "It replaces Flows and Apex as the only customization option", correct: false, why: "Incorrect. MCP complements the existing agent action types." }
    ],
    explanation: "MCP summary: open standard, host/client/server, allowlisted server tools become actions, admin-governed — and distinct from A2A's reasoning delegation.",
    source: "Agentforce MCP documentation",
    sourceUrl: "https://developer.salesforce.com/docs/ai/agentforce/guide/mcp.html"
  },
  {
    id: "ma12",
    category: "multi-agent",
    type: "single",
    question: "Why does Salesforce require allowlisting (rather than auto-discovering) MCP server tools?",
    options: [
      { text: "So admins enforce least privilege — only vetted tools become agent actions", correct: true, why: "Correct. Allowlisting keeps unvetted servers away from agents." },
      { text: "To slow down agent responses intentionally", correct: false, why: "Incorrect. Performance isn't the purpose." },
      { text: "Because LLMs cannot call external tools at all", correct: false, why: "Incorrect. Agents call tools routinely — the question is which are permitted." },
      { text: "To reduce Data 360 storage consumption", correct: false, why: "Incorrect. Unrelated to storage." }
    ],
    explanation: "Least privilege applies to external tools: registration + allowlisting keeps unvetted servers/tools away from agents.",
    source: "Agentforce MCP governance documentation; shared responsibility model",
    sourceUrl: "https://help.salesforce.com/s/articleView?id=005315874&language=en_US&type=1"
  },
  {
    id: "ma13",
    category: "multi-agent",
    type: "single",
    question: "What fundamentally distinguishes A2A delegation from a simple API call?",
    options: [
      { text: "The receiving agent performs its own reasoning rather than running fixed logic", correct: true, why: "Correct. A2A delegates to a reasoning agent that decides HOW to fulfill." },
      { text: "A2A calls are faster than API calls", correct: false, why: "Incorrect. Delegation typically adds overhead, not speed." },
      { text: "API calls cannot transfer data between systems", correct: false, why: "Incorrect. APIs transfer data all the time." },
      { text: "A2A doesn't use networks", correct: false, why: "Incorrect. Both are network protocols." }
    ],
    explanation: "The tool-vs-agent distinction: fixed function execution (API/MCP tool) vs delegating to an agent that reasons about HOW to accomplish the goal (A2A).",
    source: "Agentforce interoperability guidance",
    sourceUrl: "https://www.salesforce.com/agentforce/resources/interoperability-guide"
  },
  {
    id: "ma14",
    category: "multi-agent",
    type: "single",
    question: "When is it appropriate to split functionality into SEPARATE agents (communicating via A2A) rather than subagents within one agent?",
    options: [
      { text: "When the work belongs to a different org, vendor, or owner with its own scope", correct: true, why: "Correct. Separate agents suit cross-boundary collaboration." },
      { text: "Whenever the task has more than two steps", correct: false, why: "Incorrect. Step count doesn't require separate agents." },
      { text: "When the agent needs more than five actions", correct: false, why: "Incorrect. Action count isn't the criterion." },
      { text: "Never — all multi-agent work must use subagents", correct: false, why: "Incorrect. A2A exists precisely for cross-agent delegation." }
    ],
    explanation: "Design boundary: same agent/job → subagents; different org/vendor/owner with independent reasoning → separate agents via A2A.",
    source: "Agentforce interoperability guidance",
    sourceUrl: "https://www.salesforce.com/agentforce/resources/interoperability-guide"
  },
  {
    id: "ma15",
    category: "multi-agent",
    type: "single",
    question: "In the MCP host/client/server model, what is the relationship between a host and servers?",
    options: [
      { text: "The host connects through clients to one or more servers exposing tools/data", correct: true, why: "Correct. One host can maintain client connections to multiple servers." },
      { text: "Each server must contain exactly one host", correct: false, why: "Incorrect. The relationship is reversed — hosts connect to servers." },
      { text: "Servers run the host's LLM", correct: false, why: "Incorrect. Servers expose tools/data; the host runs the AI application." },
      { text: "Clients are optional and servers connect directly to users", correct: false, why: "Incorrect. Clients are the connection mechanism in the model." }
    ],
    explanation: "MCP model recap: host (AI app) → client (connection) → server (tools/data), with one host able to use multiple servers.",
    source: "Agentforce MCP documentation",
    sourceUrl: "https://developer.salesforce.com/docs/ai/agentforce/guide/mcp.html"
  },
  {
    id: "ma16",
    category: "multi-agent",
    type: "single",
    question: "Even with properly governed MCP tools, what security responsibility remains with the customer?",
    options: [
      { text: "Enforcing least privilege on the agent user and actions", correct: true, why: "Correct. MCP adds capability, not permissions." },
      { text: "Nothing — MCP tools are inherently secure", correct: false, why: "Incorrect. Open connectivity increases the need for governance." },
      { text: "Monitoring the LLM provider's infrastructure", correct: false, why: "Incorrect. That's the provider's responsibility." },
      { text: "Approving every individual tool call in real time", correct: false, why: "Incorrect. Human-in-the-loop is a design choice, not an MCP requirement." }
    ],
    explanation: "Shared responsibility continues with MCP: admins allowlist tools, but customers enforce least privilege and monitor agent activity.",
    source: "Salesforce Help: Agentforce Security and the Shared Responsibility Model",
    sourceUrl: "https://help.salesforce.com/s/articleView?id=005315874&language=en_US&type=1"
  },
  {
    id: "ma17",
    category: "multi-agent",
    type: "single",
    question: "Your agent needs a third-party pricing agent (outside Salesforce, different vendor) to evaluate a complex quote. Which approach fits?",
    options: [
      { text: "Delegate to the third-party agent via A2A", correct: true, why: "Correct. The task requires another agent's reasoning across a vendor boundary." },
      { text: "Wrap the pricing agent as a single MCP tool with fixed parameters", correct: false, why: "Incorrect. A fixed tool call undersells a reasoning-heavy task." },
      { text: "Rebuild the pricing logic as a Flow in your org", correct: false, why: "Incorrect. That duplicates another party's expertise and data." },
      { text: "Ask the user to call the pricing agent separately", correct: false, why: "Incorrect. That defeats agent orchestration." }
    ],
    explanation: "Decision: needs another agent's reasoning across a boundary → A2A; deterministic external operation → MCP tool or custom action.",
    source: "Agentforce interoperability guidance",
    sourceUrl: "https://www.salesforce.com/agentforce/resources/interoperability-guide"
  },
  {
    id: "ma18",
    category: "multi-agent",
    type: "multi",
    question: "Which statements correctly compare MCP and A2A? (Select all that apply)",
    options: [
      { text: "MCP connects agents to external tools and data", correct: true, why: "Correct." },
      { text: "A2A delegates work to another reasoning agent", correct: true, why: "Correct." },
      { text: "Both are open standards promoting interoperability", correct: true, why: "Correct." },
      { text: "MCP is used for agent-to-agent delegation", correct: false, why: "Incorrect. That's A2A's role." },
      { text: "A2A exposes database tables as tools", correct: false, why: "Incorrect. Tool/data exposure is MCP's domain." },
      { text: "MCP and A2A are the same protocol under different names", correct: false, why: "Incorrect. They solve different problems: tools vs. delegation." },
      { text: "A2A is a proprietary Salesforce-only protocol", correct: false, why: "Incorrect. A2A is an open standard, not proprietary." }
    ],
    explanation: "One-line summary: MCP = tools & data connectivity; A2A = reasoning delegation between agents; both open standards.",
    source: "Agentforce interoperability documentation",
    sourceUrl: "https://www.salesforce.com/agentforce/resources/interoperability-guide"
  },
  {
    id: "ma19",
    category: "multi-agent",
    type: "single",
    question: "An admin wants the agent to use a new internal HR system's capabilities through an open standard, with admin control over exactly which capabilities are exposed. What should they set up?",
    options: [
      { text: "Register the HR system's MCP server and allowlist only the needed tools", correct: true, why: "Correct. Registration + allowlisting gives governed, open-standard exposure." },
      { text: "Enable A2A with the HR system", correct: false, why: "Incorrect. A2A is for reasoning agents, not exposing system capabilities." },
      { text: "Share database credentials with the agent", correct: false, why: "Incorrect. A security anti-pattern and not how agents integrate." },
      { text: "Create a public Experience Cloud site for the HR system", correct: false, why: "Incorrect. Unrelated to tool integration." }
    ],
    explanation: "Pattern: MCP server for the external system + allowlisted tools = governed, open-standard capability exposure as agent actions.",
    source: "Agentforce MCP documentation",
    sourceUrl: "https://developer.salesforce.com/docs/ai/agentforce/guide/mcp.html"
  },
  {
    id: "ma20",
    category: "multi-agent",
    type: "single",
    question: "What role does the Agent API play in a multi-agent or multi-system architecture?",
    options: [
      { text: "It lets external applications and custom channels invoke agents programmatically", correct: true, why: "Correct. It complements MCP (tools) and A2A (delegation)." },
      { text: "It replaces MCP for all integrations", correct: false, why: "Incorrect. They serve different purposes." },
      { text: "It fine-tunes models for external applications", correct: false, why: "Incorrect. No training involved." },
      { text: "It is only usable by Salesforce employees", correct: false, why: "Incorrect. It's a customer/developer-facing API." }
    ],
    explanation: "Integration toolbox: Agent API = programmatic agent invocation from external apps; MCP = tools/data; A2A = agent-to-agent delegation.",
    source: "Trailhead: Cert Prep: Agentforce Specialist — Explore Multi-Agent Interoperability",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/cert-prep-agentforce-specialist/explore-multi-agent-interoperability"
  },
  {
    id: "ma21",
    category: "multi-agent",
    type: "single",
    question: "Before an MCP-exposed tool becomes available as an agent action, what must generally happen?",
    options: [
      { text: "The server must be registered in the org and its tools allowlisted by an admin", correct: true, why: "Correct. Registration and allowlisting turn server tools into actions." },
      { text: "The tool must be published on AppExchange", correct: false, why: "Incorrect. AppExchange listing isn't required for MCP exposure." },
      { text: "The LLM must approve the tool", correct: false, why: "Incorrect. Models don't govern tool availability — admins do." },
      { text: "Nothing — tools appear automatically", correct: false, why: "Incorrect. That would bypass all governance." }
    ],
    explanation: "Governance flow: register MCP server → allowlist specific tools → tools surface as agent actions within governed scope.",
    source: "Agentforce MCP documentation",
    sourceUrl: "https://developer.salesforce.com/docs/ai/agentforce/guide/mcp.html"
  },
  {
    id: "ma22",
    category: "multi-agent",
    type: "single",
    question: "Where do admins centrally register and manage the MCP servers available to agents?",
    options: [
      { text: "The API Catalog, which centralizes MCP server registration", correct: true, why: "Correct. The API Catalog is the central Setup hub for MCP servers." },
      { text: "The AppExchange listing page for each third-party connector", correct: false, why: "Incorrect. AppExchange hosts packages, not org MCP registrations." },
      { text: "The topic settings of each individual agent separately", correct: false, why: "Incorrect. That would duplicate registration across every agent." },
      { text: "Permission sets attached to the agents' assigned profiles", correct: false, why: "Incorrect. Permission sets control access, not server registration." }
    ],
    explanation: "The API Catalog acts as the centralized Setup hub where admins register MCP servers, manage their tools, and control which servers agents can use.",
    source: "Salesforce API Catalog documentation",
    sourceUrl: "https://developer.salesforce.com/docs/ai/agentforce/guide/mcp.html"
  },
  {
    id: "ma23",
    category: "multi-agent",
    type: "single",
    question: "When is a native Flow action preferable to exposing a system through MCP?",
    options: [
      { text: "When the capability already exists as a Flow in the org", correct: true, why: "Correct. Existing Flows are used directly as actions." },
      { text: "When the capability lives in an external third-party system", correct: false, why: "Incorrect. External systems are the MCP scenario." },
      { text: "When the agent must call tools from another vendor", correct: false, why: "Incorrect. Vendor tools fit MCP, not native Flows." },
      { text: "When no admin access to Setup is available", correct: false, why: "Incorrect. Both approaches require admin setup." }
    ],
    explanation: "MCP connects external and system capabilities through an open standard. Capabilities already modeled as Flows in the org are used directly as agent actions.",
    source: "Agentforce MCP documentation",
    sourceUrl: "https://developer.salesforce.com/docs/ai/agentforce/guide/mcp.html"
  },
  {
    id: "ma24",
    category: "multi-agent",
    type: "single",
    question: "In A2A, how does one agent learn another agent's capabilities before delegating?",
    options: [
      { text: "Through the other agent's published capability metadata", correct: true, why: "Correct. Agents advertise capabilities as metadata." },
      { text: "By scraping the other agent's conversation transcripts", correct: false, why: "Incorrect. Transcripts aren't a discovery mechanism." },
      { text: "Through a shared admin-maintained spreadsheet", correct: false, why: "Incorrect. Discovery is protocol-driven, not manual." },
      { text: "It can't; capabilities must be hardcoded in advance", correct: false, why: "Incorrect. A2A is built for capability discovery." }
    ],
    explanation: "A2A agents advertise their capabilities through published metadata (agent-card style), so other agents can discover them and decide whether to delegate.",
    source: "Salesforce: Agentforce Interoperability Guide",
    sourceUrl: "https://www.salesforce.com/agentforce/resources/interoperability-guide"
  },
  {
    id: "ma25",
    category: "multi-agent",
    type: "single",
    question: "Before making a newly allowlisted MCP server's tools available to an agent, what should admins do?",
    options: [
      { text: "Test the server connection and verify tool responses", correct: true, why: "Correct. Validate MCP tools before exposing them." },
      { text: "Disable guardrails so the tests can run freely", correct: false, why: "Incorrect. Guardrails stay on during validation." },
      { text: "Publish the tools to all users org-wide first", correct: false, why: "Incorrect. Exposure follows validation, not precedes it." },
      { text: "Wait for errors in production before testing", correct: false, why: "Incorrect. Discovery by failure is not governance." }
    ],
    explanation: "Admins should validate MCP server connectivity and tool behavior before exposing tools to agents, keeping rollout governed rather than discovery-by-failure.",
    source: "Agentforce MCP documentation",
    sourceUrl: "https://developer.salesforce.com/docs/ai/agentforce/guide/mcp.html"
  },
  {
    id: "ma26",
    category: "multi-agent",
    type: "single",
    question: "A partner wants their Agentforce agent to delegate work to your agent. What must both sides establish?",
    options: [
      { text: "An interoperability connection using open agent protocols", correct: true, why: "Correct. Cross-org delegation runs on open protocols." },
      { text: "Shared admin credentials for each other's orgs", correct: false, why: "Incorrect. Sharing admin credentials is a security risk." },
      { text: "A single combined org containing both agents", correct: false, why: "Incorrect. Partners keep their own orgs." },
      { text: "Identical prompt templates on both agents", correct: false, why: "Incorrect. Template parity isn't required for delegation." }
    ],
    explanation: "Cross-organization delegation runs through interoperability (A2A and the Agent API) with proper authentication, not shared credentials or merged orgs.",
    source: "Salesforce: Agentforce Interoperability Guide",
    sourceUrl: "https://www.salesforce.com/agentforce/resources/interoperability-guide"
  },
  {
    id: "ma27",
    category: "multi-agent",
    type: "single",
    question: "Why do MCP tool descriptions matter to an Agentforce agent?",
    options: [
      { text: "The agent uses them to decide when to invoke a tool", correct: true, why: "Correct. Descriptions drive tool selection decisions." },
      { text: "They set the billing rate for each tool invocation", correct: false, why: "Incorrect. Descriptions carry no billing information." },
      { text: "They encrypt parameters passed to the tool", correct: false, why: "Incorrect. Encryption isn't a description function." },
      { text: "They rename the tool in the agent's audit logs", correct: false, why: "Incorrect. Logging names aren't controlled by descriptions." }
    ],
    explanation: "Agents select tools based on name and description metadata, so clear, accurate MCP tool descriptions directly drive correct tool selection.",
    source: "Agentforce MCP documentation",
    sourceUrl: "https://developer.salesforce.com/docs/ai/agentforce/guide/mcp.html"
  },
  {
    id: "ma28",
    category: "multi-agent",
    type: "single",
    question: "Two companies each run their own Agentforce agent and want them to collaborate. What enables this?",
    options: [
      { text: "Agent-to-agent interoperability between the two orgs", correct: true, why: "Correct. Interoperability connects separate agents." },
      { text: "Merging both agents into one shared agent record", correct: false, why: "Incorrect. Companies keep separate orgs and agents." },
      { text: "Copying each org's MCP server registrations", correct: false, why: "Incorrect. Registrations are org-local, not copyable." },
      { text: "Disabling guardrails on both agents", correct: false, why: "Incorrect. Guardrail removal isn't a collaboration mechanism." }
    ],
    explanation: "Interoperability lets separate agents, even across orgs and vendors, delegate and exchange work through open protocols such as A2A.",
    source: "Salesforce: Agentforce Interoperability Guide",
    sourceUrl: "https://www.salesforce.com/agentforce/resources/interoperability-guide"
  },
  {
    id: "ma29",
    category: "multi-agent",
    type: "single",
    question: "Your agent delegates a task to an external agent via A2A. What responsibility remains with your organization?",
    options: [
      { text: "Reviewing and governing the external agent's outputs", correct: true, why: "Correct. Accountability stays with the delegating org." },
      { text: "None, because delegation transfers all responsibility", correct: false, why: "Incorrect. Delegation never transfers accountability." },
      { text: "Running the external agent's internal reasoning steps", correct: false, why: "Incorrect. Internal reasoning isn't your responsibility." },
      { text: "Maintaining the external agent's model weights", correct: false, why: "Incorrect. You don't operate the external agent." }
    ],
    explanation: "Delegation doesn't transfer accountability: customers remain responsible for what reaches their users, including responses produced by external agents.",
    source: "Salesforce: Agentforce Interoperability Guide",
    sourceUrl: "https://www.salesforce.com/agentforce/resources/interoperability-guide"
  },
  {
    id: "ma30",
    category: "multi-agent",
    type: "single",
    question: "Within a single Agentforce agent that has subagents, what decides which subagent handles a request?",
    options: [
      { text: "The parent agent's reasoning, guided by descriptions", correct: true, why: "Correct. Delegation follows subagent descriptions." },
      { text: "A random selector rotates through subagents equally", correct: false, why: "Incorrect. Selection is reasoned, not random." },
      { text: "Users must pick the subagent from a menu first", correct: false, why: "Incorrect. Users don't route to subagents manually." },
      { text: "The subagent with the most actions always wins", correct: false, why: "Incorrect. Action count doesn't determine routing." }
    ],
    explanation: "The orchestrating agent reasons over subagent descriptions and instructions to delegate work, which is why distinct, clear descriptions matter for correct routing.",
    source: "Trailhead: Cert Prep - Explore Multi-Agent Interoperability",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/cert-prep-agentforce-specialist/explore-multi-agent-interoperability"
  }
);
