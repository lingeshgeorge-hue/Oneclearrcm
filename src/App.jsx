import React, { useEffect, useState } from 'react';
import { ArrowRight, CalendarCheck, ClipboardList, FileCheck, Layers, Mail, Phone, Check, Menu, MapPin, Globe2, ChevronDown } from 'lucide-react';
import { phone,tel,email,groups,services,organizations,specialties,models,faqs,founderIntro,problems,process,resources,scopeNotes,serviceQuestions } from './content.js';
import { ConsultationForm, consultationFormActive, inquirySelection } from './ConsultationForm.jsx';
export { ConsultationDefinition } from './ConsultationForm.jsx';

const domain = 'https://oneclearrcm.com';
const cta = 'Request a consultation';
const icons = [CalendarCheck,FileCheck,ClipboardList,Layers];
const serviceUrl = slug => '/services/' + slug;
const consult = (slug,model) => '/contact?' + new URLSearchParams({...slug && {service:slug},...model && {model}});
const serviceName = slug => services.find(service => service.slug === slug)?.title;
const Arrow = () => <ArrowRight size={17} aria-hidden="true"/>;
const Link = ({href,children,className='textlink'}) => <a className={className} href={href}>{children}<Arrow/></a>;
const Section = ({children,id,tone=''}) => <section id={id} className={'section '+tone}><div className="wrap">{children}</div></section>;
const Contacts = () => <><a href={tel}><Phone size={15} aria-hidden="true"/>{phone}</a><a href={'mailto:'+email}><Mail size={15} aria-hidden="true"/>{email}</a></>;
function Logo({ footer = false }) {
  return (
    <a className="logo" href="/">
      <span className="logo-frame">
        <img
          src="/oneclearrcm-logo.jpeg"
          width="1536"
          height="1024"
          alt="OneClearRCM — Simplifying Healthcare Revenue"
          loading={footer ? 'lazy' : 'eager'}
        />
      </span>
    </a>
  );
}

function Header({path}) {
  const nav = [
    ['Services','/services', [['View all services','/services'],...groups.map((g,i)=>[g,'/services#group-'+i])]],
    ['Who we serve','/industries',[...organizations.map(([id,title])=>[title,'/industries#'+id]),['Specialties','/industries#specialties']]],
    ['How we work','/why-choose-us'], ['Pricing','/pricing'], ['Resources','/resources'], ['About','/about'],
  ];
  const [menu,setMenu] = useState(false);
  function escape(event) {
    if (event.key !== 'Escape') return;
    const details = event.target.closest('details[open]');
    if (details) {
      details.open = false;
      details.querySelector('summary').focus();
    } else if (menu) {
      setMenu(false);
      document.getElementById('menu-button').focus();
    }
  }
  return <header onKeyDown={escape}>
    <div className="top"><div className="wrap top-inner"><span>Serving U.S. healthcare providers</span><div className="contacts"><Contacts/></div></div></div>
    <div className="wrap nav"><Logo/><button id="menu-button" className="menu-button" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-controls="site-nav"><Menu size={19}/> Menu</button>
    <nav id="site-nav" aria-label="Main navigation" className={menu?'open':''}>
      {nav.map(([label,url,children])=>children?<details key={url}><summary className={path.startsWith(url)?'active':''}>{label}<ChevronDown size={15} aria-hidden="true"/></summary><div className="dropdown">{children.map(([text,href])=><a key={href} href={href} aria-current={path===href?'page':undefined}>{text}</a>)}</div></details>:<a key={url} className={path.startsWith(url)?'active':''} aria-current={path===url?'page':undefined} href={url}>{label}</a>)}
      <a className="mobile-contact" href="/contact">Contact</a><Link href={path==='/contact'?'#inquiry':'/contact'} className="button">{cta}</Link>
    </nav></div>
  </header>;
}
function Footer(){
  return <footer><div className="wrap">
    <div className="footer-grid"><div><Logo footer/><p>Billing and revenue cycle support for U.S. healthcare teams.</p></div>
    <div><h2>Services</h2>{['medical-billing','denial-management','ar-follow-up','payment-posting'].map(slug=><a key={slug} href={serviceUrl(slug)}>{serviceName(slug)}</a>)}</div>
    <div><h2>Company</h2><a href="/about">About</a><a href="/resources">Resources</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/data-handling">Data Handling</a></div>
    <div><h2>Contact</h2><div className="contacts"><Contacts/></div><p>Mohali, Punjab, India</p></div></div>
    <div className="copyright">© {new Date().getFullYear()} OneClearRCM Private Limited</div>
  </div></footer>;
}
const workflows = [
['Denials',['Read the payer reason','Check supporting records','Choose correction or appeal','Set a follow-up date'],['Identify the issue in the payer decision.','Compare the decision with available documentation.','Check which action the payer permits.','Assign ownership and record the deadline.'],'Denial reason, action owner and due date.'],
['A/R follow-up',['Sort by age and deadline','Confirm claim status','Record payer response','Assign next action'],['Put time-sensitive balances first.','Review the status through approved channels.','Capture the outcome of the inquiry.','Set an owner and a follow-up date.'],'Prioritized worklist with follow-up dates.'],
['Posting',['Match remittance','Post payment and adjustments','Investigate differences','Reconcile deposit'],['Identify the associated deposit.','Use the agreed posting rules.','Record unmatched items for review.','Compare the batch with deposit totals.'],'Balanced batch or documented exception.'],
];
function Workflow() {
  const [selected,setSelected] = useState(0);
  const [,steps,descriptions,output] = workflows[selected];
  function onKey(event) {
    const moves = {ArrowLeft:(selected+2)%3,ArrowRight:(selected+1)%3,Home:0,End:2};
    const next = moves[event.key];
    if (next===undefined) return;
    event.preventDefault();
    setSelected(next);
    document.getElementById('tab-'+next).focus();
  }
  return <div className="workflow-card">
    <div className="panel-heading"><span className="panel-icon"><ClipboardList aria-hidden="true" size={20}/></span><h2>Inside a billing workflow</h2></div>
    <span className="badge">Illustrative example</span>
    <div className="tabs" role="tablist" aria-label="Billing workflow" onKeyDown={onKey}>{workflows.map(([title],i)=><button key={title} type="button" role="tab" id={'tab-'+i} aria-controls="workflow-panel" aria-selected={i===selected} tabIndex={i===selected?0:-1} onClick={()=>setSelected(i)}>{title}</button>)}</div>
    <div role="tabpanel" id="workflow-panel" aria-labelledby={'tab-'+selected} tabIndex={0}>
      <ol className="timeline">{steps.map((step,i)=><li key={step}><span className="step-dot">{i+1}</span><div><strong>{step}</strong><small>{descriptions[i]}</small></div></li>)}</ol>
      <div className="output"><Check size={18} aria-hidden="true"/><span><strong>What you receive</strong> {output}</span></div>
    </div>
  </div>;
}
function ProblemSelector(){
  const [selected,setSelected] = useState(0);
  const detail = ([,action,output,slug])=><><p>{action}</p><p><strong>What you receive</strong> {output}</p><Link href={serviceUrl(slug)}>{serviceName(slug)}</Link><Link href={consult(slug)}>{cta}</Link></>;
  return <><div className="problem-layout"><div className="choice-list">{problems.map(([title],i)=><button key={title} aria-pressed={i===selected} onClick={()=>setSelected(i)}>{title}<Arrow/></button>)}</div><div className="problem-detail" aria-live="polite"><h3>{problems[selected][0]}</h3>{detail(problems[selected])}</div></div><div className="problem-mobile">{problems.map(problem=><details key={problem[0]}><summary>{problem[0]}</summary>{detail(problem)}</details>)}</div></>;
}
function ServiceMap(){
  const descriptions=['Prepare patient and payer information before appointments.','Review documentation, charges and claim fields before submission.','Follow up on unpaid claims and reconcile payments.','Define staffing, reporting, enrollment and cleanup projects.'];
  return <div className="service-map">{groups.map((title,i)=>{
    const Icon=icons[i];
    return <article key={title}><span className="panel-icon"><Icon size={22} aria-hidden="true"/></span><h3>{title}</h3><p>{descriptions[i]}</p><Link href={'/services#group-'+i}>View services</Link></article>;
  })}</div>;
}
function Process({expanded=false}) {
  return <ol className={expanded?'process expanded':'process'}>{process.map(([title,short,long],i)=><li key={title}><span className="step-dot">{i===4?<Check size={16} aria-label="Final step"/>:i+1}</span><h3>{title}</h3><p>{short}</p>{expanded&&<p>{long}</p>}</li>)}</ol>;
}
function FAQ({items}) {
  return <div className="faq">{items.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>;
}
const balances = [['0–30 days',42000],['31–60 days',26000],['61–90 days',18000],['91–120 days',9000],['121+ days',5000]];
const money = value => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(value);
const sumBalances = rows => rows.reduce((sum,[,value])=>sum+value,0);
const total = sumBalances(balances);
const overdueRows = balances.slice(3);
const overdue = sumBalances(overdueRows);
const overduePercent = Math.round(overdue/total*100);
function Report({full=false}){
  const [older,setOlder] = useState(false);
  const rows = older ? overdueRows : balances;
  return <div className="report">
    <p className="badge">Illustrative data only — fictional figures, no client results.</p>
    <div className="report-top"><h3>Outstanding balances</h3><div className="tabs"><button aria-pressed={!older} onClick={()=>setOlder(false)}>All balances</button><button aria-pressed={older} onClick={()=>setOlder(true)}>Over 90 days</button></div></div>
    <div aria-live="polite">
      <p><strong>{older ? 'Over 90 days subtotal' : 'Total outstanding'} {money(older ? overdue : total)}</strong></p>
      <p>{older ? overduePercent+'% of '+money(total)+' total outstanding' : 'Over 90 days '+money(overdue)+' ('+overduePercent+'%)'}</p>
    </div>
    <div className="bars" aria-hidden="true">{rows.map(([age,value])=><div key={age}><span>{age}</span><span className="bar-track"><i style={{width:value/total*100+'%'}}/></span><strong>{money(value)}</strong></div>)}</div>
    <Table caption="Outstanding balances by age" headings={['Age','Balance','Share of full balance']} rows={rows.map(([age,value])=>[age,money(value),value/total*100+'%'])}/>
    {full?<><h3>Example follow-up actions</h3><Table headings={['Issue','Next action','Owner role','Follow-up timing']} rows={[
      ['No payer response','Confirm status and document the response','A/R reviewer','Next scheduled work queue'],
      ['Authorization denial','Compare the service to the authorization record','Denial reviewer','Before the payer deadline'],
      ['Amount mismatch','Match the remittance to posted totals','Posting reviewer','At batch review'],
    ]}/><Print/></>:<Link href="/resources/sample-report">Open the full printable report</Link>}
  </div>;
}
function Table({headings,rows,caption,ids}){
  return <div className="table-wrap" tabIndex={0} role="region" aria-label={caption||headings.join(', ')}><table>{caption&&<caption>{caption}</caption>}<thead><tr>{headings.map(heading=><th scope="col" key={heading}>{heading}</th>)}</tr></thead><tbody>{rows.map(([first,...cells],i)=><tr key={i} id={ids?.[i]}><th scope="row">{first}</th>{cells.map((cell,j)=><td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>;
}
function Home(){
  return <>
  <section className="hero"><svg className="hero-art" viewBox="0 0 700 600" fill="none" aria-hidden="true"><path d="M5 523h160V388h130V252h135V117h135V22h135M104 600V475h135V340h135V205h135V70h191M307 600V514h135V379h135V244h123" stroke="currentColor"/><circle cx="430" cy="117" r="5" stroke="currentColor"/><circle cx="295" cy="252" r="5" stroke="currentColor"/></svg>
    <div className="wrap hero-grid"><div className="hero-copy"><p className="eyebrow">Medical billing &amp; revenue cycle management</p><h1>Give every unpaid claim a <em>clear next step.</em></h1><p className="lede">OneClearRCM helps U.S. hospitals and practices follow up on unpaid claims, resolve denials and reconcile payments. Start with one backlog or get support across your revenue cycle.</p><div className="actions"><Link href="/contact" className="button cyan">{cta}</Link><Link href="#workflow" className="button outline">See how we work</Link></div><p className="micro">Based in Mohali, India · Supporting U.S. healthcare teams</p></div><Workflow/></div>
    <noscript><div className="wrap fallback">{workflows.map(([title,steps,descriptions,output])=><div key={title}><h2>{title}</h2><ol>{steps.map((step,i)=><li key={step}>{step}. {descriptions[i]}</li>)}</ol><p>{output}</p></div>)}</div></noscript>
  </section>
  <Section><h2>Where is work getting stuck?</h2><ProblemSelector/></Section>
  <Section tone="pale"><h2>Support from the first eligibility check to the final payment.</h2><ServiceMap/><Link href="/services" className="button">Compare all services</Link></Section>
  <Section><h2>Choose the support that fits your team.</h2><div className="editorial-grid">{organizations.map(([id,title,copy])=><article key={id}><h3>{title}</h3><p>{copy}</p><Link href={'/industries#'+id}>Explore support for {title}</Link></article>)}</div></Section>
  <Section id="workflow" tone="dark"><h2>What happens after you contact us?</h2><Process/><Link href="/why-choose-us">See how we work with your team</Link></Section>
  <Section tone="pale"><h2>See what your team could review each week.</h2><p>Review outstanding accounts receivable (A/R) by age.</p><Report/></Section>
  <Section><div className="split"><div><h2>Meet OneClearRCM</h2><h3>Chokkalingam D | Founder &amp; CEO</h3><p>{founderIntro}</p><Link href="/about">About OneClearRCM</Link></div><div><h2>Frequently asked questions</h2><FAQ items={faqs.slice(0,5)}/></div></div></Section>
  <Section tone="dark"><h2>Which part of billing needs attention first?</h2><div className="actions"><Link href="/contact" className="button cyan">{cta}</Link><a href={tel} className="button outline">Call {phone}</a></div><p><a href={'mailto:'+email}>{email}</a></p></Section>
  </>;
}
function Services(){
  return <><p>Revenue cycle management (RCM) covers the administrative work behind claims and payment. Explore the tasks and outputs your team could scope with OneClearRCM.</p>
    <nav className="jump" aria-label="Service categories">{groups.map((g,i)=><a key={g} href={'#group-'+i}>{g}</a>)}</nav>
    {groups.map((g,i)=><section className="subsection" key={g} id={'group-'+i}><h2>{g}</h2><div className="directory">{services.filter(s=>s.group===i).map(s=><article key={s.slug}><h3><a href={serviceUrl(s.slug)}>{s.title}</a></h3><p>{s.problem}</p><p><strong>What you receive</strong> {s.output}</p><Link href={serviceUrl(s.slug)}>Explore {s.title}</Link></article>)}</div></section>)}
  </>;
}
function Service({item}){
  const {slug,problem,inputs,steps,output,boundary,group} = item;
  const related = slug === 'ar-cleanup'
    ? ['ar-follow-up','denial-management'].map(id => services.find(service => service.slug === id))
    : services.filter(s=>s.group===group&&s.slug!==slug).slice(0,2);
  return <div className="split"><div><p className="lede">{problem}</p><h2>Inputs after onboarding</h2><p>{inputs}.</p><h2>How the queue is worked</h2><ol>{steps.map(step=><li key={step}>{step}.</li>)}</ol>
  {slug==='denial-management'&&<><h2>Example: missing authorization</h2><p>When a payer cites missing authorization, the reviewer compares the service date and procedure with the approved authorization record. They flag mismatches, check whether the payer permits a correction or requires an appeal, and record the next deadline. Any request for clinical justification goes back to the provider.</p></>}
  <h2>What to agree during scoping</h2><p>{scopeNotes[slug]}</p><h2>When your team makes the decision</h2><p>{boundary}</p><FAQ items={[serviceQuestions[slug]]}/></div>
  <aside className="aside"><h2>What you receive</h2><p>{output}.</p><Link href={consult(slug)} className="button">{cta}</Link>{slug==='ar-cleanup'&&<Link href="/pricing#project">Review project pricing</Link>}<h3>Related services</h3>{related.map(s=><Link key={s.slug} href={serviceUrl(s.slug)}>{s.title}</Link>)}<Link href="/services">All services</Link></aside></div>;
}
function Industries(){
  const [query,setQuery] = useState('');
  const results = specialties.filter(item=>item.join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  return <><div className="editorial-grid">{organizations.map(([id,title,copy])=><article key={id} id={id}><h2>{title}</h2><p>{copy}</p><Link href={serviceUrl(id==='hospitals'?'ar-cleanup':id==='practices'?'eligibility':'dedicated-staffing')}>{id==='hospitals'?'Explore aging backlog support':id==='practices'?'Explore eligibility support':'Explore dedicated staffing'}</Link></article>)}</div>
  <section id="specialties" className="subsection"><h2>Billing workflows by specialty</h2><p>Use these examples to discuss scope and worklists with your team.</p><div className="actions"><label>Search specialties <input type="search" value={query} onChange={e=>setQuery(e.target.value)}/></label><button className="button secondary" onClick={()=>setQuery('')}>Reset</button></div><p role="status">{results.length} {results.length===1?'result':'results'}</p><div className="directory">{results.length === 0 && <p>No specialties match your search. Try another term or reset the search.</p>}{results.map(([title,question,worklist,slug])=><article key={title}><h3>{title}</h3><p>{question}</p><p><strong>Worklist</strong> {worklist}.</p><Link href={serviceUrl(slug)}>{serviceName(slug)}</Link></article>)}</div><Link href="/contact">Don’t see your specialty? Contact us.</Link></section></>;
}
function How(){
  return <><Process expanded/><h2>Who owns the next decision?</h2><Table headings={['Task','OneClearRCM responsibility','Client decision']} rows={[
    ['Denied claims','Review payer reasoning and flag the deadline.','Approve clinical input or exceptions to the agreed appeal scope.'],
    ['Posting exceptions','Identify unresolved discrepancies.','Approve adjustments outside agreed rules.'],
    ['Aging review','Organize balances by deadline and status.','Set priorities and decide how to handle unresolved balances.'],
  ]}/><div className="actions"><Link href="/resources/sample-report">View the sample report</Link><Link href="/data-handling">Review data handling</Link></div></>;
}
function Pricing(){
  const [duration,setDuration]=useState('');
  const [volume,setVolume]=useState('');
  const [person,setPerson]=useState('');
  const index = duration==='finite'?3:duration==='ongoing'&&person==='yes'?0:duration==='ongoing'&&person==='no'&&volume==='stable'?1:duration==='ongoing'&&person==='no'&&volume==='variable'?2:-1;
  const questions = [
    ['Is the work ongoing or finite?',duration,setDuration,[['ongoing','Ongoing'],['finite','Finite']]],
    ['Is the volume stable or variable?',volume,setVolume,[['stable','Stable'],['variable','Variable']]],
    ['Do you prefer a dedicated person?',person,setPerson,[['yes','Yes'],['no','No']]],
  ];
  return <><p>These models are options for discussion. Scope, workload and staffing determine the proposal.</p><Table headings={['Model','Best fit','How fees are calculated','What to agree up front']} ids={models.map(m=>m[0])} rows={models.map(([id,title,...rest])=>[<a key={id} href={id==='project'?consult('ar-cleanup',id):consult(null,id)}>{title}</a>,...rest])}/>
    <section className="subsection"><h2>Find a model to discuss</h2><div className="editorial-grid">{questions.map(([label,value,set,options],i)=><fieldset key={label}><legend>{label}</legend>{options.map(([id,title])=><label key={id}><input type="radio" name={'guide-'+i} checked={value===id} onChange={()=>set(id)}/> {title}</label>)}</fieldset>)}</div>
    <div className="aside" aria-live="polite">{index<0?<p>Select the answers that describe your work.</p>:<><h3>{models[index][1]}</h3><p>{['A dedicated person fits an ongoing queue that needs consistent coverage.','A fixed monthly model fits an ongoing workload with stable volume.','An hourly model fits ongoing tasks with variable volume.','A project model fits a finite inventory with defined completion criteria.'][index]}</p><Link href={consult(index===3?'ar-cleanup':null,models[index][0])}>Discuss this model</Link></>}</div>
    <p>Percentage arrangements are a separate discussion for eligible billing engagements and depend on how collections, exclusions and adjustments are defined.</p><FAQ items={[faqs[5]]}/></section></>;
}
function About(){
  return <div className="split"><div><p className="lede">{founderIntro}</p><h2>Chokkalingam D | Founder &amp; CEO</h2><p>The company focuses on practical billing workflows, clear ownership and communication. For India-based delivery, OneClearRCM and the client agree on work queues, coordination hours, access requirements and escalation contacts during onboarding.</p><FAQ items={[faqs[6]]}/></div><aside className="aside"><h2>Work with OneClearRCM</h2><Link href="/why-choose-us">How we work</Link><Link href="/data-handling">Data handling before onboarding</Link><Link href="/contact">{cta}</Link></aside></div>;
}
const contactIntro = 'Talk with OneClearRCM about medical billing, denial management, accounts receivable or ongoing support for your revenue cycle.';
const contactQuestions = [
  ['Is the initial consultation free?', 'Yes. We discuss service fees separately after we understand your needs.'],
  ['Can we outsource selected services?', 'Yes. We can scope a specific billing task or work queue.'],
  faqs[1],
  ['Can a small practice request a consultation?', 'Yes. We can discuss the size of your practice and the support you need.'],
  ['Can you start with an aged accounts receivable (A/R) backlog?', faqs[0][1]],
  faqs[5],
  faqs[4],
  ['Should we include patient data?', <>Please share business information only. Read <a href="/data-handling">what to agree before sharing patient information</a>.</>],
];
const inquirySteps = ['Submit an inquiry','Initial consultation','Review requirements','Receive a tailored proposal','Onboard if both sides agree'];

function Contact({search,onAccepted}) {
  const [copyStatus, setCopyStatus] = useState('');
  const [manualCopy, setManualCopy] = useState(false);
  const {service,model} = inquirySelection(search);
  const subject = ['OneClearRCM consultation',service?.[1],model?.[1]].filter(Boolean).join(' | ');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setManualCopy(false);
      setCopyStatus('Email address copied.');
    } catch {
      setManualCopy(true);
      setCopyStatus('Select and copy the email address below.');
    }
  }

  return <>
    <div className={'contact-layout'+(consultationFormActive ? ' form-active' : '')}>
      <div className="contact-primary">
        <h2>Get in touch</h2>
        <div className="contacts"><Contacts/></div>
        <div className="contact-location">
          <p><MapPin size={17} aria-hidden="true"/> Mohali, Punjab, India</p>
          <p><Globe2 size={17} aria-hidden="true"/> Serving U.S. healthcare organizations</p>
        </div>
        <button type="button" className="button secondary" onClick={copyEmail}>Copy email address</button>
        <p role="status">{copyStatus}</p>
        {manualCopy && <label className="manual-copy">Email address for manual copying
          <input type="text" readOnly value={email} onFocus={event=>event.currentTarget.select()}/>
        </label>}
      </div>
      <section className="inquiry-area" id="inquiry" tabIndex={-1} aria-label="Consultation inquiry">
        {consultationFormActive ? <ConsultationForm search={search} onAccepted={onAccepted}/> :
          <div className="consult-card">
            <h2>Request a free consultation</h2>
            <p>Tell us about your organization and the support you need.</p>
            {(service || model) && <dl className="inquiry-selection">
              {service && <div><dt>Service</dt><dd>{service[1]}</dd></div>}
              {model && <div><dt>Pricing model</dt><dd>{model[1]}</dd></div>}
            </dl>}
            <p className="notice">Business inquiries only. Please do not share patient names, claim numbers, medical records or other patient information.</p>
            <Link className="button" href={'mailto:'+email+'?subject='+encodeURIComponent(subject)}>Open email app</Link>
            <p className="email-instructions">Review the draft in your email app and send it when you’re ready. You can also call <a href={tel}>{phone}</a>.</p>
            <Link href="/privacy">Read the privacy draft</Link>
          </div>}
      </section>
      <div className="inquiry-next">
        <h2>What happens next?</h2>
        <ol className="timeline">{inquirySteps.map((step,i) => <li key={step}>
          <span className="step-dot" aria-hidden="true">{i+1}</span><strong>{step}</strong>
        </li>)}</ol>
      </div>
    </div>
    <section className="subsection contact-faq"><h2>Consultation questions</h2><FAQ items={contactQuestions}/></section>
  </>;
}

function Thanks({received}) {
  return <>
    {received
      ? <p>We’ve received your inquiry. Our team will review your requirements and contact you to discuss next steps.</p>
      : <p>To start a consultation, visit the <a href="/contact">contact page</a> or call our team.</p>}
    <div className="actions"><Link href="/">Return home</Link><Link href="/services">Explore services</Link><a className="button" href={tel}>Call our team</a></div>
  </>;
}
function DataHandling(){
  return <><p className="lede">This public site accepts business inquiries only. Please keep patient information out of your email and first conversation.</p><h2>Confirm these details before work begins</h2><ul className="spaced">{[
    'Permitted work, locations and responsibilities.',
    'Applicable agreements, including a business associate agreement (BAA) where relevant.',
    'Who can authorize access, and which records each role needs.',
    'Approved methods for exchanging information.',
    'Escalation contacts and procedures.',
    'Retention, return or deletion expectations and offboarding.',
  ].map(item=><li key={item}>{item}</li>)}</ul><Link href="/contact">Discuss onboarding</Link></>;
}
function Policy({terms}){
  return <div className="prose"><p className="badge">Preview draft · pending owner and legal review</p>{terms?<><h2>Informational use</h2><p>This site provides business information about OneClearRCM Private Limited and examples of administrative billing work. It does not provide patient care advice or guarantee coverage, authorization, reimbursement or collections.</p><h2>Service agreements</h2><p>Any service scope, pricing, access or responsibilities require a separate agreement. Use the public contact options for business inquiries only and do not send patient information.</p></>:<><h2>Business inquiries</h2><p>OneClearRCM Private Limited uses business details you choose to share by phone or email to discuss scope and next steps. {consultationFormActive ? 'If you submit the inquiry form, Netlify processes and stores the contact details, organization information, service preferences and acknowledgement you provide so we can respond. Authorized OneClearRCM staff can review submissions in Netlify.' : 'This site does not collect submissions through a web form or store inquiry details in the browser.'}</p><h2>Hosting and email</h2><p>Netlify hosts the website and processes web requests to serve pages. Email links open your email application. The copy button copies only our public email address to your device clipboard. Your email provider and the recipient’s email service handle messages you send. Keep patient information out of business inquiries.</p></>}<h2>Contact OneClearRCM</h2><p>Mohali, Punjab, India</p><div className="contacts"><Contacts/></div></div>;
}
function Print(){return <button className="button print-button" onClick={()=>window.print()}>Print / Save PDF</button>;}
const denialItems = ['Review the payer reason.','Check dates and supporting documentation.','Identify missing inputs.','Choose a permitted action.','Assign an owner and follow-up date.','Review recurring causes.'];
const guideItems = ['Specialty and organization type','Approximate monthly claim volume','Current billing system','Main billing bottleneck','Work retained in-house','Escalation preferences','Reporting needs and review schedule','Pricing scope and completion criteria'];
function Checklist({denial}){
  const [checked,setChecked]=useState([]);
  const items=denial?denialItems:guideItems;
  return <><p>{denial?'Use this checklist to review denial work without entering claim or patient information.':'Bring business-level information to the first conversation. Leave out patient details.'}</p><div className="checklist">{items.map((item,i)=><label key={item}><input type="checkbox" checked={checked.includes(i)} onChange={e=>setChecked(e.target.checked?[...checked,i]:checked.filter(id=>id!==i))}/> {item}</label>)}</div><p role="status">{checked.length} of {items.length} checked</p><div className="actions"><button className="button secondary" onClick={()=>setChecked([])}>Reset</button><Print/></div></>;
}
function Resources(){
  return <div className="editorial-grid">{resources.map(([slug,title,copy,label])=><article key={slug}><h2>{title}</h2><p>{copy}</p><Link href={'/resources/'+slug}>{label}</Link></article>)}</div>;
}

const pages = {
  '/': ['Medical Billing & RCM Services for U.S. Providers','Explore medical billing, denial management, payment posting and A/R follow-up for U.S. hospitals and practices. Talk with OneClearRCM about your workflow.',Home],
  '/services':['Medical billing and RCM services','Compare front-office, claim preparation, payment follow-up and ongoing billing support.',Services],
  '/industries':['Who we support','Explore billing workflow examples for hospitals, physician practices, billing companies and specialties.',Industries],
  '/why-choose-us':['How we work with your billing team','See how OneClearRCM scopes work queues, escalation rules, onboarding and progress reviews.',How],
  '/pricing':['Choose a billing support model','Compare five billing support models and find an option to discuss based on your workload.',Pricing],
  '/about':['Meet OneClearRCM','Meet founder Chokkalingam D and learn how OneClearRCM supports U.S. billing teams from Mohali, India.',About],
  '/contact':['Let’s discuss your revenue cycle needs',contactIntro,Contact],
  '/thank-you':['Consultation inquiries','Contact OneClearRCM to discuss revenue cycle support.',Thanks],
  '/data-handling':['Before sharing patient information','Review agreements, access, exchange methods and offboarding before sharing patient information.',DataHandling],
  '/privacy':['Privacy','Read the preview privacy draft for OneClearRCM’s website and business inquiries.',Policy],
  '/terms':['Terms','Read the preview terms for OneClearRCM’s public website and informational resources.',()=> <Policy terms/>],
  '/resources':['Billing resources','Use an illustrative aging report, a denial checklist and a consultation discussion guide.',Resources],
  '/resources/sample-report':['Weekly A/R review','Explore and print an illustrative accounts receivable aging report with example follow-up actions.',()=> <Report full/>],
  '/resources/denial-checklist':['Review a denied claim','Use a printable checklist to review a payer denial and establish the next action.',()=> <Checklist denial/>],
  '/resources/consultation-guide':['Prepare for a consultation','Use a printable checklist to prepare a business-level billing scoping discussion.',Checklist],
  ...Object.fromEntries(services.map(s=>[serviceUrl(s.slug),[s.title,s.problem,()=> <Service item={s}/>]])),
};
const notFound = ['Page not found','Find billing services, resources and contact details on OneClearRCM.',()=> <div className="actions"><Link href="/">Return home</Link><Link href="/services">Explore services</Link><Link href="/contact">Contact us</Link></div>];
export const paths = Object.keys(pages);
export const isDraft = path => ['/privacy','/terms','/thank-you','/404'].includes(path);
export function metadata(path){
  const [heading,description] = pages[path]||notFound;
  const title = heading.replace(/\.$/,'')+' | OneClearRCM';
  const url = domain+path;
  const schema = path==='/'?{'@context':'https://schema.org','@type':'Organization',name:'OneClearRCM',legalName:'OneClearRCM Private Limited',url:domain,telephone:'+18138367393',email,address:{'@type':'PostalAddress',addressLocality:'Mohali',addressRegion:'Punjab',addressCountry:'IN'}}:path.startsWith('/services/')&&pages[path]?{'@context':'https://schema.org','@graph':[
    {'@type':'Service',name:heading,description,url,provider:{'@type':'Organization',name:'OneClearRCM',url:domain}},
    {'@type':'BreadcrumbList',itemListElement:[['Home','/'],['Services','/services'],[heading,path]].map(([name,href],i)=>({'@type':'ListItem',position:i+1,name,item:domain+href}))},
  ]}:null;
  return {title,description,url,schema};
}
export default function App({path: initialPath='/',search=''}) {
  const [received,setReceived] = useState(false);
  const path = received ? '/thank-you' : initialPath;

  useEffect(() => {
    if (!received) return;
    const goBack = () => setReceived(false);
    window.addEventListener('popstate',goBack,{once:true});
    document.getElementById('main').focus();
    window.scrollTo(0,0);
    return () => window.removeEventListener('popstate',goBack);
  },[received]);

  function showReceipt() {
    window.history.pushState(null,'','/thank-you');
    setReceived(true);
  }

  const [title,,Page]=pages[path]||notFound;
  const activePath = pages[path] ? path : '/404';
  const parent = path.startsWith('/services/')?['Services','/services']:path.startsWith('/resources/')?['Resources','/resources']:null;
  return <><a className="skip" href="#main">Skip to content</a><Header path={activePath}/><main id="main" tabIndex={-1}>{path==='/'?<Home/>:<><section className={'page-hero'+(path==='/contact'?' contact-banner':'')}>{path==='/contact'&&<svg className="contact-line" viewBox="0 0 440 140" aria-hidden="true"><path d="M0 125h125V83h108V44h135l17 16 32-33"/></svg>}<div className="wrap">{parent&&<nav className="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href={parent[1]}>{parent[0]}</a></nav>}<h1>{received ? 'Thank you for contacting OneClearRCM!' : title}</h1>{path==='/contact'&&<p>{contactIntro}</p>}</div></section><Section tone={path==='/contact'?'contact-body':''}><Page search={search} received={received} onAccepted={showReceipt}/></Section></>}</main><Footer/></>;
}
