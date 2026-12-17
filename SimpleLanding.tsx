import { useEffect, useState } from 'react';
import { site, whatsappLink, whatsappMessageLink } from '../config/site';
import { WhatsAppIcon } from '../components/Icons';
import '../styles/focus.css';

const plans = ['Section redesign', 'Landing page redesign', 'One-page redesign', 'Multi-page redesign', 'App interface redesign'];
const scopes = ['One existing section.', 'Up to 5 sections.', 'Up to 8 sections in one scroll.', 'Up to 5 pages · 6 sections per page.', 'Up to 5 distinct screens.'];
const questions = [
  ['Is development included?', 'No. This is a design-only service. You receive an editable design file and image or PDF exports. Coding, publishing, domains, hosting and working app features aren’t included.'],
  ['Can I start with a new website?', 'Yes. Every plan covers new designs too. Share your content and brand assets, and we’ll agree on the scope before work begins.'],
  ['How long will it take?', 'We’ll agree on a timeline after reviewing your content and discussing the scope.'],
];
const money = (value: number) => value.toLocaleString('en-PK');
function Brand() {
  return <a className="wf-brand" href="#overview" aria-label="Webent home"><img src={site.logo} alt="Webent" width="666" height="195" /></a>;
}
export function SimpleLanding() {
  const [website, setWebsite] = useState('');
  const [menu, setMenu] = useState(false);
  useEffect(() => { document.title = 'Webent — Website design & redesign'; }, []);
  const contact = whatsappLink();
  const inquiry = whatsappMessageLink(`Hello Webent, I’d like to discuss a website design or redesign.${website.trim() ? ` My current website is: ${website.trim()}` : ''}`);
  return <div className="wf">
    <a className="wf-skip" href="#main">Skip to content</a>
    <header className="wf-header wf-shell">
      <Brand />
      <a className="wf-button wf-header-contact" href={contact} target="_blank" rel="noopener noreferrer">Let’s talk <span aria-hidden="true">↗</span></a>
      <button className="wf-menu-toggle" aria-label="Toggle navigation" aria-expanded={menu} aria-controls="mobile-navigation" onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'}</button>
      {menu && <nav id="mobile-navigation" className="wf-menu" aria-label="Mobile navigation">{[['Plans & pricing', '#pricing'], ['How it works', '#how-it-works'], ['Questions', '#faqs'], ['Contact', '#contact']].map(([label, href]) => <a key={href} href={href} onClick={() => setMenu(false)}>{label}<span aria-hidden="true">↗</span></a>)}</nav>}
    </header>
    <main id="main">
      <section id="overview" className="wf-hero wf-shell">
        <h1>Good business.<br/><em>Better websites.</em></h1>
        <p>Website design & redesign.<br className="wf-phone-break"/> Clear, considered, made for you.</p>
        <a className="wf-button wf-button-dark" href="#pricing">Explore plans <span aria-hidden="true">↓</span></a>
      </section>
      <section id="pricing" className="wf-pricing wf-shell">
        <div className="wf-heading"><span className="wf-number" aria-hidden="true">01</span><h2>Plans & pricing.</h2></div>
        <div className="wf-plan-grid">{site.services.map((service, i) => <article className="wf-plan" id={`plan-${service.id}`} key={service.id}>
          <h3>{plans[i]}</h3>
          <p className="wf-scope">{scopes[i]}</p>
          <div className="wf-price"><span>PKR</span> {money(service.price)}</div>
          <p className="wf-fee">+ PKR {money(service.registrationFee)} registration</p>
          <p className="wf-total">Total <b>PKR {money(service.price + service.registrationFee)}</b></p>
          <a className="wf-button wf-plan-button" href={whatsappMessageLink(`Hello Webent, I’m interested in ${service.name} at PKR ${money(service.price)} plus PKR ${money(service.registrationFee)} registration, total PKR ${money(service.price + service.registrationFee)}. I’d like to discuss a design or redesign.`)} target="_blank" rel="noopener noreferrer" aria-label={`Discuss ${service.name} on WhatsApp`}>Discuss this plan <span aria-hidden="true">↗</span></a>
        </article>)}</div>
        <div className="wf-included"><p>Every plan includes desktop + mobile design, one revision round and editable files + exports.</p><p>Design only. No development or publishing. Registration is non-refundable.</p></div>
      </section>
      <section id="how-it-works" className="wf-process wf-shell">
        <div className="wf-heading"><span className="wf-number" aria-hidden="true">02</span><h2>Keep it simple.</h2></div>
        <ol><li>Choose a plan.</li><li>Share your brief.</li><li>Review your design.</li></ol>
      </section>
      <section id="faqs" className="wf-faq wf-shell">
        <div className="wf-heading"><span className="wf-number" aria-hidden="true">03</span><h2>A few answers.</h2></div>
        <div className="wf-questions">{questions.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
      </section>
      <section id="contact" className="wf-contact">
        <div className="wf-shell wf-contact-inner"><h2>Your next<br/><em>fresh start.</em></h2>
          <div className="wf-contact-form"><label htmlFor="current-website">Your current website <span>(optional)</span></label><input id="current-website" type="text" inputMode="url" placeholder="Your website link" maxLength={2048} value={website} onChange={event => setWebsite(event.target.value)} /><a className="wf-button wf-button-dark" href={inquiry} target="_blank" rel="noopener noreferrer"><WhatsAppIcon/>Talk on WhatsApp <span aria-hidden="true">↗</span></a></div>
        </div>
      </section>
    </main>
    <footer className="wf-footer wf-shell"><Brand/><a href={`mailto:${site.email}`}>{site.email}</a><span>© {new Date().getFullYear()} Webent</span></footer>
  </div>;
}
