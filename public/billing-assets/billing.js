const ROOT="https://bgdfqvcegwcjskxwtlwg.supabase.co",KEY="sb_publishable_b4tLIlYGR0zG8S2cmuCUkA_tV0QRMbe",API=ROOT+"/functions/v1/billing-sandbox";
const root=document.querySelector("#root");
let authToken="";
const el=(tag,txt="",cls="")=>{const e=document.createElement(tag);e.textContent=txt;if(cls)e.className=cls;return e};
const add=(p,...kids)=>{p.append(...kids);return p};
const fmt=n=>new Intl.NumberFormat("en-ZA",{style:"currency",currency:"ZAR"}).format(n/100);
const panel=()=>el("section","","panel");
const say=(where,msg,type="")=>{where.replaceChildren(el("p",msg,"notice "+type))};
const parseMoney=v=>{if(!/^\d+(\.\d{1,2})?$/.test(v))throw new Error("Enter a valid rand amount.");return Math.round(Number(v)*100)};
async function api(action,body={}){
 const headers={"Content-Type":"application/json",apikey:KEY};if(authToken)headers.Authorization="Bearer "+authToken;
 const r=await fetch(API+"?action="+action,{method:"POST",headers,body:JSON.stringify(body)});
 const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||"Billing service unavailable.");return j;
}
function field(label,type,value="",required=true){const l=el("label","","field"),input=el(type==="textarea"?"textarea":"input");if(type!=="textarea")input.type=type;input.value=value;input.required=required;l.append(el("span",label),input);return [l,input]}
function button(label,cls=""){const b=el("button",label,cls);b.type="button";return b}
function line(k,v,cls=""){return add(el("div","","line "+cls),el("span",k),el("strong",v))}
function status(a){return a?.status==="complete"?"Verified test payment":a?"Pending / review with admin":"Not started"}
async function admin(){
 root.replaceChildren(el("h1","Billing dashboard"));
 const p=panel(), [email,e]=field("Admin email","email"),[pw,w]=field("Password","password"),login=button("Sign in"),msg=el("div");
 add(p,el("h2","Admin sign-in"),el("p","Use your authorised Supabase billing account. No real payments are accepted.","quiet"),email,pw,login,msg);root.append(p);
 const signIn=async()=>{login.disabled=true;say(msg,"Signing in…");try{
 const r=await fetch(ROOT+"/auth/v1/token?grant_type=password",{method:"POST",headers:{apikey:KEY,"Content-Type":"application/json"},body:JSON.stringify({email:e.value.trim(),password:w.value})});w.value="";const j=await r.json();if(!r.ok||!j.access_token)throw new Error("Sign-in failed. Check the admin credentials.");authToken=j.access_token;await api("admin-list");await dashboard();
 }catch(err){authToken="";say(msg,err.message,"error")}finally{login.disabled=false}};
 login.onclick=signIn;w.addEventListener("keydown",ev=>{if(ev.key==="Enter")signIn()});
}
async function dashboard(){
 const result=await api("admin-list"),state=await api("health");
 root.replaceChildren(el("h1","Billing dashboard"),el("p",state.configured?"Sandbox checkout configured. No live payments.":"Sandbox merchant credentials still required. Quote creation is available.","notice"));
 const logout=button("Sign out","secondary");logout.onclick=()=>{authToken="";admin()};root.append(logout);
 const p=panel(),msg=el("div"),[n,name]=field("Client or business name","text"),[em,email]=field("Client email","email"),[d,desc]=field("Project description and scope","textarea"),[t,total]=field("Website total (R)","text","12000"),[ds,deposit]=field("Deposit (R)","text","6000"),[rt,retainer]=field("Monthly care (R; 0 for none)","text","700"),[rc,cycles]=field("Monthly subscription cycles (0 = ongoing)","number","12"),create=button("Create secure test quote");
 add(p,el("h2","Create quotation"),n,em,d,add(el("div","","grid"),t,ds,rt,rc),el("p","Quotes expire after 14 days unless accepted. Save the private link; it is shown only once.","quiet"),create,msg);root.append(p);
 create.onclick=async()=>{create.disabled=true;say(msg,"Saving…");try{
  const r=await api("admin-create",{client_name:name.value,client_email:email.value,description:desc.value,total_cents:parseMoney(total.value),deposit_cents:parseMoney(deposit.value),retainer_cents:parseMoney(retainer.value),retainer_cycles:Number(cycles.value)});
  msg.replaceChildren(el("p","Test quotation created. Save and share the link only with the intended test client.","notice success"));const link=el("a",r.url);link.href=r.url;const copy=button("Copy private link");copy.onclick=()=>navigator.clipboard.writeText(r.url).then(()=>copy.textContent="Copied").catch(()=>copy.textContent="Copy the link manually");add(msg,link,el("br"),copy);name.value="";email.value="";desc.value="";
 }catch(e){say(msg,e.message,"error")}finally{create.disabled=false}};
 const list=panel();add(list,el("h2","Recent quotations"));
 const refresh=button("Refresh","secondary");refresh.onclick=()=>dashboard().catch(e=>say(list,e.message,"error"));list.append(refresh);
 const cards=el("div","","quote-list");for(const q of result.quotes){const c=el("article","","quote-item");add(c,el("strong","Q"+q.quote_no+" · "+q.client_name),el("p",fmt(q.total_cents)+" · "+(q.accepted_at?"Accepted":"Not yet accepted"),"quiet"),el("p",(q.billing_attempts||[]).map(a=>a.kind+": "+a.status).join(" | ")||"No checkout started","quiet"));cards.append(c)}if(!cards.children.length)cards.append(el("p","No quotations yet.","quiet"));list.append(cards);root.append(list);
}
async function client(){
 const token=location.hash.slice(1);if(!/^[a-f0-9]{64}$/.test(token)){root.replaceChildren(el("h1","Open your quotation"),el("p","Please use the private link provided by JScholtz Digital.","notice"));return}
 root.replaceChildren(el("h1","Your quotation"));
 try{
 const {quote:q,attempts:a}=await api("quote",{token});
 const state=await api("health");
 const p=panel();add(p,el("p","QUOTE Q"+q.quote_no,"quiet"),el("h2",q.client_name),el("p",q.description,"pre"),line("Website development",fmt(q.total_cents)),line("Deposit",fmt(q.deposit_cents)),line("Remaining balance",fmt(q.total_cents-q.deposit_cents)),line("Monthly website care",q.retainer_cents?fmt(q.retainer_cents)+"/month":"Not included"),el("p","Sandbox only: no real payment will be taken. This is not a valid invoice.","notice"));root.append(p);
 const dep=a.find(x=>x.kind==="deposit"),bal=a.find(x=>x.kind==="balance"),ret=a.find(x=>x.kind==="retainer");
 const paid=dep?.status==="complete",full=paid&&(q.deposit_cents===q.total_cents||bal?.status==="complete");
 const msg=el("div"),pp=panel();add(pp,el("h2","Payment status"),line("Deposit",status(dep)),line("Balance",q.deposit_cents===q.total_cents?"Not applicable":status(bal)),line("Care subscription",q.retainer_cents?status(ret):"Not included"));
 const receiptRows=a.flatMap(x=>x.billing_payments??[]);
 for(const r of receiptRows)add(pp,el("p","Thank you — verified sandbox payment receipt "+r.id+" · "+fmt(r.gross_cents)+" · "+new Date(r.received_at).toLocaleString(),"notice success"));
 const kind=!dep?"deposit":paid&&!full&&!bal?"balance":full&&q.retainer_cents&&!ret?"retainer":null;
 if(kind){
  const consent=add(el("label","","terms"),el("input"),el("span",kind==="retainer"?"I authorise an initial "+fmt(q.retainer_cents)+" test charge and monthly test charges of the same amount for "+(q.retainer_cycles?q.retainer_cycles+" cycles":"an ongoing subscription")+".":"I accept the quoted scope and authorise this sandbox payment."));
  const check=consent.querySelector("input");check.type="checkbox";
  const pay=button("Continue to Payfast sandbox");pay.disabled=!state.configured;
  if(!state.configured)add(pp,el("p","Sandbox merchant credentials have not yet been configured.","notice"));add(pp,consent,pay,msg);
  pay.onclick=async()=>{if(!check.checked){say(msg,"Please confirm the terms first.","error");return}pay.disabled=true;try{
  const data=await api("checkout",{token,kind,agree:true,recurring_agree:kind==="retainer"});if(data.action!=="https://sandbox.payfast.co.za/eng/process")throw new Error("Unexpected checkout target.");
  const f=el("form");f.method="POST";f.action=data.action;for(const [k,v] of Object.entries(data.fields)){const i=el("input");i.type="hidden";i.name=k;i.value=v;f.append(i)}document.body.append(f);f.submit();
  }catch(e){say(msg,e.message,"error");pay.disabled=false}};
 }else if(!full||ret?.status==="pending")add(pp,el("p","A payment is pending or under review. Do not pay again. Please contact JScholtz Digital.","notice"));
 const refresh=button("Refresh payment status","secondary");refresh.onclick=client;pp.append(refresh);root.append(pp);
 }catch(e){root.append(el("p",e.message,"notice error"))}
}
(document.body.dataset.mode==="admin"?admin():client()).catch(e=>say(root,e.message,"error"));
