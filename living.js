const stoveFinishes={
  brick:{name:'Insert only · keep brick',color:'#9a5940'},
  stone:{name:'Stone surround',color:'#e7d5bd'},
  freestanding:{name:'Stove · wall flue',color:'#343533',wood:true},
  arched:{name:'Stove · brick arch',color:'#a65c42',wood:true}
};
const defaultStoveFinish=Object.keys(stoveFinishes)[0];
const stoveHeights={low:11,raised:20}; // Glass sill above the finished floor, inches.

function livingFinish(m){
  return function finish(name,from,tint,glow=0){
    const mat=m[name]=m[from].clone();
    mat.color.set(tint);
    if(glow){mat.emissive.set(tint);mat.emissiveIntensity=glow;}
    return mat;
  };
}

function cornerStove({T,group,box,pipe,surfaceUV,arrange,materials:m,state,w,d,chimneyTop,detail}){
  const brick=state.stoveFinish==='brick',finish=livingFinish(m);
  const face=brick?'brick':'sandstone',sill=stoveHeights[state.stoveHeight]/12;
  group.name='Corner stove';
  finish('stoveFrame','iron','#211f1e');
  finish('charcoal','iron','#372718');
  finish('firewood','wood',m.wood.map?'#996648':'#73432f');
  const glass=finish('stoveGlass','glass','#9c7560');
  glass.opacity=.13;glass.roughness=.16;glass.depthWrite=false;
  finish('coals','wall','#cc3512',.86);
  finish('flame','wall','#ff7318',1.48);
  finish('core','wall','#ffd068',1.25);
  function fuel(g){
    box(.49,-2.19,1.94,1.78,.055,'coals');
    for(let i=0;i<5;i++){
      const x=.53+i*.41;
      pipe([x,.15,-2.13],[x+.26,.17,-.39],.125,'charcoal');
    }
    pipe([.4,.34,-1.56],[2.36,.42,-.68],.14,'firewood');
    pipe([.47,.29,-.62],[2,.65,-1.95],.13,'charcoal');
    for(let i=0;i<16;i++){
      const x=.7+1.46*((i*7)%16)/16,z=-1.92+(i%4)*.4;
      const h=.51+.83*Math.pow(Math.sin(i*3.73),2);
      const geo=new T.SphereGeometry(1,10,10),p=geo.attributes.position;
      for(let j=0;j<p.count;j++){
        const t=(p.getY(j)+1)*.5;
        p.setXYZ(j,p.getX(j)*.22*(1-t)+t*t*.17*Math.cos(i*6.9),t*h,p.getZ(j)*.2*(1-t)+.067*Math.sin(6*t+i));
      }
      geo.computeVertexNormals();
      const tongue=new T.Mesh(geo,m[i%2?'flame':'core']);
      tongue.position.set(x,.29,z);g.add(tongue);
    }
  }
  if(stoveFinishes[state.stoveFinish].wood){
    const arch=state.stoveFinish==='arched',front=d/2,cx=-.09,recess=1.69;
    const rise=sill-stoveHeights.low/12;
    finish('castIron','iron','#363535').roughness=.76;
    finish('slateHearth','iron','#484543').roughness=.9;
    if(arch){
      const half=1.045,radius=2.59,cy=3.27+rise-radius,angle=Math.asin(half/radius);
      const spring=cy+radius*Math.cos(angle);
      function masonry(shape,z,depth,material){
        const geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:24});
        const part=new T.Mesh(surfaceUV(geo,0,0,z),m[material]);
        part.position.z=z;part.castShadow=part.receiveShadow=true;group.add(part);return part;
      }
      const face=new T.Shape();
      face.moveTo(-w/2,0);face.lineTo(cx-half,0);face.lineTo(cx-half,spring);
      face.absarc(cx,cy,radius,Math.PI/2+angle,Math.PI/2-angle,true);
      face.lineTo(cx+half,0);face.lineTo(w/2,0);face.lineTo(w/2,chimneyTop);face.lineTo(-w/2,chimneyTop);
      face.closePath();
      masonry(face,-front,d,'brick').name='Brick arch';
      box(cx-half,-front,2*half,d-recess,3.28+rise,'brick');
      finish('archMortar','wall','#c7ad94');
      function wedge(a,b,inner,outer,z,material,i){
        const shape=new T.Shape();
        shape.absarc(cx,cy,outer,a,b,false);
        shape.absarc(cx,cy,inner,b,a,true);shape.closePath();
        const {position,uv}=masonry(shape,z,.021,material).geometry.attributes;
        if(material!=='brick'||!m.brick.map)return;
        const {repeat}=m.brick.map,u=.19+.2*(i%4),v=.955-Math.floor(i/4)/7;
        for(let j=0;j<position.count;j++){
          const x=position.getX(j)-cx,y=position.getY(j)-cy;
          const radial=(Math.hypot(x,y)-inner)/(outer-inner)-.5;
          const across=(Math.atan2(y,x)-a)/(b-a)-.5;
          uv.setXY(j,(u+.15*radial)/repeat.x,(v+.05*across)/repeat.y);
        }
      }
      const start=Math.PI/2-angle,step=2*angle/11;
      wedge(start,start+11*step,radius,radius+.49,front+.002,'archMortar');
      for(let i=0;i<11;i++)wedge(start+i*step+.004,start+(i+1)*step-.004,radius+.01,radius+.48,front+.024,'brick',i);
    }else box(-w/2,-front,w,d,chimneyTop,'brick');
    const stoveZ=front+(arch?-.49:1.12);
    box(-w/2-.18,front,w+.18,arch?1.03:2.68,.11,'slateHearth',.046);
    if(arch)box(cx-1.04,front-recess,2.08,recess,.11,'slateHearth',.046);
    const stove=arrange(cx,stoveZ,0,g=>{
      g.name='Wood stove';
      const bottom=.156-sill;
      for(const x of [-.69,.6])for(const z of [-.54,.44])box(x,z,.09,.105,-.35-bottom,'stoveFrame',bottom);
      if(rise){
        box(-.69,-.54,1.38,1.09,.08,'castIron',bottom+.08);
        for(let i=0;i<4;i++)pipe([-.46+i*.3,bottom+.31,-.41],[-.46+i*.3,bottom+.31,.43],.136,'firewood');
      }
      box(-.775,-.6,1.55,1.21,.4,'stoveFrame',-.37);
      box(-.81,-.63,1.62,1.27,.1,'castIron',1.19);
      box(-.765,-.59,1.53,.11,1.17,'stoveFrame',.03);
      for(const x of [-.765,.605])box(x,-.48,.16,1.07,1.17,'castIron',.03);
      for(const x of [-.68,.545])box(x,.58,.135,.083,1.2,'stoveFrame');
      for(const y of [-.025,1.06])box(-.68,.58,1.36,.083,.14,'stoveFrame',y);
      box(-.545,.599,1.09,.035,.945,'stoveGlass',.115).castShadow=false;
      const flames=arrange(-.78,.55,0,fuel);flames.scale.set(.55,.55,.44);flames.position.y=.08;
      pipe([-.65,.64,.63],[-.65,.64,.76],.035,'steel');
      pipe([-.65,.66,.76],[-.65,.23,.76],.043,'iron');
      for(const x of [-.27,.27]){
        pipe([x,-.173,.6],[x,-.173,.69],.129,'castIron');
        pipe([x,-.25,.7],[x,-.095,.7],.019,'steel');
      }
      if(detail){
        const glow=new T.PointLight(0xff883e,state.evening?4:1.65,3,2);
        glow.position.set(0,.58,.91);g.add(glow);
      }
    });
    stove.position.y=sill;
    const z=stoveZ-.16,top=sill+1.29;
    pipe([cx,top,z],[cx,top+.12,z],.26,'castIron');
    if(arch)pipe([cx,top+.12,z],[cx,3.35+rise,z],.205,'stoveFrame').name='Recess flue';
    else{
      const y=4.75+rise;
      pipe([cx,top+.12,z],[cx,y-.37,z],.205,'stoveFrame');
      const turn=new T.QuadraticBezierCurve3(new T.Vector3(cx,y-.37,z),new T.Vector3(cx,y,z),new T.Vector3(cx,y,z-.37));
      const elbow=new T.Mesh(new T.TubeGeometry(turn,16,.205,24,false),m.stoveFrame);
      elbow.castShadow=true;group.add(elbow);
      pipe([cx,y,z-.37],[cx,y,front],.205,'stoveFrame').name='Wall flue';
      pipe([cx,y,front],[cx,y,front+.079],.343,'castIron');
      pipe([cx,y,front+.075],[cx,y,front+.13],.255,'stoveFrame');
    }
    return;
  }
  const left=-w/2-(brick?0:1.15),front=d/2+(brick?0:1.65);
  const back=-d/2+(brick?0:.235),right=w/2-(brick?0:.25);
  const width=right-left,depth=front-back,openingW=brick?2.28:2.91,openingD=brick?1.54:2.76;
  if(!brick){
    finish('sandstone','paintWhite','#ecdac2');
    box(left-.7,back,width+.7,depth+.69,.48,face);
    box(left-.98,back,width+.98,depth+.96,.2,face,.48);
  }
  const base=brick?0:.68,top=sill+2.21;
  box(left,back,width,depth,sill-.2-base,face,base);
  box(left,back,width,depth,chimneyTop-top,face,top);
  box(left,back,width,depth-openingD,top-sill+.2,face,sill-.2);
  box(left+openingW,front-openingD,width-openingW,openingD,top-sill+.2,face,sill-.2);

  const insert=arrange(left,front,0,g=>{
    g.name='Corner insert';
    box(-.02,-2.76,2.93,2.78,.2,'stoveFrame',-.2);
    box(-.02,-2.76,2.93,2.78,.14,'stoveFrame',2.07);
    box(0,-2.76,2.91,.11,2.07,'stoveFrame');
    box(2.79,-2.65,.12,2.65,2.07,'stoveFrame');
    box(0,-2.65,.105,.075,2.07,'stoveFrame');
    box(0,-.105,.105,.105,2.07,'stoveFrame');
    box(.05,-2.65,.018,2.59,2.07,'stoveGlass').castShadow=false;
    box(.05,-.07,2.81,.018,2.07,'stoveGlass').castShadow=false;
    box(.66,.02,1.48,.055,.053,'stoveFrame',-.115);
    fuel(g);
    if(detail)for(const [x,y,z,color,power] of [[1.11,1.04,-1.22,0xff7d29,8],[-.31,.53,.16,0xff8734,state.evening?6:2.5]]){
      const light=new T.PointLight(color,power,6,2);
      light.position.set(x,y,z);g.add(light);
    }
  });
  insert.position.y=sill;
  insert.scale.set(openingW/2.91,1,openingD/2.76);
}

const loungeChairs={
  togo:{name:'Togo',color:'#e87b3e',size:[87,102,70]},
  soriana:{name:'Soriana',color:'#80a293',size:[95,105,71]},
  mamma:{name:'La Mamma',color:'#de3331',size:[120,130,103]}
};

function loungeChair({T,arrange,cylinder,finish,m,detail},id,x,z,angle){
  const {name,color,size}=loungeChairs[id];
  const [w,d,h]=size.map(cm=>cm/30.48);
  const cloth=finish(id,'linen',color);
  const pow=(n,p)=>Math.sign(n)*Math.abs(n)**p;
  const dent=(n,width)=>Math.exp(-((n/width)**2));
  const chair=arrange(x,z,angle,g=>{
    function contact(x,z,width,depth){
      if(!m.contact)return;
      const shade=new T.Mesh(new T.PlaneGeometry(width,depth),m.contact);
      shade.rotation.x=-Math.PI/2;shade.position.set(x,.056,z);
      shade.raycast=()=>{};g.add(shade);
    }
    contact(0,0,w+.22,d+.24);
    function mesh(geo,material=cloth){
      const piece=new T.Mesh(geo,material);
      piece.castShadow=true;piece.receiveShadow=true;g.add(piece);
      return piece;
    }
    function skin(around,rows,point){
      const positions=[],uv=[],faces=[];
      if(!detail){around=Math.ceil(around/2);rows=Math.ceil(rows/2);}
      for(let j=0;j<=rows;j++)for(let i=0;i<around;i++){
        const u=i/around,v=j/rows;
        positions.push(...point(u,v));uv.push(3*u,2*v);
        const a=j*around+i,b=j*around+(i+1)%around;
        if(j<rows)faces.push(a,b,a+around,b,b+around,a+around);
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      geo.setIndex(faces);geo.computeVertexNormals();
      mesh(geo);
    }
    function cord(points,r,material){
      const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
      mesh(new T.TubeGeometry(curve,points.length*4,r,8,false),material);
    }
    function cushion(cx,cy,cz,rx,ry,rz,power,shape){
      const geo=new T.SphereGeometry(1,detail?48:24,detail?32:16);
      const p=geo.attributes.position;
      for(let i=0;i<p.count;i++){
        const a=pow(p.getX(i),power),b=pow(p.getY(i),power),c=pow(p.getZ(i),power);
        const [u,v,t]=shape?shape(a,b,c):[a,b,c];
        p.setXYZ(i,cx+u*rx,cy+v*ry,cz+t*rz);
      }
      geo.computeVertexNormals();
      mesh(geo);
    }
    if(id==='togo'){
      const profile=new T.CatmullRomCurve3([
        [-.78,1],[-.44,.96],[-.46,.88],[-.26,.83],[-.32,.75],[-.12,.67],[-.23,.59],[-.06,.51],
        [.26,.55],[.32,.48],[.57,.55],[.83,.53],[.77,.45],[.97,.40],[1,.26],[.91,.21],[.95,.09],
        [.72,.01],[-.71,.01],[-.95,.06],[-.98,.23],[-.91,.31],[-1,.45],[-.95,.57],[-1,.75],[-.94,.95]
      ].map(([z,y])=>new T.Vector3(0,y,z)),true);
      skin(104,52,(u,v)=>{
        const a=Math.sin((v-.5)*Math.PI),section=profile.getPoint(u);
        const edge=Math.max(0,1-a**8)**.26,top=u<.52;
        const seam=dent(Math.abs(a)-.53,.065)+.68*dent(a,.06);
        const tuck=top?.061*seam+.013*Math.sin(u*155+a*21)*a**2:0;
        const back=u<.26;
        return [w*.5*a*(.975+.021*Math.sin(94*u)*edge),
          h*(.42+edge*(section.y-.42-tuck*(back?.55:1))),
          d*.5*edge*(section.z-(back?tuck:0))];
      });
    }else if(id==='soriana'){
      const steel=finish('sorianaFrame','steel','#d5d3c9');
      steel.roughness=.25;
      for(const dx of [-1.03,1.03])for(const dz of [-1.13,1.13])cylinder(dx,dz,.096,.22,'foundry',0);
      skin(88,56,(u,v)=>{
        const a=Math.sin((v-.5)*Math.PI),t=2*Math.PI*u;
        const edge=Math.max(0,1-a**6)**.21;
        const scale=edge/(Math.cos(t)**4+Math.sin(t)**4)**.25;
        const b=Math.cos(t)*scale,c=Math.sin(t)*scale;
        const tuft=dent(Math.abs(a)-.32,.13)*dent(Math.abs(c-.16)-.30,.14);
        const pucker=.025*Math.sin(38*a+2*b)*Math.abs(c)**4;
        const grip=dent(b-.1,.25)*.048;
        return [w*.5*a*(1-grip*edge),.76+.64*b-.19*tuft*Math.max(0,b),d*.5*c*(1-grip)+pucker];
      });
      finish('tuft','linen','#527767');
      for(const dx of [-.50,.50])for(const dz of [-.24,.79])cylinder(dx,dz,.058,.05,'tuft',1.195);
      const path=new T.CatmullRomCurve3([[-1.12,1.08],[-1.15,.28],[-1.07,-.78],[-.78,-1.13],
        [0,-1.18],[.78,-1.13],[1.07,-.78],[1.15,.28],[1.12,1.08]].map(([x,z])=>new T.Vector3(x,0,z)));
      skin(36,80,(u,v)=>{
        const p=path.getPoint(v),dir=path.getTangent(v),t=-u*2*Math.PI;
        const cap=Math.sqrt(Math.max(0,1-Math.max(0,1-Math.min(v,1-v)*8)**2));
        const back=Math.min(1,Math.max(0,.18-p.z*.75));
        const pleat=.03*Math.cos(143*v+2*Math.sin(t))+.013*Math.cos(232*v+t);
        const r=cap*((.40+.14*back)*pow(Math.cos(t),.8)+pleat*(1-Math.abs(Math.sin(t))));
        return [p.x-dir.z*r,1.39+.29*back+cap*(.43+.22*back)*pow(Math.sin(t),.8),p.z+dir.x*r];
      });
      for(const k of [-1,1]){
        cord([[0,.83,1.67],[.91*k,.83,1.65],[1.38*k,.83,1.44],[1.55*k,.88,.91],
          [1.57*k,.95,.35],[1.59*k,1.38,.08],[1.57*k,1.43,-.59],[1.35*k,1.45,-1.18],[.81*k,1.42,-1.62],[0,1.39,-1.71]],.04,steel);
      }
      cord([[0,.13,1.44],[0,.23,1.63],[0,.83,1.71]],.038,steel);
    }else{
      cushion(0,.75,0,w/2,.75,d/2,.79,(a,b,c)=>[a*(.96+.08*c),b-.37*Math.max(0,b)*(1-a*a)*(1-c*c),c]);
      cushion(0,1.98,-1.06,1.85,1.42,.98,.84,(a,b,c)=>{
        const cleft=dent(a,.26)*Math.max(0,b);
        return [a*(.92+.23*b),b*(1.13-.32*cleft),c-.27*b-.35*cleft+.22*a*a];
      });
      for(const k of [-1,1]){
        cushion(k*1.26,1.14,.49,.70,.99,1.30,.92,(a,b,c)=>[a+.14*k*b,b-.28*c,c+.16*b]);
      }
      const ball=[1.33,.935,3.02];
      cord([[.53,.28,1.72],[.62,.065,2.19],[1.02,.036,2.36],[1.14,.22,2.64]],.016,m.welt);
      const ottoman=mesh(new T.SphereGeometry(57/60.96,32,20));
      ottoman.name='La Mamma ottoman';ottoman.position.set(...ball);
      contact(ball[0],ball[2],1.34,1.34);
    }
  });
  chair.name=name;chair.position.y=.045;
  return chair;
}

function furnishLiving({T,group,box,cylinder,pipe,fabric,materials:m,floorShade,arrange,state,photoMaps,wallAt,detail,evening}){
  group.name='Living room · oak wall & shelving';
  function contact(parent,x,z,w,d){
    if(!m.softContact)return;
    const patch=new T.Mesh(new T.PlaneGeometry(w,d),m.softContact);
    patch.position.set(x,.105,z);patch.rotation.x=-Math.PI/2;
    patch.raycast=()=>{};parent.add(patch);
  }
  const finish=livingFinish(m);
  if(!m.sandstone)finish('sandstone','paintWhite','#ecdac2');
  finish('teak','wood',m.wood.map?'#e7a973':'#b06b3c');
  finish('walnut','wood',m.wood.map?'#996648':'#73432f');
  finish('shadowGap','iron','#372718');
  finish('foundry','iron','#211f1e');
  finish('book','wall','#fff1d8');
  finish('eucalyptus','linen','#7f8d65');
  finish('fern','wall','#354d34').roughness=.55;
  finish('terracotta','linen','#c26540');
  finish('flax','linen','#f1dfc6');
  finish('bay','wall','#556862');
  finish('saffron','wall','#e3a04b');
  finish('shade','wall','#ffdfa9',evening?1.2:.4);
  function oval(x,y,z,rx,ry,rz,key){
    const o=new T.Mesh(new T.SphereGeometry(1,20,14),m[key]);
    o.scale.set(rx,ry,rz);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;group.add(o);return o;
  }
  function light(x,y,z,color,intensity,distance){
    if(!detail)return;
    const l=new T.PointLight(color,intensity,distance,2);l.position.set(x,y,z);group.add(l);
  }

  const wallStart=group.children.length;
  const edge=5.65,bay=1.62;
  box(22.49,edge,.1,6*bay,8,'shadowGap',.04);
  for(let i=0;i<6;i++){
    const z=edge+i*bay;
    box(22.41,z+.008,.09,bay-.016,7.99,'teak',.04);
  }
  for(const [z,w,y] of [[5.68,9.66,6.26],[5.68,2.89,5.01],[12.38,2.96,5.01]]){
    box(21.59,z,.83,w,.098,'teak',y);
    for(const offset of [.29,w-.29])pipe([21.74,y,z+offset],[22.39,y-.28,z+offset],.029,'walnut');
    box(21.68,z+.12,.038,w-.24,.019,evening?'shade':'teak',y-.019);
  }
  function stack(x,y,z,n){
    for(let i=0;i<n;i++){
      const tone=['terracotta','book','bay','flax'][i%4];
      box(x-.33,z-.42,.66,.84,.096,tone,y+i*.106).rotation.y=Math.sin(i*4)*.12;
    }
  }
  function vase(z,y,s,key){
    oval(21.97,y+.22*s,z,.19*s,.25*s,.19*s,key);
    cylinder(21.97,z,.105*s,.16*s,key,y+.37*s);
  }
  function art(z,y,w,h,x){
    box(x,z-w/2,.067,w,h,'walnut',y);
    box(x-.01,z-w/2+.05,.019,w-.1,h-.1,'book',y+.05);
    box(x-.025,z-w*.42,.018,w*.84,h*.83,'flax',y+h*.085);
    if(w<1.2){
      const start=[x-.065,y+.16,z-.18];
      for(const side of [-1,0,1]){
        const tip=[x-.065,y+.56-side*.08,z+.08+side*.18];
        pipe(start,tip,.009,'bay');
        oval(...tip,.018,.105,.052,'eucalyptus').rotation.x=side*.58;
      }
      return;
    }
    if(w<1.5){
      oval(x-.05,y+.99,z+.085,.012,.34,.34,'terracotta');
      box(x-.08,z-.38,.04,.31,.65,'bay',y+.31);
      box(x-.07,z-.07,.04,.48,.21,'saffron',y+.31);
      return;
    }
    oval(x-.04,y+h*.63,z-w*.13,.012,.099*w,.099*w,'saffron');
    for(let i=0;i<3;i++){
      const shape=new T.Shape();shape.moveTo(-.417*w,.09*h);
      for(let j=0;j<=26;j++){
        const t=j/26;
        shape.lineTo((t-.5)*w*.834,h*(.49-i*.115+.067*Math.sin(5*t+i*2)+.036*Math.cos(11*t+i)));
      }
      shape.lineTo(w*.417,.09*h);shape.closePath();
      const hill=new T.Mesh(new T.ShapeGeometry(shape),m[['terracotta','bay','fern'][i]]);
      hill.rotation.y=-Math.PI/2;hill.position.set(x-.05-i*.008,y,z);group.add(hill);
    }
  }
  art(10.45,3.57,3.19,2.22,22.29);
  art(13.34,6.36,1.42,1.48,22.23);
  art(7.32,5.11,1.13,.94,22.17);
  stack(21.99,6.36,9.85,2);
  vase(9.85,6.58,1.12,'fern');vase(8.17,5.11,.87,'bay');vase(11.54,6.36,.72,'walnut');
  vase(14.65,6.36,1.52,'fern');vase(13.36,5.11,1.43,'sandstone');
  for(let i=0;i<6;i++)box(21.7,14.06+i*.148,.53,.134,.56+.13*Math.sin(i),['flax','terracotta','bay'][i%3],5.11);
  box(21.8,7.47,.36,1.04,.91,'walnut',6.36);
  box(21.78,7.545,.03,.89,.76,'book',6.435);
  pipe([21.74,6.81,8],[21.74,6.97,7.77],.018,'foundry');
  pipe([21.74,6.81,8],[21.74,7.08,8.2],.016,'foundry');
  for(let i=0;i<12;i++)oval(21.74,6.81+.315*Math.sin(i*Math.PI/6),8+.315*Math.cos(i*Math.PI/6),.009,.019,.019,'walnut');
  vase(6.22,6.36,1.39,'fern');
  for(let i=0;i<4;i++){
    let last=[21.96,7.02,6.21];
    for(let j=0;j<10;j++){
      const p=[21.43+.07*Math.cos(j+i),6.81-j*(.164+i*.023),5.84+i*.2+.06*Math.sin(j+i)];
      pipe(last,p,.012,'fern');last=p;
      oval(...p,.112,.153,.077,(i+j)%3?'fern':'eucalyptus').rotation.x=.8*Math.sin(j*4+i);
    }
  }
  light(21.05,4.77,6.82,0xffbd71,evening?4.5:1.6,5.8);
  light(21.23,5.56,10.45,0xffcd90,evening?6:1.9,6);
  light(21.47,5.49,13.85,0xffc284,evening?2.7:.65,4);
  light(14.9,7.35,8,0xffdfbb,evening?14:22,13);
  if(detail)wallAt(641)?.add(...group.children.slice(wallStart).filter(o=>o.isMesh&&o.position.y>1.88));

  const {game}=state;
  finish('cognac','linen','#bb693e');
  finish('brass','steel','#e6b071');
  finish('felt','linen','#17665e');
  function wallSofa(x,z){
    const wood=finish('darkWalnut','wood',m.wood.map?'#684134':'#492b23');
    wood.roughness=.68;
    finish('charcoalCloth','linen',state.softDaylightEnabled&&!evening?'#416556':'#454e49').roughness=.7;
    const s=arrange(x,z,Math.PI,g=>{
      const shell=new T.Shape();
      shell.moveTo(-3.09,.67);shell.lineTo(3.09,.67);
      shell.bezierCurveTo(3.74,.67,3.36,1.48,3.68,1.84);
      shell.quadraticCurveTo(3.74,1.94,3.62,1.94);
      shell.bezierCurveTo(3.23,1.94,3.61,.79,3.05,.79);
      shell.lineTo(-3.05,.79);
      shell.bezierCurveTo(-3.61,.79,-3.23,1.94,-3.62,1.94);
      shell.quadraticCurveTo(-3.74,1.94,-3.68,1.84);
      shell.bezierCurveTo(-3.36,1.48,-3.74,.67,-3.09,.67);
      shell.closePath();
      const geo=new T.ExtrudeGeometry(shell,{depth:2.91,steps:detail?18:6,curveSegments:detail?12:6,
        bevelThickness:.04,bevelSize:.024,bevelSegments:3});
      const p=geo.attributes.position;
      for(let i=0;i<p.count;i++){
        const t=p.getZ(i)/2.91,arm=Math.max(0,(p.getY(i)-.8)/1.16);
        p.setY(i,p.getY(i)+arm*(.29*t**3-.065*Math.sin(t*Math.PI)));
        p.setZ(i,p.getZ(i)+arm**4*(.23-.32*t));
      }
      geo.computeVertexNormals();
      const frame=new T.Mesh(geo,wood);
      frame.rotation.y=-Math.PI/2;frame.position.x=1.48;
      frame.castShadow=frame.receiveShadow=true;g.add(frame);
      fabric(-1.33,0,.15,6.92,1.49,'darkWalnut',.75,.07).rotation.z=.20;
      for(const a of [-1,1])for(const b of [-1,1]){
        const leg=new T.Mesh(new T.CylinderGeometry(.109,.053,.69,12),wood);
        leg.position.set(1.29*a,.39,3.27*b);
        leg.rotation.set(-.14*b,0,.15*a);leg.castShadow=true;g.add(leg);
      }
      for(const dz of [-2.23,0,2.23]){
        for(const back of [false,true]){
          const w=back?1.56:2.39;
          const pad=fabric(back?-.91:.32,dz,w,back?2.18:2.21,.6,'charcoalCloth',back?1.78:.82,.19);
          const v=pad.geometry.attributes.position;
          for(let i=0;i<v.count;i++){
            if(v.getY(i)<=0)continue;
            const u=v.getX(i)*2/w;
            if(back&&Math.abs(u)<.25)v.setX(i,.23*v.getX(i)-.08);
            const crown=(1-u*u)*(1-(v.getZ(i)/1.11)**2);
            const seam=back&&Math.abs(u)<.01?.095:0;
            v.setY(i,v.getY(i)+.08*crown-seam);
          }
          pad.geometry.computeVertexNormals();
          pad.rotation.z=back?.22-Math.PI/2:.033;
        }
      }
    });
    s.name='Three-seat sofa';
    contact(s,.7,0,4.5,9.6);
    floorShade?.edge({x,z:z-3.48},{x,z:z+3.48},2.9);
  }
  function swivel(x,z,angle,key,small=false){
    const chair=arrange(x,z,angle,()=>{
      cylinder(0,0,.61,.27,'walnut',.04);
      fabric(0,0,1.96,1.86,.83,key,.295,.27);
      fabric(0,.11,1.64,1.69,.39,key,1.125,.18);
      fabric(0,-.81,2.04,.43,1.64,key,.96,.211).rotation.x=-.14;
      for(const dx of [-.88,.88])fabric(dx,0,.295,1.67,.94,key,.935,.144);
    });
    if(small)chair.scale.set(1,1,.91);
    chair.name='Swivel chair';
    contact(chair,0,0,3.6,3.6);
  }
  finish('leather','iron','#292523').roughness=.49;
  finish('welt','iron','#151414').roughness=.38;
  finish('veneer','wood',m.wood.map?'#ba8153':'#8b5335');
  function eames(x,z,angle,footrest=false){
    function base(legs,height){
      cylinder(0,0,.106,height-.28,'foundry',.29);
      cylinder(0,0,.16,.15,'foundry',.23);
      for(let i=0;i<legs;i++){
        const a=2*Math.PI*i/legs+.35,dx=.98*Math.cos(a),dz=.98*Math.sin(a);
        pipe([0,.32,0],[dx,.137,dz],.055,'foundry');
        pipe([0,.362,0],[dx,.18,dz],.022,'steel');
        cylinder(dx,dz,.07,.09,'steel',.052);
      }
    }
    function shell(y,z,w,d,tilt,bend){
      const section=arrange(0,z,0,()=>{
        const pad=(width,depth,h,bottom,r,material,tuft=false)=>{
          const mesh=fabric(0,0,width,depth,h,material,bottom,r);
          const p=mesh.geometry.attributes.position;
          for(let i=0;i<p.count;i++){
            const u=p.getX(i),v=p.getZ(i),edge=Math.abs(u*2/width);
            const dent=tuft&&p.getY(i)>0?.073*Math.exp(-33*((Math.abs(u)-.42)**2+v*v)):0;
            p.setY(i,p.getY(i)+bend*edge**4-dent);
            p.setZ(i,v*(1-.075*edge**6));
          }
          mesh.geometry.computeVertexNormals();
        };
        pad(w,d,.083,-.083,.04,'veneer');
        pad(w-.12,d-.05,.28,.006,.137,'leather');
        pad(w-.10,d-.06,.034,.213,.016,'welt');
        pad(w-.12,d-.05,.265,.17,.131,'leather',true);
        for(const dx of [-.42,.42])cylinder(dx,0,.047,.044,'welt',.354);
      });
      section.position.y=y;section.rotation.x=tilt;
    }
    const chair=arrange(x,z,angle,()=>{
      base(5,.89);
      shell(.84,.26,2.21,2.02,-.15,.23);
      shell(1.51,-.98,2.25,.94,1.23,.22);
      shell(2.22,-1.25,2.28,.83,1.18,.21);
      for(const s of [-1,1]){
        pipe([s*.65,1.4,-.99],[s*.65,2.36,-1.37],.055,'foundry');
        pipe([s*.67,1.39,-1.03],[s*.67,2.33,-1.41],.022,'steel');
        pipe([s*.67,.83,-.52],[s*1.14,1.36,-.31],.066,'foundry');
        const arm=arrange(s*1.123,-.035,0,()=>{
          fabric(0,0,.47,1.5,.08,'veneer',0,.04);
          fabric(0,0,.51,1.51,.07,'welt',.075,.034);
          fabric(0,0,.528,1.54,.30,'leather',.093,.14);
        });
        arm.position.y=1.29;arm.rotation.x=-.125;arm.rotation.z=-s*.12;
      }
    });
    chair.name='Eames Lounge Chair';
    contact(chair,0,-.16,4.6,4.8);
    if(footrest){
      const foot=arrange(x+3.05*Math.sin(angle),z+3.05*Math.cos(angle),angle,()=>{
        base(4,1.01);shell(.966,0,2.167,1.73,.075,.14);
      });
      foot.name='Eames ottoman';
      contact(foot,0,0,3.64,3.36);
    }
  }
  function pouf(x,z,key){
    contact(group,x,z,2.5,2.5);
    cylinder(x,z,.68,.17,'walnut',.044);
    cylinder(x,z,.77,1.21,key,.184).name='Pouf';
    cylinder(x,z,.782,.031,'book',1.346);
    oval(x,1.391,z,.769,.126,.769,key);
  }
  function rug(x,z,w,d){
    box(x,z,w,d,.047,'carpet',.045);
    for(const border of [z+.19,z+d-.19])box(x+.11,border,w-.22,.045,.008,'eucalyptus',.092);
  }
  function coffee(x,z,r){
    contact(group,x,z,r*2.65,r*2.65);
    cylinder(x,z,.85,1.03,'walnut',.095);
    cylinder(x,z,r,.145,'walnut',1.125).receiveShadow=true;
    stack(x-.12,1.27,z+.58,2);
    oval(x,1.36,z-.6,.415,.129,.415,'sandstone');
    for(let i=0;i<5;i++)oval(x+.2*Math.sin(i*1.26),1.45,z-.6+.2*Math.cos(i*1.26),.106,.1,.106,'walnut');
  }
  if(game!=='pool')wallSofa(20.7,10.02);
  if(hostingLayouts[game].lounge){
    const social=game==='social',chairs=state.loungeChairs;
    const front=chairs.length===3;
    if(social){
      rug(9.75,5.29,11.23,7.34);
      eames(13.97,2.54,.22,true);
      if(!front)pouf(14.83,12.19,'eucalyptus');
    }else{
      rug(12.18,5.54,8.92,7.84);
      eames(13.53,3.23,.51,true);
    }
    if(front)coffee(15.9,8.39,1.44);
    else if(social)coffee(15.36,9.08,1.49);
    else coffee(16.11,9.58,1.58);
    const frontSeat=[14.42,12.25,3.10];
    const add=(key,coords)=>loungeChair({T,arrange,cylinder,finish,m,detail},key,...coords);
    const selected=Object.keys(loungeChairs).filter(key=>chairs.includes(key));
    if(selected.length>=2){
      add(selected.pop(),[9.45,9.39,1.71]);
      add(selected.pop(),[9.42,4.68,1.13]);
      if(selected.length)add(selected[0],frontSeat);
    }else if(selected.length)add(selected[0],[9.78,8.25,1.54]);
  }else if(game==='board'){
    eames(6.46,8.35,1.69);
    cylinder(13.53,8.1,4.17,.047,'carpet',.045).receiveShadow=true;
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3;
      swivel(13.53+3.32*Math.sin(a),8.1+3.32*Math.cos(a),Math.PI+a,i%2?'eucalyptus':'cognac',true);
    }
    boardTable({T,group,m,finish,box,cylinder,oval,light,detail});
  }else if(game==='darts'){
    swivel(11.82,3.59,-.43,'eucalyptus');eames(15.09,3.13,-.72);
    pouf(8.55,11.41,'cognac');pouf(10.76,11.41,'eucalyptus');
    const start=group.children.length;
    dartLane({T,group,m,box,cylinder,light,photoMaps});
    if(detail)wallAt(293)?.add(...group.children.slice(start).filter(o=>o.isMesh&&o.position.y>3));
  }else if(game==='pool'){
    eames(20.6,9.95,-Math.PI/2);
    for(const z of [7.05,12.85])pouf(19.1,z,'cognac');
    poolTable({T,group,m,finish,box,cylinder,pipe,oval,light,state,detail});
  }
}
