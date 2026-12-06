# Agentforce Practice Exam

A self-contained web app for practicing **Salesforce Certified Agentforce Specialist** exam questions, focused on AI Agents and Prompt Engineering (plus all other exam domains). No build step, no dependencies, no internet connection required.

## How to Run

Just open `index.html` in any modern browser (double-click it, or right-click → Open with → your browser). That's it — everything runs client-side.

## What This Is

- **187 practice questions** written from free, public Salesforce materials:
  - The official [Salesforce Certified Agentforce Specialist Exam Guide](https://help.salesforce.com/s/articleView?id=005298924&language=en_US&type=1)
  - Trailhead modules (Cert Prep: Agentforce Specialist, Prompt Builder, RAG/Data 360, Trust Layer, agent troubleshooting, deployment)
  - Salesforce Help and developer documentation

These are **original practice questions**, not actual exam content (which is protected under the Salesforce Certification Program Agreement). Every question cites its source.

## Question Breakdown

| Exam Domain | Real Exam Weight | Questions Here |
|---|---|---|
| AI Agents | 35% | 34 |
| Prompt Engineering | 20% | 33 |
| Data 360 Fundamentals | 20% | 30 |
| Testing, Deployment & Maintenance | 10% | 31 |
| Governance & Observability | 10% | 29 |
| Multi-Agent Orchestration | 5% | 30 |

34 questions are multi-select ("Select all that apply") with 7–8 options and at least as many incorrect as correct options; the rest are single-answer.

## Features

- **Mock exam mode** — randomly samples 60 questions weighted exactly like the real exam (AI Agents 21, Prompt Engineering 12, Data 360 12, Testing/Deployment 6, Governance 6, Multi-Agent 3). A fresh random mix every time.
- **Study mode** — filter to a single category and work through all available questions for that domain (optional shuffle).
- **Per-question checking** — select an answer and hit "Check answer" to see:
  - why each option is correct or incorrect
  - an explanation of the underlying concept
  - a source reference with a clickable **View source** link to the actual Salesforce/Trailhead documentation
- **Randomized option order** — answer positions are shuffled so the correct answer isn't always in the same spot.
- **Live progress bar and score**, with a final summary compared against the real exam's 72% passing mark.
- **Focus list** — any question you answer incorrectly is added to a focus list (saved in your browser's `localStorage`). Every regenerated mock exam always includes your focus-list questions, and they're badged "Focus" on the card. A question leaves the list after you answer it correctly in 2 mock exams. Miss it again and the count resets. Use "Clear focus" to wipe the list.
- Dark theme.

## Files

| File | Purpose |
|---|---|
| `index.html` | App shell and layout |
| `styles.css` | Dark theme styling |
| `questions/` | The question bank, one file per category (edit these to add/modify questions) |
| `questions/core.js` | Declares the shared `QUESTIONS` array |
| `app.js` | Rendering, answer checking, scoring, exam sampling logic |

## Adding or Editing Questions

Questions live in the `questions/` folder — one file per category (`prompt-engineering.js`, `ai-agents.js`, `data-360.js`, `testing-deployment.js`, `governance-observability.js`, `multi-agent.js`). Each file calls `QUESTIONS.push(...)` with objects in this shape:

```js
{
  id: "unique-id",
  category: "ai-agents",        // ai-agents | prompt-engineering | data-360 |
                                // testing-deployment | governance-observability | multi-agent
  type: "single",               // "single" or "multi" (multi-select)
  question: "Question text?",
  options: [
    { text: "Option text", correct: true,  why: "Correct. <explanation>" },
    { text: "Option text", correct: false, why: "Incorrect. <explanation>" }
  ],
  explanation: "Overall concept explanation shown after checking.",
  source: "Where this concept is documented (Trailhead, Salesforce Help, exam guide)",
  sourceUrl: "https://... actual documentation URL opened by the View source link"
}
```

For `multi` questions, mark every correct option with `correct: true` — the answer is only correct if the selected set matches exactly.

## Notes

- The real exam is 60 multiple-choice questions, 105 minutes, 72% to pass, aligned to the Spring '26 release. Salesforce updates its exam guide each release, so verify the current outline before sitting the exam.
- The app stores nothing and sends no data anywhere — it's fully offline.