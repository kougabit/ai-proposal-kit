import type { Metadata } from "next";
import { ProposalGenerator } from "@/components/generator/proposal-generator";

export const metadata: Metadata = {
  title: "Generator | AI Proposal Kit",
  description:
    "Generate AI proposals, DM scripts, emails, KPIs, and Markdown exports.",
};

type GeneratorPageProps = {
  searchParams: Promise<{
    template?: string;
  }>;
};

export default async function GeneratorPage({ searchParams }: GeneratorPageProps) {
  const params = await searchParams;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <div className="mb-6 space-y-2 print:hidden">
        <p className="text-sm text-emerald-300">Generator</p>
        <h1 className="text-3xl font-semibold">Create a proposal from customer context</h1>
        <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
          Enter prospect information or use the demo data. Without an API key,
          the app still generates a full proposal through mock mode.
        </p>
      </div>
      <ProposalGenerator initialTemplateSlug={params.template} />
    </div>
  );
}
