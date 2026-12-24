import{useMemo,useState}from"react";import{ArrowLeft,ArrowRight,CheckCircle2,Lock}from"lucide-react";import{submitLead}from"../services/api.js";
const STATES="AL AK AZ AR CA CO CT DE FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY DC".split(" ");

// Field component BAHAR hai — andar hota to har keystroke pe remount hota aur focus chala jata
function Field({f,value,set,vehicleModels,vehicleMake}){
const v=value||"";
if(f.type==="choiceCards"||f.type==="vehicleModel"){
 const opts=f.type==="vehicleModel"?((vehicleModels||{})[vehicleMake]||["Other"]):f.options;
 return<div className="field"><label>{f.label}</label><div className="choice-grid">
 {opts.map(o=><button type="button" key={o} className={v===o?"selected":""} onClick={()=>set(f.name,o)}>{o}</button>)}</div></div>}
if(["select","searchSelect","state"].includes(f.type)){
 const opts=f.type==="state"?STATES:f.options;
 return<div className="field"><label>{f.label}</label>
 <select value={v} onChange={e=>set(f.name,e.target.value)}>
 <option value="">Select an option</option>{opts.map(o=><option key={o}>{o}</option>)}</select></div>}
if(f.type==="yearPicker"){
 const yrs=Array.from({length:35},(_,k)=>String(new Date().getFullYear()+1-k));
 return<div className="field"><label>{f.label}</label><div className="choice-grid years">
 {yrs.slice(0,12).map(y=><button type="button" key={y} className={v===y?"selected":""} onClick={()=>set(f.name,y)}>{y}</button>)}</div>
 <select value={yrs.slice(0,12).includes(v)?"":v} onChange={e=>set(f.name,e.target.value)}>
 <option value="">Different year</option>{yrs.slice(12).map(y=><option key={y}>{y}</option>)}</select></div>}
if(f.type==="checkbox")return<label className="consent"><input type="checkbox" checked={v===true} onChange={e=>set(f.name,e.target.checked)}/><span>{f.label}</span></label>;
if(f.type==="textarea")return<div className="field"><label>{f.label}</label>
 <textarea rows="4" value={v} onChange={e=>set(f.name,e.target.value)}/></div>;
return<div className="field"><label>{f.label}</label>
 <input type={f.type} inputMode={f.name==="zip"?"numeric":undefined}
 maxLength={f.name==="zip"?5:undefined} value={v} autoComplete="off"
 onChange={e=>set(f.name,f.name==="zip"?e.target.value.replace(/\D/g,""):e.target.value)}/></div>}

export default function LeadForm({category}){
const[i,setI]=useState(0),[ans,setAns]=useState({}),[consent,setConsent]=useState(false),[err,setErr]=useState(""),[busy,setBusy]=useState(false),[done,setDone]=useState(null);
const steps=useMemo(()=>category.steps.filter(s=>!s.when||ans[s.when.field]===s.when.equals),[category,ans]);
const idx=Math.min(i,steps.length-1),step=steps[idx],last=idx===steps.length-1;
const set=(n,v)=>{setAns(a=>({...a,[n]:v}));setErr("")};
const opt=f=>f.optional||/optional/i.test(f.label);
function validate(){for(const f of step.fields){const v=ans[f.name];if(opt(f))continue;
if(f.type==="checkbox"&&v!==true)return"Please complete the check to continue.";
if(v===undefined||String(v).trim()==="")return"Please answer: "+f.label;
if(f.type==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))return"Enter a valid email address.";
if(f.type==="tel"&&String(v).replace(/\D/g,"").length<10)return"Enter a valid phone number.";
if(f.name==="zip"&&!/^\d{5}$/.test(v))return"Enter a valid 5-digit ZIP code.";}return""}
async function next(){const e=validate();if(e)return setErr(e);if(!last)return setI(idx+1);
if(!consent)return setErr("Please accept the consent to submit.");setBusy(true);
const name=ans.Full_name||[ans.first_name,ans.last_name].filter(Boolean).join(" ");
try{const r=await submitLead({category:category.slug,answers:ans,name,email:ans.email,phone:ans.phone,zip:ans.zip,consent});setDone(r.leadId)}
catch(x){setErr(x.message)}finally{setBusy(false)}}
if(done)return<div className="form-card success"><CheckCircle2 size={52}/><h3>Request received</h3>
<p>Reference ID <b>{done}</b>. Not an approval or quote — providers decide eligibility and terms.</p></div>;
return<div className="form-card"><div className="form-top"><span><Lock size={14}/> {category.title}</span><span>Step {idx+1} of {steps.length}</span></div>
<div className="progress"><i style={{width:Math.round((idx+1)/steps.length*100)+"%"}}></i></div>
<div key={idx+step.heading} className="question"><h3>{step.heading}</h3>
{step.description&&<p className="step-desc">{step.description}</p>}
{step.fields.map(f=><Field key={f.name} f={f} value={ans[f.name]} set={set}
  vehicleModels={category.vehicleModels} vehicleMake={ans.vehicle_make}/>)}
{last&&<label className="consent"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/>
<span>I consent to FestiveMoney storing my answers to process this request (Privacy Policy). No approval, quote or coverage is guaranteed.</span></label>}
{err&&<p className="error" role="alert">{err}</p>}</div>
<div className="form-nav">{idx>0?<button className="btn btn-ghost" onClick={()=>setI(idx-1)}><ArrowLeft size={16}/> Back</button>:<span/>}
<button className="btn btn-primary" disabled={busy} onClick={next}>{busy?"Submitting…":last?"Submit Request":"Continue"} <ArrowRight size={16}/></button></div></div>}