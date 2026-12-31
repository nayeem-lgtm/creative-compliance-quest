import type { TrainingStep } from "@/lib/training-progress";

// Order of the training steps. Each one maps to a file in ./steps/ that holds the
// manual's text word for word; change the wording there, not here.
export const steps: TrainingStep[] = [
  { id: "introduction", file: "01-introduction", title: "Introduction to Creative Compliance" },
  {
    id: "business-model",
    file: "02-business-model",
    title: "Understanding RAY Advertising's Business Model",
  },
  {
    id: "team-roles",
    file: "03-team-roles",
    title: "Team Roles and Communication Responsibilities",
  },
  {
    id: "approval-workflow",
    file: "04-approval-workflow",
    title: "The Complete Creative Approval Workflow",
  },
  { id: "wovo-queue", file: "05-wovo-queue", title: "Wovo: Understanding the Compliance Queue" },
  {
    id: "campaign-verification",
    file: "06-campaign-verification",
    title: "Campaign ID, Buyer & Landing Page Verification",
  },
  {
    id: "submission-triage",
    file: "07-submission-triage",
    title: "Wovo: Submission Triage and Initial Checks",
  },
  {
    id: "submission-intake",
    file: "08-submission-intake",
    title: "Submission Intake: What Materials Should Be Collected?",
  },
  {
    id: "classifying",
    file: "09-classifying",
    title: "Classifying the Campaign: Inbound, Transfer, or Lead Generation",
  },
  {
    id: "evidence-standards",
    file: "10-evidence-standards",
    title: "Evidence Standards: Authentic, Relevant, and Verifiable",
  },
  {
    id: "inbound-journey",
    file: "11-inbound-journey",
    title: "Understanding the Inbound Consumer Journey",
  },
  {
    id: "inbound-materials",
    file: "12-inbound-materials",
    title: "Reviewing Inbound Advertising Materials",
  },
  { id: "cta-review", file: "13-cta-review", title: "CTA and Consumer Action Review" },
  {
    id: "inbound-landing-page",
    file: "14-inbound-landing-page",
    title: "Inbound Landing Page Review",
  },
  {
    id: "phone-routing",
    file: "15-phone-routing",
    title: "Phone Routing and Call-Flow Verification",
  },
  {
    id: "transfer-campaigns",
    file: "16-transfer-campaigns",
    title: "Understanding Pay Per Call Transfer Campaigns",
  },
  {
    id: "transfer-ads-pages",
    file: "17-transfer-ads-pages",
    title: "Reviewing Transfer Advertisements and Landing Pages",
  },
  {
    id: "transfer-scripts",
    file: "18-transfer-scripts",
    title: "Transfer Scripts and Call Center Review",
  },
  {
    id: "consent-tracking",
    file: "19-consent-tracking",
    title: "Consent, Call Recordings and Tracking Verification",
  },
  {
    id: "misfiled-inbound",
    file: "20-misfiled-inbound",
    title: "Identifying Incorrectly Submitted Inbound Campaigns",
  },
  { id: "wovo-inbound", file: "21-wovo-inbound", title: "Wovo Process: Pay Per Call Inbound" },
  { id: "wovo-transfer", file: "22-wovo-transfer", title: "Wovo Process: Pay Per Call Transfer" },
  {
    id: "lead-gen-basics",
    file: "23-lead-gen-basics",
    title: "Understanding Lead Gen (Pay Per Click)",
  },
  {
    id: "lead-gen-ads-pages",
    file: "24-lead-gen-ads-pages",
    title: "Advertisement and Landing Page Review",
  },
  {
    id: "traffic-source",
    file: "25-traffic-source",
    title: "Traffic Source Verification and Advertising Proof",
  },
  {
    id: "performance-quality",
    file: "26-performance-quality",
    title: "Advertising Performance and Traffic Quality Verification",
  },
  {
    id: "lead-gen-approval",
    file: "27-lead-gen-approval",
    title: "Lead Gen Approval Process and Common Violations",
  },
  { id: "buyer-requirements", file: "28-buyer-requirements", title: "Buyer-Specific Requirements" },
  {
    id: "changes-after-approval",
    file: "29-changes-after-approval",
    title: "Creative Changes After Approval",
  },
  {
    id: "creative-ownership",
    file: "30-creative-ownership",
    title: "Creative Ownership and Duplicate Material Verification",
  },
  {
    id: "advertising-proof",
    file: "31-advertising-proof",
    title: "Advertising Proof Verification: Meta, Google and Native for PPC",
  },
  {
    id: "suspicious-traffic",
    file: "32-suspicious-traffic",
    title: "Identifying Suspicious Traffic and Poor-Quality Sources",
  },
  {
    id: "fake-evidence",
    file: "33-fake-evidence",
    title: "Identifying Fake or Manipulated Advertising Evidence",
  },
  {
    id: "post-approval",
    file: "34-post-approval",
    title: "Post-Approval Monitoring and Live Advertisement Verification",
  },
  {
    id: "buyer-complaints",
    file: "35-buyer-complaints",
    title: "Handling Buyer Complaints, Violations and Campaign Pauses",
  },
  {
    id: "documentation",
    file: "36-documentation",
    title: "Publisher Follow-Ups, Documentation and Escalation",
  },
  { id: "case-studies", file: "37-case-studies", title: "Practical Compliance Case Studies" },
  {
    id: "daily-responsibilities",
    file: "38-daily-responsibilities",
    title: "Daily Compliance Responsibilities",
  },
  {
    id: "final-checklist",
    file: "39-final-checklist",
    title: "Final Compliance Checklist and Trainee Assessment",
  },
];
