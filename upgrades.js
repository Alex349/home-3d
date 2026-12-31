function roomUpgrades({by,model,rows,plan,saved,save,estimate,cash,openProject,render,roomView,openingsFor,openingOptions,chooseOpening,syncOpenings,faceOpening,bid}){
  const state=model.state,box=by('upgrades');
  const names={
    laundry:'Washer & dryer','laundry-storage':'Sink, cabinet & robot vacuum',
    kitchen:'Kitchen & bar',flooring:'Main floor tile',entry:'Entry & half bath',hood:'Range hood',
    bonus:'Gym & sewing studio',sauna:'Heavenly Heat BOX sauna',
    solar:'Garage solar',family:'Family room',privacy:'Rear & side hedge',
    wrap:'Front hedge',openings:'Windows & doors',checks:'Site inspections',heat:'Heating & hot water',
    'garage-roof':'Garage & bonus insulation',air:'Ventilation review',paint:'Bathroom paint',opener:'Garage opener'
  };
  const variants={
    kitchen:['layout',model.kitchens],primary:['suiteLayout',model.suites],
    flooring:['floorFinish',Object.fromEntries(Object.entries(mainFloors).slice(1))],
    upstairs:['upstairsFinish',woodFloors],
    hood:['hoodFinish',{steel:{name:'Brushed steel',color:'#b3b9b8'},black:{name:'Matte black',color:'#383935'}}],
    entry:['vanityFinish',{sage:{name:'Sage floating vanity',color:'#768b74'},walnut:{name:'Walnut floating vanity',color:'#72482e'}}],
    entryBench:['entryBench',{on:{name:'Built-in entry bench'}}],
    family:['familyCarpet',{oat:{name:'Oat wool',color:'#e9d7bc'},moss:{name:'Moss wool',color:'#698464'}}],
    fire:['stoveFinish',stoveFinishes],
    'oak-wall':['livingLayout',{oak:{name:'Oak panels & open shelves'}}],
    bonus:['bonusLayout',{studio:{name:'Cork, rack & sewing desk'}}],
    sauna:['sauna',{on:{name:'Infrared sauna'}}],
    laundry:['laundryLayout',{ge:{name:'GE Profile · vented'},lg:{name:'LG tower · ventless'}}],
    'laundry-storage':['laundryStorage',{on:{name:'Utility sink · 18″ cabinet'}}],
    removeChute:['removeChute',{on:{name:'Remove laundry chute'}}],
    heat:['system',{water:{name:'Air-to-water + tank'},split:{name:'Two ducted heat pumps'}}],
    soffits:['soffits',{on:{name:'Vented soffits'}}],
    ridgeVent:['ridgeVent',{on:{name:'Ridge vents'}}],
    atticErv:['atticErv',{on:{name:'Attic ERV'}}],
    solar:['solar',{on:{name:outdoorSite.solarSize(state.panels)}}],
    privacy:['privacy',{on:{name:'Rear & sides'}}],wrap:['wrap',{on:{name:'Front extension'}}],
    gate:['gate',{closed:{name:'Closed'},open:{name:'Open'}}],
    erv:['erv',{on:{name:'Broan B130E65RT'}}]
  };
  const hedgeViews=['outdoors/lot','outdoors/front','outdoors/back','outdoors/side','outdoors/ramp'];
  const extras={
    primary:['bedrooms/primary','bedrooms/primary-bath','bedrooms/walk-in'],
    removeChute:['bedrooms/primary-suite'],
    fans:['bedrooms/bedroom2','bedrooms/bedroom3','bedrooms/bedroom4'],
    guest:['bedrooms/hall','bedrooms/bedroom2','bedrooms/bedroom3','bedrooms/bedroom4','bedrooms/closet3','bedrooms/closet4'],
    bonus:['bonus/bonus-room','bonus/bonus-stairs','family/bonus-stairs'],
    sauna:['bonus/bonus-room'],
    'garage-roof':['bonus/bonus-room','outdoors/solar'],family:['family/family-room'],
    soffits:['outdoors/lot','outdoors/front','outdoors/back'],ridgeVent:['outdoors/lot','outdoors/front','outdoors/back'],
    attic:['bedrooms'],atticErv:['bedrooms'],heat:['basement','attic'],air:['main/kitchen','basement'],
    solar:['main/garage'],privacy:hedgeViews,wrap:hedgeViews,
    exterior:['outdoors/patio','outdoors/front','outdoors/solar','outdoors/shed']
  };
  plan.basis=saved?.basis==='hired'?'hired':'diy';
  plan.projectBasis={};
  plan.enabled={};plan.preferred={};
  for(const {id} of rows){
    const method=saved?.projectBasis?.[id];
    if(method==='hired'||method==='diy')plan.projectBasis[id]=method;
    if(!variants[id])plan.enabled[id]=saved?.enabled?.[id]===true;
    else{
      const v=saved?.preferred?.[id];
      if(Object.hasOwn(variants[id][1],v))plan.preferred[id]=v;
    }
  }
  let expanded='',selectedOnly=false,workSelected=false,location='';
  function nearby(r){
    const here=by('visit').value;
    if(here==='house')return false;
    if(r.id==='upstairs')return here==='bedrooms'||here==='bedrooms/primary-suite'||
      model.plans.bedrooms.rooms.some(room=>room.finish==='carpet'&&here==='bedrooms/'+room.id);
    if(r.id==='openings')return openingsFor(here).length>0;
    if(here==='outdoors/lot'&&r.rooms[0].startsWith('outdoors/'))return true;
    return [...r.rooms,...(extras[r.id]||[])].some(place=>place===here||place.startsWith(here+'/'));
  }
  const on=id=>{
    if(!variants[id])return !!plan.enabled[id];
    if(id==='laundry-storage')return state.laundryLayout!=='existing'&&state.laundryStorage;
    if(id==='erv')return state.erv.show;
    const v=state[variants[id][0]];
    return typeof v==='boolean'?v:v!=='existing'&&v!=='gas';
  };
  function choice(id){
    if(!variants[id])return;
    const [key,options]=variants[id];
    return on(id)&&Object.hasOwn(options,state[key])?state[key]:plan.preferred[id]||Object.keys(options)[0];
  }
  const quote=id=>id==='openings'&&bid();
  const basis=id=>plan.projectBasis[id]??plan.basis;
  const total=(id,v,finish)=>quote(id)?.total??estimate(id,v,finish).sums[basis(id)];
  const amount=n=>cash(Math.round(n));
  const price=(id,v)=>amount(total(id,v));
  const title=r=>names[r.id]||r.name;
  const switchFor=r=>`<button type="button" role="switch" aria-checked="${on(r.id)}" aria-label="${title(r)}" data-up="${r.id}"></button>`;
  function summary(work=false){
    const filtered=work?workSelected:selectedOnly;
    const selected=rows.filter(r=>on(r.id));
    const all=['diy','hired'].find(k=>rows.every(r=>basis(r.id)===k));
    const sum=selected.reduce((n,r)=>n+Math.round(total(r.id)*100),0)/100;
    return `<div class="up-total">
      <button type="button" data-selected aria-pressed="${filtered}" title="${filtered?'Show all projects':'Review selected projects'}"><span>${selected.length} selected · ${filtered?'show all':all?'house estimate':'mixed labour'}</span>
        <b id="${work?'hm-work-total':'hm-selected-total'}" aria-live="polite">${amount(sum)}</b><span aria-hidden="true"> ${filtered?'↑':'↗'}</span></button>
      <div role="group" aria-label="Set labour for all projects">${['diy','hired'].map(k=>`<button data-basis="${k}" aria-pressed="${all===k}">${k==='diy'?'All DIY':'All hired'}</button>`).join('')}</div>
    </div>`;
  }
  function config(r,full=false){
    const {id}=r,v=choice(id),enabled=on(id);
    const focus=r.rooms[0];
    const options=variants[id]?.[1],kitchen=id==='kitchen';
    const hint=({openings:bid()?'Front door excluded.':'',wrap:'Includes the rear and side hedge.'})[id];
    function choices(group,items,current){
      if(group==='gate')return `<div class="up-picks up-heights" role="group" aria-label="Gate position">
        ${Object.entries(items).map(([key,item])=>`<button data-choice="gate" data-value="${key}" aria-pressed="${enabled&&current===key}">${item.name}</button>`).join('')}
      </div>${enabled&&!full&&focus===location?'<button class="up-link" data-street>View from street ↗</button>':''}`;
      return `<div class="up-picks">${Object.entries(items).map(([value,item])=>{
        const selected=enabled&&current===value;
        const cost=group==='dekton'?total(id,v,value):total(id,value);
        const diff=Math.round(cost)-Math.round(total(id,v));
        const display=group==='dekton'&&enabled?(selected?'Selected':diff===0?'Same cost':(diff>0?'+':'−')+amount(Math.abs(diff))):amount(cost);
        const sample=group==='flooring'||group==='upstairs'?`<canvas data-sample="${value}" width="112" height="84"></canvas>`:
          item.color?`<i style="background:${item.color}"></i>`:'';
        return `<button data-choice="${group}" data-value="${value}" aria-pressed="${selected}">
          ${sample}<span>${item.name}${group==='upstairs'?`<small>${woodLabel(item)}</small>`:''}</span><b>${display}</b></button>`;
      }).join('')}</div>`;
    }
    function addOn(key,tag,label,detail){
      const control='hm-'+tag+'-'+(full?'project':'model');
      const other=estimate(id,v,undefined,{[key]:!state[key]});
      const extra=Math.abs(total(id,v)-other.sums[basis(id)]);
      return `<div class="up-enable up-add-on">
        <label for="${control}">${label}<small>${detail}</small></label>
        <span>+${amount(extra)}</span>
        <button type="button" id="${control}" role="switch" aria-checked="${!!state[key]}" data-choice="${key}"></button>
      </div>`;
    }
    const editable=options&&Object.keys(options).length>1&&!(full&&['flooring','upstairs','heat'].includes(id));
    return `<div class="up-config">
      ${full?`<div class="up-enable"><b>${variants[id]||id==='openings'?'3D preview':'Include in comparison'}</b>${quote(id)?`<span>${price(id)} · Fixed quote</span>`:''}${switchFor(r)}</div>`:''}
      ${id==='openings'&&!full?openingOptions(location):''}
      ${editable&&kitchen?'<div class="up-kicker">Layout · project total</div>':''}
      ${editable?choices(id,options,v):''}
      ${id==='entry'?addOn('wallHungToilet','toilet','Wall-hung toilet','Concealed tank'):''}
      ${id==='bonus'?addOn('prxBench','bench','PRx folding bench','Profile Flat · 63″ reach'):''}
      ${!full&&enabled&&(id==='privacy'||id==='wrap')?`<div class="up-planting">
        <div class="up-picks up-heights" role="group" aria-label="Hedge height">
          <button data-choice="grown" data-value="new" aria-pressed="${!state.grown}">New · 5 ft</button>
          <button data-choice="grown" data-value="grown" aria-pressed="${state.grown}">Grown</button>
        </div>
        <label>Plant spacing
          <select class="form-select" id="hm-spacing">${[3,3.5,4].map(n=>`<option value="${n}" ${n===state.spacing?'selected':''}>${n} ft</option>`).join('')}</select>
        </label>
        <div class="site-key" aria-live="polite">${outdoorSite.counts(state)}</div>
      </div>`:''}
      ${id==='solar'&&!full&&enabled?'<p>AIKO Z series · 500 W · Check ridge and vent clearance</p>':''}
      ${id==='fire'?`<div class="up-picks up-heights" role="group" aria-label="Stove glass height above floor">
        ${Object.entries(stoveHeights).map(([key,height])=>`<button data-choice="stoveHeight" data-value="${key}" aria-pressed="${state.stoveHeight===key}">${key==='low'?'Low':'Raised'} · ${height}″</button>`).join('')}
      </div>`:''}
      ${id==='fire'&&enabled?'<button type="button" class="up-link" data-stove>Stove close-up ↗</button>':''}
      ${kitchen?`<div class="up-kicker">Dekton · counters &amp; bar${enabled?' · change':' · total'}</div>${choices('dekton',dektonFinishes,state.dekton)}
        <p>${model.kitchens[v].surface} ft² including cuts · <a href="https://www.cosentino.com/usa/colors/dekton/${state.dekton}/" target="_blank" rel="noopener">${dektonFinishes[state.dekton].name} sample ↗</a></p>`:''}
      ${hint&&(!full||editable)?`<p>${hint}</p>`:''}
      ${!full?`<div class="up-breakdown">${explain(id)}</div>
        ${options&&focus!==location?`<button class="up-link" data-jump="${focus}">Focus in 3D ↗</button>`:''}
        <button data-edit="${id}" class="up-link">Steps, materials &amp; costs →</button>`:''}
    </div>`;
  }
  function explain(id){
    if(quote(id))return `<span>Retail<b>${cash(bid().retail)}</b></span><span>Discount<b>−${cash(bid().discount)}</b></span>`;
    const {sums}=estimate(id);
    return `<span>Materials &amp; fees<b>${amount(sums.materials)}</b></span><span>Specialist labour<b>${amount(sums.trades)}</b></span>
      ${sums.labour?`<div class="up-picks up-heights" role="group" aria-label="Project labour estimate">
        ${['diy','hired'].map(k=>`<button data-for-project="${id}" data-basis="${k}" aria-pressed="${basis(id)===k}">${k==='diy'?'DIY':'Hired'}<b>${amount(sums[k])}</b></button>`).join('')}
      </div>`:''}`;
  }
  function row(r){
    const {id}=r,open=expanded===id;
    return `<div class="up-row"><div class="up-head"><button type="button" data-options="${id}" aria-expanded="${open}">
      <span class="rp-project-name">${r.icon}${title(r)}</span><b>${price(id)}</b></button>${switchFor(r)}</div>
      ${open?config(r):''}</div>`;
  }

  function refresh(){
    const here=by('visit').value;
    if(here!==location){
      location=here;expanded='';selectedOnly=false;
      if(by('planner').hidden)by('panel').scrollTop=0;
    }
    box.hidden=state.tool!=='explore'||by('visit').disabled;
    if(box.hidden)return;
    const whole=here==='house';
    const list=rows.filter(selectedOnly?r=>on(r.id):nearby);
    const priority=r=>{
      if(['privacy','wrap','gate'].includes(r.id)&&hedgeViews.includes(here))return 0;
      return r.id==='openings'?2:!variants[r.id]?9:r.id==='flooring'&&here!=='main'?3:r.id==='hood'?2:r.rooms[0]===here?0:1;
    };
    list.sort((a,b)=>priority(a)-priority(b));
    const shortcuts=[['main/kitchen','Kitchen'],['bedrooms/primary-suite','Primary suite'],['main/living','Living room'],['family','Family room'],['bonus','Bonus room'],['basement','Basement']];
    const quick=`<div class="up-shortcuts">${shortcuts.map(([id,name])=>`<button data-jump="${id}">${name}</button>`).join('')}</div>`;
    box.innerHTML=summary()+
      (whole&&!selectedOnly?quick:list.length?list.map(row).join(''):'<p class="up-empty">'+(selectedOnly?'Switch on a project to compare costs.':'No projects here. Choose another room or browse all projects.')+'</p>');
    box.querySelectorAll('canvas[data-sample]').forEach(tileSamples.sample);
  }
  function designChange(id,value){
    const changes={};
    if(id==='siding')changes.siding=!!value;
    else if(variants[id]){
      if(id==='erv')changes.erv={...state.erv,show:!!value,trace:0,view:'overview'};
      else if(['solar','sauna','entryBench','soffits','ridgeVent','atticErv','removeChute'].includes(id))changes[id]=!!value;
      else if(id==='laundry-storage'){
        changes.laundryStorage=!!value;
        if(value&&!on('laundry'))changes.laundryLayout=choice('laundry');
      }else if(id==='privacy'||id==='wrap'){
        changes[id]=!!value;
        if(id==='wrap'&&value)changes.privacy=true;
      }else changes[variants[id][0]]=value||(id==='heat'?'gas':'existing');
    }
    return changes;
  }
  function apply(id,value,extra){
    if(variants[id]){
      plan.preferred[id]=value||choice(id);
      model.previewDesign({...designChange(id,value),...extra});
    }else{
      plan.enabled[id]=!!value;
      if(id==='siding')model.previewDesign(designChange(id,value));
      if(id==='openings')syncOpenings();
    }
    save();
  }
  function handle(e){
    const b=e.target.closest('button');
    if(!b)return;
    const d=b.dataset;
    if(d.jump)return roomView(d.jump);
    if('street' in d)return by('inside').click();
    if('stove' in d){
      if(innerWidth<=700)by('panel-toggle').click();
      return model.viewStove();
    }
    if(d.edit)return openProject(d.edit);
    if(d.options)expanded=expanded===d.options?'':d.options;
    else if(d.faceOpening){
      faceOpening(+d.faceOpening);
      const here=by('visit').value;
      if(here!==location)by('panel').scrollTop=0;
      location=here;
      selectedOnly=false;
      expanded='openings';
    }
    else if('selected' in d){
      if(e.currentTarget===box){selectedOnly=!selectedOnly;expanded='';}
      else workSelected=!workSelected;
    }
    else if(d.basis){
      if(d.forProject)plan.projectBasis[d.forProject]=d.basis;
      else {plan.basis=d.basis;plan.projectBasis={};}
      save();
    }
    else if(d.up){
      if(d.up==='gate'&&e.currentTarget===box)expanded=on('gate')?'':'gate';
      apply(d.up,on(d.up)?null:choice(d.up)??true);
    }
    else if(d.choice==='grown')model.previewDesign({grown:d.value==='grown'});
    else if(d.choice==='openings')chooseOpening(+d.window,d.value);
    else if(d.choice==='dekton')apply('kitchen',choice('kitchen'),{dekton:d.value});
    else if(d.choice==='stoveHeight')apply('fire',choice('fire'),{stoveHeight:d.value});
    else if(d.choice==='wallHungToilet')apply('entry',choice('entry'),{wallHungToilet:!state.wallHungToilet});
    else if(d.choice==='prxBench')apply('bonus','studio',{prxBench:!state.prxBench});
    else if(d.choice)apply(d.choice,d.value);
    else return;
    const parent=e.currentTarget;
    if(parent===box){
      refresh();
      if(d.options==='openings'||d.faceOpening)queueMicrotask(()=>box.querySelector('.up-openings')?.scrollIntoView({block:'nearest'}));
    }
    else {
      const expanded=[...parent.querySelectorAll('details')].map(el=>el.open);
      render(false);
      parent.querySelectorAll('details').forEach((el,i)=>el.open=!!expanded[i]);
    }
    if(e.detail===0)queueMicrotask(()=>{
      const restored=[...parent.querySelectorAll('button')].find(n=>Object.keys(d).every(k=>n.dataset[k]===d[k]));
      restored?.focus({preventScroll:true});
    });
  }
  box.addEventListener('click',handle);
  box.addEventListener('change',e=>{
    if(e.target.id==='hm-spacing')model.previewDesign({spacing:+e.target.value});
  });
  by('plan-page').addEventListener('click',handle);
  return {refresh,nearby,choice,config,switchFor,basis,price,summary,on,apply,title,designChange,get workSelected(){return workSelected;}};
}
