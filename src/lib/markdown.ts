import type { GeneratedProposal } from "@/types/proposal";

function list(items: string[]) {
  return items.map((item) => `- ${item}`).join("\n");
}

export function proposalToMarkdown(proposal: GeneratedProposal) {
  const beforeAfter = proposal.beforeAfter
    .map((item) => `| ${item.before} | ${item.after} |`)
    .join("\n");

  const steps = proposal.implementationSteps
    .map(
      (step) =>
        `### ${step.phase}\n\nDuration: ${step.duration}\n\n${list(step.actions)}`
    )
    .join("\n\n");

  const costs = proposal.estimatedCost.items
    .map((item) => `| ${item.label} | ${item.amount} |`)
    .join("\n");

  const kpis = proposal.kpis
    .map((item) => `| ${item.name} | ${item.target} |`)
    .join("\n");

  const talkScript = proposal.talkScript
    .map((item) => `**${item.speaker}:** ${item.line}`)
    .join("\n\n");

  return `# ${proposal.title}

## Executive Summary

${proposal.executiveSummary}

## Customer Pain Points

${list(proposal.painPoints)}

## AI/AX Improvement Points

${list(proposal.aiImprovementPoints)}

## Before / After

| Before | After |
| --- | --- |
${beforeAfter}

## Benefits

${list(proposal.benefits)}

## Estimated Cost

${proposal.estimatedCost.summary}

| Item | Amount |
| --- | --- |
${costs}

## Implementation Steps

${steps}

## KPI Plan

| KPI | Target |
| --- | --- |
${kpis}

## Sales Talk Script

${talkScript}

## DM / Email Copy

### Instagram DM

${proposal.outreach.instagramDM}

### X DM

${proposal.outreach.xDM}

### Contact Form

${proposal.outreach.contactForm}

### Thank-you Email

${proposal.outreach.thankYouEmail}

### Re-approach Message

${proposal.outreach.followUp}
`;
}
