const bonusRoof=(()=>{
  const wall=.284,lowWall=(744-44)/65.3-.23,high=8,low=5.5;
  const pitch=(high-low)/(lowWall-wall);
  const height=z=>high-(z-wall)*pitch;
  return {wall,lowWall,high,low,height,angle:Math.atan(pitch)};
})();
const rackCenter=4,barLength=6;
const rackDepth=folded=>folded?9:26.75; // inches through the J-cups

const studioScenes={
  both:{gym:.85,desk:.82,task:true},
  gym:{gym:1,desk:.16,task:false},
  sew:{gym:.16,desk:1,task:true}
};
function studioLights({T,box,materials:m,state,room}){
  const scene=studioScenes[state.lightScene];
  function light(name,x,y,z,strength,range,target=[x,0,z]){
    const source=new T.SpotLight(0xffefd7,strength,range,1.22,.84,2);
    source.name=name;
    source.position.set(x,y,z);
    source.target.position.set(...target);
    room.add(source,source.target);
  }
  for(const zone of ['gym','desk']){
    const level=scene[zone],face='studio-'+zone;
    m[face]=m.lightTube.clone();
    m[face].color.set('#918d84');
    m[face].emissive.set('#fff1d4').multiplyScalar(level);
    const gym=zone==='gym';
    for(const [x,z] of gym?[[1.12,3.5],[8.96,3.5]]:[[11.54,1.48],[11.54,5.62]]){
      const y=.04+bonusRoof.height(z);
      const panel=(w,d,h,mat)=>{
        const m=box(x-w/2,z-d/2,w,d,h,mat,y-h-.006);
        m.rotation.x=bonusRoof.angle;m.castShadow=false;
        return m;
      };
      panel(gym?.62:4,gym?4:.62,.119,'rack');
      panel(gym?.5:3.88,gym?3.88:.5,.138,face).name='Sloped light';
      light(zone+' ceiling light',x,y-.3,z,level*52,12);
    }
  }
  light('Needle light',11.45,3.91,2.94,scene.task?2.2:0,2.9,[11.5,2.71,3.45]);
}

function furnishStudio({T,box,pipe,cylinder,fabric,materials:m,state,edge,floorShade,arrange}){
  const base=.04;
  function paint(name,color,roughness=.65,metalness=0){
    m[name]=new T.MeshStandardMaterial({name,color:state.photos?color:m.cap.color,roughness,metalness});
    m[name].envMapIntensity=.28;
  }
  paint('rack','#262a2e',.45,.48);
  paint('rubber','#353839',.92);
  paint('moss','#526e61');
  paint('sage','#98ad95');
  paint('amber','#cf8045');
  paint('porcelain','#fffaf3',.38);
  paint('clay','#b44e36');
  paint('graphite','#181b1e');
  if(state.photos){
    m.rubber.normalMap=m.carpet.normalMap;
    m.rubber.normalScale.setScalar(.28);
  }
  arrange(rackCenter,bonusRoof.wall,-Math.PI/2,()=>foldUpRack({box,pipe,base,folded:state.rackFolded})).name='Family wall rack';

  if(state.prxBench)arrange(rackCenter,bonusRoof.wall,0,()=>{
    const folded=state.benchFolded||state.rackFolded;
    box(-.45,0,.9,.055,.58,'rack',base+.83);
    for(const x of [-.37,.37])for(const y of [.98,1.34])pipe([x,y,.055],[x,y,.08],.034,'steel');
    pipe([-.29,base+1.09,.13],[.29,base+1.09,.13],.062,'steel');
    if(folded){
      box(-.085,.07,.17,.09,4,'rack',base+1.05);
      fabric(0,.24,1,.186,45/12,'graphite',base+16/12,.052);
      for(const y of [1.6,4.7])pipe([-.47,y,.097],[.47,y,.097],.06,'rack');
    }else{
      box(-.085,.1,.17,4.94,.136,'rack',base+1.09);
      fabric(0,40.5/12,1,45/12,2.5/12,'graphite',base+14.5/12,.052);
      for(const z of [1.7,4.9]){
        box(-.08,z-.07,.16,.14,1.06,'rack',base+(z>2?.11:.07));
        const y=base+(z>2?.125:.085);
        pipe([-.47,y,z],[.47,y,z],.085,'rack');
        for(const s of [-1,1])pipe([s*.39,y,z],[s*.5,y,z],.088,'rubber');
        pipe([-.102,base+1.14,z],[.102,base+1.14,z],.038,'steel');
      }
    }
  }).name='PRx folding bench';
  sewingStation({box,pipe,cylinder,state,edge,floorShade,base});
}

function foldUpRack({box,pipe,base,folded}){
  const reach=rackDepth(folded)/12,front=reach-3.75/12,postX=front-1.5/12;
  const lift=folded?18/12:0,bottom=base+lift,barX=front+.14,barY=bottom+4.11;
  for(const side of [-1,1]){
    const z=side*22.5/12,hingeZ=z+side*.17;
    box(postX-.125,z-.125,.25,.25,73/12,'rack',bottom).name='PRx upright';
    box(postX-.13,z-.13,.26,.26,.058,'graphite',bottom);
    for(const h of [.73,5.48]){
      const y=base+h,pivot=3.5/12;
      box(0,z-4/12,.05,8/12,.45,'rack',y-.225);
      for(const offset of [-.26,.26])pipe([.05,y,z+offset],[.08,y,z+offset],.04,'steel');
      box(.05,hingeZ-.055,pivot,.11,.26,'rack',y-.13);
      const span=Math.hypot(postX-pivot,lift);
      const arm=box((pivot+postX-span)/2,hingeZ-.04,span,.08,.15,'rack',y+lift/2-.075);
      arm.rotation.z=Math.atan2(lift,postX-pivot);
      pipe([pivot,y,hingeZ-.08],[pivot,y,hingeZ+.08],.051,'steel');
      pipe([postX,y+lift,z-side*.14],[postX,y+lift,hingeZ+side*.07],.051,'steel');
    }
    for(let i=0;i<30;i++){
      const y=bottom+1+i/6;
      pipe([front,y,z],[front+.006,y,z],.026,'graphite');
    }
    box(front-.262,z-.103,.284,.206,.29,'graphite',barY-.15);
    box(front,z-.073,reach-front,.146,.067,'rack',barY-.113);
    box(reach-.058,z-.073,.058,.146,.135,'amber',barY-.046);
  }
  if(folded)return;
  const half=barLength/2;
  pipe([barX,barY,-half],[barX,barY,half],.046,'steel').name='6 ft barbell';
  for(const side of [-1,1]){
    const disc=(from,to,r,mat)=>pipe([barX,barY,side*from],[barX,barY,side*to],r,mat);
    disc(2.17,half-.005,.082,'steel');
    disc(2.14,2.23,.139,'iron');
    disc(2.24,2.4,.741,'graphite');disc(2.4,2.416,.62,'rubber');
    disc(2.416,2.43,.49,'graphite');disc(2.43,2.46,.19,'steel');
    disc(2.46,2.56,.133,'clay');
  }
  box(2.1,-3.2,4.32,6.4,.034,'rubber',base+.004).name='Training mat';
  for(const z of [-3.08,3.065])box(2.22,z,4.08,.014,.003,'sage',base+.04);
}

function boxSauna({box,arrange,materials:m,floorShade,base}){
  const w=53.54/12,d=34.25/12,h=47.05/12;
  const x=5.95,z=bonusRoof.lowWall-2.25/12-d;
  for(const [name,tone] of [['hemlock','#c69c68'],['hemlockEdge','#a47949']]){
    const mat=m[name]=m.wood.clone();
    if(m.wood.map){
      mat.color.setRGB(1.54,1.51,1.35);
      mat.emissive.set(tone).multiplyScalar(.37);
    }
  }
  floorShade?.edge({x:x+.1,z:z+d/2},{x:x+w-.1,z:z+d/2},d-.1);
  arrange(x,z,0,()=>{
    const wood='hemlock',edge='hemlockEdge',top=base+h;
    box(.035,.035,w-.07,d-.07,.12,edge,base);
    box(.07,.07,w-.14,d-.14,.06,wood,base+.12);
    const row=(h-.27)/10,door=.52*w;
    const board=(a,b,width,depth,y)=>{
      const uv=box(a,b,width,depth,row-.009,wood,y).geometry.attributes.uv;
      for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getY(i),uv.getX(i)+y*2);
    };
    for(let i=0;i<10;i++){
      const y=base+.12+i*row;
      board(.005,d-.105,w-.01,.105,y);
      board(0,.175,.112,d-.33,y);
      board(w-.112,.175,.102,d-.33,y);
      board(.02,.048,door-.02,.105,y);
      if(i<3||i>=8)board(door+.01,.06,w-door-.01,.1,y);
    }
    for(const a of [0,w-.105])for(const b of [.09,d-.155])box(a,b,.105,.085,h-.15,edge,base+.06);
    const mid=(door+w)/2,glassW=20.25/12,glassH=22.125/12,sill=base+.12+3*row;
    for(const side of [-1,1]){
      const a=side<0?door:mid+glassW/2;
      box(a,.035,(w-door-glassW)/2,.155,glassH+.02,wood,sill-.01);
    }
    for(const y of [sill-.085,sill+glassH])box(door,.03,w-door,.165,.085,edge,y);
    box(mid-glassW/2,.098,glassW,.025,glassH,'glass',sill);
    box(.2,d-.15,w-.4,.06,2.76,'iron',base+.34);
    for(let i=0;i<15;i++)box(.27+i*.273,d-.21,.052,.065,2.69,edge,base+.37);
    box(mid-.7,d-.24,.84,.065,.51,'ovenGlass',base+1.84);
    box(mid-.6,d-.257,.37,.02,.095,'lightTube',base+2.13);
    for(let i=0;i<4;i++)box(mid-.6+.149*i,d-.26,.092,.025,.055,'steel',base+1.96);
    box(door-.016,.026,.034,.068,h-.31,'iron',base+.14);
    for(const y of [base+.58,top-.63])box(.023,.012,.15,.045,.19,'steel',y);
    box(door-.36,.028,.18,.041,.78,'wood',base+1.52);
    box(door-.32,0,.1,.055,.62,wood,base+1.6);
    for(let i=0;i<5;i++)box(w-.013,.82+i*.09,.013,.048,.29,'iron',top-.71);
    box(.012,.01,w-.024,d-.02,.069,edge,top-.15);
    for(const a of [.015,door+.01])box(a,.04,(a<door?door:w-a)-.025,d-.08,.076,wood,top-.085);
    for(const b of [.018,d-.049])box(.035,b,w-.07,.031,.053,'steel',top-.078);
    for(let i=0;i<6;i++)box(w-1.5,d-.88+i*.087,.91,.042,.012,'iron',top-.012);
  }).name='Heavenly Heat BOX';
}

function sewingStation({box,pipe,cylinder,state,edge,floorShade,base}){
  const front=edge-.42-2.25;
  box(front,.46,2.25,6,.135,'wood',2.405).name='Sewing desk';
  box(front+.11,.58,1.97,1.31,2.365,'moss',base);
  for(let i=0;i<4;i++){
    const y=.19+i*.55;
    box(front+.04,.6,.085,1.27,.528,'sage',y);
    box(front-.02,.98,.065,.51,.049,'steel',y+.36);
  }
  box(front+.12,6.16,2.04,.15,2.365,'sage',base);
  box(front+2.03,1.89,.12,4.28,.55,'moss',1.85);
  floorShade?.edge({x:front+.5,z:1.22},{x:front+1.65,z:1.22},1.26);
  floorShade?.edge({x:front+.12,z:6.2},{x:front+2.14,z:6.2},.18);

  const cx=9.49,cz=4.09;
  for(let i=0;i<5;i++){
    const a=i*2*Math.PI/5,x=cx+.89*Math.cos(a),z=cz+.89*Math.sin(a);
    pipe([cx,.39,cz],[x,.24,z],.054,'rack');
    cylinder(x,z,.095,.16,'graphite',base);
  }
  cylinder(cx,cz,.114,.78,'rack',.28);
  cylinder(cx,cz,.077,.42,'steel',.99);
  cylinder(cx,cz,.761,.14,'rack',1.32);
  cylinder(cx,cz,.8,.21,'moss',1.44);
  for(const side of [-1,1])pipe([cx-.48,1.34,cz+side*.38],[cx-.79,2.24,cz+side*.47],.04,'rack');
  for(let i=-3;i<=3;i++){
    const a=i*.247;
    box(cx-.98*Math.cos(a)-.08,cz+.98*Math.sin(a)-.126,.16,.252,.88,'moss',2.02).rotation.y=a;
  }

  box(10.76,.76,1.58,2.1,.018,'moss',2.54);
  for(let i=0;i<=12;i++)box(10.805+i*.123,.83,.006,1.965,.003,'sage',2.558);
  for(let i=0;i<=16;i++)box(10.805,.83+i*.123,1.48,.006,.003,'sage',2.558);
  const cotton=['clay','amber','porcelain','sage','moss','graphite'];
  for(let i=0;i<3;i++)box(11.44-i*.045,5.37+i*.023,1.11,.65,.099,cotton[i],2.54+i*.1);
  function spool(x,y,z,thread){
    cylinder(x,z,.088,.223,'wood',y);
    cylinder(x,z,.107,.163,thread,y+.03);
  }
  for(let row=0;row<2;row++){
    const y=4.09+row*.56;
    box(9.23,.28,3.15,.4,.074,'wood',y);
    for(let i=0;i<10;i++)spool(9.45+.294*i,y+.074,.475,cotton[(i+row*3)%cotton.length]);
  }

  const mx=11.54;
  box(11.08,3.16,.92,1.89,.154,'porcelain',2.54).name='Sewing machine';
  box(11.2,3.28,.62,.47,.012,'steel',2.694);
  box(11.145,4.44,.805,.6,.95,'porcelain',2.68);
  box(11.19,3.24,.72,1.79,.334,'porcelain',3.34);
  box(11.21,3.22,.67,.42,.39,'porcelain',3.068);
  box(11.18,3.235,.016,1.78,.053,'moss',3.447);
  box(11.125,4.55,.028,.389,.27,'rack',3.02);
  box(11.116,4.587,.013,.315,.2,'sage',3.055);
  for(const z of [4.61,4.74,4.87])pipe([11.12,2.921,z],[11.15,2.921,z],.044,'moss');
  pipe([11.16,3.5,4.17],[11.208,3.5,4.17],.098,'steel');
  pipe([mx,3.345,5.04],[mx,3.345,5.155],.202,'porcelain');
  pipe([mx,3.345,5.155],[mx,3.345,5.177],.135,'sage');
  spool(mx,3.674,4.58,'clay');
  pipe([mx,3.81,4.58],[mx,3.69,3.46],.006,'clay');
  pipe([mx,3.69,3.46],[11.2,3.53,3.45],.006,'clay');
  cylinder(mx,3.45,.043,.22,'steel',2.85);
  cylinder(mx,3.45,.011,.13,'graphite',2.724);
  box(11.39,3.42,.21,.074,.021,'steel',2.723);
  box(10.88,3.19,.956,.69,.016,'clay',2.707);
  box(10.515,3.19,.37,.69,.016,'clay',2.623).rotation.z=.46;
  box(10.52,3.19,.02,.69,.49,'clay',2.054);
  box(10.93,3.446,.63,.009,.004,'porcelain',2.723);

  box(12.58,2.32,.27,.23,.22,'rack',2.36);
  pipe([12.72,2.56,2.44],[12.43,4.3,2.05],.033,'rack');
  pipe([12.43,4.3,2.05],[11.55,4.07,2.43],.039,'rack');
  for(const [x,y,z] of [[12.43,4.3,2.05],[11.55,4.07,2.43]])pipe([x-.066,y,z],[x+.066,y,z],.081,'steel');
  box(11.46,2.36,.18,.83,.087,'rack',3.989);
  box(11.48,2.39,.14,.77,.022,studioScenes[state.lightScene].task?'lightTube':'steel',3.967).name='Task lamp';
}
