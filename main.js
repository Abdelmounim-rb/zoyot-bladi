'use strict';
const settings={instagram:'',whatsapp:'',prices:{}};
const one=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
const panel=one('#drawer'),inside=one('#inside');
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem('zb-'+k))??f}catch{return f}};
const save=(k,v)=>{try{localStorage.setItem('zb-'+k,JSON.stringify(v))}catch{}};
let arabic=read('ar',false),basket=read('bag',{}),current=0,view='',quantity=1;
const t=(fr,ar)=>arabic?ar:fr;
const products=[
{key:'Rose',name:['Huile de rose','زيت الورد'],extra:'rose ورد peau بشرة',desc:['Une huile couleur rubis pour votre rituel de soin de la peau. Un geste à garder pour soi, du premier éclat du matin à la fin de la journée.','زيت بلون الياقوت الأحمر لروتين العناية بالبشرة. كيبان لونو من خلال الزجاج الشفاف مع كل قطرة.']},
{key:'Almond',name:['Huile d’amande','زيت اللوز'],extra:'لوز almond cheveux peau شعر بشرة',desc:['L’amande accompagne deux rituels dans un seul flacon. Un format à garder à portée de main pour les soins de la peau et des cheveux.','قنينة وحدة لروتين العناية بالبشرة والشعر. لون زيت اللوز ذهبي والقطّارة كتخليك تتحكّمي فالكمية.']},
{key:'Rosemary',name:['Huile de romarin','زيت إكليل الجبل'],extra:'rosemary ازير أزير اكليل الجبل شعر cheveux',desc:['Au Maroc, on l’appelle aussi azir. Le romarin trouve sa place dans notre collection d’huiles pour les cheveux, en flacon de 50 ml.','إكليل الجبل، اللي كنعرفوه فالمغرب باسم أزير. اخترناه لمجموعة زيوت العناية بالشعر فقنينة ديال 50 مل.']},
{key:'Blend',name:['Mélange capillaire','خلطة الزيوت الطبيعية'],extra:'hair blend cheveux شعر خلطة مزيج huiles',desc:['Plusieurs huiles naturelles réunies dans une formule dédiée aux cheveux. Le mélange est déjà prêt, sans avoir à doser chaque huile séparément.','مجموعة من الزيوت الطبيعية للعناية بالشعر فخلطة وحدة واجدة، بلا ما تحتاجي تعبّري كل زيت بوحدو.']}
];
let keys=products.map(p=>p.key);
basket=Object.fromEntries(Object.entries(basket).filter(([k,n])=>keys.includes(k)&&Number.isInteger(n)&&n>0&&n<=99));
const price=p=>settings.prices[p.key],size=()=>t('50 ml','50 مل'),amount=n=>n+t(' DH',' درهم');
const meta=p=>size()+(price(p)?'  ·  '+amount(price(p)):'');
const icon=k=>'<svg class="ic" aria-hidden="true"><use href="#i-'+k+'"/></svg>';
const img=p=>'<img src="assets/'+p.key+'.webp" alt="">';
const link=p=>'<a href="#'+p.key+'" data-product="'+p.key+'">';
const heading=(el,s)=>one(el).innerHTML=s;
const messageHelp=()=>t('Copiez la liste et envoyez-la par message privé à Zoyot Bladi sur Instagram. Nous vous confirmerons le prix et la livraison avant toute commande.','نسخي اللائحة وصيفطيها لزيوت بلادي فالخاص على إنستغرام. نأكدو معاك الثمن والتوصيل قبل ما تكمّلي الطلب.');
function render(){
 document.documentElement.lang=t('fr','ar');document.documentElement.dir=t('ltr','rtl');
 document.title=t('Zoyot Bladi — Huiles naturelles pour la peau et les cheveux','زيوت بلادي — زيوت طبيعية للبشرة والشعر');
 const nav=[['collection',t('Nos huiles','زيوتنا')],['maison',t('La Maison','قصّتنا')],['faq',t('Questions','أسئلة شائعة')]].map(([id,label])=>'<a href="#'+id+'">'+label+'</a>').join('');
 all('.links').forEach(el=>el.innerHTML=nav);
 heading('#lang span',t('FR','عربي'));one('#lang').ariaLabel=t('Langue, français','اللغة، العربية');
 all('[data-open]').forEach(el=>el.ariaLabel=titles()[el.dataset.open]);
 one('#close').ariaLabel=t('Fermer','إغلاق');
 heading('#kicker',icon('flower')+t('Huiles naturelles','زيوت طبيعية'));
 heading('h1',t('<span>La beauté</span><em>au naturel.</em>','<span>جمالك</span><em>على طبيعتو</em>'));
 heading('#discover',t('Découvrir la collection','اكتشفي المجموعة'));
 one('.dots').ariaLabel=t('Huiles à la une','زيوت مختارة');
 heading('.dots',products.map((p,i)=>'<button aria-label="'+t(...p.name)+'" data-slide="'+i+'"></button>').join(''));
 slide(current);
 heading('.intro .eyebrow',t('La collection','المجموعة'));
 heading('.intro h2',t('Nos huiles <em>signature</em>','زيوتنا المميّزة'));
 heading('#filters',[t('Toutes les huiles','كل الزيوت'),t('Peau','البشرة'),t('Cheveux','الشعر')].map((v,i)=>'<button data-filter="'+i+'" aria-pressed="'+(i===0)+'">'+v+'</button>').join(''));
 one('#filters').ariaLabel=t('Choisir votre rituel','اختاري نوع العناية');
 heading('.catalog',products.map(p=>'<article class="item" data-oil="'+p.key+'">'+link(p)+'<div class="visual"><img src="assets/'+p.key+'.webp" loading="lazy" alt=""><img class="alternate" src="assets/hero-'+p.key+'.webp" loading="lazy" alt=""><span class="discover-more">'+t("Découvrir","اكتشفي الزيت")+'</span></div><h3>'+t(...p.name)+'</h3><small>'+meta(p)+'</small></a><button class="add" aria-label="'+t('Ajouter au panier','زيدي للسلة')+' · '+t(...p.name)+'" data-add="'+p.key+'">'+icon('plus')+'</button></article>').join(''));
 heading('.prose .eyebrow',t('La Maison','عن زيوت بلادي'));
 heading('.prose h2',t('Une goutte de chez nous, <em>un instant à soi.</em>','قطرة من بلادي<br>ولحظة ليا'));
 heading('.prose p',t('Au Maroc, les huiles ont une place familière dans nos gestes de beauté. Chez Zoyot Bladi, nous en avons choisi quatre pour accompagner ces moments, de la rose pour la peau au romarin pour les cheveux.','فالدار المغربية، الزيوت عندها بلاصتها فروتين الجمال. فزيوت بلادي اخترنا ليك أربع قنينات، من الورد للبشرة حتى لأزير للشعر. كل وحدة عندها مكانها فاللحظة اللي كتخصّصي لراسك.'));
 heading('.prose a',t('Explorer les huiles','اكتشفي الزيوت'));
 heading('#faq .eyebrow',t('À votre écoute','حنا معاك'));
 heading('#faq h2',t('Vos <em>questions</em>','أسئلة شائعة'));
 const faqs=[
 [t('Quelle huile choisir ?','كيفاش نختار الزيت ديالي؟'),t('Pour la peau, découvrez la rose ou l’amande. Pour les cheveux, choisissez entre le romarin, l’amande et notre mélange capillaire.','للبشرة عندك الورد واللوز. للشعر عندك إكليل الجبل واللوز وخلطة الزيوت الطبيعية.')],
 [t('Quel est le format des flacons ?','شحال كتساع كل قنينة؟'),t('Les quatre huiles sont proposées en flacon de verre transparent de 50 ml avec une pipette compte-gouttes.','كل قنينة فيها 50 مل، بزجاج شفاف وقطّارة.')],
 [t('Comment préparer ma commande ?','كيفاش نوجد الطلب ديالي؟'),t('Ajoutez les huiles à votre panier, ajustez les quantités et préparez votre message. ','زيدي الزيوت للسلة، اختاري الكمية ووجّدي الرسالة. ')+messageHelp()],
 [t('Comment connaître les frais de livraison ?','شحال ثمن التوصيل؟'),t('Précisez votre ville dans votre message pour connaître les frais et le délai de livraison avant de confirmer.','كتبي لينا المدينة ديالك فالرسالة باش نأكدو معاك ثمن ومدة التوصيل قبل ما تأكدي الطلب.')]
 ];
 heading('#answers',faqs.map(([q,a])=>'<details><summary>'+q+icon('plus')+'</summary><p>'+a+'</p></details>').join(''));
 heading('[data-open=privacy]',titles().privacy);
 updateCount();document.dispatchEvent(new Event('zb-render'));
}
function slide(index){
 current=(index+products.length)%products.length;
 const p=products[current];
 const imgs=one('.scene');let next=imgs.querySelector('[data-key="'+p.key+'"]');
 if(!next){next=new Image();next.src='assets/hero-'+p.key+'.webp';next.alt='';next.dataset.key=p.key;imgs.append(next)}
 const show=()=>{if(products[current]!==p||!next.naturalWidth)return;imgs.querySelectorAll('img').forEach(n=>n.classList.toggle('active',n===next))};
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
 result='<div class="detailBox"><img class="detail" src="assets/'+k+'.webp" alt="'+t(...p.name)+'"></div><div class="label">'+meta(p)+'</div><p>'+t(...p.desc)+'</p><span class="minor">'+t('Flacon en verre avec pipette','قنينة زجاجية مع قطّارة')+'</span><div class="buy">'+quantities(1,'product')+'<button class="button" data-add="'+k+'">'+t('Ajouter au panier','زيدي للسلة')+'</button></div>'
 }else if(k==='menu')result='<nav class="links">'+one('header .links').innerHTML+'</nav>';
 else if(k==='search')result='<input id="searchInput" type="search" aria-label="'+titles().search+'" placeholder="'+t('Rose, romarin, cheveux…','الورد، أزير، الشعر…')+'"><div id="matches"></div>';
 else if(k==='privacy')result='<p>'+t('Votre langue et votre panier sont enregistrés dans ce navigateur. Vous pouvez retirer chaque article du panier ou effacer les données du site dans votre navigateur.','اختيار اللغة والسلة كيتحفظو فهاد المتصفح. تقدري تحيدي كل منتج من السلة أو تمسحي بيانات الموقع فالمتصفح ديالك.')+'</p><p>'+t('Le site ne demande ni adresse ni paiement. Les informations que vous décidez d’envoyer par messagerie sont traitées selon les règles du service choisi.','الموقع ما كيطلب لا عنوان لا أداء. المعلومات اللي كتختاري تصيفطي عبر تطبيقات التواصل كتخضع لشروط التطبيق اللي اخترتي.')+'</p>';
 else if(k==='bag'){
 let list=products.filter(p=>basket[p.key]);
 result=list.length?list.map(p=>'<div class="row">'+img(p)+'<div>'+link(p)+'<b>'+t(...p.name)+'</b></a><small class="minor">'+meta(p)+'</small><br>'+quantities(basket[p.key],p.key)+'</div><button class="remove" aria-label="'+t('Retirer','حيدي')+' '+t(...p.name)+'" data-remove="'+p.key+'">'+icon('close')+'</button></div>').join('')+(list.every(price)?'<p class="sum">'+t('Sous-total','المجموع')+'<b>'+amount(list.reduce((s,p)=>s+basket[p.key]*price(p),0))+'</b></p>':'')+'<button class="button" data-open="order">'+t('Préparer ma demande','وجّدي رسالة الطلب')+'</button><p class="minor">'+t('Prix et livraison à confirmer par message.','كنأكدو الثمن والتوصيل بالرسالة.')+'</p>':'<p>'+t('Votre panier est vide.','السلّة ديالك خاوية.')+'</p>';
 result+='<a class="textlink" href="#collection">'+t('Voir la collection','شوفي المجموعة')+'</a>'
 }else if(k==='order'){
 result='<p>'+messageHelp()+'</p><textarea id="note" aria-label="'+titles().order+'" rows="7"></textarea><button class="button" id="copy">'+t('Copier le message','نسخي الرسالة')+'</button><div role="status" id="result"></div>';
 if(settings.instagram)result+='<a class="button outline" href="https://ig.me/m/'+settings.instagram+'" target="_blank" rel="noopener">Instagram</a>';
 if(settings.whatsapp)result+='<a class="button outline" id="wa" target="_blank" rel="noopener">WhatsApp</a>';
 if(navigator.share)result+='<button class="button outline" id="share">'+t('Partager la demande','شاركي الطلب')+'</button>';
 result+='<button class="textlink" data-open="bag">'+t('Modifier le panier','بدّلي السلة')+'</button>'
 }
 inside.innerHTML=result;panel.scrollTop=0;document.dispatchEvent(new CustomEvent('zb-panel',{detail:k}));
 if(!panel.open)panel.showModal();
 if(k==='search'){one('#searchInput').focus();matches('');one('#searchInput').oninput=e=>matches(e.target.value)}
 else one('#close').focus({preventScroll:true});
 if(k==='order'){
 const note=one('#note');
 note.value=[t('Bonjour Zoyot Bladi, je souhaite commander','سلام زيوت بلادي، بغيت نطلب'),...products.filter(p=>basket[p.key]).map(p=>basket[p.key]+' × '+t(...p.name)+' ('+size()+')'),t('Pouvez-vous me confirmer le prix et la livraison ? Merci.','ممكن تأكدو ليا الثمن والتوصيل؟ شكراً.')].join('\n');
 if(one('#wa')){note.oninput=()=>one('#wa').href='https://wa.me/'+settings.whatsapp+'?text='+encodeURIComponent(note.value);note.oninput()}
 one('#copy').onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(note.value);ok=true}catch{note.select();try{ok=document.execCommand('copy')}catch{}}
 one('#result').textContent=ok?t('Message copié. Collez-le dans votre conversation.','تنسخات الرسالة. لصقيها فالمحادثة.'):t('Sélectionnez le texte et copiez-le.','اختاري النص ونسخيه.')};
 if(one('#share'))one('#share').onclick=async()=>{try{await navigator.share({text:note.value})}catch(e){if(e.name!=='AbortError')one('#result').textContent=t('Copiez le message pour le partager.','نسخي الرسالة باش تشاركيها.')}};
 }
}
function matches(value){
 const norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F'’]/g,'');
 let found=products.filter(p=>norm(value).split(/\s+/).every(w=>norm([p.key,...p.name,p.extra,'huile زيت'].join(' ')).includes(w)));
 heading('#matches',found.map(p=>'<a class="row" href="#'+p.key+'" data-product="'+p.key+'">'+img(p)+'<div><b>'+t(...p.name)+'</b><span class="minor">'+meta(p)+'</span></div>'+icon('plus')+'</a>').join('')||'<p>'+t('Aucune huile trouvée. Essayez « rose » ou « amande ».','ما لقينا حتى منتج. جرّبي الورد أو اللوز.')+'</p>')
}
const language=open=>{one('#languages').hidden=!open;one('#lang').setAttribute('aria-expanded',String(open))};
document.addEventListener('click',event=>{
 let el=event.target.closest('button,a');
 if(el?.id==='lang'){language(one('#languages').hidden);return}
 language(false);
 if(event.target===panel){let box=panel.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right)panel.close()}
 if(!el)return;
 let d=el.dataset;
 if(d.lang){arabic=d.lang==='ar';save('ar',arabic);render()}
 else if(d.open)draw(d.open);
 else if(d.product){event.preventDefault();draw(d.product)}
 else if(d.slide!==undefined)slide(Number(d.slide));
 else if(d.add){basket[d.add]=Math.min(99,(basket[d.add]||0)+(keys.includes(view)?quantity:1));updateCount();draw('bag')}
 else if(d.remove){delete basket[d.remove];updateCount();draw('bag')}
 else if(d.adjust){
 const q=el.parentElement;let v=Math.max(1,Math.min(99,(d.key==='product'?quantity:basket[d.key])+Number(d.adjust)));
 if(d.key==='product')quantity=v;
 else{basket[d.key]=v;updateCount();const total=one('.sum b');if(total)total.textContent=amount(products.reduce((n,p)=>n+(basket[p.key]||0)*(price(p)||0),0))}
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
