// ============ AI AGENTS ============
QUESTIONS.push(
  {
    id: "aa1",
    category: "ai-agents",
    type: "single",
    question: "In Agentforce, what two elements primarily define what an agent can do and how it behaves?",
    options: [
      { text: "Topics and actions, guided by instructions and constrained by guardrails", correct: true, why: "Correct. Agents are configured with topics (scope of work) and actions (executable steps)." },
      { text: "Lightning pages and web tabs, which determine what users can see in the app", correct: false, why: "Incorrect. Those are Lightning UI concepts, not agent building blocks." },
      { text: "Validation rules and workflow rules, which automate record-level business logic", correct: false, why: "Incorrect. These are declarative automation tools, not agent composition elements." },
      { text: "Queues and assignment rules, which route records to the right team members", correct: false, why: "Incorrect. These are record-routing constructs, unrelated to agent structure." }
    ],
    explanation: "Agent configuration centers on topics (what kinds of requests the agent handles) and actions (what it can execute — flows, Apex, prompt templates), plus instructions, scope, and guardrails.",
    source: "Exam guide: AI Agents (35%) — 'select and configure standard topics, custom topics, standard Agent actions, and custom Agent actions'; Agentforce overview",
    sourceUrl: "https://help.salesforce.com/s/articleView?id=005298924&language=en_US&type=1"
  },
  {
    id: "aa2",
    category: "ai-agents",
    type: "single",
    question: "When an Agentforce agent executes an action that reads or updates records, whose security context determines what data the agent can access?",
    options: [
      { text: "The user the agent runs for — profiles, permissions, FLS, and sharing still apply", correct: true, why: "Correct. Agents respect the executing user's permissions; the exam covers this directly." },
      { text: "A fixed system administrator context that bypasses all sharing and field restrictions", correct: false, why: "Incorrect. Admin context would let every user see everything through the agent." },
      { text: "Whichever user originally created the agent in the builder environment", correct: false, why: "Incorrect. The agent's author does not grant data access to end users." },
      { text: "The LLM provider's context, since the provider generates the agent's responses", correct: false, why: "Incorrect. External LLMs never touch your data model; grounding is Salesforce-side." }
    ],
    explanation: "Agent actions enforce the executing user's permissions, field-level security, and sharing rules (secure data retrieval). Customers remain responsible for least-privilege configuration of the agent user.",
    source: "Exam guide: 'Explain the security context in which the agent is actually running, and how it impacts agent action execution'; Salesforce Help: Agentforce Security and the Shared Responsibility Model",
    sourceUrl: "https://help.salesforce.com/s/articleView?id=005315874&language=en_US&type=1"
  },
  {
    id: "aa3",
    category: "ai-agents",
    type: "multi",
    question: "Which of the following can be used as Agentforce agent actions? (Select all that apply)",
    options: [
      { text: "Flows, giving the agent deterministic, controlled execution paths", correct: true, why: "Correct." },
      { text: "Apex custom actions implementing logic developers write themselves", correct: true, why: "Correct." },
      { text: "Activated prompt templates, adding an LLM-powered step to the agent", correct: true, why: "Correct." },
      { text: "Standard actions such as creating or updating records out of the box", correct: true, why: "Correct." },
      { text: "Direct SQL statements executed against the org database on demand", correct: false, why: "Incorrect. Agents don't run raw SQL; access goes through permissioned actions." },
      { text: "Emails the LLM composes and sends without any configured action", correct: false, why: "Incorrect. Agents only act through configured, permissioned actions." },
      { text: "Unrestricted REST calls to any external URL the model chooses", correct: false, why: "Incorrect. External calls go through registered, allowlisted integrations." },
      { text: "A second LLM fine-tuned specifically to serve as an action", correct: false, why: "Incorrect. Actions are configured components, not fine-tuned models." }
    ],
    explanation: "Standard actions (CRUD, etc.) plus custom actions built from Flows, Apex, or prompt templates make up the agent action catalog.",
    source: "Exam guide: 'standard Agent actions, and custom Agent actions'; Trailhead: Agent Actions — Enhance Your Prompt Skills Today",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/custom-service-agents-with-prompt-builder-and-agentforce/bring-your-prompt-to-life-with-agent-actions"
  },
  {
    id: "aa4",
    category: "ai-agents",
    type: "single",
    question: "A company needs an agent that answers questions from customers on its Experience Cloud site, including visitors who are not logged in. What should the agent's configuration account for?",
    options: [
      { text: "Guest user access and tightly scoped permissions limiting what guests can see", correct: true, why: "Correct. Public-facing agents run for guests; least privilege must be configured carefully." },
      { text: "Granting the agent user 'Manage All Data' so no customer question ever fails", correct: false, why: "Incorrect. This violates least privilege and would expose internal data to guests." },
      { text: "Nothing special — Experience Cloud handles all security automatically", correct: false, why: "Incorrect. The agent still runs in a user's security context; misconfiguration is a risk." },
      { text: "Sharing rules that must be bypassed for the agent to be useful publicly", correct: false, why: "Incorrect. Sharing enforcement is a core platform guarantee that cannot be bypassed." }
    ],
    explanation: "The security context objective covers exactly this: understand who/what the agent runs as (including guest users) and constrain permissions so actions never expose data beyond that identity's access.",
    source: "Exam guide: 'Explain the security context in which the agent is actually running, and how it impacts agent action execution'",
    sourceUrl: "https://help.salesforce.com/s/articleView?id=005298924&language=en_US&type=1"
  },
  {
    id: "aa5",
    category: "ai-agents",
    type: "single",
    question: "What is the Agentforce Testing Center used for?",
    options: [
      { text: "Running test conversations against an agent to verify behavior before deployment", correct: true, why: "Correct. It creates test cases and evaluates agent responses pre-release." },
      { text: "Monitoring production agent usage through built-in adoption dashboards", correct: false, why: "Incorrect. Adoption analytics come from Agentforce Analytics, not Testing Center." },
      { text: "Masking personally identifiable information inside agent conversations", correct: false, why: "Incorrect. That is a Trust Layer concern, not a testing feature." },
      { text: "Deploying prompt templates and agents from sandbox to production orgs", correct: false, why: "Incorrect. Deployment uses change sets or DevOps tools, not Testing Center." }
    ],
    explanation: "Agentforce Testing Center is the tool for testing agents — creating simulated conversations and evaluating whether the agent behaves as expected before going live.",
    source: "Exam guide: 'test an agent in Agentforce Testing Center'; Salesforce AI certification skills overview",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-agent-testing/trust-your-agents"
  },
  {
    id: "aa6",
    category: "ai-agents",
    type: "single",
    question: "An agent should first verify a customer's identity before discussing account details, routing unverified users to a verification step. In the updated Agentforce Builder, what expresses this rule deterministically?",
    options: [
      { text: "Agent Script, combining deterministic logic like conditions and transitions with LLM reasoning", correct: true, why: "Correct. Agent Script adds hybrid reasoning — deterministic control flow plus Atlas reasoning." },
      { text: "A longer natural-language instruction in the agent's system prompt describing the check", correct: false, why: "Incorrect. Prose is non-deterministic; the LLM might skip the check entirely." },
      { text: "Enabling data masking so sensitive account fields trigger a verification flow", correct: false, why: "Incorrect. Masking is unrelated to control flow and is disabled for agents anyway." },
      { text: "Increasing the agent's temperature setting to force more careful behavior", correct: false, why: "Incorrect. Temperature is not an Agentforce control and wouldn't create deterministic routing." }
    ],
    explanation: "Hybrid reasoning: Agent Script gives you deterministic mechanisms — if/then conditions, filters, variables, transitions — while the Atlas engine handles natural-language reasoning. Canvas view and Script View edit the same underlying script.",
    source: "Exam guide: 'hybrid reasoning... Agent Script functions in Canvas and Script View'; 'manage deterministic behavior using filters, variables, and template expressions'",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-specialist-certification-maintenance-summer-26/maintain-your-agentforce-specialist-certification-for-summer-26"
  },
  {
    id: "aa7",
    category: "ai-agents",
    type: "single",
    question: "When is it appropriate to use the Agent API rather than configuring a channel like Experience Cloud or Slack?",
    options: [
      { text: "When an external application or custom channel needs to invoke the agent programmatically", correct: true, why: "Correct. Agent API exposes agents beyond the standard supported channels." },
      { text: "When you want the agent to answer questions in Microsoft Teams with zero code", correct: false, why: "Incorrect. Zero-code standard channels don't need API integration work." },
      { text: "When you need to fine-tune the underlying model on your organization's data", correct: false, why: "Incorrect. Fine-tuning is out of scope for Agentforce and the Agent API." },
      { text: "When the agent needs additional topics added to its configuration", correct: false, why: "Incorrect. Topic configuration happens in Agentforce Builder, not via API." }
    ],
    explanation: "The exam objective 'identify when it's appropriate to use Agent API' points to programmatic access: connecting agents to external apps, systems, or channels beyond the standard offerings.",
    source: "Exam guide: AI Agents section — 'Given a scenario, identify when it's appropriate to use Agent API'",
    sourceUrl: "https://help.salesforce.com/s/articleView?id=005298924&language=en_US&type=1"
  },
  {
    id: "aa8",
    category: "ai-agents",
    type: "multi",
    question: "Which of the following are supported ways for customers/employees to interact with Agentforce agents? (Select all that apply)",
    options: [
      { text: "Experience Cloud sites as a digital experience channel", correct: true, why: "Correct." },
      { text: "Slack, for example for employee-facing agents", correct: true, why: "Correct." },
      { text: "Email and voice channels", correct: true, why: "Correct. The exam objectives explicitly list these channels." },
      { text: "The Agent API for custom and external applications", correct: true, why: "Correct." },
      { text: "Direct telnet access to the Atlas reasoning engine", correct: false, why: "Incorrect. Not a real integration channel." },
      { text: "Batch file uploads processed through Data Loader", correct: false, why: "Incorrect. Data Loader moves records; it isn't an agent channel." },
      { text: "Direct read access to the agent's underlying model weights", correct: false, why: "Incorrect. Model internals are never exposed to users." },
      { text: "An internal debug console used only by Salesforce support staff", correct: false, why: "Incorrect. That's a support tool, not a customer interaction channel." }
    ],
    explanation: "Channels include digital experience (Experience Cloud), Slack, email, voice, and the Agent API for external apps — the exam asks you to explain connecting agents to each.",
    source: "Exam guide: 'Explain the process for connecting agents to various channels such as digital experience, email, voice, and Slack'",
    sourceUrl: "https://help.salesforce.com/s/articleView?id=005298924&language=en_US&type=1"
  },
  {
    id: "aa9",
    category: "ai-agents",
    type: "single",
    question: "How does an Agentforce Data Library improve agent responses?",
    options: [
      { text: "It provides RAG grounding — retrieving relevant chunks from Knowledge, files, or web search", correct: true, why: "Correct. The Data Library auto-provisions the RAG components for accuracy." },
      { text: "It fine-tunes the underlying LLM on the uploaded documents automatically", correct: false, why: "Incorrect. Nothing is trained; retrieval happens at runtime via the index." },
      { text: "It stores all conversations permanently inside the LLM provider's systems", correct: false, why: "Incorrect. Zero data retention explicitly prevents provider-side storage." },
      { text: "It replaces the need for topics and actions in the agent's configuration", correct: false, why: "Incorrect. Data Libraries ground knowledge; topics/actions still structure the agent." }
    ],
    explanation: "Adding a Data Library (Knowledge, files, or web search) automatically provisions chunking, indexing, and a retriever, enabling RAG-grounded, more accurate responses.",
    source: "Trailhead: Enhance Agents with Business Knowledge Using RAG; exam guide Data 360 section",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/retrieval-augmented-generation-quick-look/augment-prompts-with-relevant-knowledge"
  },
  {
    id: "aa10",
    category: "ai-agents",
    type: "single",
    question: "Two subagents in the same agent have similar-sounding instructions, and the agent keeps routing requests to the wrong one. What is the recommended fix?",
    options: [
      { text: "Make each subagent's purpose and scope explicit and non-overlapping", correct: true, why: "Correct. If two subagents sound alike, the agent will guess — leading to errors." },
      { text: "Merge both subagents into one with a longer combined instruction set", correct: false, why: "Incorrect. That preserves the ambiguity inside a single oversized scope." },
      { text: "Add more topics to dilute the routing problem across more options", correct: false, why: "Incorrect. More overlapping scope worsens classification, not better." },
      { text: "Instruct users to start a new conversation for each different topic", correct: false, why: "Incorrect. This shifts the burden to users without fixing the configuration." }
    ],
    explanation: "Agent routing troubleshooting: keep subagent roles distinct and non-overlapping, be explicit, avoid inference and pronoun ambiguity, and remember the classification description is what routes the request.",
    source: "Trailhead: Diagnose and Fix Agent Routing, Context, and Prompts",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-behavior-troubleshooting-in-agentforce/resolve-routing-action-and-prompting-issues"
  },
  {
    id: "aa11",
    category: "ai-agents",
    type: "single",
    question: "A company wants an agent that helps internal sales reps research accounts and draft follow-ups, not to serve customers. Which Agentforce agent type best fits?",
    options: [
      { text: "An Employee Agent, since it serves internal users with internal tasks", correct: true, why: "Correct. Employee agents assist internal teams; the exam tests this distinction." },
      { text: "A Service Agent, since it can resolve cases and answer customer questions", correct: false, why: "Incorrect. Service agents are customer-facing, not internal rep assistants." },
      { text: "A Commerce Agent, since it supports buying and selling transactions", correct: false, why: "Incorrect. Commerce agents support transactions, not internal sales productivity." },
      { text: "A Personal Seller Agent, since it is a sales-concierge for internal reps", correct: false, why: "Incorrect. PSAs are a customer-facing sales offering, not an internal tool." }
    ],
    explanation: "Employee agents are for internal-facing work (sales coaching, internal research); Service agents handle customer interactions. Choosing correctly matters for licensing, channels, and security context.",
    source: "Exam guide: 'Given a scenario, identify when to use an Employee or Service agent'",
    sourceUrl: "https://help.salesforce.com/s/articleView?id=005298924&language=en_US&type=1"
  },
  {
    id: "aa12",
    category: "ai-agents",
    type: "multi",
    question: "Which of the following are responsibilities that remain with the CUSTOMER (not Salesforce) when securing Agentforce? (Select all that apply)",
    options: [
      { text: "Implementing least privilege via profiles, permission sets, and field-level security", correct: true, why: "Correct." },
      { text: "Building secure agent guardrails by restricting topics and actions appropriately", correct: true, why: "Correct." },
      { text: "Monitoring and auditing agent and user activity on an ongoing basis", correct: true, why: "Correct." },
      { text: "Providing the Einstein Trust Layer and zero data retention agreements", correct: false, why: "Incorrect. Those are Salesforce's platform responsibilities." },
      { text: "Detecting broad toxicity and prompt-injection threats at the platform layer", correct: false, why: "Incorrect. That detection capability is provided by Salesforce." },
      { text: "Writing and maintaining the platform's prompt-injection detection models", correct: false, why: "Incorrect. Detection is built and maintained by Salesforce." },
      { text: "Hosting and patching the infrastructure that runs the foundation models", correct: false, why: "Incorrect. Model hosting is Salesforce's and its providers' responsibility." }
    ],
    explanation: "Shared responsibility: Salesforce provides the Trust Layer, detection, and audit logging capabilities; the customer configures permissions, guardrails, and monitors usage.",
    source: "Salesforce Help: Agentforce Security and the Shared Responsibility Model",
    sourceUrl: "https://help.salesforce.com/s/articleView?id=005315874&language=en_US&type=1"
  },
  {
    id: "aa13",
    category: "ai-agents",
    type: "single",
    question: "An agent needs to hand off part of a conversation to a completely different reasoning agent that may run in another org or from another vendor. Which open protocol is designed for this?",
    options: [
      { text: "A2A (Agent-to-Agent), the open protocol for delegating between reasoning agents", correct: true, why: "Correct. A2A delegates work across orgs and vendors." },
      { text: "MCP (Model Context Protocol), which connects agents to external tools and data", correct: false, why: "Incorrect. MCP is tool/data integration, not agent-to-agent delegation." },
      { text: "REST Bindings, Salesforce's protocol for remote procedure style calls", correct: false, why: "Incorrect. Not an Agentforce agent-interop protocol." },
      { text: "SOQL Federation, which queries data across connected orgs directly", correct: false, why: "Incorrect. Not a real protocol; SOQL queries data, it doesn't delegate agent work." }
    ],
    explanation: "Multi-agent interoperability: MCP connects agents to tools/data; A2A lets agents delegate to other reasoning agents — even across organizations and vendors.",
    source: "Exam guide: Multi-Agent Orchestration; Agentforce interoperability documentation",
    sourceUrl: "https://help.salesforce.com/s/articleView?id=005298924&language=en_US&type=1"
  },
  {
    id: "aa14",
    category: "ai-agents",
    type: "single",
    question: "What role does the Atlas reasoning engine play when a user sends a message to an Agentforce agent?",
    options: [
      { text: "It reasons about the request, plans and selects actions, and reflects on results", correct: true, why: "Correct. Atlas drives the plan-act-reflect loop over topics, actions, and grounded data." },
      { text: "It simply retrieves the first FAQ article matching the user's keywords", correct: false, why: "Incorrect. That describes basic keyword search, not agentic reasoning." },
      { text: "It stores the agent's configuration and metadata between sessions", correct: false, why: "Incorrect. Configuration lives in Agentforce Builder metadata; Atlas reasons at runtime." },
      { text: "It enforces the org's password and login policy for agent users", correct: false, why: "Incorrect. Unrelated to identity management entirely." }
    ],
    explanation: "The Atlas reasoning engine understands requests, plans, invokes relevant actions, and reflects on outcomes — the core of how an Agentforce agent works.",
    source: "Exam guide: 'Explain how an agent works'; Trailhead: Review AI Agents",
    sourceUrl: "https://help.salesforce.com/s/articleView?id=005298924&language=en_US&type=1"
  },
  {
    id: "aa15",
    category: "ai-agents",
    type: "single",
    question: "An agent's action keeps failing even though the underlying flow works when an admin runs it manually. Users report the agent 'can't find the record.' Considering agent security context, what is the most likely cause?",
    options: [
      { text: "The agent's running user lacks permission to the record that the admin had", correct: true, why: "Correct. Actions execute in the executing user's context, which is narrower than admin." },
      { text: "The LLM chose the wrong flow to execute for the request", correct: false, why: "Incorrect. The flow ran; the symptom describes a data access failure." },
      { text: "The org was temporarily placed in read-only mode by an administrator", correct: false, why: "Incorrect. Nothing indicates that, and the admin's flow worked fine." },
      { text: "The Testing Center was blocking production actions during the run", correct: false, why: "Incorrect. Testing Center is a separate sandbox surface, not involved here." }
    ],
    explanation: "A classic exam scenario: the agent respects the running user's permissions and sharing rules, so an admin-only flow that works for the builder can fail for end users through the agent.",
    source: "Exam guide: security context objective; Trailhead: Agent Behavior Troubleshooting",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-behavior-troubleshooting-in-agentforce/resolve-routing-action-and-prompting-issues"
  },
  {
    id: "aa16",
    category: "ai-agents",
    type: "single",
    question: "An action that updates billing records should only ever be available to the agent when the account's billing status is 'Active.' Which Agentforce mechanism enforces this rule deterministically?",
    options: [
      { text: "A filter on the action or subagent that evaluates the condition before availability", correct: true, why: "Correct. Filters are deterministic mechanisms — no LLM judgment involved." },
      { text: "A note in the agent instructions asking it to be careful with billing actions", correct: false, why: "Incorrect. Prose is non-deterministic; the LLM might ignore it." },
      { text: "A validation rule on the billing object that blocks invalid updates", correct: false, why: "Incorrect. Validation rules protect record data, not agent action availability." },
      { text: "A higher-priority topic that captures billing requests before others", correct: false, why: "Incorrect. Topic priority influences classification, not hard availability conditions." }
    ],
    explanation: "The exam objectives call out managing deterministic behavior with filters, variables, and template expressions — use these for hard rules instead of hoping the LLM follows prose.",
    source: "Exam guide: 'manage deterministic behavior for the agent using mechanisms like filters, variables, and template expressions'",
    sourceUrl: "https://help.salesforce.com/s/articleView?id=005298924&language=en_US&type=1"
  },
  {
    id: "aa17",
    category: "ai-agents",
    type: "multi",
    question: "Which of the following are true of Agentforce guardrails? (Select all that apply)",
    options: [
      { text: "They help prevent deviations from core instructions and block off-topic conversations", correct: true, why: "Correct." },
      { text: "They include the Einstein Trust Layer and the generative AI audit and feedback trail", correct: true, why: "Correct." },
      { text: "They help mitigate risks such as hallucination, bias, or spreading incorrect information", correct: true, why: "Correct." },
      { text: "They guarantee the agent never gives an incorrect answer under any circumstances", correct: false, why: "Incorrect. Guardrails mitigate risk; they cannot guarantee accuracy." },
      { text: "They require fine-tuning the underlying LLM on your organization's data", correct: false, why: "Incorrect. Guardrails are configuration and platform controls — no training." },
      { text: "They remove the need to review agent conversations afterward", correct: false, why: "Incorrect. Ongoing review and monitoring remain necessary." },
      { text: "They automatically fix misconfigured topics and actions", correct: false, why: "Incorrect. Guardrails limit behavior; fixing requires configuration changes." }
    ],
    explanation: "Guardrails = user-defined safeguards (scoped topics/actions, instructions) + Salesforce-managed protections (Trust Layer, audit trail) that keep agents on-task and reduce risk — without guaranteeing perfection.",
    source: "Salesforce: How Does Agentforce Work (Agentforce Guardrails); Data Cloud-Powered Agentforce (AI Guardrails)",
    sourceUrl: "https://www.salesforce.com/agentforce/how-it-works/"
  },
  {
    id: "aa18",
    category: "ai-agents",
    type: "single",
    question: "You need the agent to execute a precise, repeatable five-step process with strict field validation at each step. What is the best implementation?",
    options: [
      { text: "A Flow exposed as an agent action, so the steps run deterministically", correct: true, why: "Correct. Flows give deterministic execution with validation for repeatable processes." },
      { text: "A long list of ordered steps written into the subagent's instructions", correct: false, why: "Incorrect. LLM-followed prose is non-deterministic; steps may be skipped or reordered." },
      { text: "A prompt template that asks the LLM to remember and follow the five steps", correct: false, why: "Incorrect. Prompt templates shape generated text, not validated step sequences." },
      { text: "Five separate standard actions that the user triggers manually in sequence", correct: false, why: "Incorrect. That removes the automation entirely." }
    ],
    explanation: "Match the mechanism to the need: deterministic, validated processes belong in Flows/Apex actions; LLM reasoning and prompt templates belong where flexibility and language generation help.",
    source: "Agentforce action design guidance; Prompt Builder whitepaper (complex logic into bounded, callable units)",
    sourceUrl: "https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/PDF/agentforce-prompt-builder-whitepaper.pdf"
  },
  {
    id: "aa19",
    category: "ai-agents",
    type: "single",
    question: "A custom agent action issues refunds above $500. Following Salesforce's shared responsibility guidance, what should the customer configure for this high-impact action?",
    options: [
      { text: "Human-in-the-loop review so a person approves the action before it runs", correct: true, why: "Correct. Enabling human-in-the-loop for custom actions is an explicit customer duty." },
      { text: "Nothing — the Trust Layer automatically approves or blocks refund actions", correct: false, why: "Incorrect. The Trust Layer handles safety/privacy, not business approvals." },
      { text: "Disable all guardrails so the agent can process refunds without friction", correct: false, why: "Incorrect. That increases risk — the opposite of the guidance." },
      { text: "Grant the agent user the System Administrator profile for full access", correct: false, why: "Incorrect. Least privilege applies; the admin profile is always the wrong answer." }
    ],
    explanation: "Shared responsibility: customers enable human-in-the-loop for custom actions and enforce least privilege; Salesforce provides the Trust Layer and detection capabilities.",
    source: "Salesforce Help: Agentforce Security and the Shared Responsibility Model",
    sourceUrl: "https://help.salesforce.com/s/articleView?id=005315874&language=en_US&type=1"
  },
  {
    id: "aa20",
    category: "ai-agents",
    type: "single",
    question: "A user asks your service agent an unrelated question about the CEO's personal finances. What should happen according to Agentforce guardrail design?",
    options: [
      { text: "Guardrails block the off-topic conversation and the agent declines or redirects", correct: true, why: "Correct. Guardrails block off-topic or inappropriate conversations by design." },
      { text: "The agent answers using whatever data it can access in the org", correct: false, why: "Incorrect. Out-of-scope requests should be blocked, not fulfilled." },
      { text: "The agent escalates the question directly to the CEO for a response", correct: false, why: "Incorrect. Not an agent capability or a guardrail behavior." },
      { text: "The Trust Layer deletes the conversation for privacy protection", correct: false, why: "Incorrect. Zero retention means providers don't store data; it's not deletion." }
    ],
    explanation: "Scope + guardrails keep agents on-task: requests outside configured topics are blocked or redirected rather than answered.",
    source: "Salesforce: How Does Agentforce Work (guardrails block off-topic conversations)",
    sourceUrl: "https://www.salesforce.com/agentforce/how-it-works/"
  },
  {
    id: "aa21",
    category: "ai-agents",
    type: "multi",
    question: "Which of the following improve the reliability of an agent's action selection and execution? (Select all that apply)",
    options: [
      { text: "Clear, unambiguous action descriptions stating when the action should and shouldn't run", correct: true, why: "Correct. Explicit descriptions are the primary fix for routing issues." },
      { text: "Precisely defined inputs and outputs for each action", correct: true, why: "Correct. Undefined outputs cause the agent to invent descriptions." },
      { text: "Non-overlapping subagent scopes with explicit classification descriptions", correct: true, why: "Correct. Distinct boundaries prevent guessing between similar roles." },
      { text: "Making the agent's system prompt as long as possible with every detail", correct: false, why: "Incorrect. Length alone doesn't help — clarity and explicit scope do." },
      { text: "Adding many similarly-worded topics to increase coverage", correct: false, why: "Incorrect. Similar-sounding topics create ambiguity and misrouting." },
      { text: "Raising the model's temperature so it explores more action options", correct: false, why: "Incorrect. More randomness reduces reliability, it doesn't improve it." },
      { text: "Renaming actions with generic labels like Process1 and Process2", correct: false, why: "Incorrect. Generic names make action selection more ambiguous." }
    ],
    explanation: "Reliability comes from explicit, non-overlapping instructions, defined IO contracts, and clear scope — not from volume or model guesswork.",
    source: "Trailhead: Diagnose and Fix Agent Routing, Context, and Prompts",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-behavior-troubleshooting-in-agentforce/resolve-routing-action-and-prompting-issues"
  },
  {
    id: "aa22",
    category: "ai-agents",
    type: "single",
    question: "In Agentforce, what distinguishes a 'topic' from an 'action'?",
    options: [
      { text: "A topic groups a category of work; an action is a specific executable step", correct: true, why: "Correct. Topics define request categories; actions execute the work within them." },
      { text: "Topics are configured by admins while actions are used only by end users", correct: false, why: "Incorrect. Both are builder configurations, not user-role distinctions." },
      { text: "A topic is a prompt template while an action is always a Flow", correct: false, why: "Incorrect. That conflates artifacts — prompt templates are one kind of action." },
      { text: "There is no meaningful difference; the two terms are interchangeable", correct: false, why: "Incorrect. They are distinct building blocks with distinct roles." }
    ],
    explanation: "Agent composition: topics (scope/classification of work + instructions) contain actions (flows, Apex, prompt templates, standard actions) that do the executable work.",
    source: "Exam guide: 'select and configure standard topics, custom topics, standard Agent actions, and custom Agent actions'",
    sourceUrl: "https://help.salesforce.com/s/articleView?id=005298924&language=en_US&type=1"
  },
  {
    id: "aa23",
    category: "ai-agents",
    type: "single",
    question: "How do you make an agent's response more deterministic when exact values must appear?",
    options: [
      { text: "Inject values through variables and template expressions in actions", correct: true, why: "Correct. Variables and template expressions pass exact data instead of relying on generation." },
      { text: "Tell the model in natural language to always remember the values", correct: false, why: "Incorrect. Natural-language reminders don't guarantee exact values." },
      { text: "Raise the agent's reasoning effort so it focuses on exact text", correct: false, why: "Incorrect. Reasoning settings don't force verbatim data." },
      { text: "Ask the user to repeat the data in every conversation turn", correct: false, why: "Incorrect. That's a UX workaround, not a deterministic mechanism." }
    ],
    explanation: "Deterministic behavior comes from wiring exact data through variables and template expressions in actions, rather than hoping the LLM reproduces values from memory.",
    source: "Agentforce documentation on variables and template expressions",
    sourceUrl: "https://developer.salesforce.com/docs/ai/agentforce/guide/agent-variables.html"
  },
  {
    id: "aa24",
    category: "ai-agents",
    type: "single",
    question: "When should you create a custom topic instead of relying on standard topics?",
    options: [
      { text: "When the procedure is specific to your business processes and data", correct: true, why: "Correct. Custom topics capture business-specific procedures, scope, and actions." },
      { text: "When you want to remove all actions from the agent entirely", correct: false, why: "Incorrect. Topics exist to organize actions, not eliminate them." },
      { text: "When you need the agent to bypass its topic classifications", correct: false, why: "Incorrect. Custom topics still participate in classification." },
      { text: "When standard topics are unavailable in your org's edition", correct: false, why: "Incorrect. Edition availability isn't the design driver." }
    ],
    explanation: "Standard topics cover common procedures. Create custom topics when your business needs its own scoped procedures, instructions, and action bindings.",
    source: "Agentforce documentation on topics",
    sourceUrl: "https://developer.salesforce.com/docs/ai/agentforce/guide/topics.html"
  },
  {
    id: "aa25",
    category: "ai-agents",
    type: "single",
    question: "In Agentforce topic configuration, what is the role of the classification description?",
    options: [
      { text: "It helps the agent decide which topic an utterance belongs to", correct: true, why: "Correct. Classification descriptions drive routing into the right topic." },
      { text: "It defines the agent's behavior after a topic is selected", correct: false, why: "Incorrect. That is the topic's scope and instructions, applied after routing." },
      { text: "It lists the actions available inside the selected topic", correct: false, why: "Incorrect. Action bindings are separate from classification metadata." },
      { text: "It sets the guardrails applied to every topic in the agent", correct: false, why: "Incorrect. Guardrails are agent-level, not per classification description." }
    ],
    explanation: "Classification descriptions are used up front to route a user's request to the matching topic; the topic's scope and instructions take over afterward.",
    source: "Agentforce documentation on topic classification and scope",
    sourceUrl: "https://developer.salesforce.com/docs/ai/agentforce/guide/topics.html"
  },
  {
    id: "aa26",
    category: "ai-agents",
    type: "single",
    question: "In the Agent Builder editor, what is true of Script View and Canvas View?",
    options: [
      { text: "Both represent and edit the same underlying agent logic", correct: true, why: "Correct. They are two representations of one agent script." },
      { text: "They are separate agents that must be deployed independently", correct: false, why: "Incorrect. There is one agent, shown two ways." },
      { text: "Only Canvas View changes are saved to the published agent", correct: false, why: "Incorrect. Edits in either view persist to the same agent." },
      { text: "Script View is read-only and Canvas View is for testing", correct: false, why: "Incorrect. Both views are editable representations." }
    ],
    explanation: "Agent Script offers Canvas View (visual) and Script View (code-like). Editing either updates the same agent logic, so you can switch views freely mid-work.",
    source: "Agentforce documentation on Agent Script views",
    sourceUrl: "https://developer.salesforce.com/docs/ai/agentforce/guide/agent-script.html"
  }
);
