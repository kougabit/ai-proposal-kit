# Contributing to AI Proposal Kit

Thanks for improving AI Proposal Kit. The project is intentionally small so
individual developers can understand it quickly and ship useful additions.

## Good first contributions

- Add an industry template in `src/data/sample.ts`
- Improve prompt structure in `src/lib/prompts.ts`
- Add an exporter such as DOCX, Google Docs, or slide deck output
- Add local LLM provider examples
- Improve README screenshots and demo assets

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
npm run dev
```

## Pull request checklist

- Keep AI prompts in `src/lib/prompts.ts`
- Keep provider calls in `src/lib/ai.ts`
- Keep shared types in `src/types`
- Add or update sample data when the UI changes
- Run `npm run lint`
- Run `npm run build`

## Product principles

- The app must work without an API key through mock mode.
- Generated output should be useful in a real sales meeting.
- New features should make demos clearer, not just add settings.
- Avoid spam automation. The project generates drafts for human review.
