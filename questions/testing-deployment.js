// ============ TESTING, DEPLOYMENT & MAINTENANCE ============
QUESTIONS.push(
  {
    id: "tdm1",
    category: "testing-deployment",
    type: "multi",
    question: "Which of the following are true of the Agentforce Testing Center? (Select all that apply)",
    options: [
      { text: "Tests should be run in a sandbox — testing agents can modify CRM data", correct: true, why: "Correct. Salesforce explicitly warns to use the Testing Center only in sandboxes." },
      { text: "Test cases can be provided via a CSV template with utterances and expected outcomes", correct: true, why: "Correct." },
      { text: "It can use generative AI to create test scenarios automatically", correct: true, why: "Correct." },
      { text: "It is the recommended way to test agents directly in production", correct: false, why: "Incorrect. Testing in production is explicitly discouraged." },
      { text: "It deploys agents between orgs as part of the release process", correct: false, why: "Incorrect. Deployment uses change sets, DevOps Center, or CLI." },
      { text: "Test runs that never touch CRM data in any org", correct: false, why: "Incorrect. Tests can modify data, which is why sandbox use is required." },
      { text: "A requirement that the agent be deactivated before testing", correct: false, why: "Incorrect. No such deactivation requirement exists." },
      { text: "Test results that bypass the Einstein Trust Layer for speed", correct: false, why: "Incorrect. Every invocation passes through the Trust Layer." }
    ],
    explanation: "Testing Center: sandbox-only, CSV- or AI-generated test cases, evaluates expected subagents/actions/responses, supports batch runs. It validates behavior — it does not deploy anything.",
    source: "Trailhead: Set Up Testing Criteria; Understanding Trust in Agentforce Testing Methods; Salesforce press release (Nov 2024)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-agent-testing/set-up-testing-criteria"
  },
  {
    id: "tdm2",
    category: "testing-deployment",
    type: "single",
    question: "After deploying an agent via change set, flows referenced by agent actions arrive in production but don't run. What is the expected behavior?",
    options: [
      { text: "Change-set flows arrive inactive and must be manually activated in the target org", correct: true, why: "Correct. This is standard, deliberate Salesforce behavior — a safety measure." },
      { text: "The deployment failed and must be redone from the sandbox", correct: false, why: "Incorrect. Inactive arrival is expected behavior, not a failure." },
      { text: "Flows automatically activate themselves after 24 hours", correct: false, why: "Incorrect. There is no automatic activation timer." },
      { text: "You must contact Salesforce Support to enable the flows", correct: false, why: "Incorrect. Activation is a normal admin task in the target org." }
    ],
    explanation: "Deployment gotcha: change-set-deployed flows land inactive by design. Activate each flow in production and verify the correct version is active.",
    source: "Trailhead: Deploy an AI Agent with Agentforce; deployment considerations (aiexamcenter overview)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-deployment-quick-look/deploy-an-ai-agent-with-agentforce"
  },
  {
    id: "tdm3",
    category: "testing-deployment",
    type: "single",
    question: "Which tools support migrating Agentforce agents and prompt templates from a sandbox to production?",
    options: [
      { text: "Change Sets, DevOps Center, and the Salesforce CLI (Metadata API)", correct: true, why: "Correct. These support Agentforce/Data 360 metadata migration." },
      { text: "Data Loader exclusively, which handles all metadata types", correct: false, why: "Incorrect. Data Loader moves records, not metadata like agents." },
      { text: "The Einstein Trust Layer setup pages in production", correct: false, why: "Incorrect. Trust Layer settings configure protections, not migration." },
      { text: "The Agentforce Testing Center run history", correct: false, why: "Incorrect. Testing Center runs test suites; it is not a deployment tool." }
    ],
    explanation: "Agent metadata (agents, prompt templates, flows, Apex, permission sets) moves with standard tools: change sets, DevOps Center, or Salesforce CLI — deploy them as coherent packages with all dependencies.",
    source: "Trailhead: Update Agentforce Concepts; Deploy an AI Agent with Agentforce",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-specialist-certification-maintenance-summer-25/get-up-to-date-on-agentforce-concepts"
  },
  {
    id: "tdm4",
    category: "testing-deployment",
    type: "single",
    question: "Which permission approach is correct for the dedicated agent user that a service agent runs as in production?",
    options: [
      { text: "A dedicated integration user with only the minimum permissions needed", correct: true, why: "Correct. Least privilege: the agent user's permissions govern agent access." },
      { text: "The System Administrator profile, to avoid any permission errors", correct: false, why: "Incorrect. The tempting shortcut — always wrong; it would expose far too much." },
      { text: "No user at all — agents run with public access by default", correct: false, why: "Incorrect. Service agents run as a dedicated agent user." },
      { text: "Whatever user happens to be logged into the channel at the time", correct: false, why: "Incorrect. Channel visitors don't carry org permissions; a dedicated user is configured." }
    ],
    explanation: "Pre-deployment checklist: the agent user exists with the right (minimal) permissions, and permission sets are deployed and assigned in the target org.",
    source: "Trailhead: Deploy an AI Agent with Agentforce (Before You Deploy checklist)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-deployment-quick-look/deploy-an-ai-agent-with-agentforce"
  },
  {
    id: "tdm5",
    category: "testing-deployment",
    type: "single",
    question: "A prompt template works in the sandbox but produces different output in production after deployment. What is a likely cause to investigate first?",
    options: [
      { text: "Model configuration differences — settings may not transfer identically between orgs", correct: true, why: "Correct. Model configuration is a known thing that doesn't always travel." },
      { text: "Production LLMs need a warm-up period before producing consistent output", correct: false, why: "Incorrect. There is no model warm-up concept in Agentforce." },
      { text: "The change set corrupted the prompt text during deployment", correct: false, why: "Incorrect. Metadata deployment preserves template content." },
      { text: "Production enforces stricter toxicity masking that rewrites every prompt", correct: false, why: "Incorrect. Trust Layer behavior is consistent, and masking is disabled for agents." }
    ],
    explanation: "Deployment gotcha: verify model selection and configuration (temperature, etc.) in the target org — inconsistent model config is a top cause of sandbox-vs-production output differences.",
    source: "Deployment considerations for AI-201 (aiexamcenter.com overview of official guidance)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-deployment-quick-look/deploy-an-ai-agent-with-agentforce"
  },
  {
    id: "tdm6",
    category: "testing-deployment",
    type: "single",
    question: "What is true about resource consumption when running agent tests?",
    options: [
      { text: "No Einstein Request/Flex Credit consumption, but Data 360 query credits can apply", correct: true, why: "Correct. Tests don't consume Flex Credits; Data 360 queries during tests do." },
      { text: "Tests consume one Flex Credit for every utterance in the test suite", correct: false, why: "Incorrect. Test runs don't consume Flex Credits per the documentation." },
      { text: "Tests are completely free with zero side effects of any kind", correct: false, why: "Incorrect. Data 360 credits can be consumed and tests can modify data." },
      { text: "Tests consume production API calls only when run in a production org", correct: false, why: "Incorrect. Testing is a sandbox activity; the credit rules apply regardless." }
    ],
    explanation: "Testing considerations: no Einstein Request/Flex Credit consumption for tests, but Data 360 queries during tests use Data 360 credits, and tests can modify records — another reason to test in sandboxes.",
    source: "Salesforce Developers: Considerations for the Testing API; Trailhead: Set Up Testing Criteria",
    sourceUrl: "https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-get-started.html"
  },
  {
    id: "tdm7",
    category: "testing-deployment",
    type: "single",
    question: "Roughly how large is a single Testing Center test run, and how many test jobs can run concurrently in a window?",
    options: [
      { text: "Up to 1,000 cases per test, with up to 10 jobs in a 10-hour window", correct: true, why: "Correct. These are the documented Testing Center batch limits." },
      { text: "10 cases per test, with only 1 job permitted per day", correct: false, why: "Incorrect. Far below the documented limits." },
      { text: "Unlimited cases and jobs with no throttling whatsoever", correct: false, why: "Incorrect. There are defined limits (1,000 cases; 10 jobs/10 hours)." },
      { text: "100 cases per test, with 50 jobs permitted per hour", correct: false, why: "Incorrect. Not the documented figures." }
    ],
    explanation: "Testing Center scales: batch tests via CSV templates, up to 1,000 cases per test, up to 10 test jobs in a 10-hour window — enabling faster development cycles.",
    source: "Trailhead: Update Agentforce Concepts for Certification Success (Summer '25 maintenance)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-specialist-certification-maintenance-summer-25/get-up-to-date-on-agentforce-concepts"
  },
  {
    id: "tdm8",
    category: "testing-deployment",
    type: "single",
    question: "Instead of testing one utterance at a time, you want to evaluate how the agent handles a full simulated conversation with a 'frustrated customer' persona, scored on task resolution. Which capability does this?",
    options: [
      { text: "Conversation-level testing with predefined personas", correct: true, why: "Correct. Personas drive multi-turn simulated conversations scored on outcomes." },
      { text: "Turn-level CSV testing with expected response matching", correct: false, why: "Incorrect. Traditional testing evaluated isolated single exchanges." },
      { text: "The Testing API's turn-level resources only", correct: false, why: "Incorrect. Turn-level tests evaluate single request/response pairs." },
      { text: "Session tracing in the production org", correct: false, why: "Incorrect. Tracing observes real sessions; it doesn't simulate tests." }
    ],
    explanation: "Conversation-level testing moves beyond turn-by-turn evaluation: personas drive multi-turn simulated conversations, scored on outcomes like task resolution (voice agents supported too).",
    source: "Salesforce Blog: AI Agents Are Advancing Rapidly — Is Your Testing Strategy Keeping Up? (2026)",
    sourceUrl: "https://www.salesforce.com/blog/agentforce-testing-center/"
  },
  {
    id: "tdm9",
    category: "testing-deployment",
    type: "single",
    question: "Built-in test evaluations don't measure 'politeness of agent responses.' How can you add that metric to test results?",
    options: [
      { text: "Define a custom scorer in natural language with a pass/fail threshold", correct: true, why: "Correct. Custom evaluations appear as a new column beside built-in metrics." },
      { text: "Edit the agent's instructions to include politeness rules and hope", correct: false, why: "Incorrect. Instructions change behavior; they don't add scoring columns." },
      { text: "Manually read every transcript and score responses yourself", correct: false, why: "Incorrect. That's what automated custom scorers replace." },
      { text: "Request a new built-in metric from Salesforce Support", correct: false, why: "Incorrect. Custom scorers exist precisely for org-specific criteria." }
    ],
    explanation: "Custom evaluations: natural-language criteria, score-level descriptions, example responses, and pass/fail thresholds — surfaced alongside built-in metrics in the testing grid.",
    source: "Salesforce Blog: Testing Strategy 2026 (Custom evaluations); Agentforce Testing API (custom evaluations support)",
    sourceUrl: "https://www.salesforce.com/blog/agentforce-testing-center/"
  },
  {
    id: "tdm10",
    category: "testing-deployment",
    type: "multi",
    question: "Beyond the Testing Center UI, which methods exist for defining and running agent tests? (Select all that apply)",
    options: [
      { text: "Agentforce DX (Salesforce CLI extension) with YAML test definitions", correct: true, why: "Correct. Supports custom evaluations too." },
      { text: "The Agentforce Testing API with code-based test definitions", correct: true, why: "Correct. Metadata API / Connect API access." },
      { text: "Conversation-level and multi-turn testing through the Testing API", correct: true, why: "Correct. Covers handoffs, prompt templates, voice quality." },
      { text: "Data Loader with a special testing mode", correct: false, why: "Incorrect. Data Loader moves records — no testing capability." },
      { text: "Workbench SOQL console queries", correct: false, why: "Incorrect. A query tool, not a testing surface." },
      { text: "Chrome DevTools console scripting against the agent UI", correct: false, why: "Incorrect. Not an official agent testing method." },
      { text: "A SOQL query that lists all agent conversation responses", correct: false, why: "Incorrect. Querying data isn't running agent tests." }
    ],
    explanation: "Three testing surfaces: Testing Center (UI, CSV), Agentforce DX (CLI, YAML), Testing API (code, XML/metadata) — the latter two support custom evaluations.",
    source: "Salesforce Developers: Get Started with Testing Agents",
    sourceUrl: "https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-get-started.html"
  },
  {
    id: "tdm11",
    category: "testing-deployment",
    type: "single",
    question: "Before migrating a fully built Agentforce solution to production, Salesforce recommends which validation step with real users?",
    options: [
      { text: "User Acceptance Testing (UAT) with an initial set of users", correct: true, why: "Correct. Build/test in sandbox → UAT → migrate with standard tools." },
      { text: "A public beta opened to all customers worldwide", correct: false, why: "Incorrect. UAT with a controlled initial user set is recommended." },
      { text: "Direct production deployment with no user testing at all", correct: false, why: "Incorrect. Skipping validation risks disrupting business and data." },
      { text: "A/B testing two LLM providers in production simultaneously", correct: false, why: "Incorrect. Not a recommended deployment practice." }
    ],
    explanation: "Release path: sandbox testing (Testing Center) → UAT with initial users → production migration via standard deployment tools.",
    source: "Salesforce Press Release: Agentforce Testing Center Announcement (UAT guidance)",
    sourceUrl: "https://www.salesforce.com/news/press-releases/2024-11-20/agentforce-testing-center-announcement/"
  },
  {
    id: "tdm12",
    category: "testing-deployment",
    type: "single",
    question: "A deployment connection for change sets can exist between which orgs?",
    options: [
      { text: "Orgs affiliated with the same production org (prod and its sandboxes)", correct: true, why: "Correct. Connections only work between orgs sharing the same production parent." },
      { text: "Any two Salesforce orgs anywhere in the world", correct: false, why: "Incorrect. Unaffiliated orgs can't have deployment connections." },
      { text: "Only production org to production org relationships", correct: false, why: "Incorrect. Prod↔sandbox and sandbox↔sandbox are typical directions." },
      { text: "Sandbox to any other sandbox, regardless of origin", correct: false, why: "Incorrect. Both sandboxes must originate from the same production org." }
    ],
    explanation: "Change sets require a deployment connection between orgs affiliated with the same production org — a common exam detail.",
    source: "Trailhead: Update Agentforce Concepts (Deploy Agents with Change Sets)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-specialist-certification-maintenance-summer-25/get-up-to-date-on-agentforce-concepts"
  },
  {
    id: "tdm13",
    category: "testing-deployment",
    type: "multi",
    question: "Which permissions are required to work with change sets for Agentforce deployments? (Select all that apply)",
    options: [
      { text: "Create and Upload Change Sets — for uploading outbound change sets", correct: true, why: "Correct." },
      { text: "Deploy Change Sets and Modify Metadata Through Metadata API Functions", correct: true, why: "Correct. Required for inbound deployment and connection editing." },
      { text: "View Setup and Views only", correct: false, why: "Incorrect. Viewing setup doesn't permit change set operations." },
      { text: "API Enabled only", correct: false, why: "Incorrect. API Enabled alone doesn't grant deploy/upload rights." },
      { text: "No special permissions — any admin has them implicitly", correct: false, why: "Incorrect. These specific system permissions must be granted." },
      { text: "Manage Customers permission for cross-org deployments", correct: false, why: "Incorrect. Not a change set requirement." },
      { text: "Modify All Data to move Agentforce metadata between orgs", correct: false, why: "Incorrect. That broad permission isn't what change sets require." }
    ],
    explanation: "Change set permissions: Create and Upload Change Sets (outbound); Deploy Change Sets + Modify Metadata Through Metadata API Functions (inbound deployment and connection editing).",
    source: "Trailhead: Update Agentforce Concepts (change set permission requirements)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-specialist-certification-maintenance-summer-25/get-up-to-date-on-agentforce-concepts"
  },
  {
    id: "tdm14",
    category: "testing-deployment",
    type: "single",
    question: "When validating an inbound change set in the destination org, what code-coverage requirement must the org meet for a successful deployment?",
    options: [
      { text: "A minimum of 75% code coverage", correct: true, why: "Correct. Salesforce requires at least 75% Apex coverage for deployments." },
      { text: "100% code coverage across all classes", correct: false, why: "Incorrect. The platform minimum is 75%." },
      { text: "50% code coverage is sufficient", correct: false, why: "Incorrect. Below the requirement." },
      { text: "No coverage requirement exists for any deployment", correct: false, why: "Incorrect. Coverage is enforced on deployments containing Apex." }
    ],
    explanation: "Standard Salesforce deployment rule applies to Agentforce packages containing Apex: validate the change set and confirm the 75% minimum code coverage.",
    source: "Trailhead: Update Agentforce Concepts (Validate the Change Set)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-specialist-certification-maintenance-summer-25/get-up-to-date-on-agentforce-concepts"
  },
  {
    id: "tdm15",
    category: "testing-deployment",
    type: "single",
    question: "Why should an agent's metadata (planner bundle, prompt templates, flows, Apex, permission sets) be deployed as one coherent package?",
    options: [
      { text: "Deployment tools don't resolve dependencies — referenced items must travel or exist", correct: true, why: "Correct. Splitting deployments invites inconsistencies and runtime errors." },
      { text: "Salesforce only accepts one deployment per org per day", correct: false, why: "Incorrect. No such limit exists." },
      { text: "Change sets cannot contain multiple component types", correct: false, why: "Incorrect. Change sets support many types; packaging is about coherence." },
      { text: "It reduces Flex Credit consumption in the target org", correct: false, why: "Incorrect. Deployment packaging has no runtime cost effect." }
    ],
    explanation: "A complete package carries the agent bundle plus every dependency (record types, fields, metadata). Verify dependencies exist in the target org BEFORE deploying to prevent runtime errors.",
    source: "AI-201 deployment guidance (aiexamcenter overview); Trailhead: Deploy an AI Agent with Agentforce",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-deployment-quick-look/deploy-an-ai-agent-with-agentforce"
  },
  {
    id: "tdm16",
    category: "testing-deployment",
    type: "single",
    question: "An agent is freshly deployed and activated in production. What should happen before end users are exposed to it?",
    options: [
      { text: "Test it in Agentforce Builder to confirm behavior in the production environment", correct: true, why: "Correct. Sandbox success doesn't guarantee production behavior." },
      { text: "Wait for a model warm-up period to elapse first", correct: false, why: "Incorrect. There is no AI model warm-up concept." },
      { text: "Enable the agent for everyone immediately to gather fast feedback", correct: false, why: "Incorrect. That exposes untested behavior to real customers." },
      { text: "Redeploy the agent a second time to be safe", correct: false, why: "Incorrect. Redeployment isn't the verification step." }
    ],
    explanation: "Deploy → activate → verify in Builder → then expose. Sandbox-tested configuration can still behave differently in production (model config, permissions, flow versions).",
    source: "AI-201 deployment guidance; Trailhead: Deploy an AI Agent with Agentforce",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-deployment-quick-look/deploy-an-ai-agent-with-agentforce"
  },
  {
    id: "tdm17",
    category: "testing-deployment",
    type: "multi",
    question: "Which items belong on the pre-deployment checklist for an Agentforce agent? (Select all that apply)",
    options: [
      { text: "The agent user exists in the target org with correct (minimal) permissions", correct: true, why: "Correct." },
      { text: "Required licenses and enabled features verified in the target org", correct: true, why: "Correct." },
      { text: "All deployed flows have the correct version activated", correct: true, why: "Correct. Flows arrive inactive from change sets." },
      { text: "Embedded Service web deployments published if the agent uses them", correct: true, why: "Correct." },
      { text: "The production LLM pre-trained on the agent's topics", correct: false, why: "Incorrect. No model training is part of deployment." },
      { text: "A backup email inbox monitored by the agent's vendor", correct: false, why: "Incorrect. Not part of the deployment checklist." },
      { text: "Rewriting all existing Flows to run through the agent", correct: false, why: "Incorrect. Only the agent's own dependencies need to be ready." },
      { text: "Purchasing additional Data 360 storage before deploying", correct: false, why: "Incorrect. No such prerequisite is part of the checklist." }
    ],
    explanation: "Checklist: built/tested agent, agent user with permissions, channel readiness, licenses/features enabled, metadata deployed, flows activated, permission sets assigned, web deployments published, agent active.",
    source: "Trailhead: Deploy an AI Agent with Agentforce (Before You Deploy / basic steps)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-deployment-quick-look/deploy-an-ai-agent-with-agentforce"
  },
  {
    id: "tdm18",
    category: "testing-deployment",
    type: "single",
    question: "Where does Salesforce recommend prototyping, configuring, and testing Agentforce agents before production?",
    options: [
      { text: "In sandboxes — which now have access to Data 360 and Agentforce", correct: true, why: "Correct. Sandboxes support the full lifecycle pre-production." },
      { text: "In a shared Developer Edition org used by the whole team", correct: false, why: "Incorrect. Sandboxes of the production org are the recommended environment." },
      { text: "Directly in production behind a temporary permission restriction", correct: false, why: "Incorrect. Testing in production can modify records and consume credits." },
      { text: "In the Trailhead playground only", correct: false, why: "Incorrect. Playgrounds are for learning, not enterprise lifecycles." }
    ],
    explanation: "Sandbox support for Agentforce and Data 360 is generally available, enabling secure pre-production testing of the full AI and data lifecycle.",
    source: "Salesforce Press Release: Agentforce Testing Center Announcement; Trailhead: Understanding Trust in Agentforce Testing Methods",
    sourceUrl: "https://www.salesforce.com/news/press-releases/2024-11-20/agentforce-testing-center-announcement/"
  },
  {
    id: "tdm19",
    category: "testing-deployment",
    type: "single",
    question: "Your agent gains three new actions and a new subagent after the initial test suite was built. What should you do with testing?",
    options: [
      { text: "Add new test cases covering the new actions — tests grow with the agent", correct: true, why: "Correct. Salesforce guidance: add tests as agents get updated or gain actions." },
      { text: "Keep the original suite — regression testing is sufficient", correct: false, why: "Incorrect. Old tests don't exercise new capabilities." },
      { text: "Delete the old suite and start over from scratch", correct: false, why: "Incorrect. Existing tests still provide regression value." },
      { text: "Skip testing — the LLM handles new actions automatically", correct: false, why: "Incorrect. New actions introduce routing/execution risks needing tests." }
    ],
    explanation: "Testing is continuous: expand test suites as the agent grows so business changes remain covered before each release.",
    source: "Trailhead: Understanding Trust in Agentforce Testing Methods",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-agent-testing/trust-your-agents"
  },
  {
    id: "tdm20",
    category: "testing-deployment",
    type: "single",
    question: "After a Testing Center run, what do the results let you see?",
    options: [
      { text: "Successes and failures, including which subagents and actions were chosen", correct: true, why: "Correct. Results pinpoint failures to guide instruction and guardrail fixes." },
      { text: "Only the final response text for each test case", correct: false, why: "Incorrect. Results include evaluation of expected subagents and actions." },
      { text: "Production user feedback gathered during the test window", correct: false, why: "Incorrect. Testing Center evaluates test cases, not live feedback." },
      { text: "Flex Credit consumption broken down per test", correct: false, why: "Incorrect. Cost tracking is the Digital Wallet's role." }
    ],
    explanation: "Test results surface pass/fail per case plus which subagents/actions were chosen — feeding directly into instruction, scope, and guardrail adjustments in Builder.",
    source: "Trailhead: Understanding Trust in Agentforce Testing Methods; Set Up Testing Criteria",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-agent-testing/trust-your-agents"
  },
  {
    id: "tdm21",
    category: "testing-deployment",
    type: "single",
    question: "An agent action references an activated prompt template from the sandbox. After deploying the agent to production, the template doesn't appear as an available action. What is the most likely cause?",
    options: [
      { text: "The prompt template wasn't deployed to (or activated in) the production org", correct: true, why: "Correct. Templates must exist AND be activated in the target org." },
      { text: "Production orgs block prompt templates from being used as actions", correct: false, why: "Incorrect. Templates work in production once deployed and activated." },
      { text: "The template needs to be recreated from scratch in production", correct: false, why: "Incorrect. Deploy it via change set/CLI rather than rebuilding." },
      { text: "The agent must be deactivated before templates can be attached", correct: false, why: "Incorrect. Deactivation isn't the fix for a missing component." }
    ],
    explanation: "Dependency check: referenced prompt templates (and flows) must be deployed to the target org and activated there before the agent action can reference them.",
    source: "Trailhead: Agent Actions — Enhance Your Prompt Skills Today (template activation note); deployment dependency guidance",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/custom-service-agents-with-prompt-builder-and-agentforce/bring-your-prompt-to-life-with-agent-actions"
  },
  {
    id: "tdm22",
    category: "testing-deployment",
    type: "single",
    question: "You deployed and activated the agent, but the chat widget doesn't appear on the Experience Cloud site. What is the most likely missed step?",
    options: [
      { text: "The Embedded Service web deployment wasn't published in the target org", correct: true, why: "Correct. Channel deployments must be published — a checklist step." },
      { text: "The agent needs 24 hours to propagate across the site", correct: false, why: "Incorrect. There's no propagation delay concept." },
      { text: "Experience Cloud doesn't support Agentforce agents", correct: false, why: "Incorrect. Digital experience is a primary agent channel." },
      { text: "The LLM provider is unreachable from the site", correct: false, why: "Incorrect. A provider issue wouldn't prevent the widget from rendering." }
    ],
    explanation: "Channel readiness is part of deployment: embed/publish the web deployment (or configure the channel) in the target org, then verify the agent responds there.",
    source: "Trailhead: Deploy an AI Agent with Agentforce (checklist steps 5, 10)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-deployment-quick-look/deploy-an-ai-agent-with-agentforce"
  },
  {
    id: "tdm23",
    category: "testing-deployment",
    type: "single",
    question: "What levels of testing does Agentforce Testing Center support for agents and prompt templates?",
    options: [
      { text: "Turn-level checks and full multi-turn conversation tests", correct: true, why: "Correct. Testing Center evaluates single turns and whole conversations." },
      { text: "Only unit tests written in Apex against the template", correct: false, why: "Incorrect. Template and agent testing isn't limited to Apex unit tests." },
      { text: "Only load tests that measure responses under heavy traffic", correct: false, why: "Incorrect. Load testing isn't what Testing Center provides." },
      { text: "Only regression tests triggered by every production deploy", correct: false, why: "Incorrect. Testing Center tests aren't tied to deploy triggers." }
    ],
    explanation: "Agentforce Testing Center lets you validate agents and prompt templates at the turn level (single response quality) and at the conversation level (multi-turn behavior), catching issues before deployment.",
    source: "Agentforce Testing Center documentation",
    sourceUrl: "https://help.salesforce.com/s/articleView?id=testing_center_overview.htm"
  }
);
