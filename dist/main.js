document.documentElement.classList.add('js');
const q=(s,p=document)=>p.querySelector(s),qa=(s,p=document)=>Array.from(p.querySelectorAll(s));
try{if(!sessionStorage.getItem('ks-intro-seen-v2')){const intro=document.createElement('div');intro.className='intro';intro.setAttribute('aria-hidden','true');intro.innerHTML='<div class="intro-logo"><span class="ks-mark"><img src="/assets/logo.png" alt=""></span></div>';document.body.appendChild(intro);sessionStorage.setItem('ks-intro-seen-v2','1');setTimeout(()=>intro.remove(),1520)}}catch{}
const toggle=q('.menu-toggle'),links=q('.navlinks'),drop=q('.navdrop'),dropButton=q('.navdrop>button');if(toggle&&links){toggle.addEventListener('click',()=>{const open=links.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Menu sluiten':'Menu openen')});qa('a',links).forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');toggle.setAttribute('aria-expanded','false')}))}
if(dropButton){dropButton.addEventListener('click',()=>{const open=drop.classList.toggle('open');dropButton.setAttribute('aria-expanded',String(open))});document.addEventListener('click',e=>{if(!drop.contains(e.target)){drop.classList.remove('open');dropButton.setAttribute('aria-expanded','false')}})}
const reveal=qa('.reveal');qa('.service-grid,.gallery-grid').forEach(group=>qa('.reveal',group).forEach((el,i)=>el.style.setProperty('--reveal-delay',Math.min(i%3,2)*95+'ms')));if('IntersectionObserver'in window){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.08});reveal.forEach(x=>obs.observe(x))}else reveal.forEach(x=>x.classList.add('visible'));
const light=q('.lightbox');let previous=null,galleryItems=qa('[data-full]'),galleryIndex=0;
function closeLight(){if(!light)return;light.classList.remove('open');light.setAttribute('aria-hidden','true');document.body.style.overflow='';previous?.focus()}
function showGallery(i){if(!light||!galleryItems.length)return;galleryIndex=(i+galleryItems.length)%galleryItems.length;const b=galleryItems[galleryIndex];const img=q('img',light);img.src=b.dataset.full;img.alt=b.dataset.caption||'';q('figcaption',light).textContent=b.dataset.caption||'';img.animate?.([{opacity:0.3,transform:'scale(.985)'},{opacity:1,transform:'none'}],{duration:matchMedia('(prefers-reduced-motion: reduce)').matches?1:280,easing:'ease-out'});}
if(light){galleryItems.forEach((b,i)=>b.addEventListener('click',()=>{previous=b;showGallery(i);light.classList.add('open');light.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';q('.close-lightbox',light).focus()}));q('.close-lightbox',light).addEventListener('click',closeLight);q('.lightbox-prev',light).addEventListener('click',()=>showGallery(galleryIndex-1));q('.lightbox-next',light).addEventListener('click',()=>showGallery(galleryIndex+1));light.addEventListener('click',e=>{if(e.target===light)closeLight()});document.addEventListener('keydown',e=>{if(!light.classList.contains('open'))return;if(e.key==='Escape')closeLight();if(e.key==='ArrowLeft')showGallery(galleryIndex-1);if(e.key==='ArrowRight')showGallery(galleryIndex+1);if(e.key==='Tab'){const focusable=qa('button',light),first=focusable[0],last=focusable[focusable.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}})}
const heroGallery=q('.hero-photo'),reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
if(heroGallery){const shots=qa('.hero-shot',heroGallery),dots=qa('.slide-dot',heroGallery),pauseButton=q('.slide-pause',heroGallery),caption=q('.hero-caption',heroGallery);let index=0,paused=reduceMotion.matches,hovered=false,focused=false,visible=true,timer=null;
 const selectSlide=(n,animate)=>{index=(n+shots.length)%shots.length;shots.forEach((s,i)=>{s.classList.toggle('active',i===index);s.setAttribute('aria-hidden',String(i!==index))});dots.forEach((d,i)=>{d.classList.toggle('active',i===index);d.setAttribute('aria-pressed',String(i===index))});caption.textContent=shots[index].dataset.caption;if(animate&&!reduceMotion.matches){heroGallery.classList.remove('shimmer');requestAnimationFrame(()=>requestAnimationFrame(()=>heroGallery.classList.add('shimmer')))}};
 const setPause=()=>{pauseButton.textContent=paused?'▶':'Ⅱ';pauseButton.setAttribute('aria-label',paused?'Fotopresentatie afspelen':'Fotopresentatie pauzeren');pauseButton.setAttribute('aria-pressed',String(paused))};
 const schedule=()=>{clearInterval(timer);if(!paused&&!hovered&&!focused&&visible&&!document.hidden)timer=setInterval(()=>selectSlide(index+1,true),5800)};
 dots.forEach((d,i)=>d.addEventListener('click',()=>{selectSlide(i,true);schedule()}));pauseButton.addEventListener('click',()=>{paused=!paused;setPause();schedule()});heroGallery.addEventListener('mouseenter',()=>{hovered=true;schedule()});heroGallery.addEventListener('mouseleave',()=>{hovered=false;schedule()});heroGallery.addEventListener('focusin',()=>{focused=true;schedule()});heroGallery.addEventListener('focusout',e=>{if(!heroGallery.contains(e.relatedTarget)){focused=false;schedule()}});document.addEventListener('visibilitychange',schedule);if('IntersectionObserver'in window){new IntersectionObserver(es=>{visible=es[0].isIntersecting;schedule()},{threshold:.2}).observe(heroGallery)}reduceMotion.addEventListener?.('change',()=>{paused=reduceMotion.matches;setPause();schedule()});selectSlide(0,false);setPause();schedule();
}
const cookies=q('.cookie-banner');
let reviewStarted=false;
function pref(){try{return localStorage.getItem('ks-cookie-preference-v2')}catch{return null}}
function showCookies(){cookies?.classList.add('show')}
function setPref(value){try{localStorage.setItem('ks-cookie-preference-v2',value)}catch{}cookies?.classList.remove('show');if(value==='external')loadReviews();else if(reviewStarted)location.reload()}
qa('[data-cookies]').forEach(b=>b.addEventListener('click',showCookies));
q('[data-cookie-close]')?.addEventListener('click',()=>setPref('essential'));
q('[data-cookie-external]')?.addEventListener('click',()=>setPref('external'));
if(!pref())setTimeout(showCookies,1450);
function loadReviews(){
 const host=q('#reviews-widget'),status=q('#review-status'),btn=q('#load-reviews');if(!host||reviewStarted)return;
 reviewStarted=true;host.hidden=false;btn.disabled=true;btn.textContent='Beoordelingen laden…';status.textContent='De Google-beoordelingen worden geladen.';
 const widget=document.createElement('div');widget.className='elfsight-app-454d9aa1-2473-4a6d-a7fb-71d5e49bb726';widget.setAttribute('data-elfsight-app-lazy','');host.appendChild(widget);
 const script=document.createElement('script');script.src='https://elfsightcdn.com/platform.js';script.async=true;script.referrerPolicy='strict-origin-when-cross-origin';
 let finished=false;function done(){if(finished)return;finished=true;btn.hidden=true;status.textContent='';q('#reviews')?.classList.add('reviews-loaded');q('#review-consent')?.setAttribute('hidden','');observer?.disconnect()}
 function fail(){if(finished)return;finished=true;status.textContent='De widget is momenteel niet beschikbaar. Bekijk de beoordelingen rechtstreeks via het Google-profiel.';btn.hidden=true;observer?.disconnect()}
 const observer=typeof MutationObserver==='function'?new MutationObserver(()=>{if(widget.querySelector('iframe,[class*="review"],[class*="Review"],[class*="widget"],[class*="Widget"]')||widget.shadowRoot)done()}):null;
 observer?.observe(widget,{childList:true,subtree:true});
 script.addEventListener('error',fail);document.head.appendChild(script);setTimeout(()=>{if(widget.children.length||widget.shadowRoot)done();else fail()},15000);
}
q('#load-reviews')?.addEventListener('click',loadReviews);
if(pref()==='external')loadReviews();
const form=q('#contact-form');if(form){const wanted=new URLSearchParams(location.search).get('dienst');if(wanted){const s=q('[name=dienst]',form);if(Array.from(s.options).some(o=>o.value===wanted))s.value=wanted}form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const body='Naam: '+d.get('naam')+'\nE-mail: '+d.get('email')+'\nTelefoon: '+d.get('telefoon')+'\nGemeente: '+d.get('gemeente')+'\nDienst: '+d.get('dienst')+'\n\n'+d.get('bericht');const url='mailto:info@ks-cleaning.be?subject='+encodeURIComponent('Aanvraag KS Cleaning – '+d.get('dienst'))+'&body='+encodeURIComponent(body);q('.status',form).textContent='Je e-mailprogramma wordt geopend. Verstuur daar je bericht om de aanvraag te verzenden.';location.href=url})}
if(matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches){
 const custom=document.createElement('span');custom.className='ks-cursor';custom.setAttribute('aria-hidden','true');document.body.appendChild(custom);document.documentElement.classList.add('cursor-enhanced');
 document.addEventListener('pointermove',e=>{custom.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0) translate(-50%,-50%)';custom.classList.add('visible');custom.classList.toggle('interactive',!!e.target.closest('a,button,summary'));custom.classList.toggle('hide',!!e.target.closest('input,textarea,select'))},{passive:true});document.documentElement.addEventListener('pointerleave',()=>custom.classList.remove('visible'));document.addEventListener('pointerdown',()=>custom.classList.add('pressed'));document.addEventListener('pointerup',()=>custom.classList.remove('pressed'));
 const hero=q('.hero-photo');if(hero){hero.addEventListener('pointermove',e=>{const b=hero.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;hero.style.setProperty('--mx',x*100+'%');hero.style.setProperty('--my',y*100+'%');hero.style.setProperty('--rx',(0.5-y)*2.1+'deg');hero.style.setProperty('--ry',(x-0.5)*3.2+'deg');hero.style.setProperty('--px',(x-.5)*12+'px');hero.style.setProperty('--py',(y-.5)*12+'px')},{passive:true});hero.addEventListener('pointerleave',()=>{hero.style.setProperty('--rx','0deg');hero.style.setProperty('--ry','0deg');hero.style.setProperty('--px','0px');hero.style.setProperty('--py','0px')})}
}

if(matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches){qa('.service-card').forEach(card=>{card.addEventListener('pointermove',e=>{const b=card.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;card.style.setProperty('--card-x',x*100+'%');card.style.setProperty('--card-y',y*100+'%');card.style.setProperty('--tilt-x',(0.5-y)*3.5+'deg');card.style.setProperty('--tilt-y',(x-0.5)*4.5+'deg')},{passive:true});card.addEventListener('pointerleave',()=>{card.style.setProperty('--tilt-x','0deg');card.style.setProperty('--tilt-y','0deg')})})}

// Mobile navigation and accessible quote wizard.
if(toggle&&links){
 const closeMenu=()=>{links.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Menu openen');document.body.classList.remove('menu-open')};
 toggle.addEventListener('click',()=>document.body.classList.toggle('menu-open',links.classList.contains('open')));
 qa('a',links).forEach(a=>a.addEventListener('click',closeMenu));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){closeMenu();toggle.focus()}});
 document.addEventListener('click',e=>{if(links.classList.contains('open')&&!links.contains(e.target)&&!toggle.contains(e.target))closeMenu()});
}
const wizard=q('#quote-form');
if(wizard){
 const steps=qa('[data-quote-step]',wizard), indicators=qa('.quote-steps li',wizard), next=q('#quote-next'), back=q('#quote-back'), detailBox=q('#quote-detail-fields'), error=q('.quote-error'), cache={};
 let step=0, chosen='', summaryText='';
 const select=(label, options, required=false)=>({label,options,required});
 const num=(label,required=false)=>({label,type:'number',required});
 const frequency=select('Frequentie',['Eenmalige reiniging','Periodiek onderhoud','Nog te bespreken']);
 const schema={
  'glazenwasser-gent':[num('Aantal ramen'),select('Grootte van de ramen',['Kleine ramen','Gemiddelde ramen','Grote ramen / glaspartijen','Verschillende formaten','Weet ik niet']),select('Hoogte / verdieping',['Gelijkvloers','1e verdieping','2e verdieping','3e verdieping of hoger','Meerdere verdiepingen']),select('Welke zijde?',['Buitenzijde','Binnen- en buitenzijde','Binnenzijde']),frequency],
  'gevel-en-dak-reiniging':[select('Te reinigen oppervlak',['Gevel','Dak','Luifel','Terras of oprit','Dakgoten','Andere'],true),num('Oppervlakte in m² (indien bekend)'),select('Soort gebouw',['Woning','Bedrijfsgebouw','Andere']),select('Bereikbaarheid',['Goed bereikbaar','Op hoogte','Moeilijk bereikbaar','Weet ik niet'])],
  'softwash-reiniging':[select('Te reinigen oppervlak',['Dak','Gevel','Terras','Houtwerk','Andere'],true),num('Oppervlakte in m² (indien bekend)'),select('Vervuiling',['Mos / algen','Aanslag','Andere / onbekend']),select('Bereikbaarheid',['Goed bereikbaar','Op hoogte','Moeilijk bereikbaar','Weet ik niet'])],
  'mobielecar-en-truckwash':[select('Type voertuigen',['Personenwagens','Bestelwagens','Vrachtwagens','Gemengd wagenpark'],true),num('Aantal voertuigen',true),frequency],
  'interieurcleaning-tapijten':[select('Wat wilt u reinigen?',['Tapijten','Zetels','Interieur en bekleding','Combinatie'],true),num('Aantal stukken (indien bekend)'),num('Oppervlakte in m² (indien bekend)'),select('Locatie',['Woning','Kantoor of bedrijf','Andere'])],
  'containerreiniging':[num('Aantal containers',true),select('Type container',['Afvalcontainer','Bedrijfscontainer','Andere / onbekend']),frequency],
  'zonnepanelen':[num('Aantal zonnepanelen',true),select('Plaatsing',['Schuin dak','Plat dak','Op de grond','Andere / onbekend']),select('Bereikbaarheid',['Goed bereikbaar','Op hoogte','Weet ik niet'])]
 };
 function saveDetails(){if(chosen)cache[chosen]=qa('input,select',detailBox).map(el=>el.value)}
 function makeField(def,i){
  const field=document.createElement('div');field.className='field';
  const label=document.createElement('label'), id='qd-'+i;label.htmlFor=id;label.textContent=def.label+(def.required?' *':'');field.append(label);
  let input;
  if(def.options){input=document.createElement('select');input.add(new Option('Maak een keuze',''));def.options.forEach(o=>input.add(new Option(o,o)))}
  else {input=document.createElement('input');input.type=def.type||'text';if(def.type==='number'){input.min='1';input.max='1000000';input.step='1';input.inputMode='numeric';input.placeholder='Aantal';}}
  input.id=id;input.dataset.label=def.label;input.required=!!def.required;
  if(cache[chosen]?.[i]!==undefined)input.value=cache[chosen][i];
  field.append(input);return field;
 }
 function currentChoice(){return q('input[name="quote-service"]:checked',wizard)}
 function titleForChoice(){return currentChoice()?.closest('label')?.querySelector('strong')?.textContent||''}
 function details(){saveDetails();const selected=currentChoice();if(!selected)return;chosen=selected.value;detailBox.replaceChildren(...schema[chosen].map(makeField));q('#quote-detail-intro').textContent='Uw keuze: '+titleForChoice()+'. Vul in wat u al weet.'}
 function summary(){
  const groups=[['Dienst',[['Reiniging',titleForChoice()],...qa('input,select',detailBox).map(el=>[el.dataset.label,el.value||'Nog te bespreken']),['Bijkomende informatie',q('#q-notes').value.trim()||'Geen']]],['Uw gegevens',[['Naam',q('#q-name').value.trim()],['Postcode en gemeente',q('#q-town').value.trim()],['E-mail',q('#q-email').value.trim()],['Telefoon',q('#q-phone').value.trim()||'Niet opgegeven']]]];
  const box=q('#quote-summary');box.replaceChildren();
  groups.forEach(([heading,values],i)=>{const container=document.createElement('section');const header=document.createElement('div');header.className='summary-heading';const h=document.createElement('h3');h.textContent=heading;const edit=document.createElement('button');edit.type='button';edit.textContent='Wijzigen';edit.className='summary-edit';edit.addEventListener('click',()=>show(i===0?0:2));header.append(h,edit);container.append(header);const dl=document.createElement('dl');values.forEach(([k,v])=>{const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=v;dl.append(dt,dd)});container.append(dl);box.append(container)});
  summaryText='Aanvraag richtprijs KS Cleaning\n\n'+groups.map(([heading,values])=>heading+'\n'+values.map(([k,v])=>k+': '+v).join('\n')).join('\n\n');
  q('#quote-send').href='mailto:info@ks-cleaning.be?subject='+encodeURIComponent('Richtprijs KS Cleaning – '+titleForChoice())+'&body='+encodeURIComponent(summaryText);
 }
 function show(n, focus=true){step=n;steps.forEach((s,i)=>s.hidden=i!==n);indicators.forEach((el,i)=>{el.classList.toggle('current',i===n);el.classList.toggle('done',i<n);if(i===n)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')});q('.quote-step-label').textContent='Stap '+(n+1)+' van 4';q('.quote-progress-track').style.setProperty('--progress',((n+1)/4*100)+'%');back.hidden=n===0;next.hidden=n===3;next.textContent=n===2?'Bekijk uw aanvraag':'Volgende stap';if(n===1)details();if(n===3)summary();if(focus){steps[n].querySelector('h2').focus({preventScroll:true});if(window.matchMedia('(max-width:900px)').matches)wizard.scrollIntoView({block:'start',behavior:reduceMotion.matches?'instant':'smooth'})}}
 function advance(){
  if(step===0&&!currentChoice()){error.hidden=false;steps[0].querySelector('input').focus();return}
  error.hidden=true;
  const inputs=qa('input,select,textarea',steps[step]);
  for(const el of inputs){if(el.required&&typeof el.value==='string'&&!el.value.trim()){el.setCustomValidity('Vul dit veld in.')}else el.setCustomValidity('');if(!el.checkValidity()){el.reportValidity();return}}
  if(step===1)saveDetails();if(step<3)show(step+1)
 }
 next.addEventListener('click',advance);back.addEventListener('click',()=>{if(step===1)saveDetails();if(step>0)show(step-1)});
 wizard.addEventListener('submit',e=>{e.preventDefault();if(step<3)advance()});
 wizard.addEventListener('input',e=>{e.target.setCustomValidity?.('');if(e.target.name==='quote-service')error.hidden=true});
 q('#quote-copy').addEventListener('click',async()=>{const status=q('#quote-status');try{await navigator.clipboard.writeText(summaryText);status.textContent='Uw aanvraag is gekopieerd. Plak ze in een e-mail naar info@ks-cleaning.be.'}catch{status.textContent='Kopiëren is niet beschikbaar. Gebruik de e-mailknop.'}});
 q('#quote-load-online').addEventListener('click',e=>{const iframe=document.createElement('iframe');iframe.title='Online richtprijsaanvraag van KS Cleaning';iframe.src='https://form.typeform.com/to/uiRivxCZ?typeform-embed=embed-widget';iframe.referrerPolicy='strict-origin-when-cross-origin';iframe.setAttribute('allow','fullscreen');q('#quote-embed').append(iframe);e.currentTarget.hidden=true});
 const wanted=new URLSearchParams(location.search).get('dienst');const preferred=qa('input[name="quote-service"]',wizard).find(el=>el.value===wanted);if(preferred)preferred.checked=true;
 show(0,false);
}


// Keep long copy readable and selectable. Sentence-level hover is visual only.
if(typeof Intl.Segmenter==='function'){
 const sentences=new Intl.Segmenter('nl-BE',{granularity:'sentence'});
 qa('main p,main .article li,main .places li,main dt,main dd,.footer p,.topbar .shell>span,.trust-item small,.choice-text small,.hero-caption').forEach(el=>{
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:node=>node.textContent.trim()&&!node.parentElement.closest('a,button,script,style,.ks-sentence,.rating-line')?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT});
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  for(const node of nodes){const fragment=document.createDocumentFragment();for(const {segment} of sentences.segment(node.textContent)){if(!segment.trim()){fragment.append(document.createTextNode(segment));continue}const span=document.createElement('span');span.className='ks-sentence';span.textContent=segment;fragment.append(span)}node.replaceWith(fragment)}
 });
}
