import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, ClipboardList, Stethoscope } from 'lucide-react';

const CaseStudiesPage = () => (
  <>
    <Helmet>
      <title>RCM Case Studies &amp; Practice Scenarios | OneClearRCM</title>
      <meta name="description" content="Explore illustrative revenue cycle management scenarios covering front-end accuracy, claims operations, denial workflows and accounts receivable follow-up." />
    </Helmet>
    <section className="bg-gradient-to-br from-[#003366] via-[#004080] to-[#0066CC] text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200 mb-4">Insights from the revenue cycle</p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">Case Studies</h1>
          <p className="text-lg md:text-xl text-blue-100 leading-relaxed">
            Practical examples of how a structured approach to revenue cycle operations can help healthcare practices identify process gaps and build more consistent workflows.
          </p>
        </motion.div>
      </div>
    </section>
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-800">Illustrative scenario</span>
          <h2 className="text-3xl font-bold text-[#003366] mt-4 mb-3">Independent Medical Practice</h2>
          <p className="text-gray-600 leading-relaxed">
            A representative scenario exploring common revenue cycle challenges and an operational framework for addressing them. This is not a report of work performed for an actual client.
          </p>
        </div>
        <motion.article initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-8 md:p-10">
              <div className="flex items-center gap-3 text-[#0066CC] mb-5"><Stethoscope size={22} /><span className="text-sm font-semibold">Revenue cycle operations</span></div>
              <h3 className="text-2xl md:text-3xl font-bold text-[#003366] mb-4">Building a more consistent RCM workflow</h3>
              <p className="text-gray-600 leading-relaxed mb-7">
                Explore a structured approach to reviewing registration, eligibility, charge capture, claim submission, payment posting, denials and accounts receivable follow-up.
              </p>
              <Link to="/case-studies/independent-medical-practice" className="inline-flex items-center gap-2 rounded-lg bg-[#003366] px-5 py-3 text-white font-semibold hover:bg-[#004080] transition-colors">Read the case study <ArrowRight size={18} /></Link>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 md:p-10 flex flex-col justify-center gap-5">
              <div className="flex gap-4"><div className="h-11 w-11 shrink-0 rounded-xl bg-white text-[#0066CC] flex items-center justify-center shadow-sm"><ClipboardList size={22} /></div><div><h4 className="font-semibold text-[#003366]">Process review</h4><p className="text-sm text-gray-600 mt-1">Map the workflow and identify handoff gaps.</p></div></div>
              <div className="flex gap-4"><div className="h-11 w-11 shrink-0 rounded-xl bg-white text-[#0066CC] flex items-center justify-center shadow-sm"><BookOpen size={22} /></div><div><h4 className="font-semibold text-[#003366]">Standard work</h4><p className="text-sm text-gray-600 mt-1">Define ownership, work queues and review routines.</p></div></div>
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"><strong>Transparency note:</strong> This scenario is educational and illustrative. No client results or performance improvements are being claimed.</div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-[#003366] mb-4">Want to review your current RCM workflow?</h2>
        <p className="text-gray-600 mb-7">Talk with OneClearRCM about your practice's operational priorities and the support you may need.</p>
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-[#0066CC] px-6 py-3 text-white font-semibold hover:bg-[#0055aa] transition-colors">Contact OneClearRCM <ArrowRight size={18} /></Link>
      </div>
    </section>
  </>
);

export default CaseStudiesPage;
