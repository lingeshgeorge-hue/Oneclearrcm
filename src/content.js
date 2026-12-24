export const phone = '+1 (813) 836-7393';
export const tel = 'tel:+18138367393';
export const email = 'info@oneclearrcm.com';
export const groups = ['Before the visit', 'Claim preparation', 'After submission', 'Ongoing support'];
const records = [
['patient-registration','Patient registration','Incomplete intake records can interrupt billing before a claim exists.','Appointment roster, intake records and payer details','Compare demographics with intake records|Check payer order against the agreed rules|Flag missing or conflicting fields','Registration exception list','The practice resolves conflicting patient details.'],
['eligibility','Eligibility and benefits','Coverage questions are easier to resolve before the appointment.','Appointment list, plan information and proposed services','Check active coverage for the service date|Review benefits and referral requirements|Record unresolved items for the front desk','Pre-visit verification summary','The practice decides how to proceed when benefits are unclear.'],
['prior-authorization','Prior authorization','Pending requests can affect upcoming appointments.','Planned services, payer requirements and authorized supporting records','Identify submission requirements|Track requests and pending decisions|Flag approaching appointment dates','Status tracker with due dates','Clinical questions go back to the provider.'],
['medical-coding','Medical coding support','Incomplete documentation can leave coding questions unanswered.','Encounter documentation and the client’s coding review rules','Identify documentation gaps|Draft focused provider queries|Record answers and review notes','Provider query list and review notes','Providers clarify clinical documentation.'],
['charge-entry','Charge entry','Missing or duplicate charges can distort the billing worklist.','Encounter roster, charge records and reconciliation rules','Compare encounters with entered charges|Separate omissions from potential duplicates|Route discrepancies for review','Charge reconciliation log','The client approves corrections outside agreed rules.'],
['medical-billing','Medical billing and claims','Clearinghouse rejections interrupt transmission before payer adjudication.','Approved charges, payer details and clearinghouse responses','Validate required claim fields|Transmit approved claims|Work clearinghouse rejections and record resubmissions','Submission and rejection status report','Payer denials after adjudication move to the denial queue.'],
['payment-posting','Payment posting','A remittance and a bank deposit may cover different amounts or batches.','Electronic remittances, explanation-of-benefits statements and deposit totals','Match remittances to deposits|Post payments and agreed adjustments|Investigate differences and reconcile the batch','Posting totals and unmatched items','The client approves adjustments outside agreed rules.'],
['ar-follow-up','Insurance A/R follow-up','Outstanding accounts receivable (A/R) need a next action and a deadline.','Aging inventory, claim histories and payer access','Prioritize by age and deadline|Confirm current claim status|Document payer responses and schedule follow-up','Aging worklist and scheduled next steps','The client decides on balances that require write-off review.'],
['denial-management','Denials and appeals','A payer denial after adjudication calls for a review of the reason and available options.','Payer decisions, service dates, authorized supporting records and deadlines','Read the payer reason|Compare the record with payer requirements|Route a permitted correction or appeal and record the deadline','Appeals tracker and recurring cause summary','Requests for clinical justification go to the provider.'],
['patient-billing','Patient billing support','Balances may need review after the payer has processed a claim.','Adjudication records, approved statement rules and dispute categories','Review patient balances after payer processing|Flag disputed or inconsistent amounts|Assign exceptions to the appropriate contact','Statement exceptions and escalation list','The client decides how to resolve disputes and approve exceptions.'],
['credentialing','Credentialing and enrollment','Incomplete applications and approaching renewals are easier to manage in one queue.','Provider application documents and payer correspondence','Review application completeness|Track payer responses and outstanding documents|Record renewal dates','Enrollment status summary','Providers supply and attest to information when required.'],
['reporting','RCM reporting','Billing teams need shared definitions before comparing queue activity.','Available queue data, payer categories and agreed measures','Define measures and reporting intervals|Review movement by payer or queue|Record actions and owners','Agreed performance report and action register','The client signs off on measures and changes in scope.'],
['dedicated-staffing','Dedicated RCM staffing','Overflow work needs explicit assignments and handoffs.','Queue volumes, coverage needs and existing quality standards','Define daily assignments and coverage|Agree on quality review and escalation|Record handoffs and unresolved items','Responsibility matrix and quality review plan','The client retains decisions outside delegated responsibilities.'],
['ar-cleanup','A/R cleanup projects','Start with a list of overdue claims. We’ll review payer responses and deadlines, then show your team what was resolved and what still needs action.','Aging export, deadlines, historical actions and approved access','Agree on the opening inventory|Prioritize balances by deadline and status|Classify open items and document the handback','Opening inventory, progress report and handback summary','The client decides how to handle unresolved balances after handback.'],
];
export const services = records.map(([slug,title,problem,inputs,steps,output,boundary], i) => ({slug,title,problem,inputs,steps:steps.split('|'),output,boundary,group:i<3?0:i<6?1:i<10?2:3}));
export const organizations = [
['hospitals','Hospitals & health systems','Define work queues, report by department and agree on escalation ownership.'],
['practices','Physician practices','Coordinate daily eligibility, billing and follow-up alongside office staff.'],
['billing-companies','Billing companies','Scope overflow work with agreed quality checks and handoffs.'],
];
export const specialties = [
['Ophthalmology','Which services fall under medical or vision benefits, and which need authorization?','Benefit and procedure authorization exceptions','eligibility'],
['Behavioral health','Which upcoming visits have limits or pending authorization?','Visit limits and pending requests','prior-authorization'],
['Primary care','Which claims have missing coverage details or routine rejections?','Coverage and rejection queue','medical-billing'],
['Cardiology','Which diagnostic procedures need authorization or supporting records?','Diagnostics authorization queue','prior-authorization'],
['Orthopedics','Which surgeries have pending authorization or documentation exceptions?','Surgery exception list','prior-authorization'],
['Dermatology','Which scheduled services raise coverage or self-pay questions?','Benefit verification exceptions','eligibility'],
['Diagnostic laboratories','Which requisitions lack ordering provider information?','Incomplete requisition worklist','patient-registration'],
['DME','Which records lack supporting documentation or proof of delivery?','Documentation exception list','denial-management'],
['Dental','Which claims are outstanding and which benefits have limits?','Outstanding insurance balances and next actions','ar-follow-up'],
];
export const models = [
['dedicated-specialist','Dedicated specialist','Ongoing queue','Monthly per agreed resource','Hours and coverage'],
['fixed-monthly','Fixed monthly','Stable workload','Agreed monthly fee','Included volume'],
['hourly','Hourly','Intermittent tasks','Approved time worked','Caps and time records'],
['project','Project','One aging backlog','Scoped fee','Inventory and completion criteria'],
['percentage-of-collections','Percentage of collections','Eligible engagements subject to review','Agreed percentage of defined collections','Exclusions and adjustments'],
];
export const faqs = [
['Can we start with one backlog?','Yes. We can discuss a defined group of unpaid claims and agree on priorities, reporting and handback before work begins.'],
['Can our billing staff stay involved?','Yes. We can divide work by task or queue and document who approves exceptions.'],
['Do we need to change software?','Tell us which system you use. We’ll review compatibility and access requirements before confirming a workflow.'],
['How will we see progress?','We’ll agree on measures and a review schedule. Examples include outstanding balances by age, pending appeals and items that need your input.'],
['What should we bring to the first call?','Your specialty, approximate monthly claim volume, billing system and main concern. Please leave out patient details.'],
['How is pricing determined?','We review scope, volume, complexity and staffing needs before proposing a model.'],
['Where is OneClearRCM based?','Mohali, Punjab, India. We support U.S. healthcare organizations.'],
];
export const founderIntro = 'OneClearRCM Private Limited is a founder-led revenue cycle management company based in Mohali, Punjab, India. We support U.S. healthcare teams with the administrative work behind claims, payments and follow-up.';
export const problems = [
['Claims over 90 days','Review aging, deadlines and payer status.','Prioritized A/R worklist','ar-cleanup'],
['Repeat denials','Group causes and review documentation gaps.','Prevention actions and appeal queue','denial-management'],
['Delayed authorizations','Check upcoming appointments and pending requests.','Exception list for the front desk','prior-authorization'],
['Unmatched deposits','Compare remittances and posted totals.','Discrepancy log','payment-posting'],
['Staffing gaps','Define the queue, responsibilities and quality review.','Proposed staffing scope','dedicated-staffing'],
];
export const process = [
['Discuss the challenge','Identify the work queue using business-level information.','Bring a broad description of the issue, your system and approximate monthly volume.'],
['Agree on scope','Define responsibilities, escalation rules and pricing.','Decide which tasks stay with your team, who can approve exceptions and what counts as completed work.'],
['Prepare for onboarding','Review agreements, access requirements and onboarding.','Confirm permitted work, approved access and exchange methods before sharing patient information.'],
['Start the work','Begin agreed tasks and review exceptions.','Use the initial work queue to identify missing inputs and agree on changes to the workflow.'],
['Review progress','Review a report and discuss the next actions.','Set the reporting cadence and the escalation contacts during onboarding.'],
];
export const resources = [
['sample-report','Weekly A/R review','Explore a fictional aging report and a follow-up queue.','View the weekly A/R report'],
['denial-checklist','Review a denied claim','Work through the payer reason, records and next action.','Open the denial checklist'],
['consultation-guide','Prepare for a consultation','Use a printable checklist to plan the first discussion.','Prepare for a consultation'],
];
export const scopeNotes = {
  'patient-registration':'Agree on which fields your scheduling staff can correct directly and which items require patient confirmation. For example, separate a missing plan identifier from conflicting payer order so the front desk can route each item to the right person.',
  'eligibility':'Define which visit types need review and how far ahead the worklist should be checked. Record the source and date of each verification so your team can revisit uncertain benefits when a patient’s coverage changes.',
  'prior-authorization':'Separate requests awaiting payer action from those waiting for information from the practice. Give each pending item an appointment date and a follow-up date so scheduling staff can identify cases that need a decision.',
  'medical-coding':'Agree on what should trigger a query and where answers should be recorded. Keep unresolved documentation questions visible so the billing team can separate records ready for review from records that require clarification.',
  'charge-entry':'Set a reconciliation period and decide how to handle late arrivals. An encounter that appears without a corresponding charge should remain open until the owner can establish whether the charge is missing, delayed or out of scope.',
  'medical-billing':'Agree on when to release approved batches and how to identify items returned by the clearinghouse. Keep transmitted claims separate from claims awaiting correction so the submission report shows exactly which items need another review.',
  'payment-posting':'Agree on batch identifiers and how to reconcile combined deposits. If the remittance lists amounts that cannot be matched to the deposit, retain the difference in the exception queue with the evidence needed to investigate it.',
  'ar-follow-up':'Agree on how filing and appeal deadlines affect priorities. The worklist can distinguish claims awaiting a payer response from items that need corrected records or a decision by your staff.',
  'denial-management':'Group recurring reasons separately from individual appeal tasks. Your billing manager can review repeated issues and decide whether an intake or documentation step needs to change.',
  'patient-billing':'Define the events that pause a statement and the approved route for resolving billing questions. Flag items still under payer review or disputed by the patient so the practice can decide when to release them.',
  'credentialing':'Keep each application tied to the relevant provider, payer and status. Separate tasks waiting for provider documents from tasks awaiting a payer response, and give renewal items a review date.',
  'reporting':'Specify the reporting period and how reopened items count. Review changes against the opening worklist and use the action register to document who owns questions raised during the discussion.',
  'dedicated-staffing':'Specify which queues should be monitored daily and who handles exceptions during absences. Agree on a quality sample and how feedback reaches both teams before work starts.',
  'ar-cleanup':'Define the opening snapshot and the conditions for adding or removing balances during the project. The handback can group open claims by reason and identify the owner and deadline for each remaining action.',
};
export const serviceQuestions = {
  'patient-registration': ['What happens when insurance details conflict?', 'We flag the discrepancy and route it to the practice for confirmation.'],
  eligibility: ['Does an eligibility check confirm payment?', 'It shows the coverage and benefits available at the time of the check. Payment depends on how the payer processes the claim.'],
  'prior-authorization': ['How will we see requests that are still pending?', 'The tracker shows each request’s status and due date so your team can review upcoming appointments.'],
  'medical-coding': ['Who clarifies gaps in documentation?', 'We document the question and route it to the provider for clarification.'],
  'charge-entry': ['How do you flag a possible duplicate?', 'We compare encounter and charge records and list the discrepancy for review.'],
  'medical-billing': ['How is a rejection different from a denial?', 'A clearinghouse can reject a claim before the payer receives it. A denial is a payer decision after review.'],
  'payment-posting': ['What if a remittance does not match the deposit?', 'We record the discrepancy and flag it for review before closing the batch.'],
  'ar-follow-up': ['How do you prioritize unpaid claims?', 'We use the age of the balance and applicable deadlines to identify claims that need attention first.'],
  'denial-management': ['How do you decide between a correction and an appeal?', 'We review the payer’s reason, the original claim and the supporting records. We then check the payer’s rules and deadline before recommending the next action.'],
  'patient-billing': ['Who handles a disputed balance?', 'We flag the balance and route the dispute to the contact your team designates.'],
  credentialing: ['Can our team see which applications need documents?', 'The enrollment summary shows where documents are missing and where a payer response is pending.'],
  reporting: ['Can we review results by payer?', 'We can organize agreed measures by payer or queue when the data supports that breakdown.'],
  'dedicated-staffing': ['How are exceptions handed back to our team?', 'We agree on escalation contacts, handoff points and who can approve exceptions when setting up coverage.'],
  'ar-cleanup': ['What happens to claims that remain open?', 'We’ll list the last action, the next deadline and who needs to follow up on each unresolved claim.'],
};
