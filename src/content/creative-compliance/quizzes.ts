import type { QuizQuestion } from "@/lib/training-progress";

const q = (question: string, options: string[], answer: number): QuizQuestion => ({
  question,
  options,
  answer,
});

// Two or three questions per step, keyed by the step id in ./steps.ts.
// Every answer comes from the text of that step.
export const quizzes: Record<string, QuizQuestion[]> = {
  introduction: [
    q(
      "According to the manual, what is the objective of a compliance review?",
      [
        "To find as many mistakes in advertisements as possible",
        "To verify that the submitted materials are appropriate for the campaign, meet the applicable requirements and have completed the necessary approval process",
        "To approve submissions as quickly as possible",
        "To rewrite the publisher's advertising copy",
      ],
      1,
    ),
    q(
      "Which of these is a typical responsibility of the Creative Compliance Department?",
      [
        "Reviewing original advertising creatives submitted through Wovo",
        "Running the publisher's advertising campaigns",
        "Setting the payout for each offer",
        "Designing landing pages for publishers",
      ],
      0,
    ),
    q(
      "An advertisement looks professional. What does the manual say about it?",
      [
        "A professional-looking advertisement can be approved without further checks",
        "It only needs to be checked by the buyer",
        "It may still contain information that makes it unsuitable for a particular campaign",
        "It is automatically suitable for every campaign",
      ],
      2,
    ),
  ],
  "business-model": [
    q(
      "In this manual, what does PPC always mean?",
      ["Pay Per Click", "Pay Per Conversion", "Publisher Performance Check", "Pay Per Call"],
      3,
    ),
    q(
      "How does the manual describe Meta, Google and email?",
      [
        "They are advertising channels, not separate campaign categories",
        "They are separate campaign categories",
        "They are buyers",
        "They are types of Pay Per Call campaigns",
      ],
      0,
    ),
    q(
      "What is the main consumer action in a Lead Generation campaign?",
      [
        "The consumer initiates a call",
        "The consumer is connected through a transfer process",
        "The consumer submits information through a lead form or other approved process",
        "The consumer replies to an email",
      ],
      2,
    ),
  ],
  "team-roles": [
    q(
      "Who is the primary communication link between the publisher and the internal Compliance Department?",
      ["The buyer", "The Account Manager (AM)", "The QA team", "The technical team"],
      1,
    ),
    q(
      "Who is responsible for providing the original advertising materials and supporting information for the campaign?",
      ["The publisher", "The buyer", "The Compliance Manager", "QA / other internal teams"],
      0,
    ),
    q(
      "For Lead Generation submissions, what does Compliance generally do with the internally reviewed materials?",
      [
        "Sends them straight back to the publisher as approved",
        "Keeps them internal and never shares them",
        "Hands them to QA for final approval",
        "Forwards them to the buyer for feedback and approval",
      ],
      3,
    ),
  ],
  "approval-workflow": [
    q(
      "When does Route B (Compliance reviews on behalf of buyer) apply?",
      [
        "To every Lead Generation campaign",
        "Only to offers where the Compliance Department is responsible for reviewing materials on the buyer's behalf",
        "Whenever the buyer is slow to reply",
        "Whenever the AM asks for it",
      ],
      1,
    ),
    q(
      "Should a submission be approved because it has been received in Wovo or because the campaign is available?",
      [
        "Yes, if it has been received in Wovo",
        "Yes, if the campaign is available",
        "No, it should not be approved simply for either of those reasons",
        "Yes, if both are true",
      ],
      2,
    ),
    q(
      "If submitted materials contain issues, what is the first thing to do?",
      [
        "Identify the exact problem",
        "Forward them for buyer review",
        "Reject the publisher",
        "Approve and fix later",
      ],
      0,
    ),
  ],
  "wovo-queue": [
    q(
      "What is Wovo?",
      [
        "A third-party advertising channel",
        "A buyer's reporting dashboard",
        "A call tracking number provider",
        "Ray's in-house platform — the submission workflow used to receive and review creative materials",
      ],
      3,
    ),
    q(
      "Two submissions have names that look similar. What should you do?",
      [
        "Assume they belong to the same publisher",
        "Always verify the campaign ID and partner ID before reviewing the materials",
        "Review only the newer one",
        "Merge them into one submission",
      ],
      1,
    ),
    q(
      "Which list shows the common submission types?",
      [
        "Pay Per Call – Inbound, Pay Per Call – Transfer, Lead Generation",
        "Meta, Google, Email",
        "Open, Pending, Denied",
        "Publisher, Buyer, AM",
      ],
      0,
    ),
  ],
  "campaign-verification": [
    q(
      "Where do you confirm an offer's ID, Name and Advertiser fields?",
      [
        "In Google Sheets",
        "In the Wovo notes field",
        "In Everflow, under General → Basis",
        "In the publisher's email",
      ],
      2,
    ),
    q(
      "In the Leadgen Offers tab, how do you open the offer's landing page?",
      [
        "Click “Click to See” in the Preview URL column",
        "Ask the publisher for a screenshot",
        "Search for the offer name on Google",
        "Open the PayPerCall Offers tab",
      ],
      0,
    ),
    q(
      "The ID, buyer, status or landing page does not match. What is the verification rule?",
      [
        "Approve and note the mismatch",
        "Reject the publisher permanently",
        "Ignore it if the creative looks fine",
        "Hold the review and request clarification before approval",
      ],
      3,
    ),
  ],
  "submission-triage": [
    q(
      "What is submission triage?",
      [
        "The final creative approval",
        "The first check after opening a submission, to establish whether it is correctly identified and has enough information to begin a meaningful review",
        "The buyer's review of the creative",
        "A weekly report sent to the AM",
      ],
      1,
    ),
    q(
      "Important information or materials are missing. What should you do?",
      [
        "Assume what the publisher intends to run",
        "Approve and ask for the materials later",
        "Identify the exact missing item, document it, communicate the correction and keep the submission pending or on hold",
        "Delete the submission",
      ],
      2,
    ),
    q(
      "Which of these is the manual's example of useful feedback?",
      [
        "“Please provide the complete ad copy, the landing page URL, and the corresponding preview link so we can proceed with the review.”",
        "“Materials are incomplete. Please update.”",
        "“Rejected.”",
        "“See previous notes.”",
      ],
      0,
    ),
  ],
  "submission-intake": [
    q(
      "The campaign has not launched yet. What should you avoid requesting?",
      [
        "The planned creative",
        "A preview of the creative",
        "The landing page URL",
        "Historical spend or delivery metrics that cannot exist yet",
      ],
      3,
    ),
    q(
      "A required item is missing. What is the rule?",
      [
        "Place the submission on hold rather than substituting unrelated evidence",
        "Use a screenshot from a similar campaign instead",
        "Use evidence from another publisher account",
        "Approve based on an old creative version",
      ],
      0,
    ),
    q(
      "For which kind of campaign is the full script usually needed?",
      ["Email campaigns", "Transfer campaigns", "Native campaigns", "Google Ads campaigns"],
      1,
    ),
  ],
  classifying: [
    q(
      "How is the journey “Form → buyer integration” initially classified?",
      [
        "Potential inbound call path",
        "Potential transfer path",
        "Lead Generation",
        "Email marketing",
      ],
      2,
    ),
    q(
      "A submission is labeled Inbound, but the attached script describes an intermediary calling, qualifying, or transferring the consumer. What should you do?",
      [
        "Approve it as inbound",
        "Do not approve it as inbound without clarification; request the actual call-flow or routing details and confirm the correct category",
        "Change the label yourself and approve",
        "Ignore the script",
      ],
      1,
    ),
    q(
      "Can you classify a campaign by relying only on its name, CTA, or advertising platform?",
      [
        "No — a submission may be incorrectly labeled, so understand the actual consumer journey",
        "Yes, the campaign name is enough",
        "Yes, the CTA is enough",
        "Yes, the platform is enough",
      ],
      0,
    ),
  ],
  "evidence-standards": [
    q(
      "What does “Attributable” mean for evidence?",
      [
        "It was sent by email",
        "It is a screenshot",
        "It is less than a week old",
        "The publisher, account, campaign, or creative can be identified",
      ],
      3,
    ),
    q(
      "How does the manual describe a Compliance review in relation to the law?",
      [
        "It is a legal opinion",
        "A platform approval proves the campaign is legally compliant",
        "It is not a legal opinion; legal or regulatory questions are escalated to the appropriate qualified owner",
        "A consent checkbox alone establishes legal compliance",
      ],
      2,
    ),
    q(
      "The evidence does not support a clear conclusion. What is the reviewer's rule?",
      [
        "Do not guess — put the submission on hold, document the exact uncertainty, and request clarification",
        "Make your best guess and approve",
        "Reject without explanation",
        "Ask the publisher to resubmit the same evidence",
      ],
      0,
    ),
  ],
  "inbound-journey": [
    q(
      "When does an inbound call occur?",
      [
        "When an agent calls the consumer",
        "When the consumer initiates the relevant call or inquiry and is routed through the approved process",
        "When a lead form is submitted",
        "When a call center transfers the consumer",
      ],
      1,
    ),
    q(
      "A creative contains a phone number and a “Call Now” button. Is that enough to classify it as inbound?",
      [
        "Yes, a phone number is enough",
        "Yes, a “Call Now” button is enough",
        "Yes, if the buyer agrees",
        "No — the actual consumer journey must support that classification",
      ],
      3,
    ),
    q(
      "The routing process is unclear. What should you do?",
      [
        "Request clarification before approval",
        "Approve and monitor",
        "Review only the first consumer action",
        "Classify it as Lead Generation",
      ],
      0,
    ),
  ],
  "inbound-materials": [
    q(
      "What should the reviewer examine?",
      ["Only the main image", "One screenshot", "The full creative package", "Only the headline"],
      2,
    ),
    q(
      "An unsupported claim also appeared in the publisher's previous creative. What should you do?",
      [
        "Approve it because it was used before",
        "Do not approve it on that basis; obtain the applicable approved wording or supporting evidence",
        "Approve it if another advertisement looks approved",
        "Ask QA to approve it",
      ],
      1,
    ),
    q(
      "A publisher submits several versions and one is approved. What does that approval cover?",
      [
        "Every other variation automatically",
        "All future versions",
        "All versions from that publisher",
        "Only the version reviewed — record which version it was",
      ],
      3,
    ),
  ],
  "cta-review": [
    q(
      "What does CTA mean?",
      [
        "Call to Action",
        "Call Transfer Agent",
        "Campaign Traffic Approval",
        "Click Through Analysis",
      ],
      0,
    ),
    q(
      "For the applicable RAY inbound call requirements, which CTA options are permitted?",
      [
        "Send Message and Call Now",
        "Learn More and Send Message",
        "Call Now and Learn More",
        "Only Send Message",
      ],
      2,
    ),
    q(
      "Why should a Send Message CTA not be treated as an inbound call CTA?",
      [
        "It costs more",
        "It initiates a messaging journey rather than the approved call journey",
        "It is not available on Meta",
        "It opens a phone dialer",
      ],
      1,
    ),
  ],
  "inbound-landing-page": [
    q(
      "Which landing page should you review?",
      [
        "A screenshot supplied by the publisher",
        "A similar page from another campaign",
        "The page the buyer used last year",
        "The actual landing page that consumers will reach",
      ],
      3,
    ),
    q(
      "The page follows a transfer or outbound process while the submission is presented as inbound. What should you do?",
      [
        "Place the submission on hold",
        "Approve it",
        "Ignore it if the advertisement is fine",
        "Reclassify it yourself and approve",
      ],
      0,
    ),
    q(
      "What is the reviewer action for a landing page issue?",
      [
        "Tell the publisher the page is bad",
        "Fix the page yourself",
        "Identify the exact URL and the specific issue, and send the correction request through the AM",
        "Wait for the buyer to notice",
      ],
      2,
    ),
  ],
  "phone-routing": [
    q(
      "The routing destination is unclear. What is the required reviewer action?",
      [
        "Approve the creative",
        "Request routing clarification",
        "Change the phone number",
        "Escalate to the buyer for payment",
      ],
      1,
    ),
    q(
      "The call flow cannot be established from the available materials. What should you do?",
      [
        "Keep the submission on hold and request the missing routing details or supporting evidence",
        "Approve based on assumptions",
        "Approve if the CTA is acceptable",
        "Reject without requesting anything",
      ],
      0,
    ),
  ],
  "transfer-campaigns": [
    q(
      "What is a Transfer campaign?",
      [
        "A campaign where leads are sent by email",
        "A campaign where the consumer fills out a form only",
        "A campaign that moves from one buyer to another",
        "A Pay Per Call campaign where a caller is connected to an agent or call center before being transferred to the final buyer",
      ],
      3,
    ),
    q(
      "Compared with Inbound, what does a Transfer review also cover?",
      [
        "Only the advertisement",
        "Only direct routing",
        "Scripts, consent, and transfer process",
        "Nothing extra",
      ],
      2,
    ),
    q(
      "When must a campaign not be presented as Inbound?",
      [
        "When its actual operating process involves an intermediary call center and a transfer",
        "When it uses a phone number",
        "When it runs on Meta",
        "When the buyer is new",
      ],
      0,
    ),
  ],
  "transfer-ads-pages": [
    q(
      "What must a Transfer landing page not do?",
      [
        "Show a phone number",
        "Misrepresent an intermediary transfer as a direct connection to the buyer",
        "Include consent language",
        "Link to a Privacy Policy",
      ],
      1,
    ),
    q(
      "Consent language is missing from the landing page. What is the required action?",
      [
        "Request a working link",
        "Approve it",
        "Request clarification or revision",
        "Request the required language",
      ],
      3,
    ),
    q(
      "Can a landing page be approved simply because it looks professional?",
      [
        "No — it must accurately explain the service and support the actual call journey",
        "Yes",
        "Yes, if the buyer has seen it",
        "Yes, if it has a phone number",
      ],
      0,
    ),
  ],
  "transfer-scripts": [
    q(
      "Why does the script matter in a Transfer campaign?",
      [
        "It replaces the landing page",
        "It is only needed for billing",
        "It helps establish what the caller is told and whether the actual conversation matches the advertisement",
        "It is optional reading",
      ],
      2,
    ),
    q(
      "Which of these should raise concerns?",
      [
        "The agent identifies the company",
        "The agent promises guaranteed approval or savings",
        "The agent explains the transfer",
        "The agent asks qualifying questions",
      ],
      1,
    ),
    q(
      "Only a short summary of the script is provided, but the complete script is required. What is the rule?",
      [
        "Approve based on the summary",
        "Approve if the advertisement is fine",
        "Ask QA to write the script",
        "Never approve a script based only on a short summary",
      ],
      3,
    ),
  ],
  "consent-tracking": [
    q(
      "When call recordings are required, what are they reviewed against?",
      ["The submitted script", "The buyer's invoice", "The publisher's email", "The Wovo status"],
      0,
    ),
    q(
      "For campaigns requiring Jornaya or TrustedForm verification, what must you confirm?",
      [
        "That a screenshot was sent",
        "That the publisher has an account",
        "That the required token is captured and passed through the appropriate process",
        "That the buyer is paused",
      ],
      2,
    ),
    q(
      "What does an expired or unavailable certificate record mean?",
      [
        "The evidence is valid",
        "The evidence must be investigated, not assumed valid",
        "The campaign is approved",
        "The lead is fraudulent",
      ],
      1,
    ),
  ],
  "misfiled-inbound": [
    q(
      "What is the common compliance issue described in this section?",
      [
        "A publisher submits too many creatives",
        "A buyer rejects every creative",
        "An AM forgets to use Wovo",
        "A publisher submits a campaign as Inbound even though the actual call process involves a transfer",
      ],
      3,
    ),
    q(
      "While a campaign type mismatch is being resolved, what happens to approval?",
      [
        "Hold approval until the issue is resolved",
        "Approve as Inbound for now",
        "Approve as Transfer without materials",
        "Close the campaign",
      ],
      0,
    ),
    q(
      "What is the final rule of this section?",
      [
        "Trust the campaign label",
        "Always follow the publisher's explanation",
        "Always review what the publisher actually does, not just what the publisher claims the campaign is",
        "Always approve Inbound campaigns first",
      ],
      2,
    ),
  ],
  "wovo-inbound": [
    q(
      "What should an Inbound campaign not involve?",
      ["A phone number", "An intermediary transfer process", "A landing page", "A traffic source"],
      1,
    ),
    q(
      "In the Inbound submission workflow, who updates the status and communicates the final decision?",
      ["The publisher", "The buyer", "The QA team", "The Compliance Manager"],
      3,
    ),
    q(
      "A publisher submits a transfer script under an Inbound campaign. What should you do?",
      [
        "Request clarification and correct classification before approval",
        "Approve it as Inbound",
        "Remove the script and approve",
        "Send it to the buyer as Inbound",
      ],
      0,
    ),
  ],
  "wovo-transfer": [
    q(
      "Which material is listed for a Transfer submission in Wovo?",
      [
        "Only the advertisement",
        "Only the phone number",
        "A complete call center script",
        "Only a script summary",
      ],
      2,
    ),
    q(
      "Only a script summary is provided. What is the required action?",
      ["Approve", "Request full script", "Request sample audio", "Request correct classification"],
      1,
    ),
    q(
      "A Transfer campaign has been submitted as Inbound. What is the required action?",
      [
        "Request an update",
        "Request required implementation",
        "Approve it",
        "Request correct classification",
      ],
      3,
    ),
  ],
  "lead-gen-basics": [
    q(
      "In the internal workflow, what does Lead Gen refer to?",
      [
        "Pay Per Click campaigns where publishers generate traffic by promoting advertisements across different platforms",
        "Pay Per Call Transfer campaigns",
        "Buying consumer lists",
        "Calls routed to buyers",
      ],
      0,
    ),
    q(
      "What does Lead Gen (Pay Per Click) focus on generating?",
      ["Phone calls", "Call recordings", "Clicks", "Transfers"],
      2,
    ),
    q(
      "A publisher claims to run Facebook traffic. What does that mean for the review?",
      [
        "The campaign is running on Facebook",
        "It does not automatically mean the campaign is running on Facebook; the actual advertising activity must be verified",
        "No further evidence is needed",
        "The buyer must approve Facebook first",
      ],
      1,
    ),
  ],
  "lead-gen-ads-pages": [
    q(
      "An advertisement promotes auto insurance quotes, but the landing page promotes life insurance. How is this treated?",
      [
        "Acceptable",
        "Acceptable if the buyer is the same",
        "Acceptable for email traffic",
        "Not acceptable — the advertisement and landing page do not represent the same offer",
      ],
      3,
    ),
    q(
      "What is the required action for unsupported advertising claims?",
      [
        "Request removal or supporting evidence",
        "Request a working page",
        "Request alignment",
        "Approve",
      ],
      0,
    ),
    q(
      "What does Figure 11 show?",
      [
        "An approved Lead Generation creative",
        "A Meta preview link",
        "A phone call script submitted as a Lead Generation creative, which is totally not allowed",
        "A Google Ads dashboard",
      ],
      2,
    ),
  ],
  "traffic-source": [
    q(
      "What should you request for Meta campaigns?",
      [
        "Only a screenshot",
        "Meta Ad Preview, and campaign spend if required for sensitive offers",
        "An ordinary Facebook post link",
        "Nothing",
      ],
      1,
    ),
    q(
      "Which of these can replace the required preview Ad link?",
      [
        "Ordinary Facebook post links",
        "Screenshots of advertisements",
        "Both of them",
        "Neither — they may be supporting materials but do not replace the preview Ad link",
      ],
      3,
    ),
    q(
      "For email campaigns, what does the manual say about a dynamically displayed unsubscribe code?",
      [
        "It is not sufficient if the actual working unsubscribe URL cannot be verified",
        "It is always sufficient",
        "It replaces the sent email",
        "It is not needed",
      ],
      0,
    ),
  ],
  "performance-quality": [
    q(
      "Why do performance metrics matter?",
      [
        "They replace the creative review",
        "They only matter to the buyer",
        "They help the compliance team understand whether the publisher is genuinely advertising and whether the reported activity is consistent with the campaign",
        "They only need to be present",
      ],
      2,
    ),
    q(
      "Which of these is listed as a common traffic concern?",
      [
        "Traffic that matches the declared source",
        "Click flooding",
        "A working landing page",
        "An approved creative",
      ],
      1,
    ),
  ],
  "lead-gen-approval": [
    q(
      "What does a Pending status mean?",
      [
        "All required materials have been reviewed",
        "The submission cannot be accepted in its current form",
        "The campaign is live",
        "Additional information, evidence or buyer feedback is required",
      ],
      3,
    ),
    q(
      "What is the action for fake or edited performance screenshots?",
      ["Escalate for investigation", "Request resubmission", "Request correction", "Approve"],
      0,
    ),
    q(
      "What is the final rule for Lead Gen approval?",
      [
        "Approve when the creative looks good",
        "Approve when the landing page works",
        "Never approve based only on the creative or landing page; the actual advertising source, campaign activity and supporting evidence must also be reviewed",
        "Approve when the publisher asks twice",
      ],
      2,
    ),
  ],
  "buyer-requirements": [
    q(
      "Does internal creative approval mean the buyer has approved the campaign?",
      [
        "Yes, always",
        "No — internal creative approval does not automatically mean the buyer has approved the campaign",
        "Yes, for Lead Generation",
        "Yes, for Final Expense",
      ],
      1,
    ),
    q(
      "For Final Expense, what is the rule on advertised age?",
      [
        "Maximum advertised age must not exceed 65",
        "Maximum advertised age must not exceed 75",
        "There is no limit",
        "Maximum advertised age must not exceed 80",
      ],
      3,
    ),
    q(
      "Which is a CarShield requirement?",
      [
        "Phone number must appear on all advertising materials",
        "Avoid “$2 a day” claims",
        "Collect publisher verification documents before onboarding",
        "Review complete transfer scripts",
      ],
      0,
    ),
  ],
  "changes-after-approval": [
    q(
      "Does approval cover future changes to a creative?",
      [
        "Yes, for the same campaign",
        "Yes, for small changes",
        "No — approval applies to the specific materials that were reviewed",
        "Yes, for the same publisher",
      ],
      2,
    ),
    q(
      "After approval, a publisher adds “Get guaranteed approval with no questions asked.” What is needed?",
      ["Nothing", "Re-review required", "Only a note in Wovo", "A new campaign ID"],
      1,
    ),
    q(
      "A material change is discovered after launch. What should you do?",
      [
        "Ignore it",
        "Approve the change retroactively",
        "Wait for a buyer complaint",
        "Escalate it and follow the applicable pause or correction process",
      ],
      3,
    ),
  ],
  "creative-ownership": [
    q(
      "An identical creative is submitted by multiple publishers. What should you do?",
      [
        "Verify ownership and authorization",
        "Approve all of them",
        "Reject all of them",
        "Approve the first one only",
      ],
      0,
    ),
    q(
      "A creative is available in an internal system. Can every publisher use it?",
      [
        "Yes, automatically",
        "Yes, if it is in Everflow",
        "No — always verify the applicable usage permission and offer approval",
        "Yes, if it was approved once",
      ],
      2,
    ),
    q(
      "When a publisher uses a pre-approved creative bundle, what must the reviewer confirm about the creative?",
      [
        "That it is brand new",
        "That it has not been modified",
        "That it has a new logo",
        "That it has a new claim",
      ],
      1,
    ),
  ],
  "advertising-proof": [
    q(
      "Does an attractive creative prove the advertisement is actually running?",
      ["Yes", "Yes, if it is a video", "Yes, if the AM says so", "No"],
      3,
    ),
    q(
      "Proof is missing. What should you do?",
      [
        "Request the missing evidence and keep the submission pending until the required verification is completed",
        "Approve based on the publisher's explanation",
        "Reject permanently",
        "Ask the buyer to verify instead",
      ],
      0,
    ),
    q(
      "What does the manual say about an ordinary Facebook post link or screenshot?",
      [
        "It replaces the Meta Live Ad link",
        "It proves delivery",
        "It is not a replacement for a Meta Live Ad link",
        "It is all that is needed",
      ],
      2,
    ),
  ],
  "suspicious-traffic": [
    q(
      "What is Bot Traffic?",
      [
        "Traffic routed through proxy servers",
        "Automated activity that does not represent genuine users",
        "Repeated submissions from the same customer",
        "Traffic coming through VPN services",
      ],
      1,
    ),
    q(
      "A buyer reports proxy and masked-IP traffic; the publisher says all traffic is genuine. What should Compliance do?",
      [
        "Dismiss the buyer's report",
        "Accept the publisher's explanation",
        "Close the campaign immediately without review",
        "Request relevant evidence, investigate the source and follow the appropriate escalation or pause process",
      ],
      3,
    ),
    q(
      "What does high traffic volume indicate?",
      [
        "It does not automatically indicate good traffic quality",
        "Good traffic quality",
        "A compliant campaign",
        "Buyer approval",
      ],
      0,
    ),
  ],
  "fake-evidence": [
    q(
      "Which of these is a common warning sign in screenshots?",
      [
        "Matching campaign names",
        "Full account information",
        "Cropped screenshots hiding important details",
        "Consistent dates",
      ],
      2,
    ),
    q(
      "Two screenshots show 10,000 clicks and 1,500 clicks for the same campaign and date range, with no explanation. What should the reviewer do?",
      [
        "Accept the higher number",
        "Request clarification and supporting evidence before accepting the performance report",
        "Accept the lower number",
        "Average the two",
      ],
      1,
    ),
    q(
      "Should you immediately accuse a publisher of manipulating screenshots based on appearance alone?",
      [
        "Yes",
        "Yes, if the AM agrees",
        "Yes, after one warning",
        "No — identify the inconsistency, request clarification and escalate when there is reasonable suspicion",
      ],
      3,
    ),
  ],
  "post-approval": [
    q(
      "Does compliance responsibility end after approval?",
      ["No", "Yes", "Yes, for Inbound campaigns", "Yes, once the buyer approves"],
      0,
    ),
    q(
      "How does the manual describe approval and live verification?",
      [
        "They are the same thing",
        "Live verification comes before approval",
        "They are two separate stages",
        "Live verification is never required",
      ],
      2,
    ),
    q(
      "Where required by internal policy, how often are Meta Live Ad campaign links obtained after approval?",
      ["Daily", "Weekly", "Monthly", "Once a year"],
      1,
    ),
  ],
  "buyer-complaints": [
    q(
      "What is the first step when a buyer reports an issue?",
      [
        "Pause every campaign",
        "Contact the publisher directly",
        "Close the buyer line",
        "Collect the complaint and supporting details",
      ],
      3,
    ),
    q(
      "Only one buyer line is paused. What must you not communicate?",
      [
        "That the entire campaign is closed",
        "That the buyer line is paused",
        "That evidence is being reviewed",
        "That the campaign remains open",
      ],
      0,
    ),
    q(
      "Which situation may require a campaign to be paused?",
      [
        "The publisher asks a question",
        "The AM is on leave",
        "The publisher uses an unapproved traffic source",
        "A creative is approved",
      ],
      2,
    ),
  ],
  documentation: [
    q(
      "Which tool is used for identifying publishers generating calls by campaign?",
      ["Wovo", "Callbit", "Google Sheets", "Colgrid"],
      1,
    ),
    q(
      "What is Google Sheets used for?",
      [
        "Creative submissions and compliance review",
        "Reviewing creative bundles",
        "Checking currently generating publishers",
        "Tracking requests, missing materials and follow-ups",
      ],
      3,
    ),
    q(
      "What is the final rule of this section?",
      [
        "Every compliance decision should be traceable",
        "Every submission should be approved within a day",
        "Every publisher should be escalated",
        "Every buyer should review every creative",
      ],
      0,
    ),
  ],
  "case-studies": [
    q(
      "Case 1: an Inbound submission contains a transfer script. What is the decision?",
      [
        "Approve it as Inbound",
        "Reject the publisher",
        "Keep the submission pending until the campaign type is confirmed and the correct materials are provided",
        "Approve it as Transfer immediately",
      ],
      2,
    ),
    q(
      "Case 2: a publisher submits a Facebook creative but only provides a screenshot. What is the decision?",
      [
        "Approve",
        "Do not approve until the required proof is received and reviewed",
        "Approve for one week",
        "Send it to the buyer as is",
      ],
      1,
    ),
    q(
      "Case 5: a buyer reports poor traffic quality. What is the decision?",
      [
        "Ignore the report",
        "Approve more creatives",
        "Wait for a second complaint",
        "Escalate the issue and pause the affected source or buyer line when required",
      ],
      3,
    ),
  ],
  "daily-responsibilities": [
    q(
      "What should you avoid with pending submissions?",
      [
        "Leaving them without a documented status",
        "Following up with AMs",
        "Reviewing updated materials",
        "Checking for publisher updates",
      ],
      0,
    ),
    q(
      "In the daily tools table, what is Everflow's main purpose?",
      [
        "Submission tracking and follow-ups",
        "Checking currently generating publishers",
        "Creative bundles and matching names/logos",
        "Creative submissions and compliance reviews",
      ],
      2,
    ),
    q(
      "What is the key lesson of this section?",
      [
        "Good compliance work is just approving or rejecting creatives",
        "Good compliance work requires accurate reviews, timely follow-ups and clear records",
        "Good compliance work means approving quickly",
        "Good compliance work means rejecting when unsure",
      ],
      1,
    ),
  ],
  "final-checklist": [
    q(
      "Which three questions should a compliance review always answer?",
      [
        "Is it fast? Is it cheap? Is it live?",
        "Who sent it? When? How many?",
        "Is the buyer happy? Is the AM happy? Is the publisher happy?",
        "Is the submitted material compliant? Does it match the actual campaign and traffic method? Does it meet the buyer's requirements?",
      ],
      3,
    ),
    q(
      "Who normally submits publisher creatives through Wovo?",
      [
        "The AM, who collects the original materials from the publisher",
        "The buyer",
        "The QA team",
        "The Compliance Manager",
      ],
      0,
    ),
    q(
      "Important information is missing. What does the Final Reminder say to do?",
      [
        "Guess and approve",
        "Guess and reject",
        "Do not guess — request clarification, document the issue and follow the correct approval process",
        "Wait without documenting",
      ],
      2,
    ),
  ],
};
