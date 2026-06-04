# AI Proposal Kit

Open-source AI proposal generator for sales teams, AI agencies, AX consultants,
and freelancers who need client-ready proposals fast.

AI Proposal Kit turns prospect context into:

- A structured AI/AX proposal
- Before / After transformation story
- Estimated cost and rollout steps
- KPI plan
- Sales talk script
- Instagram DM, X DM, contact form copy, thank-you email, and follow-up message

It works without an API key by default through mock mode, so judges, reviewers,
and GitHub visitors can try the product immediately.

## The Problem

AI sellers and AX consultants often lose time turning discovery notes into
proposal docs, outbound messages, and meeting scripts. The quality depends on
the individual seller, and demos are hard when every proposal starts from a
blank page.

## The Solution

AI Proposal Kit gives a repeatable workflow:

1. Enter prospect information
2. Generate a proposal kit
3. Copy or export Markdown
4. Use the output in a meeting, deck, CRM, or follow-up email

## Screenshots / Demo GIF

Add screenshots after capture:

| Landing | Generator | Templates |
| --- | --- | --- |
| `public/screenshots/landing.png` | `public/screenshots/generator.png` | `public/screenshots/templates.png` |

Recommended demo GIF path: `public/screenshots/demo.gif`

## Features

- Customer input form for industry, company, challenges, workflow, service,
  budget, and decision maker role
- AI proposal generation through OpenAI-compatible chat completions
- Local LLM support through an OpenAI-compatible endpoint
- API-key-free mock generation for instant judging and demos
- DM and email copy generation
- Industry templates for restaurants, salons, professional services, real
  estate, manufacturing, recruiting agencies, and sales agencies
- localStorage persistence for the latest generated proposal
- Markdown copy and download
- Browser print flow for PDF export
- Docker and GitHub Actions CI
- MIT license, contribution guide, issue templates, and PR template

## Use Cases

- AI agency proposal drafting
- AX consulting discovery follow-up
- Sales outsourcing onboarding
- Freelance AI automation pitches
- Internal sales enablement playbooks
- Demo-ready OSS submissions and hackathon judging

## Quick Start

```bash
git clone https://github.com/kougabit/ai-proposal-kit.git
cd ai-proposal-kit
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Windows PowerShell:

```powershell
git clone https://github.com/kougabit/ai-proposal-kit.git
cd ai-proposal-kit
npm install
Copy-Item .env.example .env.local
npm run dev
```

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `AI_PROVIDER` | No | `mock`, `openai`, or `local`. Defaults to `mock` when no OpenAI key exists. |
| `OPENAI_API_KEY` | No | OpenAI API key for hosted generation. |
| `OPENAI_MODEL` | No | Default: `gpt-4o-mini`. |
| `LOCAL_LLM_BASE_URL` | No | OpenAI-compatible local endpoint, for example Ollama or LM Studio. |
| `LOCAL_LLM_API_KEY` | No | Optional local endpoint key. |
| `LOCAL_LLM_MODEL` | No | Default: `llama3.1`. |
| `NEXT_PUBLIC_GITHUB_URL` | No | Repository URL used by the header CTA. |

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- OpenAI-compatible API design
- localStorage for MVP persistence
- Docker
- GitHub Actions

## Project Structure

```txt
src/
  app/
    api/generate/route.ts   # Generation API route
    generator/page.tsx      # Main generator page
    templates/page.tsx      # Industry templates
    about/page.tsx          # OSS story and roadmap
  components/
    generator/              # Form and proposal preview
    ui/                     # shadcn/ui components
  data/sample.ts            # Sample data and industry templates
  lib/
    ai.ts                   # Provider switching and model calls
    mock.ts                 # API-key-free proposal generation
    markdown.ts             # Markdown export
    prompts.ts              # AI prompts
  types/proposal.ts         # Shared types
```

## Demo Sample

Use the **Demo proposal** button on `/generator`, or see
[`docs/SAMPLE_PROPOSAL.md`](docs/SAMPLE_PROPOSAL.md).

## Docker

```bash
docker compose up --build
```

Then open [http://localhost:3000](http://localhost:3000).

## Roadmap

- DOCX and slide deck export
- Japanese-first proposal mode
- CRM integrations for HubSpot, Notion, and Google Sheets
- Team prompt library
- Proposal quality evaluation dataset
- Multi-language output

## Contribution

Contributions are welcome. See [`CONTRIBUTING.md`](CONTRIBUTING.md).

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=kougabit/ai-proposal-kit&type=Date)](https://star-history.com/#kougabit/ai-proposal-kit&Date)

## Share on X

```txt
I built AI Proposal Kit: an OSS tool that turns prospect context into AI/AX proposals, KPI plans, sales scripts, and DM/email copy. Works without an API key through mock mode.

GitHub: https://github.com/kougabit/ai-proposal-kit
```

## Japanese

日本語READMEはこちら: [`README.ja.md`](README.ja.md)

AI Proposal Kitは、AI営業・AX支援・営業代行・受託開発の提案準備を短時間で進めるためのOSSです。APIキーなしでもモック生成で体験でき、OpenAI APIまたはローカルLLMにも差し替えできます。

## License

MIT
