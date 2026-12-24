import{useState}from"react";import{Link,useParams}from"react-router-dom";import*as Icons from"lucide-react";
import{Check,ArrowRight,ShieldCheck,Search,FileCheck,Scale}from"lucide-react";
import{CATEGORIES,bySlug}from"../data/categories.js";import LeadForm from"../forms/LeadForm.jsx";import Calculator from"../components/Calculator.jsx";
const Icon=({name,size=26})=>{const C=Icons[name]||Icons.Wallet;return<C size={size}/>};
export function Faq({items}){const[open,setOpen]=useState(0);return<div className="faq-list">{items.map(([q,x],i)=>
<article key={q} className={open===i?"open":""}><button onClick={()=>setOpen(open===i?-1:i)}><span>{q}</span><b>{open===i?"−":"+"}</b></button>
{open===i&&<p>{x}</p>}</article>)}</div>}
export function Home(){return<>
<section className="hero"><div className="wrap hero-grid"><div>
<div className="kicker">● USA LOAN INFORMATION, MADE CLEAR</div>
<h1>Know the real cost <span>before you borrow.</span></h1>
<p>Explore personal, payday, installment, debt consolidation, auto and emergency loan options. Compare APR, fees and repayment first.</p>
<div className="hero-actions"><Link className="btn btn-amber big" to="/loans/payday-loans">See My Options <ArrowRight size={18}/></Link>
<a className="btn btn-outline big" href="#categories">Explore Categories</a></div>
<div className="trust-row"><span><ShieldCheck size={17}/> No fake promises</span><span><Check size={17}/> Free to explore</span><span><Check size={17}/> No obligation</span></div></div>
<div className="hero-img"><img src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80" alt="Reviewing finances"/>
<div className="hero-caption"><span>BEFORE YOU BORROW</span><strong>Compare APR, fees & repayment</strong></div></div></div></section>
<section className="section" id="categories"><div className="wrap">
<div className="heading"><span>LOAN CATEGORIES</span><h2>What are you looking for today?</h2><p>Every category has its own guide and questionnaire.</p></div>
<div className="cat-grid">{CATEGORIES.map(c=><article className="cat-card" key={c.slug}><img src={c.image} alt={c.title} loading="lazy"/>
<div className="cat-body"><span className="cat-icon"><Icon name={c.icon}/></span><h3>{c.title}</h3><strong>{c.amount}</strong><p>{c.desc}</p>
<Link className="btn btn-primary" to={`/loans/${c.slug}`}>Explore <ArrowRight size={16}/></Link></div></article>)}</div></div></section>
<section className="section soft" id="how"><div className="wrap"><div className="heading"><span>HOW IT WORKS</span><h2>Three simple steps</h2></div>
<div className="steps">{[[Search,"Choose your goal","Pick the loan category that matches your need."],
[FileCheck,"Answer a few questions","Short category-specific questions. No SSN or bank password, ever."],
[Scale,"Review & compare","Compare APR, fees, term and total repayment."]].map(([I,t,d],i)=>
<article key={t}><b>0{i+1}</b><span><I size={26}/></span><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>
<section className="section"><div className="wrap"><div className="heading"><span>WHY FESTIVEMONEY</span><h2>Built for clarity, not pressure</h2></div>
<div className="feature-grid">{[["Compare the full cost","APR, fees and total repayment together, not just monthly payment."],
["Honest information","No guaranteed approval or instant-funding claims."],
["Category-specific guides","Each loan type explained in plain language."],
["You stay in control","Exploring is free, with no obligation."]].map(([t,d])=>
<article key={t}><span><Check size={22}/></span><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>
<Calculator/>
<section className="section soft" id="faq"><div className="wrap narrow"><div className="heading"><span>FAQs</span><h2>Frequently Asked Questions</h2></div>
<Faq items={[["Is FestiveMoney a lender?","No. It is an informational and lead-generation platform; decisions are made by third-party providers."],
["Is approval guaranteed?","No. Eligibility, rates and availability vary by provider, state and profile."],
["What should I compare?","APR, fees, term, monthly payment and total repayment."],
["Is it free?","Yes, exploring is free and creates no obligation."],
["What should I never share?","SSN, bank password, card number or account credentials."]]}/></div></section>
<section className="final-cta"><div className="wrap"><h2>Your next step, made simple.</h2><p>Choose a category and explore clear options.</p>
<Link className="btn btn-amber big" to="/loans/payday-loans">Get Started <ArrowRight size={18}/></Link></div></section></>}
export function Category(){const{slug}=useParams(),c=bySlug(slug);if(!c)return<NotFound/>;
const related=CATEGORIES.filter(x=>x.slug!==slug).slice(0,3);return<>
<section className="cat-hero"><div className="wrap cat-hero-grid"><div>
<div className="kicker">● {c.title.toUpperCase()} · {c.amount}</div><h1>{c.headline}</h1><p>{c.desc}</p>
<ul className="check-list">{c.benefits.map(b=><li key={b}><Check size={17}/>{b}</li>)}</ul>
<img className="cat-hero-img" src={c.image} alt={c.title}/></div><LeadForm category={c}/></div></section>
<section className="section"><div className="wrap two-col"><div><span className="eyebrow">ABOUT THIS LOAN</span>
<h2>Understanding {c.title}</h2><p>{c.desc} Review APR, every fee, repayment schedule and total repayment. A lower monthly payment over a longer term can cost more overall.</p>
<h3>Important things to consider</h3><ul className="check-list dark">{c.consider.map(x=><li key={x}><Check size={16}/>{x}</li>)}</ul></div>
<div className="info-stack"><article><h3>Typical eligibility factors</h3><ul>{c.eligibility.map(x=><li key={x}>{x}</li>)}</ul></article>
<article><h3>Documents that may be requested</h3><ul>{c.documents.map(x=><li key={x}>{x}</li>)}</ul></article></div></div></section>
<section className="section soft"><div className="wrap narrow"><div className="heading"><span>FAQs</span><h2>{c.title} Questions</h2></div><Faq items={c.faqs}/></div></section>
<section className="section"><div className="wrap"><div className="heading"><span>RELATED</span><h2>Explore other loan types</h2></div>
<div className="related">{related.map(r=><Link key={r.slug} to={`/loans/${r.slug}`}><span><Icon name={r.icon}/></span>
<div><h3>{r.title}</h3><p>{r.desc}</p></div><ArrowRight/></Link>)}</div></div></section>
<section className="final-cta"><div className="wrap"><h2>Ready to explore {c.title.toLowerCase()}?</h2><p>Answer a few questions above — free, no obligation.</p>
<button className="btn btn-amber big" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>Start Now <ArrowRight size={18}/></button></div></section></>}
const LEGAL={about:["About Us","FestiveMoney helps people across the USA understand loan options in plain language with category guides, checklists and a calculator. We are not a lender, broker or financial advisor."],
contact:["Contact Us","Email support@festivemoney.com. For an existing loan or account, contact your provider directly."],
privacy:["Privacy Policy","With consent, form answers, name, email, phone and ZIP are stored in our database to process your request. We never ask for SSN, bank passwords or card numbers. Contact us to request deletion."],
terms:["Terms & Conditions","General information only. This site does not submit loan applications or make lending decisions. Provider terms control any offer."],
disclaimer:["Disclaimer","FestiveMoney is not a direct lender. Nothing here is financial advice or a guarantee of approval, rates, savings or funding time. Calculator results are estimates."]};
export function Legal({page}){const[t,b]=LEGAL[page];return<section className="section"><div className="wrap narrow legal"><span className="eyebrow">FESTIVEMONEY</span><h1>{t}</h1><p>{b}</p></div></section>}
export function NotFound(){return<section className="section center"><div className="wrap"><h1>404</h1><p>Page not found.</p><Link className="btn btn-primary" to="/">Back to Home</Link></div></section>}
