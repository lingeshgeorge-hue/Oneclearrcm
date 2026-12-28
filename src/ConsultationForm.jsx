import React, { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { email, models, services, tel } from './content.js';

// Keep public submissions disabled until the deployed handler is verified.
export const consultationFormActive = false;
const formName = 'oneclear-consultation';
const formPath = '/__consultation.html';
const choices = [
  ...services.map(({slug,title}) => [slug,title]),
  ['end-to-end-rcm','End-to-end RCM'],
  ['referral-partnership','Referral partnership inquiry'],
  ['other','Other'],
  ['not-sure','Not sure yet'],
];
const pricing = [...models.map(([value,label]) => [value,label]), ['unsure','Unsure']];
const sameValue = labels => labels.map(label => [label,label]);
const optionalSelects = [
  ['organization-type','Organization type',sameValue(['Individual physician','Private practice','Multi-specialty clinic','Hospital','Health system','Medical billing company','Diagnostic laboratory','DME company','Dental practice','Healthcare consultant','Other'])],
  ['specialty','Specialty',sameValue(['Ophthalmology','Cardiology','Dermatology','Orthopedics','Primary care','Mental and behavioral health','Internal medicine','Pediatrics','Gastroenterology','Urgent care','Physical therapy','Diagnostic laboratory','DME','Dental','Multi-specialty','Other'])],
  ['provider-count','Number of providers',sameValue(['1–5','6–10','11–25','26–50','51–100','100+','Not applicable'])],
  ['preferred-contact','Preferred contact',sameValue(['Email','Phone','Either'])],
];
const requiredInputs = [
  ['name','Full name','text','name',100],
  ['email','Business email','email','email',254],
  ['organization','Practice or organization name','text','organization',150],
];

export function inquirySelection(search) {
  const params = new URLSearchParams(search);
  return {
    service: choices.find(([value]) => value === params.get('service')),
    model: pricing.find(([value]) => value === params.get('model')),
  };
}

function Select({name,label,options,...props}) {
  return <label>{label}<select name={name} {...props}>
    <option value="">Choose an option</option>
    {options.map(([value,text]) => <option key={value} value={value}>{text}</option>)}
  </select></label>;
}

function HiddenFields() {
  return <>
    <input type="hidden" name="form-name" value={formName}/>
    <p hidden><label>Leave this blank <input name="bot-field" autoComplete="off" tabIndex={-1}/></label></p>
  </>;
}

// Generated as a separate static page so deploy detection sees the same field names.
export function ConsultationDefinition() {
  return <form name={formName} method="POST" data-netlify="true" netlify-honeypot="bot-field" hidden>
    <HiddenFields/>
    {requiredInputs.map(([name,label,type]) => <input key={name} name={name} type={type} aria-label={label}/>)}
    {choices.map(([value,label]) => <input key={value} type="checkbox" name="services" value={value} aria-label={label}/>)}
    <input name="phone" type="tel"/>
    <input name="job-title"/>
    {optionalSelects.map(([name,label,options]) => <Select key={name} {...{name,label,options}}/>)}
    <Select name="pricing" label="Pricing preference" options={pricing}/>
    <input type="checkbox" name="privacy" value="yes"/>
  </form>;
}

async function submitInquiry(fields) {
  // Netlify's default success page gives a stronger signal than a generic 2xx response.
  const response = await fetch('/', {
    method: 'POST',
    headers: {'Content-Type':'application/x-www-form-urlencoded'},
    body: fields.toString(),
  });
  if (!response.ok) throw new Error('Inquiry rejected');
  const document = new DOMParser().parseFromString(await response.text(), 'text/html');
  const received = [...document.querySelectorAll('p')].some(
    paragraph => paragraph.textContent.trim() === 'Your form submission has been received.',
  );
  if (!received) throw new Error('Inquiry receipt not confirmed');
}

export function ConsultationForm({search,onAccepted,submit = submitInquiry}) {
  const initial = inquirySelection(search);
  const [selected,setSelected] = useState(initial.service ? [initial.service[0]] : []);
  const [preferred,setPreferred] = useState('');
  const [errors,setErrors] = useState({});
  const [pending,setPending] = useState(false);
  const [failed,setFailed] = useState(false);
  const busy = useRef(false);
  const phoneRequired = preferred === 'Phone';

  function choose(value,checked) {
    setSelected(previous => {
      if (!checked) return previous.filter(item => item !== value);
      return value === 'not-sure' ? [value] : [...previous.filter(item => item !== 'not-sure'),value];
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const issues = {};
    const value = name => String(data.get(name) ?? '').trim();
    if (!value('name')) issues.name = 'Enter your full name.';
    if (!value('email') || form.elements.email.validity.typeMismatch) issues.email = 'Enter a valid business email.';
    if (!value('organization')) issues.organization = 'Enter your practice or organization name.';
    if (!selected.length) issues.services = 'Choose at least one service or Not sure yet.';
    if (phoneRequired && value('phone').replace(/\D/g,'').length < 7) issues.phone = 'Enter a callback number, including the area or country code.';
    if (!data.has('privacy')) issues.privacy = 'Check the acknowledgement to continue.';
    setErrors(issues);
    setFailed(false);
    const first = Object.keys(issues)[0];
    if (first) {
      const control = first === 'services' ? form.querySelector('[name="services"]') : form.elements[first];
      requestAnimationFrame(() => control.focus());
      return;
    }
    if (value('bot-field')) {
      setFailed(true);
      return;
    }
    const fields = new URLSearchParams(data);
    fields.set('services',selected.join(', '));
    busy.current = true;
    setPending(true);
    try {
      await submit(fields);
    } catch {
      setFailed(true);
      return;
    } finally {
      busy.current = false;
      setPending(false);
    }
    form.reset();
    setSelected([]);
    setPreferred('');
    onAccepted();
  }

  const error = name => errors[name] && <span className="field-error" id={'error-'+name}>{errors[name]}</span>;
  const errorProps = name => errors[name] ? {'aria-invalid':true,'aria-describedby':'error-'+name} : {};

  return <form className="consult-card" name={formName} method="POST" action={formPath} noValidate onSubmit={handleSubmit}>
    <HiddenFields/>
    <h2>Request a free consultation</h2>
    <p>Tell us about your organization and the support you need.</p>
    <p className="notice">Business inquiries only. Please do not submit patient names, claim numbers, medical records or other patient information through this form.</p>
    {Object.keys(errors).length > 0 && <p className="field-error" role="alert">Check the highlighted fields and try again.</p>}
    <div className="inquiry-grid">
      {requiredInputs.map(([name,label,type,complete,maxLength]) => <label key={name}>
        {label} (required)
        <input {...{name,type,maxLength}} autoComplete={complete} required {...errorProps(name)}/>
        {error(name)}
      </label>)}
      <Select name="pricing" label="Pricing preference (optional)" options={pricing} defaultValue={initial.model?.[0] || ''}/>
    </div>
    <fieldset className="service-choices" {...errorProps('services')}>
      <legend>Services required (choose one or more)</legend>
      {error('services')}
      <div className="inquiry-grid">
        {choices.map(([value,label]) => <label key={value}>
          <input name="services" type="checkbox" value={value} checked={selected.includes(value)}
            {...errorProps('services')} onChange={event => choose(value,event.target.checked)}/>
          {label}
        </label>)}
      </div>
    </fieldset>
    <p aria-live="polite">{selected.length ? 'Selected: '+choices.filter(([value]) => selected.includes(value)).map(([,title]) => title).join(', ') : 'No services selected.'}</p>
    <details>
      <summary>Additional information</summary>
      <div className="inquiry-grid">
        <label>Business phone {phoneRequired ? '(required for phone contact)' : '(optional)'}
          <input name="phone" type="tel" autoComplete="tel" maxLength={40} required={phoneRequired} {...errorProps('phone')}/>
          {error('phone')}
        </label>
        <label>Job title <input name="job-title" autoComplete="organization-title" maxLength={100}/></label>
        {optionalSelects.map(([name,label,options]) => <Select key={name} {...{name,label,options}}
          onChange={name === 'preferred-contact' ? event => setPreferred(event.target.value) : undefined}/>)}
      </div>
    </details>
    <label className="privacy-check">
      <input type="checkbox" name="privacy" value="yes" required {...errorProps('privacy')}/>
      <span>I have read the <a href="/privacy">Privacy Policy</a> and will share business information only. (required)</span>
    </label>
    {error('privacy')}
    {failed && <p role="alert" className="field-error">We couldn’t confirm receipt. Your entries are still here. Try again, <a href={tel}>call us</a> or <a href={'mailto:'+email}>email us</a>.</p>}
    <button type="submit" className="button inquiry-submit" disabled={pending}>
      {pending ? 'Sending inquiry…' : 'Request my free consultation'} <ArrowRight size={18} aria-hidden="true"/>
    </button>
  </form>;
}
