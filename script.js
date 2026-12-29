{
/* ---------- EDITABLE CONTENT ---------- */
const WA='917729069137', MAXMIN=480; // longest single booking, in minutes
// [id, label, [ [name, minutes, starting price, plain description] ]]
const CATS=[
['hair','Hair styling',[['Fringe / Bangs Trim',15,199,'Tidies a fringe between full cuts.'],['Dry Haircut & Finish',30,299,'A quick shape-up with no wash.'],['Haircut & Blow-Dry Style',60,699,'Consultation, cut and blow-dry.'],['Blow-Dry & Styling',45,399,'Smooth, curled or with volume.'],['Traditional / Party Hairstyle',60,999,'Buns, braids and half-up styles for functions.'],['Braided Updo',45,799,'Braids pinned up and off the neck.'],['Root Touch-Up',75,699,'Covers regrowth to match your colour.'],['Global Hair Colour',150,1599,'One shade from root to tip.'],['Balayage & Highlights',210,3499,'Hand-painted lighter pieces through dark hair.']]],
['treatments','Hair treatments',[['Hair Spa',45,899,'Cream massage and steam for dry hair.'],['Anti-Dandruff Treatment',45,1199,'A scalp treatment for flakes.'],['Anti Hair-Fall Treatment',60,1499,'A scalp treatment with massage.'],['Hair Oil Head Massage',30,499,'Warm oil, head and neck.'],['Hair Smoothening',180,5999,'Makes wavy hair straighter and easier to manage.'],['Hair Botox Treatment',90,4999,'A deep conditioning treatment for frizz.'],['Keratin Treatment',180,4999,'Smooths frizz and adds shine.'],['Nanoplastia Smoothening',210,7499,'A gentler, chemical-free smoothening for fine or coloured hair.']]],
['grooming','Men\'s grooming',[['Beard Trim & Shape',20,149,'Lined up and tidied with a trimmer.'],['Classic Shave',25,129,'Hot towel and a clean razor shave.'],['Pre-Groom Package',180,3999,'Haircut, beard styling, clean-up and mani-pedi, together.']]],
['skin','Skin and facial',[['Express Clean-Up',30,449,'Cleanse, scrub and mask.'],['Classic Facial',60,899,'Cleanse, massage and mask.'],['De-Tan Treatment',45,349,'For skin that has caught the sun.'],['Brightening Facial',60,1499,'A facial for dull skin.'],['Hydra Facial',75,2999,'Deep cleanse and hydration by machine.'],['Gold Radiance Facial',90,3499,'A 24-karat gold-leaf facial for an event-ready glow.'],['Instant Glow Mask',20,399,'One mask, good before an evening out.']]],
['makeup','Makeup',[['Day Makeup (Base + Eyes)',45,1499,'Light base with simple eyes.'],['Party Makeup',60,2499,'Full face for evening functions.'],['Engagement Makeup',90,4999,'Full face, made to photograph well.'],['HD Airbrush Makeup',90,6499,'A fine sprayed base for long events.'],['Makeup Trial',90,1999,'Test a look before your event.'],['One-to-One Makeup Lesson',90,2499,'Learn your own everyday face.']]],
['drape','Saree and draping',[['Saree Draping',30,749,'Bring your saree, blouse and petticoat.'],['Saree Pre-Pleating',30,749,'Pleats set and pinned ahead of the day.'],['Draping + Hairstyle',60,1599,'Saree and hair in one sitting.'],['Lehenga & Dupatta Setting',30,799,'Dupatta placed and pinned to stay.']]],
['bridal','Bridal',[['Bridal Trial',120,2499,'Free when you book it with a bridal package.'],['Bridal Makeup & Hair',240,7999,'Full makeup and hair for the wedding.'],['Reception Makeup & Hair',180,6499,'An evening look with styled hair.'],['Bridal Beauty Package',300,9999,'Our longest bridal booking. Trial included.']]],
['nails','Nails',[['Nail Art (per nail)',10,99,'Priced for each nail.'],['Classic Manicure',45,499,'Shape, cuticles and polish.'],['Classic Pedicure',60,599,'Soak, scrub, shape and polish.'],['Spa Manicure & Pedicure',90,1399,'Hands and feet with massage.'],['Gel Polish Upgrade',45,749,'Longer-lasting polish.'],['Nail Extensions',90,2799,'Added length, shaped to suit you.']]],
['waxing','Waxing and threading',[['Upper Lip Threading',5,30,'In and out.'],['Eyebrow Threading',10,50,'Clean shape, no tint.'],['Full Face Threading',25,249,'Brows, lip, chin and sides.'],['Full Arms Waxing',30,449,'Wrist to shoulder.'],['Full Legs Waxing',45,599,'Ankle to thigh.'],['Full Body Waxing',90,2499,'Done in a private room.']]],
['brows','Brows, lashes, piercing',[['Ear Piercing (pair)',15,299,'Both lobes.'],['Brow Shaping & Tint',30,499,'Shape plus colour.'],['Lash Lift & Tint',60,1799,'Curls your own lashes.'],['Eyelash Extensions',120,2999,'Added length and fullness.'],['Semi-Permanent Brows',150,8999,'Consultation first, then the brows.']]],
['wellness','Wellness',[['Head, Neck & Shoulder Massage',30,549,'Good after a desk day.'],['Foot Reflexology',45,699,'Pressure-point foot massage.'],['Back Clean-Up',45,799,'Cleanse, scrub and mask for the back.'],['Full Body Polish',60,2499,'Full-body scrub.'],['Pre-Bridal Body Ritual',120,4999,'Body care in the days before the wedding.']]]];
// Example figures for this demo only — swap in the salon's real Google/Justdial numbers.
const STATS=[['4.8','Google rating · 128 reviews'],['1,000+','Happy clients'],['4.7','Justdial rating · 96 reviews'],['3,500+','Bookings completed']];
// [icon key, label]. Icon keys must match TICK_ICONS below.
const TICKER=[['clock','Open 10 AM – 10 PM'],['people','For men and women'],['gift','Free bridal trial'],['door','Walk-ins welcome'],['pin','Tarnaka, Hyderabad']];
const TICK_ICONS={
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
 people:'<circle cx="8.5" cy="8" r="3"/><circle cx="16" cy="9" r="2.4"/><path d="M2.5 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M14.5 14c2.6.3 4.5 2.2 4.5 5"/>',
 gift:'<rect x="3" y="10" width="18" height="10" rx="1"/><path d="M3 10h18M12 10v10M12 10c-1.8 0-5-1-5-3.2S9 4 12 7c0-3 3.2-3.4 5-1.6S13.8 10 12 10Z"/>',
 door:'<rect x="6" y="3" width="12" height="18" rx="1"/><circle cx="14.5" cy="12" r="1"/>',
 pin:'<path d="M12 21s7-6.5 7-11.5a7 7 0 0 0-14 0C5 14.5 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>'};
const tickIcon=k=>`<svg class="tickIcon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${TICK_ICONS[k]}</svg>`;
// does = categories; also = single services from another category
// img: optional filename base in images/ (e.g. 'team-ananya' -> images/team-ananya.webp, 800x1000
// portrait). Leave null/omitted and the lettered mirror placeholder shows instead.
const TEAM=[
{id:'ananya',n:'Ananya',r:'Senior Hair Stylist',good:'Cuts, colour and hair treatments',does:['hair','treatments'],also:['Draping + Hairstyle'],img:'team-ananya'},
{id:'divya',n:'Divya',r:'Makeup & Bridal Artist',good:'Bridal, party makeup and saree draping',does:['makeup','drape','bridal'],also:['Traditional / Party Hairstyle','Braided Updo'],img:'team-divya'},
{id:'sneha',n:'Sneha',r:'Skin & Spa Specialist',good:'Facials, waxing, massage and nails',does:['skin','waxing','wellness','brows','nails'],also:['Hair Spa','Hair Oil Head Massage'],img:'team-sneha'},
{id:'vikram',n:'Vikram',r:'Barber & Grooming Specialist',good:'Haircuts, beard trim and shave',does:['hair','grooming'],also:['Hair Oil Head Massage'],img:'team-vikram'}];
const REVIEWS=[]; // {text:'',name:'',service:'',rating:5,img:null}  add real ones, with permission
// Example reviews for this demo only — dashed border, never styled as "real". Drop this
// array once REVIEWS has the salon's own (see images/README.md for the same rule on photos).
// img: optional filename base in images/ (square, ~160x160). Omit for the lettered avatar.
const EXAMPLE_REVIEWS=[
 {text:'My colour grew out so much softer than I expected. No harsh line a month later.',name:'Example review',service:'Balayage & Highlights',rating:5,img:null,time:'3 weeks ago'},
 {text:'Tried the Gold Radiance Facial before a family function — my skin looked genuinely brighter in photos, not just under salon lighting.',name:'Example review',service:'Gold Radiance Facial',rating:5,img:null,time:'1 month ago'},
 {text:'Did my bridal trial two weeks out, asked for softer eyes on the day itself and they remembered.',name:'Example review',service:'Bridal Makeup & Hair',rating:5,img:null,time:'2 months ago'},
 {text:"Took my son in for a beard trim and shave together. Both done well, no waiting around.",name:'Example review',service:'Beard Trim & Shave',rating:5,img:null,time:'5 weeks ago'}];
const FEAT=[['Balayage & Highlights','gallery-2','Long dark hair with warm hand-painted balayage','Lighter pieces painted by hand, so the grow-out stays soft.'],['Keratin Treatment','gallery-8','Smiling client with smooth shoulder-length hair in a rose dress','For hair that frizzes by noon.'],['Spa Manicure & Pedicure','gallery-6','Hands with glossy nude almond nails resting on a towel','Hands and feet in one sitting.']];
const LOOKS=[['bridal-kanjeevaram','Kanjeevaram Classic','Rich colour, hair ready for gajra','Bride in a red and gold silk saree with jasmine in her hair'],['bridal-golden-hour','Golden Hour','Warm bronze tones, soft curls','Bride with bronze makeup and long curls'],['bridal-minimal-glow','Minimal Glow','Barely-there base, dewy finish','Bride in white with light, dewy makeup'],['bridal-reception','Evening Reception','Deeper tones that hold up in photos','Bride in deep plum with side-swept curls']];
const WORK=[['gallery-1','cuts','Layered cut','Haircut & Blow-Dry Style','Side view of a client with a shoulder-length layered cut'],['gallery-3','bridal','Soft updo and makeup','Party Makeup','Close view of a client with rose eye makeup and an updo'],['gallery-6','nails','Nude almond nails','Gel Polish Upgrade','Nude almond nails with a fine gold line'],['gallery-2','cuts','Warm balayage','Balayage & Highlights','Long wavy hair with caramel balayage'],['gallery-9-updo','bridal','Low bun in progress','Traditional / Party Hairstyle','A stylist pinning a low bun'],['gallery-8','cuts','Bouncy blow-dry','Blow-Dry & Styling','Smiling client with a bouncy blow-dry'],['gallery-5','salon','A styling station',null,'Styling station with a brass mirror, plant and tan leather chair'],['gallery-4','salon','Sectioning before a cut',null,'A stylist sectioning a client\'s hair with a comb'],
['gallery-beard-trim','cuts','Beard trim detail','Beard Trim & Shape','Close-up of a barber trimming a client\'s beard with a cordless trimmer'],
['gallery-mens-cut-progress','salon','Scissor-over-comb cut',null,'A stylist giving a male client a scissor-over-comb haircut'],
['gallery-pre-groom','cuts','Pre-groom finish','Pre-Groom Package','A groomed male client in a cream jacket after a pre-groom package'],
['gallery-mens-crop','cuts','Textured crop','Haircut & Blow-Dry Style','A male client with a fashion-forward textured crop and light stubble'],
['gallery-blowout','cuts','Glossy layered blowout','Blow-Dry & Styling','A client with a glossy long layered blowout and soft fringe'],
['gallery-facial','salon','Gold-leaf facial','Gold Radiance Facial','A client resting during a facial, hair wrapped in a white towel'],
['gallery-scalp-massage','salon','Scalp spa treatment','Hair Oil Head Massage','A male client receiving a scalp massage at the shampoo basin'],
['gallery-womens-progress','salon','Trimming the ends',null,'A stylist trimming the ends of a seated client\'s sleek bob']];

/* ---------- helpers ---------- */
const $=i=>document.getElementById(i), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const ALL=CATS.flatMap(([c,,l])=>l.map(([n,m,p,d])=>({n,m,p,d,c}))), S=n=>ALL.find(s=>s.n===n);
const inr=n=>'₹'+n.toLocaleString('en-IN'), dur=m=>[m>=60&&Math.floor(m/60)+' hr',m%60&&m%60+' min'].filter(Boolean).join(' ');
const clock=t=>{const h=Math.floor(t/60);return((h+11)%12+1)+':'+String(t%60).padStart(2,'0')+(h<12?' AM':' PM')};
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const D=k=>{const[a,b,c]=k.split('-').map(Number);return new Date(a,b-1,c)}, plus=(k,n)=>{const d=D(k);d.setDate(d.getDate()+n);return key(d)};
const nice=(k,o={weekday:'short',day:'numeric',month:'short'})=>D(k).toLocaleDateString('en-IN',o);
const pic=(f,alt,w,h,sz)=>`<img loading="lazy" src="images/${f}.webp" decoding="async" srcset="images/${f}-xs.webp 400w,images/${f}-s.webp 600w,images/${f}.webp ${w}w" sizes="${sz}" width="${w}" height="${h}" alt="${esc(alt)}">`;
const revealAttr=i=>`class="reveal" style="transition-delay:${(i%4)*80}ms"`;
const revealDelay=i=>`style="transition-delay:${(i%4)*80}ms"`;
const stars=n=>`<span aria-label="${n} out of 5 stars">${'★'.repeat(n)}${'☆'.repeat(5-n)}</span>`;
const QUOTE_ICON=`<svg class="revIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6C6.5 7.3 5 9.6 5 12.8c0 2 1.1 3.4 2.9 3.4 1.6 0 2.7-1.1 2.7-2.6 0-1.3-.9-2.3-2.1-2.5.3-1.4 1.4-2.6 3-3.3L9.5 6Zm8 0c-3 1.3-4.5 3.6-4.5 6.8 0 2 1.1 3.4 2.9 3.4 1.6 0 2.7-1.1 2.7-2.6 0-1.3-.9-2.3-2.1-2.5.3-1.4 1.4-2.6 3-3.3L17.5 6Z"/></svg>`;
const avatar=(img,alt)=>img?pic(img,alt,160,160,'52px'):QUOTE_ICON;

/* ---------- state ---------- */
const st={cart:[],who:'any',date:null,t:null,name:'',phone:'',email:'',notes:'',step:0,ref:null,cat:'hair',bcat:'hair',time:0,work:'all'};
let msg=null, errs={}, opener=null;
const mins=()=>st.cart.reduce((a,n)=>a+S(n).m,0);
const PACK=['Bridal Makeup & Hair','Reception Makeup & Hair','Bridal Beauty Package'];
const cost=n=>n==='Bridal Trial'&&st.cart.some(x=>PACK.includes(x))?0:S(n).p;
const total=()=>st.cart.reduce((a,n)=>a+cost(n),0);
const can=(w,n)=>w.does.includes(S(n).c)||w.also.includes(n), who=id=>TEAM.find(w=>w.id===id);
const fit=()=>TEAM.filter(w=>st.cart.every(n=>can(w,n)));

/* ---------- AVAILABILITY from the booking engine (booking.unitywebworks.com) ----------
   Hours, slot length and capacity are set in the owner dashboard, not here. */
const API='https://booking.unitywebworks.com/api/yourz';
// Shown only when the engine can't be reached. Keep in step with the dashboard.
const FALLBACK=[600,720,840,960,1080,1200];
const slots={}, sk=(k,p)=>k+'|'+p, today=()=>key(new Date());
const hhmm=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
async function fetchSlots(k,staff){
 try{const r=await fetch(`${API}/available-slots?date=${k}${staff?'&staff='+encodeURIComponent(staff):''}`,{cache:'no-store',signal:AbortSignal.timeout?.(9000)});
  if(!r.ok)return null;const d=await r.json();if(!Array.isArray(d)||!d.length)return null;
  return d.map(s=>{const[h,m]=s.time.split(':').map(Number);return{t:h*60+m,full:!!s.full,past:!!s.isPast}})}catch{return null}}
// A named stylist's time must be free for her and for the salon as a whole
async function load(k,p,fresh){const id=sk(k,p);if(slots[id]&&!fresh)return slots[id];
 const[all,own]=await Promise.all([fetchSlots(k),p==='any'?null:fetchSlots(k,who(p).n)]);
 let list,live=!!all&&(p==='any'||!!own);
 if(all)list=all.map(s=>({...s,full:s.full||!!own?.find(o=>o.t===s.t)?.full}));
 else{const n=new Date(),now=n.getHours()*60+n.getMinutes();list=FALLBACK.map(t=>({t,full:false,past:k===today()&&t<=now}))}
 const len=list.length>1?list[1].t-list[0].t:120;
 return slots[id]={list,live,close:list[list.length-1].t+len}}
// Null until loaded. A long service also needs every slot it runs into to be open.
const isFree=(k,t,p=st.who)=>{const d=slots[sk(k,p)];if(!d)return null;const e=t+mins();
 return e<=d.close&&d.list.some(s=>s.t===t&&!s.past)&&!d.list.some(s=>s.full&&s.t>=t&&s.t<e)};
const times=k=>{const d=slots[sk(k,st.who)];return d?d.list.filter(s=>!s.past&&s.t+mins()<=d.close).map(s=>s.t):[]};
const openings=(k,p=st.who)=>(slots[sk(k,p)]?.list||[]).map(s=>s.t).filter(t=>isFree(k,t,p));
async function alts(k,t){const out=[],p=st.who;await Promise.all([load(k,p),p!=='any'&&load(k,'any')]);
 const o=openings(k,p).filter(x=>x!==t);if(t!=null)o.sort((a,b)=>Math.abs(a-t)-Math.abs(b-t));o.slice(0,2).sort((a,b)=>a-b).forEach(x=>out.push({k,t:x,p}));
 if(p!=='any'){const x=t!=null&&isFree(k,t,'any')?t:openings(k,'any')[0];if(x!=null&&!out.some(a=>a.t===x))out.push({k,t:x,p:'any'})}
 for(let i=1;i<=7&&out.length<4;i++){const k2=plus(k,i);await load(k2,p);const q=openings(k2,p);if(q.length)out.push({k:k2,t:t!=null?q.reduce((a,b)=>Math.abs(b-t)<Math.abs(a-t)?b:a):q[0],p})}
 return out}
let run=0; // ignores slow answers for an earlier choice
async function offer(text,k,t){const me=++run;st.t=null;st.step=2;msg={text};draw('note');const a=await alts(k,t);if(me!==run||st.step!==2)return;msg={text:a.length?text:text+' We found nothing free in the next week. Pick a later date or message us on WhatsApp.',alts:a};draw('note')}
async function showDay(focus){const me=++run,p=st.who;if(!st.date)st.date=today();const k=st.date;delete slots[sk(k,p)];if(focus!=null)draw(focus);
 await load(k,p,true);if(me!==run||st.step!==2)return;
 if(st.t!=null&&!isFree(k,st.t)){const t=st.t;return offer(`${clock(t)} on ${nice(k)} doesn't work for this booking any more. Pick another time.`,k,t)}
 if(!openings(k).length)return offer(`Nothing is open on ${nice(k)}${p==='any'?'':' for '+who(p).n}${mins()>120?' for a booking this long':''}. These are the closest openings.`,k,null);
 draw()}
const REF=id=>'YZ-'+String(id||'').slice(-6).toUpperCase();
async function save(){try{const r=await fetch(API+'/bookings',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({customer_name:st.name.trim(),customer_phone:st.phone.replace(/\D/g,'').slice(-10),customer_email:st.email.trim(),
  service_name:`${st.cart.join(' + ')} (${dur(mins())})`,staff_name:st.who==='any'?'':who(st.who).n,appointment_date:st.date,appointment_slot:hhmm(st.t)})});
  return{status:r.status,id:r.ok?(await r.json().catch(()=>({})))._id:null}}catch{return{status:0}}}
const whoName=()=>st.who==='any'?'Any available stylist':who(st.who).n;

/* ---------- page ---------- */
const okTime=s=>!st.time||s.m<=st.time;
const rowHTML=(s,h='h3')=>`<li><div><${h}>${esc(s.n)}</${h}><p>${esc(s.d)}</p></div><span class="d">${dur(s.m)}</span><span class="p">from ${inr(s.p)}</span><button class="add" data-add="${esc(s.n)}" data-k="a${esc(s.n)}" aria-pressed="${st.cart.includes(s.n)}" aria-label="${st.cart.includes(s.n)?'Added':'Add'} ${esc(s.n)}">${st.cart.includes(s.n)?'Added':'Add'}</button></li>`;
const catsHTML=(cur,a,filter)=>CATS.map(([id,l])=>{const n=ALL.filter(s=>s.c===id&&(!filter||okTime(s))).length;return`<button data-${a}="${id}" data-k="${a}${id}" aria-pressed="${cur===id}" ${n?'':'disabled'}><span>${l}</span>${filter?`<span>${n}</span>`:''}</button>`}).join('');
function keep(root,fn){const f=document.activeElement,k=root.contains(f)&&f.dataset.k,sc=[...root.querySelectorAll('.cats,.days')].map(e=>e.scrollLeft);fn();[...root.querySelectorAll('.cats,.days')].forEach((e,i)=>e.scrollLeft=sc[i]||0);if(k)[...root.querySelectorAll('[data-k]')].find(e=>e.dataset.k===k)?.focus({preventScroll:true})}
function menu(){
 if(!ALL.some(s=>s.c===st.cat&&okTime(s)))st.cat=ALL.find(okTime).c;
 keep($('services'),()=>{
 $('timeChips').innerHTML=[[0,'Any length'],[30,'30 minutes'],[60,'1 hour'],[120,'2 hours']].map(([m,l])=>`<button class="chip" data-time="${m}" data-k="t${m}" aria-pressed="${st.time===m}">${l}</button>`).join('');
 const sl=$('cats').scrollLeft;$('cats').innerHTML=catsHTML(st.cat,'cat',true);$('cats').scrollLeft=sl;
 $('catT').textContent=CATS.find(c=>c[0]===st.cat)[1]+(st.time?', '+dur(st.time)+' or less':'');
 $('svcList').innerHTML=ALL.filter(s=>s.c===st.cat&&okTime(s)).map(s=>rowHTML(s,'h4')).join('');});
 bar()}
function bar(){const b=$('bar'),n=st.cart.length;b.classList.toggle('has',!!n);
 $('barT').innerHTML=n?`<b>${n===1?esc(st.cart[0]):n+' services'}</b>${dur(mins())}, from ${inr(total())}`:'<b>Open 10 AM to 10 PM</b>Tarnaka, Hyderabad';
 $('barBtn').textContent=n?'Continue booking':'Book appointment';scrolled()}
function scrolled(){const e=$('end').getBoundingClientRect(),on=(st.cart.length||scrollY>innerHeight*.75)&&e.top>innerHeight-60;$('bar').classList.toggle('on',!!on);document.body.classList.toggle('pad',innerWidth<=760||st.cart.length>0)}
function work(){$('workChips').innerHTML=[['all','All'],['cuts','Cuts and colour'],['bridal','Occasion'],['nails','Nails'],['salon','The salon']].map(([v,l])=>`<button class="chip" data-work="${v}" data-k="w${v}" aria-pressed="${st.work===v}">${l}</button>`).join('');
 $('workGrid').dataset.all=st.work==='all'?1:0;
 $('workGrid').innerHTML=WORK.filter(w=>st.work==='all'||w[1]===st.work).map(([f,,c,s,a],i)=>`<figure ${revealAttr(i)}><div class="im" role="button" tabindex="0" data-lb-src="images/${f}.webp" data-lb-alt="${esc(a)}">${pic(f,a,1000,1000,i||st.work!=='all'?'(max-width:860px) 50vw,25vw':'(max-width:860px) 100vw,50vw')}</div><figcaption>${c}${s?`<br><button class="link" data-one="${esc(s)}">Book this, from ${inr(S(s).p)}<span class="vh"> ${esc(s)}</span></button>`:''}</figcaption></figure>`).join('');reveal($('workGrid'))}
$('statGrid').innerHTML=STATS.map(([n,l],i)=>`<div class="stat reveal" ${revealDelay(i)}><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('');
const tickRow=(items,hide)=>`<div class="tickRow"${hide?' aria-hidden="true"':''}>${items.map(([k,t])=>`<span>${tickIcon(k)}${esc(t)}</span>`).join('<span class="dot" aria-hidden="true">•</span>')}</div>`;
function layoutTicker(trackId,items,speed=70){
 const track=$(trackId),wrap=track?.closest('.ticker');
 if(!track||!wrap)return;
 track.style.animation='none';track.innerHTML=tickRow(items,false);
 const rowW=track.firstElementChild.getBoundingClientRect().width;
 if(!rowW)return;
 const copies=Math.max(2,Math.ceil(wrap.getBoundingClientRect().width/rowW)+2);
 track.innerHTML=Array.from({length:copies},(_,i)=>tickRow(items,i>0)).join('');
 track.style.setProperty('--tickerW',rowW+'px');
 track.style.animation='';track.style.animationDuration=(rowW/speed)+'s'} // constant speed
function layoutTickers(){layoutTicker('tickerTrack',TICKER)}
$('tickerTrack').innerHTML=tickRow(TICKER,false); // measured once, after fonts load
addEventListener('resize',()=>{clearTimeout(window._tr);window._tr=setTimeout(layoutTickers,200)});
document.fonts.ready.then(()=>requestAnimationFrame(layoutTickers));
$('feat').innerHTML=FEAT.map(([n,f,a,d],i)=>`<article ${revealAttr(i)}><div class="im">${pic(f,a,1000,1000,i?'(max-width:560px) 100vw,(max-width:860px) 50vw,25vw':'(max-width:860px) 100vw,50vw')}</div><h3>${esc(n)}</h3><p class="muted">${d}</p><p><strong>from ${inr(S(n).p)}</strong> for ${dur(S(n).m)}</p><button class="btn line slim" style="justify-self:start" data-one="${esc(n)}">Book this<span class="vh"> ${esc(n)}</span></button></article>`).join('');
$('looks').innerHTML=LOOKS.map(([f,n,d,a],i)=>`<figure ${revealAttr(i)}><div class="im" role="button" tabindex="0" data-lb-src="images/${f}.webp" data-lb-alt="${esc(a)}">${pic(f,a,800,1000,'(max-width:820px) 72vw,25vw')}</div><figcaption><b>${n}</b><span class="muted">${d}</span></figcaption></figure>`).join('');
$('packs').innerHTML=PACK.map((n,i)=>`<li ${revealAttr(i)}><strong>${esc(n)}</strong><span class="muted">${dur(S(n).m)}</span><span>from ${inr(S(n).p)}</span><button class="btn line slim" data-one="${esc(n)}">Book<span class="vh"> ${esc(n)}</span></button></li>`).join('')+`<li ${revealAttr(PACK.length)}><strong>Bridal Trial</strong><span class="muted">${dur(120)}</span><span>free with a package</span><button class="btn line slim" data-one="Bridal Trial">Book<span class="vh"> bridal trial</span></button></li>`;
$('teamGrid').innerHTML=TEAM.map((w,i)=>`<article ${revealAttr(i)}><div class="mirror">${w.img?pic(w.img,w.n+' portrait',800,1000,'(max-width:900px) 50vw,25vw'):`<b aria-hidden="true">${w.n[0]}</b>`}</div><h3>${w.n}</h3><p>${esc(w.r)}</p><p class="muted">${w.good}</p><button class="link" data-with="${w.id}">Book with ${w.n}</button></article>`).join('');
$('revNote').hidden=!!REVIEWS.length;
const revCard=(r,i,real)=>`<blockquote class="${real?'real ':''}reveal" ${revealDelay(i)}><div class="revHead"><div class="revAvatar">${avatar(r.img,r.name)}</div><div><div class="revStars">${stars(r.rating||5)}${r.time?`<span class="revTime">${esc(r.time)}</span>`:''}</div><footer>${esc(r.name)}, ${esc(r.service)}</footer></div></div><p>${esc(r.text)}</p></blockquote>`;
$('revs').innerHTML=REVIEWS.map((r,i)=>revCard(r,i,true)).join('')
 +EXAMPLE_REVIEWS.map((r,i)=>revCard(r,i+REVIEWS.length,false)).join('');
const revScrollBy=d=>{const el=$('revs'),card=el.querySelector('blockquote');if(!card)return;const step=card.getBoundingClientRect().width+20;el.scrollBy({left:d*step,behavior:'smooth'})};
$('revPrev').onclick=()=>revScrollBy(-1);
$('revNext').onclick=()=>revScrollBy(1);

/* ---------- booking ---------- */
const STEPS=['Service','Stylist','Date and time','Your details','Review'];
const reach=i=>i<=0||(st.cart.length&&(i<=2||(st.t!=null&&(i<=3||!Object.keys(check()).length))));
function check(){const e={},p=st.phone.replace(/\D/g,'').replace(/^(91(?=\d{10}$)|0(?=\d{10}$))/,'');
 if(st.name.trim().length<2)e.name='Enter your name so our desk knows who to expect.';
 if(!p)e.phone='Enter a phone number. We confirm on WhatsApp.';else if(!/^[6-9]\d{9}$/.test(p))e.phone='Enter a 10-digit Indian mobile number, for example 98765 43210.';
 if(st.email.trim()&&!/^\S+@\S+\.\S{2,}$/.test(st.email.trim()))e.email='That email looks incomplete. Fix it or leave it blank.';return e}
function settle(){ // keep choices valid after a change
 if(st.who!=='any'&&st.cart.length&&!st.cart.every(n=>can(who(st.who),n))){msg={text:`${who(st.who).n} doesn't do everything in this booking, so we switched you to any available stylist.`};st.who='any'}
 if(st.t!=null&&(!st.cart.length||isFree(st.date,st.t)===false)){const k=st.date,t=st.t;st.t=null;if(st.cart.length)msg={text:`${clock(t)} on ${nice(k)} no longer fits this booking. You'll pick a new time.`}}}
const altHTML=a=>a?.length?`<div class="row">${a.map(x=>`<button class="chip" data-alt="${x.k}|${x.t}|${x.p}">${nice(x.k)}, ${clock(x.t)}${x.p!==st.who?' with '+(x.p==='any'?'any stylist':who(x.p).n):''}</button>`).join('')}</div>`:'';
const noteHTML=()=>msg?`<div class="note" id="note" role="alert" tabindex="-1"><p>${esc(msg.text)}</p>${altHTML(msg.alts)}${msg.wa?`<div class="row"><a class="btn slim" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent(msg.wa)}">Send on WhatsApp</a></div>`:''}</div>`:'';
const H=(t,p)=>`<h2 id="stepH" tabindex="-1">${t}</h2>${p?`<p class="muted">${p}</p>`:''}${noteHTML()}`;
const VIEWS=[
()=>H('What would you like done?','Add one service or a few. We add up the time for you.')+`<div class="cats" role="group" aria-label="Service category">${catsHTML(st.bcat,'bcat')}</div><ul class="svc">${ALL.filter(s=>s.c===st.bcat).map(s=>rowHTML(s)).join('')}</ul>`,
()=>{const f=fit();return H('Who would you like?')+`<div class="opts"><button class="opt" data-who="any" data-k="wany" aria-pressed="${st.who==='any'}"><i aria-hidden="true">Y</i><span><b>Any available stylist</b>${f.length?'Gives you the most times to choose from.':'Your services need more than one specialist. Our desk arranges that.'}</span></button>${TEAM.map(w=>{const y=f.includes(w);return`<button class="opt" data-who="${w.id}" data-k="w${w.id}" aria-pressed="${st.who===w.id}" ${y?'':'disabled'}><i aria-hidden="true">${w.n[0]}</i><span><b>${w.n}</b>${esc(w.r)}. ${y?w.good+'.':"Doesn't do everything you've added."}</span></button>`}).join('')}</div>`},
()=>{const base=[...Array(14)].map((_,i)=>plus(today(),i));if(!base.includes(st.date))base.push(st.date);const d=slots[sk(st.date,st.who)],all=times(st.date);
 const part=(l,a,b)=>{const x=all.filter(t=>t>=a&&t<b);return x.length?`<h3>${l}</h3><div class="slots">${x.map(t=>{const y=isFree(st.date,t);return`<button class="slot${y?'':' no'}" data-slot="${t}" data-k="s${t}" aria-pressed="${st.t===t}" ${y?'':`aria-label="${clock(t)}, taken. Show nearby times"`}>${clock(t)}</button>`}).join('')}</div>`:''};
 return H('When suits you?',`${esc(whoName())}, ${dur(mins())} in total.`)+`<div class="days" role="group" aria-label="Date">${base.map(k=>{const x=D(k);return`<button class="day" data-day="${k}" data-k="d${k}" aria-pressed="${st.date===k}" aria-label="${nice(k,{weekday:'long',day:'numeric',month:'long'})}">${k===today()?'Today':x.toLocaleDateString('en-IN',{weekday:'short'})}<b>${x.getDate()}</b>${x.toLocaleDateString('en-IN',{month:'short'})}</button>`}).join('')}</div><div class="row" style="margin-top:8px"><label for="dp">Or pick a later date</label><input type="date" id="dp" data-k="dp" min="${today()}" max="${plus(today(),180)}" value="${st.date}"></div>`+
 (!d?`<p class="muted" style="margin-top:22px" role="status">Checking what's free…</p>`:part('Morning',0,720)+part('Afternoon',720,1020)+part('Evening',1020,1441)+(all.some(t=>!isFree(st.date,t))?`<p class="small muted" style="margin-top:16px">Crossed-out times are taken. Tap one to see what's close to it.</p>`:'')+(d.live?'':`<p class="small muted" style="margin-top:16px">These are our usual times. We'll confirm the exact slot when we message you back.</p>`))},
()=>H('Where do we confirm?','Our desk uses this to confirm your slot and remind you before your visit.')+[['name','Your name','text','name',''],['phone','Phone or WhatsApp number','tel','tel','10 digits'],['email','Email (optional)','email','email','']].map(([f,l,t,a,h])=>`<div class="fld"><label for="f-${f}">${l}</label>${h?`<span class="small muted" id="h-${f}">${h}</span>`:''}<input id="f-${f}" data-f="${f}" type="${t}" autocomplete="${a}" ${t==='tel'?'inputmode="tel"':''} ${f!=='email'?'required aria-required="true"':''} value="${esc(st[f])}" ${errs[f]?'aria-invalid="true"':''} aria-describedby="${h?`h-${f} `:''}e-${f}"><span class="err" id="e-${f}">${errs[f]||''}</span></div>`).join('')+`<div class="fld"><label for="f-notes">Anything we should know? (optional)</label><textarea id="f-notes" data-f="notes" maxlength="400" aria-describedby="h-notes">${esc(st.notes)}</textarea><span class="small muted" id="h-notes">Allergies, last colour, or a look you want to copy.</span></div>`,
()=>{const r=(l,v,s)=>`<div><dt>${l}</dt><dd>${v}</dd><button class="link" data-go="${s}">Change<span class="vh"> ${l.toLowerCase()}</span></button></div>`;
 return H('Check your booking')+`<dl class="rev">${r(st.cart.length>1?'Services':'Service',st.cart.map(n=>`${esc(n)}<br><span class="muted">${dur(S(n).m)}, ${cost(n)?'from '+inr(cost(n)):'free with your package'}</span>`).join('<br>'),0)}${r('Stylist',esc(whoName()),1)}${r('When',`${nice(st.date,{weekday:'long',day:'numeric',month:'long'})}<br>${clock(st.t)} to ${clock(st.t+mins())} (${dur(mins())})`,2)}${r('Contact',`${esc(st.name)}<br>${esc(st.phone)}${st.email?'<br>'+esc(st.email):''}${st.notes?'<br><span class="muted">'+esc(st.notes)+'</span>':''}`,3)}<div><dt>Total</dt><dd><strong style="font-size:1.25rem">from ${inr(total())}</strong><br><span class="muted">Pay at the salon. We confirm the exact price on WhatsApp.</span></dd></div><div><dt>Deposit</dt><dd>Nothing to pay online today.</dd></div></dl><p style="margin-top:16px" class="muted">Need to change it later? Message us on WhatsApp and we'll move it.</p>`},
()=>{const txt=`Hi Yourz, ${st.ref?'booking '+st.ref:'I\'d like to book'}. ${st.cart.join(', ')} on ${nice(st.date)} at ${clock(st.t)}, ${whoName().toLowerCase().startsWith('any')?'any stylist':'with '+whoName()}. Name: ${st.name}. Phone: ${st.phone}.${st.notes?' Notes: '+st.notes:''}`;
 return`<div class="ok" aria-hidden="true"><svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16l6 6L24 9"/></svg></div>`+H(`You\'re booked, ${esc(st.name.trim().split(/\s+/)[0])}`,`Your reference is <strong>${st.ref}</strong>. Keep it for when you message or call us.`)+`<dl class="rev"><div><dt>What</dt><dd>${st.cart.map(esc).join('<br>')}</dd></div><div><dt>When</dt><dd>${nice(st.date,{weekday:'long',day:'numeric',month:'long'})}<br>${clock(st.t)} to ${clock(st.t+mins())}</dd></div><div><dt>With</dt><dd>${esc(whoName())}</dd></div><div><dt>Where</dt><dd>Street No. 5, Manikeshnagar Colony, Tarnaka</dd></div><div><dt>Total</dt><dd>from ${inr(total())}, paid at the salon</dd></div></dl>${st.notes?'<p style="margin-top:18px"><strong>Send your notes to us on WhatsApp</strong> so your stylist sees them.</p>':''}<div class="row" style="margin-top:20px"><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent(txt)}">Message us on WhatsApp</a><button class="btn line" data-new>Book another</button></div>`}];
function sumHTML(){return`<h3>Your booking</h3>`+(st.cart.length?`<dl><div><dt>${st.cart.length>1?'Services':'Service'}</dt><dd>${st.cart.map(n=>`<div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><span>${esc(n)}</span>${st.step<5?`<button class="link small" data-add="${esc(n)}" aria-label="Remove ${esc(n)}">Remove</button>`:''}</div>`).join('')}</dd></div><div><dt>Total time</dt><dd>${dur(mins())}</dd></div>${st.step>0?`<div><dt>Stylist</dt><dd>${esc(whoName())}</dd></div>`:''}${st.t!=null?`<div><dt>When</dt><dd>${nice(st.date)}, ${clock(st.t)}</dd></div>`:''}<div><dt>Starting price</dt><dd style="font:400 1.875rem/1.1 var(--display)">${inr(total())}</dd></div></dl><p class="small muted" style="margin-top:16px">Pay at the salon. Nothing is charged online.</p>`:`<p class="muted">Nothing added yet. Your time and price will add up here.</p>`)}
function draw(focus){const i=st.step;
 keep($('dlg'),()=>{$('body').innerHTML=`<div class="stepIn">${VIEWS[i]()}</div>`;$('sum').innerHTML=sumHTML();
 $('steps').innerHTML=i>4?'':STEPS.map((s,j)=>`<li class="${j<i?'done':''}"><button data-go="${j}" data-k="g${j}" ${j===i?'aria-current="step"':''} ${reach(j)?'':'disabled'}>${s}</button></li>`).join('');
 $('stepS').textContent=i>4?'Booked':`Step ${i+1} of 5`;
 $('foot').innerHTML=i>4?`<span></span><button class="btn" data-close>Done</button>`:`${i?'<button class="btn line" data-back data-k="back">Back</button>':''}<p>${st.cart.length?`<strong>from ${inr(total())}</strong><br>${dur(mins())}`:''}</p><button class="btn" data-next data-k="next">${i===4?'Confirm booking':'Continue'}</button>`});
 if(focus){$('body').scrollTop=0;(msg&&focus==='note'?$('note'):$('stepH'))?.focus({preventScroll:true})}
 $('body').querySelector('.cats [aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'})}
function openB(step){st.step=step;msg=null;settle();if(!$('dlg').open){opener=document.activeElement;$('dlg').showModal();document.body.style.overflow='hidden'}if(step===2)return showDay(true);draw(true)}
function go(i){if(!reach(i))return;msg=null;settle();st.step=i;if(i===2)return showDay(msg?'note':true);if(i>2&&st.t==null){st.step=2;return showDay('note')}draw(msg?'note':true)}
function toggle(n){msg=null;const i=st.cart.indexOf(n);if(i>=0)st.cart.splice(i,1);else{if(mins()+S(n).m>MAXMIN){msg={text:'That adds up to more than 8 hours. Split it over two visits, or message us on WhatsApp to plan the day.'};if($('dlg').open)draw('note');$('live').textContent=msg.text;return}st.cart.push(n)}
 $('live').textContent=i>=0?`${n} removed.`:`${n} added. ${dur(mins())} in total, from ${inr(total())}.`;if(st.step>4)st.step=0;settle();menu();if($('dlg').open){if(!st.cart.length)st.step=0;draw(msg?'note':false)}}
function next(){const i=st.step;msg=null;
 if(i===0&&!st.cart.length)msg={text:'Add at least one service to continue.'};
 if(i===2&&st.t==null)msg={text:'Pick a time to continue.'};
 if(i===3){errs=check();const f=Object.keys(errs)[0];if(f){draw();$('f-'+f).focus();return}}
 if(msg)return draw('note');
 if(i===4)return confirm();
 st.step++;settle();if(st.step===2)return showDay(msg?'note':true);if(st.step>2&&st.t==null){st.step=2;return showDay('note')}draw(true)}
let sending=false;
async function confirm(){if(sending)return;sending=true;const b=$('foot').querySelector('[data-next]');b.textContent='Booking…';b.setAttribute('aria-disabled',true);$('closeB').disabled=true;
 const r=await save();sending=false;$('closeB').disabled=false;const k=st.date,t=st.t;
 if(r.status===201||r.status===200){st.ref=REF(r.id);st.step=5;return draw(true)}
 if(r.status===409){for(const x in slots)delete slots[x];return offer(`${clock(t)} was taken just before you confirmed. Your details are saved. Pick another time.`,k,t)}
 st.ref=null;msg={text:"We couldn't reach our booking desk, so this isn't booked yet. Try again, or send the same details on WhatsApp.",wa:`Hi Yourz, I'd like to book ${st.cart.join(', ')} on ${nice(k)} at ${clock(t)}, ${st.who==='any'?'any stylist':'with '+whoName()}. Name: ${st.name}. Phone: ${st.phone}.${st.notes?' Notes: '+st.notes:''}`};draw('note')}
function closeB(){$('dlg').close()}
$('dlg').addEventListener('close',()=>{document.body.style.overflow='';if(st.step>4)Object.assign(st,{cart:[],t:null,date:null,who:'any',step:0,notes:''});menu();(opener?.isConnected?opener:$('navBook')).focus?.({preventScroll:true})});
$('closeB').onclick=closeB;
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;const d=b.dataset;
 if('book'in d)openB(b.id==='barBtn'&&st.cart.length?1:0);
 else if(d.time!=null){st.time=+d.time;menu()}
 else if(d.cat){st.cat=d.cat;menu()}
 else if(d.bcat){st.bcat=d.bcat;msg=null;draw()}
 else if(d.add)toggle(d.add);
 else if(d.one){if(!st.cart.includes(d.one))toggle(d.one);st.bcat=S(d.one).c;openB(1)}
 else if(d.with){st.who=d.with;st.bcat=who(d.with).does[0];openB(st.cart.length&&st.cart.every(n=>can(who(d.with),n))?2:0)}
 else if(d.work){keep($('gallery'),()=>{st.work=d.work;work()})}
 else if(d.who){st.who=d.who;msg=null;settle();draw()}
 else if(d.day){st.date=d.day;st.t=null;msg=null;showDay(false)}
 else if(d.slot){const t=+d.slot;if(isFree(st.date,t)){run++;st.t=t;msg=null;draw()}else offer(`${clock(t)} is taken${st.who==='any'?'':' for '+who(st.who).n}. These are close to it.`,st.date,t)}
 else if(d.alt){const[k,t,p]=d.alt.split('|');run++;Object.assign(st,{date:k,t:+t,who:p});msg=null;draw();$('live').textContent=`${nice(k)} at ${clock(+t)} selected.`;$('foot').querySelector('[data-next]').focus()}
 else if(d.go!=null)go(+d.go);else if('next'in d)next();else if('back'in d){msg=null;st.step--;if(st.step===2)return showDay(true);draw(true)}else if('close'in d)closeB();
 else if('new'in d){Object.assign(st,{cart:[],t:null,date:null,who:'any',step:0,notes:''});menu();draw(true)}
 else if(b.id==='menuBtn'){const o=$('links').classList.toggle('open');b.setAttribute('aria-expanded',o)}
 else if(b.closest('#links')){$('links').classList.remove('open');$('menuBtn').setAttribute('aria-expanded',false)}});
$('dlg').addEventListener('input',e=>{const f=e.target.dataset.f;if(!f)return;st[f]=e.target.value;if(errs[f]){errs=check();$('e-'+f).textContent=errs[f]||'';errs[f]?0:e.target.removeAttribute('aria-invalid')}});
$('dlg').addEventListener('change',e=>{if(e.target.id==='dp'&&e.target.value){const v=e.target.value;if(v<today()||v>plus(today(),180)){msg={text:'Pick a date from today up to six months ahead.'};return draw('note')}st.date=v;st.t=null;msg=null;showDay(false)}});
$('dlg').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('.fld input')){e.preventDefault();next()}});
addEventListener('scroll',scrolled,{passive:true});addEventListener('resize',scrolled);
const hash=()=>{if(['#book','#booking'].includes(location.hash))openB(0)};addEventListener('hashchange',hash);
/* ---------- motion: reveal-on-scroll for .reveal elements ----------
   Falls back to fully visible with no IntersectionObserver (old browser) or no JS at
   all, since the un-animated CSS state for .reveal is already the readable end state. */
const io=('IntersectionObserver'in window)?new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -60px'}):null;
function reveal(root){[...root.querySelectorAll('.reveal:not([data-seen])')].forEach(el=>{el.dataset.seen='1';io?io.observe(el):el.classList.add('in')})}


/* ---------- gallery lightbox ---------- */
let lbOpener=null;
function openLB(src,alt){const lb=$('lightbox');lbOpener=document.activeElement;$('lbImg').src=src;$('lbImg').alt=alt||'';lb.hidden=false;document.body.style.overflow='hidden';requestAnimationFrame(()=>lb.classList.add('on'))}
function closeLB(){const lb=$('lightbox');lb.classList.remove('on');document.body.style.overflow=$('dlg').open?'hidden':'';setTimeout(()=>{lb.hidden=true;$('lbImg').src=''},250);lbOpener?.isConnected&&lbOpener.focus?.({preventScroll:true})}
document.addEventListener('click',e=>{const t=e.target.closest('[data-lb-src]');if(t){openLB(t.dataset.lbSrc,t.dataset.lbAlt);return}if(e.target===$('lightbox')||e.target.id==='lbClose')closeLB()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('lightbox').hidden)return closeLB();if((e.key==='Enter'||e.key===' ')&&e.target.closest('[data-lb-src]')){e.preventDefault();const t=e.target.closest('[data-lb-src]');openLB(t.dataset.lbSrc,t.dataset.lbAlt)}});

/* ---------- contact quick-form: composes a WhatsApp message, no backend ---------- */
$('cform')?.addEventListener('submit',e=>{e.preventDefault();
 const name=$('c-name').value.trim(),msgTxt=$('c-msg').value.trim();
 $('e-c-name').textContent=name?'':'Enter your name.';$('c-name').toggleAttribute('aria-invalid',!name);
 $('e-c-msg').textContent=msgTxt?'':'Enter a message.';$('c-msg').toggleAttribute('aria-invalid',!msgTxt);
 if(!name||!msgTxt)return;
 const txt=`Hi Yourz, I'm ${name}. ${msgTxt}`;
 window.open(`https://wa.me/${WA}?text=${encodeURIComponent(txt)}`,'_blank','noopener');
 $('cOk').hidden=false;$('cform').reset()});

work();menu();hash();reveal(document);
}
