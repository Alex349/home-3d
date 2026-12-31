function renovationTimeline({by,rows,upgrades,model,windowRequests}){
  const phases=[
    ['Preparation','checks','air','removeChute'],
    ['Roof','exterior','soffits','ridgeVent'],
    ['Services','heat','erv','atticErv','hood','fire','softener','fans','evCharger','backupBattery'],
    ['Exterior','openings','siding','attic','garage-roof','solar'],
    ['Interiors','primary','guest','entry','kitchen','paint','flooring','upstairs','family'],
    ['Fit-out','oak-wall','entryBench','laundry','laundry-storage','opener','bonus','sauna'],
    ['Grounds','gate','privacy','wrap']
  ];
  const sequence=phases.flatMap(([phase,...ids])=>ids.map(id=>({...rows.find(r=>r.id===id),phase})));
  const locations={openings:'main/living',siding:'outdoors/side',family:'family/family-room',
    soffits:'attic',ridgeVent:'attic',fans:'bedrooms/bedroom2',exterior:'outdoors/lot'};
  const dock=by('timeline'),panel=by('panel');
  const glyph=d=>`<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const playIcon='<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 3L21 12 6 21Z"/></svg>';
  dock.innerHTML=`<div class="tl-controls">
    <button id="hm-prev-step" aria-label="Previous project">${glyph('M15 5l-7 7 7 7')}</button>
    <button id="hm-play" aria-label="Play renovation plan">${playIcon}</button>
    <button id="hm-next-step" aria-label="Next project">${glyph('M9 5l7 7-7 7')}</button>
    <div class="tl-caption" aria-live="polite"><b></b><small></small></div>
    <label class="tl-motion"><input type="checkbox" id="hm-animate" role="switch" aria-label="Crew animations"><span>Animate</span></label>
    <button id="hm-end-preview" aria-label="Return to my view" title="Return to my view" hidden>${glyph('M6 6l12 12M18 6L6 18')}</button>
  </div>
  <div class="tl-strip">
    <div class="tl-progress" aria-hidden="true"></div>
    <div class="tl-markers"></div>
    <input id="hm-sequence" type="range" aria-label="Renovation progress" min="0" step="1">
  </div>
  <div class="tl-tip" hidden></div>`;
  const strip=dock.querySelector('.tl-strip'),marks=dock.querySelector('.tl-markers'),tip=dock.querySelector('.tl-tip');
  const fill=strip.querySelector('.tl-progress');
  const caption=dock.querySelector('b'),detail=dock.querySelector('small');
  const slider=by('sequence'),prev=by('prev-step'),next=by('next-step'),exit=by('end-preview');
  const play=by('play'),animate=by('animate'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let steps=[],index=0,preview=false,playback=null,pending=0,crew=null,deliveryAt=0;
  const deliveries=new Set(['heat','fire','openings','siding','solar','primary','kitchen','flooring','upstairs','oak-wall','entryBench','laundry','sauna','gate']);
  const estimateOnly=r=>r.id!=='openings'&&!Object.keys(upgrades.designChange(r.id,null)).length;
  const name=r=>r?upgrades.title(r):'Before';
  function density(){
    const pitch=strip.clientWidth/Math.max(1,steps.length);
    const every=Math.max(1,Math.ceil(34/Math.max(1,pitch)));
    strip.classList.toggle('dense',pitch<18);
    for(const [i,m] of [...marks.children].entries()){
      m.classList.toggle('minor',i!==index&&(i%every!==0||Math.abs(index-i)<every));
    }
  }
  new ResizeObserver(density).observe(strip);
  function reason(r){
    const has=id=>steps.some(s=>s.id===id);
    if(!r)return 'Existing house';
    if(r.id==='openings'&&has('siding'))return 'Coordinate with siding · Flash full frames first';
    if(r.id==='siding'&&has('openings'))return 'After window flashing and exterior vents';
    if(r.id==='attic')return 'Air-seal and clear vent paths before insulation';
    if(r.id==='solar')return 'After roof repairs';
    if(r.id==='evCharger'&&has('garage-roof'))return 'Route the circuit before garage insulation';
    if(r.id==='backupBattery')return has('solar')?'Coordinate backup controls with solar':'Review essential circuits and garage access';
    if(r.id==='laundry'&&has('flooring'))return 'After the new tile';
    if(r.id==='paint'&&has('guest'))return 'Check for paint already in the bath scope';
    if(r.id==='exterior')return 'Roof work first · garden work last';
    if(r.id==='removeChute')return 'Before bedroom and laundry finishes';
    return r.phase;
  }
  function progress(){
    const fraction=playback&&!reduced.matches?playback.elapsed/playback.duration:1;
    fill.style.width=(steps.length?(index-1+fraction)/steps.length*100:0)+'%';
  }
  function controls(){
    const r=steps[index-1],n=steps.length;
    const title=!n?'Select projects to build a plan':!preview?'Renovation plan':name(r);
    caption.textContent=title;
    detail.textContent=!n?'':!preview?n+(n===1?' project':' projects'):index+' / '+n+' · '+reason(r)+(r&&estimateOnly(r)?' · Estimate only':'');
    caption.title=caption.textContent;detail.title=detail.textContent;
    prev.disabled=!index;next.disabled=index===n;exit.hidden=!preview;
    slider.value=index;slider.setAttribute('aria-valuetext',title+' · '+index+' of '+n);
    progress();
    for(const [i,m] of [...marks.children].entries()){
      m.classList.toggle('passed',i<index);
      if(i===index)m.setAttribute('aria-current','step');else m.removeAttribute('aria-current');
    }
    density();
    const running=playback&&!playback.paused;
    by('stage').classList.toggle('tl-playing',!!playback);
    play.innerHTML=running?glyph('M8 5v14M16 5v14'):playIcon;
    play.title=running?'Pause':'Play renovation plan';
    play.setAttribute('aria-label',play.title);
  }
  function paint(count,place,roof=false,shot){
    const changes={};
    for(const r of steps.slice(count))Object.assign(changes,upgrades.designChange(r.id,null));
    if(steps[index-1]?.id==='softener'&&!changes.erv)changes.erv={...model.state.erv,ducts:false};
    model.previewStage({place,changes,roof,shot,windows:windowRequests(steps.slice(0,count).some(r=>r.id==='openings'))});
  }
  function view(i,before=false,shot){
    const r=steps[i-1];
    const storage=r?.id==='backupBattery'&&model.state.batteryLocation==='shed';
    paint(before?i-1:i,storage?'outdoors/storage':r?(locations[r.id]||r.rooms[0]):'house',r?.id==='ridgeVent'||r?.id==='soffits',shot);
  }
  function stop(settle=false){
    cancelAnimationFrame(pending);
    playback=null;deliveryAt=0;
    if(crew){
      const {shot}=crew;
      crew.dispose();crew=null;
      if(settle)view(index,false,shot.orbit?shot:undefined);
    }
    controls();
  }
  function restore(){
    if(!preview)return;
    stop();model.endStage();preview=false;index=steps.length;controls();
  }
  function frame(now){
    const p=playback;
    if(p.last!==null)p.elapsed=Math.min(p.duration,p.elapsed+Math.max(0,now-p.last));
    p.last=now;
    if(crew){
      if(crew.frame(p.elapsed))p.last=performance.now();
      if(p.elapsed>=crew.duration){crew.dispose();crew=null;}
      model.renderFrame();
    }
    if(p.elapsed===p.duration){
      playback=null;
      if(p.next)show(index+1,true,true);
      else controls();
    }else{
      progress();
      pending=requestAnimationFrame(frame);
    }
  }
  function show(i,motion,autoplay=false){
    index=i;preview=true;tip.hidden=true;
    if(i&&motion&&animate.checked){
      const arrival=autoplay&&i===deliveryAt;
      const shot={};
      crew=constructionCrew({model,id:steps[i-1].id,arrival,shot,
        driveway:()=>paint(i-1,'outdoors/front'),before:()=>view(i,true,shot),
        after:estimateOnly(steps[i-1])?null:()=>view(i,false,shot)});
    }else view(i);
    if(crew||autoplay){
      const next=autoplay&&i<steps.length;
      const duration=crew?crew.duration+(next?950:0):1900;
      playback={elapsed:0,last:null,duration,next,paused:false};
      pending=requestAnimationFrame(frame);
    }
    controls();
  }
  function seek(i){
    stop();show(i,true);
  }
  play.onclick=()=>{
    if(playback){
      playback.paused=!playback.paused;
      playback.last=null;
      if(playback.paused)cancelAnimationFrame(pending);
      else pending=requestAnimationFrame(frame);
      controls();return;
    }
    cancelAnimationFrame(pending);
    const start=index===steps.length?1:index+1;
    deliveryAt=start===1&&steps.length>1?steps.findIndex(r=>deliveries.has(r.id))+1:0;
    show(start,true,true);
  };
  prev.onclick=()=>{stop();show(index-1,false);};
  next.onclick=()=>seek(index+1);
  exit.onclick=restore;
  slider.oninput=()=>{
    const i=Number(slider.value);
    stop();index=i;preview=true;controls();
    pending=requestAnimationFrame(()=>show(i,false));
  };
  animate.onchange=()=>{if(!animate.checked&&crew)stop(true);};
  reduced.onchange=()=>{if(reduced.matches){animate.checked=false;stop(true);}};
  function hints(m){
    tip.textContent=m.getAttribute('aria-label');
    tip.hidden=false;
    const x=strip.offsetLeft+m.offsetLeft;
    tip.style.left=Math.max(8,Math.min(x-tip.offsetWidth/2,dock.clientWidth-tip.offsetWidth-8))+'px';
  }
  function refresh(open){
    dock.hidden=!open;
    if(!open){restore();return;}
    const selected=sequence.filter(r=>upgrades.on(r.id));
    if(steps.length===selected.length&&steps.every((s,i)=>s===selected[i])&&marks.childElementCount)return;
    restore();
    steps=selected;index=steps.length;
    slider.max=index;strip.hidden=!index;
    for(const c of [prev,play,next,animate.parentElement])c.hidden=!index;
    marks.replaceChildren();tip.hidden=true;
    for(let i=0;i<=steps.length;i++){
      const r=steps[i-1],m=document.createElement('button');
      if(r)m.dataset.milestone=r.id;else m.dataset.before='';
      m.innerHTML=r?r.icon:glyph('M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6');
      m.style.left=(steps.length?i/steps.length*100:0)+'%';
      m.setAttribute('aria-label',(i?i+' · ':'')+name(r));
      m.onmouseenter=m.onfocus=()=>hints(m);
      m.onmouseleave=m.onblur=()=>tip.hidden=true;
      m.onclick=()=>seek(i);
      marks.append(m);
    }
    strip.style.setProperty('--count',Math.max(1,index));
    controls();
  }
  for(const event of ['click','input','change'])panel.addEventListener(event,e=>{
    if(!e.target.closest('#hm-sheet-size'))restore();
  },true);
  const interrupt=()=>{if(playback)stop(true);};
  document.querySelector('#home-model .view-modes').addEventListener('click',e=>{
    if(!e.target.closest('#hm-in,#hm-out'))interrupt();
  },true);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)interrupt();});
  return {refresh,selected:()=>steps.map(step=>rows.find(r=>r.id===step.id))};
}

function constructionCrew({model,id,arrival,shot,driveway,before,after}){
  const T=window.THREE,stage=document.getElementById('hm-stage');
  const street=z=>outdoorSite.grade(z)-.42;
  const roof=z=>16.68-(z-17.1)*8.15/22.75;
  const gateX=model.state.gate==='open'?26.9:14.65;
  const {x:dropX,z:dropZ,inward}=garageCharger(model.state.evCharger);
  const motorX=openerCenter(model.state.openerBay);
  const storage=model.state.batteryLocation==='shed';
  const cells=(storage?shedBatteries:garageBatteries)(model.state.backupBattery);
  const jobs={
    checks:[[[10,-12,3,1,1]],[[8,-11,.04,'measure']]],
    air:[[[19,2,2,1,4]],[[17,3,.06,'measure']]],
    removeChute:[[[.69,8.94,1,1.3,3,5]],[[2.8,9,.06,'hammer']]],
    exterior:[[[35,34,18,6,2,9]],[[32,32,roof(32),'hammer'],[39,32,roof(32),'drill']]],
    soffits:[[[-.8,20,.9,40,.5,-.1],[23.8,20,.9,40,.5,-.1],[11.5,41,22,.9,.5,-.1],[10,-.9,19,.9,.5,-.1]],
      [[1.35,24,1.55,'drill'],[1.35,19,1.55,'hammer']]],
    ridgeVent:[[[11.5,20,1.25,16,.7,5.05]],[[13.5,22,4.48,'hammer'],[13.5,17,4.48,'drill']]],
    heat:[[[48.46,4.52,3.1,3.9,5.6,3]],[[50.7,1.8,3,'drill']]],
    erv:[[[.94,1.105+model.state.erv.setback/12,1.5,1.9,2.15,model.state.erv.bottom/12],[.77,2.3,1.1,1.3,5.3]],[[2.5,3.69,.07,'drill']]],
    atticErv:[[[11.8,13.2,4,3,3.4,.1],[11.5,12.3,15,1.8,1.4,1.15],[5.6,21,1.4,19,1.7,.25]],
      [[14.9,15.5,.15,'drill']]],
    hood:[[[13.9,19.7,1.9,2.7,1.2,5.2]],[[10.85,20.2,.07,'drill']]],
    fire:[[[21,1.56,3.4,3.1,3.6,.16]],[[18,1.45,.07,'hammer'],[21.5,4.9,.07,'drill']]],
    softener:[[[7.7,1.6,2.7,2.4,5.2]],[[8.4,4.4,.07,'drill']]],
    fans:[[[5,20,4.5,4.5,.8,6.1]],[[6.4,21,.07,'drill']]],
    openings:[[[10.1,.1,8.6,.65,7.1]],[[7.45,2.48,.06,'drill'],[11.9,2.45,.06,'hammer']]],
    siding:[[[-.1,18,.7,36,15]], [[-2.5,15,1,'hammer'],[-2.5,20,1,'drill']]],
    attic:[[[11.5,20,22,39,.7]],[[6,22,.45,'knife'],[16,21,.45,'drill']]],
    'garage-roof':[[[36,26,17,17,1.35,7.5]],[[34,29,-.43,'drill'],[39,27,-.43,'hammer']]],
    solar:[[29.1,34.68,23.58].map(z=>[35.62,z,19,5.65,2.2,roof(z)-.6]),
      [[24.8,28,roof(28),'drill'],[24.8,33,roof(33),'hammer']]],
    primary:[[[19.7,7.95,6.5,15.45,7.65],[15.8,4.3,2.2,8,7.6]],[[14.8,9.55,.07,'drill']]],
    guest:[[[20.45,20.8,4.8,2.7,6.5],[20,27.1,5.5,2,3.5]],[[19.65,23.6,.07,'drill']]],
    paint:[[[20.2,27.8,5.75,.5,7.6],[22.5,24,.55,8,7.6]],[[19.8,24.6,.07,'roller']]],
    entry:[[[25.85,34.2,1.94,2.6,6.6],[25.76,36.55,2.2,1.55,2.65]],[[23.85,35.9,.07,'drill']]],
    kitchen:[[[6.3,18.52,2.9,5.4,3.35],[10,16.85,6,2.2,4.25],[13.61,18.62,2.4,5.7,7.96],[11.9,25.1,5.6,3.3,7.95]],
      [[3.14,20,.07,'hammer'],[9.42,20.1,.07,'drill']]],
    flooring:[[[7.5,21.5,14,11,1],[7.4,32.8,14.4,11,1],[19.1,27,8.25,18,1],[13.8,7.8,17.6,15,1],[2.3,6,4.3,11,1]],
      [[18.2,28,.07,'mallet'],[20.9,31.3,.07,'knife']]],
    upstairs:[[[8.2,6.5,16,13,1],[5,20,9.6,13,1],[5.6,34,11,13.5,1],[17.9,34.8,9.1,13,1],[14,21,3.7,15,1]],
      [[3.45,18.75,.08,'mallet'],[6.1,21.2,.08,'hammer']]],
    family:[[[11,6.52,22,12.9,1]],[[12.4,2.1,.05,'knife'],[16.3,3.3,.05,'mallet']]],
    'oak-wall':[[[22.33,8,1.35,11.7,7.92],[15,1.2,9,1.7,3]],[[19.3,6,.08,'drill'],[19.3,10,.08,'hammer']]],
    entryBench:[[[20.4,20.1,4.45,1.38,7.95]],[[19.2,22.9,.07,'drill']]],
    laundry:[[[2.24,1.92,4.16,3.45,7.94],[3.25,5.57,2.37,2.5,4.5]],[[2,7.72,.07,'drill']]],
    'laundry-storage':[[[3.48,6.63,1.9,2.18,5.25],[3.57,1.44,1.71,2.46,8]],[[1.7,8.17,.08,'drill']]],
    opener:[[[motorX,28,1.8,2.9,1.24,6.5]],[[motorX+.78,28.75,-.43,'drill']]],
    backupBattery:storage?[cells.map(z=>[46.85,z,.85,2,3.4,1.34]),cells.map(z=>[48.68,z-.36,-.11,'drill'])]:
      [cells.map(x=>[x,16.34,2,.85,3.4,1]),cells.map(x=>[x+.42,18.15,-.43,'drill'])],
    evCharger:[[[dropX+.59*inward,dropZ,1.6,1.2,1.1,8],[dropX+.1*inward,dropZ,.68,.46,5,3]],
      [[dropX+1.65*(inward||1),dropZ-.83,-.43,'drill']]],
    bonus:[[[4,1,6.45,1.65,6.55],[4,4,6,5,2.5],[13.3,3,5,6,3.55]],[[4.8,6.84,.07,'drill'],[8.6,4.7,.07,'hammer']]],
    sauna:[[[8.14,8.84,4.5,2.94,4.05]],[[4.37,7.75,.07,'hammer']]],
    gate:[[[gateX,82,12.45,.86,4.64,street(82)]],[[gateX-2.5,83.9,street(83.9),'drill'],[gateX+2.5,83.9,street(83.9),'hammer']]],
    privacy:[[],[[55,-24,5.9,'shovel'],[54,-20,5.6,'shovel']]],
    wrap:[[],[[29,81.5,street(81.5),'shovel'],[25.6,81.5,street(81.5),'shovel']]]
  };
  const [zones,crew]=jobs[id];
  const inspection=crew[0][3]==='measure';
  const hedges=id==='privacy'||id==='wrap';
  if(hedges){
    const run=outdoorSite.planting(model.state.spacing)[id==='privacy'?'base':'extra'];
    for(const {x,z,kind} of run.list){
      const base=z<-36?7:z<0?4.5:street(z);
      zones.push([x,z,3,3,model.state.grown?(kind?18:21):5,base]);
    }
  }
  const closestZone=(x,z)=>zones.reduce((a,b)=>
    Math.hypot(x-a[0],z-a[1])<Math.hypot(x-b[0],z-b[1])?a:b);
  const group=new T.Group(),paints=new Map();
  group.name='Construction crew';
  const cube=new T.BoxGeometry(),round=new T.SphereGeometry(.5,10,7),drum=new T.CylinderGeometry(.5,.5,1,12);
  const ink='#26394a',teal='#146c68',black='#1f292e',sun='#ffb515',orange='#f76d23',white='#fff7df';
  function part(parent,x,y,z,w,h,d,tint,geometry=cube){
    if(!paints.has(tint))paints.set(tint,new T.MeshStandardMaterial({color:tint,roughness:.73}));
    const item=new T.Mesh(geometry,paints.get(tint));
    item.position.set(x,y,z);item.scale.set(w,h,d);parent.add(item);
    return item;
  }
  function pivot(parent,x=0,y=0,z=0){
    const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g;
  }
  function shadow(parent,w,d){
    const shade=part(parent,0,.02,0,w,.017,d,'#24190e',drum);
    Object.assign(shade.material,{transparent:true,depthWrite:false,opacity:.27});
  }
  function van(){
    const truck=pivot(group),wheels=[];
    truck.name='Delivery truck';
    shadow(truck,7.6,14);
    part(truck,0,1.54,0,6.25,1.15,13.3,ink);
    part(truck,0,2.55,3.45,6.45,1.9,6.32,teal);
    part(truck,0,4.55,3.45,5.96,2.22,4.53,'#294659');
    part(truck,0,5.81,3.45,6.46,.42,5.1,white);
    part(truck,0,6.15,3.4,2.7,.36,.83,sun);
    part(truck,0,2.13,6.7,6.55,.44,.34,white);
    part(truck,0,2.83,6.68,3.46,.69,.22,black);
    part(truck,0,2.18,-3.06,6.4,.5,7.46,white);
    for(const sign of [-1,1]){
      part(truck,2.45*sign,2.91,6.71,1.06,.68,.22,'#ffeb8c');
      part(truck,3.22*sign,2.62,3.51,.07,.41,6.32,sun);
      part(truck,3.5*sign,4.1,5.45,.63,.78,.4,ink);
      for(const z of [1.35,5.55])part(truck,sign*2.98,4.52,z,.3,2.23,.32,teal);
      part(truck,sign*3.1,2.97,-3.06,.36,1.42,7.46,teal);
      for(const z of [-4.51,4.49]){
        const axle=pivot(truck,3.04*sign,1.14,z);wheels.push(axle);
        part(axle,0,0,0,2.28,.8,2.28,black,drum).rotation.z=Math.PI/2;
        part(axle,.42*sign,0,0,1.23,.16,1.23,white,drum).rotation.z=Math.PI/2;
        part(axle,.54*sign,0,0,.18,.8,.24,ink);
      }
    }
    part(truck,0,3,-6.6,6.21,1.49,.33,teal);
    for(let i=0;i<4;i++)part(truck,-1.86+i*1.18,3.31,-3,1.1,1.95,6.47,i%2?'#ca7840':'#e7b778');
    for(const z of [-5,-1.22])part(truck,0,4.33,z,5.2,.17,.38,ink);
    const path=new T.CatmullRomCurve3([[13,74],[13.1,67],[16,61],[23,56.7],[31,52],[34,47.4]]
      .map(([x,z])=>new T.Vector3(x,outdoorSite.grade(z)-.43,z)));
    return t=>{
      const u=1-(1-t)**1.65,dir=path.getTangentAt(u);
      truck.position.copy(path.getPointAt(u));
      truck.position.y=outdoorSite.grade(truck.position.z)-.43;
      truck.rotation.set(-Math.asin(dir.y),Math.atan2(dir.x,dir.z),0,'YXZ');
      for(const wheel of wheels)wheel.rotation.x=u*path.getLength()/1.14;
    };
  }
  function ease(t,a,b){
    const u=Math.max(0,Math.min(1,(t-a)/(b-a)));
    return u*u*(3-2*u);
  }
  function handTool(hand,type){
    const tool=pivot(hand),steel='#78868c';
    const add=(...args)=>part(tool,...args);
    if(type==='hammer'||type==='mallet'){
      const hammer=type==='hammer';
      tool.name=hammer?'Claw hammer':'Rubber mallet';
      add(0,.32,0,.115,1.13,.13,'#bd7740');
      add(0,-.06,0,.156,.45,.16,ink);
      add(0,.85,0,.27,.29,.55,hammer?steel:black);
      add(0,.85,.32,.25,.14,.25,black,drum).rotation.x=Math.PI/2;
      if(hammer)for(const side of [-1,1])add(side*.083,.79,-.33,.105,.127,.36,steel).rotation.x=-.41;
    }else if(type==='drill'){
      tool.name='Cordless drill';
      add(0,0,0,.2,.59,.23,ink);
      add(0,-.28,.04,.35,.18,.47,sun);
      add(0,.35,.135,.36,.4,.72,sun);
      add(0,.35,-.25,.33,.35,.14,black);
      add(0,.35,.57,.24,.24,.28,black,drum).rotation.x=Math.PI/2;
      add(0,.35,.81,.071,.32,.071,steel,drum).rotation.x=Math.PI/2;
    }else if(type==='roller'){
      tool.name='Paint roller';
      add(0,0,0,.18,.65,.17,ink);
      add(.38,.4,0,.83,.08,.08,steel);
      add(.77,.73,0,.075,.74,.08,steel);
      add(0,1.07,0,.33,1.5,.33,'#96b6b4',drum).rotation.z=Math.PI/2;
    }else if(type==='shovel'){
      tool.name='Spade';
      add(0,-.8,0,.115,3.05,.115,'#935934');
      add(0,.72,0,.59,.15,.21,sun);
      add(0,-2.4,.05,.65,.79,.13,steel);
      add(0,-2.75,.05,.63,.48,.14,steel,round);
    }else if(type==='measure'){
      tool.name='Measuring tape';
      add(0,0,0,.35,.39,.41,sun);
      const tape=pivot(tool,0,.09,.17);
      part(tape,0,0,1,.14,.06,2,'#ffce48');
      for(let i=1;i<=10;i++)part(tape,0,.036,i*.2,i%5?.06:.14,.016,.021,black);
    }else{
      tool.name='Floor scraper';
      add(0,0,.38,.15,.15,1.46,orange);
      add(0,0,1.2,.75,.11,.55,steel);
    }
    return tool;
  }

  function builder([x,z,y,type],index){
    const worker=pivot(group,x,y,z),body=pivot(worker),head=pivot(body,0,2.33,.025);
    worker.name='Builder';
    const vest=index?teal:orange,hat=index?white:sun,skin=index?'#edab7b':'#a05b38';
    const low=['mallet','knife'].includes(type)||['solar','soffits','ridgeVent','upstairs','fire','sauna','laundry-storage'].includes(id);
    const high=['opener','fans','garage-roof','hood','removeChute','evCharger'].includes(id);
    const strike=type==='hammer'||type==='mallet';
    const [tx,tz,w,d]=closestZone(x,z);
    const dx=tx-x,dz=tz-z;
    const yaw=Math.atan2(dx-Math.max(-w*.36,Math.min(w*.36,dx)),dz-Math.max(-d*.36,Math.min(d*.36,dz)));
    const view=model.camera.position;
    const toolSide=(view.x-x)*Math.cos(yaw)-(view.z-z)*Math.sin(yaw)>0?1:-1;
    worker.rotation.y=yaw;
    shadow(worker,1.94,1.4);
    part(body,0,.83,0,1.27,1.7,.76,vest);
    part(body,0,.11,0,1.31,.24,.82,ink);
    part(body,0,.56,0,1.31,.145,.79,'#ffeb95');
    part(body,0,1.75,0,.49,.38,.48,skin);
    part(body,0,1.2,-.39,1.23,.16,.048,'#ffeb95');
    part(head,0,0,0,1.17,1.25,1.14,skin,round);
    part(head,0,.03,-.22,1.2,1.14,.9,'#38261d',round);
    part(head,0,.31,0,1.43,1.03,1.41,hat,round);
    part(head,0,.28,.09,1.54,.115,1.6,hat,drum);
    part(head,0,.68,0,.15,.35,.97,hat);
    part(head,0,-.1,.55,.15,.17,.17,skin,round);
    const limbs=[];
    for(const s of [-1,1]){
      part(head,.22*s,0,.49,.088,.14,.085,black,round);
      part(head,.575*s,-.09,0,.18,.3,.19,skin,round);
      for(const face of [-1,1])part(body,.375*s,1.18,.385*face,.124,.99,.035,'#ffeb95');
      const thigh=pivot(worker,.339*s,0,s*.14),shin=pivot(thigh,0,-1.18,0),boot=pivot(shin,0,-1.18,0);
      part(thigh,0,-.57,0,.5,1.39,.59,ink);
      part(shin,0,-.54,0,.45,1.23,.5,ink);
      part(shin,0,-.04,.18,.48,.47,.35,black,round);
      part(boot,0,-.12,.115,.55,.39,.91,'#573b2c');
      part(boot,0,-.285,.115,.58,.12,.93,black);
      const arm=pivot(body,.731*s,1.51,0),elbow=pivot(arm,0,-.835,0),hand=pivot(elbow,0,-.785,0);
      part(arm,0,-.29,0,.393,.86,.51,vest);
      part(elbow,0,-.285,0,.32,.934,.385,skin);
      part(hand,0,0,0,.45,.45,.5,ink,round);
      const tool=s===toolSide?handTool(hand,type):null;
      limbs.push({s,thigh,shin,boot,arm,elbow,hand,tool});
    }
    worker.traverse(o=>{if(o.isMesh)o.renderOrder=3;});
    return t=>{
      const arrive=ease(t,0,.18),leave=ease(t,.79,.99);
      const work=ease(t,.08,.23)*(1-ease(t,.71,.85));
      const phase=Math.PI*2*(t*(strike?6.6:4.75)+index*.36);
      const hit=((1-Math.cos(phase))*.5)**(strike?.55:1);
      const stride=Math.sin((arrive+leave)*Math.PI*2)*.26;
      const bend=work*((low?.79:.18)+(high?0:.17*hit));
      const lean=work*(low?.61:high?-.14:.21)+.14*hit*work;
      const step=(1-arrive+leave)*(id==='entry'||id==='laundry-storage'?.2:.86);
      worker.position.set(x-Math.sin(yaw)*step,y,z-Math.cos(yaw)*step);
      body.position.y=.345+2.36*Math.cos(bend)*Math.cos(stride);
      body.rotation.x=lean;
      head.rotation.x=work*(high?-.42:.18+.11*hit);
      head.rotation.y=toolSide*.22*work;
      for(const {s,thigh,shin,boot,arm,elbow,hand,tool} of limbs){
        thigh.position.y=body.position.y;
        thigh.rotation.x=-bend+s*stride;
        shin.rotation.x=2*bend;
        boot.rotation.x=-bend-s*stride;
        const swing=tool?(strike?1.12*hit:.33*hit):.08*hit;
        const reach=low?-.75:high?-2.24:strike?-1.22:-.97;
        arm.rotation.x=-s*stride+work*(tool?reach+swing-(strike?.87:.15):-.49);
        elbow.rotation.x=-.22-work*(tool?(strike?1.26-.96*hit:.58):.75);
        if(tool){
          const pitch=strike?.15+1.37*hit:type==='shovel'?-.39+.33*hit:low?.83:high?-.82:0;
          hand.rotation.x=pitch-lean-arm.rotation.x-elbow.rotation.x;
          if(type==='drill')tool.position.z=work*(.16*hit+.025*Math.sin(phase*9));
          if(type==='measure')tool.children.at(-1).scale.z=.04+1.12*work;
          if(type==='roller')arm.rotation.x-=.83*hit*work;
        }
      }
    };
  }
  function dustCloud(){
    const material=new T.ShaderMaterial({
      transparent:true,depthFunc:T.AlwaysDepth,uniforms:{density:{value:0}},
      vertexShader:`
        varying vec2 coord;
        void main(){
          coord=uv*2.-1.;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
          gl_Position.z=gl_Position.w;
        }`,
      fragmentShader:`
        varying vec2 coord;
        uniform float density;
        void main(){
          float r=dot(coord,coord);
          if(r>=1.)discard;
          float light=clamp(.52+.36*coord.y-.15*coord.x-.36*r,0.,1.);
          vec3 dust=mix(vec3(.39,.39,.38),vec3(.9,.88,.82),light);
          float alpha=density*(1.-smoothstep(.24,1.,r));
          if(alpha<.04)discard;
          gl_FragColor=vec4(dust,alpha);
          #include <colorspace_fragment>
        }`
    });
    const puffs=[];
    let seed=37;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    for(const [x,z,w,d,h,y=.07] of zones){
      const r=hedges?4.15:Math.min(2.9,Math.max(1,Math.max(w,d,h)*.205));
      const nx=Math.ceil(w/r),ny=Math.ceil(h/r),nz=Math.ceil(d/r);
      for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)for(let k=0;k<nz;k++){
        if(i&&j&&k&&i<nx-1&&j<ny-1&&k<nz-1)continue;
        const at=(n,total)=>((n+.24+rand()*.52)/total-.5);
        const p=[x+w*at(i,nx),y+h*(.5+at(j,ny)),z+d*at(k,nz)];
        puffs.push({p,r:r*(2.06+rand()*.68),phase:rand()*6.28});
        if(!hedges&&rand()<.36)puffs.push({p,r:r*(.075+rand()*.15),phase:rand()*6.28,speck:true});
      }
    }
    const cloud=new T.InstancedMesh(new T.PlaneGeometry(),material,puffs.length);
    group.add(cloud);cloud.name='Work dust';cloud.frustumCulled=false;cloud.renderOrder=2;
    const pos=new T.Vector3(),scale=new T.Vector3(),matrix=new T.Matrix4();
    return {
      move(t){
        const fade=ease(t,.62,.867),amount=ease(t,.16,.41)*(1-fade);
        cloud.visible=amount>0;
        if(!cloud.visible)return;
        material.uniforms.density.value=.93*amount;
        const q=model.camera.quaternion;
        puffs.forEach(({p,r,phase,speck},i)=>{
          const wave=t*13+phase,swirl=speck?1.6:r*.065;
          pos.fromArray(p);
          pos.x+=swirl*Math.cos(wave);
          pos.y+=swirl*Math.sin(wave)+fade*r*.37;
          pos.z+=swirl*Math.sin(wave*.82);
          const delay=.12*phase/6.28;
          const puff=ease(t,.16+delay,.41)*(1-ease(t,.62+delay,.86));
          const size=r*Math.sqrt(puff)*(1+.12*Math.cos(wave*1.28));
          scale.set(size*1.06,size,1);
          cloud.setMatrixAt(i,matrix.compose(pos,q,scale));
        });
        cloud.instanceMatrix.needsUpdate=true;
      },
      dispose(){cloud.dispose();cloud.geometry.dispose();material.dispose();}
    };
  }
  const shadows=model.renderer.shadowMap,auto=shadows.autoUpdate;
  const travel=arrival?1630:0,workTime=inspection?2600:3600;
  let drive,builders,dust,overview,close,revealed=false;
  function location(render){
    group.removeFromParent();
    shadows.autoUpdate=true;
    render();
    shadows.autoUpdate=false;
    model.scene.add(group);
  }
  function work(){
    group.clear();drive=null;
    location(before);
    for(const paint of paints.values())paint.dispose();
    paints.clear();
    builders=crew.map(builder);
    if(!inspection)dust=dustCloud();
    overview=model.camera.clone();
    close=overview.clone();
    const [x,z,y]=crew[0], [cx,cz,,,h,base=.07]=closestZone(x,z);
    const target=new T.Vector3((x+cx)/2,(y+3+base+h*.5)/2,(z+cz)/2);
    if(id==='solar')target.set(34,12.7,29);
    if(id==='backupBattery'){
      if(storage)target.set(47.6,3.15,25);
      else target.set((cells[0]+cells.at(-1))/2,2.45,17.1);
    }
    if(id==='kitchen')target.set(7.8,3.7,21.5);
    if(id==='laundry')target.set(2.2,4,4.9);
    shot.target=target;
    const aspect=overview.right/overview.top;
    const radius=Math.min(overview.top,(hedges?15:['solar','flooring','upstairs','siding'].includes(id)?13:id==='kitchen'?11:9)/Math.min(1,aspect));
    close.position.set(0,0,overview.position.distanceTo(target)).applyQuaternion(overview.quaternion).add(target);
    close.top=radius;close.bottom=-radius;close.right=radius*aspect;close.left=-close.right;
  }
  function pose(t){
    if(!shot.orbit){
      const camera=model.camera,u=ease(t,.625,1);
      shot.pullback=u;
      camera.position.lerpVectors(close.position,overview.position,u);
      camera.quaternion.copy(close.quaternion).slerp(overview.quaternion,u);
      for(const key of ['left','right','bottom','top'])camera[key]=close[key]+(overview[key]-close[key])*u;
      camera.updateProjectionMatrix();
    }
    const opacity=ease(t,0,.09)*(1-ease(t,.83,1));
    for(const [color,mat] of paints){
      mat.transparent=true;
      mat.opacity=opacity*(color==='#24190e'?.27:1);
    }
    for(const move of builders)move(t);
    dust?.move(t);
  }
  function dispose(){
    group.removeFromParent();
    if(overview&&!shot.orbit)model.camera.copy(overview);
    shadows.autoUpdate=auto;
    dust?.dispose();
    for(const mesh of [cube,round,drum])mesh.dispose();
    for(const paint of paints.values())paint.dispose();
    stage.classList.remove('tl-crew');
  }
  function frame(elapsed){
    if(elapsed<travel){drive(elapsed/travel);return false;}
    let rebuilt=false;
    if(drive){work();rebuilt=true;}
    const t=Math.min(1,(elapsed-travel)/workTime);
    if(after&&!revealed&&t>=.5){
      revealed=true;
      location(after);
      overview=model.camera.clone();
      rebuilt=true;
    }
    pose(t);
    return rebuilt;
  }
  stage.classList.add('tl-crew');
  if(arrival){location(driveway);drive=van();}else{work();pose(0);}
  return {dispose,shot,frame,duration:travel+workTime};
}
