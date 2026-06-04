# Launch Kit

Use this file when publishing the repository, recording the demo video, or
submitting the project for review.

## Submission Narrative

1. What I built

AI Proposal Kit is an OSS tool that turns prospect information into AI/AX
proposal drafts, KPI plans, sales talk scripts, and DM/email copy.

2. Whose problem it solves

It helps AI agencies, AX consultants, sales outsourcing teams, and solo
freelancers who need to create useful client proposals quickly.

3. How it works

Open the generator, load a template or sample data, click Demo proposal, then
copy or export the generated Markdown. No API key is required for the demo.

4. Why OSS

Proposal automation patterns should be inspectable, forkable, and adaptable by
small teams. OSS also makes prompts, provider switching, and templates easier to
improve together.

5. How it can grow stars

The repo can grow through industry template contributions, local LLM examples,
exporters, CRM integrations, and real proposal quality benchmarks.

## X Posts

### 1

I built AI Proposal Kit, an OSS tool for AI agencies and AX consultants.

Input prospect context, generate:
- proposal
- Before/After
- KPI plan
- sales script
- Instagram/X DM
- follow-up emails

Works without an API key.

GitHub: https://github.com/kougabit/ai-proposal-kit

### 2

AI sales prep should not start from a blank doc every time.

AI Proposal Kit turns a customer brief into a proposal, rollout plan, KPI table,
and outreach copy in one flow.

Open source, Next.js, shadcn/ui, mock mode included.

### 3

For freelancers selling AI automation:

I made a small OSS app that helps you create client-ready AI/AX proposals from
one form. It includes demo data, templates, Markdown export, Docker, and CI.

### 4

New OSS project: AI Proposal Kit.

It is built for people selling AI development, AX support, sales outsourcing,
and business automation. The demo works even with no API key, so reviewers can
try it immediately.

### 5

Proposal automation MVP idea:

Customer context -> AI proposal -> KPI plan -> talk script -> DM/email copy.

I packaged it as a clean OSS repo with Next.js, TypeScript, Tailwind, shadcn/ui,
OpenAI/local LLM provider switching, and mock mode.

## LinkedIn Posts

### 1

I built AI Proposal Kit, an open-source proposal generator for AI agencies, AX
consultants, and sales teams.

The goal is simple: help sellers move from discovery notes to a practical
proposal kit in minutes. It generates the proposal, Before/After story,
implementation steps, KPI plan, sales script, and follow-up copy.

The demo works without an API key through mock mode, and the architecture can
switch to OpenAI or a local OpenAI-compatible LLM.

### 2

One problem I see in AI consulting sales: teams know the value they can deliver,
but proposal creation is slow and inconsistent.

AI Proposal Kit standardizes the workflow. Enter prospect context once, then
generate a reusable proposal package that can be copied into docs, CRM notes, or
sales decks.

The project is open source and intentionally built as a practical MVP.

### 3

I released a small OSS project for AI sales enablement.

AI Proposal Kit includes:
- Next.js + TypeScript + Tailwind + shadcn/ui
- Mock mode for no-key demos
- OpenAI/local LLM provider switching
- Industry templates
- Markdown export
- Docker and GitHub Actions

It is designed so a reviewer can understand the value in under three minutes.

## Zenn Article Outline

Title: AI営業の提案書作成を3分で終わらせるOSSをNext.jsで作った

1. なぜ作ったか
2. 対象ユーザー: AI受託、AX支援、営業代行、個人開発者
3. 入力フォームから生成されるもの
4. APIキーなしでも動くモック設計
5. `src/lib/prompts.ts`と`src/lib/ai.ts`の分離
6. shadcn/uiで審査員が触りやすいUIにする
7. README、Docker、CI、テンプレートを整える理由
8. 今後の改善: DOCX、スライド、CRM連携

## Qiita Article Outline

Title: Next.jsで「AI提案書ジェネレーター」OSSを作る構成メモ

1. 作ったもの
2. 技術スタック
3. ディレクトリ構成
4. AIプロンプト設計
5. OpenAI APIとローカルLLMを差し替える実装
6. APIキーなしモック生成の重要性
7. Markdown/PDFエクスポート
8. GitHubで見られるOSSにするための整備

## Product Hunt Style

**Name:** AI Proposal Kit

**Tagline:** Turn prospect context into AI sales proposals, KPI plans, and outreach copy.

**Description:** AI Proposal Kit is an open-source proposal generator for AI
agencies, AX consultants, sales outsourcing teams, and freelancers. Enter a
prospect brief and generate a proposal, Before/After story, rollout plan, KPI
table, talk script, and DM/email copy. It works without an API key through mock
mode and can switch to OpenAI or a local LLM.

## GitHub Repository Description

OSS AI proposal generator for AI agencies, AX consultants, and sales teams.
Generate proposals, KPI plans, sales scripts, and DM/email copy from prospect
context. Works without an API key.

## GitHub Topics

```txt
ai
proposal-generator
sales-automation
ax
ai-agency
openai
local-llm
nextjs
typescript
tailwindcss
shadcn-ui
oss
markdown-export
sales-enablement
```

## 60-Second Demo Script

0-5s: Open the landing page. Say: "This is AI Proposal Kit, an OSS tool for
AI agencies and AX consultants who need proposal drafts fast."

5-12s: Click Try demo. Say: "The generator works without an API key, so judges
can test it immediately."

12-25s: Show the customer input form. Say: "We enter industry, company,
customer challenges, current workflow, proposed service, budget, and decision
maker role."

25-35s: Click Demo proposal. Say: "The app generates a structured proposal kit:
pain summary, AI improvement points, Before/After, cost plan, rollout steps,
KPIs, and a talk script."

35-45s: Switch to Outreach tab. Say: "It also creates Instagram DM, X DM,
contact form copy, thank-you email, and re-approach text."

45-53s: Open Markdown tab and click copy/download. Say: "The output can be
copied into a deck, CRM, Notion, or sent as a Markdown file."

53-60s: Show templates and About OSS. Say: "The repo includes templates,
Docker, CI, contribution docs, and a roadmap for exports, CRM integrations, and
local LLM examples."
