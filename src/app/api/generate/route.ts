import { generateProposal } from "@/lib/ai";
import type { CustomerInput } from "@/types/proposal";

export const runtime = "nodejs";

const requiredFields: Array<keyof CustomerInput> = [
  "industry",
  "companyName",
  "challenges",
  "currentWorkflow",
  "proposedService",
  "budget",
  "decisionMakerRole",
];

function validateInput(input: Partial<CustomerInput>) {
  const missing = requiredFields.filter((field) => !input[field]?.trim());

  if (missing.length > 0) {
    throw new Error(`Missing required fields: ${missing.join(", ")}`);
  }

  return input as CustomerInput;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<CustomerInput>;
    const input = validateInput(body);
    const result = await generateProposal(input);

    return Response.json(result);
  } catch (error) {
    return Response.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to generate proposal.",
      },
      { status: 400 }
    );
  }
}
