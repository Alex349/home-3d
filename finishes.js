function createFinishes(T,renderer,redraw,status){
  const maps=new Map(), loader=new T.TextureLoader();
  const anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  const replaces=new Set(['wood','woodTrim','carpet','linen','tile','brick','siding','cedar','concrete','blockWall','countertop',
    'bathFloor','vinyl','whiteTile','pinkTile','pegboard']);
  function repeat(map,width,height,color){
    map.wrapS=map.wrapT=T.RepeatWrapping;
    map.repeat.set(1/width,1/height);
    map.anisotropy=anisotropy;
    if(color)map.colorSpace=T.SRGBColorSpace;
    return map;
  }
  function image(name,kind,width,height){
    const id=name+'_'+kind, key=[id,width,height].join('/');
    if(!maps.has(key)){
      const texture=loader.load(finishMaps[id],redraw,undefined,()=>{
        maps.delete(key);
        status('Could not load '+name+'. Reload Home 3D to retry.');
      });
      maps.set(key,repeat(texture,width,height,kind==='diff'));
    }
    return maps.get(key);
  }
  function surface(mat,name,width,height,relief,roughness){
    mat.map=image(name,'diff',width,height);
    mat.normalMap=image(name,'nor_gl',width,height);
    mat.normalScale.setScalar(relief);
    mat.bumpMap=null;
    mat.roughness=roughness;
    if(finishMaps[name+'_rough'])mat.roughnessMap=image(name,'rough',width,height);
    mat.color.set(0xffffff);
  }
  function canvas(width,height){
    const sheet=document.createElement('canvas');
    sheet.width=width;sheet.height=height;
    return sheet.getContext('2d');
  }
  let sky;
  function daylight(){
    if(sky)return sky;
    const c=canvas(512,256),grad=c.createLinearGradient(0,0,0,256);
    for(const [p,tone] of [[0,'#f7faff'],[.37,'#c8d5e0'],[.5,'#736861'],[.67,'#918473'],[1,'#cdc4ae']])grad.addColorStop(p,tone);
    c.fillStyle=grad;c.fillRect(0,0,512,256);c.fillStyle='#fffcf3';
    for(const x of [63,260,430])for(let j=0;j<3;j++)c.fillRect(x+j*17,75,15,70);
    sky=new T.CanvasTexture(c.canvas);sky.mapping=T.EquirectangularReflectionMapping;sky.colorSpace=T.SRGBColorSpace;
    return sky;
  }
  function seededNoise(){
    let seed=75041;
    return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  }
  function cedar(){
    if(maps.has('shakes'))return maps.get('shakes');
    const rng=seededNoise(),w=2048,h=1024,step=h/11,c=canvas(w,h);
    c.fillStyle='#43372f';c.fillRect(0,0,w,h);
    const rows=Array.from({length:11},()=>{
      const boards=[];
      for(let x=0;x<w;){
        const size=Math.min(w-x,w-x<175?w-x:56+Math.floor(rng()*86));
        boards.push({x,size,drop:rng()*19,tone:Math.round(112+rng()*50),seed:rng()});
        x+=size;
      }
      return {boards,phase:Math.floor(rng()*230)};
    });
    for(let row=11;row>=0;row--){
      const {boards,phase}=rows[row%11];
      for(const board of boards){
        const x=board.x-phase,y=Math.round(row*step),b=board.size-2,s=board.tone;
        const bottom=Math.round(y+step+board.drop),rise=bottom-y;
        const grad=c.createLinearGradient(0,0,0,rise);
        const color=n=>'rgb('+(n+11)+','+n+','+(n-6)+')';
        grad.addColorStop(0,color(s-64));grad.addColorStop(.38,color(s-12));
        grad.addColorStop(.95,color(s));grad.addColorStop(1,color(s+14));
        c.save();c.translate(x,y);
        const slivers=Array.from({length:Math.floor(b*.83)},()=>[rng()*b,1+rng()*2,'rgba('+(rng()>.45?'58,37,25,':'239,228,219,')+(rng()*.22)+')',rise*rng()]);
        for(const offset of x<0?[0,w]:[0]){
          c.fillStyle='#342c29';c.fillRect(offset,0,b+2,rise+6);
          c.fillStyle=grad;c.fillRect(offset,0,b,rise);
          for(const [sx,thick,ink,sy] of slivers){
            c.fillStyle=ink;c.fillRect(offset+sx,sy,thick,rise-sy);
          }
          c.fillStyle='#312b2799';c.fillRect(offset+board.seed*b,.77*rise,1,.23*rise);
          c.fillStyle='#fff3dc55';c.fillRect(offset,0,1,rise);
        }
        c.restore();
      }
    }
    const map=repeat(new T.CanvasTexture(c.canvas),16,8,true);maps.set('shakes',map);
    return map;
  }
  function tileMap(name){
    if(maps.has(name))return maps.get(name);
    const vinyl=name==='vinyl',wall=name==='whiteTile'||name==='pinkTile';
    const c=canvas(1024,1024),rng=seededNoise();
    c.fillStyle=wall?'#eeeae0':vinyl?'#bab6a9':'#a59a89';c.fillRect(0,0,1024,1024);
    for(let x=0;x<1024;x+=128)for(let y=0;y<1024;y+=128){
      const t=Math.round((wall?205:220)+rng()*(wall?8:16));
      c.fillStyle='rgb('+(t+6)+','+t+','+(t-(wall?6:10))+')';
      if(vinyl)c.fillRect(x,y,127,127);
      else{
        const gap=wall?2:1,side=128-2*gap;
        c.fillRect(x+gap,y+gap,side,side);
        c.fillStyle='#fffef8';c.fillRect(x+gap,y+gap,side,1);c.fillRect(x+gap,y+gap,1,side);
        c.fillStyle='#77645455';c.fillRect(x+gap,y+gap+side-1,side,1);c.fillRect(x+gap+side-1,y+gap,1,side);
      }
      if(wall)continue;
      if(vinyl||name==='bathFloor'){
        c.fillStyle=vinyl?'#6a5a4744':'#92714728';
        for(let i=0;i<750;i++)c.fillRect(x+2+rng()*122,y+2+rng()*122,1+rng()*1.6,1);
      }
      for(let n=0;n<38;n++){
        const a=x+20+88*rng(),b=y+20+88*rng();
        const g=c.createRadialGradient(a,b,0,a,b,18*rng()+1);
        g.addColorStop(0,rng()>.55?'#fff8eb32':'#9a7b5710');g.addColorStop(1,'#cfba9600');
        c.fillStyle=g;c.fillRect(a-20,b-20,40,40);
      }
    }
    const feet=name==='limestone'?18:wall?2.88:8;
    const map=repeat(new T.CanvasTexture(c.canvas),feet,feet,true);
    maps.set(name,map);return map;
  }
  function pegboard(){
    if(maps.has('pegboard'))return maps.get('pegboard');
    const c=canvas(512,512);
    c.fillStyle='#fafaf7';c.fillRect(0,0,512,512);
    for(let x=16;x<512;x+=32)for(let y=16;y<512;y+=32){
      c.beginPath();c.arc(x,y,4,0,Math.PI*2);
      c.fillStyle='#393430';c.fill();
      c.lineWidth=1.2;c.strokeStyle='#acaba6';c.stroke();
    }
    const map=repeat(new T.CanvasTexture(c.canvas),16/12,16/12,true);
    maps.set('pegboard',map);return map;
  }
  function floorShading(level){
    const id='floor-'+level;
    if(!maps.has(id)){
      const map=new T.CanvasTexture(canvas(768,768).canvas);
      map.repeat.set(1/64,1/64);map.offset.set(10/64,54/64);
      maps.set(id,map);
    }
    const map=maps.get(id),c=map.image.getContext('2d');
    c.setTransform(1,0,0,1,0,0);c.fillStyle='white';c.fillRect(0,0,768,768);
    c.setTransform(12,0,0,12,120,120);c.lineCap='round';
    map.needsUpdate=true;
    function edge(a,b,thick){
      c.beginPath();c.moveTo(a.x,a.z);c.lineTo(b.x,b.z);
      for(const [d,opacity] of [[2,.07],[1.35,.08],[.85,.10],[.5,.16],[.27,.23],[.12,.29]]){
        c.strokeStyle='rgba(0,0,0,'+opacity+')';c.lineWidth=thick+d;c.stroke();
      }
    }
    return {map,edge};
  }
  function edges(key,vertical){
    if(!maps.has(key)){
      const c=canvas(128,128);
      c.fillStyle='white';c.fillRect(0,0,128,128);
      for(let axis=0;axis<(vertical?1:2);axis++){
        const g=c.createLinearGradient(0,0,0,128);
        for(const [pos,shade]of [[0,.55],[.03,.28],[.11,.10],[.28,0],[.74,0],[.96,.13],[1,.35]]){
          g.addColorStop(pos,'rgba(0,0,0,'+shade+')');
        }
        c.fillStyle=g;c.fillRect(0,0,128,128);c.translate(128,0);c.rotate(Math.PI/2);
      }
      if(!vertical){
        c.globalCompositeOperation='destination-out';
        for(let i=0;i<15;i++){
          c.strokeStyle='rgba(0,0,0,'+(1-i/15)+')';c.lineWidth=2;c.strokeRect(i,i,128-i*2,128-i*2);
        }
      }
      maps.set(key,repeat(new T.CanvasTexture(c.canvas),vertical?8:1,vertical?8:1,false));
    }
    return maps.get(key);
  }
  function cork(){
    if(maps.has('cork'))return maps.get('cork');
    const c=canvas(1536,1024),rng=seededNoise();
    c.fillStyle='#cc9965';c.fillRect(0,0,1536,1024);
    for(const [count,size,opacity] of [[3300,44,.08],[36000,9,.22],[118000,3,.47]]){
      c.globalAlpha=opacity;
      const colors=['#623619','#925324','#a66738','#ca9057','#e7b978','#ffda9e','#ffe0af'];
      for(const shade of colors){
        c.fillStyle=shade;
        for(let i=0;i<count/colors.length;i++){
          const x=rng()*1536,y=rng()*1024,w=.65+size*rng(),h=w*(.26+rng());
          if(size===3){c.fillRect(x,y,w,h);continue;}
          c.beginPath();c.moveTo(x,y);
          c.lineTo(x+w*.6,y-h*rng());c.lineTo(x+w,y+.2*h);
          c.lineTo(x+w*rng(),y+h);c.closePath();c.fill();
        }
      }
    }
    c.globalAlpha=1;
    for(let row=0;row<6;row++)for(let col=-1;col<3;col++){
      const x=512*col+[0,175,335][row%3],y=Math.round(row*1024/6);
      c.fillStyle='rgba(84,41,12,'+(rng()*.085)+')';c.fillRect(x,y,512,171);
      c.fillStyle='#774a2c88';c.fillRect(x,y,512,1);c.fillRect(x,y,1,171);
      c.fillStyle='#ffe1a977';c.fillRect(x,y+1,512,1);c.fillRect(x+1,y,1,171);
    }
    const map=repeat(new T.CanvasTexture(c.canvas),9,6,true);
    maps.set('cork',map);return map;
  }
  function apply(m,scene,ambient,sun,fill,photos){
    m.cork=m.carpet.clone();m.cork.name='cork';
    if(!photos){
      scene.environment=null;sun.color.set(0xffffff);fill.color.set(0xffffff);
      return;
    }
    scene.environment=daylight();
    m.cork.map=cork();m.cork.bumpMap=m.cork.map;m.cork.bumpScale=.009;
    m.cork.color.set('#ffefdf');m.cork.roughness=.72;
    ambient.color.set('#fffcf7');ambient.groundColor.set('#e1d8cb');
    ambient.intensity=1.44;sun.color.set('#fff4e6');sun.intensity=1.42;
    fill.color.set('#e2f0ff');fill.intensity=.76;
    for(const [name,mat] of Object.entries(m)){
      if(!mat.isMeshStandardMaterial)continue;
      mat.name=name;mat.envMapIntensity=.19;
    }
    surface(m.wood,'oak_veneer_01',3.3,5.4,.5,.88);
    surface(m.sideDoor,'oak_veneer_01',3.3,6.8,.48,.58);
    m.wood.color.set('#d1b09b');
    for(const name of ['upperDoor','shortDoor','baseDoor','drawerBank','sinkBase','dressingUpper','dressingDrawers','vanityBay'])m[name].map=m.wood.map;
    m.oakPanel=m.wood.clone();m.oakPanel.color.multiplyScalar(.78);
    m.oakRail=m.wood.clone();
    surface(m.oakRail,'red_oak_veneer',5,2.7,.45,.46);
    m.oakRail.roughnessMap=null;m.oakRail.color.set('#a87856');
    for(const name of ['woodTrim','worktop','joist','darkTrim']){
      surface(m[name],'red_oak_veneer',5,2.7,.52,.49);
      m[name].color.set({woodTrim:'#926142',darkTrim:'#5e3e2d',worktop:'#d09869',joist:'#edc493'}[name]);
    }
    surface(m.siding,'wood_planks_grey',5.6,8,.76,1);
    m.siding.color.setRGB(5.2,4.1,3.5);
    surface(m.brick,'red_brick_03',3.48,3.12,.95,1);
    m.brick.color.setRGB(1.68,1.4,1.19);
    m.cedar.map=cedar();m.cedar.bumpMap=m.cedar.map;m.cedar.bumpScale=.048;m.cedar.roughness=.9;
    surface(m.carpet,'poly_wool_herringbone',2.2,2.2,.72,1);
    m.carpet.color.setRGB(2.77,2.58,2.42);
    m.linen.map=image('white_stucco','diff',3,3);
    m.linen.normalMap=image('rough_linen','nor_gl',1.6,1.6);
    m.linen.normalScale.setScalar(.84);m.linen.roughness=.94;
    m.linen.color.setRGB(1.29,1.27,1.24);
    surface(m.blanket,'poly_wool_herringbone',3,3,.78,1);
    m.blanket.color.setRGB(.81,1.58,1.56);
    m.fold=m.blanket.clone();m.fold.color.multiplyScalar(1.44);
    m.contact=new T.MeshBasicMaterial({map:edges('contact',false),color:0x362616,transparent:true,opacity:.22,depthWrite:false});
    for(const name of ['paintWarm','paintKitchen','paintWhite','primaryPaint','wall','ceiling','shopGreen','garagePanel','garageDoor','entryRed']){
      const mat=m[name];
      mat.map=image('white_stucco','diff',6,6);
      mat.color.multiplyScalar(1.49);
      if(mat.isMeshStandardMaterial){
        mat.normalMap=image('white_stucco','nor_gl',6,6);
        mat.normalScale.setScalar(.11);mat.roughness=.87;
      }
    }
    surface(m.concrete,'painted_plaster_wall',9,9,.46,1);
    m.concrete.color.setRGB(1.13,1.21,1.24);
    m.blockWall.normalMap=image('white_stucco','nor_gl',6,6);m.blockWall.normalScale.setScalar(.42);
    for(const name of ['paintWarm','paintKitchen','paintWhite','primaryPaint','blockWall','bathPaper','whiteTile','pinkTile','grayPaper','foyerPaper']){
      m[name].aoMap=edges('wall',true);
    }
    m.floorStripe.map=m.concrete.map;m.floorStripe.color.multiplyScalar(1.9);
    m.sheetMetal.map=image('white_stucco','diff',3,3);
    m.sheetMetal.normalMap=image('painted_plaster_wall','nor_gl',9,9);
    m.sheetMetal.normalScale.setScalar(.14);
    m.sheetMetal.roughnessMap=m.concrete.roughnessMap;
    for(const name of ['pegboard','redBoard','yellowBoard']){
      m[name].map=pegboard();m[name].bumpMap=m[name].map;m[name].bumpScale=.009;
    }
    m.pegboard.color.set('#e8e6df');
    for(const name of ['bathFloor','whiteTile','pinkTile','vinyl','entry','tile']){
      const mat=m[name];
      mat.map=tileMap(name);
      mat.bumpMap=mat.bumpMap||mat.map;mat.bumpScale=name==='entry'?.042:.021;
      mat.envMapIntensity=.38;
      if(name!=='entry')mat.roughness=.29;
    }
    m.whiteTile.color.setRGB(1.12,1.14,1.17);
    m.pinkTile.color.setRGB(.92,.71,.62);
    m.bathFloor.color.set('#fff6ec');
    m.vinyl.color.set('#eaece8');m.vinyl.roughness=.57;m.vinyl.bumpScale=.005;
    m.tile.roughness=.38;
    m.limestone=m.tile.clone();
    m.limestone.map=m.limestone.bumpMap=tileMap('limestone');
    m.limestone.color.set('#ede4d7');m.limestone.roughness=.6;
    for(const name of ['slabFinish','countertop']){
      surface(m[name],'white_stucco',3,3,.12,.28);
      m[name].color.set(name==='countertop'?'#f9ead2':'#f8f7f3').multiplyScalar(1.12);
      m[name].envMapIntensity=.29;
    }
    for(const name of ['steel','sheetMetal','brass','copper','mirror','ovenGlass','glass','appliance','yellowCeramic']){
      m[name].envMapIntensity=.69;
      if(['steel','sheetMetal','brass','copper'].includes(name)){
        m[name].metalness=.66;m[name].roughness=name==='sheetMetal'?.36:.24;
      }
    }
    m.steel.color.set('#c0c6c9');m.mirror.metalness=.78;m.mirror.roughness=.09;
    m.sheetMetal.color.multiplyScalar(1.45);
    m.glass.opacity=.37;m.glass.roughness=.13;
  }
  return {replaces,apply,floorShading};
}
