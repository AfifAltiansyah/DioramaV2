const A='https://images.unsplash.com/';
const photos={hero:'photo-1536240478700-b869070f9279',film:'photo-1485846234645-a62644f84728',portrait:'photo-1534528741775-53994a69daeb',celebration:'photo-1519741497674-611481863552',editorial:'photo-1529139574466-a303027c1d8b',event:'photo-1492684223066-81342ee5ff30',studio:'photo-1492619375914-88005aa9e8fb',camera:'photo-1516035069371-29a1b244cc32',web:'photo-1460925895917-afdab827c52f',design:'photo-1558655146-d09347e92766',light:'photo-1500530855697-b586d89ba3ee',team:'photo-1521737711867-e3b97375f902',fashion:'photo-1483985988355-763728e1935b'};
const img=(key,w=1200)=>`${A}${photos[key]||photos.film}?auto=format&fit=crop&w=${w}&q=82`;
const projects={film:[['A Day in Gold','Celebration Film','04:32','celebration'],['Quiet Hours','Portrait Film','02:18','portrait'],['After the Applause','Event Film','06:04','event'],['Light / Form','Brand Story','01:45','studio'],['The Long Way Home','Celebration Film','05:17','light'],['Room for Wonder','Showreel','01:28','camera']],photo:[['In Their Element','Portraits','portrait'],['A Golden Hour','Celebrations','celebration'],['Soft Geometry','Editorial','editorial'],['The Crowd, Then','Events','event'],['Still Life / No. 04','Editorial','light'],['Faces in Motion','Portraits','fashion']],studio:[['The Portrait Room','Studio Tour','studio'],['Behind the Lens','Behind the Scenes','camera'],['A Place to Make','Studio Experience','light']],web:[['Portfolio / 01','Creative portfolio','design'],['Studio / 02','Studio website','web'],['Journal / 03','Editorial website','camera'],['Shop / 04','Commerce concept','light']]};
const nav=[['Home','index.html','home'],['Films','films.html','films'],['Photography','photography.html','photography'],['Studio','studio.html','studio'],['Services','services.html','services'],['About','about.html','about'],['Contact','contact.html','contact']];
function header(page){return `<div class="site-loader" role="status" aria-live="polite"><div class="loader-frame"><div class="loader-topline"><span>DIORAMA PRODUCTION</span><span>VISUAL STUDIO · 01</span></div><div class="loader-center"><div class="loader-orbit" aria-hidden="true"><i></i><b></b><span></span></div><img class="loader-logo" src="assets/diorama-logo.png" alt="DioRama Production"><p class="loader-status">Preparing the first frame</p></div><div class="loader-bottom"><div class="loader-track" role="progressbar" aria-label="Loading website" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span></span></div><div class="loader-bottomline"><span>PHOTOGRAPHY · FILM · DIGITAL</span><strong>00%</strong></div></div><button class="loader-skip" type="button">Skip intro <span>↗</span></button></div></div><header class="topbar"><div class="wrap nav"><a class="brand" href="index.html" aria-label="DioRama Production home"><img src="assets/diorama-logo.png" alt="DioRama Production"></a><nav class="links" aria-label="Main navigation">${nav.map(([n,u,k])=>`<a class="${page===k?'active':''}" href="${u}">${n}</a>`).join('')}</nav><a class="cta" href="contact.html">Book / Inquire <span>↗</span></a><button class="menu-toggle" aria-label="Open navigation" aria-expanded="false">☰</button><nav class="mobile-nav" aria-label="Mobile navigation">${nav.map(([n,u,k])=>`<a class="${page===k?'active':''}" href="${u}">${n}</a>`).join('')}</nav></div></header>`}
function footer(){return `<footer class="footer"><div class="wrap"><div class="footer-top"><div class="footer-brand"><a href="index.html"><img src="assets/diorama-logo.png" alt="DioRama Production"></a><p>Stories, in every frame. Photography, film, studio, and digital experiences.</p></div><div class="footer-col"><h4>Explore</h4><a href="films.html">Films</a><a href="photography.html">Photography</a><a href="studio.html">Studio</a><a href="web-design.html">Website Design</a></div><div class="footer-col"><h4>Studio</h4><a href="about.html">About DioRama</a><a href="services.html">Services</a><a href="contact.html">Contact & Booking</a></div><div class="footer-col"><h4>Get in touch</h4><p>Email · [Add studio email]</p><p>WhatsApp · [Add phone number]</p><p>Location · [Add studio location]</p></div></div><div class="footer-bottom"><span>© <span id="year"></span> DioRama Production</span><span>Contact details and project credits are editable placeholders.</span></div></div></footer>`}
function card(item,type){const [name,sub,third,fourth]=item;const image=type==='film'?fourth:third;return `<article class="card detail-card" tabindex="0" role="button" data-title="${name}" data-category="${sub}" data-image="${img(image)}" data-type="${type}"><div class="card-image"><img loading="lazy" src="${img(image)}" alt="${sub} visual placeholder: ${name}"></div><div class="card-meta"><span>${sub}</span>${type==='film'?`<span>${fourth}</span>`:''}</div><h3>${name}</h3><p>${type==='film'?'Sample project · '+third:'Sample artwork placeholder'}</p></article>`}
function shelf(title,items,type,link,extraClass=''){const progress=extraClass.includes('featured-chapter')?'<div class="chapter-progress" aria-hidden="true"><span></span></div>':'';return `<section class="section tight ${extraClass}"><div class="wrap"><div class="section-head"><div><span class="eyebrow">Browse the collection</span><h2>${title}</h2></div><a class="text-link" href="${link}">View all ↗</a>${progress}</div><div class="shelf-wrap"><button class="shelf-arrow prev" aria-label="Scroll previous">‹</button><div class="shelf">${items.map(i=>card(i,type)).join('')}</div><button class="shelf-arrow next" aria-label="Scroll next">›</button></div></div></section>`}
function pageHero(kicker,title,text){return `<section class="page-hero"><div class="wrap page-intro"><span class="eyebrow">${kicker}</span><h1>${title}</h1><p>${text}</p></div></section>`}
function photoTile(item,index){return card(item,'photo').replace('class="card detail-card"',`class="card detail-card photo-tile photo-tile-${index+1}"`)}
function photoMosaic(){return `<section class="photo-chapter"><div class="photo-copy"><span class="eyebrow">Photography · DioRama</span><h2>Photography<br><em>Collections</em></h2><p>Portraits, celebrations, editorial, and events. Explore sample collections; captions and credits can be updated with confirmed project details.</p><a class="text-link" href="photography.html">View all photography ↗</a><div class="photo-progress" aria-hidden="true"><span></span></div></div><div class="photo-visual"><div class="photo-mosaic"><div class="photo-row photo-row-top">${projects.photo.slice(0,2).map(photoTile).join('')}</div><div class="photo-row photo-row-middle">${projects.photo.slice(2,4).map(photoTile).join('')}</div><div class="photo-row photo-row-bottom">${projects.photo.slice(4,6).map(photoTile).join('')}</div></div></div></section>`}
function home(){return `<main><section class="hero"><video class="hero-bg" muted playsinline preload="metadata" poster="assets/diorama-hero-poster.jpg" aria-label="DioRama studio hero film"><source src="assets/diorama-hero.mp4" type="video/mp4"></video><div class="wrap"><div class="hero-copy"><span class="eyebrow">DioRama Production</span><h1>Stories,<br><em>in every frame.</em></h1><p>Images with feeling. Films with a point of view. A creative studio for the stories worth telling.</p><div class="actions"><a class="cta" href="films.html">Watch showreel <span>▶</span></a><a class="cta outline" href="contact.html">Book / Inquire ↗</a></div></div></div><div class="hero-controls"><span>Photography · Film · Digital</span></div><div class="scroll-cue" aria-hidden="true"><span class="scroll-cue-line"></span><span>Scroll to explore</span></div></section>${shelf('Featured <em>Films</em>',projects.film,'film','films.html','featured-chapter')}${photoMosaic()}${shelf('Studio <em>Experiences</em>',projects.studio,'studio','studio.html')}<section class="section"><div class="wrap split"><div class="split-image"><img loading="lazy" src="${img('studio',1300)}" alt="Studio atmosphere placeholder"></div><div class="split-copy"><span class="eyebrow">Inside the studio</span><h2>A space for<br><em>good things.</em></h2><p>A look inside the creative space, the light, and the people who make each frame happen. Studio details and amenities will be added once confirmed.</p><a class="text-link" href="studio.html">Take the studio tour ↗</a></div></div></section>${shelf('Website Design <em>Projects</em>',projects.web,'web','web-design.html')}<section class="section tight"><div class="wrap"><div class="section-head"><div><span class="eyebrow">What we make</span><h2>Good stories.<br><em>Beautifully told.</em></h2></div><a class="text-link" href="services.html">Explore services ↗</a></div><div class="services-grid">${serviceCards()}</div></div></section><section class="quote"><div class="quote-depth-orb" aria-hidden="true"></div><div class="quote-layout"><div class="quote-aside"><span class="eyebrow">A note from the studio</span><p>Frames hold<br>what matters.</p><span class="quote-aside-rule" aria-hidden="true"></span></div><div class="quote-main"><span class="quote-mark" aria-hidden="true">“</span><blockquote><span class="quote-line">A place for the moments,</span><span class="quote-line">the people, and the ideas</span><span class="quote-line">that deserve <em>to be remembered.</em></span></blockquote><div class="quote-footer"><cite>Studio introduction · sample copy</cite><span>DioRama / Production</span></div></div></div></section><section class="cta-band"><div class="wrap"><h2>Have a story in mind?</h2><a class="cta" href="contact.html">Start a conversation ↗</a></div></section></main>`}
function serviceCards(){return [['01','◉','Photography','Portraits, celebrations, editorial, and events. Each frame begins with listening.','services.html'],['02','▷','Film & Video','From a first idea to the final cut, films built to hold attention and feeling.','services.html'],['03','✳','Website Design','Thoughtful, multi-page websites shaped around your story and your audience.','web-design.html']].map(([n,i,t,d,l])=>`<article class="service-card" data-num="${n}"><div class="icon">${i}</div><h3>${t}</h3><p>${d}</p><a href="${l}">Explore service ↗</a></article>`).join('')}
function films(){return `<main>${pageHero('Moving image','Films that <em>stay with you.</em>','Showreels, portraits, celebrations, and brand stories. The projects below are sample placeholders until DioRama’s real work and credits are added.')}<div class="image-banner"><img src="${img('film',1800)}" alt="Showreel artwork placeholder"><div class="banner-label">The DioRama showreel · placeholder</div></div><section class="section"><div class="wrap"><div class="section-head"><div><span class="eyebrow">Explore the films</span><h2>Browse <em>stories</em></h2></div></div><div class="filter-row" data-filter-group><button class="filter active" data-filter="all">All films</button>${['Events','Celebration Film','Portrait Film','Brand Story'].map(x=>`<button class="filter" data-filter="${x}">${x}</button>`).join('')}</div><div class="grid-cards">${projects.film.map(i=>card(i,'film')).join('')}</div></div></section><section class="cta-band"><div class="wrap"><h2>Make your next story a film.</h2><a class="cta" href="contact.html?service=Film%20%26%20Video">Inquire about film ↗</a></div></section></main>`}
function photography(){return `<main>${pageHero('Photography','A feeling, <em>held in light.</em>','Portraits, celebrations, editorial, and events. Explore sample collections; image captions and client credits can be updated with confirmed project details.')}<section class="section tight"><div class="wrap"><div class="filter-row" data-filter-group>${['All','Portraits','Celebrations','Editorial','Events'].map((x,i)=>`<button class="filter ${i===0?'active':''}" data-filter="${i===0?'all':x}">${x}</button>`).join('')}</div><div class="grid-cards">${projects.photo.map(i=>card(i,'photo')).join('')}</div></div></section><section class="cta-band"><div class="wrap"><h2>Let’s make something worth keeping.</h2><a class="cta" href="contact.html?service=Photography">Inquire about a session ↗</a></div></section></main>`}
function studio(){return `<main>${pageHero('The studio','A place to make <em>something real.</em>','Step into the space behind the images. This tour and the accompanying studio content are sample visuals; location, amenities, access, and rental details are placeholders until confirmed.')}<div class="image-banner"><img src="${img('studio',1800)}" alt="Studio tour artwork placeholder"><div class="banner-label">The Studio · tour placeholder</div></div>${shelf('Inside the <em>studio</em>',projects.studio,'studio','studio.html')}<section class="section"><div class="wrap split"><div class="split-copy"><span class="eyebrow">A simple process</span><h2>Arrive with an idea.<br><em>Leave with a story.</em></h2><p>We’ll talk through what you’re making, shape a plan together, then set the room and the pace for your session. Studio availability and specific facilities are confirmed by inquiry.</p><a class="cta" href="contact.html?service=Studio%20Session">Ask about a session ↗</a></div><div class="split-image"><img loading="lazy" src="${img('camera',1200)}" alt="Camera and set preparation placeholder"></div></div></section></main>`}
function services(){return `<main>${pageHero('What we do','Creative work, <em>from first frame to final launch.</em>','DioRama brings image-making and digital craft together. Tell us what you need and we’ll shape the right next step. Service details below are introductory; packages and prices have not been supplied.')}<section class="section"><div class="wrap"><div class="services-grid">${serviceCards()}${[['04','⌂','Studio Session','A creative space for your next portrait, production, or personal project. Availability and rental details by inquiry.','studio.html']].map(([n,i,t,d,l])=>`<article class="service-card" data-num="${n}"><div class="icon">${i}</div><h3>${t}</h3><p>${d}</p><a href="${l}">Explore studio ↗</a></article>`).join('')}</div></div></section><section class="section tight"><div class="wrap split"><div class="split-image"><img loading="lazy" src="${img('design',1200)}" alt="Website design work placeholder"></div><div class="split-copy"><span class="eyebrow">Digital craft</span><h2>Websites with<br><em>room to tell it all.</em></h2><p>Complete, multi-page websites that bring your work, services, and story together. Every project starts with a clear structure and a thoughtful conversation.</p><a class="text-link" href="web-design.html">Explore website design ↗</a></div></div></section><section class="cta-band"><div class="wrap"><h2>Not sure where to begin?</h2><a class="cta" href="contact.html">Tell us about it ↗</a></div></section></main>`}
function webDesign(){return `<main>${pageHero('Website design','More than a landing page. <em>A complete experience.</em>','DioRama designs multi-page websites that make it easy for people to understand your work, explore what you offer, and take the next step.')}<section class="section tight"><div class="wrap split"><div class="split-copy"><span class="eyebrow">Built around your story</span><h2>Structure with<br><em>a point of view.</em></h2><p>We bring strategy, art direction, and implementation together, creating a considered home for your brand across every page.</p><a class="cta" href="contact.html?service=Website%20Design">Inquire about a website ↗</a></div><div class="split-image"><img src="${img('web',1400)}" alt="Website design process sample artwork"></div></div></section><section class="section"><div class="wrap"><div class="section-head"><div><span class="eyebrow">Our process</span><h2>From first thought <em>to launch.</em></h2></div></div><div class="process">${[['01','Discover','We learn about your goals, audience, and story.'],['02','Structure','We map your content into a clear multi-page journey.'],['03','Design','We shape the visual system and key page experiences.'],['04','Build','We bring the approved design to life responsively.'],['05','Launch','We prepare your site for its next chapter.']].map(([n,t,d])=>`<article class="step"><span>${n}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}</div></div></section>${shelf('Selected <em>concepts</em>',projects.web,'web','web-design.html')}<section class="cta-band"><div class="wrap"><h2>Your website, made with intention.</h2><a class="cta" href="contact.html?service=Website%20Design">Start a website inquiry ↗</a></div></section></main>`}
function about(){return `<main>${pageHero('About DioRama','A creative studio for <em>stories worth telling.</em>','DioRama Production works across photography, film and video, studio sessions, and website design. Names, location, team details, and experience are reserved for confirmed information from the studio.')}<section class="section"><div class="wrap split"><div class="split-image"><img src="${img('team',1300)}" alt="Creative team artwork placeholder"></div><div class="split-copy"><span class="eyebrow">Our approach</span><h2>Make it thoughtful.<br><em>Make it matter.</em></h2><p>We believe creative work should feel personal and considered. From the first conversation to the final delivery, our focus is on making space for the story and the people inside it.</p><p style="color:var(--gold2)">Studio team · details to be added</p></div></div></section>${shelf('A little of <em>what we do</em>',projects.film,'film','films.html')}<section class="cta-band"><div class="wrap"><h2>Let’s make something together.</h2><a class="cta" href="contact.html">Get in touch ↗</a></div></section></main>`}
function contact(){return `<main>${pageHero('Contact & booking','Tell us what you’re <em>imagining.</em>','A few details help us understand your project and get back to you with the right questions. Contact information and studio location will be added once confirmed.')}<section class="section"><div class="wrap split" style="align-items:start"><div><span class="eyebrow">Start an inquiry</span><h2 style="font:500 43px var(--display);margin:16px 0">A little context<br><em>goes a long way.</em></h2><p style="color:var(--muted);max-width:420px">After you send your inquiry, the studio will review your brief and reply using your preferred contact method. This sample form currently demonstrates the page flow; connect it to a studio inbox before publishing.</p><div style="margin-top:40px;border-top:1px solid var(--line);padding-top:20px;color:var(--muted);font-size:13px"><p><span style="color:var(--gold2)">Email</span> · [Add studio email]</p><p><span style="color:var(--gold2)">WhatsApp / phone</span> · [Add phone number]</p><p><span style="color:var(--gold2)">Studio</span> · [Add address, hours, and social links]</p></div></div><form id="inquiry-form"><div class="form-grid"><div class="field"><label for="name">Your name *</label><input id="name" name="name" autocomplete="name" required placeholder="Name"></div><div class="field"><label for="reply">Email or WhatsApp *</label><input id="reply" name="reply" autocomplete="email" required placeholder="How should we reply?"></div><div class="field"><label for="service">I’m interested in *</label><select id="service" name="service" required><option value="">Choose a service</option><option>Photography</option><option>Film & Video</option><option>Website Design</option><option>Studio Session</option></select></div><div class="field"><label for="date">Preferred date</label><input id="date" name="date" type="date"></div><div class="field full"><label for="details">Tell us about your project *</label><textarea id="details" name="details" required placeholder="The story, the people, the feeling — anything you’d like us to know."></textarea></div><div class="field full"><button class="cta" type="submit">Send inquiry ↗</button><p class="form-note">Sample interaction only. This form does not send or store your information yet.</p></div></div><div class="success" role="status">Thanks for sharing your project. This demo form is not connected to an inbox yet; add a studio contact endpoint before publishing.</div></form></div></section></main>`}
const content={home,films,photography,studio,services,'web-design':webDesign,about,contact};
const page=document.body.dataset.page||'home';document.getElementById('app').innerHTML=header(page)+(content[page]||home)()+footer();document.getElementById('year').textContent=new Date().getFullYear();
const siteLoader=document.querySelector('.site-loader');
if(siteLoader){
  document.body.classList.add('is-loading');
  const appChildren=[...document.getElementById('app').children].filter(child=>child!==siteLoader);
  appChildren.forEach(child=>{child.inert=true});
  const track=siteLoader.querySelector('.loader-track'),fill=track.querySelector('span'),counter=siteLoader.querySelector('.loader-bottomline strong'),status=siteLoader.querySelector('.loader-status');
  const messages=[[0,'Preparing the first frame'],[36,'Setting the light'],[68,'Composing the story'],[92,'Almost ready']];
  const reduceLoaderMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const startedAt=performance.now();let progress=0,loaded=document.readyState==='complete',finished=false;
  window.addEventListener('load',()=>{loaded=true},{once:true});
  const dismiss=()=>{if(finished)return;finished=true;progress=100;fill.style.width='100%';track.setAttribute('aria-valuenow','100');counter.textContent='100%';status.textContent='Ready';setTimeout(()=>{siteLoader.classList.add('is-leaving');setTimeout(()=>{document.body.classList.remove('is-loading');appChildren.forEach(child=>{child.inert=false});siteLoader.remove()},reduceLoaderMotion?80:850)},reduceLoaderMotion?80:180)};
  const loaderFrame=(now)=>{if(finished)return;const elapsed=now-startedAt;const target=loaded?100:Math.min(92,elapsed/1550*92);progress+=Math.max(.1,(target-progress)*.075);if(progress>target)progress=target;const value=Math.floor(progress);fill.style.width=`${value}%`;track.setAttribute('aria-valuenow',String(value));counter.textContent=`${String(value).padStart(2,'0')}%`;for(const [threshold,label] of messages)if(value>=threshold)status.textContent=label;if((loaded&&elapsed>850)||elapsed>2500){dismiss();return}requestAnimationFrame(loaderFrame)};
  siteLoader.querySelector('.loader-skip').addEventListener('click',dismiss);
  requestAnimationFrame(loaderFrame);
}

const heroVideo=document.querySelector('.hero-bg'),videoToggle=document.querySelector('.video-toggle');if(heroVideo&&videoToggle){const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;const desktopScrub=!reduced&&window.matchMedia('(min-width: 761px)').matches&&window.gsap&&window.ScrollTrigger;heroVideo.addEventListener('error',()=>{videoToggle.hidden=true});if(reduced){heroVideo.pause();videoToggle.hidden=true}else if(!desktopScrub){heroVideo.addEventListener('loadeddata',()=>{videoToggle.hidden=false});if(heroVideo.readyState>=2)videoToggle.hidden=false;videoToggle.addEventListener('click',()=>{if(heroVideo.paused){heroVideo.play();videoToggle.textContent='Ⅱ';videoToggle.setAttribute('aria-pressed','false');videoToggle.setAttribute('aria-label','Pause hero video')}else{heroVideo.pause();videoToggle.textContent='▶';videoToggle.setAttribute('aria-pressed','true');videoToggle.setAttribute('aria-label','Play hero video')}})}}const menu=document.querySelector('.menu-toggle'),mob=document.querySelector('.mobile-nav');menu.addEventListener('click',()=>{const open=mob.classList.toggle('open');menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'});
document.querySelectorAll('.shelf-wrap').forEach(w=>{const shelf=w.querySelector('.shelf');w.querySelector('.prev').addEventListener('click',()=>shelf.scrollBy({left:-shelf.clientWidth*.8,behavior:'smooth'}));w.querySelector('.next').addEventListener('click',()=>shelf.scrollBy({left:shelf.clientWidth*.8,behavior:'smooth'}));shelf.addEventListener('keydown',e=>{if(e.key==='ArrowRight')shelf.scrollBy({left:280,behavior:'smooth'});if(e.key==='ArrowLeft')shelf.scrollBy({left:-280,behavior:'smooth'})})});
document.querySelectorAll('[data-filter-group]').forEach(group=>group.addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;group.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));const val=b.dataset.filter;document.querySelectorAll('.grid-cards .card').forEach(c=>{const cat=c.dataset.category.toLowerCase();c.style.display=val==='all'||cat===val.toLowerCase()||cat.includes(val.toLowerCase().replace(/s$/,''))?'':'none'})}));
const modal=document.createElement('div');modal.className='modal';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-label','Project details');modal.innerHTML='<div class="modal-box"><button class="modal-close" aria-label="Close project details">×</button><img alt=""><div class="modal-content"></div></div>';document.body.append(modal);const close=()=>modal.classList.remove('open');modal.querySelector('.modal-close').addEventListener('click',close);modal.addEventListener('click',e=>{if(e.target===modal)close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close();if(modal.classList.contains('open')&&e.key==='ArrowRight'){modal.querySelector('.modal-content').scrollIntoView({behavior:'smooth'})}});document.querySelectorAll('.detail-card').forEach(c=>{const open=()=>{modal.querySelector('img').src=c.dataset.image;modal.querySelector('img').alt=`${c.dataset.title} sample artwork`;modal.querySelector('.modal-content').innerHTML=`<span class="eyebrow">${c.dataset.category} · Sample placeholder</span><h2 style="font:500 34px var(--display);margin:12px 0">${c.dataset.title}</h2><p style="color:var(--muted)">Project description, production credits, and final artwork will be added when DioRama’s confirmed portfolio details are available.</p><a class="cta" href="contact.html">Inquire about a project ↗</a>`;modal.classList.add('open');modal.querySelector('.modal-close').focus()};c.addEventListener('click',open);c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}})});
const form=document.getElementById('inquiry-form');if(form){const q=new URLSearchParams(location.search).get('service');if(q)form.service.value=q;form.addEventListener('submit',e=>{e.preventDefault();if(form.reportValidity())form.querySelector('.success').classList.add('show')})}


// Scroll-led motion: keep the browser's native scroll behavior and use ScrollTrigger only where it adds a clear story beat.
(function initCinematicMotion(){
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !window.gsap || !window.ScrollTrigger) return;
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  // Gentle entrance cues are triggered once, leaving the rest of the page fully readable if scripts are unavailable.
  const revealTargets = document.querySelectorAll('.page-intro, .section-head, .split-image, .split-copy, .service-card, .quote, .cta-band, .process .step, .grid-cards .card, .image-banner, .footer-top');
  if (revealTargets.length) {
    gsap.set(revealTargets, { autoAlpha: 0, y: 24 });
    ScrollTrigger.batch(revealTargets, {
      start: 'top 88%', once: true, batchMax: 4, interval: 0.08,
      onEnter: (elements) => gsap.to(elements, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.09, ease: 'power2.out', overwrite: true })
    });
  }
  document.querySelectorAll('.split-image img, .image-banner img').forEach((image) => {
    gsap.fromTo(image, { yPercent: -5, scale: 1.07 }, {
      yPercent: 5, scale: 1.07, ease: 'none',
      scrollTrigger: { trigger: image.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
    });
  });

  // Reveal image panels through a soft vertical mask, echoing the reference's editorial section changes.
  document.querySelectorAll('.split-image, .image-banner, .detail-card .card-image').forEach((panel) => {
    gsap.fromTo(panel, { clipPath: 'inset(12% 0 12% 0 round 2px)' }, {
      clipPath: 'inset(0% 0 0% 0 round 2px)', ease: 'none',
      scrollTrigger: { trigger: panel, start: 'top 92%', end: 'top 58%', scrub: 0.7, invalidateOnRefresh: true }
    });
  });

  // Turn the studio note into a held, full-screen story beat on larger screens.
  const quote = document.querySelector('.quote');
  if (quote) {
    gsap.matchMedia().add('(min-width: 1000px)', () => {
      const lines = quote.querySelectorAll('.quote-line');
      const aside = quote.querySelector('.quote-aside');
      const orb = quote.querySelector('.quote-depth-orb');
      const cite = quote.querySelector('cite');
      const scene = gsap.timeline({
        scrollTrigger: { trigger: quote, start: 'top top', end: '+=72%', pin: true, scrub: 0.9, anticipatePin: 1, invalidateOnRefresh: true }
      });
      if (aside) scene.fromTo(aside, { x: -42, autoAlpha: .3 }, { x: 0, autoAlpha: 1, ease: 'none', duration: .42 }, 0);
      if (lines.length) scene.fromTo(lines, { y: 54, autoAlpha: .18, clipPath: 'inset(0 0 100% 0)' }, { y: 0, autoAlpha: 1, clipPath: 'inset(0 0 0% 0)', ease: 'none', duration: .72, stagger: .14 }, .08);
      if (orb) {
        const orbMotion = { scale: .62, tiltX: 28, tiltY: -34 };
        scene.to(orbMotion, { scale: 1.18, tiltX: 72, tiltY: 42, ease: 'none', duration: 1, onUpdate: () => {
          orb.style.setProperty('--quote-orb-scale', orbMotion.scale);
          orb.style.setProperty('--quote-orb-tilt-x', `${orbMotion.tiltX}deg`);
          orb.style.setProperty('--quote-orb-tilt-y', `${orbMotion.tiltY}deg`);
        } }, 0);
      }
      if (cite) scene.fromTo(cite, { y: 16, autoAlpha: .25 }, { y: 0, autoAlpha: 1, ease: 'none', duration: .32 }, .58);
      return () => scene.scrollTrigger && scene.scrollTrigger.kill();
    });
  }

  // The home hero becomes a short, pinned film chapter on larger screens. The supplied video is scrubbed frame-by-frame by scroll.
  const hero = document.querySelector('.hero');
  const video = document.querySelector('.hero-bg');
  const toggle = document.querySelector('.video-toggle');
  const desktopMotion = window.matchMedia('(min-width: 761px)').matches;
  if (!hero || !video) return;

  let scrollMotionEnabled = true;
  let heroScrollActive = false;
  let heroTimeline;
  let pendingVideoTime = 0;
  let videoSeekInFlight = false;
  let lastVideoSeekAt = 0;
  const seekHeroFrame = (time) => {
    pendingVideoTime = Math.max(0, Math.min(video.duration || 0, time));
    if (videoSeekInFlight || performance.now() - lastVideoSeekAt < 45) return;
    if (Math.abs(video.currentTime - pendingVideoTime) < 0.045) return;
    videoSeekInFlight = true;
    lastVideoSeekAt = performance.now();
    video.currentTime = pendingVideoTime;
  };
  video.addEventListener('seeked', () => {
    videoSeekInFlight = false;
    if (scrollMotionEnabled && Math.abs(video.currentTime - pendingVideoTime) > 0.08) {
      window.setTimeout(() => seekHeroFrame(pendingVideoTime), 45);
    }
  });
  const setupHeroScrub = () => {
    if (heroTimeline || !Number.isFinite(video.duration) || video.duration <= 0) return;
    // Hold on the poster frame at rest; scroll is the only input that moves the film.
    const openingTime = Math.min(1.6, video.duration * 0.08);
    video.pause();
    try { video.currentTime = openingTime; } catch (_) {}
    if (toggle) toggle.hidden = true;
    const videoPlayhead = { time: openingTime };
    heroTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: hero, start: 'top top', end: desktopMotion ? '+=130%' : 'bottom top', pin: desktopMotion, scrub: 1.1, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (self.progress > 0.002 && !heroScrollActive) {
            heroScrollActive = true;
            video.pause();
          }
        }
      },
      defaults: { ease: 'none' }
    });
    heroTimeline.to(videoPlayhead, { time: video.duration, duration: 1, onUpdate: () => { if (scrollMotionEnabled && heroScrollActive) seekHeroFrame(videoPlayhead.time); } }, 0);
    heroTimeline.to(video, { scale: 1.1, duration: 1 }, 0);
    heroTimeline.to(video, { autoAlpha: 0.42, duration: 0.14 }, 0.86);
    const copy = hero.querySelector('.hero-copy');
    if (copy) heroTimeline.to(copy, { yPercent: -16, autoAlpha: 0, duration: 0.42 }, 0.48);
    const cue = hero.querySelector('.scroll-cue');
    if (cue) heroTimeline.to(cue, { autoAlpha: 0, duration: 0.15 }, 0.15);
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    initFeaturedChapter();
    initPhotoChapter();
  };
  function initFeaturedChapter() {
    const chapter = document.querySelector('.featured-chapter');
    if (!chapter) return;
    const shelf = chapter.querySelector('.shelf');
    const rail = chapter.querySelector('.shelf-wrap');
    const progress = chapter.querySelector('.chapter-progress span');
    if (!shelf || !rail) return;
    const chapterMedia = gsap.matchMedia();
    chapterMedia.add('(min-width: 1000px)', () => {
      const travel = () => Math.max(0, shelf.scrollWidth - rail.clientWidth);
      if (travel() < 40) return;
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: chapter,
          start: 'top top',
          end: () => `+=${travel() + window.innerWidth * 0.28}`,
          pin: true,
          scrub: 1.1,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });
      timeline.to(shelf, { x: () => -travel(), ease: 'none', duration: 1 }, 0);
      if (progress) timeline.to(progress, { scaleX: 1, ease: 'none', duration: 1 }, 0);
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });
  }
  function initPhotoChapter() {
    const chapter = document.querySelector('.photo-chapter');
    if (!chapter) return;
    const viewport = chapter.querySelector('.photo-visual');
    const photoRows = [...chapter.querySelectorAll('.photo-row')];
    const progress = chapter.querySelector('.photo-progress span');
    if (!viewport || photoRows.length !== 3) return;
    const photoMedia = gsap.matchMedia();
    photoMedia.add('(min-width: 1000px)', () => {
      const visibleWidth = () => Math.min(viewport.clientWidth, Math.max(0, window.innerWidth - viewport.getBoundingClientRect().left));
      const travelFor = (row) => Math.max(0, row.scrollWidth - visibleWidth());
      const longestTravel = () => Math.max(...photoRows.map(travelFor));
      if (longestTravel() < 40) return;
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: chapter,
          start: 'top top',
          end: () => `+=${longestTravel() + window.innerWidth * 0.3}`,
          pin: true,
          scrub: 1.1,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });
      photoRows.forEach((row) => timeline.to(row, { x: () => -travelFor(row), ease: 'none', duration: 1 }, 0));
      if (progress) timeline.to(progress, { scaleX: 1, ease: 'none', duration: 1 }, 0);
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });
    photoMedia.add('(max-width: 999px)', () => {
      const tiles = chapter.querySelectorAll('.photo-copy, .photo-tile');
      gsap.set(tiles, { autoAlpha: 0, y: 18 });
      ScrollTrigger.batch(tiles, {
        start: 'top 88%', once: true, batchMax: 3, interval: 0.08,
        onEnter: (elements) => gsap.to(elements, { autoAlpha: 1, y: 0, duration: 0.65, stagger: 0.08, ease: 'power2.out', overwrite: true })
      });
    });
  }
  if (video.readyState >= 1) setupHeroScrub();
  else video.addEventListener('loadedmetadata', setupHeroScrub, { once: true });
})();

// A lightweight depth field gives the studio note a subtle, scroll-linked parallax.
(function initQuoteParticles(){
  const section = document.querySelector('.quote');
  if (!section) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'quote-particles';
  canvas.setAttribute('aria-hidden', 'true');
  const orb = section.querySelector('.quote-depth-orb') || document.createElement('div');
  orb.classList.add('quote-depth-orb');
  orb.setAttribute('aria-hidden', 'true');
  if (!orb.parentElement) section.prepend(orb);
  section.prepend(canvas);
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let width = 0, height = 0, dpr = 1, progress = 0, visible = false, raf = 0, last = 0;
  let particles = [];
  const count = () => Math.max(28, Math.min(64, Math.round(width * height / 15000)));
  const resize = () => {
    const rect = section.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = Array.from({ length: count() }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: .2 + Math.random() * .8,
      r: .8 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      drift: .12 + Math.random() * .38
    }));
    draw(0, true);
  };
  const updateProgress = () => {
    const rect = section.getBoundingClientRect();
    progress = Math.max(-1, Math.min(1, (innerHeight - rect.top) / (innerHeight + rect.height) * 2 - 1));
  };
  const draw = (time, staticFrame = false) => {
    ctx.clearRect(0, 0, width, height);
    const mx = pointer.x * 17 + progress * 8;
    const my = pointer.y * 12 - progress * 11;
    const points = particles.map((p) => {
      const floatY = staticFrame ? 0 : Math.sin(time * .00035 + p.phase) * p.drift;
      let x = p.x + mx * p.z;
      let y = p.y + my * p.z + floatY;
      if (x < -10) x += width + 20; else if (x > width + 10) x -= width + 20;
      if (y < -10) y += height + 20; else if (y > height + 10) y -= height + 20;
      return { x, y, z: p.z };
    });

    for (let i = 0; i < points.length; i++) {
      const a = points[i];
      for (let j = i + 1; j < points.length; j++) {
        const b = points[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 105) {
          ctx.strokeStyle = `rgba(143,117,20,${(1 - dist / 105) * .22 * Math.min(a.z, b.z)})`;
          ctx.lineWidth = .6;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    points.forEach((p, i) => {
      const alpha = .28 + p.z * .65;
      const radius = particles[i].r * (.65 + p.z * .85);
      ctx.save();
      ctx.shadowColor = 'rgba(183,154,55,.85)';
      ctx.shadowBlur = 5 + p.z * 7;
      ctx.fillStyle = `rgba(238,220,164,${alpha})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, radius, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
  };
  const frame = (time) => {
    raf = 0;
    if (!visible || document.hidden) return;
    const elapsed = Math.min(48, time - (last || time));
    last = time;
    const easing = 1 - Math.pow(.001, elapsed / 1000);
    pointer.x += (pointer.tx - pointer.x) * easing;
    pointer.y += (pointer.ty - pointer.y) * easing;
    draw(time);
    raf = requestAnimationFrame(frame);
  };
  const start = () => {
    if (reduceMotion || !visible || document.hidden || raf) return;
    raf = requestAnimationFrame(frame);
  };
  const onPointer = (event) => {
    const rect = section.getBoundingClientRect();
    pointer.tx = (event.clientX - rect.left) / rect.width - .5;
    pointer.ty = (event.clientY - rect.top) / rect.height - .5;
    section.style.setProperty('--quote-pointer-x', `${pointer.tx * 20}px`);
    section.style.setProperty('--quote-pointer-y', `${pointer.ty * 16}px`);
  };
  const onScroll = () => {
    updateProgress();
    section.style.setProperty('--quote-scroll-y', `${progress * -14}px`);
    if (!reduceMotion) start();
  };

  resize();
  updateProgress();
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) { updateProgress(); draw(performance.now(), reduceMotion); start(); }
    else if (raf) { cancelAnimationFrame(raf); raf = 0; last = 0; }
  }, { rootMargin: '80px 0px' });
  observer.observe(section);
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  if (!reduceMotion) section.addEventListener('pointermove', onPointer, { passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden && raf) { cancelAnimationFrame(raf); raf = 0; } else start(); });
})();
