const garageCharger=bay=>({
  x:bay==='middle'?36.65:bay==='right'?45.16:27.43,
  z:35.35,inward:bay==='middle'?0:bay==='right'?-1:1
});

const openerCenter=bay=>bay==='right'?41:31.98;
const garageBatteries=size=>[29,38.2,43.35].slice(0,batterySizes[size]?.count||0);
const shedBatteries=size=>{
  const n=batterySizes[size]?.count||0;
  return Array.from({length:n},(_,i)=>25+(i-(n-1)/2)*(n===2?5:2.83));
};

function furnishCurrentRoom(id,{T,box,pipe,cylinder,fabric,materials:m,arrange,floorShade,overhead,state,placement,garageZ,garageFloor}){
  const close=state.room===id||id==='family-room'&&state.level==='family';
  const pi=Math.PI;
  function tint(name,base,color){
    const finish=m[name]=m[base].clone();
    finish.color.set(color);
    return finish;
  }
  function part(name,x,z,build,angle=0){
    const g=arrange(x,z,angle,build);g.name=name;return g;
  }
  function mesh(g,geometry,key,x,y,z){
    const item=new T.Mesh(geometry,m[key]);
    item.position.set(x,y,z);item.castShadow=item.receiveShadow=true;g.add(item);return item;
  }
  function oval(g,key,x,y,z,a,b,c){
    const o=mesh(g,new T.SphereGeometry(1,close?16:10,close?12:6),key,x,y,z);
    o.scale.set(a,b,c);return o;
  }
  const ring=(g,key,x,y,z,r,t)=>mesh(g,new T.TorusGeometry(r,t,8,close?36:18),key,x,y,z);
  const shade=(x,z,w,d)=>{
    const r=Math.min(w,d)/2;
    floorShade?.edge({x:x-w/2+r,z:z-d/2+r},{x:x+w/2-r,z:z+d/2-r},2*r);
  };
  if(id==='laundry')laundry();
  if(id==='family-room')family();
  if(id==='garage')garage();
  if(id==='entry')entry();
  if(id==='bedroom3')office();

  function entry(){
    const center=20.35,wall=19.5,depth=16/12,side=2/12,bay=4/3;
    tint('benchWalnut','wood','#c79977');
    tint('benchShadow','wood','#614535');
    tint('benchMoss','linen','#77876b');
    const sides=(y,h,d)=>{
      for(const x of [-2-side,2])box(x,0,side,d,h,'benchWalnut',y);
    };
    shade(center,wall+depth/2,4+2*side,depth);
    part('Entry shoe bench',center,wall,g=>{
      sides(.04,1.5,depth);
      box(-2,0,4,depth-.2,.2,'benchShadow',.04);
      box(-2,0,4,depth,.08,'benchWalnut',.24);
      box(-2,0,4,.06,.87,'benchShadow',.32);
      for(const x of [-bay/2,bay/2])box(x-.04,.06,.08,depth-.06,.87,'benchWalnut',.32);
      box(-2,0,4,depth,.1,'benchWalnut',1.19);
      fabric(0,depth/2,3.98,depth-.02,.25,'benchMoss',1.29,.07);
      if(close)for(const x of [-bay-.22,-bay+.22]){
        fabric(x,.74,.35,.88,.068,'linen',.32,.032);
        fabric(x,.72,.34,.82,.22,'woodTrim',.388,.10);
        oval(g,'iron',x,.60,.55,.115,.035,.17);
      }
    });
    part('Entry coat storage',center,wall,()=>{
      sides(1.54,6.5,1);
      box(-2,0,4,.05,4.5,'benchShadow',1.54);
      for(let i=0;i<24;i++)box(-2+(i+.1)/6,.05,.8/6,.048,4.5,'benchWalnut',1.54);
      box(-2,.098,4,.08,.38,'benchWalnut',4.85);
      for(const x of [-1.5,-.5,.5,1.5])part('Entry coat hook',x,.178,g=>{
        pipe([0,5.04,0],[0,5.04,.04],.09,'brass');
        pipe([0,5.04,.03],[0,4.98,.19],.032,'brass');
        pipe([0,4.98,.19],[0,5.13,.26],.032,'brass');
        oval(g,'brass',0,5.13,.26,.055,.055,.055);
      });
      box(-2,0,4,1,.1,'benchWalnut',6.04);
      box(-2,0,4,.93,1.78,'benchShadow',6.14);
      for(const x of [-bay,0,bay]){
        box(x-bay/2+.009,.93,bay-.018,.07,1.73,'benchWalnut',6.17).name='Entry cabinet door';
        box(x-.14,1,.28,.035,.04,'brass',6.19);
      }
      box(-2,0,4,1,.12,'benchWalnut',7.92);
    });
  }

  function office(){
    const wall=26.71,center=4.72;
    const walnut=tint('deskWalnut','wood','#b28363');
    walnut.roughness=.54;
    tint('officeSeat','linen','#395655');
    tint('officeLeather','iron','#a45e39');
    shade(center,wall+.69,5.55,1.46);
    part('Murphy bed',center,wall,()=>{
      box(-2.77,0,5.54,.08,7.58,'deskWalnut',.04);
      for(const x of [-2.77,2.64])box(x,.08,.13,1.34,7.58,'wood',.04);
      box(-2.79,0,5.58,1.46,.13,'wood',7.62);
      box(-2.64,.08,5.28,1.22,.57,'deskWalnut',.04);
      box(-2.64,1.3,5.28,.11,.51,'wood',.1);
      if(!state.murphyDown){
        box(-2.635,.12,5.27,1.17,7,'iron',.61);
        for(const x of [-2.62,.015]){
          box(x,1.29,2.605,.11,6.93,'wood',.645);
          for(const offset of [.16,2.41])box(x+offset,1.4,.025,.015,6.92,'deskWalnut',.65);
        }
        for(const x of [-1.3,1.3]){
          for(const dx of [-.44,.44])pipe([x+dx,4.9,1.4],[x+dx,4.9,1.51],.026,'brass');
          pipe([x-.46,4.9,1.51],[x+.46,4.9,1.51],.033,'brass');
        }
        return;
      }
      for(const x of [-2.44,2.44]){
        pipe([x,.06,7.3],[x,.77,7.3],.063,'iron');
        pipe([x,.09,7.3],[x,.73,6.85],.035,'iron');
      }
      box(-2.615,.72,5.23,6.9,.17,'wood',.73);
      for(const x of [-2.615,2.535])box(x,.72,.08,6.9,.26,'deskWalnut',.9);
      fabric(0,4.17,5,80/12,.75,'linen',.9,.13);
      fabric(0,4.99,5.09,5.13,.19,'blanket',1.64,.092);
      fabric(0,2.7,5.1,.6,.1,'linen',1.82,.049);
      for(const x of [-1.23,1.23])fabric(x,1.65,2.25,1.4,.38,'linen',1.66,.18,true);
      fabric(0,6.61,5.12,1.06,.09,'officeSeat',1.835,.044);
    });

    const deskX=5.14,deskZ=state.murphyDown?38.67:35.72,angle=-pi/2;
    part('Office desk',deskX,deskZ,g=>{
      fabric(0,0,2.5,4.5,.13,'wood',2.41,.045).name='Walnut desktop';
      for(const z of [-2,2]){
        for(const x of [-1,1])pipe([x*.99,.065,z],[x*.78,2.41,z],.061,'iron');
        box(-.85,z-.065,1.7,.13,.09,'iron',2.32);
      }
      box(.98,-.17,.21,.34,.07,'iron',2.54);
      cylinder(1.08,0,.05,.9,'iron',2.6);
      pipe([1.08,3.42,0],[.69,3.42,0],.052,'iron');
      fabric(.65,0,.13,2.64,1.53,'iron',2.83,.06);
      const screen=tint('deskScreen','ovenGlass','#ffb57d');
      screen.emissive.set('#672b16');
      box(.577,-1.28,.012,2.56,1.43,'deskScreen',2.89);
      pipe([.57,3.86,.48],[.577,3.86,.48],.25,'lightTube');
      const ridge=(x,key,path)=>{
        const shape=new T.Shape();
        shape.moveTo(-1.28,2.89);
        for(const [z,y] of path)shape.lineTo(z,y);
        shape.lineTo(1.28,2.89);
        mesh(g,new T.ShapeGeometry(shape),key,x,0,0).rotation.y=-pi/2;
      };
      ridge(.567,'officeLeather',[[-1.28,3.86],[-.84,3.66],[-.41,3.84],[.24,3.48],[1.28,3.82]]);
      ridge(.562,'officeSeat',[[-1.28,3.55],[-.66,3.4],[-.18,3.58],[.51,3.33],[1.28,3.64]]);
      ridge(.557,'ovenGlass',[[-1.28,3.34],[-.5,3.22],[.14,3.36],[.86,3.14],[1.28,3.3]]);
      box(-.85,-.66,.46,1.3,.043,'iron',2.54);
      for(let i=0;i<5;i++)for(let j=0;j<15;j++)
        box(-.83+i*.087,-.638+j*.085,.071,.072,.012,'steel',2.583);
      oval(g,'iron',-.67,2.59,.98,.17,.063,.105);
      part('PS5',.61,-1.78,()=>{
        cylinder(0,0,.29,.046,'iron',2.54);
        box(-.425,-.11,.85,.22,1.2,'ovenGlass',2.586);
        for(const s of [-1,1]){
          fabric(0,s*.134,.94,.057,1.29,'appliance',2.582,.027).rotation.x=s*.035;
          box(-.432,s*.088-.006,.01,.012,1.08,'powderBlue',2.67);
        }
      });
      part('Controller',-.56,-1.24,c=>{
        oval(c,'appliance',0,2.62,0,.118,.08,.248);
        for(const s of [-1,1]){
          oval(c,'appliance',-.075,2.616,s*.18,.16,.07,.065).rotation.y=s*.3;
          cylinder(-.05,s*.076,.035,.04,'iron',2.688);
          cylinder(.03,s*.17,.031,.018,'iron',2.68);
        }
      },.24);
    },angle);
    const x=state.murphyDown?1.58:deskX,z=state.murphyDown?38.8:deskZ-3;
    shade(x,z,2.3,2.46);
    part('Lounge chair',x,z,()=>{
      for(let i=0;i<5;i++){
        const dx=Math.sin(i*2*pi/5),dz=Math.cos(i*2*pi/5);
        pipe([0,.45,0],[dx,.21,dz],.064,'iron');
        cylinder(dx,dz,.097,.15,'iron',.055);
      }
      cylinder(0,0,.115,.92,'steel',.37);
      fabric(0,0,1.85,1.92,.24,'iron',1.14,.115);
      fabric(.03,0,1.95,1.97,.35,'officeSeat',1.32,.17);
      fabric(-1.03,0,.24,1.92,2.27,'deskWalnut',1.38,.11).rotation.z=.28;
      fabric(-.85,0,.34,1.83,2.16,'officeSeat',1.48,.165).rotation.z=.28;
      fabric(-1.24,0,.45,1.53,.63,'officeSeat',3.58,.19).rotation.z=.22;
      for(const side of [-1,1]){
        pipe([.13,1.27,side*.85],[.13,2.02,side*1.04],.055,'iron');
        fabric(.08,side*1.04,1.19,.22,.15,'officeLeather',1.99,.074);
      }
    },angle);
  }

  function laundry(){
    tint('wand','steel','#bd2d38');
    tint('filter','iron','#52398b');
    const wall=.245,depth=.84,front=depth+.065;
    part('Pantry',wall,9.44,()=>{
      box(0,0,depth,1.9,.23,'darkTrim',.04);
      box(0,0,depth,1.9,7.77,'wood',.27);
      for(const [bottom,top,pull] of [[.29,6.55,3.14],[6.59,7.98,6.8]]){
        const door=box(depth,.04,front-depth,1.82,top-bottom,'wood',bottom);
        if(bottom<1)door.name='Pantry door';
        pipe([front,pull,.21],[front+.07,pull,.21],.028,'brass');
        pipe([front+.07,pull,.21],[front+.13,pull,.21],.063,'brass');
      }
    });
    if(!state.removeChute)part('Laundry chute',wall,8.34,()=>{
      box(0,0,depth,1.1,2.5,'woodTrim',5.54);
      for(let i=0;i<7;i++){
        const z=.015+.158*i;
        box(depth,z,front-depth,.125,2.46,'joist',5.56);
        if(close)for(const y of [5.69,5.93,7.76])pipe([front,y,z+.06],[front+.006,y,z+.06],.029,'brass');
      }
    });
    part('Cordless vacuum',.24,8.17,g=>{
      box(0,-.19,.14,.38,.88,'iron',3.42);
      cylinder(.28,0,.055,2.69,'wand',1);
      cylinder(.28,0,.105,.2,'steel',.94);
      box(.1,-.4,.45,.8,.16,'iron',.78);
      pipe([.5,.89,-.38],[.5,.89,.38],.085,'steel');
      pipe([.22,3.99,0],[.52,3.99,0],.21,'steel');
      cylinder(.52,0,.145,.28,'filter',4.08);
      cylinder(.5,0,.166,.36,'steel',3.57);
      pipe([.48,3.94,0],[.21,3.6,0],.056,'iron');
      oval(g,'brass',.55,3.98,0,.125,.125,.19);
      box(.01,-.68,.03,.23,.36,'appliance',3.36);
      if(close)for(const y of [3.46,3.6])pipe([.04,y,-.565],[.055,y,-.565],.032,'steel');
    });
    part('Mop bucket',.85,8.74,g=>{
      fabric(0,0,.93,1.24,.55,'iron',.04,.12);
      fabric(0,0,1.01,1.32,.1,'wand',.57,.045);
      oval(g,'steel',0,.63,.26,.39,.08,.33);
      cylinder(0,-.19,.3,.06,'iron',.615);
    });
    part('Laundry corner shelves',4.33,6.17,g=>{
      box(-.99,0,.99,.04,2.87,'wood',5.09);
      box(-.055,.04,.055,.78,2.87,'wood',5.09);
      for(const y of [5.09,6.48,7.89]){
        const shelf=mesh(g,new T.CylinderGeometry(.87,.87,.078,24,1,false,-pi/2,pi/2),'wood',0,y,0);
        shelf.scale.x=1.12;
      }
      pipe([-.8,4.96,-2.03],[-.8,4.96,0],.044,'steel');
    });
    if(state.laundryLayout==='existing'){
      box(.78,.24,.23,.04,.38,'appliance',4.09);
      box(4.31,4.66,.055,.92,.92,'appliance',3.93);
      for(const z of [4.88,5.19]){
        pipe([4.31,4.42,z],[4.07,4.42,z],.049,'brass');
        pipe([4.07,4.42,z],[4.02,3.38,z],.047,z<5?'iron':'steel');
      }
    }
  }

  function family(){
    tint('ivory','linen','#f5f2eb');
    tint('graphite','iron','#27272b');
    tint('maple','wood','#ffce86');
    tint('mediaOak','wood','#b07149');
    tint('leaf','wall','#254826');
    tint('limeEdge','wall','#acc54c');
    tint('clay','wall','#b76139');
    tint('tv','ovenGlass','#11131b').roughness=.18;
    tint('lampshade','linen','#faf4e2').emissive.set('#423f39');
    shade(3.62,4.55,3.25,4.1);
    part('Oak table',3.62,4.55,()=>{
      box(-1.55,-2,3.1,4,.17,'maple',2.41);
      for(const x of [-1.34,1.19])for(const z of [-1.78,1.63])box(x,z,.15,.15,2.37,'maple',.04);
      for(const [x,z,angle]of [[0,-2.45,0],[0,2.45,pi],[-2.13,0,pi/2],[2.13,0,-pi/2]]){
        part('Slat chair',x,z,()=>{
          box(-.71,-.7,1.42,1.38,.13,'maple',1.46);
          for(const a of [-.66,.57]){
            box(a,.49,.09,.11,1.42,'graphite',.04);
            box(a,-.68,.09,.11,3.26,'graphite',.04);
          }
          for(const y of [2.17,2.45,2.75,3.08])box(-.57,-.68,1.14,.1,.15,'graphite',y);
        },angle);
      }
    });
    part('Globe lamp',.87,2.07,g=>{
      cylinder(0,0,.48,.94,'yellowBoard',.04);
      cylinder(0,0,.25,.095,'graphite',.98);
      oval(g,'lampshade',0,1.4,0,.39,.39,.39);
    });

    const solidWall=garageZ-placement.family[2]-.234;
    const armEnd=8.19,armWidth=.43,sofaZ=solidWall-armEnd-armWidth/2;
    shade(10.38,sofaZ+4.14,3.65,8.5);
    part('Sectional',10.38,sofaZ,()=>{
      for(let i=0;i<3;i++){
        const z=1.38+i*2.76,w=i===2?5.76:3.48;
        const x=-1.74+w/2;
        box(-1.62,z-1.25,w-.26,2.5,.26,'darkTrim',.09);
        fabric(x,z,w,2.755,1.12,'ivory',.24,.135);
        fabric(x+.37,z,w-.75,2.73,.38,'ivory',1.31,.13);
        fabric(-1.37,z,.75,2.75,1.59,'ivory',1.17,.14);
        const back=fabric(-.9,z,.62,2.64,1.54,'ivory',1.65,.21);
        back.rotation.z=.17;
      }
      for(const z of [.09,armEnd])fabric(0,z,3.54,armWidth,1.76,'ivory',.6,.13);
      for(const [z,angle]of [[1.37,.17],[3.06,-.23],[6.27,.26]]){
        part('Patterned cushion',-.23,z,g=>{
          fabric(0,0,.55,1.36,1.27,'graphite',-.63,.2);
          for(let j=0;j<3;j++)for(const y of [-.25,.24]){
            const dot=oval(g,'ivory',.273,y,(j-1)*.38,.025,.214,.12);
            dot.rotation.x=.34;
          }
        },angle).position.y=2.21;
      }
    });
    part('Coffee table',14.61,sofaZ+3.06,()=>{
      box(-1,-2.05,2,4.1,.135,'mediaOak',1.32);
      for(const z of [-1.78,1.68]){
        for(const x of [-.82,.74])box(x,z,.08,.1,1.24,'graphite',.08);
        box(-.82,z,1.64,.1,.08,'graphite',.085);
      }
    });
    shade(21.22,6,1.63,7.91);
    part('TV console',21.23,6,()=>{
      for(const z of [-3.68,3.68])for(const x of [-.63,.63])cylinder(x,z,.06,.38,'graphite',.04);
      box(-.78,-3.97,1.56,7.94,1.38,'mediaOak',.39);
      box(-.84,-4.04,1.68,8.08,.11,'mediaOak',1.77);
      box(-.795,-2.13,.032,4.26,1.17,'graphite',.48);
      for(let j=0;j<33;j++)box(-.83,-2.11+j*.13,.065,.066,1.19,'mediaOak',.47);
      for(const s of [-1,1]){
        box(-.818,3.04*s-.87,.047,1.74,1.2,'mediaOak',.48);
        cylinder(-.88,2.38*s,.026,.47,'brass',.86);
        pipe([-.04,2.08,1.6*s],[-.45,1.9,1.92*s],.041,'graphite');
      }
      box(-.13,-2.43,.17,4.86,2.79,'graphite',2.04);
      box(-.224,-2.37,.025,4.74,2.67,'tv',2.1);
      box(-.72,-1.5,.25,3,.15,'graphite',1.885);
    });
    part('Floor lamp',21.15,1.12,()=>{
      cylinder(0,0,.47,.1,'graphite',.04);
      for(const z of [-.33,.33])cylinder(0,z,.035,4.83,'brass',.12);
      cylinder(0,0,.65,.83,'lampshade',4.79);
    });
    part('Houseplants',0,0,g=>{
      function plant(x,z,y,h,r,pot,variegated=false){
        const base=mesh(g,new T.CylinderGeometry(r,r*.76,r*1.43,16),pot,x,y+r*.715,z);
        cylinder(x,z,r*1.036,r*.12,pot,y+r*1.35);
        cylinder(x,z,r*.96,.028,'darkTrim',base.position.y+r*.76);
        cylinder(x,z,r*.072,.84*h-r*1.42,'woodTrim',y+r*1.42);
        for(let i=0;i<(close?24:10);i++){
          const a=i*2.4,spread=r*(.64+.21*(i%4)),start=h*(.45+.095*(i%5));
          const tipX=x+Math.cos(a)*spread,tipZ=z+Math.sin(a)*spread;
          const p=[x,y+start,z],q=[tipX,y+start+.14*h,tipZ];
          pipe(p,q,.013,'leaf');
          const geo=new T.PlaneGeometry(1,1,4,7),points=geo.attributes.position;
          const colors=[],reach=r*(1.12+.29*(i%4));
          for(let j=0;j<points.count;j++){
            const t=.5-points.getY(j),u=points.getX(j);
            const width=r*(variegated?.52:.93)*Math.sin(t*pi)**.66;
            points.setXYZ(j,width*u,reach*(.46*t-.97*t*t)-width*.19*Math.abs(u),reach*t);
            const green=variegated&&Math.abs(u)===.25?m.limeEdge:m.leaf;
            colors.push(...green.color.toArray());
          }
          geo.computeVertexNormals();geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
          const blade=mesh(g,geo,'foliage',...q);
          blade.rotation.y=pi/2-a;
        }
      }
      const foliage=tint('foliage','wall',state.level==='house'?m.leaf.color:'#ffffff');
      foliage.vertexColors=state.level!=='house';foliage.side=T.DoubleSide;
      plant(7.55,10.3,.04,4.67,.58,'graphite',true);
      plant(7.05,8.9,.04,2.68,.39,'clay');
      plant(20.04,1.31,.04,3.81,.54,'graphite');
      plant(21.23,9.23,1.88,1.22,.25,'paintWhite');
      plant(21.21,2.72,1.88,1.05,.2,'paintWhite');
      plant(3.61,4.28,2.58,.94,.21,'paintWhite');
    });
  }
  function garage(){
    const beamZ=garageZ+(752-44)/65.3, underside=placement.bonus[1]-.96;
    const postX=36.65;
    tint('motor','iron','#29292d');
    tint('safety','wall','#ffcc19');
    tint('pine','wood','#ffbd68');
    tint('loft','paintWhite','#fff6e7');
    tint('garageBrick','brick','#ffffff').color.setRGB(2.3,2.01,1.69);
    part('Garage column',postX,beamZ,()=>{
      cylinder(0,0,.114,underside-garageFloor,'steel',garageFloor);
      cylinder(0,0,.158,3.17,'pine',garageFloor+.02);
      for(const y of [garageFloor,underside-.13])box(-.22,-.22,.44,.44,.085,'steel',y);
    });
    box(27.05,15.92,18.38,.076,underside-garageFloor,'garageBrick',garageFloor).name='Garage brick wall';
    const span=38.1-beamZ,rise=4.45;
    const roofY=z=>8.04+rise*(38.1-z)/span;
    if(state.evCharger!=='existing'){
      const {x,z,inward}=garageCharger(state.evCharger);
      part('EV charger',x,z,g=>{
        const center=.59*inward,base=roofY(z)-.96;
        const led=tint('chargerLight','appliance','#44efb0');
        led.emissive.set('#16ac72');
        tint('chargerShell','appliance','#f4f5f2');
        for(const dz of [-.34,.34]){
          const top=roofY(z+dz)-.05;
          box(center-.59,dz-.07,1.18,.14,.064,'steel',top-.056).rotation.x=Math.atan2(rise,span);
          for(const side of [-.46,.46])cylinder(center+side,dz,.047,top-base-.63,'iron',base+.59);
        }
        fabric(center,0,1.45,1.07,.63,'motor',base,.12);
        fabric(center,0,1.47,1.09,.43,'chargerShell',base+.115,.1);
        fabric(center,-.548,.69,.036,.13,'motor',base+.26,.018);
        box(center-.265,-.57,.53,.009,.045,'chargerLight',base+.304);
        const bolt=new T.Shape();
        bolt.moveTo(.031,.18);
        for(const [x,y] of [[-.109,-.014],[0,-.014],[-.036,-.16],[.113,.049],[.015,.049]])bolt.lineTo(x,y);
        mesh(g,new T.ShapeGeometry(bolt),'chargerShell',center,base-.004,0).rotation.x=pi/2;
        cylinder(0,0,.115,.09,'steel',base-.083);
        cylinder(0,0,.075,.13,'motor',base-.19);
        const grip=garageFloor+3.65;
        cylinder(0,0,.036,base-.18-grip,'motor',grip);
        oval(g,'motor',0,grip+1.1,0,.106,.132,.106);
        cylinder(0,0,.109,.052,'chargerLight',grip+1.074);
        arrange(0,0,inward?inward*(pi/2+.28):pi*.7,()=>{
          cylinder(0,0,.065,.22,'motor',grip+.48);
          for(let i=0;i<4;i++)cylinder(0,0,.073,.018,'iron',grip+.5+i*.047);
          pipe([0,grip+.49,0],[0,grip,.14],.097,'motor');
          pipe([0,grip+.46,.008],[0,grip+.14,.1],.102,'chargerShell');
          fabric(0,.21,.255,.42,.248,'chargerShell',grip-.124,.105);
          pipe([0,grip,.31],[0,grip,.55],.13,'motor');
          pipe([0,grip,.39],[0,grip,.425],.134,'chargerLight');
          if(close){
            pipe([0,grip,.549],[0,grip,.557],.106,'steel');
            for(const [dx,dy,r] of [[-.046,.038,.031],[.046,.038,.031],[0,-.058,.026],[-.066,-.029,.014],[.066,-.029,.014]])
              pipe([dx,grip+dy,.556],[dx,grip+dy,.56],r,'motor');
          }
          fabric(0,.27,.104,.23,.049,'motor',grip+.115,.022);
        });
      });
    }
    cylinder(33.95,16.24,.095,4.26-garageFloor,'appliance',garageFloor);
    pipe([33.95,4.25,16.24],[33.95,4.25,15.98],.095,'appliance');
    box(35.61,16.05,.59,.24,.99,'steel',3.31);
    box(35.68,16.3,.44,.03,.55,'motor',3.57);
    tint('garagePeg','pegboard','#c58747');
    box(45.28,19.35,.105,7.46,1.6,'garagePeg',3.94);
    const selected=state.opener==='existing'?null:openerCenter(state.openerBay);
    if(selected!==null){
      const camera=state.opener==='B5330',dual=state.opener==='B4210';
      tint('openerCase','appliance',camera?'#262e38':'#1c4c7a');
      tint('openerLens','appliance','#fffae2');
      part('Garage opener',selected,27.7,g=>{
        g.userData.model=state.opener;
        fabric(0,0,1.17,1.52,.59,'openerCase',6.86,.105);
        fabric(0,0,1.19,1.55,.13,'motor',7.37,.05);
        for(const end of dual?[-1,1]:[1])fabric(0,end*.77,1.05,.29,.45,'openerLens',6.9,.095);
        for(const side of [-1,1]){
          box(side*.41-.035,-.16,.07,.17,.33,'steel',7.49);
          for(let i=0;i<5;i++)box(side*.586-.01,-.38+i*.115,.02,.048,.19,'motor',7.03);
        }
        if(camera){
          fabric(0,.48,.34,.34,.23,'motor',6.68,.065);
          pipe([0,6.78,.62],[0,6.78,.69],.09,'steel');
          pipe([0,6.78,.69],[0,6.78,.71],.066,'ovenGlass');
        }
        box(-.061,.72,.122,9.36,.13,'iron',7.13);
        box(-.127,1.66,.254,.41,.128,'steel',7);
        pipe([0,7.01,1.88],[0,6.02,1.88],.012,'motor');
        fabric(0,1.88,.23,.065,.115,'entryRed',5.93,.03);
      });
    }
    if(!close)return;
    overhead(false,()=>{
      box(27.05,beamZ-.18,18.31,.34,.56,'loft',underside-.54);
      part('Overhead storage',0,0,()=>{
        for(const [x,w]of [[27.16,4.12],[32.2,3.92],[37.09,3.61],[41.57,3.46]]){
          box(x,beamZ,w,2.53,.16,'loft',7.81);
          box(x,beamZ+2.53,w,.15,.4,'loft',7.58);
          for(const a of [x+.09,x+w-.22]){
            box(a,beamZ,.14,2.53,.25,'loft',7.58);
            box(a,beamZ+2.44,.11,.11,roofY(beamZ+2.44)-7.94,'steel',7.94);
            const brace=box(a-.005,beamZ-.39,.12,3.19,.16,'loft',8.97);
            brace.rotation.x=.62;
          }
        }
        box(40.55,16.1,4.02,5.1,.31,'loft',4.87);
        for(let i=0;i<21;i++){
          const x=40.58+i*.189;
          box(x,21.2,.19,.034,.31,'safety',4.87);
          box(x+.04,21.24,.085,.021,.33,'motor',4.86).rotation.z=-.47;
        }
        const slope=box(40.56,18.25,4,3.31,.16,'loft',5.36);
        slope.rotation.x=-.22;
      });
      part('Garage door hardware',0,0,g=>{
        for(const [mid,half] of [[openerCenter('left'),4.22],[openerCenter('right'),3.89]]){
          if(mid!==selected){
            box(mid-.56,26.89,1.12,1.49,.68,'motor',6.82);
            box(mid-.49,28.38,.98,.18,.53,'appliance',6.91);
            box(mid-.066,28.19,.132,9.59,.122,'iron',7.14);
            for(const x of [mid-.4,mid+.4])box(x,27.4,.056,.16,roofY(27.4)-7.47,'steel',7.47);
          }
          for(const side of [-1,1]){
            const x=mid+side*half;
            box(x-.04,37.52,.09,.14,6.75-garageFloor,'steel',garageFloor);
            box(x-.05,27.91,.1,9.28,.122,'steel',7.08);
            pipe([x,6.72,37.59],[x,7.13,37.17],.063,'steel');
            pipe([x,7.47,28.22],[x,7.47,32.07],.071,'motor');
            for(let i=0;i<34;i++)ring(g,'steel',x,7.47,28.22+i*.11,.082,.015);
            box(x-.057,28.32,.114,.13,roofY(28.32)-7.16,'steel',7.16);
          }
        }
      });
    });
    overhead(true,g=>{
      box(27,15.72,18.59,beamZ-15.72,.11,'ceiling',underside);
      box(27,beamZ-.09,18.59,.1,6.71,'loft',underside);
      const lid=box(27,beamZ,18.57,span,.08,'ceiling',8.04+rise/2);
      lid.scale.z=Math.hypot(span,rise)/span;lid.rotation.x=Math.atan2(rise,span);
      for(const x of [27.03,45.38])box(x,beamZ,.095,span,4.6,'loft',8.02);
      for(const x of [32,41]){
        cylinder(x,30.82,.119,roofY(30.82)-9.95,'lightTube',9.95);
        const l=new T.PointLight(0xfff1dc,22,15,2);l.position.set(x,9.63,31.6);g.add(l);
      }
    });
  }
}
