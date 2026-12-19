const planets = [
  ['Mercury','Frontend','#d3bfa8',6,0,'React · Next.js · JavaScript · HTML · CSS · EJS','I build responsive screens and interactions. On BoxTStore, I arranged specifications in rows so shoppers can compare devices without switching tabs.','BOXT'],
  ['Venus','Backend','#f8b276',8,125,'Node.js · Express · Go · REST APIs','I design APIs around the people using them. A buyer, a shop and a driver each need a different view of the same delivery.','Delivery'],
  ['Earth','Data','#3eacff',8,240,'PostgreSQL · MySQL · MongoDB · SQLite · Supabase · Mongoose','I work with relational joins, document relationships and queries. For a learning platform, an attempt needs to stay connected to its questions, answers and score.','TSA & HSA'],
  ['Mars','Games','#df6446',7,55,'Unity · C# · Python · NavMesh','I build controllers, gameplay loops and UI. Gesture Racing connects a Python input system to vehicle physics in Unity.','Gesture Racing'],
  ['Jupiter','Machine learning','#ffc49a',13,182,'Python · PyTorch · PyTorch Lightning · OpenCV · scikit-learn','I work on segmentation, vision transformers and uncertainty estimation. The first question I ask about a result is how the evaluation data was split.','AEDL-MUS-Net'],
  ['Saturn','Infrastructure','#ffdb98',11,305,'Linux · Git · Docker · GitHub Actions · Nginx · Cloudflare','I deploy services, isolate background workers and separate caching for application data from caching for static assets.','BOXT'],
  ['Uranus','Mobile','#7ce2df',9,105,'Flutter · Dart · Kotlin · On-device inference','I work across mobile interfaces and native code. My projects include offline reading, shopping flows and a native inference engine for Flutter.','Manga Reader'],
  ['Neptune','Systems','#557bff',9,212,'C++ · Rust · STM32 · ESP32 · JavaScript','I’m interested in the boundary between devices and software. In VietQR, browser code and microcontroller firmware must agree on the exact same payment format.','Offline VietQR'],
  ['Pluto','Testing & teamwork','#d7bfdc',5,345,'pytest · Postman · Git · YAML · AI coding assistants','I like to isolate a bug, reproduce it and make the fix easy to verify. In research, that means recording configurations, checking intermediate outputs and documenting where an approach fails.','OLAP']
];

const steps = [
  ['Browse','Four places to cache a page','A customer loads product information through Next.js. React Query retains client data, Redis holds frequently requested records, and Nginx and Cloudflare serve immutable assets. Each layer has its own refresh policy.','React Query → Next.js → Redis → Database'],
  ['Edit a product','What happens when a price changes?','An admin edit invalidates the Redis entry. A backend webhook asks Next.js to revalidate the affected content. Redis entries also expire, so a missed invalidation has a bounded lifetime.','Admin → Backend → Redis + Next.js'],
  ['Check out','Work that can wait','I separated email and OTP delivery, flash-sale scheduling and stock synchronization, and notifications into three BullMQ queues. Background work runs independently of the checkout request.','Node.js → BullMQ → Redis → Workers'],
  ['Operate','Inspecting a delayed job','I deployed the workers as separate Docker services. Bull Board shows queue state, so I can check the relevant worker when a message or scheduled update is delayed.','Docker workers → Bull Board']
];

function choices(root, names, change,translate=s=>s){
  let current=0;
  const buttons=names.map((label,index)=>{
    const button=document.createElement('button');
    button.textContent=translate(label);
    button.onclick=()=>select(index);
    root.append(button);
    return button;
  });
  function select(index){
    for(const [i,button] of buttons.entries()) button.setAttribute('aria-pressed',i===index);
    current=index;
    change(index);
  }
  window.addEventListener('portfolio-language',()=>{
    buttons.forEach((button,i)=>button.textContent=translate(names[i]));
    change(current);
  });
  select(0);
  return select;
}

export function setup(projects,inspect,artwork,tr){
  const $=selector=>document.querySelector(selector);
  const find=name=>projects.find(p=>p.name===name);
  document.querySelectorAll('[data-project]').forEach(button=>{
    button.onclick=()=>inspect(find(button.dataset.project));
  });
  choices($('#steps'),steps.map(([name])=>name),i=>{
    const [,title,copy,flow]=steps[i];
    $('#architecture').innerHTML='<small>BoxTStore / 0'+(i+1)+'</small><h3>'+tr(title)+'</h3><p>'+tr(copy)+'</p><strong>'+tr(flow)+'</strong>';
  }, name=>'0'+(steps.findIndex(step=>step[0]===name)+1)+'   '+tr(name));

  const games=['Gesture Racing','Top-down Survival','Monster Runner','Edu Warrior'];
  choices($('#gameList'),games,i=>{
    const project=find(games[i]);
    $('#gamePreview').replaceChildren(artwork(project));
    $('#gameTitle').textContent=project.name;
    $('#gameCopy').textContent=tr(project.text);
    $('#openGame').onclick=()=>inspect(project);
  });

  const map=$('#orbits');
  const bodies=planets.map(([name,topic,color,size],i)=>{
    const orbit=document.createElement('div');
    orbit.className='orbit';
    orbit.style.width=orbit.style.height=(32+i*8.7)+'cqw';
    const button=document.createElement('button');
    button.className='planet '+name;
    const label=()=>{
      button.title=tr(name)+' · '+tr(topic);
      button.setAttribute('aria-label',button.title);
    };
    label();
    window.addEventListener('portfolio-language',label);
    button.style.setProperty('--planet',color);
    button.style.setProperty('--size',[7,9,10,8,16,21,10,10,6][i]);
    button.style.setProperty('--tile',(i%3)*50+'% '+Math.floor(i/3)*50+'%');
    button.onclick=()=>select(i);
    map.append(orbit,button);
    return button;
  });
  let current=0;
  const select=choices($('#planetList'),planets.map(p=>p[1]),i=>{
    current=i;
    const [name,topic,color,,,tools,copy,project]=planets[i];
    bodies.forEach((el,j)=>el.setAttribute('aria-pressed',i===j));
    const info=$('#planetText');
    info.style.setProperty('--accent',color);
    info.innerHTML='<small>'+tr(name)+' / 0'+(i+1)+'</small><h3>'+tr(topic)+'</h3><strong>'+tr(tools)+'</strong><p>'+tr(copy)+'</p><button class="pill">'+tr('Explore')+' '+project+' ↗</button>';
    info.querySelector('button').onclick=()=>inspect(find(project));
    $('#planetIndex').textContent='0'+(i+1)+' / 09';
  },tr);
  document.querySelectorAll('.planetNav button').forEach((button,i)=>{
    button.onclick=()=>select((current+planets.length+(i?1:-1))%planets.length);
  });
  // Scroll drives orbital movement. No idle animation loop.
  let last;
  const sky=$('#skills .sky');
  return progress=>{
    if(progress===last) return;
    last=progress;
    sky.style.transform='translate3d(0,'+Math.min(7,Math.max(-7,progress*6))+'%,0)';
    bodies.forEach((body,i)=>{
      const angle=planets[i][4]*Math.PI/180+progress*(.68-.025*i);
      const r=16+4.35*i;
      const x=r*Math.cos(angle), y=r*Math.sin(angle)*.67;
      const tilt=-Math.PI/10;
      body.style.setProperty('--scale',1+Math.sin(angle)*.15);
      body.style.zIndex=Math.round(50+y);
      body.style.transform='translate(-50%,-50%) translate('+(x*Math.cos(tilt)-y*Math.sin(tilt))+'cqw,'+(x*Math.sin(tilt)+y*Math.cos(tilt))+'cqw)';
    });
  };
}
