import type {
  CustomerInput,
  GeneratedProposal,
  GenerateProposalResponse,
  GenerationMode,
} from "@/types/proposal";
import { generateMockProposal } from "@/lib/mock";
import { buildProposalPrompt, proposalSystemPrompt } from "@/lib/prompts";

type ChatMessage = {
  role: "system" | "user";
  content: string;
};

type ChatCompletionResponse = {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
  error?: {
    message?: string;
  };
};

function getProvider(): GenerationMode {
  const configured = process.env.AI_PROVIDER?.toLowerCase();

  if (configured === "openai" || configured === "local" || configured === "mock") {
    return configured;
  }

  return process.env.OPENAI_API_KEY ? "openai" : "mock";
}

function extractJson(text: string) {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");

  if (start === -1 || end === -1 || end <= start) {
    throw new Error("AI response did not include a JSON object.");
  }

  return JSON.parse(text.slice(start, end + 1)) as Partial<GeneratedProposal>;
}

function asString(value: unknown, fallback: string) {
  return typeof value === "string" && value.trim().length > 0 ? value : fallback;
}

function asArray<T>(value: unknown, fallback: T[]) {
  return Array.isArray(value) && value.length > 0 ? (value as T[]) : fallback;
}

function normalizeProposal(value: Partial<GeneratedProposal>, input: CustomerInput) {
  const fallback = generateMockProposal(input);

  return {
    title: asString(value.title, fallback.title),
    executiveSummary: asString(value.executiveSummary, fallback.executiveSummary),
    painPoints: asArray(value.painPoints, fallback.painPoints),
    aiImprovementPoints: asArray(
      value.aiImprovementPoints,
      fallback.aiImprovementPoints
    ),
    beforeAfter: asArray(value.beforeAfter, fallback.beforeAfter),
    benefits: asArray(value.benefits, fallback.benefits),
    estimatedCost: {
      summary: asString(value.estimatedCost?.summary, fallback.estimatedCost.summary),
      items: asArray(value.estimatedCost?.items, fallback.estimatedCost.items),
    },
    implementationSteps: asArray(
      value.implementationSteps,
      fallback.implementationSteps
    ),
    kpis: asArray(value.kpis, fallback.kpis),
    talkScript: asArray(value.talkScript, fallback.talkScript),
    outreach: {
      instagramDM: asString(
        value.outreach?.instagramDM,
        fallback.outreach.instagramDM
      ),
      xDM: asString(value.outreach?.xDM, fallback.outreach.xDM),
      contactForm: asString(
        value.outreach?.contactForm,
        fallback.outreach.contactForm
      ),
      thankYouEmail: asString(
        value.outreach?.thankYouEmail,
        fallback.outreach.thankYouEmail
      ),
      followUp: asString(value.outreach?.followUp, fallback.outreach.followUp),
    },
  } satisfies GeneratedProposal;
}

async function callOpenAiCompatibleChat({
  baseUrl,
  apiKey,
  model,
  messages,
}: {
  baseUrl: string;
  apiKey?: string;
  model: string;
  messages: ChatMessage[];
}) {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (apiKey) {
    headers.Authorization = `Bearer ${apiKey}`;
  }

  const response = await fetch(`${baseUrl.replace(/\/$/, "")}/chat/completions`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.3,
      response_format: { type: "json_object" },
    }),
  });

  const body = (await response.json()) as ChatCompletionResponse;

  if (!response.ok) {
    throw new Error(body.error?.message ?? "AI provider request failed.");
  }

  const content = body.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("AI provider returned an empty response.");
  }

  return content;
}

export async function generateProposal(
  input: CustomerInput
): Promise<GenerateProposalResponse> {
  const provider = getProvider();

  if (provider === "mock") {
    return {
      proposal: generateMockProposal(input),
      mode: "mock",
    };
  }

  const messages: ChatMessage[] = [
    { role: "system", content: proposalSystemPrompt },
    { role: "user", content: buildProposalPrompt(input) },
  ];

  try {
    const content =
      provider === "openai"
        ? await callOpenAiCompatibleChat({
            baseUrl: "https://api.openai.com/v1",
            apiKey: process.env.OPENAI_API_KEY,
            model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
            messages,
          })
        : await callOpenAiCompatibleChat({
            baseUrl: process.env.LOCAL_LLM_BASE_URL ?? "http://localhost:11434/v1",
            apiKey: process.env.LOCAL_LLM_API_KEY,
            model: process.env.LOCAL_LLM_MODEL ?? "llama3.1",
            messages,
          });

    return {
      proposal: normalizeProposal(extractJson(content), input),
      mode: provider,
    };
  } catch (error) {
    return {
      proposal: generateMockProposal(input),
      mode: "mock",
      warning:
        error instanceof Error
          ? `AI provider failed, returned mock output instead: ${error.message}`
          : "AI provider failed, returned mock output instead.",
    };
  }
}
