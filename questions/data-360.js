// ============ DATA 360 ============
QUESTIONS.push(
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
      { text: "Full-text SQL index, querying records with SQL-like syntax", correct: false, why: "Incorrect. Not a Data 360 search index type." },
      { text: "Semantic cache index, storing recent answers for instant reuse", correct: false, why: "Incorrect. Caching answers isn't a Data 360 search index type." },
      { text: "Geo-spatial index, locating records by map coordinates", correct: false, why: "Incorrect. Not offered as a Data 360 search index type." }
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
      { text: "The prompt template's activation status in Setup", correct: false, why: "Incorrect. Template activation is a Prompt Builder concern." },
      { text: "The foundation model that ultimately generates the answer", correct: false, why: "Incorrect. Retrievers supply context; they don't choose the generation model." },
      { text: "The schedule that refreshes the underlying CRM records", correct: false, why: "Incorrect. Data sync schedules are managed separately from retrievers." }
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
      { text: "Salesforce Setup audit logs", correct: false, why: "Incorrect. Not a Data Library source." },
      { text: "Data 360 segments built from structured CRM objects", correct: false, why: "Incorrect. Data Libraries handle unstructured sources; structured grounding uses other mechanisms." },
      { text: "Apex classes and custom metadata stored in the org", correct: false, why: "Incorrect. Code and metadata aren't Data Library sources." }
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
  }
);
