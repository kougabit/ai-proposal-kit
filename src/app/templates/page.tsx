import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { industryTemplates } from "@/data/sample";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Templates | AI Proposal Kit",
  description: "Industry templates for AI sales and AX proposal generation.",
};

export default function TemplatesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="mb-8 max-w-3xl space-y-3">
        <Badge variant="secondary">Industry templates</Badge>
        <h1 className="text-3xl font-semibold">Start from a proven sales angle</h1>
        <p className="text-sm leading-7 text-muted-foreground">
          These templates are designed for short MVP sales cycles. Each one
          opens the generator with sample customer context that can be edited.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {industryTemplates.map((template) => (
          <Card key={template.slug}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Building2 className="size-5 text-emerald-400" />
                {template.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-7 text-muted-foreground">
                {template.description}
              </p>
              <div className="grid gap-3 text-sm">
                <div className="rounded-lg bg-muted p-3">
                  <p className="font-medium">Pain</p>
                  <p className="text-muted-foreground">{template.pain}</p>
                </div>
                <div className="rounded-lg bg-muted p-3">
                  <p className="font-medium">Recommended service</p>
                  <p className="text-muted-foreground">
                    {template.recommendedService}
                  </p>
                </div>
              </div>
              <Button asChild variant="secondary" className="w-full">
                <Link href={`/generator?template=${template.slug}`}>
                  Use template
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
