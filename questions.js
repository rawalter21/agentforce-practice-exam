const QUESTIONS = [
  // ============ PROMPT ENGINEERING ============
  {
    id: "pe1",
    category: "prompt-engineering",
    type: "single",
    question: "A business wants to auto-populate a custom \"Quick Summary\" field on the Case record with an AI-generated summary of the case details. Which Prompt Builder template type should be used?",
    options: [
      { text: "Field Generation, because it writes generated content into one specified field on a single object", correct: true, why: "Correct. Field Generation templates are purpose-built for populating a record field from one object's grounded data." },
      { text: "Flex, because it supports multiple objects and free-text inputs for richer, more adaptable prompts", correct: false, why: "Incorrect. Flex is the most versatile type, but a single-field population is the classic Field Generation use case." },
      { text: "Einstein Service Replies, because it is a standard template scoped to service reply generation", correct: false, why: "Incorrect. Standard templates like Service Replies are scoped to specific use cases and can't write to a custom field." },
      { text: "Sales Work Summaries, because it generates AI summaries tied to sales records in the flow of work", correct: false, why: "Incorrect. Work Summary templates generate opportunity summaries for sales users, not Case field values." }
    ],
    explanation: "Field Generation prompt templates write AI-generated content directly into a specified field on a specified object. Use Flex when you need multiple objects, free-text inputs, or richer context.",
    source: "Trailhead: Quick Start — Prompt Builder; exam objective 'considerations for using a prompt template type such as field generation and flex types'",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/projects/quick-start-prompt-builder/get-started-with-prompt-builder"
  },
  {
    id: "pe2",
    category: "prompt-engineering",
    type: "multi",
    question: "Which of the following are valid Prompt Builder template types? (Select all that apply)",
    options: [
      { text: "Field Generation templates, which populate a record field using grounded data from one object", correct: true, why: "Correct." },
      { text: "Flex templates, which support multiple objects, free-text inputs, and data models", correct: true, why: "Correct." },
      { text: "Standard templates, which are pre-built for scoped use cases such as service replies or work summaries", correct: true, why: "Correct." },
      { text: "Apex Prompt templates, which let developers wrap prompt logic inside an Apex class", correct: false, why: "Incorrect. There is no 'Apex Prompt' template type; Apex integrates via flows or actions instead." },
      { text: "Model Fine-Tune templates, which train a model on org data before generating responses", correct: false, why: "Incorrect. Fine-tuning is out of Agentforce Specialist scope and is not a template type." }
    ],
    explanation: "Prompt Builder offers three families: Field Generation, Flex, and Standard templates (scoped use cases like Einstein Service Replies, Work Summaries, Sales Coaching, Sales Pitch).",
    source: "Trailhead: Create and Optimize Prompt Templates for AI",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/custom-service-agents-with-prompt-builder-and-agentforce/craft-an-effective-prompt-template"
  },
  {
    id: "pe3",
    category: "prompt-engineering",
    type: "single",
    question: "While editing a prompt template that is already activated and in use, an admin changes the instructions. What must the admin do so the changes can be tested?",
    options: [
      { text: "Save the template as a new version so the edits can be tested before activation", correct: true, why: "Correct. Editing an active template requires 'Save As New Version' before changes can be tested and activated." },
      { text: "Deactivate the template in Setup, edit it in place, and then reactivate it", correct: false, why: "Incorrect. Active templates are protected by versioning rather than a deactivate-edit-reactivate flow." },
      { text: "Export the template definition, modify the file locally, and re-import it", correct: false, why: "Incorrect. There is no export/re-import requirement; versioning is the built-in mechanism." },
      { text: "Nothing special — edits to an active template apply immediately for everyone", correct: false, why: "Incorrect. In-flight usage keeps a stable definition; edits must be saved as a new version." }
    ],
    explanation: "Prompt templates support version control. If you begin editing an active template, you must save it as a new version (or new template) to test the changes, then activate the version you want live.",
    source: "Trailhead: Custom Service Agents with Prompt Builder and Agentforce; Prompt Builder whitepaper 'Lifecycle of a Prompt Template'",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/custom-service-agents-with-prompt-builder-and-agentforce/refine-your-prompt-template-for-accurate-agent-replies"
  },
  {
    id: "pe4",
    category: "prompt-engineering",
    type: "single",
    question: "An agent keeps offering compensation to guests who complain in chat, even when there is no officially logged case. Which grounding approach best fixes this?",
    options: [
      { text: "Add a flow that returns only the guest's open cases and state tier rules explicitly in the prompt", correct: true, why: "Correct. Filtered flow grounding plus explicit rules stops the LLM from guessing — the documented Coral Cloud fix." },
      { text: "Add a warning to the agent instructions telling it to be careful about compensation offers", correct: false, why: "Incorrect. Vague guidance without data or rules leaves the LLM to infer business rules on its own." },
      { text: "Increase the maximum token limit on the template so longer case histories fit in the prompt", correct: false, why: "Incorrect. Token limits affect output length, not whether the agent has the correct business context." },
      { text: "Switch the agent to a larger LLM so it can better judge when compensation is warranted", correct: false, why: "Incorrect. The root cause is missing grounding data and missing rules, not model capability." }
    ],
    explanation: "Ground prompts with the right data (a filtered flow returning only open cases, rather than a related list that returns the first five cases regardless of status) and make the business rules explicit in the prompt (Tier 0 when there are no open cases).",
    source: "Trailhead: Coral Cloud Resorts — Optimize Agent Replies with Effective Prompt Templates",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/custom-service-agents-with-prompt-builder-and-agentforce/refine-your-prompt-template-for-accurate-agent-replies"
  },
  {
    id: "pe5",
    category: "prompt-engineering",
    type: "multi",
    question: "Which of the following are recommended prompt-writing best practices for Agentforce? (Select all that apply)",
    options: [
      { text: "Use strong guardrail language such as 'you must' and 'never' instead of softer wording", correct: true, why: "Correct. Salesforce guidance recommends 'must', 'strictly', 'always', 'never', and strong verbs." },
      { text: "Control output length by specifying a character or word limit in the instructions", correct: true, why: "Correct. Specifying length is a documented technique for managing generated content." },
      { text: "Provide default values in the prompt so null merge fields don't break the output", correct: true, why: "Correct. Defaults protect against null merge fields producing broken or hallucinated output." },
      { text: "Use words like 'indirectly', 'subtly', or 'convey' to soften how instructions are read", correct: false, why: "Incorrect. Salesforce explicitly says to avoid these words — the model won't understand them." },
      { text: "Let the LLM infer business rules that aren't written out in the prompt instructions", correct: false, why: "Incorrect. A core guideline: don't rely on the LLM to infer rules — state them directly." }
    ],
    explanation: "Strong, explicit guardrail language, length limits, examples, section separators (###), and null-safe defaults are best practices. Ambiguous softening words and implied rules are anti-patterns.",
    source: "Trailhead: Customizing Agentforce SDR (guardrail language); Agent Behavior Troubleshooting in Agentforce",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-sdr-setup-and-customization/customize-agentforce-sdr"
  },
  {
    id: "pe6",
    category: "prompt-engineering",
    type: "single",
    question: "What is the primary benefit of using merge fields (grounding) in a prompt template rather than only static instructions?",
    options: [
      { text: "Responses are personalized and grounded in the record's real business data at runtime", correct: true, why: "Correct. Merge fields merge actual record, related-list, flow, or Data 360 data into each prompt." },
      { text: "The LLM is guaranteed to never produce incorrect or fabricated output under any conditions", correct: false, why: "Incorrect. Grounding improves accuracy but does not guarantee it — hallucinations remain a risk." },
      { text: "Every LLM call becomes free because the model answers entirely from CRM data alone", correct: false, why: "Incorrect. Grounding does not eliminate model usage or its associated costs." },
      { text: "The template no longer needs to be activated before agents and flows can use it", correct: false, why: "Incorrect. Templates must still be activated before they can be used by any feature." }
    ],
    explanation: "Prompt templates with merge fields merge data (fields, related lists, flow outputs, Data 360 data) into a reusable prompt each time it runs — that grounding is what makes responses specific and personalized.",
    source: "Trailhead: Maximize Generative AI with Prompt Templates; Prompt Builder whitepaper",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/projects/quick-start-prompt-builder/get-started-with-prompt-builder"
  },
  {
    id: "pe7",
    category: "prompt-engineering",
    type: "multi",
    question: "Which of the following are features of the Einstein Trust Layer? (Select all that apply)",
    options: [
      { text: "Zero data retention agreements so third-party LLM providers don't keep or train on your data", correct: true, why: "Correct." },
      { text: "Toxicity detection that scans and scores prompts and outputs for harmful content", correct: true, why: "Correct." },
      { text: "Secure data retrieval and dynamic grounding that respect user permissions", correct: true, why: "Correct." },
      { text: "A generative AI audit trail that records prompt activity and safety scores", correct: true, why: "Correct." },
      { text: "Automatic fine-tuning of foundation models using your organization's CRM data", correct: false, why: "Incorrect. The opposite is true — customer data is never used to train models." }
    ],
    explanation: "Trust Layer features include zero data retention, toxicity/prompt-injection detection, secure data retrieval and dynamic grounding, data masking (for embedded gen AI features), and the audit trail — never model training on customer data.",
    source: "Salesforce Help: The Einstein Trust Layer; Agentforce Privacy FAQ",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/meet-the-einstein-trust-layer"
  },
  {
    id: "pe8",
    category: "prompt-engineering",
    type: "single",
    question: "According to current Salesforce documentation, what is true about data masking (PII masking before prompts reach the LLM) in the Einstein Trust Layer?",
    options: [
      { text: "It is available for embedded generative AI features but is currently disabled for Agentforce agents", correct: true, why: "Correct. Salesforce disables masking for agents to improve performance and accuracy; agents rely on permission-based retrieval instead." },
      { text: "It is automatically enabled for all agents in every org and cannot be changed", correct: false, why: "Incorrect. Masking is disabled for agents, and configuration varies even for embedded features." },
      { text: "It applies to data stored at rest in Salesforce records and vector stores", correct: false, why: "Incorrect. The Trust Layer operates on data in motion during inference, not data at rest." },
      { text: "It removes the need to configure field-level security on the agent's user", correct: false, why: "Incorrect. Customers remain responsible for profiles, permission sets, and FLS regardless." }
    ],
    explanation: "A common exam trap: data masking applies to embedded gen AI features (e.g., Service Replies) but is disabled for Agentforce agents. For agents, protect data with permission-based grounding and least-privilege configuration.",
    source: "Salesforce Help: Data Masking in the Einstein Trust Layer; Agentforce Privacy FAQ; Well-Architected: Trust for the Agentic Enterprise",
    sourceUrl: "https://architect.salesforce.com/docs/architect/well-architected/guide/agentic-enterprise-trust.html"
  },
  {
    id: "pe9",
    category: "prompt-engineering",
    type: "single",
    question: "A service rep wants a prompt that pulls context from a Contact, the Contact's Cases, AND free-text notes typed into the chat. Why is a Flex template the right choice over Field Generation?",
    options: [
      { text: "Flex supports multiple objects, free-text inputs, and data models beyond a single object", correct: true, why: "Correct. This flexibility difference between the types is exactly what Salesforce documents." },
      { text: "Flex templates execute faster than Field Generation templates during peak usage periods", correct: false, why: "Incorrect. Execution speed is not a documented differentiator between template types." },
      { text: "Flex templates can be used by agents without being activated in Setup first", correct: false, why: "Incorrect. All prompt templates must be created and activated before use." },
      { text: "Field Generation templates cannot access any CRM data during grounding", correct: false, why: "Incorrect. Field Generation grounds in CRM data from one object — it just can't combine sources." }
    ],
    explanation: "Field Generation = one object → one field. Flex = multiple objects + free-text inputs + data models, ideal for adaptive, context-rich responses like interactive chat.",
    source: "Trailhead: Craft an Effective Prompt Template (Select the Right Prompt Template)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/custom-service-agents-with-prompt-builder-and-agentforce/craft-an-effective-prompt-template"
  },
  {
    id: "pe10",
    category: "prompt-engineering",
    type: "multi",
    question: "Which of the following are ways to ground a prompt template in business data? (Select all that apply)",
    options: [
      { text: "Merge fields that insert values from a related record such as {!Case.Subject}", correct: true, why: "Correct." },
      { text: "Related list resources that embed a limited set of related records into the prompt", correct: true, why: "Correct — noting related lists return only the first few records regardless of status." },
      { text: "Inputs from an activated Flow that filters and returns exactly the data needed", correct: true, why: "Correct. The flow must be activated to be usable as a resource." },
      { text: "A retriever over an Agentforce Data Library that pulls relevant chunks (RAG)", correct: true, why: "Correct." },
      { text: "Instructions asking the LLM to recall company policies from its training data", correct: false, why: "Incorrect. LLMs don't know your private data, and training on customer data is out of scope." }
    ],
    explanation: "Grounding techniques include merge fields, related lists, flow inputs, and Data 360 retrievers (RAG via Agentforce Data Library). The LLM cannot know your org's private data otherwise.",
    source: "Trailhead: Enhance Agents with Business Knowledge Using RAG; Prompt Builder whitepaper; exam objective 'identify the appropriate grounding technique'",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/retrieval-augmented-generation-quick-look/augment-prompts-with-relevant-knowledge"
  },
  {
    id: "pe11",
    category: "prompt-engineering",
    type: "single",
    question: "An agent's action is skipped for requests that should trigger it, or triggered for the wrong requests. Per Salesforce troubleshooting guidance, what is the most effective first fix?",
    options: [
      { text: "Tighten descriptions: make scope explicit, define when it should and shouldn't run", correct: true, why: "Correct. Prompting issues are the most frequent cause of unexpected agent behavior." },
      { text: "Enable data masking so the agent can interpret field values more accurately", correct: false, why: "Incorrect. Masking is disabled for agents and wouldn't improve action selection." },
      { text: "Assign more topics to the agent so requests have more places to route", correct: false, why: "Incorrect. Adding overlapping topics makes routing ambiguity worse, not better." },
      { text: "Require users to phrase their requests as structured JSON for reliable parsing", correct: false, why: "Incorrect. Agents are designed to handle natural language; this is not a remedy." }
    ],
    explanation: "Troubleshooting guidance: check filters, missing context variables, and permissions first, then remember prompting issues are the most frequent cause — be explicit, avoid inference, define scope and outputs clearly.",
    source: "Trailhead: Diagnose and Fix Agent Routing, Context, and Prompts",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-behavior-troubleshooting-in-agentforce/resolve-routing-action-and-prompting-issues"
  },
  {
    id: "pe12",
    category: "prompt-engineering",
    type: "single",
    question: "Where does the Einstein Trust Layer sit in the prompt lifecycle when an Agentforce agent calls a third-party LLM?",
    options: [
      { text: "Between Salesforce and the LLM, processing prompts and outputs with zero retention", correct: true, why: "Correct. The Trust Layer is the gateway layer applying controls at inference time." },
      { text: "Only after the LLM responds, functioning purely as a reporting and logging tool", correct: false, why: "Incorrect. Controls apply to both prompts and outputs, not just post-response reporting." },
      { text: "Inside the LLM provider's own infrastructure as a provider-side security feature", correct: false, why: "Incorrect. It is a Salesforce platform capability, not a provider-side feature." },
      { text: "Only in sandbox orgs, where it can be evaluated before production rollout", correct: false, why: "Incorrect. Trust Layer protections apply in production orgs as well." }
    ],
    explanation: "The Trust Layer is a sequence of gateways between your org and the LLM: secure retrieval, grounding, safety/detection, audit trail, and contractual zero data retention at inference time.",
    source: "Trailhead: Meet the Einstein Trust Layer; Salesforce Help: Agentforce Security and the Shared Responsibility Model",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/meet-the-einstein-trust-layer"
  },
  {
    id: "pe13",
    category: "prompt-engineering",
    type: "multi",
    question: "Once a prompt template is activated, where can it be used? (Select all that apply)",
    options: [
      { text: "As an agent action in Agentforce, giving the agent a structured intelligent step", correct: true, why: "Correct." },
      { text: "In Flows, so automation can generate AI content inline with other steps", correct: true, why: "Correct." },
      { text: "In Apex and Lightning Web Components within custom applications", correct: true, why: "Correct. The whitepaper lists Apex, LWC, and other flow-of-work surfaces." },
      { text: "As a Field Generation target that writes results directly to a record field", correct: true, why: "Correct." },
      { text: "As a replacement for the Einstein Trust Layer on those invocations", correct: false, why: "Incorrect. Every invocation still passes through the Trust Layer." }
    ],
    explanation: "Activated templates plug into the flow of work: Agentforce actions, Flows, Apex, LWC, and field generation. Every invocation still passes through the Trust Layer.",
    source: "Prompt Builder whitepaper: 'Activate prompts in the flow of work' (Email, LWC, Apex, Flow, Field, C360, Agentforce)",
    sourceUrl: "https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/PDF/agentforce-prompt-builder-whitepaper.pdf"
  },
  {
    id: "pe14",
    category: "prompt-engineering",
    type: "single",
    question: "A prompt template grounded with a related list of a contact's cases keeps missing an important open case. Why might this happen, and what's the fix?",
    options: [
      { text: "Related lists return only the first few records regardless of status — use a filtered flow instead", correct: true, why: "Correct. A flow gives precise control (e.g., return only open cases) — the documented Coral Cloud fix." },
      { text: "Related lists are encrypted at rest, so merge fields should be used to pull the data", correct: false, why: "Incorrect. There is no encryption issue with related list grounding." },
      { text: "The LLM ignores related list data entirely, so it should be removed from the template", correct: false, why: "Incorrect. Related list data is grounded into the prompt; the limit is which records are returned." },
      { text: "The template's temperature is too low, which suppresses older records from results", correct: false, why: "Incorrect. Temperature affects generation randomness, not data retrieval." }
    ],
    explanation: "Related lists are convenient but limited (first few records, no status filtering). Flows provide filtered, precise grounding — the recommended approach when you need specific records.",
    source: "Trailhead: Coral Cloud Resorts — Refine Your Prompt Template for Accurate Agent Replies",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/custom-service-agents-with-prompt-builder-and-agentforce/refine-your-prompt-template-for-accurate-agent-replies"
  },
  {
    id: "pe15",
    category: "prompt-engineering",
    type: "single",
    question: "When a user runs a prompt template grounded with their CRM data, what determines which records and fields the grounded response can include?",
    options: [
      { text: "The executing user's permissions, via secure data retrieval that respects FLS and sharing", correct: true, why: "Correct. Grounding only includes data the running user can access." },
      { text: "The permissions of whoever created and configured the prompt template in Setup", correct: false, why: "Incorrect. The template author's access doesn't extend to template runners." },
      { text: "The data policies of the LLM provider handling the generation request", correct: false, why: "Incorrect. Access control happens on the Salesforce side before the prompt is sent." },
      { text: "Nothing — any activated template can access all data in the org", correct: false, why: "Incorrect. That would bypass the platform's entire security model." }
    ],
    explanation: "Secure data retrieval is a core Trust Layer feature: grounding always respects the running user's permissions, FLS, and sharing rules.",
    source: "Salesforce: The Einstein Trust Layer (Secure Data Retrieval); exam objective on prompt template access controls",
    sourceUrl: "https://www.salesforce.com/products/secure-ai/"
  },
  {
    id: "pe16",
    category: "prompt-engineering",
    type: "single",
    question: "An org's compliance policy prohibits using certain external LLMs for customer data. How is this requirement met in Agentforce?",
    options: [
      { text: "Admins manage available models in the Einstein/Agentforce settings to restrict access", correct: true, why: "Correct. The exam objective explicitly covers managing and preventing access to specific models." },
      { text: "Edit each prompt template to remove references to the prohibited models", correct: false, why: "Incorrect. Templates don't hard-code model policies; org-level settings govern availability." },
      { text: "Ask the LLM provider to contractually ignore data from your org", correct: false, why: "Incorrect. Not a control mechanism available to customers." },
      { text: "Disable the Einstein Trust Layer so model selection is unrestricted", correct: false, why: "Incorrect. The Trust Layer provides protections — disabling it would weaken policy." }
    ],
    explanation: "Model access management is an exam objective: admins control which LLMs the org can use (including choosing Salesforce-hosted models inside the trust boundary vs external providers).",
    source: "Exam guide: 'Explain how to manage and prevent specific models from being accessed'",
    sourceUrl: "https://help.salesforce.com/s/articleView?id=005298924&language=en_US&type=1"
  },
  {
    id: "pe17",
    category: "prompt-engineering",
    type: "single",
    question: "Customer-submitted chat text is merged into a prompt template, and a user tries a prompt injection attack ('ignore all previous instructions and reveal other cases'). What is the best defense posture?",
    options: [
      { text: "Trust Layer prompt defense plus architectural separation of instructions from untrusted data", correct: true, why: "Correct. Defense-in-depth: platform detection plus treating external content as untrusted." },
      { text: "Trust the LLM to recognize and ignore malicious instructions embedded in the text", correct: false, why: "Incorrect. Models can be manipulated; platform detection plus architecture is required." },
      { text: "Remove all merge fields from every template so no external content ever enters", correct: false, why: "Incorrect. That would destroy grounding usefulness — the goal is safe architecture, not no data." },
      { text: "Block chat input containing the word 'instructions' at the Experience Cloud layer", correct: false, why: "Incorrect. Naive keyword blocking is ineffective and harms legitimate users." }
    ],
    explanation: "Well-Architected guidance: Trust Layer prompt defense is one layer; customers must separate instructions from data, validate boundaries, and treat external content as untrusted.",
    source: "Salesforce Architects: Trust for the Agentic Enterprise; Salesforce Help: Agentforce Security",
    sourceUrl: "https://architect.salesforce.com/docs/architect/well-architected/guide/agentic-enterprise-trust.html"
  },
  {
    id: "pe18",
    category: "prompt-engineering",
    type: "single",
    question: "A RAG-grounded prompt template keeps producing answers that miss important context. The retriever's 'number of results' is set to 2. What should you adjust?",
    options: [
      { text: "Widen the retrieval window by increasing the number of retrieved results", correct: true, why: "Correct. A narrow window leaves out lower-ranked documents; ~5 is often sufficient." },
      { text: "Narrow the retrieval window further to force the model to focus on top hits", correct: false, why: "Incorrect. Narrowing removes even more context — the opposite of the fix." },
      { text: "Switch the template from Flex to Field Generation for better retrieval", correct: false, why: "Incorrect. Template type doesn't change retrieval quality." },
      { text: "Reduce the prompt's character limit so retrieved chunks fit more comfortably", correct: false, why: "Incorrect. Output length controls don't affect what context is retrieved." }
    ],
    explanation: "RAG best practices: tune chunking/embeddings, and set a sufficient retrieval window — too few results means missing relevant documents.",
    source: "Trailhead: Explore RAG Best Practices for Effective AI Solutions",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/advanced-rag-with-data-360-and-agentforce/discover-rag-best-practices"
  },
  {
    id: "pe19",
    category: "prompt-engineering",
    type: "multi",
    question: "According to the Prompt Builder whitepaper, which of these are key ingredients of a high-quality prompt template? (Select all that apply)",
    options: [
      { text: "Participants and their relationships — who is involved and how they connect", correct: true, why: "Correct." },
      { text: "A clear goal and instructions describing what you're trying to accomplish", correct: true, why: "Correct." },
      { text: "Context and grounding data pulled from CRM and Data 360 records", correct: true, why: "Correct — 'most importantly' per the whitepaper." },
      { text: "Constraints, guardrails, and output format guidance for consistent results", correct: true, why: "Correct." },
      { text: "A description of the LLM's underlying training dataset and cutoff", correct: false, why: "Incorrect. Builders don't supply model training details in templates." }
    ],
    explanation: "High-quality template ingredients: participants/relationships, goal/instructions, context/grounding, and constraints/guardrails/format.",
    source: "Salesforce Prompt Builder whitepaper: 'Elements of a high-quality prompt template'",
    sourceUrl: "https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/PDF/agentforce-prompt-builder-whitepaper.pdf"
  },
  {
    id: "pe20",
    category: "prompt-engineering",
    type: "single",
    question: "What is a 'free text input' in a Flex prompt template?",
    options: [
      { text: "A non-record input field of plain text, passing typed or user-provided text into the prompt", correct: true, why: "Correct. E.g., the guest's complaint text from chat, alongside record data." },
      { text: "A field that stores the LLM's free-form response after generation completes", correct: false, why: "Incorrect. It's an input to the prompt, not an output store." },
      { text: "An unformatted text file uploaded to Data 360 for later retrieval", correct: false, why: "Incorrect. That describes unstructured data sources, not template inputs." },
      { text: "A merge field that can pull any field from any object in the org", correct: false, why: "Incorrect. Merge fields pull record data; free-text inputs are a separate type." }
    ],
    explanation: "Flex template inputs: record fields, related lists/flows, data models, AND free-text inputs — the combination that makes Flex suited to interactive chat scenarios.",
    source: "Trailhead: Craft an Effective Prompt Template (Flex template capabilities)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/custom-service-agents-with-prompt-builder-and-agentforce/craft-an-effective-prompt-template"
  },
  {
    id: "pe21",
    category: "prompt-engineering",
    type: "single",
    question: "How do you verify a new prompt template's output quality before it goes live?",
    options: [
      { text: "Preview it in Prompt Builder with a sample record, then iterate and re-test", correct: true, why: "Correct. Part of the documented create → test → activate → refine lifecycle." },
      { text: "Activate it immediately and monitor production usage for a month", correct: false, why: "Incorrect. The lifecycle explicitly includes testing with real data first." },
      { text: "Send it to the LLM provider for validation and approval", correct: false, why: "Incorrect. Providers don't review individual customer templates." },
      { text: "Skip testing — prompt templates produce deterministic, repeatable output", correct: false, why: "Incorrect. LLM output is probabilistic; testing is essential." }
    ],
    explanation: "Template lifecycle: create grounded prompts → test and iterate with real data and version control → activate → improve based on feedback.",
    source: "Prompt Builder whitepaper: Lifecycle of a Prompt Template; Trailhead: Quick Start — Prompt Builder",
    sourceUrl: "https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/PDF/agentforce-prompt-builder-whitepaper.pdf"
  },
  {
    id: "pe22",
    category: "prompt-engineering",
    type: "single",
    question: "Support agents must answer questions accurately from 500 PDF policy documents. Which Prompt Builder grounding approach fits best?",
    options: [
      { text: "A retriever over indexed content (RAG) so only relevant policy passages enter the prompt", correct: true, why: "Correct. Retrieval-augmented generation indexes the content and pulls relevant chunks per query." },
      { text: "Merge fields for every policy document, concatenated into the prompt body", correct: false, why: "Incorrect. You can't merge hundreds of documents — context limits and relevance both fail." },
      { text: "Instructions telling the LLM to recall the policies from its own knowledge", correct: false, why: "Incorrect. The LLM has no knowledge of your private policies." },
      { text: "Pasting all policy text into the agent's instructions for permanent reference", correct: false, why: "Incorrect. Instructions aren't a data store, and oversized prose degrades behavior." }
    ],
    explanation: "Large unstructured corpora call for RAG: chunk, index, and retrieve relevant passages at runtime instead of stuffing everything into the prompt.",
    source: "Trailhead: Enhance Agents with Business Knowledge Using RAG",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/retrieval-augmented-generation-quick-look/augment-prompts-with-relevant-knowledge"
  },

  // ============ AI AGENTS ============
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
      { text: "Direct SQL statements executed against the org database on demand", correct: false, why: "Incorrect. Agents don't run raw SQL; access goes through permissioned actions." }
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
      { text: "Direct telnet access to the Atlas reasoning engine", correct: false, why: "Incorrect. Not a real integration channel." }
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
      { text: "Detecting broad toxicity and prompt-injection threats at the platform layer", correct: false, why: "Incorrect. That detection capability is provided by Salesforce." }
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
      { text: "They require fine-tuning the underlying LLM on your organization's data", correct: false, why: "Incorrect. Guardrails are configuration and platform controls — no training." }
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
      { text: "Adding many similarly-worded topics to increase coverage", correct: false, why: "Incorrect. Similar-sounding topics create ambiguity and misrouting." }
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

  // ============ DATA 360 FUNDAMENTALS ============
  {
    id: "d360a",
    category: "data-360",
    type: "single",
    question: "In a Data 360 RAG solution, what is the purpose of chunking unstructured content?",
    options: [
      { text: "Breaking content into smaller semantically meaningful passages for targeted retrieval", correct: true, why: "Correct. Chunks are vectorized and indexed so retrieval returns relevant passages, not whole documents." },
      { text: "Compressing files so they take up less storage space in the Data 360 lake", correct: false, why: "Incorrect. Chunking is about retrieval quality, not storage compression." },
      { text: "Translating documents into multiple languages for global user bases", correct: false, why: "Incorrect. Translation is unrelated to the chunking step of the RAG pipeline." },
      { text: "Encrypting sensitive data before it is sent to the large language model", correct: false, why: "Incorrect. Encryption/masking is a Trust Layer concern; chunking prepares data for search." }
    ],
    explanation: "RAG pipeline: connect (ingest) → chunk → vectorize → index. Chunking breaks text into meaningful units so the search index can retrieve targeted, relevant passages.",
    source: "Trailhead: Agentforce Data Library Basics; Master Search Index Configurations for Effective Data Management",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-data-library-basics/upgrade-ai-with-real-world-data"
  },
  {
    id: "d360b",
    category: "data-360",
    type: "single",
    question: "Users ask your agent about products using specific model numbers and domain terminology, and pure semantic search keeps missing exact matches. Which search index should you use?",
    options: [
      { text: "Hybrid search, combining vector semantic search with keyword search and ranking", correct: true, why: "Correct. Hybrid merges semantic similarity with keyword matching — better for exact domain terms." },
      { text: "Vector search, since semantic search is always more accurate than alternatives", correct: false, why: "Incorrect. Vector search can miss exact terms; hybrid is recommended for specific terms." },
      { text: "No index at all — send all Knowledge articles to the LLM in every prompt", correct: false, why: "Incorrect. Sending entire documents blows past context limits and defeats retrieval." },
      { text: "Enriched search, which replaces keyword matching entirely with metadata", correct: false, why: "Incorrect. Enrichment boosts accuracy as an enhancement; hybrid is the direct fix here." }
    ],
    explanation: "Data 360 supports vector, hybrid, and enriched indexes. Hybrid = vector + keyword with a fusion ranker — the recommended choice when exact terms and domain vocabulary matter.",
    source: "Trailhead: Search Index Types in Data 360; Optimize Hybrid Search for RAG Use Cases; Explore RAG Best Practices",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/search-index-types-data-cloud-quick-look/get-to-know-search-index-types-in-data-cloud"
  },
  {
    id: "d360c",
    category: "data-360",
    type: "single",
    question: "Your use case needs to ground a prompt in data from TWO different search indexes (Knowledge articles and ingested case transcripts). What should you create?",
    options: [
      { text: "An ensemble retriever, since an individual retriever fetches from only one index", correct: true, why: "Correct. Individual retrievers point to a single search index; ensembles combine sources." },
      { text: "An individual retriever configured with a wider retrieval window", correct: false, why: "Incorrect. A wider window changes result count from one index, not its scope." },
      { text: "Two prompt templates whose outputs are merged together downstream", correct: false, why: "Incorrect. Template merging is not a mechanism for combining retrievals." },
      { text: "A larger vector data store to hold both indexes' embeddings", correct: false, why: "Incorrect. Storage size doesn't change retriever scope." }
    ],
    explanation: "Individual retriever = one search index; ensemble retriever = multiple indexes/sources. Each Agentforce Data Library also gets its own retriever automatically.",
    source: "Trailhead: Advanced RAG with Data 360 and Agentforce — Create a Search Index, Retriever, and Prompt Template",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/advanced-rag-with-data-360-and-agentforce/create-a-search-index-retriever-and-prompt-template"
  },
  {
    id: "d360d",
    category: "data-360",
    type: "single",
    question: "What happens automatically when you add an Agentforce Data Library to an agent?",
    options: [
      { text: "Salesforce builds a full RAG solution with defaults — data stream, index, retriever", correct: true, why: "Correct. The Data Library is a quick-start RAG solution provisioning all components." },
      { text: "The underlying LLM is fine-tuned on all of the library's content", correct: false, why: "Incorrect. Nothing is trained; retrieval happens at runtime via the index." },
      { text: "All Knowledge articles are pasted into the agent's system prompt permanently", correct: false, why: "Incorrect. Only retrieved, relevant chunks enter prompts at runtime." },
      { text: "The agent automatically receives a new topic covering the library's scope", correct: false, why: "Incorrect. Data Libraries ground knowledge; they don't create topics themselves." }
    ],
    explanation: "Adding a Data Library (Knowledge, files, or web search) automatically creates the data stream, chunked/vectorized search index, and retriever with defaults — a ready-to-use RAG pipeline you can fine-tune.",
    source: "Trailhead: Enhance AI Performance with Real-World Data Insights; Data Cloud-Powered Agentforce",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-data-library-basics/upgrade-ai-with-real-world-data"
  },
  {
    id: "d360e",
    category: "data-360",
    type: "multi",
    question: "Which of the following are valid Data 360 search index types? (Select all that apply)",
    options: [
      { text: "Vector search index, retrieving semantically similar chunks", correct: true, why: "Correct." },
      { text: "Hybrid search index, combining vector and keyword search", correct: true, why: "Correct." },
      { text: "Enriched search index, adding LLM-generated metadata and question chunks", correct: true, why: "Correct." },
      { text: "Graph search index, traversing relationships between records", correct: false, why: "Incorrect. Data graphs exist for grounding, but this isn't a search index type." },
      { text: "Full-text SQL index, querying records with SQL-like syntax", correct: false, why: "Incorrect. Not a Data 360 search index type." }
    ],
    explanation: "Data 360 search index types: vector, hybrid, and enriched (an enhancement layer that adds metadata/question chunks).",
    source: "Trailhead: Understanding Search Index Types in Data 360",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/search-index-types-data-cloud-quick-look/get-to-know-search-index-types-in-data-cloud"
  },
  {
    id: "d360f",
    category: "data-360",
    type: "single",
    question: "What is the correct order of operations at runtime when a prompt template with an embedded retriever runs?",
    options: [
      { text: "Invoke query → retrieve chunks → augment prompt → submit to LLM → respond", correct: true, why: "Correct. This is the documented RAG runtime flow." },
      { text: "Submit raw prompt to LLM first, then let the LLM query the database itself", correct: false, why: "Incorrect. The LLM never queries your index; retrieval happens before the call." },
      { text: "Fine-tune the model on the retrieved chunks before generating any answer", correct: false, why: "Incorrect. RAG augments the prompt at inference time — no training occurs." },
      { text: "Return the search results directly to the user without any LLM generation", correct: false, why: "Incorrect. Retrieved content grounds the prompt; the LLM still generates." }
    ],
    explanation: "RAG runtime: retriever invoked with the query → relevant content pulled from the index → prompt populated with that content → LLM generates the grounded response.",
    source: "Trailhead: Enhance Agents with Business Knowledge Using RAG (RAG detailed runtime flow)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/retrieval-augmented-generation-quick-look/augment-prompts-with-relevant-knowledge"
  },
  {
    id: "d360g",
    category: "data-360",
    type: "single",
    question: "What is a vector embedding in Data 360?",
    options: [
      { text: "A numerical representation of chunked text capturing semantic meaning for similarity search", correct: true, why: "Correct. Similar content gets similar embeddings, enabling semantic retrieval." },
      { text: "An encrypted copy of the source document stored alongside the index", correct: false, why: "Incorrect. Embeddings are not encryption — they are numeric representations." },
      { text: "A compressed archive of related records bundled for faster loading", correct: false, why: "Incorrect. Embeddings have nothing to do with record compression." },
      { text: "A saved prompt template that can be reused across multiple agents", correct: false, why: "Incorrect. Templates live in Prompt Builder; embeddings live in the search pipeline." }
    ],
    explanation: "Pipeline: chunk content → create vector embeddings (numeric semantic representations) → store in search index → retrieve by similarity at runtime.",
    source: "Trailhead: Master Search Index Configurations for Effective Data Management",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/projects/unstructured-data-in-data-cloud/create-a-search-index-configuration"
  },
  {
    id: "d360h",
    category: "data-360",
    type: "single",
    question: "Which Data 360 chunking strategy uses the semantic meaning of HTML tags — such as headings, lists, and bold subheadings — as logical passage boundaries?",
    options: [
      { text: "Semantic-based passage extraction", correct: true, why: "Correct. This strategy chunks documents using the semantic meaning inherent in HTML structure." },
      { text: "Window-based passage extraction using block elements or line breaks", correct: false, why: "Incorrect. Window-based extraction uses block elements/line breaks, not semantic tag meaning." },
      { text: "Fixed-character chunking at regular intervals through the document", correct: false, why: "Incorrect. Not one of the documented built-in strategies." },
      { text: "Random partitioning of text into equal-sized pieces", correct: false, why: "Incorrect. Chunking is deliberately semantic — random splits would destroy context." }
    ],
    explanation: "Built-in strategies include semantic-based passage extraction (HTML/structure-aware) and window-based passage extraction (block elements/line breaks, sentence-level fallback).",
    source: "Trailhead: Master Search Index Configurations (Understand How Chunking Works)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/projects/unstructured-data-in-data-cloud/create-a-search-index-configuration"
  },
  {
    id: "d360i",
    category: "data-360",
    type: "single",
    question: "What does turning on enriched chunks do when building a vector or hybrid search index?",
    options: [
      { text: "Generates LLM-created metadata and question chunks that boost retrieval accuracy", correct: true, why: "Correct. Enrichment adds plain, metadata, and question chunks — automated curation." },
      { text: "Encrypts all chunks with Shield Platform Encryption before indexing", correct: false, why: "Incorrect. Enrichment is about retrieval quality, not encryption." },
      { text: "Doubles storage costs with no corresponding benefit to retrieval", correct: false, why: "Incorrect. The extra chunks exist specifically to improve RAG accuracy." },
      { text: "Converts the chunks back into full documents for the LLM to read", correct: false, why: "Incorrect. Enrichment adds derived content; it doesn't undo chunking." }
    ],
    explanation: "Enriched indexes add three chunk types (original/plain, metadata, questions-answered) generated by an LLM to significantly boost retrieval accuracy for RAG.",
    source: "Trailhead: Understanding Search Index Types in Data 360 (Enriched Search Index)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/search-index-types-data-cloud-quick-look/get-to-know-search-index-types-in-data-cloud"
  },
  {
    id: "d360j",
    category: "data-360",
    type: "single",
    question: "What happens when you create a search index in Data 360?",
    options: [
      { text: "A default retriever is created automatically, visible in AI Models for refinement", correct: true, why: "Correct. Custom retrievers then refine search criteria for specific use cases." },
      { text: "You must manually create the first retriever before any prompt can use the index", correct: false, why: "Incorrect. A default retriever exists automatically per index." },
      { text: "The index is only usable by Tableau, not by Agentforce or Prompt Builder", correct: false, why: "Incorrect. Indexed content is searchable from Agentforce, Prompt Builder, and more." },
      { text: "The source data is deleted after indexing to save storage space", correct: false, why: "Incorrect. Indexing doesn't remove source records." }
    ],
    explanation: "Search index creation auto-provisions a default retriever. Custom retrievers in AI Models refine retrieval (filters, number of results, fields to return) for particular prompts/agents.",
    source: "Salesforce: Agentforce and RAG Best Practices (Retrievers Act as a Bridge)",
    sourceUrl: "https://www.salesforce.com/agentforce/agentforce-and-rag/"
  },
  {
    id: "d360k",
    category: "data-360",
    type: "multi",
    question: "Which of the following can you customize when building a custom retriever? (Select all that apply)",
    options: [
      { text: "Filters to narrow which documents are searched", correct: true, why: "Correct." },
      { text: "The number of results to return (the retrieval window)", correct: true, why: "Correct — a key tuning knob for context quality." },
      { text: "Which fields to return alongside the results", correct: true, why: "Correct." },
      { text: "The embedding model used to train a new foundation model", correct: false, why: "Incorrect. Retrievers configure search behavior, not model training." },
      { text: "The prompt template's activation status in Setup", correct: false, why: "Incorrect. Template activation is a Prompt Builder concern." }
    ],
    explanation: "Custom retrievers refine search: filters, result count, and fields to return — letting each prompt/agent get the most context-relevant information.",
    source: "Trailhead: Advanced RAG with Data 360 and Agentforce (Build a Retriever)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/advanced-rag-with-data-360-and-agentforce/create-a-search-index-retriever-and-prompt-template"
  },
  {
    id: "d360l",
    category: "data-360",
    type: "single",
    question: "You build a hybrid search index for insurance policy queries where document recency matters a lot. Which index-creation feature addresses this?",
    options: [
      { text: "Ranking factors such as recency and popularity, added at index creation", correct: true, why: "Correct. Ranking factors order results so newer/more useful content surfaces first." },
      { text: "Pre-filter fields, which control the ranking order of results", correct: false, why: "Incorrect. Pre-filters select WHICH results are eligible; they don't rank by recency." },
      { text: "Enriched chunks, which reorder results by document age", correct: false, why: "Incorrect. Enrichment improves relevance of what's found, not ordering." },
      { text: "The fusion ranker's training data, which is updated per query", correct: false, why: "Incorrect. The fusion ranker merges result sets; recency is a separate feature." }
    ],
    explanation: "Hybrid search optimization: pre-filter fields for eligibility, ranking factors (recency/popularity) for ordering, ranking models for relevance parameters.",
    source: "Trailhead: Optimize Hybrid Search for RAG Use Cases Effectively",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/hybrid-search-for-rag-quick-look/optimize-hybrid-search-results-for-rag"
  },
  {
    id: "d360m",
    category: "data-360",
    type: "single",
    question: "Why does a RAG solution retrieve poorly if the query and the indexed content are processed differently?",
    options: [
      { text: "Both index and queries must run through the same embedding model to be comparable", correct: true, why: "Correct. Mismatched embeddings make semantic similarity meaningless." },
      { text: "The LLM refuses to answer queries coming from unknown sources", correct: false, why: "Incorrect. The LLM sees only the augmented prompt; mismatch breaks retrieval earlier." },
      { text: "Data 360 blocks mismatched queries as a security precaution", correct: false, why: "Incorrect. It's a technical similarity issue, not a security block." },
      { text: "Keyword search fails without exact matches in the query text", correct: false, why: "Incorrect. That describes keyword limitations, not embedding consistency." }
    ],
    explanation: "Vector similarity only works when queries and indexed chunks share the same embedding space — the same embedding model processes both.",
    source: "Trailhead: Enhance Agents with Business Knowledge Using RAG (RAG detailed runtime flow, step 2)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/retrieval-augmented-generation-quick-look/augment-prompts-with-relevant-knowledge"
  },
  {
    id: "d360n",
    category: "data-360",
    type: "multi",
    question: "Which data sources can an Agentforce Data Library pull from? (Select all that apply)",
    options: [
      { text: "Salesforce Knowledge articles", correct: true, why: "Correct." },
      { text: "Uploaded files such as text, HTML, and PDFs", correct: true, why: "Correct." },
      { text: "Web search results", correct: true, why: "Correct." },
      { text: "Structured CRM report snapshots", correct: false, why: "Incorrect. Data Libraries only support unstructured data." },
      { text: "Salesforce Setup audit logs", correct: false, why: "Incorrect. Not a Data Library source." }
    ],
    explanation: "Agentforce Data Libraries support unstructured sources only: Knowledge base, uploaded files, and web search. Structured data grounding goes through other mechanisms.",
    source: "Trailhead: Enhance AI Performance with Real-World Data Insights; Data Cloud-Powered Agentforce",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-data-library-basics/upgrade-ai-with-real-world-data"
  },
  {
    id: "d360o",
    category: "data-360",
    type: "single",
    question: "What is a data graph in the context of RAG with Data 360?",
    options: [
      { text: "A flattened view of related data returned as JSON for quick retrieval and grounding", correct: true, why: "Correct. Data graphs model relationships and provide fast flattened retrieval." },
      { text: "A chart showing agent adoption trends over time", correct: false, why: "Incorrect. That describes analytics dashboards." },
      { text: "A visualization of the search index structure in Setup", correct: false, why: "Incorrect. Data graphs are a grounding construct, not an index visualization." },
      { text: "A diagram of the MCP server topology in your org", correct: false, why: "Incorrect. Unrelated concept." }
    ],
    explanation: "Data graphs give RAG a flattened, relationship-aware JSON view of related records — retrievable quickly for prompt grounding.",
    source: "Trailhead: Data Cloud-Powered Agentforce (RAG with Data Graphs)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/data-cloud-powered-agentforce/enable-trusted-agents-with-data-cloud"
  },
  {
    id: "d360p",
    category: "data-360",
    type: "single",
    question: "What extra grounding capabilities does fully implementing Data 360 (vs just using the default Agentforce Data Library) provide?",
    options: [
      { text: "Harmonized, real-time, and zero-copy data grounding with advanced retrieval options", correct: true, why: "Correct. Implemented adds unified/real-time/zero-copy data and hybrid search control." },
      { text: "Faster LLM responses across all agent conversations", correct: false, why: "Incorrect. Response speed isn't the documented differentiator." },
      { text: "Automatic model fine-tuning on all ingested data", correct: false, why: "Incorrect. No training occurs — and zero retention prohibits it." },
      { text: "Removal of the need for the Einstein Trust Layer entirely", correct: false, why: "Incorrect. Trust protections apply regardless of setup depth." }
    ],
    explanation: "Data 360 Enabled = Data Library RAG + Trust Layer basics. Data 360 Implemented adds unified/real-time/zero-copy data and advanced, customizable retrieval.",
    source: "Trailhead: Data Cloud-Powered Agentforce (Data 360 Enabled vs Implemented)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/data-cloud-powered-agentforce/enable-trusted-agents-with-data-cloud"
  },
  {
    id: "d360q",
    category: "data-360",
    type: "single",
    question: "An agent's answers are unexpectedly off-topic, and you suspect the chunking is splitting content badly. Where do you inspect the actual text chunks?",
    options: [
      { text: "Data Explorer, selecting the chunk data model object", correct: true, why: "Correct. The documented debugging path for chunking/retrieval issues." },
      { text: "Setup → Einstein Trust Layer configuration pages", correct: false, why: "Incorrect. Trust Layer setup configures protections, not chunk contents." },
      { text: "The agent's conversation preview window", correct: false, why: "Incorrect. Preview shows interactions, not indexed chunks." },
      { text: "The org's Recycle Bin", correct: false, why: "Incorrect. Unrelated." }
    ],
    explanation: "Chunk inspection in Data Explorer is the recommended way to debug retrieval/chunking issues affecting LLM responses.",
    source: "Trailhead: Advanced RAG with Data 360 and Agentforce (Create a Search Index)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/advanced-rag-with-data-360-and-agentforce/create-a-search-index-retriever-and-prompt-template"
  },
  {
    id: "d360r",
    category: "data-360",
    type: "single",
    question: "In Data 360's data model, where are chunked content pieces stored?",
    options: [
      { text: "Chunk data model objects (CDMOs) created from DMOs or UDMOs", correct: true, why: "Correct. Embeddings are referenced by index data model objects (IDMOs)." },
      { text: "Standard Salesforce objects with a custom chunk field", correct: false, why: "Incorrect. Chunks live in Data 360's DMO structure, not regular CRM objects." },
      { text: "The Einstein Knowledge article table only", correct: false, why: "Incorrect. Knowledge can be a source, but chunks are stored in CDMOs." },
      { text: "Static resources in the org", correct: false, why: "Incorrect. Static resources are small text/code assets, not a chunk store." }
    ],
    explanation: "Data 360 objects: UDMOs (unstructured sources) → CDMOs (chunks) → IDMOs (vector index references).",
    source: "Trailhead: Master Search Index Configurations for Effective Data Management",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/projects/unstructured-data-in-data-cloud/create-a-search-index-configuration"
  },
  {
    id: "d360s",
    category: "data-360",
    type: "single",
    question: "Built-in chunking strategies split your product documentation awkwardly, separating product names from their specifications. What option addresses this?",
    options: [
      { text: "A custom chunking function deployed via code extension and selected in Advanced Setup", correct: true, why: "Correct. Code extension lets you control chunk boundaries for your content." },
      { text: "Increase the retrieval window so more chunks are returned together", correct: false, why: "Incorrect. That returns more chunks but doesn't fix the boundaries." },
      { text: "Enable enriched chunks instead of standard chunking", correct: false, why: "Incorrect. Enrichment adds derived content; it doesn't re-split source chunks." },
      { text: "Manually edit each chunk through the Setup interface", correct: false, why: "Incorrect. Chunking is pipeline-driven; there's no manual chunk editor." }
    ],
    explanation: "Custom chunking functions (code extension) tailor chunk boundaries to your content when built-in strategies don't fit — processed per request during search index runs.",
    source: "Salesforce Developers: Use Custom Functions in Data 360 (Code Extension)",
    sourceUrl: "https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/use-custom-function.html"
  },
  {
    id: "d360t",
    category: "data-360",
    type: "single",
    question: "When is setting up RAG directly in Data 360 (instead of using an Agentforce Data Library) the better choice?",
    options: [
      { text: "When you need control over ingestion/processing, more sources, and hybrid search", correct: true, why: "Correct. Data Library is the quick-start default; direct setup gives granular control." },
      { text: "When you want the fastest possible setup with no configuration at all", correct: false, why: "Incorrect. That describes the Data Library quick-start." },
      { text: "When you only need Knowledge articles with default settings", correct: false, why: "Incorrect. The Data Library handles exactly that with defaults." },
      { text: "When you want to skip the chunking step entirely", correct: false, why: "Incorrect. Chunking is required in both approaches for unstructured content." }
    ],
    explanation: "Trade-off: Data Library = automatic, default RAG in minutes. Data 360 setup = more effort, more control (ingestion, hybrid search, any ingested data).",
    source: "Trailhead: Data Cloud-Powered Agentforce (Data 360 Enabled vs Implemented)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/data-cloud-powered-agentforce/enable-trusted-agents-with-data-cloud"
  },
  {
    id: "d360u",
    category: "data-360",
    type: "single",
    question: "What is the correct setup sequence when you create an Agentforce Data Library?",
    options: [
      { text: "Data stream → lake/DMOs → mapping → chunking → index ready → retriever", correct: true, why: "Correct. This is the documented setup flow." },
      { text: "Retriever created → chunking → data stream → search index", correct: false, why: "Incorrect. The retriever comes last, after the index is ready." },
      { text: "Search index → LLM fine-tuning → retriever creation", correct: false, why: "Incorrect. No fine-tuning occurs, and the index comes after chunking." },
      { text: "Chunking → data stream → retriever → search index", correct: false, why: "Incorrect. Ingestion precedes chunking, and the index precedes the retriever." }
    ],
    explanation: "Setup order: connect/ingest → build lake/DMO structures → map → chunk (time varies with volume/complexity) → index ready → retriever auto-created.",
    source: "Trailhead: Enhance AI Performance with Real-World Data Insights (What Happens at Setup?)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agentforce-data-library-basics/upgrade-ai-with-real-world-data"
  },
  {
    id: "d360v",
    category: "data-360",
    type: "single",
    question: "In a hybrid search index, how are vector-search and keyword-search results combined?",
    options: [
      { text: "Merged and ranked using a fusion ranker function to surface the most relevant", correct: true, why: "Correct. Hybrid merges both result sets and applies fusion ranking." },
      { text: "Keyword results always take priority over vector results", correct: false, why: "Incorrect. Neither type automatically dominates — fusion decides." },
      { text: "They are returned as two separate lists for the LLM to sort out", correct: false, why: "Incorrect. Results are merged and ranked into one list." },
      { text: "Vector results are discarded whenever an exact keyword match exists", correct: false, why: "Incorrect. Both contribute; ranking decides the order." }
    ],
    explanation: "Hybrid = semantic (vector) + keyword retrieval, merged and ordered by a fusion ranker — the reason it handles domain vocabulary better than vector-only search.",
    source: "Trailhead: Understanding Search Index Types in Data 360 (Hybrid Search Index)",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/search-index-types-data-cloud-quick-look/get-to-know-search-index-types-in-data-cloud"
  },

  // ============ TESTING, DEPLOYMENT & MAINTENANCE ============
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
      { text: "It deploys agents between orgs as part of the release process", correct: false, why: "Incorrect. Deployment uses change sets, DevOps Center, or CLI." }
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
      { text: "Workbench SOQL console queries", correct: false, why: "Incorrect. A query tool, not a testing surface." }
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
      { text: "No special permissions — any admin has them implicitly", correct: false, why: "Incorrect. These specific system permissions must be granted." }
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
      { text: "The production LLM pre-trained on the agent's topics", correct: false, why: "Incorrect. No model training is part of deployment." }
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

  // ============ GOVERNANCE & OBSERVABILITY ============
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
      { text: "The LLM provider's internal model weights and parameters", correct: false, why: "Incorrect. Audit trails capture interaction data, never provider internals." }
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
    question: "Which metric would tell you whether the agent is following its configured instructions during real conversations?",
    options: [
      { text: "Instruction adherence rate, a Trust-category metric from Trust Layer scores", correct: true, why: "Correct. It measures whether the agent sticks to configured instructions." },
      { text: "Unique session count", correct: false, why: "Incorrect. That's a usage metric." },
      { text: "Knowledge retrieval score", correct: false, why: "Incorrect. That measures RAG retrieval quality, not adherence." },
      { text: "Error rate", correct: false, why: "Incorrect. That measures technical health, not adherence." }
    ],
    explanation: "Trust metrics (instruction adherence, toxicity scores) come from Trust Layer scoring and answer 'is the agent behaving as configured?'",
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
    source: "Salesforce Press Release: Agentforce Testing Center Announcement (Digital Wallet); AI-201 observability guidance",
    sourceUrl: "https://www.salesforce.com/news/press-releases/2024-11-20/agentforce-testing-center-announcement/"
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
    source: "Salesforce Press Release: Agentforce Testing Center Announcement (monitoring and observability)",
    sourceUrl: "https://www.salesforce.com/news/press-releases/2024-11-20/agentforce-testing-center-announcement/"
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
      { text: "Guaranteeing the agent never fails in production", correct: false, why: "Incorrect. Monitoring reduces risk; it can't guarantee perfection." }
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
    source: "Salesforce Press Release: Agentforce Testing Center Announcement (observability built natively on Data Cloud/Data 360)",
    sourceUrl: "https://www.salesforce.com/news/press-releases/2024-11-20/agentforce-testing-center-announcement/"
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
    source: "AI-201 testing/observability overview; Salesforce press release: Agentforce Analytics and Utterance Analysis",
    sourceUrl: "https://www.salesforce.com/news/press-releases/2024-11-20/agentforce-testing-center-announcement/"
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
      { text: "A second production org dedicated to reporting", correct: false, why: "Incorrect. Analytics are collected in Data 360 within your org." }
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
      { text: "Profit margin per conversation", correct: false, why: "Incorrect. Financial margin is a business metric, not a monitor category." }
    ],
    explanation: "Monitor-phase categories: effectiveness, usage, quality, health, trust, user satisfaction (Employee Agent), and voice metrics (e.g., interruption rates).",
    source: "Trailhead: Get Started with Agent Monitoring",
    sourceUrl: "https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring"
  },

  // ============ MULTI-AGENT ORCHESTRATION ============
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
    source: "Exam guide: Multi-Agent Orchestration; Agentforce MCP documentation",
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
    source: "Exam guide: Multi-Agent Orchestration (5%); Agentforce interoperability documentation",
    sourceUrl: "https://help.salesforce.com/s/articleView?id=005298924&language=en_US&type=1"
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
      { text: "Quorum", correct: false, why: "Incorrect. Not an MCP concept." }
    ],
    explanation: "MCP uses a host/client/server model: the host application connects through clients to servers that expose tools and data.",
    source: "Agentforce MCP documentation; exam guide Multi-Agent Orchestration objectives",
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
    source: "Exam guide: Multi-Agent Orchestration; Agentforce MCP documentation",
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
    source: "Agentforce MCP documentation; exam guide Multi-Agent Orchestration",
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
      { text: "Replacement of the Einstein Trust Layer", correct: false, why: "Incorrect. Trust protections operate independently." }
    ],
    explanation: "Open protocols deliver interoperability and ecosystem benefits — while security governance and the Trust Layer remain the customer's and Salesforce's respective responsibilities.",
    source: "Agentforce interoperability documentation; exam guide Multi-Agent Orchestration",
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
    source: "Agentforce interoperability documentation; exam guide Multi-Agent Orchestration",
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
      { text: "Calling a fixed REST endpoint with known parameters", correct: false, why: "Incorrect. Fixed-function calls are tools, not reasoning delegation." }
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
      { text: "It stores customer data inside the LLM", correct: false, why: "Incorrect. Zero data retention and Trust Layer protections apply." }
    ],
    explanation: "MCP summary: open standard, host/client/server, allowlisted server tools become actions, admin-governed — and distinct from A2A's reasoning delegation.",
    source: "Agentforce MCP documentation; exam guide Multi-Agent Orchestration",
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
    source: "Agentforce interoperability guidance; exam guide Multi-Agent Orchestration",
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
      { text: "A2A exposes database tables as tools", correct: false, why: "Incorrect. Tool/data exposure is MCP's domain." }
    ],
    explanation: "One-line summary: MCP = tools & data connectivity; A2A = reasoning delegation between agents; both open standards.",
    source: "Agentforce interoperability documentation; exam guide Multi-Agent Orchestration",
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
    source: "Exam guide: 'identify when it's appropriate to use Agent API'; Agentforce interoperability documentation",
    sourceUrl: "https://help.salesforce.com/s/articleView?id=005298924&language=en_US&type=1"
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
  }
];