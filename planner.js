(() => {
  const by=id=>document.getElementById('hm-'+id);
  const root=by('planner'),page=by('plan-page'),panel=by('panel'),model=document.getElementById('home-model').homeModel;
  if(!model)return;
  const key='home-3d.renovations.v1';
  const elText=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const usd=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',trailingZeroDisplay:'stripIfInteger'});
  const cash=n=>usd.format(n),cents=n=>Math.round(n*100);
  const money=(n,d=null)=>Number.isFinite(n)&&n>=0&&n<=99999999?cents(n)/100:d;
  const options=(a,i)=>a.map((s,k)=>`<option value="${k}" ${i===k?'selected':''}>${s}</option>`).join('');
  const stages=['Planned','Quoting','Booked','Done'],ranks=['First','Next','Flexible','If needed'];
  const scope=[
    ['checks','🔎','Water, roof & pest checks','outdoors/patio',0,null,0],
    ['heat','🌡️','Heat pump & hot water','outdoors/service',0,null,1],
    ['openings','🪟','Windows & exterior doors','house',0,null,0],
    ['air','🌬️','Chimney & ventilation review','main/living',0,null,0],
    ['fans','🌀','Ceiling fans','bedrooms',1,500,0],
    ['hood','🍳','Kitchen range hood','main/kitchen',1,2000,1],
    ['erv','💨','Basement ERV','basement',1,2000,1],
    ['atticErv','💨','Attic ERV · 2nd floor','attic',1,null,1],
    ['garage-roof','🛠️','Garage & bonus room · baffles and insulation',['main/garage','bonus'],2,null,0],
    ['solar','☀️','Garage solar','outdoors/solar',2,null,2],
    ['soffits','🌬️','Vented soffits','attic',2,null,0],
    ['ridgeVent','🔺','Ridge vents','attic',2,null,0],
    ['attic','🏠','Attic insulation & air sealing','attic',2,4000,0],
    ['siding','🪵','Siding refresh','outdoors/side',2,null,1],
    ['privacy','🌲','Privacy planting · rear & sides','outdoors/lot',2,null,1],
    ['wrap','🌿','Front privacy · optional','outdoors/front',2,null,3],
    ['gate','🚧','Sliding front gate','outdoors/front',2,null,3],
    ['bonus','🏋️','Bonus room · gym & sewing','bonus',2,null,2],
    ['sauna','🧖','Heavenly Heat BOX infrared sauna','bonus',2,null,3],
    ['opener','🚗','Garage opener','main/garage',3,600,2],
    ['softener','💧','Water softener','basement',3,2000,3],
    ['paint','🎨','Hall bathroom · paint','bedrooms/hall-bath',3,null,3],
    ['fire','🔥','Corner stove','main/living',4,null,2],
    ['oak-wall','📚','Oak wall & shelving','main/living',4,null,2],
    ['kitchen','🍽️','Kitchen & bar','main/kitchen',4,null,2],
    ['entryBench','🧥','Built-in entry bench','main/entry',4,null,2],
    ['entry','🚽','Entry & half bath',['main/powder','main/entry'],4,null,2],
    ['flooring','🧱','Main floor · wood-look & MCM tile',['main','main/living','main/kitchen','main/dining','main/entry','main/powder','main/laundry'],4,null,2],
    ['family','🛋️','Family room','family',4,null,2],
    ['laundry','🧺','Laundry · washer & dryer','main/laundry',4,null,2],
    ['laundry-storage','🤖','Laundry sink, cabinet & robot vacuum','main/laundry',4,null,2],
    ['removeChute','🧰','Remove laundry chute',['main/laundry','bedrooms/primary'],4,null,2],
    ['primary','🚿','Primary bathroom','bedrooms/primary-suite',4,null,2],
    ['guest','🛁','Guest bath & upstairs doors','bedrooms/hall-bath',4,null,2],
    ['upstairs','🪵','Upstairs wood floors','bedrooms',4,null,2],
    ['exterior','🌻','Roof, energy & garden','outdoors/back',4,null,2]
  ];
  const rows=scope.map(([id,emoji,name,room,phase,price,rank])=>({id,name,icon:`<span class="rp-emoji" aria-hidden="true">${emoji}</span>`,
    rooms:[].concat(room),phase,price:null,rank,status:0,included:false,note:''}));
  const find=id=>rows.find(r=>r.id===id);
  const saved=null,prev=null;
  let cap=money(prev?.cap,0),reserve=money(prev?.reserve,0);
  for(const r of rows){
    const s=prev?.items?.[r.id];if(!s)continue;
    if(stages[s.status]&&Number.isInteger(s.status))r.status=s.status;
    if(ranks[s.rank]&&Number.isInteger(s.rank))r.rank=s.rank;
    r.price=money(s.price,s.price===null?null:r.price);
    r.included=r.status>=2||!!s.included;
    if(typeof s.note==='string')r.note=s.note.slice(0,1500);
  }
  const plan={};
  const bid=()=>null;
  const inRange=(n,min,max,fallback)=>Number.isInteger(n)&&n>=min&&n<=max?n:fallback;
  plan.area=inRange(saved?.area,1,10000,923);
  plan.waste=inRange(saved?.waste,0,100,10);
  plan.woodArea=inRange(saved?.woodArea,1,10000,null);
  plan.woodWaste=inRange(saved?.woodWaste,0,100,10);
  plan.steps={};plan.edits={};
  for(const {id} of rows){
    const steps=saved?.steps?.[id];
    plan.steps[id]=Array.isArray(steps)?steps.filter(i=>Number.isInteger(i)&&i>=0&&i<40):[];
    plan.edits[id]=Object.fromEntries(Object.entries(saved?.edits?.[id]||{}).map(([key,e])=>
      [key,{rate:money(e?.rate),qty:money(e?.qty)}]));
  }
  const combinedEntry=prev?.items?.entry&&!prev.items.entryBench;
  plan.combinedEntryQuote=find('entry').price!==null&&(!!combinedEntry||saved?.combinedEntryQuote===true);
  if(combinedEntry&&plan.edits.entry['Shoe bench']){
    plan.edits.entryBench['Shoe bench']=plan.edits.entry['Shoe bench'];
    delete plan.edits.entry['Shoe bench'];
  }
  const combinedGuest=prev?.items?.guest&&!prev.items.upstairs;
  plan.combinedGuestQuote=find('guest').price!==null&&(!!combinedGuest||saved?.combinedGuestQuote===true);
  if(combinedGuest){
    const fitting=plan.edits.guest['Floor fitting'];
    if(fitting){
      plan.edits.upstairs['Floor fitting']=fitting;
      plan.woodArea=inRange(fitting.qty,1,10000,null);
    }
  }
  const combined=prev?.items?.fire&&!prev.items['oak-wall'];
  plan.combinedFireQuote=find('fire').price!==null&&(!!combined||saved?.combinedFireQuote===true);
  if(combined){
    const stove=plan.edits.fire,wall=plan.edits['oak-wall'];
    for(const name of ['Oak veneer & shelving','Lighting','Shelving & finish']){
      if(stove[name]){wall[name]=stove[name];delete stove[name];}
    }
    const trade=stove['Masonry & electrical'];
    if(trade){
      const hours=trade.qty??18,electrical=cents(hours*4/18)/100;
      stove.Masonry={rate:trade.rate,qty:cents(hours-electrical)/100};
      wall.Electrical={rate:trade.rate,qty:electrical};
      delete stove['Masonry & electrical'];
    }
    if(plan.steps.fire.includes(4))plan.steps['oak-wall']=[3];
  }
  for(const [id,old,name] of [
    ['bonus','PRx Fold-In ONE allowance','PRx CORE Low Ceiling allowance'],
    ['openings','Flashing, seal & trim','Flashing, seals & finishes'],['openings','Casing & touch-ups','Wall returns & touch-ups'],
    ['entry','Vanity & faucet','Sage floating vanity & faucet'],['entry','Walnut vanity & faucet','Walnut floating vanity & faucet']
  ]){
    const costs=plan.edits[id];
    if(costs[old]){costs[name]??=costs[old];delete costs[old];}
  }
  plan.plants=[0,1].map(i=>money(saved?.plants?.[i]));
  const pvCosts=[
    ['Panel · each',350],['Mounting · each',120],['Electrical parts · each',150],['Site costs · total',2000],
    ['Grid inverter',2000],['Hybrid inverter',3800],['14.3 kWh battery',3700],['Backup equipment',1200]
  ];
  const pvOptions=[
    ['Grid-tied','No storage or outage backup.'],
    ['Battery-ready','Hybrid inverter only. Add compatible storage later.'],
    ['Hybrid + battery','14.3 kWh and a backup allowance for selected loads.']
  ];
  plan.pv=pvCosts.map(([,fallback],i)=>money(saved?.pv?.[i],fallback));
  const pick=saved?.pvPick;
  plan.pvPick=pick?.n===model.state.panels&&[0,1,2].includes(pick.option)?pick:null;
  let pvChoice=inRange(saved?.pvChoice,0,2,plan.pvPick?.option??1);
  let tab='work',active='',filter='',opening=0;
  function save(){}
  const committed=()=>rows.reduce((sum,r)=>sum+(r.included?cents(r.price):0),0);
  function fit(){
    rows.forEach(r=>r.included=r.status>=2);
    let left=cents(cap)-cents(reserve)-committed();
    for(const r of [...rows].sort((a,b)=>a.rank-b.rank)){
      if(r.included||r.id==='wrap'||r.phase===4||r.price===null||cents(r.price)>left)continue;
      r.included=true;left-=cents(r.price);
    }
  }
  if(!prev?.items)fit();
  function roomView(r){
    const input=by('visit');
    input.value=r;
    if(input.value===r)input.dispatchEvent(new Event('change'));
  }
  function cost(r){
    return `<input type="number" min="0" step="0.01" max="99999999" placeholder="Quote" aria-label="Cost for ${r.name}" data-price="${r.id}" value="${r.price??''}">`;
  }
  function budget(){
    return `<div class="rp-head"><h2>2027 budget</h2><span>USD</span></div>
      <div class="rp-split"><label>Spending limit<input id="hm-limit" type="number" min="0" max="99999999" step=".01" value="${cap}"></label>
      <label>Hold in reserve<input id="hm-hold" type="number" min="0" max="99999999" step=".01" value="${reserve}"></label></div>
      <div class="rp-chips">${[5,10,15,20].map(n=>`<button id="hm-cap-${n*1000}" data-cap="${n*1000}">$${n}k</button>`).join('')}<button id="hm-fit" class="rp-cta">Fit by priority</button></div>
      <div id="hm-balance" class="rp-sum" aria-live="polite"></div>
      <small>Booked and completed work stays included. Add the front hedge manually.</small>
      ${rows.filter(r=>r.phase!==4||r.included).map(r=>`<div class="rp-budget-row">
        <input type="checkbox" aria-label="Include ${r.name}" data-include="${r.id}" ${r.included?'checked':''} ${r.status>=2?'disabled':''}>
        <button class="rp-project-name" data-project="${r.id}">${r.icon}${r.name}<small>${ranks[r.rank]} · ${stages[r.status]}</small>${r.id==='solar'?pvSaved():r.id==='openings'?'<small id="hm-saved-bid">'+savedBidLabel()+'</small>':''}</button>${cost(r)}</div>`).join('')}
    `;
  }
  function balance(){
    const total=committed(),left=cents(cap)-cents(reserve)-total;
    const unpriced=rows.filter(r=>r.included&&r.price===null).length;
    const needs=rows.filter(r=>r.price===null&&(r.phase!==4||r.included)).length;
    by('balance').innerHTML=`<div>Selected<strong id="hm-budget-total">${cash(total/100)}</strong></div>
      <div>${left<0?'Shortfall':'Available'}<strong ${left<0?'class="rp-alert"':''}>${cash(Math.abs(left)/100)}</strong></div>
      <small>${needs} unpriced · ${unpriced?unpriced+' selected without a price. Excluded from the total.':'All selected costs included.'}</small>`;
  }
  function projectCard(r){
    const method=upgrades.basis(r.id)==='diy'?'DIY':'Hired';
    return `<div class="up-list-row"><button class="rp-row" data-project="${r.id}"><span class="rp-dot s${r.status}"></span>
      <span class="rp-project-name">${r.icon}${r.name}<small>${stages[r.status]} · ${method}${r.included?' · In budget':''}${plan.steps[r.id].length?' · '+stepCount(r.id,estimate(r.id).steps.length)+' steps':''}</small></span>
      <span class="rp-cost">${upgrades.price(r.id)}${r.price===null?'':'<small>Budget '+cash(r.price)+'</small>'}</span></button>${upgrades.switchFor(r)}</div>`;
  }
  function work(){
    if(active==='compare')return comparison();
    if(active)return project(find(active));
    const here=by('visit').value;
    const nearby=room=>here!=='house'&&(room===here||room.startsWith(here+'/')||here.startsWith('outdoors/')&&room.startsWith('outdoors/')||here==='bedrooms/primary-suite'&&room.startsWith('bedrooms/primary'));
    const filtered=upgrades.workSelected;
    const projects=filtered?timeline.selected():rows;
    const local=filtered?[]:projects.filter(upgrades.nearby),localWindows=filtered?[]:schedule.filter(o=>nearby(whichWall(o.id).room));
    const current=rows.filter(r=>r.phase!==4);
    const done=current.filter(r=>r.status===3).length;
    return `<div id="hm-work-order"><div class="rp-head"><h2>${filtered?'Selected projects':'Work order'}</h2><span>2027 · ${done} of ${current.length} done</span></div>
      ${upgrades.summary(true)}
      <small>Estimates and practice budgets are separate.</small>
      ${filtered&&!projects.length?'<p>No projects selected. Click the total above to show all.</p>':''}
      <button class="rp-secondary rp-wide" id="hm-compare-all">Compare DIY &amp; hired costs · ${rows.length} guides →</button>
      ${!filtered&&!local.length?`<button class="rp-focus" id="hm-window-link"><span>16 windows &nbsp; / &nbsp; 2 doors</span>
      <strong>Windows &amp; doors</strong><small>${supplierHint()} &nbsp; →</small></button>`:''}
      ${local.map(projectCard).join('')}
      ${localWindows.map(scheduleRow).join('')}
      ${projects.filter(r=>!local.includes(r)).map(projectCard).join('')}
    </div>`;
  }
  function roofScope(){
    return `<div class="rp-chips"><button data-view="main/garage">View garage ↗</button><button data-view="bonus">View bonus room ↗</button><button data-project="solar">Garage solar →</button></div>
      <p>Check the air seal between the garage and living space. For a vented attic, air-seal the ceiling and fit baffles at vented soffits before adding insulation. Keep the air path clear.</p>
      <details class="rp-letter">
        <summary>How the baffles work</summary>
        <svg viewBox="0 0 340 163" role="img" aria-label="Example of a vented attic. A channel above the baffle guides air from the soffit up the roof, clear of insulation on the ceiling.">
          <rect width="340" height="163" rx="8" fill="#f6f5ef"/>
          <path d="M8 92L285 6" stroke="#76543c" stroke-width="7"/>
          <path d="M18 93v34h64v36M82 127H335" fill="none" stroke="#8e7c67" stroke-width="5"/>
          <path d="M26 127h43" stroke="#d4ebe7" stroke-width="7"/>
          <path d="M84 124V97L156 75H335V124Z" fill="#ebc788"/>
          <path d="M87 124V95L240 47" fill="none" stroke="#275b51" stroke-width="5" stroke-linejoin="round"/>
          <path d="M45 146V119Q45 98 71 89L251 33" fill="none" stroke="#157d90" stroke-width="3" stroke-dasharray="6 3"/>
          <path d="M39 116l6-12 6 12M238 30l16 2-12 10" fill="#157d90"/>
          <path d="M147 47l14 24" stroke="#275b51"/>
          <g font-size="12" font-weight="600" fill="#264f48">
            <text x="99" y="41">Baffle</text><text x="260" y="36" fill="#157d90">Up roof</text>
            <text x="175" y="104" fill="#543619">Insulation</text><text x="25" y="158" fill="#157d90">Air in</text>
            <text x="159" y="147">Sealed ceiling</text>
          </g>
        </svg>
        <small>Illustrative vented eave. Confirm the roof assembly on site.</small>
        <p>PNNL guides on <a href="https://basc.pnnl.gov/resource-guides/air-sealing-and-insulating-ceilings-vented-attics" target="_blank" rel="noopener">vented attics</a> and <a href="https://basc.pnnl.gov/resource-guides/air-sealing-attached-garage" target="_blank" rel="noopener">garage air sealing</a>.</p>
      </details>`;
  }
  function plantingEstimate(r){
    const {base,extra}=outdoorSite.planting(model.state.spacing);
    const run=r.id==='wrap'?extra:base;
    const ready=run.counts.every((n,i)=>!n||plan.plants[i]!==null);
    const total=run.counts.reduce((s,n,i)=>s+n*cents(plan.plants[i]),0)/100;
    return {run,amount:ready&&total<100000000?total:null};
  }
  function plantScope(r){
    const front=r.id==='wrap',{run}=plantingEstimate(r),[j,a]=run.counts;
    return `<div class="rp-chips"><button data-screen="off">Current</button><button data-screen="privacy">Rear &amp; sides</button><button data-screen="wrap">+ Front</button></div>
      <p><b>${front?'Extra front planting only':'Rear and both sides'}</b><br>About ${Math.round(run.length)} ft at ${model.state.spacing} ft spacing. Adjust spacing in the outdoor model.</p>
      <div class="site-key"><span>Taylor juniper<b>${j}</b></span><span>American Pillar<b>${a}</b></span></div>
      <p>Use <a href="https://utgardens.tennessee.edu/taylor-juniper-a-standout-tall-and-narrow-conifer/" target="_blank" rel="noopener">Taylor junipers</a> in full sun. <a href="https://fullspeedahedge.com/about-the-plant/" target="_blank" rel="noopener">Full Speed A Hedge® American Pillar</a> needs at least four hours of sun daily. Check shaded sections tree by tree.</p>
      <div class="rp-split">${['Taylor','American Pillar'].map((s,i)=>`<label>${s} · USD each<input type="number" step=".01" min="0" max="99999999" data-plant="${i}" placeholder="Unit price" value="${plan.plants[i]??''}"></label>`).join('')}</div>
      <button class="rp-secondary" id="hm-use-plants"></button>
      <small>Photo-based counts. Unit prices are shared between phases. Apply again after spacing or price changes. Include delivery, irrigation and labor in the final quote.</small>
      <button class="rp-back" data-project="${front?'privacy':'wrap'}">${front?'Rear &amp; sides':'Optional front extension'} →</button>`;
  }
  function refreshEstimate(){
    const b=by('use-plants');if(!b)return;
    const {amount}=plantingEstimate(find(active));
    b.disabled=amount===null;
    b.textContent=b.disabled?'Enter unit prices to estimate plants':'Use '+cash(amount)+' · plants only';
  }
  function pvSaved(){
    const p=plan.pvPick;
    return `<small id="hm-pv-saved">${p?'Budget · '+pvOptions[p.option][0]+' · '+(p.basis==='hired'?'Hired':'DIY')+' · '+cash(find('solar').price):''}</small>`;
  }
  function refreshSolar(){
    if(!by('use-solar'))return;
    const method=upgrades.basis('solar');
    for(const i of pvOptions.keys()){
      const total=money(estimate('solar',undefined,undefined,{option:i}).sums[method]);
      by('pv-total-'+i).textContent=total===null?'Check inputs':cash(total);
      by('pv-option-'+i).setAttribute('aria-pressed',String(pvChoice===i));
    }
  }
  function solarScope(g){
    return `<p><b>${outdoorSite.solarSize(model.state.panels)}</b></p>
      <p><a href="https://aikosolar.com/en/products/z-series/" target="_blank" rel="noopener">AIKO Z series</a> · 500 W. Black frame, back-contact cells. Confirm US listing, supply and exact fit before buying.</p>
      <div class="rp-pv" role="group" aria-label="Solar estimates in USD" aria-live="polite">${pvOptions.map(([title,hint],i)=>`
        <button id="hm-pv-option-${i}" data-pv-option="${i}"><b>${title}</b><b id="hm-pv-total-${i}"></b><small>${hint}</small></button>`).join('')}
      </div>
      ${useEstimate('solar',g)}
      ${pvSaved()}
      <details class="rp-letter">
        <summary>Edit cost assumptions &amp; see sources</summary>
        <div class="rp-split">${pvCosts.map(([label],i)=>`<label>${label}<input type="number" data-pv-cost="${i}" min="0" max="99999999" required step=".01" value="${plan.pv[i]}"></label>`).join('')}</div>
        <p>Planning allowances, including a placeholder for AIKO pricing. Electrical parts include wiring and shutdown hardware. Site costs cover freight, tax, plans, permits and help from trades. Replace with local quotes.</p>
        <p>Excludes your labor, roof repairs, service upgrades and incentives. A <a href="https://solarwholesale.com/blog/solar-wholesale-diy-solar-kits-whats-in-the-box-how-per-watt-pricing-works-and-how-to-go-from-order-to-power-on/" target="_blank" rel="noopener">US DIY kit benchmark</a> is $1.50–$1.95/W before site costs. It uses other panels.</p>
        <p>Price references only · <a href="https://www.portlandiaelectric.supply/products/eg4-12kpv-hybrid-inverter" target="_blank" rel="noopener">EG4 hybrid</a> and <a href="https://www.portlandiaelectric.supply/products/eg4-14-3-kwh-indoor-wallmount-lithium-lifepo4-battery-48v-280ah" target="_blank" rel="noopener">14.3 kWh battery</a>. Confirm inverter and battery compatibility, backup loads and runtime separately.</p>
      </details>
      <p>For DIY, check local permit limits and get utility approval before purchasing equipment.</p>
      <button class="rp-back" data-project="garage-roof">Garage &amp; bonus insulation →</button>`;
  }
  function heatScope(){
    return `<div class="rp-chips">${Object.keys(outdoorSite.systems).map((k,i)=>`<button data-system="${k}" aria-pressed="${k===model.state.system}">${['Current','One unit','Two units'][i]}</button>`).join('')}</div>
      <div class="site-system">${outdoorSite.systemInfo(model.state.system)}</div>
      <p><a href="https://www.chiltrix.com/how-it-works/" target="_blank" rel="noopener">Air-to-water · shared mode</a> · <a href="https://www.energystar.gov/products/energy_star_home_upgrade/clean_heating_cooling" target="_blank" rel="noopener">Cold-climate splits</a></p>
      <small>Verify winter capacity, backup power, freeze protection and hot water recovery.</small>`;
  }
  const woodArea=()=>plan.woodArea??model.upstairsArea();
  function estimate(id,choice=upgrades.choice(id),dekton=model.state.dekton,{option=pvChoice,wallHungToilet=model.state.wallHungToilet,prxBench=model.state.prxBench}={}){
    const planting=id==='privacy'||id==='wrap'?plantingEstimate(find(id)).run:null;
    const guide=renovationGuide(id,{choice,dekton,floor:choice,system:choice,laundry:choice,panels:model.state.panels,
      kitchen:model.kitchens[choice],wardrobeFeet:model.suites[choice]?.wardrobeFeet,planting,option,wallHungToilet,prxBench,
      area:id==='upstairs'?woodArea():plan.area,waste:id==='upstairs'?plan.woodWaste:plan.waste,
      plants:plan.plants,pv:plan.pv,edits:plan.edits[id]});
    return priceGuide(guide,plan.edits[id]);
  }
  function comparison(){
    return `<button class="rp-back" id="hm-all-projects">← All projects</button>
      <h2>DIY or hire out</h2>
      <small>Main floor · ${mainFloors[upgrades.choice('flooring')].name} · Upstairs · ${woodFloors[upgrades.choice('upstairs')].name}</small>
      <div class="rp-comparison">
        <div class="rp-compare-line"><b>Project</b><b>DIY</b><b>Hired</b></div>
        ${rows.map(r=>{
          const {sums}=estimate(r.id);
          return `<button class="rp-compare-line" data-project="${r.id}"><span class="rp-project-name">${r.icon}${r.name}</span><b>${cash(Math.round(sums.diy))}</b><b>${cash(Math.round(sums.hired))}</b></button>`;
        }).join('')}
      </div><small>Nearest dollar · no sales tax, contingency or value for your own time.</small>`;
  }
  function floorScope(project){
    const wood=project==='upstairs',floor=wood?model.state.upstairsFinish:model.state.floorFinish;
    const finishes=wood?woodFloors:mainFloors,selected=finishes[upgrades.choice(project)];
    const samples=`<div class="rp-samples">${Object.entries(finishes).map(([id,f])=>{
        const sample=id!=='existing';
        return `<button data-floor="${id}" aria-pressed="${floor===id}">
          ${sample?`<canvas width="320" height="106" data-sample="${id}"></canvas>`:'<span class="rp-original">Before</span>'}
          <b>${f.name}</b><small>${wood?woodLabel(f):f.note}</small>
          <span data-floor-total="${id}">${sample?upgrades.price(project,id):'View original floors'}</span>
        </button>`;
      }).join('')}</div>`;
    if(wood)return `${samples}
      <a class="rp-back" href="https://www.homedepot.com/p/${selected.product}" target="_blank" rel="noopener">${selected.name} ↗</a>
      <small>${selected.thickness} thick · ${cash(selected.price/selected.caseFt)}/ft² retail</small>
      <div class="rp-chips rp-floor-views">
        <button data-view="bedrooms">Whole floor ↗</button><button data-view="bedrooms/primary">Primary ↗</button>
        <button data-view="bedrooms/hall">Hall ↗</button><button data-view="bedrooms/bedroom4">Office ↗</button>
      </div>
      <div class="rp-split">
        <label>Net floor · ft²<input id="hm-wood-area" type="number" min="1" max="10000" value="${plan.woodArea??''}" placeholder="${model.upstairsArea()}"></label>
        <label>Extra for cuts · %<input id="hm-wood-waste" type="number" min="0" max="100" required value="${plan.woodWaste}"></label>
      </div><small>Plan ≈ ${model.upstairsArea()} ft² · Bedrooms, hall &amp; closets</small>`;
    return `${samples}
      <div class="rp-chips rp-floor-views">${[['main','Whole floor'],['main/dining','Dining'],['main/living','Living'],['main/kitchen','Kitchen'],['main/entry','Entry'],['main/powder','Half bath'],['main/laundry','Laundry']].map(([id,name])=>`<button data-view="${id}">${name} ↗</button>`).join('')}</div>
      ${floor==='existing'?`<small>Estimate based on ${selected.name}</small>`:''}
      <div class="rp-split">
        <label>Net floor · ft²<input id="hm-floor-area" type="number" min="1" max="10000" required value="${plan.area}"></label>
        <label>Tile overage · %<input id="hm-floor-waste" type="number" min="0" max="100" required value="${plan.waste}"></label>
      </div><small>923 ft² gross · Enter measured tile area.</small>`;
  }
  function stepCount(id,n){
    return plan.steps[id].filter(i=>i<n).length+' of '+n;
  }
  const categories={materials:'Materials, rentals & fees',trades:'Specialist labour · both totals',labour:'Other labour · hired only'};
  function bill(g){
    return Object.entries(categories).map(([kind,title])=>{
      const items=g.lines.map(({name,qty,unit,rate,total,kind:k,link},i)=>{
        if(k!==kind)return '';
        const field=(key,v)=>`<input type="number" min="0" max="999999" required step="0.01" data-${key}="${i}" aria-label="${key==='qty'?'Quantity':'Unit price in USD'} · ${name}" value="${v}">`;
        return `<div class="rp-item">
          <b>${name}</b><strong data-line="${i}">${cash(total)}</strong>
          <span>${link?`<span data-count="${i}">${qty} ${qty===1?unit.replace(/s$/,''):unit}</span>`:field('qty',qty)+' '+unit} × ${link==='linked'?cash(rate):'$'+field('rate',rate)}</span>
        </div>`;
      }).join('');
      return `<div class="rp-sub"><b>${title}</b><b id="hm-sum-${kind}">${cash(g.sums[kind])}</b></div>${items||'<small>None budgeted separately.</small>'}`;
    }).join('');
  }
  function floorReferences(){
    return `<details class="rp-letter"><summary>Tile prices &amp; installation references</summary>
      <p>Retail examples per case. <a href="https://www.homedepot.com/p/337962082">Oak</a> $33.62 / 13.09 ft² · <a href="https://www.homedepot.com/p/333630567">terrazzo</a> $114.68 / 15.21 ft² · <a href="https://www.homedepot.com/p/317210997">stars</a> $127.62 / 10.88 ft². Walnut ($60 / 13.09 ft²) and parquet ($72 / 12 ft²) are allowances. Verify actual case coverage and pattern compatibility.</p>
      <p>$6–12/ft² for setting. Removal, preparation and membrane labour are separate here. Deduct any bundled charges.</p>
      <p>Check <a href="https://www.epa.gov/asbestos/protect-your-family-exposures-asbestos">old flooring hazards</a>, <a href="https://www.ceramictilefoundation.org/blog/floor-or-wall-flat-enough-for-large-format-tile">flatness</a>, <a href="https://assets.schluter.com/asset/570120892212/document_943vbnqrgt3ol0fc95n9ofe057/ditra-installation-handbook-2025.pdf?content-disposition=inline#page=19">DITRA assemblies and coverage</a>. Mortar use varies by trowel and tile back. Grout assumes roughly 3/16″ joints and 3/8″ depth.</p>
      <p>Price checks · DITRA <a href="https://www.homedepot.com/p/100199338">323 ft²</a> and <a href="https://www.homedepot.com/p/100143471">54 ft²</a> · <a href="https://www.lowes.com/pd/Schluter-Systems-All-Set-White-Thinset-Tile-Mortar-50-lb/5000281363">thinset</a> · <a href="https://www.homedepot.com/p/202753913">grout</a> · <a href="https://www.homedepot.com/p/100192445">edge trim</a> · <a href="https://www.homedepot.com/p/202602435">reducers</a>.</p>
    </details>`.replaceAll('<a href','<a target="_blank" rel="noopener" href');
  }
  function labourToggle(id,g){
    const method=upgrades.basis(id);
    return `<div class="rp-basis" role="group" aria-label="Project labour estimate" aria-live="polite">
      ${['diy','hired'].map(k=>`<button data-for-project="${id}" data-basis="${k}" aria-pressed="${method===k}">
        ${k==='diy'?'DIY + specialists':'Fully hired'}<strong id="hm-sum-${k}">${cash(g.sums[k])}</strong>
      </button>`).join('')}
    </div>`;
  }
  function useEstimate(id,g){
    const method=upgrades.basis(id),value=money(g.sums[method]);
    return `<button class="rp-cta" data-use="${method}" ${id==='solar'?'id="hm-use-solar"':''} ${value===null?'disabled':''}>
      ${value===null?'Check amounts':'Use '+cash(value)+' as the estimate'}
    </button>`;
  }
  function diagrams(id,portrait=false){
    return stepDiagrams(id,{portrait,choice:upgrades.choice(id),option:pvChoice,
      spacing:model.state.spacing,stoveHeight:model.state.stoveHeight,wallHungToilet:model.state.wallHungToilet,prxBench:model.state.prxBench,
      slider:plan.windows[16].scheme+2});
  }
  function guideSection(r,g){
    const drawings=diagrams(r.id);
    return `<section class="rp-guide" aria-label="Project estimates in USD">
      <details class="rp-guide-list">
        <summary>Materials &amp; itemized costs <span>${g.lines.length} items</span></summary>
        <small id="hm-guide-basis">${g.note}</small>
        <small>USD · Excludes sales tax and contingency.</small>
        <div id="hm-bill">${bill(g)}</div>
        ${r.id==='flooring'?floorReferences():''}
        ${r.id==='upstairs'?'<a href="https://woodfloors.org/avoid-diy-woes-hire-a-pro/" target="_blank" rel="noopener">NWFA ↗</a>':''}
        ${r.id==='solar'?'':useEstimate(r.id,g)}
      </details>
      <details class="rp-guide-list">
        <summary>Step by step <span id="hm-step-count">${stepCount(r.id,g.steps.length)}</span></summary>
        ${g.steps.map((s,i)=>`<div class="rp-step">
          <label class="rp-task"><input type="checkbox" data-step="${i}" ${plan.steps[r.id].includes(i)?'checked':''}><span><b>${i+1}.</b> ${s}</span></label>
          <button type="button" class="rp-drawing" data-drawing="${i}" aria-haspopup="dialog" title="Enlarge diagram">${drawings[i]}</button>
        </div>`).join('')}
        <dialog id="hm-diagram" aria-labelledby="hm-diagram-title">
          <form method="dialog"><b id="hm-diagram-title"></b><button autofocus aria-label="Close diagram">×</button></form>
          <div></div><p></p>
        </dialog>
        <small>Verify site conditions, permits and installation requirements.</small>
      </details>
    </section>`;
  }
  function enlargeDiagram(button){
    const popup=by('diagram'),step=Number(button.dataset.drawing)+1;
    by('diagram-title').textContent=find(active).name+' · Step '+step;
    popup.querySelector('div').innerHTML=diagrams(active,innerWidth<=480)[step-1];
    popup.querySelector('p').textContent=button.parentElement.querySelector('.rp-task span').lastChild.textContent.trim();
    popup.onkeydown=e=>e.stopPropagation();
    popup.onclick=e=>{if(e.target===popup)popup.close();};
    popup.showModal();
  }
  function refreshGuide(rebuild=false){
    if(!by('bill'))return;
    const g=estimate(active);
    by('guide-basis').textContent=g.note;
    const options=page.querySelector('.up-config');
    if(options)options.outerHTML=upgrades.config(find(active),true);
    if(rebuild)by('bill').innerHTML=bill(g);
    else{
      g.lines.forEach(({total,qty,unit,link},i)=>{
        page.querySelector('[data-line="'+i+'"]').textContent=cash(total);
        if(link)page.querySelector('[data-count="'+i+'"]').textContent=qty+' '+(qty===1?unit.replace(/s$/,''):unit);
      });
    }
    for(const [k,v] of Object.entries(g.sums))by('sum-'+k).textContent=cash(v);
    refreshSolar();
    page.querySelectorAll('[data-floor-total]:not([data-floor-total="existing"])').forEach(el=>{
      el.textContent=upgrades.price(active,el.dataset.floorTotal);
    });
    page.querySelector('[data-use]').outerHTML=useEstimate(active,g);
    if(page.querySelector('input:invalid'))page.querySelector('[data-use]').disabled=true;
  }
  function applyEstimate(which){
    const value=money(which==='bid'?bid()?.total:estimate(active).sums[which]);
    if(value===null)return;
    const field=page.querySelector('[data-price="'+active+'"]');
    field.value=value;
    field.dispatchEvent(new Event('input',{bubbles:true}));
    if(active==='solar'){
      plan.pvPick={n:model.state.panels,option:pvChoice,basis:which};
      by('pv-saved').outerHTML=pvSaved();save();
      return;
    }
    field.scrollIntoView({block:'center'});
    field.focus({preventScroll:true});
  }
  function project(r){
    const roof=find('garage-roof'),g=estimate(r.id);
    return `<button class="rp-back" id="hm-all-projects">← All projects</button>
      <h2>${r.icon} ${r.name}</h2>
      ${labourToggle(r.id,g)}
      ${upgrades.config(r,true)}
      ${['soffits','ridgeVent'].includes(r.id)?'<a class="rp-back" href="https://basc.pnnl.gov/resource-guides/vented-versus-unvented-attic" target="_blank" rel="noopener">PNNL · Attic ventilation ↗</a>':''}
      ${r.id==='atticErv'?'<a class="rp-back" href="https://basc.pnnl.gov/home-improvement-expert/checklists/balanced-hrverv" target="_blank" rel="noopener">PNNL · Balanced ventilation ↗</a>':''}
      ${r.id==='sauna'?'<a class="rp-back" href="https://heavenlyheatsaunas.com/products/box-sauna" target="_blank" rel="noopener">Heavenly Heat BOX ↗</a>':''}
      ${r.id==='bonus'?'<a class="rp-back" href="https://prxperformance.com/products/profile-core-low-ceiling-squat-rack" target="_blank" rel="noopener">PRx CORE Low Ceiling ↗</a>':''}
      ${r.id==='bonus'&&model.state.prxBench?'<a class="rp-back" href="https://prxperformance.com/products/profile-folding-bench" target="_blank" rel="noopener">PRx Profile Flat ↗</a>':''}
      ${r.id==='entry'?'<div class="rp-chips"><button data-view="main/entry">Entry ↗</button><button data-view="main/powder">Half bath ↗</button></div>':''}
      ${r.id==='removeChute'?'<div class="rp-chips"><button data-view="main/laundry">Laundry ↗</button><button data-view="bedrooms/primary">Primary bedroom ↗</button></div>':''}
      ${r.id==='flooring'||r.id==='upstairs'?floorScope(r.id):''}
      ${r===roof?roofScope():''}
      ${r.id==='solar'?solarScope(g):''}
      ${['privacy','wrap'].includes(r.id)?plantScope(r):r.id==='heat'?heatScope():''}
      ${r.id==='bonus'||r.id==='attic'?`<button class="rp-back" data-project="garage-roof">Garage &amp; bonus insulation · ${stages[roof.status]} →</button>`:''}
      ${r.id==='openings'?'<button class="rp-cta" id="hm-window-link">Review 18 openings →</button>':''}
      ${guideSection(r,g)}
      <div class="rp-split"><label>Status<select id="hm-progress">${options(stages,r.status)}</select></label>
      <label>Priority<select id="hm-rank">${options(ranks,r.rank)}</select></label></div>
      <label>${r===roof?'Additional cost for both rooms · USD':r.id==='openings'?'Window and door cost · USD':'Estimate or quote · USD'}${cost(r)}</label>
      ${r.id==='fire'&&plan.combinedFireQuote?'<small id="hm-combined-fire">Saved under Corner stove &amp; oak wall.</small>':''}
      ${['entry','entryBench'].includes(r.id)&&plan.combinedEntryQuote?'<small id="hm-combined-entry">The saved entry quote may include the shoe bench.</small>':''}
      ${['guest','upstairs'].includes(r.id)&&plan.combinedGuestQuote?'<small id="hm-combined-guest">The earlier guest bath quote may include flooring.</small>':''}
      ${r.id==='openings'?'<small id="hm-saved-bid">'+savedBidLabel()+'</small>':''}
      ${r===roof?`<small>Count only costs outside the attic estimate${find('attic').price===null?'':' ('+cash(find('attic').price)+')'}. Leave blank until quoted. Enter $0 if fully included.</small>`:''}
      <label class="rp-check"><input type="checkbox" data-include="${r.id}" ${r.included?'checked':''} ${r.status>=2?'disabled':''}> Include in 2027 budget</label>
      <label>Project notes<textarea rows="4" maxlength="1500" id="hm-project-note" placeholder="Decisions, contractor or next step…">${elText(r.note)}</textarea></label>
      ${r.rooms.length===1?`<button class="rp-secondary" data-view="${r.rooms[0]}">Show in 3D ↗</button>`:''}`;
  }
  const picture='Picture window',casement='Inswing casement',double='Double casement · left fixed, right opens';
  const schedule=[
    ['Guest bathroom',27,19,picture,'main/powder',654],
    ['Dining room',52,72,picture,'main/dining',282],
    ['Kitchen',44.5,72,picture,'main/kitchen',360],
    ['Basement',12,31,picture,'basement',595],
    ['Basement',12,32,picture,'basement',265],
    ['Family room',63.5,100,picture,'family/family-room',571],
    ['Bonus room',45,58,double,'bonus/bonus-room',230],
    ['Primary bathroom',21.5,29.5,picture,'bedrooms/primary-bath',82],
    ['Primary bedroom',36,84,picture,'bedrooms/primary',555,[36,35]],
    ['Primary bedroom',36,35,casement,'bedrooms/primary',125],
    ['Secondary bedroom',36,35,casement,'bedrooms/bedroom2',355],
    ['Tertiary bedroom',36,35,casement,'bedrooms/bedroom3',599],
    ['Tertiary bedroom',36,35,casement,'bedrooms/bedroom3',532],
    ['Office',36,35,casement,'bedrooms/bedroom4',677],
    ['Office',36,35,picture,'bedrooms/bedroom4',699],
    ['Guest bathroom',21.5,29.5,picture,'bedrooms/hall-bath',467],
    ['Patio door',90,106,'Lift & slide','main/living',322,[78,69],['2 panels','3 panels','4 panels · gliding']],
    ['Front door',80.5,73,'Front entrance','main/entry',507,null,['Solid pivot + sidelights','Glazed double doors']]
  ].map(([name,h,w,type,room,wall,old,choices],i)=>({id:i+1,name,h,w,type,room,wall,old,choices}));
  const groups=[
    ['Guest baths',[1],[16]],['Basement windows',[4],[5]],['Primary walls',[9],[10]],
    ['Office & Bedroom 3',[12,13],[14,15]],['Office walls',[14],[15]]
  ];
  plan.swaps=groups.map((_,i)=>saved?.swaps?.[i]===true);
  plan.windows=schedule.map(o=>{
    const s=saved?.windows?.[o.id-1];
    const h=Number(s?.h),w=Number(s?.w);
    const hasOption=i=>Number.isInteger(i)&&!!o.choices?.[i];
    return {h:h>=8&&h<=96?h:o.h,w:w>=8&&w<=240?w:o.w,scheme:hasOption(s?.scheme)?s.scheme:0,
      current:s?.current===true,checked:s?.checked===true,choice:hasOption(s?.choice)?s.choice:null,note:typeof s?.note==='string'?s.note.slice(0,700):''};
  });
  function whichWall(id){
    for(let i=groups.length-1;i>=0;i--)if(plan.swaps[i]){
      const [,a,b]=groups[i];
      if(a.includes(id))id=b[a.indexOf(id)];else if(b.includes(id))id=a[b.indexOf(id)];
    }
    return schedule[id-1];
  }
  const field=o=>plan.windows[o.id-1],number=id=>String(id).padStart(2,'0');
  const currentSize=o=>o.old??[o.h,o.w];
  function openingRequest(o,current,scheme=field(o).scheme){
    const {room,wall}=whichWall(o.id),{h,w}=field(o);
    return {room,wall,id:o.id,h,w,scheme,old:currentSize(o),existing:current};
  }
  function windowRequests(enabled){
    return schedule.map(o=>openingRequest(o,!enabled||field(o).current));
  }
  function syncOpenings(){
    const enabled=plan.enabled.openings;
    model.setOpenings(windowRequests(enabled));
  }
  function openingsFor(here){
    const outdoor={'outdoors/patio':[17],'outdoors/back':[17,6],'outdoors/front':[18],'outdoors/wells':[4,5]};
    if(outdoor[here])return outdoor[here].map(id=>schedule[id-1]);
    return schedule.filter(o=>{
      const room=whichWall(o.id).room;
      return here==='house'||room===here||room.startsWith(here+'/')||here==='bedrooms/primary-suite'&&room.startsWith('bedrooms/primary');
    }).sort((a,b)=>Number(!!b.old)-Number(!!a.old)||Number(!!b.choices)-Number(!!a.choices));
  }
  let previewId=0;
  function openingOptions(here){
    const list=openingsFor(here);
    if(!list.length)return '';
    const o=list.find(o=>o.id===previewId)||list[0],f=field(o);
    const title=o=>o.name+(o.id<=16?' · #'+number(o.id):'');
    const selector=list.length===1?`<strong>${title(o)}</strong>`:
      `<select aria-label="Opening to preview" data-opening-picker>${list.map(item=>`<option value="${item.id}" ${item===o?'selected':''}>${title(item)}</option>`).join('')}</select>`;
    const active=plan.enabled.openings&&!f.current&&model.openingGeometry(openingRequest(o,false)).valid;
    function option(label,scheme){
      const current=scheme==='current',selected=current?!active:active&&f.scheme===scheme;
      const spec=model.openingGeometry(openingRequest(o,current,current?f.scheme:scheme));
      const dimensions=`<small>${spec.w}″ W × ${spec.h}″ H</small>`;
      return `<button type="button" data-choice="openings" data-window="${o.id}" data-value="${scheme}" aria-pressed="${selected&&spec.valid}" ${spec.valid?'':'disabled'}>
        ${elevation(o,{...spec.drawing,w:spec.w,h:spec.h},true)}<span>${label}${spec.valid?dimensions:'<small>Check size in Renovations</small>'}</span></button>`;
    }
    const labels=o.choices||[o.old&&f.w>o.old[1]?'Wider · trimless':'Trimless'];
    return `<div class="up-openings">${selector}<div class="up-picks" role="group" aria-label="${title(o)}">
      ${option('Current','current')}${labels.map(option).join('')}</div>
      <button type="button" class="up-link" data-face-opening="${o.id}">Face opening ↗</button></div>`;
  }
  function chooseOpening(id,value){
    if(value==='current'&&!plan.enabled.openings)return;
    const f=plan.windows[id-1];
    f.current=value==='current';
    if(!f.current){
      f.scheme=+value;
      plan.enabled.openings=true;
    }
    syncOpenings();
    save();
  }
  const size=({h,w})=>h+'″ × '+w+'″';
  const checked=()=>plan.windows.filter(f=>f.checked).length;
  const supplierHint=()=>checked()+' of 18 sizes checked · View schedule';
  const viewName=o=>by('visit').querySelector('option[value="'+whichWall(o.id).room+'"]')?.textContent||o.name;
  let existing=false,scroll=0;
  function noteFor(o){
    const f=field(o);
    if(o.id===16&&!f.checked)return 'Check 21′5″';
    if(o.choices)return o.choices[f.choice]||'Undecided';
    if(o.old)return 'Enlarge';
    return f.checked?'Checked':'';
  }
  function scheduleRow(o){
    const f=field(o),hint=noteFor(o);
    return `<button class="rp-row" data-opening="${o.id}">
      <span class="rp-num ${f.checked?'rp-checked':''}">${number(o.id)}</span>
      <span>${o.name}<small>${o.id===17&&f.choice===2?'Gliding':o.type}</small></span><span class="rp-size">${size(f)}${hint?`<small class="${o.id===16&&!f.checked?'rp-warn':''}">${hint}</small>`:''}</span><b>›</b></button>`;
  }
  function savedBidLabel(){return '';}
  function openings(){
    if(opening)return openingPage(schedule[opening-1]);
    return `<div class="rp-head"><h2>Openings</h2><span>16 trimless windows · 2 doors</span></div>
      <button data-project="openings" class="rp-back">Edit costs →</button>
      <div class="rp-chips"><button data-filter="" aria-pressed="${!filter}">All 18</button><button data-filter="check" aria-pressed="${filter==='check'}">Unchecked · ${18-checked()}</button><button data-filter="decide" aria-pressed="${filter==='decide'}">Changes & doors</button></div>
      ${schedule.filter(o=>!filter||(filter==='check'?!field(o).checked:o.old||o.choices)).map(scheduleRow).join('')||'<p>Every size has been checked.</p>'}
      <small>Approximate positions and sills · Verify sizes before ordering.</small>`;
  }
  function openingPage(o){
    const f=field(o),map=whichWall(o.id),name=viewName(o),source=o.id===16?'21′5″ × 29.5″':size(o);
    return `<div class="rp-head"><button class="rp-back" id="hm-schedule">← Schedule</button>
      <div class="rp-pager"><button data-opening="${o.id-1}" aria-label="Previous opening" ${o.id===1?'disabled':''}>‹</button>
      ${number(o.id)} / 18<button data-opening="${o.id+1}" aria-label="Next opening" ${o.id===18?'disabled':''}>›</button></div></div>
      <h2>${o.name}</h2><small>${o.id===17&&f.scheme===2?'Gliding':o.type} · ${name}${[9,10,12,13,14,15].includes(o.id)?' · '+([555,699,532].includes(map.wall)?'end wall':'side wall'):''}</small>
      ${o.id===16?'<p id="hm-size-check" class="rp-advice" '+(f.checked?'hidden':'')+'>Verify height · 21′5″ or 21½″?</p>':''}
      <div class="rp-chips"><button id="hm-before" aria-pressed="${existing}">Current${o.old?' · '+size({h:o.old[0],w:o.old[1]}):''}</button>
        <button id="hm-after" aria-pressed="${!existing}">Proposed${o.id<=16?' · Trimless':''}</button></div>
      ${o.choices?`<div class="rp-chips">${o.choices.map((label,n)=>`<button id="hm-scheme-${n}" data-scheme="${n}" aria-pressed="${!existing&&f.scheme===n}">${label}</button>`).join('')}</div>
      <label class="rp-check"><input id="hm-choice" type="checkbox" ${f.choice===f.scheme?'checked':''}> ${f.choice===f.scheme?'Chosen':'Mark as chosen'} · ${o.choices[f.scheme]}</label>
      ${f.choice!==null&&f.choice!==f.scheme?`<small>Current choice · ${o.choices[f.choice]}</small>`:''}`:''}
      <div id="hm-window-drawing"></div>
      <button class="rp-back" id="hm-look">Face opening in 3D ↗</button>
      ${map.room==='basement'?'<button class="rp-secondary rp-wide" id="hm-view-wells">See both window wells outside ↗</button>':''}
      <div class="rp-split"><label>Proposed height (in)<input id="hm-proposed-h" type="number" step="any" min="8" max="96" required value="${f.h}"></label>
        <label>Proposed width (in)<input id="hm-proposed-w" type="number" step="any" min="8" max="240" required value="${f.w}"></label></div>
      <small>As sent · ${source} &nbsp; <span id="hm-delta"></span></small>
      <label class="rp-check"><input id="hm-checked" type="checkbox" ${f.checked?'checked':''}> I’ve checked the height and width</label>
      ${groups.map(([label,a,b],i)=>[...a,...b].includes(o.id)?`<label class="rp-check"><input type="checkbox" data-swap="${i}" ${plan.swaps[i]?'checked':''}> Swap locations · ${label}</label>`:'').join('')}
      <label>Notes for this opening<textarea rows="2" id="hm-window-note" maxlength="700" placeholder="Finish, handling or question for the supplier…">${elText(f.note)}</textarea></label>
      <small>${map.room==='basement'?'Exterior view · ':''}Approximate sill and position</small>`;
  }
  function preview(){
    const o=schedule[opening-1],f=field(o);
    const [height,width]=currentSize(o);
    by('delta').textContent=[f.h-height,f.w-width].map((v,i)=>v?(v>0?'+':'')+v+'″ '+(i?'W':'H'):'').filter(Boolean).join(' · ');
    const result=model.previewOpening(openingRequest(o,existing));
    by('window-drawing').innerHTML=result?elevation(o,result):'<p class="rp-advice">The proposed size extends beyond this wall. The model shows the original opening. Check the measurements or try another wall.</p>';
  }
  function elevation(o,{w,h,kind},thumbnail=false){
    const scale=Math.min(250/w,94/h),W=w*scale,H=h*scale,L=(320-W)/2,T=(102-H)/2;
    const n=kind==='quad'?4:kind==='pair'||kind==='double'?2:kind==='triple'||kind==='pivot'?3:1;
    const glass='#d5e8e8',wood='#a3663b';
    let panels='';
    const x=i=>kind==='pivot'?[0,W*.19,W*.81,W][i]:W*i/n;
    for(let i=0;i<n;i++){
      const left=x(i),width=x(i+1)-left,solid=kind==='pivot'&&i===1;
      panels+=`<rect x="${left}" width="${width}" height="${H}" fill="${solid?wood:glass}" stroke="#264748" stroke-width="${!existing&&o.id<=16?1:2}"/>`;
      if(solid||kind==='double'){
        if(!solid)panels+=`<rect x="${left+2}" y="2" width="${Math.max(0,width-4)}" height="${H*.73}" stroke="${wood}" stroke-width="4" fill="none"/>`;
        const pull=left+(i===0||solid?width-6:6);
        panels+=`<path d="M${pull} ${H*.39}v${H*.23}" stroke="#432d19" stroke-width="2"/>`;
      }else if(kind==='swing'||kind==='pair'&&i===1&&o.id===7){
        panels+=`<path d="M${left+width} 0L${left} ${H/2}L${left+width} ${H}" stroke="#497779" stroke-dasharray="4 2" fill="none"/>`;
      }else if(o.id===17&&(n===4?i===1||i===2:i===0)){
        const dir=n===4&&i===1?-1:1;
        panels+=`<path transform="translate(${left+width/2} ${H/2}) scale(${dir} 1)" d="M${-width*.28} 0h${width*.56}l-4 -4m4 4l-4 4" fill="none" stroke="#305d60" stroke-width="1.6"/>`;
      }
    }
    if(thumbnail)return `<svg aria-hidden="true" viewBox="-5 -5 ${W+10} ${H+10}">${panels}</svg>`;
    return `<svg viewBox="0 0 340 132" aria-label="Opening elevation. ${h} inches high by ${w} inches wide" role="img">
      <g transform="translate(${L} ${T})">${panels}
      <path d="M0 ${H+6}v5m0 -2.5H${W}m0 -2.5v5M${W+6} 0h5m-2.5 0v${H}m-2.5 0h5" fill="none" stroke="#7c9692"/>
      <g fill="#355a56" font-size="11" font-weight="600" text-anchor="middle">
      <text x="${W/2}" y="${H+24}">${w}″ W</text><text transform="translate(${W+23},${H/2}) rotate(-90)">${h}″ H</text></g></g></svg>`;
  }
  function render(top=true){
    timeline.refresh(!root.hidden);
    for(const t of ['work','openings','budget'])by(t+'-tab').setAttribute('aria-pressed',String(tab===t));
    page.innerHTML=tab==='work'?work():tab==='budget'?budget():openings();
    page.querySelectorAll('canvas[data-sample]').forEach(tileSamples.sample);
    refreshEstimate();
    refreshSolar();
    if(tab==='budget')balance();
    if(top)panel.scrollTop=0;
  }
  function closeOpening(){
    syncOpenings();
    model.previewOpening(null);
  }
  function show(t,id=''){
    if(opening)closeOpening();
    const back=opening&&t==='openings';
    tab=t;active=id;opening=0;
    render();
    if(back)panel.scrollTop=scroll;
  }
  function toggle(open){
    if(open&&model.state.tool!=='explore')model.mode('explore');
    root.hidden=!open;
    panel.classList.toggle('rp-active',open);
    by('model-panel').hidden=open;
    for(const [id,on] of [['model-tab',!open],['renovate',open]]){
      by(id).setAttribute('aria-selected',String(on));
      by(id).tabIndex=on?0:-1;
    }
    if(open){render();if(opening)preview();}
    else {
      timeline.refresh(false);
      if(opening)closeOpening();
      upgrades.refresh();
      lastRoom=by('visit').value;
    }
    panel.scrollTop=0;
  }
  by('model-tab').onclick=()=>{if(!root.hidden)toggle(false);};
  let lastRoom='';
  const upgrades=roomUpgrades({by,model,rows,plan,saved,save,estimate,cash,render,roomView,bid,
    openingsFor,openingOptions,chooseOpening,syncOpenings,
    faceOpening(id){
      previewId=id;
      const o=schedule[id-1];
      model.faceOpening(openingRequest(o,!plan.enabled.openings||field(o).current));
    },
    openProject(id){show('work',id);toggle(true);}
  });
  const timeline=renovationTimeline({by,rows,upgrades,model,windowRequests});
  model.state.siding=!!plan.enabled.siding;
  by('upgrades').addEventListener('change',e=>{
    if(!e.target.hasAttribute('data-opening-picker'))return;
    previewId=+e.target.value;
    upgrades.refresh();
    by('upgrades').querySelector('[data-opening-picker]')?.focus({preventScroll:true});
  });
  syncOpenings();
  by('renovate').onclick=()=>{
    if(!root.hidden)return;
    if(lastRoom!==by('visit').value){tab='work';active='';opening=0;}
    toggle(true);
  };
  by('renovate').parentElement.onkeydown=e=>{
    if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
    e.preventDefault();
    const target=by((e.key==='End'||e.key!=='Home'&&root.hidden)?'renovate':'model-tab');
    target.click();target.focus();
  };

  for(const t of ['work','openings','budget'])by(t+'-tab').onclick=()=>show(t);
  page.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    const d=b.dataset;
    if(d.drawing!==undefined)enlargeDiagram(b);
    else if(b.id==='hm-compare-all')show('work','compare');
    else if(d.floor){
      const level=active==='upstairs'?'bedrooms':'main';
      if(model.state.level!==level||active==='upstairs'&&!upgrades.nearby(find(active)))roomView(level);
      upgrades.apply(active,d.floor==='existing'?null:d.floor);
      const expanded=[...page.querySelectorAll('.rp-guide-list')].map(el=>el.open);
      render(false);
      page.querySelectorAll('.rp-guide-list').forEach((el,i)=>el.open=expanded[i]);
    }
    else if(d.use)applyEstimate(d.use);
    else if(d.opening){
      if(!opening)scroll=tab==='openings'?panel.scrollTop:0;
      tab='openings';active='';
      opening=+d.opening;existing=false;render();preview();
    }else if(b.id==='hm-schedule')show('openings');
    else if(b.id==='hm-view-wells'){
      toggle(false);model.showYard('wells');
      if(innerWidth<=700)by('panel-toggle').click();
    }
    else if(d.filter!==undefined){filter=d.filter;render();}
    else if(b.id==='hm-look'){preview();if(innerWidth<=700)by('panel-toggle').click();}
    else if(b.id==='hm-before'||b.id==='hm-after'||d.scheme!==undefined){
      existing=b.id==='hm-before';
      const f=plan.windows[opening-1];
      if(d.scheme!==undefined&&f.scheme!==+d.scheme){f.scheme=+d.scheme;save();}
      render(false);preview();
    }else if(d.pvOption!==undefined){
      pvChoice=+d.pvOption;save();refreshGuide(true);
      diagrams('solar').forEach((svg,i)=>page.querySelector('[data-drawing="'+i+'"]').innerHTML=svg);
    }else if(d.system){
      model.showYard('service',{system:d.system});render(false);
    }else if(d.screen){
      model.showYard(active==='wrap'?'front':'lot',{privacy:d.screen!=='off',wrap:d.screen==='wrap'});
    }else if(b.id==='hm-use-plants'){
      const r=find(active),{amount}=plantingEstimate(r);
      if(amount!==null){r.price=amount;save();render(false);}
    }else if(d.project){
      const fromYard=!!model.state.outdoors;
      show('work',d.project);
      const {rooms}=find(active);
      if(rooms[0]!=='house'&&!upgrades.nearby(find(active))||fromYard&&rooms[0]==='house')roomView(rooms[0]);
    }else if(d.view){
      roomView(d.view);
      if(active==='flooring'){
        if(d.view==='main')by('3d').click();
        else by(['main/entry','main/powder'].includes(d.view)?'plan':'inside').click();
      }
      if(innerWidth<=700)by('panel-toggle').click();
    }else if(b.id==='hm-all-projects')show('work');
    else if(b.id==='hm-window-link'){filter='';show('openings');}
    else if(d.cap||b.id==='hm-fit'){
      if(d.cap)cap=+d.cap;
      fit();save();render(false);
    }
  };
  page.oninput=e=>{
    const input=e.target,d=input.dataset;
    if(d.pvCost!==undefined){
      if(input.validity.valid){plan.pv[+d.pvCost]=money(input.valueAsNumber);save();}
      refreshGuide(true);return;
    }
    if(input.type==='number'&&!input.validity.valid){
      if(by('bill'))page.querySelectorAll('[data-use]').forEach(b=>b.disabled=true);
      return;
    }
    if(d.step!==undefined){
      const steps=new Set(plan.steps[active]);
      if(input.checked)steps.add(+d.step);else steps.delete(+d.step);
      plan.steps[active]=[...steps];
      by('step-count').textContent=stepCount(active,page.querySelectorAll('[data-step]').length);
    }else if(d.qty!==undefined||d.rate!==undefined){
      const k=d.qty===undefined?'rate':'qty',line=estimate(active).lines[+d[k]];
      const edit=plan.edits[active][line.name]??={};
      edit[k]=money(input.valueAsNumber);
      refreshGuide();
    }else if(input.id==='hm-floor-area'||input.id==='hm-floor-waste'){
      plan[input.id==='hm-floor-area'?'area':'waste']=input.valueAsNumber;
      refreshGuide(true);
    }else if(input.id==='hm-wood-area'||input.id==='hm-wood-waste'){
      plan[input.id==='hm-wood-area'?'woodArea':'woodWaste']=input.value===''?null:input.valueAsNumber;
      refreshGuide(true);
    }
    else if(input.id==='hm-window-note')plan.windows[opening-1].note=input.value;
    else if(input.id==='hm-checked'){
      plan.windows[opening-1].checked=input.checked;
      if(opening===16)by('size-check').hidden=input.checked;
    }
    else if(input.id==='hm-choice'){const f=plan.windows[opening-1];f.choice=input.checked?f.scheme:null;render(false);preview();}
    else if(d.swap!==undefined){plan.swaps[+d.swap]=input.checked;render(false);preview();}
    else if(d.plant!==undefined){
      plan.plants[+d.plant]=input.value===''?null:money(input.valueAsNumber);refreshEstimate();refreshGuide(true);
    }
    else if(d.price){
      find(d.price).price=input.value===''?null:money(input.valueAsNumber);
      if(d.price==='fire'){plan.combinedFireQuote=false;by('combined-fire')?.remove();}
      if(d.price==='entry'){plan.combinedEntryQuote=false;by('combined-entry')?.remove();}
      if(d.price==='guest'){plan.combinedGuestQuote=false;by('combined-guest')?.remove();}
      if(d.price==='solar'){plan.pvPick=null;by('pv-saved').textContent='';}
      if(d.price==='openings')by('saved-bid').textContent=savedBidLabel();
    }
    else if(d.include)find(d.include).included=input.checked;
    else if(input.id==='hm-limit'||input.id==='hm-hold'){
      if(!input.value)return;
      if(input.id==='hm-limit')cap=money(+input.value);else reserve=money(+input.value);
    }else if(input.id==='hm-project-note')find(active).note=input.value;
    else if(input.id==='hm-rank')find(active).rank=+input.value;
    else if(input.id==='hm-progress'){
      const r=find(active);r.status=+input.value;
      if(r.status>=2)r.included=true;
      const cb=page.querySelector('[data-include]');cb.disabled=r.status>=2;cb.checked=r.included;
    }else return;
    if(tab==='budget')balance();
    save();
  };
  page.addEventListener('focusout',({target:t})=>{
    if(t.id==='hm-proposed-h'||t.id==='hm-proposed-w'){
      const key=t.id.at(-1),f=plan.windows[opening-1];
      if(!f)return;
      if(!t.validity.valid){t.value=f[key];by('plan-save').textContent='Size unchanged. Check the number of inches.';return;}
      if(f[key]!==+t.value){
        f[key]=+t.value;f.checked=by('checked').checked=false;
        if(opening===16)by('size-check').hidden=false;
        existing=false;by('before').setAttribute('aria-pressed','false');by('after').setAttribute('aria-pressed','true');
        save();preview();
      }
    }
    if(t.type==='number'&&(!t.validity.valid||!t.value)){
      if(t.id==='hm-floor-area')t.value=plan.area;
      if(t.id==='hm-floor-waste')t.value=plan.waste;
      if(t.id==='hm-wood-area')t.value=plan.woodArea??'';
      if(t.id==='hm-wood-waste')t.value=plan.woodWaste;
      for(const k of ['qty','rate'])if(t.dataset[k]!==undefined)t.value=estimate(active).lines[+t.dataset[k]][k];
      if(t.dataset.pvCost!==undefined)t.value=plan.pv[+t.dataset.pvCost];
      if(t.dataset.price)t.value=find(t.dataset.price).price??'';
      if(t.id==='hm-hold')t.value=reserve;
      if(t.id==='hm-limit')t.value=cap;
      refreshGuide();
    }
  });
  upgrades.refresh();
  new MutationObserver(()=>{
    upgrades.refresh();
    if(!root.hidden&&tab==='work'&&!active)render(false);
  }).observe(by('visit'),{childList:true});

  if(location.hash==='#renovations'){if(panel.hidden)by('panel-toggle').click();toggle(true);}
  if(location.hash==='#upstairs'){
    if(panel.hidden)by('panel-toggle').click();
    active='upstairs';toggle(true);
  }
  if(location.hash==='#flooring'){
    if(panel.hidden)by('panel-toggle').click();
    if(model.state.level!=='main')roomView('main');
    active='flooring';toggle(true);
  }
})();
