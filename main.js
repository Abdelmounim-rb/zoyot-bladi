'use strict';
const settings={instagram:'zoyot.bladi',prices:{Rose:99,Almond:129,Rosemary:99,Blend:129,Pack:249}};
const one=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
const whatsappUrl=one('#whatsapp-link').href;
const panel=one('#drawer'),inside=one('#inside');
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem('zb-'+k))??f}catch{return f}};
const save=(k,v)=>{try{localStorage.setItem('zb-'+k,JSON.stringify(v))}catch{}};
let arabic=read('ar',false),basket=read('bag',{}),current=0,view='',quantity=1;
const t=(fr,ar)=>arabic?ar:fr;
const oils=[
 {
  key:'Rose',name:['Huile de rose','زيت الورد'],
  extra:'rose ورد peau بشرة',
  summary:[
   'Une touche de rose pour la peau.',
   'لمسة ديال الورد للعناية ببشرتك.'
  ],
  desc:[
   'D’un rouge rubis, l’huile de rose est dédiée au soin de la peau. Sa pipette vous permet de choisir la quantité qui vous convient, goutte après goutte.',
   'زيت الورد بلونو الأحمر بحال الياقوت، مخصّص للعناية بالبشرة. بالقطّارة تقدري تتحكّمي فالكمية اللي كتناسبك، قطرة بقطرة.'
  ]
 },
 {
  key:'Almond',name:['Huile d’amande','زيت اللوز'],
  extra:'لوز almond cheveux peau شعر بشرة',
  summary:[
   'Un seul flacon pour la peau et les cheveux.',
   'قنينة وحدة لبشرتك وشعرك.'
  ],
  desc:[
   'De la peau aux cheveux, l’huile d’amande vous accompagne dans les deux rituels. Son flacon de 50 ml trouve facilement sa place dans une trousse de voyage.',
   'إلى بغيتي زيت واحد لبشرتك وشعرك، اختاري زيت اللوز. قنينة ديال 50 مل كتلقا بلاصتها بسهولة فحقيبة السفر ديالك.'
  ]
 },
 {
  key:'Rosemary',name:['Huile de romarin','زيت إكليل الجبل'],
  extra:'rosemary ازير أزير اكليل الجبل شعر cheveux',
  summary:[
   'L’azir dans votre rituel capillaire.',
   'أزير لروتين العناية بشعرك.'
  ],
  desc:[
   'Au Maroc, on appelle le romarin « azir ». On reconnaît cette huile à ses reflets dorés aux nuances de vert. Nous l’avons choisie pour le soin des cheveux.',
   'إكليل الجبل هو اللي كنسمّيوه فالمغرب أزير. كتعرّفي زيت أزير من لونو الذهبي اللي مايل للخضر. خصّصناه فالمجموعة ديالنا للعناية بالشعر.'
  ]
 },
 {
  key:'Blend',name:['Mélange capillaire','خلطة الزيوت الطبيعية'],
  extra:'hair blend cheveux شعر خلطة مزيج huiles',
  summary:[
   'Plusieurs huiles, un seul soin capillaire.',
   'خلطة زيوت واجدة للعناية بشعرك.'
  ],
  desc:[
   'Notre mélange capillaire associe plusieurs huiles naturelles dans un même flacon. Vous profitez d’un soin prêt à l’emploi, sans avoir à mesurer chaque huile séparément.',
   'جمعنا ليك عدة زيوت طبيعية فخلطة وحدة مخصّصة للشعر. الخلطة واجدة، ما محتاجاش تعبّري كل زيت بوحدو ولا تخلطيهم فالدار.'
  ]
 }
];
const pack={
  key:'Pack',image:'Collection',name:['Pack peau & cheveux','باك العناية بالبشرة والشعر'],
  extra:'coffret collection huiles soin 4 مجموعة زيوت العناية الباك باقة شعر بشرة',
  summary:[
   'Retrouvez la rose, l’amande, le romarin et notre mélange capillaire dans un seul pack.',
   'زيت الورد، زيت اللوز، زيت أزير وخلطة الشعر مجموعين فباك واحد.'
  ],
  desc:[
   'Découvrez les quatre soins de la maison en flacons de 50 ml. La rose est dédiée à la peau, le romarin et le mélange capillaire aux cheveux. L’huile d’amande accompagne les deux rituels.',
   'فهاد الباك كتلقاي المجموعة كاملة، كل قنينة فيها 50 مل. زيت الورد لبشرتك، وزيت أزير وخلطة الزيوت الطبيعية لشعرك، وزيت اللوز تقدري تستعمليه للبشرة والشعر بجوج.'
  ]
 };
const products=[...oils,pack];
const keys=products.map(p=>p.key);
basket=Object.fromEntries(Object.entries(basket).filter(([k,n])=>keys.includes(k)&&Number.isInteger(n)&&n>0&&n<=99));
const price=p=>settings.prices[p.key],amount=n=>n+t(' DH',' درهم');
const size=p=>p===pack?t('4 × 50 ml','4 قنينات، 50 مل لكل وحدة'):t('50 ml','50 مل');
const meta=p=>size(p)+'  ·  '+amount(price(p));
const orderTotal=()=>products.reduce((sum,p)=>sum+(basket[p.key]||0)*price(p),0);
const totalLabel=()=>t('Total','المجموع');
const delivery=()=>t('Livraison gratuite partout au Maroc en 24 à 48 h','التوصيل مجاني فالمغرب كامل فـ 24 حتى 48 ساعة');
const payment=()=>t('Paiement à la livraison','الدفع عند الاستلام');
const shippingBanner=()=>'<span>'+delivery()+'</span>'+icon('flower')+'<span>'+payment()+'</span>';
const savings=()=>t('Économisez ','وفّري ')+amount(oils.reduce((sum,p)=>sum+price(p),0)-price(pack));
const icon=k=>'<svg class="ic" aria-hidden="true"><use href="#i-'+k+'"/></svg>';
const img=p=>'<img src="assets/'+(p.image||p.key)+'.webp" alt="" loading="lazy">';
const link=p=>'<a href="#'+p.key+'" data-product="'+p.key+'">';
const heading=(el,s)=>one(el).innerHTML=s;
const waLink=message=>whatsappUrl+'?text='+encodeURIComponent(message);
const external='target="_blank" rel="noopener noreferrer"';
function orderMessage(items){
 const total=items.reduce((sum,[p,n])=>sum+price(p)*n,0);
 return [
  t('Bonjour Zoyot Bladi, je souhaite commander','سلام زيوت بلادي، بغيت نطلب'),
  ...items.map(([p,n])=>n+' × '+t(...p.name)+' ('+size(p)+') — '+amount(n*price(p))),
  delivery(),payment(),totalLabel()+' — '+amount(total)
 ].join('\n');
}
function orderButton(p,detail=false){
 const label=t('Commander maintenant','طلبي دابا');
 return `<button type="button" class="${detail?'button express':'quick-order'}" data-order="${p.key}" ${detail?'data-source="detail"':''} aria-haspopup="dialog" aria-label="${label} · ${t(...p.name)}">${icon('whatsapp')}${label}</button>`;
}
const fieldLabels=()=>[
 t('Nom et prénom','الاسم الكامل'),t('Téléphone','رقم الهاتف'),
 t('Ville','المدينة'),t('Adresse de livraison','عنوان التوصيل')
];
function checkoutMarkup(items){
 const [name,phone,city,address]=fieldLabels();
 const total=items.reduce((sum,[p,n])=>sum+price(p)*n,0);
 return `<div class="order-summary">
  <div class="order-head"><h3>${t('Votre commande','الطلب ديالك')}</h3><button type="button" id="edit-order">${t('Modifier','بدّلي الطلب')}</button></div>
  <ul>${items.map(([p,n])=>`<li>${img(p)}<span>${t(...p.name)}<small>${n} × ${amount(price(p))}</small></span><b>${amount(n*price(p))}</b></li>`).join('')}</ul>
  <div class="order-total"><span>${t('Total à payer','المجموع')}</span><strong>${amount(total)}</strong></div>
  <div class="order-terms">${icon('truck')}<div>${delivery()}<br>${payment()}</div></div>
 </div>
 <form id="order-form" method="dialog" novalidate>
  <div class="order-field"><label for="buyer-name">${name}</label>
   <input id="buyer-name" type="text" autocomplete="name" maxlength="90" dir="auto" required></div>
  <div class="order-field"><label for="buyer-phone">${phone}</label>
   <input id="buyer-phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="30" placeholder="06 12 34 56 78" dir="ltr" required></div>
  <div class="order-field"><label for="buyer-city">${city}</label>
   <input id="buyer-city" type="text" autocomplete="address-level2" maxlength="70" dir="auto" required></div>
  <div class="order-field"><label for="buyer-address">${address}</label>
   <textarea id="buyer-address" autocomplete="street-address" rows="2" maxlength="250" dir="auto" placeholder="${t('N°, rue, quartier, appartement…','رقم الدار، الزنقة، الحي، الشقة…')}" required></textarea></div>
  <button class="button" id="wa" type="submit">${icon('whatsapp')}${t('Continuer sur WhatsApp','كمّلي فواتساب')}</button>
  <div id="order-status" role="status" aria-live="polite"></div>
  <p class="order-hint" id="order-hint">${t('Vérifiez vos coordonnées et votre commande dans WhatsApp, puis appuyez sur « Envoyer ».','راجعي الطلب والمعلومات ديالك فواتساب، وضغطي على «إرسال» باش يوصلنا الطلب.')}</p>
  <details class="order-help"><summary>${t('Autres options','خيارات أخرى')}${icon('plus')}</summary>
   <button type="submit" class="button outline" id="copy">${t('Copier la commande','نسخي الطلب')}</button>
   ${settings.instagram?'<a class="button outline" href="https://ig.me/m/'+settings.instagram+'" '+external+'>Instagram</a>':''}
   ${navigator.share?'<button type="submit" class="button outline" id="share">'+t('Partager la commande','شاركي الطلب')+'</button>':''}
   <div role="status" id="result"></div>
  </details>
 </form>`;
}
function validPhone(value){
 const digits=value.replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)&15)).replace(/[\s().-]/g,'');
 return /^(?:0|(?:\+|00)?2120?)[5-7]\d{8}$/.test(digits)||/^\+(?!212)[1-9]\d{7,14}$/.test(digits);
}
// Keep edits only while this drawer is open. Never persist delivery details in the basket.
let orderDraft=[];
panel.addEventListener('close',()=>{
 orderDraft=[];
 if(view==='order')inside.replaceChildren();
});
// Read capability without sending the contents of the form.
async function setupOrderMode(form,button,hint){
 button.disabled=true;
 try{
  const response=await fetch('/api/orders',{cache:'no-store',signal:AbortSignal.timeout(4500)});
  if(response.ok&&(await response.json()).automatic===true&&form.isConnected){
   button.dataset.automatic='true';
   button.textContent=t('Confirmer la commande','أكّدي الطلب');
   hint.textContent=t('En confirmant, vous transmettez votre commande et vos coordonnées à Zoyot Bladi via WhatsApp. Vous restez sur cette page.','ملي كتأكدي، الموقع كيصيفط الطلب ومعلومات التوصيل لزيوت بلادي عبر واتساب بلا ما تخرجي من هاد الصفحة.');
  }
 }catch{/* Keep the explicit manual option if the service is unavailable. */}
 finally{button.disabled=false}
}
async function confirmOrder(form,button,items,single,details){
 const note=one('#order-status');
 const reference='ZB-'+crypto.randomUUID().replaceAll('-','').slice(0,12).toUpperCase();
 const body={reference,details,items:items.map(([p,quantity])=>({key:p.key,quantity})),
  total:items.reduce((sum,[p,n])=>sum+price(p)*n,0)};
 const controls=[...inside.querySelectorAll('input,textarea,button')];
 controls.forEach(el=>el.disabled=true);
 form.setAttribute('aria-busy','true');
 note.textContent=t('Envoi de votre commande…','كنصيفطو الطلب ديالك…');
 let accepted=false,uncertain=true;
 try{
  const response=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify(body),signal:AbortSignal.timeout(15000)});
  const data=await response.json();
  accepted=response.status===202&&data.accepted===true&&data.reference===reference;
  uncertain=!['rejected','invalid','unavailable','busy','format','size','origin'].includes(data.error);
 }catch{/* A timeout does not prove the order failed. Never retry automatically. */}
 if(!form.isConnected)return;
 form.removeAttribute('aria-busy');
 if(accepted){
  orderDraft=[];
  if(!single){basket={};updateCount()}
  one('#edit-order').remove();
  form.innerHTML='<div class="order-confirmation" tabindex="-1" role="status">'+icon('flower')+
   '<h3>'+t('Commande transmise','تصيفط الطلب')+'</h3><bdi dir="ltr">'+reference+'</bdi><p>'+
   t('Gardez cette référence pour le suivi de votre commande.','احتافظي بهاد الرقم باش تتبّعي الطلب ديالك.')+'</p></div>';
  form.firstElementChild.focus();
  return;
 }
 controls.forEach(el=>el.disabled=false);
 button.dataset.automatic='false';
 button.textContent=t('Continuer sur WhatsApp','كمّلي فواتساب');
 one('#order-hint').textContent=t('Dans WhatsApp, appuyez sur « Envoyer » pour transmettre votre message.','فواتساب ضغطي على «إرسال» باش يوصلنا المساج.');
 if(uncertain){
  form.dataset.check=reference;
  button.textContent=t('Vérifier sur WhatsApp','تأكدي فواتساب');
  note.textContent=t('Envoi non confirmé. Vérifiez cette référence avant de recommander. ','ما تأكّدش الإرسال. تأكدي من هاد الرقم قبل ما تعاودي الطلب. ')+reference;
 }else note.textContent=t('Commande non envoyée. Vous pouvez l’envoyer manuellement sur WhatsApp.','ما تصيفطش الطلب. تقدري تصيفطيه يدوياً فواتساب.');
}
function bindCheckout(items,single){
 const form=one('#order-form');
 const button=one('#wa');
 setupOrderMode(form,button,one('#order-hint'));
 const fields=['name','phone','city','address'].map(id=>one('#buyer-'+id));
 const labels=fieldLabels();
 const values=()=>fields.map(field=>field.value.trim().replace(/\s+/g,' '));
 fields.forEach((field,i)=>{
  field.value=orderDraft[i]||'';
  field.oninput=()=>field.setCustomValidity('');
 });
 one('#edit-order').onclick=()=>{
  orderDraft=values();
  if(single)draw(single.key,null,items[0][1]);
  else draw('bag');
 };
 form.onsubmit=async e=>{
  e.preventDefault();
  if(button.disabled)return;
  if(form.dataset.check&&(!e.submitter||e.submitter===button)){
   window.open(waLink(t('Bonjour, avez-vous reçu la commande ','سلام، واش توصّلتو بالطلب ')+form.dataset.check+' ?'),'_blank','noopener,noreferrer');
   return;
  }
  const details=values();
  fields.forEach((field,i)=>{
   let error='';
   if(!details[i])error=t('Veuillez remplir ce champ.','عمّري هاد الخانة عافاك.');
   else if(i===1&&!validPhone(details[i]))error=t('Vérifiez votre numéro de téléphone.','تأكدي من رقم الهاتف.');
   field.setCustomValidity(error);
  });
  if(!form.reportValidity())return;
  const message=[orderMessage(items),'',...details.map((v,i)=>labels[i]+' — '+v)].join('\n');
  const status=one('#result');
  if(e.submitter?.id==='copy'){
   try{
    await navigator.clipboard.writeText(message);
    status.textContent=t('Commande copiée.','تنسخ الطلب.');
   }catch{
    const box=document.createElement('textarea');
    box.readOnly=true;box.value=message;box.rows=6;box.setAttribute('aria-label',titles().order);
    status.replaceChildren(box);box.select();
   }
  }else if(e.submitter?.id==='share'&&navigator.share){
   try{await navigator.share({text:message})}catch(err){if(err.name!=='AbortError')status.textContent=t('Copiez la commande pour la partager.','نسخي الطلب باش تشاركيه.')}
  }else if(button.dataset.automatic==='true'){
   await confirmOrder(form,button,items,single,details);
  }else window.open(waLink(message),'_blank','noopener,noreferrer');
 };
}
function packCard(){
 return `<article class="pack">
  <a href="#Pack" data-product="Pack" aria-label="${t(...pack.name)}">${img(pack)}<span class="pack-badge">${savings()}</span></a>
  <div>
   <span class="pack-size">${size(pack)}</span>
   <h3>${link(pack)}${t(...pack.name)}</a></h3>
   <p class="pack-summary">${t(...pack.summary)}</p>
   <strong>${amount(price(pack))}</strong>
   <span class="pack-delivery">${delivery()}<br>${payment()}</span>
   <button class="button cream" data-add="Pack">${t('Ajouter le pack au panier','زيدي الباك للسلة')}</button>
   ${orderButton(pack)}
  </div>
 </article>`;
}
function render(){
 document.documentElement.lang=t('fr','ar');document.documentElement.dir=t('ltr','rtl');
 document.title=t('Zoyot Bladi — Huiles naturelles pour la peau et les cheveux','زيوت بلادي — زيوت طبيعية للبشرة والشعر');
 heading('.shipping-banner',shippingBanner());
 const nav=[['collection',t('Nos huiles','زيوتنا')],['rituels',t('Rituels','روتين العناية')],['maison',t('La Maison','قصّتنا')],['avis',t('Avis','الآراء')],['faq',t('Questions','أسئلة شائعة')],['contact',t('Contact','تواصل معنا')]];
 const navMarkup=items=>items.map(([id,label])=>'<a href="#'+id+'">'+label+'</a>').join('');
 one('header .links').innerHTML=navMarkup(nav.filter(([id])=>id!=='faq'));
 one('footer .links').innerHTML=navMarkup(nav.concat([['livraison',t('Livraison et paiement','التوصيل والأداء')],['retours',t('Retours et échanges','الإرجاع والتبديل')]]));
 heading('#lang span',t('FR','عربي'));one('#lang').ariaLabel=t('Langue, français','اللغة، العربية');
 all('[data-open]').forEach(el=>el.ariaLabel=titles()[el.dataset.open]);
 one('#close').ariaLabel=t('Fermer','إغلاق');
 heading('#kicker',icon('flower')+t('Huiles naturelles','زيوت طبيعية'));
 heading('h1',t('<span>La beauté</span><em>au naturel.</em>','<span>جمالك</span><em>على طبيعتو</em>'));
 heading('#discover',t('Découvrir la collection','اكتشفي المجموعة'));
 one('.dots').ariaLabel=t('Huiles à la une','زيوت مختارة');
 heading('.dots',oils.map((p,i)=>'<button aria-label="'+t(...p.name)+'" data-slide="'+i+'"></button>').join(''));
 slide(current);
 heading('.intro .eyebrow',t('La collection','المجموعة'));
 heading('.intro h2',t('Nos huiles <em>signature</em>','زيوتنا المميّزة'));
 heading('#filters',[t('Toutes les huiles','كل الزيوت'),t('Peau','البشرة'),t('Cheveux','الشعر')].map((v,i)=>'<button data-filter="'+i+'" aria-pressed="'+(i===0)+'">'+v+'</button>').join(''));
 one('#filters').ariaLabel=t('Choisir votre rituel','اختاري نوع العناية');
 heading('.catalog',packCard()+oils.map(p=>'<article class="item" data-oil="'+p.key+'">'+link(p)+'<div class="visual"><img src="assets/'+p.key+'.webp" loading="lazy" alt=""><img class="alternate" src="assets/hero-'+p.key+'.webp" loading="lazy" alt=""><span class="discover-more">'+t("Découvrir","اكتشفي الزيت")+'</span></div><h3>'+t(...p.name)+'</h3><p class="oil-summary">'+t(...p.summary)+'</p><small>'+meta(p)+'</small></a><button class="add" aria-label="'+t('Ajouter au panier','زيدي للسلة')+' · '+t(...p.name)+'" data-add="'+p.key+'">'+icon('plus')+'</button>'+orderButton(p)+'</article>').join(''));
 heading('.prose .eyebrow',t('La Maison · Notre histoire','زيوت بلادي · قصّتنا'));
 heading('.prose h2',t('Une goutte du Maroc, <em>un instant à soi.</em>','قطرة من بلادي<br>ولحظة ليا'));
 heading('.prose p',t('Au Maroc, les gestes de soin passent souvent de mère en fille. Une huile choisie pour la peau, un moment consacré aux cheveux… C’est dans ces habitudes familières que Zoyot Bladi puise son inspiration.<br><br>Notre collection réunit quatre flacons. La rose pour la peau, l’azir et notre mélange pour les cheveux, et l’amande qui relie les deux rituels.','فالمغرب، بزاف ديال عادات العناية كيتنقلو من الأم لبنتها. من اختيار الزيت للبشرة حتى للوقت اللي كنخصّصوه لشعرنا، من هاد اللحظات خذات زيوت بلادي الإلهام ديالها.<br><br>جمعنا أربع قنينات فمجموعة وحدة. الورد للبشرة، أزير والخلطة للشعر، واللوز اللي كيجمع بين الروتينين.'));
 heading('.prose a',t('Explorer les rituels','اكتشفي روتين العناية'));
 one('.prose a').href='#rituels';
 renderBoutique();
 heading('#contact-title',t('Nous <em>contacter</em>','تواصل معنا'));
 heading('#contact-email',t('E-mail','البريد الإلكتروني'));
 heading('#contact-phone',t('Téléphone','الهاتف'));
 heading('#contact-whatsapp',t('WhatsApp','واتساب'));
 heading('#contact-instagram',t('Instagram','إنستغرام'));
 heading('#faq .eyebrow',t('À votre écoute','حنا معاك'));
 heading('#faq h2',t('Vos <em>questions</em>','أسئلة شائعة'));
 const faqs=[
 [t('Quelle huile choisir ?','كيفاش نختار الزيت ديالي؟'),t('Pour la peau, découvrez la rose ou l’amande. Pour les cheveux, choisissez entre le romarin, l’amande et notre mélange capillaire.','للبشرة عندك الورد واللوز. للشعر عندك إكليل الجبل واللوز وخلطة الزيوت الطبيعية.')],
 [t('Quel est le format des flacons ?','شحال كتساع كل قنينة؟'),t('Les quatre huiles sont proposées en flacon de verre transparent de 50 ml avec une pipette compte-gouttes.','كل قنينة فيها 50 مل، بزجاج شفاف وقطّارة.')],
 [t('Comment passer commande ?','كيفاش نطلب؟'),t('Choisissez « Commander maintenant » ou passez par le panier. Remplissez vos coordonnées, puis suivez les indications du bouton. Si WhatsApp s’ouvre, appuyez sur « Envoyer » pour terminer.','اختاري «طلبي دابا» أو دوزي من السلة. عمّري معلومات التوصيل وتبعي التعليمات. إلا تحلّ واتساب، ضغطي على «إرسال» باش يوصلنا الطلب.')],
 ...serviceQuestions()
 ];
 heading('#answers',faqs.map(([q,a,id])=>'<details'+(id?' id="'+id+'"':'')+'><summary>'+q+icon('plus')+'</summary><p>'+a+'</p></details>').join(''));
 heading('[data-open=privacy]',titles().privacy);
 updateCount();document.dispatchEvent(new Event('zb-render'));
}
function slide(index){
 current=(index+oils.length)%oils.length;
 const p=oils[current];
 const imgs=one('.scene');let next=imgs.querySelector('[data-key="'+p.key+'"]');
 if(!next){next=new Image();next.src='assets/hero-'+p.key+'.webp';next.alt='';next.dataset.key=p.key;imgs.append(next)}
 const show=()=>{if(oils[current]!==p||!next.naturalWidth)return;imgs.querySelectorAll('img').forEach(n=>n.classList.toggle('active',n===next))};
 if(next.complete)show();else next.onload=show;
 all('[data-slide]').forEach((b,i)=>b.setAttribute('aria-current',i===current?'true':'false'));
 heading('.spot span',t(...p.name));one('#heroProduct').dataset.product=p.key;document.dispatchEvent(new Event('zb-slide'));
}
function titles(){return{menu:'Menu',search:t('Recherche','البحث'),bag:t('Mon panier','سلّتي'),privacy:t('Confidentialité','الخصوصية'),order:t('Finaliser ma commande','كمّلي الطلب')}}
function updateCount(){
 let n=Object.values(basket).reduce((a,b)=>a+b,0);
 one('#count').textContent=n;one('.basket').ariaLabel=titles().bag+' · '+n;
 save('bag',basket)
}
function quantities(q,key){
 return '<div class="qty" dir="ltr"><button aria-label="'+t('Diminuer','نقصي')+'" data-adjust="-1" data-key="'+key+'" '+(q===1?'disabled':'')+'>'+icon('minus')+'</button><span aria-live="polite">'+q+'</span><button aria-label="'+t('Augmenter','زيدي')+'" data-adjust="1" data-key="'+key+'" '+(q>=99?'disabled':'')+'>'+icon('plus')+'</button></div>'
}
function draw(k,single=null,initialQuantity=1){
 const items=k==='order'?(single?[[single,initialQuantity]]:products.filter(p=>basket[p.key]).map(p=>[p,basket[p.key]])):null;
 if(items&&!items.length)return draw('bag');
 view=k;const p=products.find(o=>o.key===k);
 one('#panelTitle').textContent=p?t(...p.name):titles()[k];
 let result='';
 if(p){
 quantity=initialQuantity;
 result='<div class="detailBox"><img class="detail" src="assets/'+(p.image||p.key)+'.webp" alt="'+t(...p.name)+'"></div><div class="label">'+meta(p)+'</div><div class="delivery">'+icon('flower')+'<div>'+delivery()+'<br>'+payment()+'</div></div>'+(p===pack?'<b>'+savings()+'</b>':'')+'<p class="product-description">'+t(...p.desc)+'</p><span class="minor">'+(p===pack?t('4 flacons en verre avec pipette','4 قنينات زجاجية مع قطّارة لكل وحدة'):t('Flacon en verre avec pipette','قنينة زجاجية مع قطّارة'))+'</span>'+productGuide(p)+'<div class="buy">'+quantities(quantity,'product')+'<button class="button outline" data-source="detail" data-add="'+k+'">'+t('Ajouter au panier','زيدي للسلة')+'</button>'+orderButton(p,true)+'</div>'
 }else if(k==='menu')result='<nav class="links">'+one('footer .links').innerHTML+'</nav>';
 else if(k==='search')result='<input id="searchInput" type="search" aria-label="'+titles().search+'" placeholder="'+t('Rose, romarin, cheveux…','الورد، أزير، الشعر…')+'"><div id="matches"></div>';
 else if(k==='privacy')result='<p>'+t('Votre langue et votre panier sont enregistrés dans ce navigateur. Vous pouvez retirer chaque article du panier ou effacer les données du site dans votre navigateur.','اختيار اللغة والسلة كيتحفظو فهاد المتصفح. تقدري تحيدي كل منتج من السلة أو تمسحي بيانات الموقع فالمتصفح ديالك.')+'</p><p>'+t('Votre nom, téléphone, ville, adresse et les articles choisis servent à traiter la commande. En mode automatique, le site les transmet à Zoyot Bladi via WhatsApp lors de la confirmation. En mode manuel, vous envoyez le message dans WhatsApp. Ces coordonnées ne sont pas enregistrées dans le panier.','السميّة، الهاتف، المدينة، العنوان والمنتجات كنستعملوهم لمعالجة الطلب. فالإرسال التلقائي، الموقع كيصيفط هاد المعلومات لزيوت بلادي عبر واتساب ملي كتأكدي الطلب. فالإرسال اليدوي، نتي اللي كتصيفطي المساج فواتساب. معلومات التوصيل ما كتتسجّلش فالسلة.')+'</p>';
 else if(k==='bag'){
 let list=products.filter(p=>basket[p.key]);
 result=list.length?list.map(p=>'<div class="row">'+img(p)+'<div>'+link(p)+'<b>'+t(...p.name)+'</b></a><small class="minor">'+meta(p)+'</small><br>'+quantities(basket[p.key],p.key)+'</div><button class="remove" aria-label="'+t('Retirer','حيدي')+' '+t(...p.name)+'" data-remove="'+p.key+'">'+icon('close')+'</button></div>').join('')+'<p class="delivery">'+delivery()+'<span>'+amount(0)+'</span></p><p class="sum">'+totalLabel()+'<b>'+amount(orderTotal())+'</b></p>'+serviceSummary()+'<button class="button" data-open="order">'+t('Passer commande','كمّلي الطلب')+'</button>':'<p>'+t('Votre panier est vide.','السلّة ديالك خاوية.')+'</p>';
 result+='<a class="textlink" href="#collection">'+t('Voir la collection','شوفي المجموعة')+'</a>'
 }else if(k==='order')result=checkoutMarkup(items);
 inside.innerHTML=result;panel.scrollTop=0;document.dispatchEvent(new CustomEvent('zb-panel',{detail:k}));
 if(!panel.open)panel.showModal();
 if(k==='search'){one('#searchInput').focus();matches('');one('#searchInput').oninput=e=>matches(e.target.value)}
 else one('#close').focus({preventScroll:true});
 if(k==='order')bindCheckout(items,single);
}
function matches(value){
 const norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F'’]/g,'');
 let found=products.filter(p=>norm(value).split(/\s+/).every(w=>norm([p.key,...p.name,...p.summary,p.extra,...(p===pack?p.desc:[]),'huile زيت'].join(' ')).includes(w)));
 heading('#matches',found.map(p=>'<a class="row" href="#'+p.key+'" data-product="'+p.key+'">'+img(p)+'<div><b>'+t(...p.name)+'</b><span class="minor">'+meta(p)+'</span></div>'+icon('plus')+'</a>').join('')||'<p>'+t('Aucune huile trouvée. Essayez « rose » ou « amande ».','ما لقينا حتى منتج. جرّبي الورد أو اللوز.')+'</p>')
}
function ask(message,label){
 return `<a class="ask" href="${waLink(message)}" ${external}>${icon('whatsapp')}${label}</a>`;
}
function serviceSummary(){
 return '<p class="service-note">'+payment()+'</p>';
}
function serviceQuestions(){
 const law='https://adala.justice.gov.ma/api/uploads/2024/03/01/protection%20de%20consommateur-1709283839988.pdf#page=18';
 return [
  [t('Quels sont les frais et délais de livraison ?','شحال كياخد التوصيل وشحال الثمن ديالو؟'),delivery()+t(', dès le premier flacon.','، حتى إلا طلبتي غير قنينة وحدة.'),'livraison'],
  [t('Puis-je payer à la livraison ?','واش نقدر نخلّص عند الاستلام؟'),t('Oui, vous payez à la réception de votre colis, partout au Maroc. Aucun paiement en ligne n’est nécessaire.','إيه، كتخلّصي ملي كيوصلك الطلب فين ما كنتي فالمغرب. ما خاصك تخلّصي والو فالموقع.'),'paiement'],
  [t('Comment demander un retour ou un échange ?','كيفاش نقدر نرجّع أو نبدّل منتج؟'),
   t('Indiquez le produit et la date de réception par WhatsApp ou par e-mail. Pour un échange, précisez le produit souhaité afin de vérifier sa disponibilité. En cas de flacon cassé ou d’erreur, vous pouvez joindre une photo.','تواصلي معانا فواتساب أو بالإيميل وذكري المنتج وتاريخ الاستلام. للتبديل، قولي لينا شنو بغيتي باش نتأكدو واش متوفر. إلا وصلاتك قنينة مكسورة أو منتج آخر، تقدري ترفقي صورة.')+
   '<br><br>'+t('Pour les achats à distance éligibles, le délai de rétractation est de 7 jours dès réception, ou 30 jours si les informations requises ne sont pas confirmées par écrit. Aucun motif ni pénalité, hors frais de retour éventuels. Remboursement intégral dans les 15 jours suivant la rétractation. Des exceptions légales existent.','فالشراء عن بعد اللي كيشملو حق التراجع، عندك 7 أيام من نهار الاستلام، وكيولي الأجل 30 يوم إلا ما تأكداتش المعلومات المطلوبة كتابياً. بلا تبرير ولا غرامة، مع احتمال مصاريف الإرجاع. المبلغ كامل كيرجع فأجل أقصاه 15 يوم من التراجع. كاينين استثناءات قانونية.')+
   ' <a class="legal-source" href="'+law+'" '+external+'>'+t('Loi 31-08, art. 36 à 38 et 42','القانون 31.08، المواد 36 حتى 38 و42')+'</a>'+
   ask(t('Bonjour, je vous contacte pour un retour ou un échange. Quelle est la marche à suivre ?','سلام، بغيت نرجّع أو نبدّل منتج. شنو الخطوات اللي خاصني نتبع؟'),t('Contacter la Maison','تواصلي معانا')),'retours']
 ];
}
function productGuide(p){
 const name=t(...p.name);
 const care={
  Rose:['Soin de la peau. Vérifiez les zones d’application indiquées sur le flacon avant de l’utiliser.','للعناية بالبشرة. شوفي فالقنينة على شنو من مناطق تقدري تستعمليه.'],
  Almond:['Pour la peau ou les cheveux, suivez les indications propres à chaque usage. Vérifiez la composition si vous êtes allergique à l’amande.','للبشرة أو للشعر، تبعي التعليمات ديال كل استعمال. راجعي المكوّنات إلا كانت عندك حساسية من اللوز.'],
  Rosemary:['Pour les cheveux. Vérifiez le type d’huile et les consignes de dilution avant toute application. En cas de doute, attendez une confirmation.','للشعر. تأكدي من نوع الزيت وواش خاصّو التخفيف قبل الاستعمال. إلا ما كنتيش متأكدة، تسناي التوضيح.'],
  Blend:['Pour les cheveux. Vérifiez le temps de pose et les indications de rinçage propres à ce mélange.','للشعر. تأكدي من المدة اللي خاص الخلطة تبقى فالشعر وواش خاصها تتغسل.'],
  Pack:['Choisissez un flacon selon le soin souhaité. Respectez les consignes de chaque huile séparément.','اختاري القنينة على حساب العناية اللي بغيتي، وتبعي تعليمات كل زيت بوحدو.']
 };
 const labels={
  Rose:['Natural Rose Oil','زيت الورد الطبيعي'],
  Almond:['Natural Almonds Oil','زيت اللوز الطبيعي'],
  Rosemary:['Natural Rosemary Oil','زيت إكليل الجبل الطبيعي'],
  Blend:['خلطة الزيوت الطبيعية','خلطة الزيوت الطبيعية']
 };
 const composition=p===pack?t('Dans le pack, ','فالباك كاينين ')+oils.map(o=>t(...o.name)).join(t(' · ','، '))+'. ':t('Le flacon indique « '+labels[p.key][0]+' ». ','المكتوب على القنينة هو «'+labels[p.key][1]+'». ');
 const info=t('Pour connaître tous les ingrédients, demandez la composition avant votre commande.','إلا بغيتي تعرفي المكوّنات كاملة، طلبي منّا اللائحة قبل ما تأكدي الطلب.');
 const precautions=t('Lavez-vous les mains avant utilisation. Suivez les précautions de l’étiquette et refermez le flacon après usage.','غسلي يديك قبل الاستعمال، تبعي الاحتياطات اللي فالملصق وسدّي القنينة مزيان من بعد.');
 const details=(title,body)=>'<details><summary>'+title+icon('plus')+'</summary><p>'+body+'</p></details>';
 return '<div class="guide">'+
  details(t('Ingrédients','المكوّنات'),composition+info+ask(t('Bonjour, puis-je avoir la liste complète des ingrédients de ce produit ? ','سلام، ممكن تصيفطو ليا المكوّنات كاملة ديال ')+name,t('Demander la composition','طلبي المكوّنات')))+
  details(t('Mode d’emploi et précautions','الاستعمال والاحتياطات'),t(...care[p.key])+' '+precautions+ask(t('Bonjour, pouvez-vous préciser la quantité, la fréquence et les précautions pour ce soin ? ','سلام، بغيت نعرف الكمية وعدد المرات والاحتياطات ديال ')+name,t('Demander le mode d’emploi','طلبي طريقة الاستعمال')))+
  details(t('Livraison, paiement et retours','التوصيل والأداء والإرجاع'),delivery()+'. '+payment()+'. <a class="legal-source" href="#retours">'+t('Retours et échanges','الإرجاع والتبديل')+'</a>')+'</div>';
}
function ritualSteps(key){
 const skin=key==='peau';
 const steps=[
  t('Lavez-vous les mains et vérifiez les indications du flacon choisi.','غسلي يديك وقراي التعليمات ديال القنينة اللي اختاريتي.'),
  skin?t('Prélevez à la pipette la quantité indiquée pour la zone à traiter.','خدي بالقطّارة الكمية المذكورة للمنطقة اللي بغيتي تعتاني بها.'):t('Vérifiez où appliquer le soin et si une dilution est nécessaire avant de le doser.','تأكدي فين خاصك تديري الزيت وواش خاصو التخفيف قبل ما تعبّري الكمية.'),
  skin?t('Appliquez uniquement sur les zones prévues, puis refermez le flacon.','استعمليه غير فالمناطق المذكورة وسدّي القنينة من بعد.'):t('Respectez le temps de pose et les instructions de rinçage du produit choisi.','تبعي المدة وطريقة الغسل المذكورين فتعليمات المنتج اللي اختاريتي.')
 ];
 return `<details class="steps"><summary>${t('Les gestes du rituel','خطوات العناية')}${icon('plus')}</summary><ol>${steps.map(x=>'<li>'+x+'</li>').join('')}</ol></details>`;
}
function renderBoutique(){
 const rituals=[
  ['peau',t('Pour la <em>peau</em>','للبشرة'),t('La rose pour un soin dédié à la peau. L’amande pour partager un même flacon entre peau et cheveux.','اختاري الورد إلا كنتي باغية عناية خاصة بالبشرة، أو اللوز إلا بغيتي قنينة وحدة للبشرة والشعر.'),[oils[0],oils[1]]],
  ['cheveux',t('Pour les <em>cheveux</em>','للشعر'),t('Choisissez l’azir pour un rituel au romarin, ou le mélange capillaire pour réunir plusieurs huiles en un seul geste.','اختاري أزير لروتين بإكليل الجبل، أو خلطة الشعر إلا بغيتي تجمعي عدة زيوت فقنينة وحدة.'),[oils[2],oils[3]]]
 ];
 heading('#rituels',`<div class="intro"><div class="eyebrow">${t('La peau et les cheveux','البشرة والشعر')}</div><h2 id="ritual-title">${t('Nos <em>rituels</em>','روتين العناية')}</h2></div>
 <div class="rituals-grid">${rituals.map(([key,title,copy,pair])=>`<article>
 <div class="ritual-photo"><img loading="lazy" decoding="async" src="assets/rituel-${key}.webp" alt=""></div>
 <h3>${title}</h3><p>${copy}</p>
 <div class="ritual-links">${ritualSteps(key)}${pair.map(p=>link(p)+t(...p.name)+icon('plus')+'</a>').join('')}</div></article>`).join('')}</div>`);
 const reasons=[
  ['dropper',t('Le geste précis','قطرة بقطرة'),t('Une pipette pour doser chaque huile, dans un flacon en verre de 50 ml.','كل زيت فقنينة زجاجية ديال 50 مل مع قطّارة باش تتحكّمي فالكمية.')],
  ['parcel',t('La collection complète','المجموعة كاملة'),t('Quatre huiles pour ','أربع زيوت بـ')+amount(price(pack))+'. '+savings()+t(' par rapport à l’achat séparé.',' مقارنة مع شراء كل قنينة بوحدها.')],
  ['truck',t('La livraison offerte','التوصيل مجاني'),t('Partout au Maroc en 24 à 48 h. ','فالمغرب كامل فـ 24 حتى 48 ساعة. ')+payment()+'.']
 ];
 heading('#pourquoi',`<h2 id="why-title">${t('Pourquoi <em>Zoyot Bladi</em> ?','علاش زيوت بلادي؟')}</h2><div class="reasons">${reasons.map(([symbol,label,copy])=>`<div>${icon(symbol)}<h3>${label}</h3><p>${copy}</p></div>`).join('')}</div>`);
 reviewForm();
}
function reviewMessage(key,rating,words,consent){
 const p=products.find(p=>p.key===key);
 return [t('Mon avis sur ','رأيي فـ ')+t(...p.name),'★'.repeat(rating)+' ('+rating+'/5)',words.trim(),
  consent?t('J’accepte la publication anonyme de cet avis sur le site.','موافقة يتنشر هاد الرأي فالموقع بلا سميتي.'):t('Avis privé, merci de ne pas publier.','هاد الرأي خاص، عافاكم ما تنشروهش.')].join('\n')
}
function reviewForm(){
 heading('#avis',`<div class="review-copy"><div class="eyebrow">${t('À vous la parole','الكلمة ليك')}</div>
 <h2 id="reviews-title">${t('Avis <em>clients</em>','آراء الزبناء')}</h2>
 <p>${t('Quel soin avez-vous essayé ? Racontez-nous votre expérience. Votre avis reste privé sauf si vous acceptez sa publication.','شنو جرّبتي من زيوتنا؟ حكي لينا على تجربتك. ما كننشروش رأيك بلا موافقتك.')}</p></div>
 <form id="review-form"><label for="review-product">${t('Votre soin','المنتج اللي جرّبتي')}</label>
 <select id="review-product" required><option value="">${t('Choisir un produit','اختاري المنتج')}</option>${products.map(p=>`<option value="${p.key}">${t(...p.name)}</option>`).join('')}</select>
 <fieldset><legend>${t('Votre note','التقييم ديالك')}</legend><div class="rating" dir="ltr">${[1,2,3,4,5].map(i=>`<label><input type="radio" name="score" required value="${i}" aria-label="${i}${t(' sur 5',' من 5')}">${icon('star')}</label>`).join('')}</div></fieldset>
 <label for="review-text">${t('Votre expérience','التجربة ديالك')}</label>
 <textarea id="review-text" rows="3" maxlength="500" required placeholder="${t('Ce que vous avez aimé ou ce qui pourrait changer…','شنو عجبك وشنو نقدروا نحسّنو؟')}"></textarea>
 <label class="permission"><input id="publish-review" type="checkbox">${t('J’accepte que mon avis soit publié sans mon nom sur ce site.','موافقة يتنشر رأيي فالموقع بلا سميتي.')}</label>
 <button class="button" type="submit">${icon('whatsapp')}${t('Partager via WhatsApp','شاركي رأيك فواتساب')}</button></form>`);
 const message=one('#review-text');
 message.oninput=()=>message.setCustomValidity('');
 one('#review-form').onsubmit=e=>{
  e.preventDefault();
  if(!message.value.trim()){message.setCustomValidity(t('Écrivez votre avis.','كتبي رأيك.'));message.reportValidity();return}
  const body=reviewMessage(one('#review-product').value,Number(e.currentTarget.elements.score.value),message.value,one('#publish-review').checked);
  window.open(waLink(body),'_blank','noopener,noreferrer');
 };
}

const language=open=>{one('#languages').hidden=!open;one('#lang').setAttribute('aria-expanded',String(open))};
document.addEventListener('click',event=>{
 let el=event.target.closest('button,a');
 if(el?.id==='lang'){language(one('#languages').hidden);return}
 language(false);
 if(event.target===panel){let box=panel.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right)panel.close()}
 if(!el)return;
 if(el.hash==='#retours'||el.hash==='#livraison')one(el.hash).open=true;
 let d=el.dataset;
 if(d.lang){arabic=d.lang==='ar';save('ar',arabic);render()}
 else if(d.order){
  const product=products.find(p=>p.key===d.order);
  if(product)draw('order',product,d.source==='detail'&&view===product.key?quantity:1);
 }
 else if(d.open)draw(d.open);
 else if(d.product){event.preventDefault();draw(d.product)}
 else if(d.slide!==undefined)slide(Number(d.slide));
 else if(d.add){basket[d.add]=Math.min(99,(basket[d.add]||0)+(d.source==='detail'&&view===d.add?quantity:1));updateCount();draw('bag')}
 else if(d.remove){delete basket[d.remove];updateCount();draw('bag')}
 else if(d.adjust){
 const q=el.parentElement;let v=Math.max(1,Math.min(99,(d.key==='product'?quantity:basket[d.key])+Number(d.adjust)));
 if(d.key==='product')quantity=v;
 else{basket[d.key]=v;updateCount();const total=one('.sum b');if(total)total.textContent=amount(orderTotal())}
 q.querySelector('span').textContent=v;q.firstElementChild.disabled=v<=1;q.lastElementChild.disabled=v>=99
 }else if(el.id==='close'||el.matches('a[href^="#"]'))panel.close()
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')language(false);
 if(!panel.open&&one('.hero').getBoundingClientRect().bottom>160&&['ArrowLeft','ArrowRight'].includes(e.key))slide(current+(e.key==='ArrowRight'?1:-1))
});
let touch;
one('.hero').addEventListener('touchstart',e=>touch=e.touches[0],{passive:true});
one('.hero').addEventListener('touchend',e=>{let a=e.changedTouches[0];if(touch&&Math.abs(a.clientX-touch.clientX)>55&&Math.abs(a.clientY-touch.clientY)<55)slide(current+(a.clientX<touch.clientX?1:-1))},{passive:true});
one('.scene img').dataset.key='Rose';
render();
if(keys.includes(location.hash.slice(1)))draw(location.hash.slice(1));
if(['#retours','#livraison'].includes(location.hash))one(location.hash).open=true;
