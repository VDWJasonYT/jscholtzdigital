import { createHash, timingSafeEqual, randomBytes } from "node:crypto";

const ROOT = Deno.env.get("SUPABASE_URL")!;
const SERVICE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const ANON = Deno.env.get("SUPABASE_ANON_KEY")!;
const origins = new Set(["https://jsd-billing-sandbox.vercel.app","https://jsd-billing-sandbox-196y1bcu5-vdwjasonyts-projects.vercel.app","https://jscholtzdigital.com","https://www.jscholtzdigital.com","https://jscholtzdigital-preview.vercel.app","http://localhost:5173"]);
const sandboxHost = "https://sandbox.payfast.co.za";
const json = (v:unknown, status=200, origin="") => new Response(JSON.stringify(v), {status,headers:{"Content-Type":"application/json","Cache-Control":"no-store","Access-Control-Allow-Origin":origins.has(origin)?origin:"https://jscholtzdigital.com","Access-Control-Allow-Headers":"authorization, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS","Vary":"Origin"}});
class ClientError extends Error { constructor(message:string, public status=400){super(message)} }
const digest = (s:string) => createHash("sha256").update(s).digest("hex");
const md5 = (s:string) => createHash("md5").update(s).digest("hex");
const pfEncode = (s:string) => encodeURIComponent(s.trim()).replace(/%20/g,"+").replace(/[!'()*~]/g,c=>"%"+c.charCodeAt(0).toString(16).toUpperCase());
const paramString = (entries:[string,string][]) => entries.filter(([k,v])=>k!=="signature"&&v!=="").map(([k,v])=>k+"="+pfEncode(v)).join("&");
const sign = (params:string,pass:string) => md5(params+"&passphrase="+pfEncode(pass));
const equal = (a:string,b:string) => a.length===b.length&&timingSafeEqual(new TextEncoder().encode(a),new TextEncoder().encode(b));
const money = (n:number) => (n/100).toFixed(2);
const cents = (s:string) => /^\d{1,9}\.\d{2}$/.test(s) ? Math.round(Number(s)*100) : -1;
function config() {
  const id=Deno.env.get("PAYFAST_SANDBOX_MERCHANT_ID"), key=Deno.env.get("PAYFAST_SANDBOX_MERCHANT_KEY"), pass=Deno.env.get("PAYFAST_SANDBOX_PASSPHRASE");
  if(!id||!key||!pass) throw new ClientError("Sandbox merchant credentials have not been configured.",503);
  return {id,key,pass};
}
async function db(path:string,method="GET",body?:unknown) {
  const res=await fetch(ROOT+"/rest/v1/"+path,{method,headers:{apikey:SERVICE,Authorization:"Bearer "+SERVICE,"Content-Type":"application/json",Prefer:"return=representation"},body:body===undefined?undefined:JSON.stringify(body)});
  if(!res.ok) { await res.text(); throw new ClientError("Unable to save or read billing records.",503); }
  return res.status===204?null:await res.json();
}
async function admin(req:Request) {
  const a=req.headers.get("Authorization")??"";
  if(!a.startsWith("Bearer "))throw new ClientError("Sign in required.",401);
  const auth=await fetch(ROOT+"/auth/v1/user",{headers:{apikey:ANON,Authorization:a}});
  if(!auth.ok)throw new ClientError("Invalid sign-in.",401);
  const u=await auth.json();
  if(!/^[0-9a-f-]{36}$/.test(u.id)||!u.email_confirmed_at)throw new ClientError("Verified admin account required.",403);
  const rows=await db("billing_admins?user_id=eq."+u.id+"&select=user_id");
  if(!rows.length)throw new ClientError("This account is not authorised for billing.",403);
}
function int(v:unknown,min:number,max:number,name:string) {
  if(!Number.isSafeInteger(v)||Number(v)<min||Number(v)>max)throw new ClientError("Invalid "+name+".");
  return Number(v);
}
function str(v:unknown,min:number,max:number,name:string) {
  if(typeof v!=="string"||v.trim().length<min||v.trim().length>max)throw new ClientError("Invalid "+name+".");
  return v.trim();
}
async function quote(token:unknown) {
  const t=str(token,64,64,"quote link");
  if(!/^[0-9a-f]{64}$/.test(t))throw new ClientError("Quote not found.",404);
  const rows=await db("billing_quotes?access_hash=eq."+digest(t));
  if(!rows.length)throw new ClientError("Quote not found.",404);
  return rows[0];
}
async function attempts(qid:string) {
  return await db("billing_attempts?quote_id=eq."+qid+"&select=id,kind,amount_cents,recurring_cents,recurring_start,status,billing_payments(id,gross_cents,received_at,email_status,mode)&order=created_at.asc");
}
const datestr=(d:Date)=>d.toISOString().slice(0,10);
function nextMonthDate() {const d=new Date(); const day=d.getUTCDate();const target=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,1));const last=new Date(Date.UTC(target.getUTCFullYear(),target.getUTCMonth()+1,0)).getUTCDate();target.setUTCDate(Math.min(day,last));return datestr(target)}
function safeQuote(q:any){const {access_hash,client_email,...safe}=q;return safe}
async function webhook(req:Request) {
  const cfg=config();
  const raw=await req.text();if(raw.length>12000)throw new ClientError("Invalid notification.");
  const entries=Array.from(new URLSearchParams(raw).entries());
  const v=Object.fromEntries(entries);
  if(new Set(entries.map(([k])=>k)).size!==entries.length)throw new ClientError("Duplicate notification fields.");
  const params=paramString(entries);
  if(!v.signature||!equal(sign(params,cfg.pass),v.signature)||v.merchant_id!==cfg.id)throw new ClientError("Invalid notification signature.",403);
  if(!v.m_payment_id||!/^[0-9a-f-]{36}$/.test(v.m_payment_id)||!v.pf_payment_id||v.pf_payment_id.length>100)throw new ClientError("Invalid reference.");
  const response=await fetch(sandboxHost+"/eng/query/validate",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:params,signal:AbortSignal.timeout(12000)});
  if(!response.ok||(await response.text()).trim()!=="VALID")throw new ClientError("Notification not validated.",403);
  if(v.payment_status!=="COMPLETE")return new Response("OK"); 
  const gross=cents(v.amount_gross??"");
  if(gross<0)throw new ClientError("Invalid amount.");
  const fee=Number(v.amount_fee)*100,net=Number(v.amount_net)*100;
  const receipt=await db("rpc/billing_record_sandbox_payment","POST",{p_attempt:v.m_payment_id,p_provider_id:v.pf_payment_id,p_gross:gross,p_fee:Number.isFinite(fee)?Math.round(fee):null,p_net:Number.isFinite(net)?Math.round(net):null,p_token:v.token||null});
  // No unverified customer email in test mode. Only a separately configured test recipient may receive sandbox receipts.
  const mailKey=Deno.env.get("RESEND_API_KEY"), mailFrom=Deno.env.get("BILLING_FROM_EMAIL"), testRecipient=Deno.env.get("BILLING_TEST_EMAIL");
  if(mailKey&&mailFrom&&testRecipient){
    const rows=await db("billing_payments?id=eq."+receipt+"&select=email_status");
    if(rows[0]?.email_status!=="sent"){
      const mail=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:"Bearer "+mailKey,"Content-Type":"application/json","Idempotency-Key":"jsd-sandbox-receipt-"+receipt},body:JSON.stringify({from:mailFrom,to:[testRecipient],subject:"SANDBOX — JScholtz Digital receipt",text:"Sandbox payment verified. No real money moved. Test receipt: "+receipt+"\nAmount: R"+money(gross)})});
      await db("billing_payments?id=eq."+receipt,"PATCH",{email_status:mail.ok?"sent":"failed"});
    }
  }
  return new Response("OK");
}
Deno.serve(async req=>{
  const origin=req.headers.get("Origin")??"";
  const action=new URL(req.url).searchParams.get("action");
  try {
    if(req.method==="OPTIONS")return json({},200,origin);
    if(req.method!=="POST")return json({error:"POST required."},405,origin);
    if(action==="itn")return await webhook(req);
    if(!origins.has(origin))throw new ClientError("Origin not allowed.",403);
    if(action==="health")return json({mode:"sandbox",configured:!!(Deno.env.get("PAYFAST_SANDBOX_MERCHANT_ID")&&Deno.env.get("PAYFAST_SANDBOX_MERCHANT_KEY")&&Deno.env.get("PAYFAST_SANDBOX_PASSPHRASE"))},200,origin);
    const body=await req.json();
    if(action==="admin-list"){await admin(req);return json({quotes:await db("billing_quotes?select=id,quote_no,client_name,client_email,description,total_cents,deposit_cents,retainer_cents,retainer_cycles,expires_at,accepted_at,created_at,billing_attempts(kind,status,amount_cents,billing_payments(gross_cents,received_at))&order=created_at.desc&limit=100")},200,origin)}
    if(action==="admin-create"){
      await admin(req);
      const total=int(body.total_cents,500,100000000,"total");
      const deposit=int(body.deposit_cents,500,total,"deposit");
      if(deposit!==total&&total-deposit<500)throw new ClientError("Balance must be at least R5.");
      const ret=int(body.retainer_cents,0,10000000,"retainer");
      if(ret>0&&ret<500)throw new ClientError("Retainer must be at least R5.");
      const email=str(body.client_email,3,254,"email");
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))throw new ClientError("Invalid email.");
      const token=randomBytes(32).toString("hex");
      const rows=await db("billing_quotes","POST",{access_hash:digest(token),client_name:str(body.client_name,1,160,"client name"),client_email:email,description:str(body.description,1,4000,"description"),total_cents:total,deposit_cents:deposit,retainer_cents:ret,retainer_cycles:int(body.retainer_cycles,0,120,"retainer duration"),expires_at:new Date(Date.now()+14*86400000).toISOString()});
      return json({quote:safeQuote(rows[0]),url:origin+"/billing/#"+token},201,origin);
    }
    if(action==="quote"){const q=await quote(body.token);return json({quote:safeQuote(q),attempts:await attempts(q.id)},200,origin)}
    if(action==="checkout"){
      const cfg=config(),q=await quote(body.token),a=await attempts(q.id);
      if(q.voided_at||(!q.accepted_at&&Date.parse(q.expires_at)<Date.now()))throw new ClientError("Quote expired or withdrawn.");
      const kind=body.kind;
      if(!["deposit","balance","retainer"].includes(kind)||body.agree!==true)throw new ClientError("Explicit acceptance required.");
      if(a.some((x:any)=>x.kind===kind))throw new ClientError("A checkout was already started for this payment. Contact JScholtz Digital to reconcile it.",409);
      const depositPaid=a.some((x:any)=>x.kind==="deposit"&&x.status==="complete");
      const balancePaid=q.deposit_cents===q.total_cents||a.some((x:any)=>x.kind==="balance"&&x.status==="complete");
      if(kind==="balance"&&(!depositPaid||q.deposit_cents===q.total_cents))throw new ClientError("Deposit must be paid first; a balance must be due.");
      if(kind==="retainer"&&(!depositPaid||!balancePaid||q.retainer_cents===0||body.recurring_agree!==true))throw new ClientError("Settle development and explicitly authorise the monthly subscription first.");
      const amount=kind==="deposit"?q.deposit_cents:kind==="balance"?q.total_cents-q.deposit_cents:q.retainer_cents;
      const start=kind==="retainer"?nextMonthDate():null;
      const row=(await db("billing_attempts","POST",{quote_id:q.id,kind,amount_cents:amount,recurring_cents:kind==="retainer"?amount:0,recurring_cycles:kind==="retainer"?q.retainer_cycles:0,recurring_start:start,consent_at:new Date().toISOString()}))[0];
      if(!q.accepted_at)await db("billing_quotes?id=eq."+q.id,"PATCH",{accepted_at:new Date().toISOString()});
      const back=origin+"/billing/#"+body.token;
      const fields:Record<string,string>={merchant_id:cfg.id,merchant_key:cfg.key,return_url:back,cancel_url:back,notify_url:ROOT+"/functions/v1/billing-sandbox?action=itn",name_first:"Sandbox",name_last:"Buyer",m_payment_id:row.id,amount:money(amount),item_name:"JSD TEST Q"+q.quote_no+" "+kind};
      if(kind==="retainer")Object.assign(fields,{subscription_type:"1",billing_date:start!,recurring_amount:money(amount),frequency:"3",cycles:String(q.retainer_cycles)});
      fields.signature=sign(paramString(Object.entries(fields)),cfg.pass);
      return json({action:sandboxHost+"/eng/process",fields,mode:"sandbox"},200,origin);
    }
    return json({error:"Unknown action."},404,origin);
  }catch(e){return json({error:e instanceof ClientError?e.message:"Request failed."},e instanceof ClientError?e.status:500,origin)}
});
