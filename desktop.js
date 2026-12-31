(() => {
  const el = id => document.getElementById('hm-' + id);
  const paths = {
    panel: 'M3 4h18v16H3zM9 4v16',
    fullscreen: 'M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5',
    shrink: 'M8 4v5H3m18 0h-5V4M3 15h5v5m8 0v-5h5',
    'rotate-ccw': 'M3 4v6h6M3 10a9 9 0 1 1 1 7',
    'rotate-cw': 'M21 4v6h-6m6 0a9 9 0 1 0-1 7',
    'zoom-out': 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10h6',
    'zoom-in': 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10h6m-3-3v6',
    explore: 'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10',
    'furniture-tool': 'M2 19V5m0 10h20v4M2 11h7a2 2 0 0 0-2-2H5m6 6V8h7a4 4 0 0 1 4 4v3'
  };
  const icon = key => '<svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="'+paths[key]+'"/></svg>';
  for (const i of document.querySelectorAll('[data-lucide]')) i.outerHTML=icon(i.dataset.lucide);
  for (const key of ['explore','furniture-tool']) el(key).insertAdjacentHTML('afterbegin',icon(key));
  for (const field of document.querySelectorAll('[data-tooltip]')) field.title=field.dataset.tooltip;
  const panel=el('panel'), toggle=el('panel-toggle'), expand=el('full');
  let press;
  panel.addEventListener('pointerdown',e=>{press=e;});
  panel.addEventListener('click',e=>{
    const button=e.target.closest('button'),selection=window.getSelection();
    const dragged=press&&Math.hypot(e.clientX-press.clientX,e.clientY-press.clientY)>3;
    press=null;
    if(e.detail&&dragged&&button&&!selection.isCollapsed&&selection.containsNode(button,true)){
      e.preventDefault();
      e.stopPropagation();
    }
  },true);
  const sheet=el('sheet-size'), header=sheet.parentElement;
  function togglePanel(show) {
    const focused=document.activeElement===sheet;
    panel.hidden=!show;
    if(show)header.append(sheet);
    else toggle.after(sheet);
    toggle.title=show?'Hide controls':'Show controls';
    for(const button of [toggle,sheet]){
      button.setAttribute('aria-expanded',String(show));
      button.setAttribute('aria-label',toggle.title);
    }
    if(focused)(sheet.offsetWidth?sheet:toggle).focus({preventScroll:true});
  }
  sheet.onclick=toggle.onclick=()=>togglePanel(panel.hidden);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&innerWidth<=700) togglePanel(false);
  });
  expand.title='Full screen';
  expand.hidden=!document.fullscreenEnabled;
  expand.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
  document.addEventListener('fullscreenchange',()=>{
    expand.innerHTML=icon(document.fullscreenElement?'shrink':'fullscreen');
    expand.title=document.fullscreenElement?'Exit full screen':'Full screen';
    expand.setAttribute('aria-label',expand.title);
  });
  const visit=el('visit'),search=el('search'),menu=el('places'),browse=el('browse');
  const previous=el('previous-place'),next=el('next-place');
  const yardViews=new Set(['outdoors/lot','outdoors/back','outdoors/front']);
  const parentPlaces={
    'bedrooms/closet3':'bedrooms/bedroom3','bedrooms/closet4':'bedrooms/bedroom4','bedrooms/walk-in':'bedrooms/primary-suite',
    'family/bonus-stairs':'family/family-room','bonus/bonus-stairs':'bonus'
  };
  function selectedPlace(){
    const parent=parentPlaces[visit.value];
    return parent?visit.querySelector('option[value="'+parent+'"]'):visit.selectedOptions[0];
  }
  let results=[],cursor=-1;
  const aliases={
    attic:'roof hvac furnace air handler ceiling vents registers ducts ductwork rafters insulation',
    'main/powder':'powder room guest bathroom half bath downstairs toilet',
    'main/garage':'ev charger electric vehicle charging parking backup battery storage enphase inverter',
    'outdoors/storage':'attached garage side shed battery enphase',
    'main/entry':'foyer front door built-in shoe bench coat hooks','main/dining':'dining room','main':'first floor 1st floor',
    'bedrooms':'second floor upstairs upper','bedrooms/bedroom3':'closet office murphy desk ps5','bedrooms/bedroom4':'office closet',
    'bedrooms/primary-suite':'master suite dressing closet wardrobe walk-in walk in',
    'bonus':'gym sewing crafts studio rack prx folding bench heavenly heat box infrared eco sauna','basement':'utility room workshop workbench mechanical furnace erv water heater solar inverter electrical panel',
    'outdoors/front':'driveway sliding front gate','outdoors/solar':'roof panels','outdoors/service':'heat pump air conditioners condensers',
    'outdoors/wells':'basement windows rear side family room well',
    'outdoors/side':'left slope garden path','outdoors/ramp':'right slope storage lean-to gate',
    'outdoors/shed':'bridge stone outbuilding'
  };
  function close(){
    menu.hidden=true;search.setAttribute('aria-expanded','false');
    search.removeAttribute('aria-activedescendant');
    search.value=selectedPlace()?.text||'';
    search.disabled=browse.disabled=previous.disabled=next.disabled=visit.disabled;
  }
  function mark(index,opening=false){
    results[cursor]?.classList.remove('highlight');
    cursor=index;
    const row=results[cursor];
    if(row){
      row.classList.add('highlight');row.scrollIntoView({block:opening?'start':'nearest',container:'nearest'});
      search.setAttribute('aria-activedescendant',row.id);
    }else search.removeAttribute('aria-activedescendant');
  }
  function places(term=''){
    const words=term.split(/\s+/);
    return Array.from(visit.options).filter(o=>{
      if(parentPlaces[o.value])return false;
      const detail=o.value.startsWith('outdoors/')&&!yardViews.has(o.value);
      if(!term)return !detail||o.selected;
      const keywords=[o.text,aliases[o.value],detail?'':o.value.replaceAll('-',' '),detail?'':o.parentElement.label].join(' ').toLowerCase();
      return words.every(word=>keywords.includes(word));
    });
  }
  function show(query=''){
    if(menu.hidden&&sheet.offsetWidth)panel.scrollTop=0;
    const term=query.trim().toLowerCase();
    menu.replaceChildren();results=[];cursor=-1;
    const selected=selectedPlace();
    let last='',section=menu;
    for(const o of places(term)){
      const group=o.parentElement.label||'';
      if(last!==group){
        section=document.createElement('div');
        section.setAttribute('role','group');section.setAttribute('aria-label',group);
        const title=document.createElement('small');title.textContent=group;title.setAttribute('aria-hidden','true');
        section.append(title);menu.append(section);last=group;
      }
      const item=document.createElement('div');
      item.setAttribute('role','option');item.setAttribute('aria-selected',String(o===selected));
      item.id='hm-place-'+o.index;item.dataset.place=o.value;item.textContent=o.text;
      section.append(item);results.push(item);
    }
    if(!results.length)menu.innerHTML='<p>No matches. Try a room or floor.</p>';
    menu.hidden=false;search.setAttribute('aria-expanded','true');menu.scrollTop=0;
    if(!term){
      mark(results.findIndex(row=>row.dataset.place===selected?.value),true);
    }else{
      const exact=results.findIndex(row=>row.textContent.toLowerCase()===term);
      const prefix=results.reduce((best,row,index)=>
        row.textContent.toLowerCase().startsWith(term)&&(best<0||row.textContent.length<results[best].textContent.length)?index:best,-1);
      mark(exact>=0?exact:prefix>=0?prefix:results.length?0:-1);
    }
  }
  function choose(value){
    if(!value||visit.disabled)return;
    visit.value=value;
    close();search.blur();visit.dispatchEvent(new Event('change'));
  }
  function step(direction){
    const options=places(),index=options.indexOf(selectedPlace());
    if(index<0)return;
    choose(options[(index+direction+options.length)%options.length].value);
  }
  previous.onclick=()=>step(-1);
  next.onclick=()=>step(1);
  search.onfocus=()=>{search.select();show();};
  search.onclick=()=>{if(menu.hidden)show();if(search.value===selectedPlace()?.text)search.select();};
  search.oninput=()=>show(search.value);
  search.onblur=close;
  browse.onmousedown=menu.onmousedown=e=>e.preventDefault();
  browse.onclick=()=>{
    if(!menu.hidden)close();
    else if(matchMedia('(pointer:coarse)').matches)show();
    else{search.focus();search.select();if(menu.hidden)show();}
  };
  document.addEventListener('pointerdown',e=>{
    if(!menu.hidden&&!el('finder').contains(e.target))close();
  });
  menu.onclick=e=>choose(e.target.closest('[data-place]')?.dataset.place);
  search.onkeydown=e=>{
    if(e.key==='Escape'){e.stopPropagation();close();search.select();return;}
    if(e.key==='Enter'&&!menu.hidden){e.preventDefault();choose((results[cursor]||results[0])?.dataset.place);return;}
    if(!['ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();
    if(menu.hidden)show();
    if(results.length)mark(e.key==='ArrowDown'?(cursor+1)%results.length:cursor<=0?results.length-1:cursor-1);
  };
  new MutationObserver(close).observe(visit,{childList:true});
})();
