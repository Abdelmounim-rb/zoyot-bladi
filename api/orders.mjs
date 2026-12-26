// Only this function can select the merchant and assign prices. No buyer data is logged.
const recipient='212657263210';
const products=new Map([
 ['Rose',['Huile de rose',99]],['Almond',['Huile d’amande',129]],
 ['Rosemary',['Huile de romarin',99]],['Blend',['Mélange capillaire',129]],
 ['Pack',['Pack peau et cheveux',249]]
]);
function config(){
 const token=process.env.WHATSAPP_TOKEN?.trim();
 const sender=process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
 const template=process.env.WHATSAPP_ORDER_TEMPLATE?.trim();
 if(!token||!sender||!template||!/^\d{6,25}$/.test(sender)||sender===recipient||!/^[a-z0-9_]{1,128}$/.test(template))return null;
 return {token,sender,template};
}
function result(status,data){
 return Response.json(data,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
}
function parseOrder(body){
 if(!body||typeof body!=='object')return;
 const {items,details,reference}=body;
 if(typeof reference!=='string'||!/^ZB-[A-F0-9]{12}$/.test(reference))return;
 if(!Array.isArray(details)||details.length!==4||!Array.isArray(items)||!items.length||items.length>products.size)return;
 const limits=[90,30,70,250];
 if(details.some((s,i)=>typeof s!=='string'||!s.trim()||s.length>limits[i]||/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/.test(s)))return;
 const [name,phone,city,address]=details.map(v=>v.trim().replace(/\s+/g,' '));
 const digits=phone.replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)&15)).replace(/[\s().-]/g,'');
 if(!/^(?:0|(?:\+|00)?2120?)[5-7]\d{8}$/.test(digits)&&!/^\+(?!212)[1-9]\d{7,14}$/.test(digits))return;
 const seen=new Set(),lines=[];
 let total=0;
 for(const item of items){
  if(!item||!products.has(item.key)||seen.has(item.key)||!Number.isInteger(item.quantity)||item.quantity<1||item.quantity>99)return;
  const [label,price]=products.get(item.key);
  const subtotal=price*item.quantity;
  total+=subtotal;
  seen.add(item.key);
  lines.push(item.quantity+' × '+label+' ('+subtotal+' DH)');
 }
 if(body.total!==total)return;
 return {reference,params:[reference,name,digits,city,address,lines.join(' · '),String(total)]};
}
// Per-instance burst protection. These short-lived maps never hold delivery details.
const recent=new Map(),bursts=new Map();
function allow(ip,now){
 for(const [key,entry] of bursts)if(entry.until<=now)bursts.delete(key);
 const entry=bursts.get(ip)||{count:0,until:now+60000};
 if(entry.count>=4||bursts.size>=2000)return false;
 entry.count++;bursts.set(ip,entry);return true;
}
export default {
 async fetch(request){
  const settings=config();
  if(request.method==='GET')return result(200,{automatic:Boolean(settings)});
  if(request.method!=='POST')return result(405,{error:'method'});
  if(!settings)return result(503,{error:'unavailable'});
  const origin=request.headers.get('origin');
  const host=request.headers.get('host')||new URL(request.url).host;
  if(origin!=='https://'+host)return result(403,{error:'origin'});
  if(request.headers.get('content-type')?.split(';')[0].trim()!=='application/json')return result(415,{error:'format'});
  if(Number(request.headers.get('content-length'))>8192)return result(413,{error:'size'});
  let order;
  try{
   const data=await request.text();
   if(data.length>8192)return result(413,{error:'size'});
   order=parseOrder(JSON.parse(data));
  }catch{return result(400,{error:'invalid'})}
  if(!order)return result(400,{error:'invalid'});
  const {reference,params}=order;
  const now=Date.now();
  for(const [key,expires] of recent)if(expires<=now)recent.delete(key);
  if(recent.has(reference))return result(409,{error:'duplicate'});
  if(!allow(request.headers.get('x-forwarded-for')?.split(',')[0]||'unknown',now)||recent.size>=5000)return result(429,{error:'busy'});
  recent.set(reference,now+600000);
  try{
   const response=await fetch('https://graph.facebook.com/v25.0/'+settings.sender+'/messages',{
    method:'POST',redirect:'error',signal:AbortSignal.timeout(10000),
    headers:{'Content-Type':'application/json',Authorization:'Bearer '+settings.token},
    body:JSON.stringify({
     messaging_product:'whatsapp',to:recipient,type:'template',
     template:{name:settings.template,language:{code:'fr'},
      components:[{type:'body',parameters:params.map(text=>({type:'text',text}))}]}
    })
   });
   if(!response.ok)return result(502,{error:response.status>=500?'unknown':'rejected'});
   const message=(await response.json()).messages?.[0];
   if(!message?.id?.startsWith('wamid.')||(message.message_status&&message.message_status!=='accepted'))return result(502,{error:'unknown'});
   return result(202,{accepted:true,reference});
  }catch{return result(502,{error:'unknown'})}
 }
};
