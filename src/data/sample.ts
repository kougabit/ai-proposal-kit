import type { CustomerInput, IndustryTemplate } from "@/types/proposal";

export const sampleCustomerInput: CustomerInput = {
  industry: "Real estate brokerage",
  companyName: "MetroHome Realty",
  challenges:
    "Inquiry follow-up depends on each salesperson, hot leads are buried in spreadsheets, and property proposals take too long to prepare.",
  currentWorkflow:
    "Lead forms are checked manually every morning. Sales reps copy data into a spreadsheet, search property PDFs, and send messages from personal templates.",
  proposedService:
    "AI lead triage, proposal draft generation, and CRM-ready follow-up automation.",
  budget: "$8,000 initial build + $1,500/month operations",
  decisionMakerRole: "Sales Director",
};

export const industryTemplates: IndustryTemplate[] = [
  {
    slug: "restaurant",
    name: "Restaurant",
    description: "Reservation, review, and repeat-visit automation for local dining teams.",
    pain: "Manual reservation handling and weak repeat customer follow-up.",
    recommendedService: "AI reservation FAQ, review response drafts, and LINE/DM reactivation flows.",
    input: {
      industry: "Restaurant",
      companyName: "Harbor Table",
      challenges:
        "Staff spend time answering repeated reservation questions and do not have a consistent way to bring back past guests.",
      currentWorkflow:
        "Phone, Instagram DM, and Google reviews are checked by the manager between service hours. Follow-up is done only when there is spare time.",
      proposedService:
        "AI FAQ assistant, review response generator, and repeat-visit campaign templates.",
      budget: "$3,000 setup + $600/month",
      decisionMakerRole: "Owner",
    },
  },
  {
    slug: "beauty-salon",
    name: "Beauty Salon",
    description: "Turn counseling notes and visit history into personalized rebooking outreach.",
    pain: "Stylists keep notes separately and rebooking messages are inconsistent.",
    recommendedService: "AI counseling summary, next-visit recommendation, and DM follow-up kit.",
    input: {
      industry: "Beauty salon",
      companyName: "Lumiere Hair Studio",
      challenges:
        "Customer preferences live in paper notes, and staff rarely send personalized rebooking messages after appointments.",
      currentWorkflow:
        "Stylists write short notes after service and manually message repeat customers when the schedule is quiet.",
      proposedService:
        "AI visit summary, personalized rebooking messages, and campaign calendar.",
      budget: "$2,500 setup + $500/month",
      decisionMakerRole: "Store Manager",
    },
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    description: "Automate intake, document checklists, and first consultation preparation.",
    pain: "Initial consultations require repeated explanation and document chasing.",
    recommendedService: "AI intake assistant, checklist generator, and consultation prep brief.",
    input: {
      industry: "Tax and legal professional services",
      companyName: "Atlas Advisory Office",
      challenges:
        "New client intake is repetitive, required documents are often missing, and consultants prepare briefs manually.",
      currentWorkflow:
        "Clients email free-form questions. Staff reply with templates, chase documents, and summarize context before the meeting.",
      proposedService:
        "AI intake form, document checklist generation, and consultant briefing memo.",
      budget: "$6,000 setup + $1,000/month",
      decisionMakerRole: "Managing Partner",
    },
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    description: "Qualify leads, prepare property proposals, and accelerate follow-up.",
    pain: "Lead response and property matching are too dependent on individual sales reps.",
    recommendedService: "AI lead scoring, property proposal drafts, and CRM follow-up workflows.",
    input: sampleCustomerInput,
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    description: "Reduce quoting friction and convert technical inquiries into structured proposals.",
    pain: "Sales engineers spend time turning rough inquiries into quote-ready requirements.",
    recommendedService: "AI inquiry structuring, quote request checklist, and sales engineer brief.",
    input: {
      industry: "Manufacturing",
      companyName: "Northline Components",
      challenges:
        "Customer inquiries arrive with incomplete drawings and unclear requirements, slowing the quote process.",
      currentWorkflow:
        "Sales staff forward emails to engineers, engineers ask follow-up questions, and quote drafts are created manually.",
      proposedService:
        "AI requirement extraction, missing-info checklist, and quote preparation assistant.",
      budget: "$10,000 setup + $2,000/month",
      decisionMakerRole: "Head of Sales Engineering",
    },
  },
  {
    slug: "recruiting-agency",
    name: "Recruiting Agency",
    description: "Create client-specific hiring proposals and candidate outreach faster.",
    pain: "Recruiting plans and candidate messages are rebuilt for every client.",
    recommendedService: "AI hiring plan generator, candidate outreach drafts, and KPI dashboard.",
    input: {
      industry: "Recruiting agency",
      companyName: "TalentBridge Partners",
      challenges:
        "Account managers need too much time to create hiring plans and candidate outreach for each client.",
      currentWorkflow:
        "Requirements are collected in calls, summarized in docs, and turned into job posts and outreach manually.",
      proposedService:
        "AI hiring plan generator, job post drafts, and candidate DM automation.",
      budget: "$5,000 setup + $900/month",
      decisionMakerRole: "Agency Director",
    },
  },
  {
    slug: "sales-agency",
    name: "Sales Agency",
    description: "Package repeatable outbound offers for clients without rebuilding every deck.",
    pain: "Proposal decks, DM scripts, and follow-up emails are handcrafted for each account.",
    recommendedService: "AI sales proposal kit, outreach sequences, and call script generation.",
    input: {
      industry: "Sales outsourcing agency",
      companyName: "Outbound Works",
      challenges:
        "The team creates proposal decks and outreach scripts from scratch for each new client, reducing launch speed.",
      currentWorkflow:
        "A strategist interviews the client, writes a proposal, drafts DMs, and hands scripts to SDRs in a spreadsheet.",
      proposedService:
        "AI proposal generator, channel-specific DM templates, and SDR talk script builder.",
      budget: "$7,500 setup + $1,200/month",
      decisionMakerRole: "Founder",
    },
  },
];

export const industryOptions = industryTemplates.map((template) => template.name);
