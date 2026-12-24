import{useEffect,useState}from"react";import{adminFetch}from"../services/api.js";import{CATEGORIES}from"../data/categories.js";
export default function Admin(){
const[token,setToken]=useState(sessionStorage.getItem("fm_admin")||""),[email,setEmail]=useState(""),[password,setPassword]=useState(""),
[error,setError]=useState(""),[stats,setStats]=useState(null),[data,setData]=useState({leads:[],total:0,pages:1}),
[search,setSearch]=useState(""),[category,setCategory]=useState(""),[from,setFrom]=useState(""),[to,setTo]=useState(""),
[page,setPage]=useState(1),[sel,setSel]=useState(null);
async function login(e){e.preventDefault();setError("");try{const r=await fetch("/api/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password})});
const text=await r.text();let d={};try{d=text?JSON.parse(text):{}}catch{}
if(!r.ok)throw new Error(d.error||("Server error "+r.status+" - backend chal raha hai kya? localhost:5000/api/health check karo"));
sessionStorage.setItem("fm_admin",d.token);setToken(d.token)}catch(x){setError(x.message)}}
useEffect(()=>{if(!token)return;adminFetch("/api/admin/stats",token).then(setStats).catch(x=>setError(x.message));
adminFetch("/api/admin/leads?"+new URLSearchParams({search,category,from,to,page}),token).then(setData).catch(x=>setError(x.message))},
[token,search,category,from,to,page]);
function csv(){const rows=[["Lead ID","Category","Name","Email","Phone","ZIP","Date","Answers"],
...data.leads.map(l=>[l.leadId,l.category,l.name,l.email,l.phone,l.zip,new Date(l.createdAt).toLocaleString(),JSON.stringify(l.answers)])];
const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([rows.map(r=>r.map(v=>`"${String(v??"").replace(/"/g,'""')}"`).join(",")).join("\n")],{type:"text/csv"}));
a.download="festivemoney-leads.csv";a.click()}
if(!token)return<section className="section"><div className="wrap narrow"><form className="form-card" onSubmit={login}><h2>Admin Login</h2>
<label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label>
<label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></label>
{error&&<p className="error">{error}</p>}<button className="btn btn-primary">Sign In</button></form></div></section>;
return<section className="section"><div className="wrap"><div className="admin-head"><h1>Admin Dashboard</h1>
<div><button className="btn btn-ghost" onClick={csv}>Export CSV</button>
<button className="btn btn-ghost" onClick={()=>{sessionStorage.removeItem("fm_admin");setToken("")}}>Sign Out</button></div></div>
{error&&<p className="error">{error}</p>}
<div className="stat-grid"><article><b>{stats?.total??0}</b><span>Total Leads</span></article>
{CATEGORIES.map(c=><article key={c.slug}><b>{stats?.byCategory.find(x=>x._id===c.slug)?.count||0}</b><span>{c.title}</span></article>)}</div>
<div className="filters"><input placeholder="Search name, email or phone" value={search} onChange={e=>{setSearch(e.target.value);setPage(1)}}/>
<select value={category} onChange={e=>{setCategory(e.target.value);setPage(1)}}><option value="">All categories</option>
{CATEGORIES.map(c=><option key={c.slug} value={c.slug}>{c.title}</option>)}</select>
<input type="date" value={from} onChange={e=>setFrom(e.target.value)}/><input type="date" value={to} onChange={e=>setTo(e.target.value)}/></div>
<div className="table-wrap"><table><thead><tr><th>Lead</th><th>Category</th><th>Contact</th><th>ZIP</th><th>Date</th><th></th></tr></thead>
<tbody>{data.leads.map(l=><tr key={l._id}><td><b>{l.name}</b><small>{l.leadId}</small></td><td>{l.category}</td>
<td>{l.email}<small>{l.phone}</small></td><td>{l.zip}</td><td>{new Date(l.createdAt).toLocaleDateString()}</td>
<td><button className="btn btn-ghost" onClick={()=>setSel(l)}>View</button></td></tr>)}
{!data.leads.length&&<tr><td colSpan="6">No leads found.</td></tr>}</tbody></table></div>
<div className="pager"><button disabled={page<=1} onClick={()=>setPage(page-1)}>← Prev</button><span>Page {page} of {data.pages||1} · {data.total} leads</span>
<button disabled={page>=data.pages} onClick={()=>setPage(page+1)}>Next →</button></div>
{sel&&<div className="modal" onClick={()=>setSel(null)}><div className="modal-card" onClick={e=>e.stopPropagation()}>
<h3>{sel.name} · {sel.leadId}</h3><p>{sel.category} · {sel.email} · {sel.phone} · ZIP {sel.zip}</p>
<dl>{Object.entries(sel.answers).map(([k,v])=><div key={k}><dt>{k.replace(/_/g," ")}</dt><dd>{String(v)}</dd></div>)}</dl>
<button className="btn btn-primary" onClick={()=>setSel(null)}>Close</button></div></div>}</div></section>}