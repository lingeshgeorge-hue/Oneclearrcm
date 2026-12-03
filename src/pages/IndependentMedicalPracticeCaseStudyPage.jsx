import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardCheck, FileSearch, RefreshCw, ShieldCheck } from 'lucide-react';

const workstreams = [
  ['01', 'Understand the current workflow', 'Map how information moves from appointment scheduling and patient registration through claim submission, payer response, payment posting and patient balance follow-up. Document who owns each step and how exceptions are escalated.'],
  ['02', 'Strengthen front-end accuracy', 'Introduce repeatable checks for demographic information, insurance details, eligibility, benefits and authorization requirements before the date of service. Route missing or conflicting information for clarification rather than allowing it to move downstream.'],
  ['03', 'Improve claim readiness and submission', 'Use charge-entry review and claim edits to identify incomplete data, coding questions and other preventable issues before submission. Track rejections separately from adjudicated denials so the team can respond to the correct problem.'],
  ['04', 'Create disciplined payment and follow-up routines', 'Reconcile posted payments and adjustments against remittance information. Segment accounts receivable by age, payer, balance and issue type, then assign next actions, ownership and follow-up dates.']
];

const focusAreas = [
  'Eligibility and benefits verification',
  'Charge capture and claim submission readiness',
  'Rejection and denial categorization',
  'Payment posting and reconciliation',
  'AR prioritization and follow-up documentation',
  'Operational reporting and issue escalation'
];

const IndependentMedicalPracticeCaseStudyPage = () => (
  <>
    <Helmet>
      <title>Illustrative RCM Case Study: Independent Medical Practice | OneClearRCM</title>
      <meta name="description" content="An illustrative case study showing how an independent medical practice could review and organize revenue cycle workflows with a structured RCM operating framework." />
      <meta name="robots" content="index, follow" />
    </Helmet>
    <section className="bg-gradient-to-br from-[#003366] via-[#004080] to-[#0066CC] text-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/case-studies" className="inline-flex items-center gap-2 text-sm text-blue-100 hover:text-white mb-8"><ArrowLeft size={16} /> All case studies</Link>
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-4xl">
          <span className="inline-flex rounded-full bg-amber-300/20 border border-amber-200/40 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-100">Illustrative case study · Not a client engagement</span>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mt-5 mb-6">Building a More Consistent Revenue Cycle for an Independent Medical Practice</h1>
          <p className="text-lg md:text-xl text-blue-100 leading-relaxed max-w-3xl">A practical scenario showing how a practice can assess its revenue cycle, clarify work ownership and establish repeatable operating routines across the billing lifecycle.</p>
        </motion.div>
      </div>
    </section>
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 md:p-6 mb-12">
          <div className="flex items-start gap-3">
            <ShieldCheck className="text-amber-700 shrink-0 mt-0.5" size={22} />
            <div>
              <h2 className="font-bold text-amber-950 mb-1">Important disclosure</h2>
              <p className="text-sm md:text-base text-amber-900 leading-relaxed">This page is an illustrative educational scenario created to explain OneClearRCM's approach. It is not based on a named or anonymous client engagement, and it does not report verified client outcomes, measured savings, collection increases or denial reductions. Actual scope and results depend on each practice's systems, data, payer mix and operating conditions.</p>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-5 mb-14">
          <div className="rounded-xl bg-gray-50 border border-gray-200 p-5"><p className="text-xs uppercase tracking-wide text-gray-500 font-semibold mb-2">Scenario</p><p className="text-lg font-bold text-[#003366]">Independent practice</p><p className="text-sm text-gray-600 mt-1">Illustrative outpatient setting</p></div>
          <div className="rounded-xl bg-gray-50 border border-gray-200 p-5"><p className="text-xs uppercase tracking-wide text-gray-500 font-semibold mb-2">Focus</p><p className="text-lg font-bold text-[#003366]">RCM workflow</p><p className="text-sm text-gray-600 mt-1">Front end through AR follow-up</p></div>
          <div className="rounded-xl bg-gray-50 border border-gray-200 p-5"><p className="text-xs uppercase tracking-wide text-gray-500 font-semibold mb-2">Purpose</p><p className="text-lg font-bold text-[#003366]">Process framework</p><p className="text-sm text-gray-600 mt-1">No quantified results claimed</p></div>
        </div>
        <article className="prose prose-lg max-w-none prose-headings:text-[#003366] prose-p:text-gray-700">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">The operational challenge</h2>
          <p className="leading-relaxed mb-5">In a growing medical practice, revenue cycle tasks can be distributed across front-desk staff, billers, payment posters and follow-up teams. When responsibilities, work queues and escalation rules are not clearly defined, issues can move from one stage to another without a consistent owner.</p>
          <p className="leading-relaxed mb-5">In this illustrative scenario, the practice is reviewing common operational concerns such as incomplete registration details, eligibility information that is not available to the billing team, claims requiring repeated correction, inconsistent denial categorization, payment variances and aged accounts without a clearly documented next action.</p>
          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-4">The proposed OneClearRCM approach</h2>
          <p className="leading-relaxed mb-7">The recommended starting point is not to assume that every issue requires more follow-up. It is to understand where the issue originates, how it is identified, who owns resolution and whether the same issue is recurring. The following framework can be adapted to the practice's specialty, payer mix, software and internal staffing model.</p>
        </article>
        <div className="space-y-5">
          {workstreams.map(([number, title, text], index) => (
            <motion.div key={number} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.06 }} className="grid md:grid-cols-[76px_1fr] gap-4 md:gap-6 rounded-xl border border-gray-200 p-6 md:p-7">
              <div className="text-3xl font-bold text-blue-200">{number}</div>
              <div><h3 className="text-xl font-bold text-[#003366] mb-2">{title}</h3><p className="text-gray-600 leading-relaxed">{text}</p></div>
            </motion.div>
          ))}
        </div>
        <div className="mt-14 grid lg:grid-cols-2 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-5"><FileSearch className="text-[#0066CC]" size={25} /><h2 className="text-2xl font-bold text-[#003366]">Areas for operational review</h2></div>
            <ul className="space-y-3">{focusAreas.map((item) => <li key={item} className="flex items-start gap-3 text-gray-700"><CheckCircle2 className="text-[#0066CC] shrink-0 mt-0.5" size={19} /><span>{item}</span></li>)}</ul>
          </div>
          <div className="rounded-2xl bg-[#003366] text-white p-7 md:p-8">
            <div className="flex items-center gap-3 mb-5"><ClipboardCheck className="text-cyan-300" size={25} /><h2 className="text-2xl font-bold">How progress could be monitored</h2></div>
            <p className="text-blue-100 leading-relaxed mb-5">If a practice adopts this framework, it can establish a baseline and review operational indicators over an agreed period. Metrics should be defined consistently before comparing periods.</p>
            <ul className="space-y-3 text-sm text-blue-50">
              <li>• Claim rejection rate and leading rejection reasons</li>
              <li>• Denial volume by category and payer</li>
              <li>• Days in AR and aging distribution</li>
              <li>• Payment posting turnaround and reconciliation exceptions</li>
              <li>• Eligibility completion and authorization exceptions</li>
              <li>• Work queue volume, age and resolution status</li>
            </ul>
            <p className="text-xs text-blue-200 mt-5">These are suggested measures, not reported results from this scenario.</p>
          </div>
        </div>
        <div className="mt-14 rounded-2xl border border-blue-100 bg-blue-50 p-7 md:p-9">
          <div className="flex items-center gap-3 mb-4"><RefreshCw className="text-[#0066CC]" size={24} /><h2 className="text-2xl font-bold text-[#003366]">A practical implementation sequence</h2></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              ['Discover', 'Review workflows, systems, reports and current responsibilities.'],
              ['Prioritize', 'Identify recurring issues and agree on the first areas to address.'],
              ['Standardize', 'Document work steps, ownership, escalation and quality checks.'],
              ['Review', 'Monitor agreed indicators and refine the process using actual data.']
            ].map(([title, text], index) => <div key={title} className="bg-white rounded-xl p-5 border border-blue-100"><p className="text-xs font-bold text-[#0066CC] mb-2">STEP 0{index + 1}</p><h3 className="font-bold text-[#003366] mb-2">{title}</h3><p className="text-sm text-gray-600 leading-relaxed">{text}</p></div>)}
          </div>
        </div>
        <div className="mt-14 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-[#003366] mb-4">Discuss your practice's revenue cycle priorities</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-7">OneClearRCM can discuss your current workflows and help determine whether RCM support is a fit for your practice.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-[#0066CC] px-6 py-3 text-white font-semibold hover:bg-[#0055aa] transition-colors">Contact OneClearRCM <ArrowRight size={18} /></Link>
        </div>
      </div>
    </section>
  </>
);

export default IndependentMedicalPracticeCaseStudyPage;
