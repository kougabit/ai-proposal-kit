import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  FileText,
  Mail,
  Play,
  Star,
  Workflow,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const githubUrl =
  process.env.NEXT_PUBLIC_GITHUB_URL ??
  "https://github.com/kougabit/ai-proposal-kit";

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 opacity-35">
          <div className="mx-auto grid h-full max-w-6xl grid-cols-3 gap-4 px-4 py-10">
            <div className="rounded-lg border border-emerald-400/30 bg-emerald-400/10" />
            <div className="rounded-lg border border-cyan-400/30 bg-cyan-400/10" />
            <div className="rounded-lg border border-amber-400/30 bg-amber-400/10" />
            <div className="col-span-2 rounded-lg border border-border bg-card/80" />
            <div className="rounded-lg border border-border bg-card/50" />
          </div>
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-24">
          <div className="max-w-3xl space-y-6">
            <Badge variant="secondary">OSS for AI sales and AX consulting</Badge>
            <h1 className="text-4xl font-semibold leading-[1.08] md:text-6xl">
              AI Proposal Kit
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
              Generate client-ready proposals, KPI plans, Before/After stories,
              DM scripts, and follow-up emails from one prospect brief. Works
              with OpenAI, local LLMs, or the built-in mock mode.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/generator">
                  <Play className="size-4" />
                  Try the demo
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={githubUrl} target="_blank" rel="noreferrer">
                  <Star className="size-4" />
                  Star on GitHub
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-10 md:grid-cols-3">
        {[
          {
            icon: FileText,
            title: "Proposal generation",
            body: "Summarize customer pain, AI/AX improvements, rollout steps, cost assumptions, and KPIs.",
          },
          {
            icon: Mail,
            title: "DM and email copy",
            body: "Create Instagram DM, X DM, contact form copy, thank-you emails, and re-approach messages.",
          },
          {
            icon: Workflow,
            title: "Demo-friendly OSS",
            body: "Ships with sample data, mock generation, localStorage, Markdown export, Docker, and CI.",
          },
        ].map((feature) => (
          <Card key={feature.title}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <feature.icon className="size-5 text-emerald-400" />
                {feature.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-7 text-muted-foreground">
              {feature.body}
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="border-y border-border bg-card/40">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[1fr_1.1fr] md:items-center">
          <div className="space-y-4">
            <BadgeCheck className="size-8 text-emerald-400" />
            <h2 className="text-2xl font-semibold">Built for judges and users</h2>
            <p className="text-sm leading-7 text-muted-foreground">
              A reviewer can understand the problem, run the demo without an API
              key, inspect the architecture, and see a clear OSS roadmap in
              under three minutes.
            </p>
            <Button asChild variant="secondary">
              <Link href="/about">
                OSS details
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-3 rounded-lg border border-border bg-background p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Generated proposal</span>
              <Badge variant="outline">Mock mode ready</Badge>
            </div>
            {["Pain summary", "Before / After", "Cost plan", "KPI plan"].map(
              (label, index) => (
                <div key={label} className="rounded-lg bg-muted p-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-7 items-center justify-center rounded-md bg-emerald-400/15 font-mono text-xs text-emerald-300">
                      {index + 1}
                    </span>
                    <span className="text-sm">{label}</span>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
