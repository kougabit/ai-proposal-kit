import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code2, GitPullRequest, Map, Rocket } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About OSS | AI Proposal Kit",
  description:
    "Why AI Proposal Kit exists, how to use it, and how to contribute.",
};

const roadmap = [
  "DOCX and slide deck export",
  "CRM integrations for HubSpot, Notion, and Google Sheets",
  "Team prompt library and approval workflow",
  "Japanese-first proposal mode and bilingual output",
  "Evaluation dataset for proposal quality",
];

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="mb-8 max-w-3xl space-y-3">
        <Badge variant="secondary">About the OSS</Badge>
        <h1 className="text-3xl font-semibold">Proposal automation for practical AI sellers</h1>
        <p className="text-sm leading-7 text-muted-foreground">
          AI Proposal Kit was created for freelancers, AI agencies, AX
          consultants, and sales teams who need a useful proposal before they
          have time to build a full internal sales platform.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Rocket className="size-5 text-emerald-400" />
              Why it exists
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-7 text-muted-foreground">
            Most AI sales teams lose time turning discovery notes into proposals,
            outreach copy, and KPI plans. This project makes that workflow
            repeatable and demoable.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Code2 className="size-5 text-cyan-300" />
              How to use it
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-7 text-muted-foreground">
            Run locally, load a template, generate a mock proposal, then add an
            OpenAI key or local LLM endpoint when you want live model output.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <GitPullRequest className="size-5 text-amber-300" />
              How to contribute
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-7 text-muted-foreground">
            Add industry templates, improve prompts, add exporters, or contribute
            integrations. The project includes issue and PR templates.
          </CardContent>
        </Card>
      </div>

      <section className="mt-10 rounded-lg border border-border bg-card p-5">
        <div className="mb-4 flex items-center gap-2">
          <Map className="size-5 text-emerald-400" />
          <h2 className="text-xl font-semibold">Roadmap</h2>
        </div>
        <ul className="grid gap-3 md:grid-cols-2">
          {roadmap.map((item) => (
            <li key={item} className="rounded-lg bg-muted p-3 text-sm">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild>
          <Link href="/generator">
            Try generator
            <ArrowRight className="size-4" />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/templates">Browse templates</Link>
        </Button>
      </div>
    </div>
  );
}
