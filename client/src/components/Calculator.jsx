import{useState}from"react";import{Link}from"react-router-dom";import{ArrowRight}from"lucide-react";
export default function Calculator(){const[amount,setAmount]=useState(10000),[apr,setApr]=useState(11.5),[term,setTerm]=useState(36);
const r=apr/100/12,m=r?amount*r/(1-Math.pow(1+r,-term)):amount/term;
const money=n=>n.toLocaleString("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0});
return<section className="section"><div className="wrap"><div className="heading"><span>LOAN CALCULATOR</span>
<h2>Estimate Your Monthly Payment</h2><p>Adjust amount, APR and term. Estimate only — not a loan offer.</p></div>
<div className="calc-card"><div className="calc-controls">
{[["Loan amount",money(amount),500,50000,500,amount,setAmount],["Estimated APR",apr.toFixed(1)+"%",4,36,.5,apr,setApr]].map(([l,v,min,max,step,val,set])=>
<div className="calc-field" key={l}><div className="calc-label"><label>{l}</label><strong>{v}</strong></div>
<input type="range" min={min} max={max} step={step} value={val} onChange={e=>set(+e.target.value)}/></div>)}
<div className="calc-field"><div className="calc-label"><label>Repayment term</label><strong>{term} months</strong></div>
<div className="calc-terms">{[12,24,36,48,60].map(t=><button key={t} className={term===t?"active":""} onClick={()=>setTerm(t)}>{t} mo</button>)}</div></div></div>
<aside className="calc-result"><span>ESTIMATED MONTHLY PAYMENT</span>
<strong>{m.toLocaleString("en-US",{style:"currency",currency:"USD"})}<small>/mo</small></strong>
<dl><div><dt>Total interest</dt><dd>{money(m*term-amount)}</dd></div><div><dt>Total repayment</dt><dd>{money(m*term)}</dd></div></dl>
<Link className="btn btn-amber" to="/loans/payday-loans">Check My Options <ArrowRight size={16}/></Link>
<small>Actual APR, fees and approval depend on lender and credit profile.</small></aside></div></div></section>}
