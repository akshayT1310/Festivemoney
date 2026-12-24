import{useState}from"react";import{Link,NavLink,Outlet,useNavigate}from"react-router-dom";
import{Menu,X,TrendingUp,ArrowRight}from"lucide-react";import{CATEGORIES}from"../data/categories.js";
export const Logo=()=><Link to="/" className="logo"><span><TrendingUp size={20}/></span>Festive<b>Money</b></Link>;
export default function Layout(){const[open,setOpen]=useState(false),nav=useNavigate();
const links=[["/","Home"],["/#categories","Explore Loans"],["/#how","How It Works"],["/about","About Us"],["/#faq","FAQs"],["/contact","Contact"]];
return<><header><div className="wrap nav"><Logo/>
<nav className={open?"open":""}>{links.map(([t,x])=><NavLink key={x} to={t} onClick={()=>setOpen(false)}>{x}</NavLink>)}</nav>
<button className="btn btn-amber nav-cta" onClick={()=>nav("/loans/payday-loans")}>Get Started <ArrowRight size={16}/></button>
<button className="burger" onClick={()=>setOpen(!open)} aria-label="Menu">{open?<X/>:<Menu/>}</button></div></header>
<main><Outlet/></main>
<footer><div className="wrap foot-grid"><div><Logo/><p>Clear loan information for borrowers across the USA. FestiveMoney is not a lender.</p></div>
<div><h4>Loan Categories</h4>{CATEGORIES.map(c=><Link key={c.slug} to={`/loans/${c.slug}`}>{c.title}</Link>)}</div>
<div><h4>Company</h4><Link to="/about">About Us</Link><Link to="/contact">Contact</Link><Link to="/admin">Admin</Link></div>
<div><h4>Legal</h4><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms & Conditions</Link><Link to="/disclaimer">Disclaimer</Link></div></div>
<div className="wrap disclosure">*Amounts, rates, eligibility and availability vary by provider and state. No approval, rate or funding time is guaranteed. Never share SSN, bank password or card number here.</div>
<div className="wrap copy">© {new Date().getFullYear()} FestiveMoney. All rights reserved.</div></footer></>}
