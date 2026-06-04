"use client";

import type { CustomerInput } from "@/types/proposal";
import { industryOptions, sampleCustomerInput } from "@/data/sample";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Play, RefreshCcw, WandSparkles } from "lucide-react";

type CustomerFormProps = {
  form: CustomerInput;
  isGenerating: boolean;
  onChange: <Field extends keyof CustomerInput>(
    field: Field,
    value: CustomerInput[Field]
  ) => void;
  onGenerate: () => void;
  onGenerateDemo: () => void;
  onLoadSample: () => void;
};

export function CustomerForm({
  form,
  isGenerating,
  onChange,
  onGenerate,
  onGenerateDemo,
  onLoadSample,
}: CustomerFormProps) {
  const industrySelectOptions = Array.from(
    new Set([form.industry, ...industryOptions].filter(Boolean))
  );

  return (
    <Card className="print:hidden">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <WandSparkles className="size-5 text-emerald-400" />
          Customer Input
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="industry">Industry</Label>
            <Select
              value={form.industry}
              onValueChange={(value) => onChange("industry", value)}
            >
              <SelectTrigger id="industry" className="w-full">
                <SelectValue placeholder="Select industry" />
              </SelectTrigger>
              <SelectContent>
                {industrySelectOptions.map((industry) => (
                  <SelectItem key={industry} value={industry}>
                    {industry}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="companyName">Company name</Label>
            <Input
              id="companyName"
              value={form.companyName}
              onChange={(event) => onChange("companyName", event.target.value)}
              placeholder="MetroHome Realty"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="challenges">Customer challenges</Label>
          <Textarea
            id="challenges"
            value={form.challenges}
            onChange={(event) => onChange("challenges", event.target.value)}
            rows={4}
            placeholder="What blocks growth, speed, or quality today?"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="currentWorkflow">Current workflow</Label>
          <Textarea
            id="currentWorkflow"
            value={form.currentWorkflow}
            onChange={(event) => onChange("currentWorkflow", event.target.value)}
            rows={4}
            placeholder="Describe how the team works today."
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="proposedService">Service to propose</Label>
          <Textarea
            id="proposedService"
            value={form.proposedService}
            onChange={(event) => onChange("proposedService", event.target.value)}
            rows={3}
            placeholder={sampleCustomerInput.proposedService}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="budget">Expected budget</Label>
            <Input
              id="budget"
              value={form.budget}
              onChange={(event) => onChange("budget", event.target.value)}
              placeholder="$8,000 initial + $1,500/month"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="decisionMakerRole">Decision maker role</Label>
            <Input
              id="decisionMakerRole"
              value={form.decisionMakerRole}
              onChange={(event) =>
                onChange("decisionMakerRole", event.target.value)
              }
              placeholder="Sales Director"
            />
          </div>
        </div>

        <div className="grid gap-2 sm:grid-cols-3">
          <Button onClick={onGenerate} disabled={isGenerating} className="w-full">
            <WandSparkles className="size-4" />
            {isGenerating ? "Generating" : "Generate"}
          </Button>
          <Button
            onClick={onGenerateDemo}
            disabled={isGenerating}
            variant="secondary"
            className="w-full"
          >
            <Play className="size-4" />
            Demo proposal
          </Button>
          <Button
            onClick={onLoadSample}
            disabled={isGenerating}
            variant="outline"
            className="w-full"
          >
            <RefreshCcw className="size-4" />
            Load sample
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
