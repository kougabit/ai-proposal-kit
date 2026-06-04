"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { CustomerForm } from "@/components/generator/customer-form";
import { ProposalPreview } from "@/components/generator/proposal-preview";
import { industryTemplates, sampleCustomerInput } from "@/data/sample";
import { proposalToMarkdown } from "@/lib/markdown";
import type {
  CustomerInput,
  GeneratedProposal,
  GenerateProposalResponse,
  GenerationMode,
} from "@/types/proposal";

const STORAGE_KEY = "ai-proposal-kit:last-proposal";
const STORAGE_EVENT = "ai-proposal-kit-storage";

type StoredProposal = {
  proposal: GeneratedProposal;
  mode: GenerationMode;
  warning?: string;
};

type ProposalGeneratorProps = {
  initialTemplateSlug?: string;
};

function getStoredProposalSnapshot() {
  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage.getItem(STORAGE_KEY);
}

function subscribeToStoredProposal(callback: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function parseStoredProposal(snapshot: string | null) {
  if (!snapshot) {
    return null;
  }

  try {
    return JSON.parse(snapshot) as StoredProposal;
  } catch {
    return null;
  }
}

export function ProposalGenerator({ initialTemplateSlug }: ProposalGeneratorProps) {
  const initialTemplate = industryTemplates.find(
    (template) => template.slug === initialTemplateSlug
  );

  const [form, setForm] = useState<CustomerInput>(
    initialTemplate?.input ?? sampleCustomerInput
  );
  const storedSnapshot = useSyncExternalStore(
    subscribeToStoredProposal,
    getStoredProposalSnapshot,
    () => null
  );
  const storedProposal = useMemo(
    () => parseStoredProposal(storedSnapshot),
    [storedSnapshot]
  );
  const [currentProposal, setCurrentProposal] = useState<StoredProposal | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const activeProposal = currentProposal ?? storedProposal;

  function updateForm<Field extends keyof CustomerInput>(
    field: Field,
    value: CustomerInput[Field]
  ) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function runGenerate(input: CustomerInput) {
    setIsGenerating(true);
    setError(null);
    setCopied(false);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const data = (await response.json()) as
        | GenerateProposalResponse
        | { error: string };

      if (!response.ok || "error" in data) {
        throw new Error("error" in data ? data.error : "Generation failed.");
      }

      const nextStoredProposal = {
        proposal: data.proposal,
        mode: data.mode,
        warning: data.warning,
      } satisfies StoredProposal;

      setCurrentProposal(nextStoredProposal);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextStoredProposal));
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Failed to generate proposal."
      );
    } finally {
      setIsGenerating(false);
    }
  }

  function loadSample() {
    setForm(sampleCustomerInput);
  }

  async function generateDemo() {
    setForm(sampleCustomerInput);
    await runGenerate(sampleCustomerInput);
  }

  async function copyMarkdown() {
    if (!activeProposal?.proposal) {
      return;
    }

    await navigator.clipboard.writeText(proposalToMarkdown(activeProposal.proposal));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  function downloadMarkdown() {
    if (!activeProposal?.proposal) {
      return;
    }

    const blob = new Blob([proposalToMarkdown(activeProposal.proposal)], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${activeProposal.proposal.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")}.md`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[420px_1fr]">
      <div className="space-y-4">
        <CustomerForm
          form={form}
          isGenerating={isGenerating}
          onChange={updateForm}
          onGenerate={() => runGenerate(form)}
          onGenerateDemo={generateDemo}
          onLoadSample={loadSample}
        />
        {error ? (
          <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive print:hidden">
            {error}
          </div>
        ) : null}
      </div>
      <ProposalPreview
        proposal={activeProposal?.proposal ?? null}
        mode={activeProposal?.mode}
        warning={activeProposal?.warning}
        copied={copied}
        onCopyMarkdown={copyMarkdown}
        onDownloadMarkdown={downloadMarkdown}
        onPrint={() => window.print()}
      />
    </div>
  );
}
