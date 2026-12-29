function furnishDining({T,g,box,cylinder,pipe,fabric,arrange,materials:m,state,detail}){
  const inch=1/12, floor=.04, length=state.tableLength, count=state.chairCount;
  g.name='Article · Seno and Nosh';
  m.seno=m.wood.clone();m.seno.color.set(m.wood.map?'#b97e5a':'#80482e');m.seno.roughness=.4;
  m.nosh=m.linen.clone();m.nosh.color.set('#406083');
  m.noshEdge=m.nosh.clone();m.noshEdge.color.multiplyScalar(.72);
  function tapered(bottom,top,baseRadius,topRadius,key='seno'){
    const a=new T.Vector3(...bottom),b=new T.Vector3(...top);
    const post=new T.Mesh(new T.CylinderGeometry(topRadius,baseRadius,a.distanceTo(b),14),m[key]);
    post.position.copy(a).lerp(b,.5);
    post.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize());
    post.castShadow=post.receiveShadow=true;
    return post;
  }
  const top=floor+29*inch,half=length/24,side=37.5/24;
  const base=length===90.5?9.75*inch:0;
  function panel(x,w){
    const slab=box(x,-side,w,2*side,inch,'seno',top-inch);
    slab.name='Seno top';
  }
  panel(base-35.5*inch,71*inch);
  for(const sign of [-1,1]){
    const leaf=length===110||(sign<0&&length===90.5);
    if(leaf)panel(sign===1?half-19.5*inch+.005:-half,19.5*inch-.005);
    box(base-2.51,sign*1.12-.065,5.02,.13,.2,'seno',top-inch-.2);
    for(const end of [-1,1]){
      if(leaf)box(base+(sign<0?-4.15:2.15),end*.93-.042,2,.084,.088,'iron',top-inch-.094);
      g.add(tapered([base+sign*2.82,floor,end*1.365],[base+sign*2.41,top-inch,end*1.105],.064,.116));
    }
    box(base+sign*2.4-.05,-1.08,.1,2.16,.13,'seno',top-inch-.14);
  }
  function chair(x,z,angle){
    arrange(x,z,angle,chair=>{
      chair.name='Nosh';
      const seat=floor+19*inch;
      for(const s of [-1,1]){
        chair.add(tapered([s*.711,floor,.765],[s*.665,seat-.12,.67],.041,.069));
        chair.add(tapered([s*.74,floor,-.775],[s*.671,seat+.25,-.568],.046,.073));
        box(s*.664-.048,-.595,.096,1.285,.189,'seno',seat-.35);
      }
      box(-.685,-.59,1.37,.096,.155,'seno',seat-.317);
      box(-.673,.38,1.346,.089,.123,'seno',seat-.329);
      fabric(0,.208,1.656,16*inch,.158,'nosh',seat-.158,.077);
      fabric(0,.208,1.63,1.30,.046,'noshEdge',seat-.167,.022);
      const back=fabric(0,-.667,20*inch,.197,1.11,'nosh',floor+17.7*inch,.092);
      const geo=back.geometry,p=geo.attributes.position;
      for(let i=0;i<p.count;i++){
        const a=p.getX(i),b=p.getY(i);
        p.setX(i,a*(.965-.063*b));
        p.setZ(i,p.getZ(i)+a*a*.113-b*.19);
      }
      geo.computeVertexNormals();
    });
  }
  const perSide=length===110?count/2:count/2-1;
  const spacing=perSide===4?29:perSide===3?(length===71?21:25):28;
  for(const sign of [-1,1]){
    for(let i=0;i<perSide;i++){
      const x=(i-(perSide-1)/2)*spacing*inch;
      const aligned=Math.abs(Math.abs(x-base)-2.5)<.94;
      chair(x,sign*(side+(aligned?.93:.53)),sign<0?0:Math.PI);
    }
    if(length!==110)chair(sign*(half+.53),0,-sign*Math.PI/2);
  }
  m.ceramicVase=m.paintWhite.clone();m.ceramicVase.color.set('#ebe2cb');
  m.sprig=m.wall.clone();m.sprig.color.set('#5e7653');
  g.add(tapered([0,top,0],[0,top+.43,0],.244,.188,'ceramicVase'));
  cylinder(0,0,.13,.16,'ceramicVase',top+.43);
  for(let i=0;i<7;i++){
    const a=i*2.4,x=.42*Math.sin(a),z=.3*Math.cos(a),y=top+1.02+.25*Math.sin(i*4);
    pipe([0,top+.48,0],[x,y,z],.011,'sprig');
    for(const t of [.7,1]){
      const leaf= new T.Mesh(new T.SphereGeometry(1,9,7),m.sprig);
      leaf.scale.set(.112,.055,.195);leaf.position.set(x*t,top+.48+(y-top-.48)*t,z*t);
      leaf.rotation.set(.52,a,.42);g.add(leaf);
    }
  }
  if(detail){
    const glow=new T.PointLight(0xffe5c4,19,12,2);glow.position.set(0,6.8,0);g.add(glow);
  }
}

const hostingLayouts={
  social:{
    name:'Conversation',lounge:true,
    sofa:[[20.74,3.67,9.22],[13.43,2.04,5.6]],entry:[[5.46,4.81,12.23],[17.88,2.68,6.87]],
    action:'Across the room',view:[[11.6,3.52,5.08],[20.7,1.84,10.02]]
  },
  board:{
    name:'Catan night',
    sofa:[[20.74,3.67,9.22],[13.53,2.6,8.1]],entry:[[9.44,4.87,12.91],[14.49,2.48,6.43]],
    action:'Sit at the game table',view:[[13.53,4.19,11.46],[13.53,2.51,8.1]]
  },
  darts:{
    name:'Darts',
    sofa:[[20.74,3.67,9.22],[5.2,4.46,7.66]],entry:[[14.87,5.02,11.21],[5.4,3.53,7.23]],
    action:'Stand at the throw line',view:[[13.61,5.33,7.47],[4.98,5.1,7.47]]
  },
  pool:{
    name:'Pool',
    sofa:[[20.73,3.52,9.95],[11.18,2.39,7.13]],entry:[[14.31,5.05,13.62],[11.3,2.4,7.25]],
    action:'Look down the table',view:[[6.22,4.22,7.21],[12.6,2.29,7.21]]
  },
  fireside:{
    name:'Fireside',lounge:true,
    sofa:[[20.74,3.67,9.22],[13.53,2.11,4.35]],
    action:'From the Eames chair',view:[[13.34,3.47,2.89],[19.56,2.41,8.34]]
  }
};


function boardTable({T,group,m,finish,box,cylinder,oval,light,detail}){
  const x=13.53,z=8.1,R=26/12;
  group.name='Game night · six seats';
  cylinder(x,z,1.04,.13,'walnut',.093);
  cylinder(x,z,.53,2.02,'walnut',.222);
  for(let i=0;i<18;i++){
    const a=i*Math.PI/9;
    cylinder(x+.525*Math.cos(a),z+.525*Math.sin(a),.044,1.87,'teak',.3);
  }
  cylinder(x,z,1.41,.18,'walnut',2.106);
  cylinder(x,z,R,.235,'walnut',2.265);
  cylinder(x,z,1.958,.012,'brass',2.5);
  cylinder(x,z,1.932,.016,'felt',2.51);
  const rim=new T.Mesh(new T.TorusGeometry(2.027,.08,10,72),m.walnut);
  rim.position.set(x,2.516,z);rim.rotation.x=Math.PI/2;group.add(rim);
  const tones=['saffron','fern','eucalyptus','bay','terracotta'];
  const players=['brickTeam','goldTeam','blueTeam','book','fern','coalTeam'];
  for(const [key,tint] of [['brickTeam','#cf4129'],['goldTeam','#fbb128'],['blueTeam','#297eb7'],['coalTeam','#262e3f']])finish(key,'wall',tint);
  const r=.249;
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
    if(Math.abs(i+j)>2)continue;
    const px=x+r*Math.sqrt(3)*(i+j/2),pz=z+1.5*j*r;
    const tile=new T.Mesh(new T.CylinderGeometry(r-.006,r-.006,.043,6),m[(i===0&&j===0)?'sandstone':tones[(14+i*2-j)%5]]);
    tile.position.set(px,2.548,pz);tile.castShadow=tile.receiveShadow=true;group.add(tile);
    if(i===0&&j===0){cylinder(px,pz,.056,.13,'foundry',2.568);oval(px,2.71,pz,.068,.068,.068,'foundry');continue}
    cylinder(px,pz,.093,.012,'book',2.57);
    if(detail)for(let k=0;k<2+(i+2)%3;k++)cylinder(px+.041*Math.cos(k*1.57),pz+.041*Math.sin(k*1.57),.011,.005,'foundry',2.582);
  }
  players.forEach((key,i)=>{
    const a=i*Math.PI/3,s=Math.sin(a),c=Math.cos(a);
    const px=x+s*1.535,pz=z+c*1.535;
    box(px-.245,pz-.152,.49,.304,.036,'book',2.53).rotation.y=a;
    box(px-.208,pz-.119,.416,.238,.01,key,2.568).rotation.y=a;
    for(const t of [.19,.32,.45]){
      const b=a+t;
      box(x+1.17*Math.sin(b)-.051,z+1.17*Math.cos(b)-.051,.102,.102,.103,key,2.53).rotation.y=b;
    }
  });
  for(const dx of [1.32,1.52]){
    box(x+dx,z-.08,.145,.145,.145,'brickTeam',2.53).rotation.y=dx*3;
    for(const n of [-.028,.028])cylinder(x+dx+.072+n,z+n,.013,.005,'book',2.676);
  }
  light(x,6.36,z,0xffe7c3,9.3,7);
}

function dartLane({T,group,m,box,cylinder,light,photoMaps}){
  const x=4.98,z=7.47,y=.04+68/12,line=x+93.25/12;
  box(4.703,z-1.65,.098,3.3,4.06,'walnut',y-2.03);
  for(const side of [-1,1])box(4.807,z+side*1.43-.029,.041,.058,3.82,'brass',y-1.91);
  function disc(radius,front,depth,key){
    const part=cylinder(0,0,radius,depth,key,0);
    part.position.set(front-depth/2,y,z);part.rotation.z=-Math.PI/2;
  }
  disc(1.18,x-.102,.095,'foundry');disc(.754,x-.008,.104,'iron');
  if(!photoMaps.has('dartboard')){
    const canvas=document.createElement('canvas');canvas.width=canvas.height=768;
    const ctx=canvas.getContext('2d');ctx.translate(384,384);
    function band(inner,outer,start,end,color){
      ctx.beginPath();ctx.arc(0,0,outer,start,end);
      ctx.arc(0,0,inner,end,start,true);ctx.closePath();
      ctx.fillStyle=color;ctx.fill();ctx.strokeStyle='#c2b6a3';ctx.lineWidth=1.6;ctx.stroke();
    }
    const circle=Math.PI*2;
    band(0,382,0,circle,'#242425');
    const red='#d93e2d',green='#047953';
    ctx.font='500 42px Arial';ctx.textAlign='center';ctx.textBaseline='middle';
    [20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5].forEach((number,i)=>{
      const angle=-Math.PI/2+i*circle/20,a=angle-circle/40,b=angle+circle/40;
      band(26,289,a,b,i%2?'#f6dda7':'#201e1d');
      for(const radius of [169,278])band(radius,radius+13,a,b,i%2?green:red);
      ctx.fillStyle='#fff6ed';ctx.fillText(number,333*Math.cos(angle),333*Math.sin(angle));
    });
    band(0,27,0,circle,green);band(0,11,0,circle,red);
    const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;photoMaps.set('dartboard',tex);
  }
  m.target=new T.MeshStandardMaterial({map:photoMaps.get('dartboard'),transparent:true,alphaTest:.5});
  const board=new T.Mesh(new T.PlaneGeometry(1.512,1.512),m.target);
  board.name='Steel-tip board';board.position.set(x,y,z);board.rotation.y=Math.PI/2;group.add(board);
  box(x,z-1.33,line-x,2.66,.018,'felt',.047);
  for(const side of [-1,1])box(x,z+side*1.28-.025,line-x,.05,.006,'book',.066);
  box(line-.085,z-1.54,.085,3.08,.049,'brass',.045).name='Throw line';
  for(const i of [-1,1])box(line-.31,z+i*1.38-.044,.33,.088,.012,'walnut',.053);
  box(4.79,z-1.32,.3,2.64,.095,'foundry',y+1.88);
  box(4.9,z-1.23,.165,2.46,.025,'shade',y+1.852);
  light(5.57,y+.86,z,0xffecce,2.06,3.85);
}

function poolTable({group,finish,box,cylinder,pipe,oval,light,state,detail}){
  const x=11.22,z=7.2,y=.04+32/12,fx=34/12,fz=16/12;
  for(const side of [-1,1]){
    const leg=x+side*2.1;
    for(const s of [-1,1]){
      box(leg-.11,z+s*1.073-.094,.22,.188,y-.39,'foundry',.04);
      pipe([leg,y-.44,z+s*1.073],[leg-side*1.11,1.16,z+s*1.073],.04,'steel');
      cylinder(leg,z+s*1.073,.15,.079,'iron',.045);
    }
    box(leg-.076,z-1.13,.152,2.26,.33,'foundry',.48);
  }
  box(x-3,z-1.5,6,3,.36,'walnut',y-.51);
  box(x-fx,z-fz,fx*2,fz*2,.027,'felt',y-.151).name='Pool playfield';
  for(const s of [-1,1]){
    box(x-3,z+s*(1.5-1/12)-1/12,6,1/6,.16,'foundry',y-.16);
    box(x+s*(3-1/12)-1/12,z-fz,1/6,2*fz,.16,'foundry',y-.16);
    for(let n=-3;n<4;n++)if(n)cylinder(x+n*fx/4,z+s*1.41,.023,.007,'book',y);
    for(let n=-1;n<=1;n++)cylinder(x+s*2.91,z+n*fz/2,.023,.007,'book',y);
    for(const d of [-1,0,1]){
      cylinder(x+d*2.815,z+s*1.33,.164,.024,'brass',y+.001);
      cylinder(x+d*2.815,z+s*1.33,.151,.023,'foundry',y+.026);
    }
  }
  const colors=['#ffbc18','#2c6aa8','#ae2424','#6d4483','#ee6e20','#2a7b59','#873527','#151c21'];
  colors.forEach((color,i)=>finish('ball'+i,'appliance',color).roughness=.2);
  const r=.085;
  let n=0;
  for(let row=0;row<5;row++)for(let k=0;k<=row;k++){
    const px=x+1.02+row*r*1.79,pz=z+(k-row/2)*r*2.055;
    const id=n===4?7:n===7?4:n%8;
    oval(px,y-.124+r,pz,r,r,r,'ball'+id);
    if(n>=8)oval(px,y-.124+r,pz,r*.85,r*1.015,r*.85,'book');
    n++;
  }
  oval(x-1.38,y-.124+r,z,r,r,r,'book');
  const end=x-state.cue/24,tip=x+state.cue/24,rest=y-.073;
  pipe([tip-.04,rest-.022,z-1.04],[end,rest,z-1.04],.026,'teak');
  pipe([end+1.06,rest,z-1.04],[end,rest,z-1.04],.051,'walnut');
  pipe([tip-.044,rest-.022,z-1.04],[tip,rest-.022,z-1.04],.026,'bay');
  light(x,6.6,z,0xffe9c9,10,8);
  if(!detail||!state.cueSpace)return;
  const reach=state.cue/12,left=x-fx-reach,right=x+fx+reach,near=z-fz-reach,far=z+fz+reach;
  const leftEnd=Math.max(4.79,left),hearth=state.stoveFinish==='stone'&&right>17.66;
  const rightEnd=hearth?17.59:right;
  for(const b of [near,far])box(leftEnd,b-.039,right-leftEnd,.078,.014,'felt',.055);
  box(leftEnd,near,.078,far-near,.017,left<4.69?'terracotta':'felt',.058);
  box(right-.078,Math.max(near,4.88),.078,far-Math.max(near,4.88),.017,right>18.33?'terracotta':'felt',.058);
  if(hearth){
    box(rightEnd-.066,near,.105,4.94-near,.024,'terracotta',.06);
    box(rightEnd,4.87,right-rightEnd,.078,.024,'terracotta',.06);
    for(let i=near;i<4.77;i+=.29)box(rightEnd-.28,i,.28,.076,.025,'terracotta',.06);
  }else box(right-.078,near,.078,4.89-near,.017,'felt',.058);
  if(left<4.69)for(let i=near;i<far;i+=.29)box(leftEnd,i,.32,.068,.024,'terracotta',.06);
  if(state.layout!=='existing'&&far>13.31)box(6,far-.049,6.78,.099,.03,'terracotta',.06);
}
