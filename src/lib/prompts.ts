import type { CustomerInput } from "@/types/proposal";

export const proposalSystemPrompt = `
You are an expert B2B sales strategist for AI development agencies, AX consultants, and sales outsourcing teams.
Create practical proposals that a seller can use in a first or second sales meeting.
Return strict JSON only. Do not wrap it in markdown.
`;

export function buildProposalPrompt(input: CustomerInput) {
  return `
Create an AI proposal kit for the following prospect.

Prospect:
- Industry: ${input.industry}
- Company: ${input.companyName}
- Challenges: ${input.challenges}
- Current workflow: ${input.currentWorkflow}
- Proposed service: ${input.proposedService}
- Expected budget: ${input.budget}
- Decision maker role: ${input.decisionMakerRole}

Return JSON in this exact shape:
{
  "title": "string",
  "executiveSummary": "string",
  "painPoints": ["string"],
  "aiImprovementPoints": ["string"],
  "beforeAfter": [{ "before": "string", "after": "string" }],
  "benefits": ["string"],
  "estimatedCost": {
    "summary": "string",
    "items": [{ "label": "string", "amount": "string" }]
  },
  "implementationSteps": [
    { "phase": "string", "duration": "string", "actions": ["string"] }
  ],
  "kpis": [{ "name": "string", "target": "string" }],
  "talkScript": [
    { "speaker": "seller", "line": "string" },
    { "speaker": "customer", "line": "string" }
  ],
  "outreach": {
    "instagramDM": "string",
    "xDM": "string",
    "contactForm": "string",
    "thankYouEmail": "string",
    "followUp": "string"
  }
}

Guidelines:
- Be specific to the prospect.
- Write in clear English with terms that Japanese AI/AX sellers can understand.
- Make numbers realistic for the stated budget.
- Include Before/After, rollout steps, KPIs, and sales talk that can be demoed in 60 seconds.
`;
}
