export type CustomerInput = {
  industry: string;
  companyName: string;
  challenges: string;
  currentWorkflow: string;
  proposedService: string;
  budget: string;
  decisionMakerRole: string;
};

export type BeforeAfterItem = {
  before: string;
  after: string;
};

export type CostItem = {
  label: string;
  amount: string;
};

export type ImplementationStep = {
  phase: string;
  duration: string;
  actions: string[];
};

export type KpiItem = {
  name: string;
  target: string;
};

export type TalkScriptLine = {
  speaker: "seller" | "customer";
  line: string;
};

export type OutreachMessages = {
  instagramDM: string;
  xDM: string;
  contactForm: string;
  thankYouEmail: string;
  followUp: string;
};

export type GeneratedProposal = {
  title: string;
  executiveSummary: string;
  painPoints: string[];
  aiImprovementPoints: string[];
  beforeAfter: BeforeAfterItem[];
  benefits: string[];
  estimatedCost: {
    summary: string;
    items: CostItem[];
  };
  implementationSteps: ImplementationStep[];
  kpis: KpiItem[];
  talkScript: TalkScriptLine[];
  outreach: OutreachMessages;
};

export type GenerationMode = "mock" | "openai" | "local";

export type GenerateProposalResponse = {
  proposal: GeneratedProposal;
  mode: GenerationMode;
  warning?: string;
};

export type IndustryTemplate = {
  slug: string;
  name: string;
  description: string;
  pain: string;
  recommendedService: string;
  input: CustomerInput;
};
