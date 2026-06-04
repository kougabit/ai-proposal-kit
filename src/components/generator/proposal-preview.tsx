"use client";

import type { GeneratedProposal, GenerationMode } from "@/types/proposal";
import { proposalToMarkdown } from "@/lib/markdown";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Copy, Download, FileText, Printer, Sparkles } from "lucide-react";

type ProposalPreviewProps = {
  proposal: GeneratedProposal | null;
  mode?: GenerationMode;
  warning?: string;
  copied: boolean;
  onCopyMarkdown: () => void;
  onDownloadMarkdown: () => void;
  onPrint: () => void;
};

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-sm text-muted-foreground">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-emerald-400" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProposalPreview({
  proposal,
  mode,
  warning,
  copied,
  onCopyMarkdown,
  onDownloadMarkdown,
  onPrint,
}: ProposalPreviewProps) {
  if (!proposal) {
    return (
      <div className="flex min-h-[520px] items-center justify-center rounded-lg border border-dashed border-border bg-card/40 p-8 text-center">
        <div className="max-w-sm space-y-3">
          <Sparkles className="mx-auto size-8 text-emerald-400" />
          <h2 className="text-xl font-semibold">Ready for a 3-minute demo</h2>
          <p className="text-sm text-muted-foreground">
            Load the sample or enter prospect context. The app works without an
            API key by returning a deterministic mock proposal.
          </p>
        </div>
      </div>
    );
  }

  const markdown = proposalToMarkdown(proposal);

  return (
    <section className="print-area space-y-5">
      <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between print:border-0 print:p-0">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={mode === "mock" ? "secondary" : "default"}>
              {mode === "mock" ? "Mock mode" : `${mode} mode`}
            </Badge>
            {warning ? <Badge variant="destructive">Provider fallback</Badge> : null}
          </div>
          <h2 className="text-xl font-semibold">{proposal.title}</h2>
        </div>
        <div className="flex flex-wrap gap-2 print:hidden">
          <Button variant="outline" size="sm" onClick={onCopyMarkdown}>
            <Copy className="size-4" />
            {copied ? "Copied" : "Copy"}
          </Button>
          <Button variant="outline" size="sm" onClick={onDownloadMarkdown}>
            <Download className="size-4" />
            Markdown
          </Button>
          <Button variant="outline" size="sm" onClick={onPrint}>
            <Printer className="size-4" />
            PDF
          </Button>
        </div>
      </div>

      {warning ? (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          {warning}
        </div>
      ) : null}

      <Tabs defaultValue="proposal" className="print:hidden">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="proposal">Proposal</TabsTrigger>
          <TabsTrigger value="outreach">Outreach</TabsTrigger>
          <TabsTrigger value="markdown">Markdown</TabsTrigger>
        </TabsList>
        <TabsContent value="proposal" className="mt-5 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Executive Summary</CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-7 text-muted-foreground">
              {proposal.executiveSummary}
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Customer Pain</CardTitle>
              </CardHeader>
              <CardContent>
                <BulletList items={proposal.painPoints} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>AI/AX Improvements</CardTitle>
              </CardHeader>
              <CardContent>
                <BulletList items={proposal.aiImprovementPoints} />
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Before / After</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {proposal.beforeAfter.map((item) => (
                <div
                  key={`${item.before}-${item.after}`}
                  className="grid gap-3 rounded-lg border border-border p-3 md:grid-cols-2"
                >
                  <p className="text-sm text-muted-foreground">{item.before}</p>
                  <p className="text-sm text-emerald-300">{item.after}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Estimated Cost</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p className="text-muted-foreground">{proposal.estimatedCost.summary}</p>
                <Separator />
                {proposal.estimatedCost.items.map((item) => (
                  <div key={item.label} className="flex justify-between gap-4">
                    <span>{item.label}</span>
                    <span className="font-mono text-emerald-300">{item.amount}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>KPI Plan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                {proposal.kpis.map((item) => (
                  <div key={item.name} className="rounded-lg bg-muted p-3">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-muted-foreground">{item.target}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="outreach" className="mt-5 space-y-4">
          {Object.entries(proposal.outreach).map(([channel, body]) => (
            <Card key={channel}>
              <CardHeader>
                <CardTitle className="capitalize">
                  {channel.replace(/([A-Z])/g, " $1")}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-7 text-muted-foreground">
                {body}
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="markdown" className="mt-5">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <FileText className="size-4" />
              Export-ready Markdown
            </div>
            <Textarea value={markdown} readOnly rows={26} className="font-mono text-xs" />
          </div>
        </TabsContent>
      </Tabs>

      <div className="hidden print:block">
        <pre className="whitespace-pre-wrap font-sans text-sm leading-7">
          {markdown}
        </pre>
      </div>
    </section>
  );
}
