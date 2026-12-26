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
const delivery=()=>t('Livraison gratuite partout au Maroc','التوصيل مجاني فالمغرب كامل');
const savings=()=>t('Économisez ','وفّري ')+amount(oils.reduce((sum,p)=>sum+price(p),0)-price(pack));
const icon=k=>'<svg class="ic" aria-hidden="true"><use href="#i-'+k+'"/></svg>';
const img=p=>'<img src="assets/'+(p.image||p.key)+'.webp" alt="" loading="lazy">';
const link=p=>'<a href="#'+p.key+'" data-product="'+p.key+'">';
const heading=(el,s)=>one(el).innerHTML=s;
const messageHelp=()=>t('Ajoutez votre ville pour confirmer le délai et les moyens de paiement. Envoyez la demande sur WhatsApp ou copiez-la pour Instagram.','زيدي مدينتك باش نأكدو ليك مدة التوصيل وطرق الأداء. صيفطي الطلب فواتساب أو نسخيه لإنستغرام.');
const waLink=message=>whatsappUrl+'?text='+encodeURIComponent(message);
const external='target="_blank" rel="noopener noreferrer"';
function orderMessage(items){
 const total=items.reduce((sum,[p,n])=>sum+price(p)*n,0);
 return [
  t('Bonjour Zoyot Bladi, je souhaite commander','سلام زيوت بلادي، بغيت نطلب'),
  ...items.map(([p,n])=>n+' × '+t(...p.name)+' ('+size(p)+') — '+amount(n*price(p))),
  delivery(),totalLabel()+' — '+amount(total),
  t('Quel est le délai prévu pour ma ville ? Le paiement à la livraison est-il possible ?','شحال غادي ياخد التوصيل لمدينتي؟ واش نقدر نخلّص عند الاستلام؟')
 ].join('\n');
}
function directOrder(p,n=1){return waLink(orderMessage([[p,n]]))}
function orderLink(p,detail=false){
 const label=t('Commander maintenant','طلبي دابا');
 return `<a class="${detail?'button express':'quick-order'}" ${detail?'id="direct-order"':''} href="${directOrder(p)}" ${external} aria-label="${label} · ${t(...p.name)} · WhatsApp">${icon('whatsapp')}${label}</a>`;
}
function packCard(){
 return `<article class="pack">
  <a href="#Pack" data-product="Pack" aria-label="${t(...pack.name)}">${img(pack)}<span class="pack-badge">${savings()}</span></a>
  <div>
   <span class="pack-size">${size(pack)}</span>
   <h3>${link(pack)}${t(...pack.name)}</a></h3>
   <p class="pack-summary">${t(...pack.summary)}</p>
   <strong>${amount(price(pack))}</strong>
   <span class="pack-delivery">${delivery()}</span>
   <button class="button cream" data-add="Pack">${t('Ajouter le pack au panier','زيدي الباك للسلة')}</button>
   ${orderLink(pack)}
  </div>
 </article>`;
}
function render(){
 document.documentElement.lang=t('fr','ar');document.documentElement.dir=t('ltr','rtl');
 document.title=t('Zoyot Bladi — Huiles naturelles pour la peau et les cheveux','زيوت بلادي — زيوت طبيعية للبشرة والشعر');
 heading('.shipping-banner',icon('flower')+delivery()+icon('flower'));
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
 heading('.catalog',packCard()+oils.map(p=>'<article class="item" data-oil="'+p.key+'">'+link(p)+'<div class="visual"><img src="assets/'+p.key+'.webp" loading="lazy" alt=""><img class="alternate" src="assets/hero-'+p.key+'.webp" loading="lazy" alt=""><span class="discover-more">'+t("Découvrir","اكتشفي الزيت")+'</span></div><h3>'+t(...p.name)+'</h3><p class="oil-summary">'+t(...p.summary)+'</p><small>'+meta(p)+'</small></a><button class="add" aria-label="'+t('Ajouter au panier','زيدي للسلة')+' · '+t(...p.name)+'" data-add="'+p.key+'">'+icon('plus')+'</button>'+orderLink(p)+'</article>').join(''));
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
 [t('Comment préparer ma commande ?','كيفاش نوجد الطلب ديالي؟'),t('Ajoutez les huiles à votre panier, ajustez les quantités et préparez votre message. ','زيدي الزيوت للسلة، اختاري الكمية ووجّدي الرسالة. ')+messageHelp()],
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
function titles(){return{menu:'Menu',search:t('Recherche','البحث'),bag:t('Mon panier','سلّتي'),privacy:t('Confidentialité','الخصوصية'),order:t('Ma demande','رسالة الطلب')}}
function updateCount(){
 let n=Object.values(basket).reduce((a,b)=>a+b,0);
 one('#count').textContent=n;one('.basket').ariaLabel=titles().bag+' · '+n;
 save('bag',basket)
}
function quantities(q,key){
 return '<div class="qty" dir="ltr"><button aria-label="'+t('Diminuer','نقصي')+'" data-adjust="-1" data-key="'+key+'" '+(q===1?'disabled':'')+'>'+icon('minus')+'</button><span aria-live="polite">'+q+'</span><button aria-label="'+t('Augmenter','زيدي')+'" data-adjust="1" data-key="'+key+'" '+(q>=99?'disabled':'')+'>'+icon('plus')+'</button></div>'
}
function draw(k){
 view=k;const p=products.find(o=>o.key===k);
 one('#panelTitle').textContent=p?t(...p.name):titles()[k];
 let result='';
 if(p){
 quantity=1;
 result='<div class="detailBox"><img class="detail" src="assets/'+(p.image||p.key)+'.webp" alt="'+t(...p.name)+'"></div><div class="label">'+meta(p)+'</div><div class="delivery">'+icon('flower')+delivery()+'</div>'+(p===pack?'<b>'+savings()+'</b>':'')+'<p class="product-description">'+t(...p.desc)+'</p><span class="minor">'+(p===pack?t('4 flacons en verre avec pipette','4 قنينات زجاجية مع قطّارة لكل وحدة'):t('Flacon en verre avec pipette','قنينة زجاجية مع قطّارة'))+'</span>'+productGuide(p)+'<div class="buy">'+quantities(1,'product')+'<button class="button outline" data-source="detail" data-add="'+k+'">'+t('Ajouter au panier','زيدي للسلة')+'</button>'+orderLink(p,true)+'</div>'
 }else if(k==='menu')result='<nav class="links">'+one('footer .links').innerHTML+'</nav>';
 else if(k==='search')result='<input id="searchInput" type="search" aria-label="'+titles().search+'" placeholder="'+t('Rose, romarin, cheveux…','الورد، أزير، الشعر…')+'"><div id="matches"></div>';
 else if(k==='privacy')result='<p>'+t('Votre langue et votre panier sont enregistrés dans ce navigateur. Vous pouvez retirer chaque article du panier ou effacer les données du site dans votre navigateur.','اختيار اللغة والسلة كيتحفظو فهاد المتصفح. تقدري تحيدي كل منتج من السلة أو تمسحي بيانات الموقع فالمتصفح ديالك.')+'</p><p>'+t('Le site ne demande ni adresse ni paiement. Les informations que vous décidez d’envoyer par messagerie sont traitées selon les règles du service choisi.','الموقع ما كيطلب لا عنوان لا أداء. المعلومات اللي كتختاري تصيفطي عبر تطبيقات التواصل كتخضع لشروط التطبيق اللي اخترتي.')+'</p>';
 else if(k==='bag'){
 let list=products.filter(p=>basket[p.key]);
 result=list.length?list.map(p=>'<div class="row">'+img(p)+'<div>'+link(p)+'<b>'+t(...p.name)+'</b></a><small class="minor">'+meta(p)+'</small><br>'+quantities(basket[p.key],p.key)+'</div><button class="remove" aria-label="'+t('Retirer','حيدي')+' '+t(...p.name)+'" data-remove="'+p.key+'">'+icon('close')+'</button></div>').join('')+'<p class="delivery">'+delivery()+'<span>'+amount(0)+'</span></p><p class="sum">'+totalLabel()+'<b>'+amount(orderTotal())+'</b></p>'+serviceSummary()+'<button class="button" data-open="order">'+t('Préparer ma demande','وجّدي رسالة الطلب')+'</button>':'<p>'+t('Votre panier est vide.','السلّة ديالك خاوية.')+'</p>';
 result+='<a class="textlink" href="#collection">'+t('Voir la collection','شوفي المجموعة')+'</a>'
 }else if(k==='order'){
 result='<p>'+messageHelp()+'</p><textarea id="note" aria-label="'+titles().order+'" rows="7"></textarea><a class="button" id="wa" target="_blank" rel="noopener noreferrer">'+t('Ouvrir WhatsApp','فتحي واتساب')+'</a><button class="button outline" id="copy">'+t('Copier le message','نسخي الرسالة')+'</button><div role="status" id="result"></div>';
 if(settings.instagram)result+='<a class="button outline" href="https://ig.me/m/'+settings.instagram+'" target="_blank" rel="noopener">Instagram</a>';
 if(navigator.share)result+='<button class="button outline" id="share">'+t('Partager la demande','شاركي الطلب')+'</button>';
 result+='<button class="textlink" data-open="bag">'+t('Modifier le panier','بدّلي السلة')+'</button>'
 }
 inside.innerHTML=result;panel.scrollTop=0;document.dispatchEvent(new CustomEvent('zb-panel',{detail:k}));
 if(!panel.open)panel.showModal();
 if(k==='search'){one('#searchInput').focus();matches('');one('#searchInput').oninput=e=>matches(e.target.value)}
 else one('#close').focus({preventScroll:true});
 if(k==='order'){
 const note=one('#note');
 note.value=orderMessage(products.filter(p=>basket[p.key]).map(p=>[p,basket[p.key]]));
 const wa=one('#wa');
 note.oninput=()=>wa.href=waLink(note.value);
 note.oninput();
 one('#copy').onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(note.value);ok=true}catch{note.select();try{ok=document.execCommand('copy')}catch{}}
 one('#result').textContent=ok?t('Message copié. Collez-le dans votre conversation.','تنسخات الرسالة. لصقيها فالمحادثة.'):t('Sélectionnez le texte et copiez-le.','اختاري النص ونسخيه.')};
 if(one('#share'))one('#share').onclick=async()=>{try{await navigator.share({text:note.value})}catch(e){if(e.name!=='AbortError')one('#result').textContent=t('Copiez le message pour le partager.','نسخي الرسالة باش تشاركيها.')}};
 }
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
 return '<p class="service-note">'+t('Délai selon votre ville. Vérifiez la possibilité de payer à la livraison avant de confirmer.','المدة حسب المدينة. تأكدي من إمكانية الأداء عند الاستلام قبل ما تأكدي الطلب.')+'</p>';
}
function serviceQuestions(){
 const law='https://adala.justice.gov.ma/api/uploads/2024/03/01/protection%20de%20consommateur-1709283839988.pdf#page=18';
 return [
  [t('Livraison au Maroc · Quel délai ?','التوصيل فالمغرب · شحال كيستغرق؟'),delivery()+t('. Le délai dépend de votre destination. Indiquez votre ville dans la demande pour obtenir une date estimée avant de confirmer votre commande.','. المدة كتختلف حسب المدينة. عطينا اسم مدينتك باش نعطيوك التاريخ التقريبي قبل ما تأكدي الطلب.')+ask(t('Bonjour, je voudrais connaître la date de livraison estimée pour ma ville.','سلام، بغيت نعرف شحال كياخد التوصيل لمدينتي.'),t('Demander un délai','سولي على المدة')),'livraison'],
  [t('Puis-je payer à la livraison ?','واش نقدر نخلّص عند الاستلام؟'),t('Aucun paiement sur le site. Nous vérifions avec vous si le paiement à la livraison est proposé dans votre ville. Votre message WhatsApp inclut déjà cette question.','ما كاين حتى أداء فالموقع. خاصنا نأكدو ليك واش الأداء عند الاستلام متوفر فمدينتك. هاد السؤال راه موجود فرسالة الطلب فواتساب.'),'paiement'],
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
  details(t('Livraison, paiement et retours','التوصيل والأداء والإرجاع'),delivery()+t('. Délai et paiement à la livraison à confirmer selon votre ville. ','. المدة وإمكانية الأداء عند الاستلام خاصها التأكيد حسب مدينتك. ')+'<a class="legal-source" href="#retours">'+t('Retours et échanges','الإرجاع والتبديل')+'</a>')+'</div>';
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
  ['truck',t('La livraison offerte','التوصيل مجاني'),t('Partout au Maroc, dès le premier flacon.','للمغرب كامل، حتى إلا طلبتي قنينة وحدة.')]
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
 else if(d.open)draw(d.open);
 else if(d.product){event.preventDefault();draw(d.product)}
 else if(d.slide!==undefined)slide(Number(d.slide));
 else if(d.add){basket[d.add]=Math.min(99,(basket[d.add]||0)+(d.source==='detail'&&view===d.add?quantity:1));updateCount();draw('bag')}
 else if(d.remove){delete basket[d.remove];updateCount();draw('bag')}
 else if(d.adjust){
 const q=el.parentElement;let v=Math.max(1,Math.min(99,(d.key==='product'?quantity:basket[d.key])+Number(d.adjust)));
 if(d.key==='product'){quantity=v;one('#direct-order').href=directOrder(products.find(p=>p.key===view),v)}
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
