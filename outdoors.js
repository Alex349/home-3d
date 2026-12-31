const outdoorSite=(()=>{
  const driveDrop=12.5,garageFace=38.1,apron=46,apronDrop=.32,streetZ=85;
  const gateZ=streetZ-3,gateLeft=8.5,gateClear=12,screenZ=gateZ+1.75;
  const grade=z=>z<=apron?-apronDrop*Math.max(0,(z-garageFace)/(apron-garageFace)):
    -apronDrop-(driveDrop-apronDrop)*Math.min(1,(z-apron)/(streetZ-apron));
  function splitApron(geo){
    const {position:p,uv}=geo.attributes,points=[],tex=[];
    function vertex(i){
      if(geo.index)i=geo.index.getX(i);
      return [p.getX(i),p.getY(i),p.getZ(i),uv.getX(i),uv.getY(i)];
    }
    function triangle(a,b,c){
      for(const [x,y,z,u,v] of [a,b,c]){points.push(x,y,z);tex.push(u,v);}
    }
    for(let i=0;i<(geo.index||p).count;i+=3){
      const tri=[vertex(i),vertex(i+1),vertex(i+2)];
      if(tri.every(v=>v[2]<=apron)||tri.every(v=>v[2]>=apron)){triangle(...tri);continue;}
      const near=[],far=[];
      for(let j=0;j<3;j++){
        const a=tri[j],b=tri[(j+1)%3];
        if(a[2]<=apron)near.push(a);
        if(a[2]>=apron)far.push(a);
        if((a[2]-apron)*(b[2]-apron)<0){
          const t=(apron-a[2])/(b[2]-a[2]),cut=a.map((v,k)=>v+t*(b[k]-v));
          near.push(cut);far.push(cut);
        }
      }
      for(const face of [near,far])for(let j=2;j<face.length;j++)triangle(face[0],face[j-1],face[j]);
    }
    geo.clearGroups();geo.setIndex(null);geo.deleteAttribute('normal');
    geo.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
    geo.setAttribute('uv',new THREE.Float32BufferAttribute(tex,2));
  }
  function onGrade(m,parent){
    const geo=m.geometry;
    m.updateMatrix();geo.applyMatrix4(m.matrix);
    if(parent){parent.updateMatrix();geo.applyMatrix4(parent.matrix);}
    m.position.set(0,0,0);m.rotation.set(0,0,0);
    geo.computeBoundingBox();
    if(geo.boundingBox.min.z<apron&&geo.boundingBox.max.z>apron)splitApron(geo);
    const p=geo.attributes.position;
    for(let i=0;i<p.count;i++){
      const z=p.getZ(i);
      p.setXYZ(i,p.getX(i),p.getY(i)+grade(z),z);
    }
    geo.computeVertexNormals();geo.computeBoundingBox();
    return m;
  }
  const low=-.24,terrace=3,upper=5.45,meadow=6.65;
  function sideGrade(right,z){
    const rise=(from,to)=>Math.max(0,Math.min(1,(from-z)/(from-to)));
    return right?low+(terrace-low)*rise(16,-5)+(upper-terrace)*rise(-5,-21):
      low+(upper-low)*rise(7,-13);
  }
  const views={
    lot:['Whole lot',.46,.87,1.17,[-46,-driveDrop-1,-87],[86,34,86]],
    back:['Backyard',-.34,.86,1.15,[-39,0,-86],[76,24,8]],
    front:['Front yard',.75,.31,1.09,[-10,-driveDrop-1,23],[56,23,85]],
    solar:['Garage roof',.17,.89,1.06,[21,5,18],[49,19,42]],
    patio:['Patio & steps',-2.62,1.08,1.24,[-4,0,-26],[39,12,6]],
    side:['Kitchen side ramp',-.55,.72,1.09,[-28,0,-19],[3,14,28]],
    ramp:['Garage side ramp',1.04,.67,1.09,[42,0,-9],[58,17,39]],
    storage:['Attached shed',1.36,.23,1.15,[46,-.24,18.35],[53,7.65,31.65]],
    shed:['Shed & footbridge',-.43,1.12,1.31,[30,1,-30],[55,13,-7]],
    wells:['Window wells',2.26,.79,1.18,[27,1,-4],[51,10,14]],
    service:['Family room & AC units',2.35,.51,1.18,[22,1,-5],[52,13,15]]
  };
  const systems={
    gas:['Two outdoor AC units','Gas furnace','Gas furnace','Gas water heater','AC pairing unconfirmed'],
    water:['One air-to-water heat pump','Water coil air handler','Water coil air handler','Indirect hot-water tank','Check winter output and attic freeze protection.'],
    split:['Two ducted heat pumps','Ducted air handler','Ducted air handler','Separate heat pump water heater','Check basement airflow and drainage.']
  };
  const eyes={
    lot:[[13,meadow+5.05,-45],[23,7.1,0]],
    back:[[26.7,terrace+5.05,-6.8],[33,8.9,-33]],
    front:[[14.5,5.05+grade(82),82],[24,4.1,38]],
    gate:[[18,5.05+grade(streetZ),streetZ+14],[20,grade(gateZ)+2.3,gateZ]],
    solar:[[28,5.05+grade(70),70],[35,12.4,35]],
    patio:[[15.24,4.78,-5.68],[23.85,1.97,-8.64]],
    side:[[-7.5,4.99,27],[-10.4,4.9,1]],
    ramp:[[51.7,4.98,43],[47.6,5.25,21]],
    storage:[[54.1,3.55,25.1],[46.5,3.22,25]],
    shed:[[31,8.1,-10.42],[42.5,4.45,-17.5]],
    wells:[[52,8.13,10],[45.4,2.5,9.5]],
    service:[[39,8.13,-6],[29,5.9,2.6]]
  };
  function surroundings({T,group,box,materials,garageFloor}){
    for(const [k,tone]of [['distant',0xaab99a],['neighbor',0xb3ada5],['slate',0x6e747b],['reflection',0x606e76]]){
      materials[k]=new T.MeshStandardMaterial({color:tone,roughness:1});
    }
    const neighbor=new T.Group();
    neighbor.position.set(75,0,37);neighbor.rotation.y=-.58;
    box(-17,-13,34,26,14.48,'neighbor',-2.1);
    box(-15,13,14,.15,7.4,'slate',-.36);
    for(let i=0;i<4;i++)box(-14.8,13.16,13.6,.1,1.57,'neighbor',-.19+i*1.75);
    for(const x of [-14,7]){
      box(x,13,7.8,.4,3.45,'files',8.24);
      for(let j=0;j<3;j++)box(x+.22+2.52*j,13.4,2.34,.05,3.08,'reflection',8.4);
    }
    box(1,13,3.2,.32,7.2,'slate',1.97);
    box(.42,13,4.4,4,2.05,'stone',-1.8);
    for(let j=1;j<4;j++)box(.42,13,4.4,4-j*.88,.6,'stone',-.35+j*.6);
    for(const s of [-1,1])box(-18.05,s*7.2-7.58,36.1,15.16,.46,'slate',13.68).rotation.x=s*.24;
    box(-17,-8,34,16,2.1,'neighbor',12.34);
    neighbor.add(...group.children.slice());group.add(neighbor);
    onGrade(box(-18,12.98,15,43,.13,'joint',-.5),neighbor);
    const bottom=garageFloor-.74;
    box(-220,-215,440,garageFace+215,.4,'distant',bottom).castShadow=false;
    onGrade(box(-220,garageFace,440,streetZ-garageFace,.4,'distant',bottom)).castShadow=false;
    box(-220,streetZ,440,160,.4,'distant',bottom-driveDrop).castShadow=false;
  }
  const panel={width:1134/304.8,length:1762/304.8,depth:30/304.8,watts:500};
  const solarSize=n=>n+' panels · '+(n*panel.watts/1000).toFixed(1)+' kW DC';
  const defaults={outdoors:'',privacy:false,wrap:false,gate:'existing',grown:true,spacing:3,system:'gas',solar:false,panels:15};
  function settings(s){
    return {outdoors:Object.hasOwn(views,s.outdoors)?s.outdoors:'',privacy:!!s.privacy,wrap:!!s.privacy&&!!s.wrap,
      gate:['closed','open'].includes(s.gate)?s.gate:'existing',
      grown:s.grown!==false,spacing:[3,3.5,4].includes(s.spacing)?s.spacing:3,
      solar:s.solar===true,panels:defaults.panels,
      system:Object.hasOwn(systems,s.system)?s.system:'gas'};
  }
  function camera(key){
    const [,az,elev,zoom]=views[key];
    return {az,elev,zoom};
  }
  const systemInfo=key=>{
    const [out,up,down,tank,note]=systems[key];
    return '<strong>'+out+'</strong><ul><li>Attic · '+up+'</li><li>Basement · '+down+'</li><li>Water · '+tank+'</li></ul><p>'+note+'</p>';
  };
  const perimeter=[[-5,40],[-24,-5],[-37,-76],[74,-76],[59,-3],[50,40]];
  const front=[perimeter.at(-1),[47.4,52],[36,73],[34.2,gateZ-2],[32.7,screenZ],[gateLeft+gateClear+1.65,screenZ]];
  function planting(spacing){
    const run=(points,start)=>{
      const list=[],counts=[0,0];let length=0,next=start;
      for(let i=1;i<points.length;i++){
        const [a,b]=points[i-1],[x,z]=points[i],d=Math.hypot(x-a,z-b);
        if(points===front&&i>=3){
          const last=list.at(-1),steps=Math.max(1,Math.round(Math.hypot(x-last.x,z-last.z)/spacing));
          for(let j=1;j<=steps;j++){
            list.push({x:last.x+(x-last.x)*j/steps,z:last.z+(z-last.z)*j/steps,kind:0});
            counts[0]++;
          }
          length+=d;next=length+spacing;
          continue;
        }
        for(;next<=length+d;next+=spacing){
          const t=(next-length)/d;
          const kind=points===front?0:(i===2||i===4||i===3&&t>.15&&t<.85?1:0);
          list.push({x:a+(x-a)*t,z:b+(z-b)*t,kind});counts[kind]++;
        }
        length+=d;
      }
      return {list,counts,length,carry:next-length};
    };
    const base=run(perimeter,0);
    return {base,extra:run(front,base.carry)};
  }
  function counts(state){
    const {base,extra}=planting(state.spacing);
    const [a,b]=base.counts.map((n,i)=>n+(state.wrap?extra.counts[i]:0));
    return '<span>Taylor juniper<b>'+a+'</b></span><span>Full Speed A Hedge®<b>'+b+'</b></span>'+
      '<hr>'+ (a+b)+' plants · about '+Math.round(base.length+(state.wrap?extra.length:0))+' ft'+
      (state.wrap?' · includes '+extra.list.length+' in front':'')+'<br>Grown preview · 21 ft / 18 ft';
  }
  const swatches={};
  function solarGlass(T){
    if(swatches.solar)return swatches.solar;
    const c=document.createElement('canvas');c.width=384;c.height=600;
    const ctx=c.getContext('2d');
    ctx.fillStyle='#101319';ctx.fillRect(0,0,384,600);
    const sheen=ctx.createLinearGradient(0,0,232,600);
    sheen.addColorStop(0,'#35404d');sheen.addColorStop(.42,'#202735');sheen.addColorStop(1,'#121721');
    ctx.fillStyle=sheen;
    for(let i=0;i<6;i++)for(let j=0;j<18;j++)ctx.fillRect(i*64+.45,j*600/18+.45,63.1,600/18-.9);
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
    return swatches.solar=map;
  }
  function finish(T,name){
    if(swatches[name])return swatches[name];
    const c=document.createElement('canvas');c.width=c.height=512;
    const ctx=c.getContext('2d'),roof=name==='roof',stone=name==='stone';
    let seed=8;
    const random=()=>((seed=seed*16807%2147483647)/2147483647);
    if(name==='wire'){
      ctx.strokeStyle='#77837d';ctx.lineWidth=5;
      for(let i=-512;i<512;i+=256){
        ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i+512,512);
        ctx.moveTo(i,512);ctx.lineTo(i+512,0);ctx.stroke();
      }
      const map=new T.CanvasTexture(c);
      map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;
      map.repeat.set(1.4,1.4);map.anisotropy=4;
      return swatches.wire=map;
    }
    ctx.fillStyle=roof?'#b6a89c':stone?'#756e62':'#dedede';ctx.fillRect(0,0,512,512);
    if(roof)for(let row=0;row<32;row++){
      for(let t=-1;t<8;t++){
        const v=204+Math.floor(random()*46);
        ctx.fillStyle='rgb('+v+','+v+','+v+')';ctx.fillRect(t*64+(row%2)*32,row*16,63,14.5);
      }
    }
    else if(stone)for(let row=0;row<9;row++){
      const y=row*512/9;
      for(let x=-Math.round(random()*96);x<512;){
        const w=65+Math.round(random()*95),tone=176+Math.floor(random()*62);
        ctx.fillStyle='rgb('+tone+','+(tone-6)+','+(tone-14)+')';
        ctx.beginPath();ctx.roundRect(x+1.5,y+1,w-3,54,[3+random()*9,6,4+random()*9,7]);ctx.fill();
        x+=w;
      }
    }
    else for(let i=0;i<450;i++){
      const x=random()*512,y=random()*512;
      const grad=ctx.createRadialGradient(x,y,0,x,y,15+random()*36);
      grad.addColorStop(0,i%2?'#f4f4f43c':'#5c633522');grad.addColorStop(1,'#ffffff00');
      ctx.fillStyle=grad;ctx.fillRect(x-51,y-51,102,102);
    }
    const pixels=ctx.getImageData(0,0,512,512);
    for(let i=0;i<pixels.data.length;i+=4){
      const noise=(random()-.47)*(roof?42:83);
      for(let j=0;j<3;j++)pixels.data[i+j]+=noise;
    }
    ctx.putImageData(pixels,0,0);
    const map=new T.CanvasTexture(c);
    map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace;
    if(stone)map.repeat.set(.158,.22);
    else if(name==='foliage')map.repeat.set(1,2);
    else map.repeat.set(1/18,1/18);
    map.anisotropy=4;
    return swatches[name]=map;
  }
  function make({T,group,materials,box,pipe,cylinder,arrange,surfaceUV,state,wells,garageFloor}){
    const frontLow=garageFloor-.15;
    let seed=27;
    const rand=()=>((seed=seed*16807%2147483647)/2147483647);
    const color=(key,hex,roughness=.9)=>{
      materials[key]=new T.MeshStandardMaterial({color:hex,roughness,flatShading:true});
    };
    for(const [key,hex] of Object.entries({
      turf:0x95ae69,sod:0x809959,soil:0x72604c,paving:0xd4cec0,joint:0x978d80,stone:0x9e9883,capstone:0xc6bca6,
      mulch:0x735840,clay:0xad7355,paver:0x97594e,paverDark:0x82594f,paverLight:0xb27c63,stepStone:0xbdb9b1,
      shingles:0x675f59,ridge:0x85786d,eave:0x4f4940,post:0x99714f,plank:0x969590,
      leaf:0x597d42,shade:0x3a623e,sage:0x78904a,trunk:0x665139,glassRoof:0xb4afa1,
      blueFir:0x3c726c,blueTip:0x50837a,pillar:0x628d3e,limeTip:0x82a94d,grille:0x293536,
      compressor:0x758082,hp:0xe7e6d9,accentAC:0xd8a25a,wire:0xffffff,fieldstone:0xb6ae98,rail:0x89928a
    }))color(key,hex);
    const service=['service','wells'].includes(state.outdoors),sideView=state.outdoors==='side',rampView=['ramp','storage'].includes(state.outdoors);
    if(state.photos){
      for(const k of ['turf','sod'])materials[k].map=finish(T,'grass');
      for(const k of ['blueFir','blueTip','pillar','limeTip','leaf','shade','sage'])materials[k].map=finish(T,'foliage');
      materials.shingles.map=finish(T,'roof');
      materials.shingles.color.set(0x847a73);
      materials.paving.map=materials.concrete.map;
      materials.plank.map=materials.wood.map;materials.plank.color.set(0x98b5cb);
      for(const k of ['paver','paverDark','paverLight','stepStone'])materials[k].map=materials.concrete.map;
      materials.fieldstone.map=finish(T,'stone');
      materials.fieldstone.bumpMap=materials.fieldstone.map;materials.fieldstone.bumpScale=.035;
    }
    const mesh=(geo,mat,x=0,y=0,z=0)=>{
      const m=new T.Mesh(geo,materials[mat]);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;group.add(m);return m;
    };
    function land(points,y,mat,h=.1,hole){
      const path=pts=>pts.map(([x,z])=>new T.Vector2(x,-z));
      const shape=new T.Shape(path(points));
      if(hole)shape.holes.push(new T.Path(path(hole)));
      const m=mesh(surfaceUV(new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false})),mat,0,y-h,0);
      m.rotation.x=-Math.PI/2;return m;
    }
    const span=(a,b,w,h,mat,y)=>{
      const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,l=Math.hypot(b[0]-a[0],b[1]-a[1]);
      const m=box(x-l/2,z-w/2,l,w,h,mat,y);
      m.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);return m;
    };
    function slope(points,mat){
      const geo=new T.BufferGeometry();
      const vertices=[points[0],points[1],points[2]];
      if(points.length===4)vertices.push(points[0],points[2],points[3]);
      geo.setAttribute('position',new T.Float32BufferAttribute(vertices.flat(),3));
      geo.computeVertexNormals();materials[mat].side=T.DoubleSide;return mesh(surfaceUV(geo),mat);
    }
    const clump=(x,y,z,w,h,d,mat,detail=0)=>{
      const m=mesh(new T.DodecahedronGeometry(1,detail),mat,x,y,z);
      m.scale.set(w,h,d);m.rotation.y=rand()*6;return m;
    };
    const ground=[[-42,-81],[80,-81],[63,1],[54.7,35],[45.6,35],[45.6,15.8],
      [27,15.8],[27,35],[-11.53,35],[-28,-4]];
    const lawn=[ground[8],ground[3],[53.95,garageFace],[53,42],[34,streetZ],[9,streetZ],[-9,41],[-10.22,garageFace]];
    land(ground,low-.13,'soil',1.05);
    land(ground,low,'turf',.13);
    onGrade(land(lawn,frontLow-.13,'soil',1.05));
    onGrade(land(lawn,frontLow,'turf',.13));
    for(const [outer,inner,end] of [[ground[8],27,lawn.at(-1)],[ground[3],45.6,lawn[2]]]){
      const a=[outer[0],low,35],b=[end[0],frontLow,garageFace];
      slope([a,b,[inner,frontLow,garageFace],[inner,low,35]],'turf');
      slope([a,b,[outer[0],frontLow,35]],'turf');
    }
    const shedX=44,shedZ=-26,shedDepth=8.4,shedCorner=[shedX,shedZ],upperStart=[24,-21];
    const crest=[shedCorner,[52.7,-32],[56,-21]];
    const foot=[shedCorner,[52.7,-26.75],[53,-21]];
    const between=([x,z],[u,v],t)=>[x+t*(u-x),z+t*(v-z)];
    const left=[-29.64,-13],rightEnd=[67,-21];
    const edgeAt=(start,end,z)=>between(start,end,(z-start[1])/(end[1]-start[1]));
    const startZ=-33;
    land([edgeAt(left,ground[0],startZ),edgeAt(rightEnd,ground[1],startZ),rightEnd,
      ...crest.slice().reverse(),upperStart,[-2,-20],[-15,-13],left],upper,'sod',upper-low);
    const xyz=([x,z],y)=>[x,y,z];
    for(let i=1;i<crest.length;i++){
      slope([xyz(foot[i-1],terrace),xyz(foot[i],terrace),xyz(crest[i],upper),xyz(crest[i-1],upper)],'sod');
    }
    slope([xyz(foot.at(-1),terrace),[53,terrace,-5],xyz(crest.at(-1),upper)],'turf');

    const wallEnd=21,stations=[-23,-12,4,14,wallEnd,32,44,55,65];
    const contours=[
      [upper, ...Array(stations.length+2).fill(-startZ)],
      [meadow,39,39,39,40,41,41.39,42,43,42,41,40],
      [meadow,45,45,44,45,48,48.78,50,51,49,48,46],
      [8.65,  52,52,52,51,48,48.78,50,51,54,55,54],
      [8.65,  55,55,56,57,58,58.39,59,58,56,57,57],
      [9.9,   60,60,61,57,58,58.39,59,58,56,61,62],
      [10.8,  65,65,66,67,66,66,   66,64,63,65,66],
      [10.8,  68,69,70,71,71,70.61,70,70,66,68,69],
      [15.55, 79,69,70,71,71,70.61,75,76,75,76,77],
      [15.95, ...Array(stations.length+2).fill(81)]
    ];
    const lawnFaces=[];
    function lawnPoint([x,z],y){
      if(x<=wallEnd||z>=-62)return [x,y,z];
      const across=15.55-.29*(x-wallEnd),behind=10.8+.47*(z+62);
      return [x,Math.min(y,Math.max(upper,across,behind)),z];
    }
    materials.rearStone=materials.fieldstone.clone();
    materials.rearStone.color.set(0x847e70);
    function retain(a,b,y,h){
      const tall=h>3,mat=tall?'rearStone':'fieldstone';
      const len=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.round(len/2.1);
      const depth=tall?1.25:.94;
      span(a,b,depth,h,mat,y);
      for(let j=0;j<n;j++){
        const from=between(a,b,j/n),to=between(a,b,(j+1)/n-.023/len);
        span(from,to,depth+.13,.16,tall?'stone':'capstone',y+h);
      }
    }
    let previous;
    for(const [y,west,...distances] of contours){
      const east=distances.pop();
      const row=[edgeAt(left,ground[0],-west),...stations.map((x,i)=>[x,-distances[i]]),edgeAt(rightEnd,ground[1],-east)];
      if(previous){
        const {points,level}=previous;
        for(let j=1;j<row.length;j++){
          const a=points[j-1],b=points[j],c=row[j],d=row[j-1];
          if(a[1]===d[1]&&b[1]===c[1]){
            retain(a,b,level,y-level);
          }else{
            const parts=a[1]===d[1]||b[1]===c[1]?8:1;
            const grass=y-level>.8?'sod':'turf';
            for(let k=0;k<parts;k++){
              const t=k/parts,u=(k+1)/parts;
              lawnFaces.push(slope([lawnPoint(between(a,b,t),level),lawnPoint(between(a,b,u),level),
                lawnPoint(between(d,c,u),y),lawnPoint(between(d,c,t),y)],grass));
            }
          }
        }
        for(const index of [0,row.length-1]){
          const a=points[index],b=row[index];
          slope([xyz(a,low),xyz(b,low),lawnPoint(b,y),lawnPoint(a,level)],'sod');
        }
      }
      previous={points:row,level:y};
    }
    for(let j=1;j<previous.points.length;j++){
      const a=previous.points[j-1],b=previous.points[j];
      slope([xyz(a,low),xyz(b,low),lawnPoint(b,previous.level),lawnPoint(a,previous.level)],'sod');
    }
    const down=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0));
    function groundY(x,z){
      if(z>=garageFace)return frontLow;
      if(z>35)return low+(frontLow-low)*(z-35)/(garageFace-35);
      if(z>=startZ)return sideGrade(x>0,z);
      down.ray.origin.set(x,30,z);
      return down.intersectObjects(lawnFaces,false)[0]?.point.y??upper;
    }
    function well({x,z,side,width}){
      const xy=(u,d)=>side?[x+d,z+u]:[x+u,z-d];
      const w=width/2+.32,base=1.09,t=.48,depth=2.66;
      const block=(u,d,a,b,h,mat,y)=>{
        const [x1,z1]=xy(u,d),[x2,z2]=xy(u+a,d+b);
        box(Math.min(x1,x2),Math.min(z1,z2),Math.abs(x2-x1),Math.abs(z2-z1),h,mat,y);
      };
      block(-w,.22,2*w,depth-.22,.14,'soil',base-.14);
      for(let i=0;i<4;i++){
        const y=base+i*.5;
        for(const u of [-w-t,w])block(u,.2,t,depth-.2,.49,'stone',y);
        block(-w-t,depth,2*w+2*t,t,.49,'stone',y);
      }
      const cap=side?'capstone':'clay';
      for(const u of [-w-t,w])block(u-.03,.2,t+.06,depth-.2,.17,cap,base+2);
      const step=(w+t+.03)/4;
      for(let i=-4;i<4;i++)block(i*step,depth-.02,step-.013,t+.06,.17,cap,base+2);
      return [xy(w+.1,0),xy(w+.1,depth+.1),xy(-w-.1,depth+.1),xy(-w-.1,0)];
    }
    const bank=[[45,15.6],[48.7,15.6],[50.3,14],[51.5,10],[52.5,3],[53,-5]];
    const steps=[
      [[17.55,-8.08],[17.55,-3.75]],[[20.07,-8.08],[20.07,-3.75]],
      [[21.24,-8.24],[22.19,-4]],[[22.29,-8.72],[24,-4.73]],
      [[23.2,-9.48],[25.64,-5.9]],[[23.85,-10.42],[26.96,-7.34]],
      [[24,-11.62],[27.68,-9.22]]
    ];
    const rearWell=wells.find(w=>!w.side),sideWell=wells.find(w=>w.side);
    const ditch=[[34.3,-14.55],[37.15,-13.87],[38.75,-11.6],[42.7,-11.6],
      [43.65,-13.2],[43.55,-18.6],[39.6,-18.5],[38.6,-17.94],[36.1,-17.94],[34.3,-17.55]];
    land([upperStart,...foot,...bank.slice().reverse(),...well(sideWell),[sideWell.x,rearWell.z],
      ...well(rearWell),[24,rearWell.z],...steps.slice(3).map(pair=>pair[1]),steps.at(-1)[0]],terrace,'turf',terrace-low,ditch);
    const bed=ditch.map(([x,z])=>[40+(x-40)*.79,-15.4+(z+15.4)*.34]);
    const bedY=terrace-1.65;
    land(bed,bedY,'soil',bedY-low);
    for(let i=0;i<ditch.length;i++){
      const j=(i+1)%ditch.length;
      slope([xyz(ditch[i],terrace),xyz(ditch[j],terrace),xyz(bed[j],bedY),xyz(bed[i],bedY)],'mulch');
    }
    function incline(right,edge,outer){
      const at=([x,z])=>[x,sideGrade(right,z),z];
      const foot=([x,z])=>[x,low,z];
      for(let i=1;i<edge.length;i++){
        const a=edge[i-1],b=edge[i],c=outer[i-1],d=outer[i];
        slope([at(a),at(b),at(d),at(c)],'turf');
        slope([at(c),at(d),foot(d),foot(c)],'sod');
        if(!right)slope([at(a),at(b),foot(b),foot(a)],'soil');
      }
    }
    incline(false,[[-13.7,7],[-15,-13]],[[-23.36,7],[-29.64,-13]]);
    const outside=([,z])=>[z<=1?63-.19*(z-1):63-.244*(z-1),z];
    const right=[[48.7,16],...bank.slice(1),crest.at(-1)];
    incline(true,right,right.map(outside));
    Object.assign(materials.wire,{map:finish(T,'wire'),transparent:true,depthWrite:false,opacity:.68});
    function fence(sections){
      const post=(x,z)=>[x,groundY(x,z),z];
      const lift=([x,y,z],h)=>[x,y+h,z];
      let prev;
      for(const [x,z] of sections){
        const a=post(x,z);
        if(prev){
          const count=Math.ceil(Math.hypot(x-prev[0],z-prev[2])/9);
          const start=prev;
          for(let i=1;i<=count;i++){
            const next=post(start[0]+i*(x-start[0])/count,start[2]+i*(z-start[2])/count);
            slope([lift(prev,.14),lift(next,.14),lift(next,3.87),lift(prev,3.87)],'wire');
            pipe(lift(prev,3.89),lift(next,3.89),.054,'rail');
            pipe(next,lift(next,4.02),.074,'rail');prev=next;
          }
        }else pipe(a,lift(a,4.02),.074,'rail');
        prev=a;
      }
    }
    fence([[-9.6,35],[-21.4,7],[-26.5,-5],[-28,-13],[-31.53,-33],[-32.6,-39],[-34,-47]]);
    const sideFence=[[55.1,28],[57.6,16],[61.8,-5],[65.1,-21],[67.45,-33],[68.95,-41],[69.8,-45]];
    fence(state.outdoors==='storage'?sideFence.slice(1):sideFence);
    function wallCourses(y,h,course){
      const n=Math.ceil(h/.48);
      for(let i=0;i<n;i++)course(1.12,h/n-.018,i%2?'stone':'fieldstone',y+h/n*i);
      course(1.34,.17,'capstone',y+h);
    }
    function wall(a,b,y,h){
      wallCourses(y,h,(...args)=>onGrade(span(a,b,...args)));
    }
    function returnWall(x0,z0,x1,z1){
      const n=12;
      const p=i=>[x0+(x1-x0)*i/n,z0+(z1-z0)*i/n];
      for(let i=0;i<n;i++){
        const a=p(i),b=p(i+1),top=sideGrade(false,b[1]);
        span(a,b,.79,top-low,'stone',low);
        span(a,b,.88,.1,'capstone',top);
      }
    }
    returnWall(-13.7,7,-15,-13);
    wall([-15,-13],[-2,-20],low,upper-low);
    const ledge=[[-13.61,3.35],[-12.42,.4],[-11.8,-3.4],[-11.8,-7.15],[-11.8,-10.9]];
    const bankEdge=z=>[-13.7+(z-7)*.065,z];
    const stepHeight=.55;
    for(let i=1;i<ledge.length;i++){
      const a=ledge[i-1],b=ledge[i];
      land([bankEdge(a[1]),[a[0]-.56,a[1]],[b[0]-.56,b[1]],bankEdge(b[1])],low+i*stepHeight,'sod',i*stepHeight);
      wall(a,b,low,i*stepHeight);
    }
    const bend=ledge.at(-1),end=[-2,-16.4],rise=4*stepHeight;
    land([bankEdge(bend[1]),bend,end,[-2,-20],[-15,-13]],low+rise,'sod',rise);
    wall(bend,end,low,rise);
    wall(end,[-2,-20],low,rise);
    wall([-2,-20],upperStart,low,upper-low);
    wall(upperStart,steps.at(-1)[0],low,terrace-low);wall(steps[3][1],[24,2],low,terrace-low);
    const shelfRise=1.15,offset=3.35;
    const [lowerStart,lowerEnd]=[upperStart,shedCorner].map(([x,z])=>[x,z+offset]);
    land([upperStart,shedCorner,lowerEnd,lowerStart],terrace+shelfRise,'sod',shelfRise);
    wall(lowerStart,between(lowerStart,lowerEnd,1.01),terrace,shelfRise);
    wall(upperStart,shedCorner,terrace,upper-terrace);
    for(let i=1;i<bank.length;i++)wall(bank[i-1],bank[i],low,terrace-low);
    const drive=new T.Shape();
    drive.moveTo(27,-garageFace);drive.lineTo(45.8,-garageFace);drive.lineTo(45.8,-51);
    drive.bezierCurveTo(44,-57,27,-55,20,-64);drive.bezierCurveTo(16,-69,18,-78,19,-streetZ);
    drive.lineTo(10,-streetZ);drive.bezierCurveTo(9,-75,5,-69,10,-61);drive.bezierCurveTo(16,-52,27,-49,27,-41);
    drive.closePath();
    const concrete=mesh(surfaceUV(new T.ExtrudeGeometry(drive,{depth:garageFloor-frontLow,bevelEnabled:false})),'paving',0,frontLow,0);
    concrete.rotation.x=-Math.PI/2;
    onGrade(concrete).name='Driveway';
    let gate=null;
    if(state.gate!=='existing'){
      const z=gateZ,left=gateLeft,clear=gateClear,width=clear+.32,travel=clear+.22;
      const right=left+clear,stop=left+width+travel,y=grade(z)+garageFloor;
      color('gateMetal',0x222d35,.54);
      color('cedar',0x9f613e);color('cedarLight',0xaf7249);
      if(state.photos)materials.cedar.map=materials.cedarLight.map=materials.wood.map;
      onGrade(box(left,z-.16,stop-left,.32,.15,'paving',frontLow-.01));
      onGrade(box(left,z-.045,stop-left,.09,.035,'steel',garageFloor));
      for(const [x,d] of [[left-.25,0],[right+.25,.58],[stop+.25,0]]){
        box(x-.25,z+d-.25,.5,.5,5.18,'gateMetal',y-.40);
        box(x-.28,z+d-.28,.56,.56,.08,'grille',y+4.78);
      }
      box(right+.05,z-.17,.4,.54,.11,'gateMetal',y+4.71);
      gate=new T.Group();gate.name='Sliding front gate';
      gate.userData.travel=travel;
      gate.position.set(state.gate==='open'?travel:0,y+.17,z);
      const part=(x,bottom,w,h,depth,material='gateMetal',offset=0)=>
        gate.add(box(left+x,offset-depth/2,w,depth,h,material,bottom));
      for(const x of [0,width/2-.08,width-.16])part(x,0,.16,4.5,.19);
      for(const x of [.16,width/2+.08]){
        const span=width/2-.24;
        for(const h of [0,4.34])part(x,h,span,.16,.19);
        for(let i=0;i<10;i++)part(x,.20+i*.414,span,.365,.105,i%3?'cedar':'cedarLight');
      }
      for(const x of [.85,width-.85]){
        const wheel=cylinder(left+x,0,.13,.1,'steel',-.055);
        wheel.rotation.x=Math.PI/2;gate.add(wheel);
      }
      for(const h of [1.85,2.55])part(.42,h,.09,.08,.16,'gateMetal',.13);
      part(.42,1.85,.09,.78,.085,'gateMetal',.24);
    }
    for(const [a,b] of [
      [[25.36,apron],[45.8,apron]],[[18.95,52.08],[26.73,59.02]],[[8.93,62.96],[18.47,66.81]],
      [[7.89,73],[17.62,71.9]],[[9.31,80.31],[18.29,80.31]],[[36.4,garageFace],[36.4,55.98]]
    ])onGrade(span(a,b,.064,.01,'ridge',garageFloor));
    box(14.75,36.2,8.25,4.1,-frontLow,'paving',frontLow);
    onGrade(land([[15,40],[23,40],[27.2,38.2],[27.2,43],[23,43.6],[16,43]],garageFloor+.01,'paving',.16));
    onGrade(land([[-1,38],[14.5,38],[14.5,42],[7,44],[-2,44]],frontLow+.08,'mulch'));
    onGrade(box(23.15,38.15,3.42,2.25,.12,'mulch',frontLow));
    for(const x of [1.1,3.85,6.6,9.35,12.1,24.9])clump(x,frontLow+1.29+grade(39.95),39.95,2.08,1.75,1.7,'shade',1);
    for(const [a,b] of [[[51,45],[36,82]],[[-8,42],[8,81]]])wall(a,b,frontLow,.45);
    for(let i=0;i<6;i++)clump(48-i*.94,frontLow+.89+grade(40+i*2.65),40+i*2.65,1.52,1.3,1.5,i%2?'sage':'leaf',1);
    box(-.15,11.53,.25,3.77,6.8,'files',.01);
    box(-.2,11.77,.06,3.26,5.27,'glass',1.22);
    box(-.25,14.76,.08,.12,.42,'iron',2.84);
    box(-1.63,16.3,1.5,13,.15,'mulch',-.24);
    span([-1.8,16.35],[-1.8,29.3],.37,.38,'stone',-.24);
    land([[0,11.5],[0,15.5],[-4,15.5],[-6,1],[0,-6],[2,-4],[-2,1],[-1.8,11.5]],-.11,'paving',.13);
    cylinder(-10.6,5,2.35,2.17,'fieldstone',low);cylinder(-10.6,5,2.43,.19,'capstone',1.93);
    cylinder(-10.6,5,1.94,.05,'soil',2.12);
    for(let i=0;i<12;i++){
      const pt=j=>[-10.6+2.18*Math.cos(j*Math.PI/6),5+2.18*Math.sin(j*Math.PI/6)];
      const [x,z]=pt(i);
      box(x-.08,z-.08,.16,.16,2.86,'eave',2.09);
      for(const y of [2.15,3.52,4.85])span(pt(i),pt(i+1),.14,.14,'post',y);
    }
    for(const sign of [-1,1]){
      slope([[-10.6,5.95,2.1],[-10.6,5.95,7.9],[-10.6+sign*2.9,4.95,7.9],[-10.6+sign*2.9,4.95,2.1]],'shingles');
      slope([[-13.5,4.95,5+sign*2.9],[-10.6,5.95,5+sign*2.9],[-7.7,4.95,5+sign*2.9]],'eave');
    }
    land([[-.2,.15],[23.6,.15],[23.6,-19.45],[8,-19.45],[.3,-17]],-.075,'paving',.17);
    for(const x of [.5,8.15,15.8]){
      box(x,-9.75,.32,.32,7.23,'post',-.07);
      pipe([x+.15,7,-9.68],[x+.15,8.15,.01],.125,'post');
    }
    box(.4,-9.75,15.8,.28,.35,'post',6.96);
    const wing=-6.35,pitch=.115;
    const cover=land([[-.65,-10.55],[17.25,-10.55],[17.25,wing],[24.75,wing],[24.75,.3],
      [22.97,.3],[22.97,-1.11],[19.6,-1.11],[19.6,.3],[-.65,.3]],8.39,'glassRoof',.14);
    cover.rotation.x-=pitch;
    const rib=(x,z)=>[x,8.4+z*Math.sin(pitch),z*Math.cos(pitch)-.015];
    for(let x=-.6;x<24.75;x+=.56){
      pipe(rib(x,x<17.25?-10.55:wing),rib(x,x>19.6&&x<22.97?-1.13:.3),.035,'post');
    }
    box(23.99,-2.26,.32,.32,7.72-(terrace+.17),'post',terrace+.17);
    box(24.01,-6.12,.28,6.22,.32,'post',7.58).rotation.x=-pitch;
    box(15.85,-6.12,8.47,.26,.29,'post',7.26);
    pipe([24.15,6.22,-2.1],[24.15,7.42,-4.28],.125,'post');
    for(const x of [.64,16])for(const sign of [-1,1])for(let y=-3;y<9;y+=.81){
      const start=Math.max(0,-y),end=Math.min(2.42,7-y);
      if(end>start)pipe([x,y+start,-8.36+sign*(start-1.21)],[x,y+end,-8.36+sign*(end-1.21)],.062,'post');
    }
    box(.94,-7.2,1.55,5.7,.21,'wood',1.35);box(.74,-7.2,.2,5.7,1.9,'wood',1.35);
    for(const z of [-7,-1.71])for(const x of [1,2.33])pipe([x,1.4,z],[1.24,7.35,z],.028,'iron');
    const patioY=-.075;
    for(let i=0;i<steps.length-1;i++){
      const [left,right]=steps[i],[nextLeft,nextRight]=steps[i+1];
      const y=patioY+(terrace-patioY)*(i+1)/(steps.length-1);
      const at=(u,v)=>between(between(left,nextLeft,v),between(right,nextRight,v),u);
      land([left,right,nextRight,nextLeft],y-.035,'joint',y-low-.035);
      const noseLeft=between(left,nextLeft,.31/Math.hypot(nextLeft[0]-left[0],nextLeft[1]-left[1]));
      const noseRight=between(right,nextRight,.31/Math.hypot(nextRight[0]-right[0],nextRight[1]-right[1]));
      land([at(0,-.035),at(1,-.035),noseRight,noseLeft],y+.005,'stepStone',.17).name='Patio nosing';
      const paving=(u,v)=>between(between(noseLeft,noseRight,u),between(nextLeft,nextRight,u),v);
      const rows=i?3:5;
      for(let row=0;row<rows;row++){
        const start=row/rows+.01,end=(row+1)/rows-.01;
        for(let col=row%2?-.5:0;col<6;col++){
          const u=Math.max(0,col/6)+.003,v=Math.min(1,(col+1)/6)-.003;
          const material=['paver','paverDark','paver','paverLight','paver'][(2*i+row+Math.ceil(col))%5];
          land([paving(u,start),paving(v,start),paving(v,end),paving(u,end)],y,material,.045);
        }
      }
      for(const side of [0,1]){
        if(!i&&side)continue;
        const u=side?1.095:-.095,a=at(u,0),b=at(u,1);
        const top=side?terrace+.14:Math.max(2.12,Math.min(terrace+.07,y+.53));
        const courses=Math.round((top-low-.17)/.43),h=(top-low-.17)/courses;
        for(let j=0;j<courses;j++){
          const n=j%2?2:1;
          for(let k=0;k<n;k++)span(between(a,b,k/n),between(a,b,(k+1)/n),.88+.05*Math.sin(i+j+k),h-.016,'fieldstone',low+h*j);
        }
        span(a,b,.98,.17,'stone',top-.17);
      }
    }
    const deck=terrace+.10,length=Math.hypot(1.5,8.5);
    const bridge=(t,s)=>[40+1.5*t+8.5*s/length,-11-8.5*t+1.5*s/length];
    for(let i=0;i<18;i++){
      const t=(i+.5)/18;
      span(bridge(t,-1.65),bridge(t,1.65),length/18-.015,.13,'plank',deck-.13);
    }
    for(const s of [-1.53,1.53]){
      span(bridge(0,s),bridge(1,s),.17,.32,'trunk',deck-.45);
      span(bridge(0,s),bridge(1,s),.21,.105,'plank',deck+1.86);
      for(let i=0;i<=3;i++){
        const [x,z]=bridge(.02+.32*i,s);
        box(x-.095,z-.095,.19,.19,2.19,'plank',deck-.33);
      }
    }
    function gardenPath(points,y=terrace-.03){
      const path=new T.SplineCurve(points.map(([x,z])=>new T.Vector2(x,z)));
      const rows=Math.round(path.getLength()/.76);
      const edge=t=>{
        const p=path.getPointAt(t),dir=path.getTangentAt(t);
        return offset=>[p.x-offset*dir.y,p.y+offset*dir.x];
      };
      for(let i=0;i<rows;i++){
        const start=edge((i+.024)/rows),end=edge((i+.976)/rows);
        for(let j=-1;j<=1;j++){
          const left=j*.79-.37,right=j*.79+.37;
          land([start(left),start(right),end(right),end(left)],y+.08,(i+2*j)%4?'clay':'stone',.08);
        }
      }
    }
    gardenPath([[25.84,-10.42],[27.65,-11.84],[30.3,-11.98],[34.6,-12.6],[37.4,-11.52],[39.3,-9.82]]);
    gardenPath([[28.92,-10.68],[29.83,-7.54],[31,-4.03],[34.9,-3.23],[39.65,-5.42],[40,-11.12]],terrace-.02);
    clump(26.85,terrace+.54,-5.14,1.48,1.15,1.38,'leaf',1);
    tree(33.86,-7.94,terrace,7.2,7.7);
    for(const [x,z] of [[34.6,-15.2],[36.3,-14.25],[36.8,-17.5],[38.5,-17.9],[38,-12.95],[42.9,-12.6],[43.2,-14.2],[43.6,-17.3]])
      clump(x,terrace+.08,z,.86,.92,.9,'leaf',1);
    for(const [x,z] of [[34.5,-16.6],[35.7,-17.3],[37.5,-17.8],[37.4,-13.85],[43.5,-15.65]])
      clump(x,terrace-.22,z,1.05,.83,1.08,'shade',1);
    for(let i=0;i<28;i++){
      const x=35.2+(i%14)*.55,z=-15.9+Math.floor(i/14)*1.05+.25*Math.sin(i*4);
      clump(x,bedY+.09,z,.46,.2,.37,i%2?'stone':'fieldstone');
      if(x>38.3&&x<42.9)continue;
      for(let j=0;j<5;j++){
        const a=j*1.26+i,h=.94+.25*Math.cos(i*3+j);
        const leaf=clump(x+.34*Math.cos(a),bedY+h,z+.34*Math.sin(a),.17,h,.16,['sage','leaf','shade'][j%3]);
        leaf.rotation.set(.42*Math.sin(a),0,-.42*Math.cos(a));
      }
    }
    for(const x of [6,9,12,15,18])clump(x,upper+.96,-22,2.98,1.76,1.85,'blueFir',1);
    for(const x of [37.2,40,42.8])clump(x,terrace+.65,1.14,1.68,1.2,.91,'leaf',1);
    box(-1.42,-1.62,25.8,43.44,.55,'eave',17.03);
    homeAttic.roof({slope,pipe,cylinder,box});
    homeAttic.vents({T,materials,state,box},true);
    if(state.atticErv)homeAttic.ervTerminals({box,cylinder});
    box(22.95,26.36,22.84,11.78,.27,'eave',8.01);
    const peak=[17.1,16.68],rear=[1.05,12.46],street=[39.85,8.53];
    const roofY=z=>{
      const [end,y]=z<peak[0]?rear:street;
      return peak[1]+(z-peak[0])*(y-peak[1])/(end-peak[0]);
    };
    for(const [z,y] of [rear,street]){
      slope([[22.91,y,z],[47.3,y,z],[47.3,peak[1],peak[0]],[22.91,peak[1],peak[0]]],'shingles');
      box(22.9,z-.15,24.4,.32,.56,'eave',y-.55);
    }
    cylinder(45.8,22,.22,1.34,'steel',roofY(22)-.33);
    cylinder(45.8,22,.32,.13,'ridge',roofY(22)+.95);
    if(state.solar){
      const {width,length,depth}=panel,gap=1/12;
      const run=street[0]-peak[0],rise=peak[1]-street[1],pitch=Math.atan2(rise,run);
      const sin=Math.sin(pitch),cos=Math.cos(pitch),bottom=Math.hypot(run,rise)-2;
      const left=26.15,span=5*width+4*gap;
      color('pvEdge',0x10141a,.48);
      materials.pvGlass=new T.MeshStandardMaterial({map:solarGlass(T),roughness:.36,metalness:.16});
      const place=(m,x,d,lift,angle=pitch)=>{
        m.position.set(x,peak[1]-d*sin+lift*cos,peak[0]+d*cos+lift*sin);
        m.rotation.x=angle;
      };
      for(let row=0;row<state.panels/5;row++){
        const d=bottom-length/2-row*(length+gap);
        for(const side of [-1,1]){
          place(box(0,0,span-.56,.14,.18,'pvEdge'),left+span/2,d+side*length*.29,1/3-.09);
          for(let col=0;col<5;col++)place(box(0,0,.24,.52,.17,'pvEdge'),left+width/2+col*(width+gap),d+side*length*.29,.08);
        }
        for(let col=0;col<5;col++){
          const x=left+width/2+col*(width+gap);
          const rim=box(0,0,width,length,depth,'pvEdge');
          place(rim,x,d,1/3+depth/2);
          const face=mesh(new T.PlaneGeometry(width-.08,length-.08),'pvGlass');
          face.userData.solarPanel=true;
          place(face,x,d,1/3+depth+.003,pitch-Math.PI/2);
        }
      }
    }
    box(22.9,15.4,4.22,22.75,.9,'siding',8.02);
    box(22.9,37.85,22.9,.32,.78,'cedar',7.71);
    const knee=26.36,kneeY=6.75+bonusRoof.height(knee-15.68);
    for(const [x,frontX] of [[23.14,23.14],[45.45,45.88]]){
      slope([[x,12.49,2.49],[x,roofY(2.49),2.49],[x,roofY(15.68),15.68],[x,12.49,15.68]],'siding');
      slope([[x,14.75,15.68],[x,roofY(15.68),15.68],[x,peak[1],peak[0]],[x,roofY(knee),knee]],'siding');
      slope([[x,14.75,15.68],[x,roofY(knee),knee],[x,kneeY,knee]],'siding');
      slope([[frontX,8,knee],[frontX,roofY(knee),knee],[frontX,roofY(garageFace),garageFace],[frontX,8,garageFace]],'siding');
      if(frontX!==x)slope([[x,8,knee],[x,roofY(knee),knee],[frontX,roofY(knee),knee],[frontX,8,knee]],'siding');
    }
    box(45.2,2.63,.23,13.05,1.04,'siding',3.5);
    box(45.43,15.68,.44,knee-15.68,.06,'siding',8);
    for(const x of [22.8,47.18])for(const [z,y]of [rear,street])pipe([x,y-.13,z],[x,peak[1]-.13,peak[0]],.21,'eave');
    box(22.9,39.99,24.4,.31,.31,'eave',8.19);
    box(-1.42,-1.96,25.8,.35,.32,'eave',17.17);
    box(23.9,.61,23.4,.31,.31,'eave',rear[1]-.35);
    function downspout(points){
      for(let i=1;i<points.length;i++)pipe(points[i-1],points[i],.145,'eave');
    }
    downspout([[45.57,8.26,40.13],[45.57,7.65,40.13],[45.57,6.91,38.46],[45.57,.58,38.46],[45.57,.13,39.25]]);
    downspout([[23.24,17.31,-1.77],[23.24,16.78,-1.77],[23.24,16.2,-.46],[23.24,rear[1]+.78,-.46],[23.24,rear[1]+.23,1.18]]);
    for(const [x,y,sign] of [[28.33,5.98,-1],[28.75,5.28,1]]){
      const z=rearWell.z-.47;
      pipe([x,3.33,rearWell.z],[x,3.33,z],.09,'hp');
      pipe([x,3.33,z],[x,y,z],.09,'hp');
      pipe([x,y,z],[x+sign*.19,y,z-.24],.09,'hp');
    }
    box(-.25,-.23,23.43,40.56,.94,'ridge',8.05);
    box(-.26,0,.03,38.19,1.06,'siding',8);
    for(const z of [0,38.19])for(const x of [-.3,22.62])box(x,z,.29,.3,8.12,'eave',0);
    box(...shedCorner,shedDepth,9.2,5.55,'fieldstone',terrace);
    box(...shedCorner,shedDepth,9.2,.26,'post',terrace+5.55);
    box(43.99,shedZ-.01,8.42,9.22,1.07,'trunk',terrace+5.20).rotation.z=-.109;
    box(43.31,shedZ-.45,9.78,10.1,.28,'shingles',terrace+6.25).rotation.z=-.109;
    box(43.83,shedZ+4.24,.22,3.53,5.35,'eave',terrace);
    for(let i=0;i<7;i++)box(43.79,shedZ+4.33+i*.48,.04,.46,5.15,'trunk',terrace+.04);
    for(const y of [1.02,4.05])box(43.72,shedZ+4.35,.085,3.31,.18,'iron',terrace+y);
    box(43.63,shedZ+7.16,.12,.13,.29,'steel',terrace+2.52);
    for(const x of [41.37,42.9])box(x-.72,-21.08,1.44,1.57,.07,'stone',terrace);
    cylinder(shedX+shedDepth+1.25,shedZ-1.25,.35,24,'post',terrace).name='Shed pole';
    for(let i=0;i<4;i++)clump(46.9,terrace+2.8+i*3.15,-13.1,1.84-.25*i,3.9,1.94-.22*i,'shade',1);

    const binBack=29.6,woodShedZ=binBack-9.2;
    materials.shedBoards=materials.siding.clone();
    materials.shedBoards.color.multiplyScalar(.69);
    box(46.36,woodShedZ,.14,9.2,7-low,'shedBoards',low);
    box(46.5,woodShedZ+.14,2.8,8.92,.12,'wood',low);
    for(const z of [woodShedZ,binBack-.14])box(46.5,z,2.81,.14,7-low,'shedBoards',low);
    for(const x of [46.51,49.13])box(x,woodShedZ+.14,.17,8.92,.2,'wood',6.68);
    for(const z of [woodShedZ+.15,binBack-.34])box(46.51,z,.19,.19,6.8,'wood',low+.12);
    for(const z of [woodShedZ+.32,binBack-.44])for(const y of [.12,3.2,6.5])
      box(46.54,z,2.58,.12,.15,'wood',y);
    box(46.5,woodShedZ+.14,2.8,8.92,.12,'wood',6.88);
    for(const z of [woodShedZ,binBack])
      slope([[46.36,7,z],[46.36,7.37,z],[49.31,7,z]],'shedBoards');
    box(46.36,woodShedZ+.01,.06,9.18,.37,'shedBoards',7);
    box(46.18,woodShedZ-.22,3.4,9.64,.22,'shingles',7.17).rotation.z=-.125;
    box(49.45,woodShedZ-.20,.12,9.60,.18,'eave',6.94);
    for(const side of [1,-1]){
      const hinge=side===1?woodShedZ+.14:binBack-.14;
      arrange(49.26,hinge,state.outdoors==='storage'?side*2:0,()=>{
        const start=side===1?0:-4.45;
        box(-.06,start,.11,4.45,7,'shedBoards',low+.1);
        for(let i=0;i<9;i++)box(.05,start+.05+i*.53,.055,.06,7,'shedBoards',low+.1);
        for(const y of [1.04,5.83]){
          box(.105,side===1?0:-.44,.06,.44,.12,'iron',y);
          box(-.15,start+.05,.09,4.35,.17,'wood',y);
        }
        box(.105,side*4.23-.04,.09,.08,.42,'steel',3.12);
      }).name='Attached shed door';
    }

    materials.fenceBoards=materials.siding.clone();
    materials.fenceBoards.color.multiply(new T.Color(.77,1.03,1.25));
    box(45.92,binBack,3.29,4.5,.09,'concrete',low);
    box(45.92,binBack,.44,.13,5.35,'fenceBoards',low);
    for(let i=0;i<12;i++)box(49.04,binBack+i*.36,.15,.34,5.35,'fenceBoards',low);
    for(let i=0;i<9;i++)box(45.94+i*.36,33.92,.34,.16,5.24,'fenceBoards',low+.11);
    for(const z of [29.74,33.64])box(48.78,z,.25,.25,5.44,'shedBoards',low);
    for(const y of [1.08,4.42]){
      box(48.94,29.7,.1,4.22,.13,'eave',y);
      box(45.99,34.08,2.99,.09,.13,'eave',y);
    }
    box(48.67,34.09,.42,.1,.18,'steel',3.1);
    box(46.46,30.54,2.05,2.48,3.29,'grille',low+.26);
    box(46.38,30.45,2.21,2.66,.18,'iron',low+3.55);
    for(const x of [46.8,48.08])box(x,30.67,.09,2.06,.06,'grille',low+3.73);
    pipe([46.57,low+3.58,30.36],[48.4,low+3.58,30.36],.08,'grille');
    for(const x of [46.38,48.59])cylinder(x,30.81,.37,.16,'iron',low+.29).rotation.z=Math.PI/2;
    const ventY=roofY(14)-.46;
    pipe([45.62,terrace,14],[45.62,ventY-.3,14],.135,'hp');
    pipe([45.62,ventY-.3,14],[47.64,ventY,14],.135,'hp');
    pipe([47.64,ventY,14],[47.64,ventY+1.6,14],.135,'hp');
    function tree(x,z,y,size,h=size*.65){
      pipe([x,y,z],[x+.26,y+h,z-.23],size*.031,'trunk');
      for(let i=0;i<5;i++){
        const a=i*2.4,dx=Math.sin(a)*size*.19,dz=Math.cos(a)*size*.19;
        pipe([x,y+.48*h,z],[x+dx,y+h+.21,z+dz],size*.016,'trunk');
        clump(x+dx,y+h+rand()*3,z+dz,size*.235,size*.24,size*.23,['leaf','shade','sage','leaf','shade'][i],1);
      }
      clump(x,y+h+size*.18,z,size*.28,size*.245,size*.28,'leaf',1);
    }
    for(const [x,z,size,height] of [[-.8,44,22],[-20,-28,24],[-21,-54,31],
      [3,-53,30],[-7,-62,27],[55.7,-61,26],[35.4,-27,27,26.5],[33.4,-34.3,22],
      [56.9,18,21],[-13,16,19],[-28,-68,26],[61,-63,29]]){
      if(service&&x>30||(sideView||state.outdoors==='back')&&x<0&&z>0||(rampView||state.outdoors==='shed')&&x>53&&z>0)continue;
      tree(x,z,groundY(x,z)+grade(z)-.08,size,height);
    }
    for(const [x,z,w,h,mat] of [
      [36.8,-25.8,2.4,1.05,'blueFir'],[39.1,-26.9,1.9,.87,'blueTip'],
      [41.8,-49.3,1.75,.86,'shade'],[43.6,-49.8,1.1,1.08,'leaf'],
      [52,-55,1.8,1.15,'leaf'],[54,-54.4,1.45,.82,'sage'],
      [35,-65.6,1.05,2.85,'pillar'],[41.5,-68.1,1.44,1.2,'shade'],[44,-68.1,2.05,1.55,'leaf']
    ])clump(x,groundY(x,z)+h*.61,z,w,h,w*.72,mat,1);
    const units=[];
    function equipment(x,z,y,side){
      const hp=state.system!=='gas',shift=state.system==='water'?4.76:2.82;
      box(x-1.87,z-2,3.74,4,.22,'capstone',y);
      const fan=(a,b,c,rot)=>{
        const disc=cylinder(a,c,1.02,.12,'grille',b-.06);disc.rotation.z=rot;
        const hub=cylinder(a+(rot ? .08 : 0),c,.24,.14,'steel',b-.04);hub.rotation.z=rot;
        for(let j=-4;j<=4;j++){
          const half=Math.sqrt(.97-j*j*.04),v=j*.2;
          if(rot)box(a+.07,c-half,.035,half*2,.033,'steel',b+v);
          else box(a-half,c+v,2*half,.03,.035,'steel',b+.074);
        }
      };
      if(!hp){
        box(x-1.35,z-1.35,2.7,2.7,2.64,'compressor',y+.22);
        for(let i=0;i<13;i++)box(x-1.39,z-1.39,2.78,2.78,.103,'grille',y+.33+i*.18);
        for(const a of [-1.31,1.31])for(const b of [-1.31,1.31])box(x+a-.11,z+b-.11,.22,.22,2.58,'steel',y+.22);
        box(x-1.41,z-1.41,2.82,2.82,.19,'steel',y+2.77);fan(x,y+3.01,z,0);
      }else{
        for(const j of [-1.1,1.1])box(x-.88,z+j-.15,1.76,.3,.66,'iron',y+.22);
        box(x-.8,z-1.77,1.6,3.54,shift,'hp',y+.88);
        for(const lift of state.system==='water'?[2.1,4.37]:[2.25])fan(x+.825,y+lift,z-.4,Math.PI/2);
        box(x+.81,z+.84,.04,.64,.19,'accentAC',y+shift+.42);
        for(let i=0;i<11;i++)box(x-.62+i*.123,z-1.8,.072,.04,shift-.46,'compressor',y+1.13);
      }
      const label=!hp?'AC unit':state.system==='water'?'Shared heat pump':side?'Side heat pump':'Rear heat pump';
      units.push([side?'service':'window',label,x,y+(hp?shift+1.9:4.1),z]);
    }
    if(state.system!=='water')equipment(26.8,-.36,terrace,false);
    equipment(48.46,4.52,terrace,true);
    if(state.outdoors==='lot'&&state.system==='split'){
      units.shift();
      units[0][1]='2 heat pumps';
    }
    if(state.privacy){
      const {base,extra}=planting(state.spacing);
      const plants=state.wrap?base.list.concat(extra.list):base.list;
      for(const {x,z,kind} of plants){
        if(service&&x>42||rampView&&x>48&&z>-25||sideView&&x<0&&z>-20||state.outdoors==='shed'&&x>50&&z>-40)continue;
        const y=groundY(x,z)+grade(z);
        const screen=z===screenZ&&state.grown;
        const h=(state.grown?(kind?18:21):5)*(.91+rand()*.14),w=state.grown?(kind?2.1:screen?1.92:1.5):.88;
        const dark=kind?'pillar':'blueFir',light=kind?'limeTip':'blueTip';
        mesh(new T.CylinderGeometry(.16,.19,1.3,7), 'trunk',x,y+.56,z);
        const profile=screen?[[0,.012],[.96,.02],[1,.3],[.88,.63],[.5,.86],[0,1]]:
          kind?[[0,.03],[.81,.05],[1,.25],[.91,.62],[.66,.86],[.25,.98],[0,1]]:[[0,.04],[.68,.06],[1,.32],[.87,.63],[.5,.86],[0,1]];
        const geo=new T.LatheGeometry(profile.map(([r,t])=>new T.Vector2(r*w,t*h)),9);
        geo.rotateY(rand()*6);
        if(screen)geo.scale(1,1,1.08/w);
        mesh(geo,dark,x,y,z);
        const depth=screen?1:w;
        for(let j=0;j<5;j++){
          const a=j*2.4,t=.27+j*.096,s=1-t*.45;
          const tuft=clump(x+Math.cos(a)*w*.79*s,y+h*t,z+Math.sin(a)*depth*.79*s,depth*.59*s,h*.19,depth*.59*s,j%2?dark:light);
          tuft.rotation.z=Math.cos(a)*w*.38/h;
        }
      }
    }
    return {units,gate};
  }
  return {finish,views,eyes,systems,defaults,settings,camera,systemInfo,counts,planting,make,surroundings,solarSize,grade,driveDrop};
})();
