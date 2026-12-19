const $ = selector => document.querySelector(selector);
const touchScreen=matchMedia('(pointer:coarse)');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const hero = $('#home');
const header = $('header');
const landscape = $('#landscape');
const stars = $('#stars');
const scenes = [
  ['Eclipse','#c2a6ff'], ['Aurora','#76efef'], ['Solstice','#ffc188']
];

const stage = $('.stage');
const chapters = [...document.querySelectorAll('.chapter')];
const photos = [...landscape.children];
const canvas = $('#space');
const depth = $('#depth');
const backgrounds = $('.vistas');
const vistas = [...backgrounds.children];
const filters = $('#filters');
const gallery = $('#gallery');
const pages = [...document.querySelectorAll('.page')];
let stops=[], filterStart=0, tiles=[], end=0, glide;
const benchmark=['127.0.0.1','localhost'].includes(location.hostname) && new URLSearchParams(location.search).has('fps');
const track=$('.track i');
let lastPhase=-1;

const ease = x=>{ const t=clamp(x); return t*t*(3-2*t); };
let scene = -1, draw, pointerX = 0, pointerY = 0;
let distance = 0, width = 0, height = 0;
const clamp = value=>Math.min(1,Math.max(0,value));

function measure(){
  width=stage.clientWidth;
  height=stage.clientHeight;
  distance=hero.offsetHeight-height;
  end=document.documentElement.scrollHeight-innerHeight;
  stops=pages.map(el=>el.offsetTop);

  // Measure the normal-flow position, independent of the sticky toolbar.
  const filterHeight=filters.offsetHeight;
  const galleryTop=stops[0]+gallery.offsetTop;
  filterStart=galleryTop-filterHeight-parseFloat(getComputedStyle(filters).marginBottom);
  tiles=[...gallery.children].map(el=>({
    el,top:(el.offsetParent===gallery?galleryTop:stops[0])+el.offsetTop,size:el.offsetHeight
  }));
  schedule();
}
function travel(index) {
  const next = (index+3)%3;
  if(!distance || motion.matches || !sequence) paint(next);
  else if(glide) glide.go(distance*next/2,1.05,'power2.inOut');
  else window.scrollTo({top:distance*next/2,behavior:'smooth'});
}
document.querySelectorAll('.scenes button').forEach((button,i)=>{
  button.onclick = () => travel(scene+(i ? 1 : -1));
});
$('.scroll').onclick = ()=>scene===2 ? $('#work').scrollIntoView() : travel(scene+1);

// Seek a paused timeline from native scroll. No independent animation loop.
const sequence = window.gsap?.timeline({paused:true});
if(sequence){
  photos.forEach((photo,i)=>{
    if(i) sequence.fromTo(photo,{opacity:0},{opacity:1,duration:.68,ease:'sine.inOut'},i-.84);
    sequence.fromTo(photo,{scale:1},{scale:1.29,duration:1.54,ease:'none'},i);
    if(i) sequence.fromTo(chapters[i],{autoAlpha:0,yPercent:14,scale:.93},
      {autoAlpha:1,yPercent:0,scale:1,duration:.34,ease:'power2.out'},i-.53);
    if(i<2) sequence.to(chapters[i],{autoAlpha:0,yPercent:-16,scale:1.09,duration:.34,ease:'power1.in'},i+.14);
  });
}
function paint(phase) {
  if(phase===lastPhase) return;
  lastPhase=phase;
  const index = Math.round(phase);
  if(scene!==index){
    scene=index;
    stage.style.setProperty('--accent',scenes[index][1]);
    header.style.setProperty('--accent',scenes[index][1]);
    $('#number').textContent = '0'+(index+1);
    chapters.forEach((el,i)=>el.inert=i!==index);
    stage.dataset.scene=index;
  }
  track.style.transform='translateX('+phase*100+'%)';
  if(width>height) stage.style.setProperty('--shade-opacity',clamp(phase*1.35));
  if(sequence) sequence.time(phase,true);
  else {
    photos.forEach((photo,i)=>photo.style.opacity=clamp(phase-i+1));
    chapters.forEach((el,i)=>el.style.opacity=Number(i===index));
  }

}

const sections = [...document.querySelectorAll('main>section')];
const nav = [...document.querySelectorAll('nav a')];
const skillsIndex=pages.indexOf($('#skills'));
const vistaPages=['work','about','experience','contact'].map(id=>pages.findIndex(p=>p.id===id));
let orbitScroll;
function menu(open) {
  header.classList.toggle('open', open);
  $('#menu').setAttribute('aria-expanded', open);
}
$('#menu').onclick = () => menu(!header.classList.contains('open'));
header.querySelectorAll('a').forEach(link=>link.onclick = () => menu(false));
document.addEventListener('keydown', event=>{
  if (event.key==='Escape' && header.classList.contains('open')) {
    menu(false);
    $('#menu').focus();
  }
});


// Pointer parallax shares the current scene without replaying scroll/layout work.
let pointerDirty=false, scrollDirty=true, lastY=-1, lastExit, lastReading;
let depthPhase=0,depthExit=0,depthChapter=0,depthScroll=0;
function drawSpace(){
  if(draw && !motion.matches && !document.hidden){
    draw(depthPhase,width,height,pointerX,pointerY,depthExit,depthChapter,depthScroll);
  }
}
let lastSection, queued = false, lastFrame=0, visualPhase;
function updateScroll(now) {
  queued = false;

  const y = Math.max(0,scrollY);
  if(pointerDirty){
    pointerDirty=false;
    if(y<stops[0]){
      landscape.style.transform='translate3d('+pointerX*10+'px,'+pointerY*10+'px,0)';
      stars.style.transform='translate3d('+pointerX*32+'px,'+pointerY*32+'px,0)';
    }
    if(!scrollDirty && y===lastY){
      drawSpace();
      return;
    }
  }
  scrollDirty=false;
  lastY=y;
  let sectionIndex=0;
  while(sectionIndex<stops.length && stops[sectionIndex]<=y+height*.36) sectionIndex++;
  const active = sections[sectionIndex];
  if (active !== lastSection) {
    nav.forEach(link=>{
      if (link.hash === '#'+({systems:'work',games:'work'}[active.id]||active.id)) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
    lastSection = active;
  }

  header.classList.toggle('fixed',y>distance+40);
  const away = y >= stops[0];
  hero.classList.toggle('away',away);
  depth.classList.toggle('away',away);
  filters.classList.toggle('pinned',y>=filterStart-76 && y<stops[1]);
  const target=distance ? clamp(y/distance)*2 : Math.max(scene,0);
  // Smooth uneven touch updates with a time-based filter shared by GSAP and WebGL.
  // Stop requesting frames at rest and follow direct links without interpolation.
  const elapsed=now-lastFrame;
  lastFrame=now;
  if(touchScreen.matches && !motion.matches && distance && y<=distance+height*.2 &&
     visualPhase!=null && Math.abs(target-visualPhase)<.85){
    const dt=elapsed>90 ? 16 : elapsed;
    visualPhase+=(target-visualPhase)*(1-Math.exp(-dt/48));
    if(Math.abs(target-visualPhase)>.00045) schedule();
    else visualPhase=target;
  }else visualPhase=target;
  const phase=visualPhase;
  paint(phase);
  const exit = ease((y-distance)/height);
  if(lastExit!==exit){
    lastExit=exit;
    stage.style.opacity=depth.style.opacity=1-exit;
  }
  const reduced=motion.matches;
  const travelY=(y-distance)/height;
  let chapter=0;
  if(y>=distance){
    // Each landscape covers 134% of the viewport. Its pan never exposes an edge.
    for(let i=0;i<vistas.length;i++){
      const top=stops[vistaPages[i]];
      const mix=i ? ease((y-top+height*.87)/(height*.76)) : 1;
      if(i) {
        vistas[i].style.opacity=mix;
        chapter+=mix;
      }
      if(mix>0 && (i===3 || y<stops[vistaPages[i+1]])){
        const offset=Math.tanh((y-top)/height*.78);
        vistas[i].style.transform=reduced?'none':'translate3d(0,'+(-offset*height*.16)+'px,0)';
      }
    }
    const skillY=y-stops[skillsIndex];
    if(skillY>-height && y<stops[vistaPages[2]]) orbitScroll?.(reduced ? 0 : skillY/height);
    const reading=clamp(chapter)*clamp(3-chapter);
    if(lastReading!==reading){
      lastReading=reading;
      backgrounds.style.setProperty('--reading',reading);
    }
    for(const tile of tiles){
      const {el,top,size}=tile;
      const nearby=y+height>=top-220 && y<=top+size+120;
      if(tile.nearby!==nearby){
        tile.nearby=nearby;
        el.style.willChange=nearby && !reduced?'transform':'';
      }
      if(!nearby) continue;
      const enter=ease((y+height-top+20)/Math.min(320,height*.42));
      if(tile.enter===enter && tile.reduced===reduced) continue;
      tile.enter=enter; tile.reduced=reduced;
      el.style.transform=reduced?'none':'perspective(1200px) translateY('+(1-enter)*35+'px) translateZ('+((enter-1)*85)+'px)';
    }
  }

  depthPhase=phase;
  depthExit=exit;
  depthChapter=chapter;
  depthScroll=Math.max(0,travelY);
  drawSpace();
}
function schedule(pointerOnly=false) {
  if(pointerOnly!==true) scrollDirty=true;
  if (!queued) requestAnimationFrame(updateScroll);
  queued = true;
}
window.addEventListener('scroll',schedule,{passive:true});
// The mobile URL bar changes innerHeight continuously. ResizeObserver
// handles actual content and stage size changes, including rotation.
let viewportWidth=innerWidth;
window.addEventListener('resize',()=>{
  if(touchScreen.matches && viewportWidth===innerWidth){
    end=document.documentElement.scrollHeight-innerHeight;
    return;
  }
  viewportWidth=innerWidth;
  measure();
});
const layoutObserver=new ResizeObserver(measure);
[hero,...pages,filters,gallery].forEach(el=>layoutObserver.observe(el));
document.addEventListener('visibilitychange',schedule);
motion.addEventListener('change',measure);
measure();
if(!motion.matches && !navigator.connection?.saveData && (navigator.deviceMemory||8)>2){
  const load = async ()=>{
    try {
      const {createSpace}=await import('./space.js');
      draw=await createSpace(canvas);
      schedule();
    } catch { canvas.hidden=true; }
  };
  if(window.requestIdleCallback) window.requestIdleCallback(load,{timeout:1400});
  else setTimeout(load,350);
}

for(let i=0;i<68;i++){
  const star = document.createElement('i');
  star.style.cssText = 'left:'+Math.random()*100+'%;top:'+Math.random()*87+'%;opacity:'+Math.random()*.53;
  stars.append(star);
}
function pan(x,y) {
  pointerX=x; pointerY=y;
  pointerDirty=true;
  if(depthChapter<3) schedule(true);
}
document.onpointermove = e=>{
  if(!motion.matches && !modal.open && e.pointerType==='mouse') pan(e.clientX/innerWidth-.5,e.clientY/innerHeight-.5);
};
document.documentElement.onpointerleave = ()=>pan(0,0);
// Read the hovered card once per frame, before changing its transform.
let tiltFrame=0,tiltCard,tiltX,tiltY;
gallery.onpointermove = event=>{
  if(motion.matches || event.pointerType!=='mouse') return;
  tiltCard=event.target.closest('.card');
  if(!tiltCard) return;
  tiltX=event.clientX;
  tiltY=event.clientY;
  if(tiltFrame) return;
  tiltFrame=requestAnimationFrame(()=>{
    tiltFrame=0;
    if(!tiltCard?.isConnected) return;
    const rect=tiltCard.getBoundingClientRect();
    if(!rect.width || !rect.height) return;
    tiltCard.style.setProperty('--rx',((.5-(tiltY-rect.y)/rect.height)*7).toFixed(2)+'deg');
    tiltCard.style.setProperty('--ry',(((tiltX-rect.x)/rect.width-.5)*8).toFixed(2)+'deg');
  });
};
if(!motion.matches) {
  [...$('.intro').children].forEach((item,index)=>{
    item.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],
      {duration:650,delay:index*85,fill:'backwards',easing:'ease-out'});
  });
  const reveal = new IntersectionObserver(entries=>{
    for (const entry of entries) if (entry.isIntersecting) {
      reveal.unobserve(entry.target);
      if(!motion.matches) entry.target.animate([{opacity:0,transform:'translateY(32px)'},{opacity:1,transform:'none'}],
        {duration:600,easing:'ease-out'});
    }
  });
  document.querySelectorAll('.page h2,article,.split>div:last-child').forEach(el=>reveal.observe(el));
}

// Fetch the soundtrack only on the first explicit play request.
const sound = $('#sound');
let audio;
function soundState(on){
  sound.setAttribute('aria-pressed',String(on));
  sound.lastChild.textContent=locale(on?'Sound on':'Sound off');
}
function balanceMusic(){
  if(!audio) return;
  const game=document.querySelector('#gamePreview video');
  audio.volume=game && !game.paused && !game.muted && game.volume>0 ? .09 : .45;
}
for(const name of ['play','pause','volumechange','ended']){
  document.addEventListener(name,event=>{
    if(event.target instanceof HTMLVideoElement) balanceMusic();
  },true);
}
sound.onclick=()=>{
  if(!audio){
    audio=new Audio('media/nightfall.mp3');
    audio.loop=true;
    audio.addEventListener('play',()=>soundState(true));
    audio.addEventListener('pause',()=>soundState(false));
    audio.addEventListener('error',()=>soundState(false));
  }
  if(!audio.paused) return audio.pause();
  balanceMusic();
  audio.play().catch(()=>soundState(!audio.paused && !audio.error));
};

function projectMeta(project){
  const stack=locale(project.stack);
  if(!project.year) return stack;
  const year=project.year===2023 && project.category==='Games'
    ? project.year+' · '+locale('First year at university')
    : project.year;
  return year+'  /  '+stack;
}

const projects = [
  {name:'ViPA-Fi',category:'AI',stack:'Wi-Fi CSI · Pose estimation',color:'#6041ac',
   text:'Can a Wi-Fi signal reveal how a person moves? ViPA-Fi estimates body keypoints from channel state information. It accounts for uncertainty in individual joints and refines limb positions in stages.'},
  {name:'BOXT',category:'Web',year:2025,stack:'Next.js · TypeScript · Redis',image:'box',color:'#254982',url:'https://boxtstore.vn',
   text:'A bilingual storefront with side-by-side product comparisons. I built the specification matrix and automated Vietnamese and English translation with background jobs using BullMQ and Redis.'},
  {name:'TSA & HSA',image:'tsa',category:'Web',year:2024,stack:'React · Node.js · MongoDB',color:'#945139',url:'https://luyenthitsa.id.vn',
   text:'I designed, built and operate an exam platform with over 5,500 registrations. It combines adaptive scoring with mathematical notation, live chat and an assistant that explains the answers.'},
  {name:'Top-down Survival',category:'Games',year:2023,stack:'Game design · RPG',image:'game',url:'https://github.com/dodao123/RPG-Indie-2D-Game',
   text:'A survival RPG played from above. Players balance combat with gathering and managing the resources they need to survive.'},
  {name:'Offline VietQR',category:'Embedded',stack:'STM32 · ESP32 · JavaScript',color:'#197875',
   text:'An offline payment QR generator for browsers and microcontrollers. The browser and firmware use the same EMVCo data format and CRC16 checksum, so they can build a payment code without an external API.'},
  {name:'Delivery',category:'Mobile',stack:'Flutter · Go · PostgreSQL',color:'#25589e',
   text:'A mobile shopping and delivery app. A Flutter client connects the storefront and ordering flow to a Go backend with PostgreSQL for persistent storage.'},
  {name:'OLAP',category:'AI',stack:'Computer vision · Transformers',color:'#902f53',
   text:'A research project on interpretable diabetic retinopathy grading. The goal is to relate predictions to localized lesion concepts so that a reader can examine what informed a grade.'},
  {name:'Manga Reader',category:'Mobile',stack:'Mobile development · Offline storage',color:'#6748a1',url:'https://github.com/dodao123/MangaReaderApp',
   text:'A reading app with bookmarks and offline access. Readers can save their place and continue reading without an internet connection.'},
  {name:'Edu Warrior',image:'edu',category:'Games',year:2023,stack:'Game design · Education',color:'#815338',url:'https://github.com/dodao123/EduWarriorGamee',
   text:'An educational adventure that ties progression to solving questions. Each correct response helps the player move forward in the game.'},
  {name:'AEDL-MUS-Net',category:'AI',stack:'PyTorch · CT segmentation',color:'#165a78',
   text:'How much confidence should a segmentation model place in different views of the same CT scan? I studied this question using lung nodules in the LIDC-IDRI dataset.'},
  {name:'Gesture Racing',category:'Games',image:'racing',year:2023,stack:'Unity · C# · Python',
   text:'I connected Python gesture input to a Unity racing game. A player can steer with hand movements while the game handles the car’s response.'},
  {name:'Monster Runner',category:'Games',image:'runner',year:2023,stack:'Unity · C#',
   text:'An endless runner where a player has to decide when to avoid an obstacle and when to fight a monster while moving forward.'},
  {name:'Movie Trailer',category:'Web',image:'film',stack:'Web · Search',url:'https://movietrailerbydodao.vercel.app/',
   text:'A film discovery website with a searchable catalog and individual title pages.'},
  {name:'Vườn Biết Ơn',category:'Web',image:'vbo',stack:'Next.js · TypeScript · Tailwind CSS',url:'https://vbo-5erc.vercel.app/',
   text:'A companion website for the bilingual book Trái Tim Biết Ơn. Readers can read online, download the book or explore gratitude exercises.'},
  {name:'Slide Album',category:'Web',image:'album',stack:'Web · Interaction design',url:'https://bnjhab.com/',
   text:'A web photo album with smooth transitions between photos.'},
  {name:'Mobile Store',category:'Mobile',image:'shop',stack:'Mobile · E-commerce',url:'https://github.com/dodd-maindev/e-commerce-app',
   text:'A mobile shopping interface for browsing categories and inspecting product photos.'},
  {name:'Math Club',image:'math',category:'Web',stack:'Frontend · Education',color:'#204b78',url:'https://loptoancoxuan.vercel.app/',
   text:'A public introduction to the math club, bringing information about its classes and learning activities together in one place.'}
];

const studies = {
  'AEDL-MUS-Net':[
    ['A smaller model','I used a four-stage probabilistic attention U-Net with atrous spatial pyramid pooling, dual-field 2.5D inputs and learnable CT window offsets. Parameter count fell from 95.33 million to 16.68 million. Single-pass inference ran at 32.2 FPS on a T4 GPU with 223.8 MB of peak VRAM.'],
    ['When evidence repeats','Combining correlated windows with Dempster–Shafer fusion amplified evidence by 74.7–79.4 times. Switching to Jøsang averaging reduced that multiplier to 2.0. The measured rate of epistemic collapse fell from 69.9% to zero in this experiment.'],
    ['Keeping patients separate','I grouped 9,727 slices from 530 nodules into five folds by patient. The model reached 88.12% Dice, 78.78% IoU and a 95th-percentile Hausdorff distance of 2.71 pixels. I used multiple readers for supervision.'],
    ['Reproducibility','I configured experiments in YAML, tested the implementation with 20 passing pytest checks, and used Grad-CAM and uncertainty maps to examine predictions.']
  ],
  'Gesture Racing':[['From input to motion','The Python side interprets the gesture. The C# side controls how the vehicle moves in Unity. My car-controller work also included custom physics, boost behavior and NavMesh navigation.']],
  'Monster Runner':[['Timing the encounter','A jump and an attack compete for a player’s attention. The design challenge was making an incoming threat readable while the level keeps moving.']],
  'Movie Trailer':[['Finding a title','A visitor can start with a search, narrow the list and open a film’s details before choosing what to watch.']],
  'Vườn Biết Ơn':[['From reading to practice','The practice section offers separate questionnaires for teenagers and adults. After submitting their answers, readers can review their results on a dedicated page.']],
  'Slide Album':[['Keeping your place','The slider gives each photograph its own space. A continuous transition helps the viewer follow which image is leaving and which one is arriving.']],
  'Mobile Store':[['From category to product','The home screen pairs category shortcuts with a gallery. The same browsing flow works for accessories, computer parts and household products.']],

  "ViPA-Fi": [
    [
      "Why hands are difficult",
      "A torso reflects a stronger Wi-Fi signal than a wrist. Hands move quickly and their reflections can disappear among signals bouncing off the room. A good estimate for the torso can still leave the hand far from its true position."
    ],
    [
      "From torso to fingertips",
      "We extended GraphPose-Fi with a prediction of uncertainty for each joint. A second stage estimates visibility and uses it to control how far to adjust the elbow, then the hand. The idea was to leave stable torso predictions alone."
    ],
    [
      "What changed on MM-Fi",
      "On Protocol 1, Setting 1, average joint position error fell from 160.6 mm to 159.4 mm. The largest improvement was at the left hand, where error fell by 8.9 mm."
    ],
    [
      "Where the evidence is weaker",
      "When tested on different people in Setting 2, the error was 243.43 mm. Replacing the predicted reliability with a fixed value gave 243.44 mm. That tiny difference leaves open how much the reliability estimate contributes on unseen people."
    ]
  ],
  "TSA & HSA": [
    [
      "What does a score mean?",
      "Two students can answer the same number of questions correctly while solving very different problems. The platform uses Item Response Theory to account for question characteristics when estimating ability."
    ],
    [
      "The review experience",
      "A learner can revisit a mathematical expression rendered with LaTeX, request an AI explanation and discuss the question in live chat. I led the full-stack and AI work across React, Express and MongoDB."
    ],
    [
      "Operating the service",
      "More than 5,500 people registered. Around 100 are regular monthly users. I used Docker and GitHub Actions for releases and Sentry to track production errors."
    ]
  ],
  "BOXT": [
    ["The release path","I deployed the brand site, storefront and admin services on a VPS with Docker, Nginx and Cloudflare. I monitored the three background queues with Bull Board."],
    [
      "Comparing products",
      "A shopper choosing between similar devices needs to see which specifications differ. I put comparable fields on the same row so shoppers can scan across products without switching tabs."
    ],
    [
      "Keeping translation off the request path",
      "The store serves English and Vietnamese readers. BullMQ workers process translation jobs through Redis, letting the storefront serve the catalog independently of that work."
    ],
    [
      "Shipping changes",
      "The Next.js storefront and Express services ran on a Linux VPS with a Docker deployment pipeline. The project recorded a Google PageSpeed score above 90."
    ]
  ],
  "Delivery": [
    [
      "One order, three views",
      "A buyer builds a cart and selects an address. The seller manages the order from a shop dashboard. Nearby drivers can find available deliveries using a radius filter based on their location."
    ],
    [
      "How the pieces connect",
      "Flutter groups the screens by feature and lets people switch roles. A Go REST API connects them to PostgreSQL. The app uses Firebase notifications for updates and offers retrieval-based replies when a shop is offline."
    ]
  ],
  "Offline VietQR": [
    [
      "Making the output inspectable",
      "The browser displays the raw payment data alongside the QR code. Each field contains a tag, its length and its value. A CRC16 checksum completes the payload before the renderer turns it into a matrix."
    ],
    [
      "Where offline operation ends",
      "Generating the code is local. A banking app still handles the transfer. Keeping those steps separate lets a microcontroller display a request for payment without contacting a QR generation service."
    ]
  ],
  "OLAP": [
    ["Model design","I combined a CaiT/MIL-VT backbone with high-frequency detail features, an orthogonality constraint on the OLAP head and a graph network aligned with FLAIR embeddings."],
    ["Ten-fold evaluation","On FGADDR, the model improved on the CLAT-pretrain baseline across seven metrics. Disease AUC reached 94.96%, quadratic weighted kappa reached 92.22% and concept F1 reached 87.67%."],
    ["Experiments that can resume","I used YAML configurations and automatic checkpoint recovery for nine ablation settings across ten folds. I also examined failure cases and tested eight image orientations at inference time."],
    [
      "A question about evidence",
      "A single severity label says little about which parts of the retina influenced the model. The research explores whether lesion-specific attention can link individual concepts to image regions."
    ],
    [
      "How I frame evaluation",
      "Grading accuracy and localization answer different questions. A useful evaluation needs to ask both whether a grade is correct and whether the highlighted region actually contains the feature the model names."
    ]
  ],
  "Top-down Survival": [
    [
      "The player’s decision",
      "A fight costs resources that might be needed later. The overhead view lets players see threats and decide whether to engage, collect supplies or take another route."
    ]
  ],
  "Edu Warrior": [
    [
      "The learning loop",
      "A question acts as a gate in the adventure. Answering it changes what the player can reach next, giving the exercise a consequence inside the game."
    ]
  ],
  "Manga Reader": [
    [
      "Two kinds of continuity",
      "Bookmarks preserve the reader’s place across sessions. Offline storage solves a separate problem by keeping the chapter accessible when the connection drops."
    ]
  ],
  "Math Club": [
    [
      "Designing for a first visit",
      "The club introduction, teaching team and class information address different questions a family may have before getting in touch. The page brings these entry points together in one navigation bar."
    ]
  ]
};

// Parametric line illustrations for projects without a public screenshot.
const illustrations=new Map();
function artwork(project) {
  const art = document.createElement('div');
  art.className = 'art';
  art.setAttribute('aria-hidden','true');
  art.style.setProperty('--shade',project.color || '#17182c');
  if(project.image==='shop'){
    art.classList.add('phoneShots');
    for(const file of ['shop','shop2','shop3']){
      const img=new Image();
      img.alt='';
      img.loading='lazy';
      img.src='media/'+file+'.webp';
      art.append(img);
    }
  } else if(project.image){
    const img = new Image();
    img.loading = 'lazy';
    img.alt = '';
    img.decoding='async';
    img.src = 'media/'+project.image+'.webp'+(project.image==='tsa'?'?v=2024-2':'');
    if(project.category==='Web') img.className = 'screen';
    art.append(img);
  } else {
    const cached=illustrations.get(project);
    if(cached){
      art.append(cached.cloneNode());
      return art;
    }
    const n = projects.indexOf(project);
    const lines = Array.from({length:56},(_,i)=>{
      if(n===0) return '<path d="M-10 '+(120+i*2)+' C200 390 200 '+(-200+i*6)+' 420 '+(135+i*2)+' S670 '+(290-i*6)+' 820 160"/>';
      return '<ellipse cx="400" cy="195" rx="'+(120+n*9)+'" ry="'+(38+i*1.9)+'" transform="rotate('+(i*(n+1))+ ' 400 195)"/>';
    });
    const svg='<svg viewBox="0 0 800 390" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#fff" stroke-opacity=".65">'+lines.join('')+'</svg>';
    const image=new Image();
    image.decoding='async';
    image.className='line-art';
    image.alt='';
    image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="780" '));
    illustrations.set(project,image);
    art.append(image);
  }
  return art;
}
const modal = $('dialog');
document.querySelectorAll('[data-case]').forEach(button=>{
  button.onclick=()=>inspect(projects[button.dataset.case]);
});
function inspect(project) {
  glide?.cancel();
  $('#visual').replaceChildren(artwork(project));
  $('#title').textContent = project.name;
  $('.details small').textContent = projectMeta(project);
  $('.details p').textContent = locale(project.text);
  $('#study').replaceChildren(...studies[project.name].flatMap(([heading,body])=>{
    const title=document.createElement('h4');
    const copy=document.createElement('p');
    title.textContent=locale(heading);
    copy.textContent=locale(body);
    return [title,copy];
  }));
  const link = $('.details a');
  link.hidden = !project.url;
  if(project.url){
    link.href = project.url;
    link.textContent = locale(project.url.includes('github.com') ? 'View source ↗' : 'Visit website ↗');
  }
  modal.showModal();
  modal.scrollTop = 0;
  if(!motion.matches) modal.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:260});
}
$('dialog button').onclick = ()=>modal.close();
modal.onclick = e=>{if(e.target===modal) modal.close();};

// Decode each card ahead of the entry transform, including newly expanded rows.
const prepareArt=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
    if(!isIntersecting) continue;
    prepareArt.unobserve(target);
    for(const img of target.querySelectorAll('img')){
      img.loading='eager';
      img.decode().catch(()=>{});
    }
  }
},{rootMargin:'100% 0px'});
const cards=new Map();
let filter = 'All', expanded = false;
const more = $('#more');
function render() {
  const list = projects.filter(p=>filter==='All'||p.category===filter);
  prepareArt.disconnect();
  const visible=list.slice(0,expanded?list.length:4);
  const rows=visible.map(project=>{
    let card=cards.get(project);
    if(!card){
      card=document.createElement('button');
      card.className='card';
      const title=document.createElement('b');
      title.textContent=project.name;
      card.append(artwork(project),document.createElement('small'),title);
      card.onclick=()=>inspect(project);
      cards.set(project,card);
    }
    card.querySelector('small').textContent=projectMeta(project);
    prepareArt.observe(card);
    return card;
  });
  // Keep common cards mounted when expanding or collapsing the list.
  for(let i=0;i<rows.length;i++){
    if(gallery.children[i]!==rows[i]) gallery.insertBefore(rows[i],gallery.children[i]||null);
  }
  while(gallery.children.length>rows.length) gallery.lastElementChild.remove();
  more.hidden = list.length<=4;
  more.textContent = locale(expanded?'Show fewer ↑':'View all '+list.length+' projects ↓');
  for(const el of $('#filters').children) el.setAttribute('aria-pressed',filter===el.dataset.category);
  measure();
}
for(const category of ['All',...new Set(projects.map(p=>p.category))]){
  const button = document.createElement('button');
  button.dataset.category = category;
  button.textContent = locale(category);
  button.onclick = ()=>{
    filter = category;
    expanded = false;
    render();
    if(scrollY>filterStart-76) window.scrollTo({top:filterStart-76,behavior:'instant'});
    if(!motion.matches) $('#gallery').animate([{opacity:.3},{opacity:1}],{duration:350});
  };
  $('#filters').append(button);
}
more.onclick = ()=>{
  expanded = !expanded;
  render();
  if(!expanded) $('#work').scrollIntoView();
  else $('#gallery').children[4].focus();
};
render();

function localizeControls(){
  glide?.cancel();
  sound.lastChild.textContent=locale(sound.getAttribute('aria-pressed')==='true'?'Sound on':'Sound off');
  for(const button of filters.children) button.textContent=locale(button.dataset.category);
  render();
}
window.addEventListener('portfolio-language',localizeControls);
sound.lastChild.textContent=locale('Sound off');
import('./explore.js').then(({setup})=>{
  orbitScroll=setup(projects,inspect,locale,projectMeta);
  measure();
});
if(benchmark) import('./fps.js');
else if(window.gsap) import('./glide.js').then(({createGlide})=>{
  glide=createGlide(()=>({distance,height,stops,end}),motion);
});

// Decode distant scenery shortly before the corresponding transition.
const scenery=new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(!entry.isIntersecting) continue;
    const section=entry.target;
    if(section.id==='skills') section.classList.add('sky-ready');
    else {
      const image=vistas[section.id==='work'?0:1];
      image.src=image.dataset.src;
    }
    scenery.unobserve(section);
  }
},{rootMargin:'175% 0px'});
for(const id of ['work','about','skills']) scenery.observe($('#'+id));

const robotLoader = new IntersectionObserver(entries=>{
  if(!entries.some(entry=>entry.isIntersecting)) return;
  robotLoader.disconnect();
  import('./robot.js').then(module=>module.mountRobot($('.robot')))
    .catch(error=>{ $('.robot').hidden=true; console.warn(error); });
},{rootMargin:'85% 0px'});
robotLoader.observe($('.robot'));

const meteorMode=matchMedia('(hover:hover) and (pointer:fine) and (forced-colors:none) and (prefers-reduced-motion:no-preference)');
let meteorReady=false;
function enableMeteor(){
  if(!meteorMode.matches || meteorReady) return;
  meteorReady=true;
  import('./meteor.js').then(({mountMeteor})=>mountMeteor(meteorMode));
}
meteorMode.addEventListener('change',enableMeteor);
enableMeteor();
