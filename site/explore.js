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

export function setup(projects,inspect,tr,projectMeta){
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
  const preview=$('#gamePreview');
  const clips=[2,null,3,4];
  // Read the MP4 index before the player appears. Playback stays visibility-gated.
  const metadata=new IntersectionObserver(([entry])=>{
    const video=preview.querySelector('video');
    if(!entry.isIntersecting || !video || video.src || navigator.connection?.saveData) return;
    video.src=video.dataset.src;
    metadata.unobserve(preview);
  },{rootMargin:'120% 0px'});
  const visibility=new IntersectionObserver(([entry])=>{
    const video=preview.querySelector('video');
    if(!video) return;
    if(!entry.isIntersecting || entry.intersectionRatio<.2){
      if(!video.paused){
        video.dataset.resume='yes';
        video.pause();
      }
      return;
    }
    if(!video.src) video.src=video.dataset.src;
    if(!video.dataset.seen){
      video.dataset.seen='yes';
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData)
        video.play().catch(()=>{});
    }else if(video.dataset.resume){
      delete video.dataset.resume;
      video.play().catch(()=>{});
    }
  },{threshold:[0,.2]});
  visibility.observe(preview);
  $('#gameList').addEventListener('click',event=>{
    if(event.target.closest('button') && preview.getBoundingClientRect().top<76)
      preview.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  });
  function showGame(i,project){
    if(preview.dataset.game===project.name){
      const link=preview.querySelector('a');
      if(link) link.textContent=tr('Watch on YouTube ↗');
      return;
    }
    preview.dataset.game=project.name;
    metadata.unobserve(preview);
    visibility.unobserve(preview);
    preview.querySelector('video')?.pause();
    if(clips[i]){
      const video=document.createElement('video');
      video.controls=video.muted=video.playsInline=true;
      video.preload='metadata';
      video.poster='media/'+project.image+'.webp';
      video.dataset.src='media/video'+clips[i]+'.mp4';
      video.setAttribute('aria-label',project.name);
      preview.replaceChildren(video);
      metadata.observe(preview);
      visibility.observe(preview);
    }else{
      const player=document.createElement('iframe'),link=document.createElement('a');
      player.src='https://www.youtube-nocookie.com/embed/nf9i2Hxb5Mk';
      player.title=project.name;
      player.allowFullscreen=true;
      link.href='https://www.youtube.com/watch?v=nf9i2Hxb5Mk';
      link.target='_blank';
      link.rel='noopener noreferrer';
      link.textContent=tr('Watch on YouTube ↗');
      preview.replaceChildren(player,link);
    }
  }
  choices($('#gameList'),games,i=>{
    const project=find(games[i]);
    showGame(i,project);
    $('#gameTitle').previousElementSibling.textContent=projectMeta(project);
    $('#gameTitle').textContent=project.name;
    $('#gameCopy').textContent=tr(project.text);
    $('#openGame').onclick=()=>{preview.querySelector('video')?.pause();inspect(project);};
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
  const tilt=-Math.PI/10;
  const cosTilt=Math.cos(tilt),sinTilt=Math.sin(tilt);
  const depths=[];
  const sky=$('#skills .sky');
  return progress=>{
    if(progress===last) return;
    last=progress;
    sky.style.transform='translate3d(0,'+Math.min(7,Math.max(-7,progress*6))+'%,0)';
    bodies.forEach((body,i)=>{
      const angle=planets[i][4]*Math.PI/180+progress*(.68-.025*i);
      const r=16+4.35*i;
      const x=r*Math.cos(angle), y=r*Math.sin(angle)*.67;
      const depth=Math.round(50+y);
      if(depths[i]!==depth){
        depths[i]=depth;
        body.style.zIndex=depth;
      }
      const left=(x*cosTilt-y*sinTilt).toFixed(3);
      const top=(x*sinTilt+y*cosTilt).toFixed(3);
      const scale=(1+Math.sin(angle)*.15).toFixed(3);
      body.style.transform='translate(-50%,-50%) translate3d('+left+'cqw,'+top+'cqw,0) scale('+scale+')';
    });
  };
}
