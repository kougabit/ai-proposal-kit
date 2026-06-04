import type { CustomerInput, GeneratedProposal } from "@/types/proposal";

function splitChallenges(challenges: string) {
  return challenges
    .split(/[.,\n]/)
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 3);
}

export function generateMockProposal(input: CustomerInput): GeneratedProposal {
  const pains = splitChallenges(input.challenges);
  const primaryPain = pains[0] ?? "Sales preparation is inconsistent and slow";
  const service = (input.proposedService || "AI proposal and outreach automation")
    .trim()
    .replace(/[.。]+$/, "");

  return {
    title: `${service} for ${input.companyName}`,
    executiveSummary: `${input.companyName} can shorten proposal preparation and follow-up work by standardizing ${input.industry} sales knowledge into an AI-assisted workflow. The first MVP should focus on the highest-volume inquiry path, generate proposal drafts, and give the ${input.decisionMakerRole} a clear view of pipeline quality.`,
    painPoints: [
      primaryPain,
      pains[1] ?? "Customer context is scattered across messages, documents, and spreadsheets.",
      pains[2] ?? "Follow-up quality depends on each salesperson instead of a repeatable playbook.",
    ],
    aiImprovementPoints: [
      "Convert customer notes into a structured issue summary and proposal outline.",
      "Generate Before/After, ROI talking points, and channel-specific outreach from one input.",
      "Create reusable templates so new reps can sell with the same quality as senior members.",
      "Keep generated proposals exportable as Markdown for decks, docs, and CRM notes.",
    ],
    beforeAfter: [
      {
        before: "Sales reps manually read customer notes and rebuild proposal sections for every prospect.",
        after: "AI drafts the proposal structure, benefit bullets, rollout steps, and KPI plan in one flow.",
      },
      {
        before: "DMs and follow-up emails are written from scratch and vary by sender.",
        after: "Instagram DM, X DM, form outreach, thank-you email, and re-approach text are generated together.",
      },
      {
        before: "Budget conversations start late because cost assumptions are not visible.",
        after: "A budget-aligned scope and cost breakdown appears before the first serious meeting.",
      },
    ],
    benefits: [
      "Reduce proposal drafting time from hours to minutes.",
      "Improve sales consistency across founders, consultants, and junior reps.",
      "Make the value of AI/AX support concrete through KPIs and implementation steps.",
      "Create a repeatable asset that can be reused across similar prospects.",
    ],
    estimatedCost: {
      summary: `Recommended scope: ${input.budget}. Start with a narrow MVP and expand after the first KPI review.`,
      items: [
        { label: "Discovery and workflow design", amount: "15-20%" },
        { label: "AI prompt and generation workflow", amount: "35-45%" },
        { label: "UI, export, and template setup", amount: "25-30%" },
        { label: "Operation, QA, and improvement", amount: "monthly retainer" },
      ],
    },
    implementationSteps: [
      {
        phase: "1. Sales workflow discovery",
        duration: "Week 1",
        actions: [
          "Map the current inquiry-to-proposal process.",
          "Collect 5-10 winning proposals and outreach examples.",
          "Define the minimum customer fields needed for generation.",
        ],
      },
      {
        phase: "2. MVP generation flow",
        duration: "Weeks 2-3",
        actions: [
          "Build the proposal prompt and mock-safe generation route.",
          "Create templates for the highest-priority industry or offer.",
          "Add Markdown export and sales script output.",
        ],
      },
      {
        phase: "3. Pilot and KPI review",
        duration: "Weeks 4-5",
        actions: [
          "Use the tool in live sales prep for selected prospects.",
          "Compare drafting time, reply rate, and meeting conversion.",
          "Refine wording, cost assumptions, and follow-up templates.",
        ],
      },
    ],
    kpis: [
      { name: "Proposal preparation time", target: "70% reduction within 30 days" },
      { name: "Follow-up send rate", target: "95% of meetings followed up within 24 hours" },
      { name: "Reply rate", target: "10-20% improvement on outbound messages" },
      { name: "Qualified meeting conversion", target: "15% improvement after template tuning" },
    ],
    talkScript: [
      {
        speaker: "seller",
        line: `Many ${input.industry} teams already know what they should say, but the knowledge is spread across people and documents. We turn that into a repeatable AI proposal workflow.`,
      },
      {
        speaker: "customer",
        line: "How do we avoid generic AI output that does not match our business?",
      },
      {
        speaker: "seller",
        line: "We start with your real winning proposals, sales notes, and objections, then lock the output into structured sections that your team can review and edit.",
      },
      {
        speaker: "customer",
        line: "What would the first month look like?",
      },
      {
        speaker: "seller",
        line: "Week one is workflow mapping, weeks two and three are MVP generation, and week four is a pilot with KPI review. The scope stays aligned to your stated budget.",
      },
    ],
    outreach: {
      instagramDM: `Hi ${input.companyName} team, I noticed ${primaryPain.toLowerCase()}. We built a small AI workflow that turns customer info into proposal drafts and follow-up messages. Would it be useful if I shared a 3-minute sample for ${input.industry}?`,
      xDM: `Quick idea for ${input.companyName}: your sales team could turn one prospect memo into a proposal, KPI plan, and follow-up DM set automatically. Open to a short sample?`,
      contactForm: `Hello ${input.companyName}, I help ${input.industry} teams use AI to standardize proposal creation and follow-up. Based on your likely workflow, ${service} could reduce manual prep time and make sales quality more consistent. I would be happy to send a concise sample proposal tailored to your team.`,
      thankYouEmail: `Thank you for taking the time to speak today. I summarized the main opportunity as: reduce manual proposal preparation, standardize follow-up quality, and measure impact through clear KPIs. As a next step, I can prepare a small MVP scope aligned with ${input.budget}.`,
      followUp: `Following up on the AI proposal workflow idea for ${input.companyName}. The smallest useful pilot would focus on one sales workflow, generate proposal drafts plus outreach copy, and review results after 30 days. Would next week work for a 20-minute scope discussion?`,
    },
  };
}
