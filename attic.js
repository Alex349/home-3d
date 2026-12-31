const homeAttic=(()=>{
  const base=17.04, rim=[[-1.5,-1.7],[24.5,-1.7],[24.5,41.9],[-1.5,41.9]];
  const ridge=[[11.5,11.3],[11.5,28.9]];
  const height=(x,z)=>.52+4.59/13*Math.min(x+1.5,24.5-x,z+1.7,41.9-z);
  function roof({slope,pipe,cylinder,box},offset=base){
    const at=([x,z])=>[x,offset+height(x,z),z];
    const e=rim.map(at),[a,b]=ridge.map(at);
    for(const face of [[e[0],e[1],a],[e[2],e[3],b],[e[0],a,b,e[3]],[e[1],a,b,e[2]]])slope(face,'shingles');
    e.forEach((p,i)=>pipe(p,i<2?a:b,.102,'ridge'));
    pipe(a,b,.115,'ridge');
    for(const x of [10,12.6]){
      cylinder(x,19,.55,1.36,'iron',offset+4.42);
      cylinder(x,19,.65,.23,'ridge',offset+5.66);
    }
    for(const [x,z,r] of [[13.75,21.05,.17],[21,19.4,.11]]){
      const y=offset+height(x,z);
      cylinder(x,z,r*2,.35,'ridge',y-.17);
      cylinder(x,z,r,.86,'steel',y);
      cylinder(x,z,r*.83,.02,'iron',y+.854);
    }
    box(10.9,10.1,1.2,1.1,.61,'ridge',offset+4.46);
    box(10.81,10.02,1.38,1.26,.12,'iron',offset+5.07);
    box(19.6,-1.12,3.37,2.85,6.64+offset+.08,'brick',-.08);
    box(19.43,-1.26,3.7,3.1,.34,'capstone',offset+6.64);
    for(const x of [20.6,21.99]){
      cylinder(x,.12,.43,.58,'steel',offset+6.96);
      cylinder(x,.12,.62,.19,'iron',offset+7.54);
    }
  }

  const ventMaps=new Map();
  function vents({T,materials,state,box},outside=false){
    function grille(key,turned=false){
      if(!ventMaps.has(key)){
        const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
        const ctx=canvas.getContext('2d');
        if(turned)ctx.transform(0,1,1,0,0,0);
        ctx.fillStyle=key==='ridgeSlots'?'#434b51':'#b9c8c2';ctx.fillRect(0,0,128,128);
        for(let y=0;y<128;y+=16){
          ctx.fillStyle='#253539';ctx.fillRect(0,y+2,128,9);
          ctx.fillStyle=key==='ridgeSlots'?'#69737a':'#e3ebe7';ctx.fillRect(0,y+12,128,2);
        }
        const map=new T.CanvasTexture(canvas);
        map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;
        ventMaps.set(key,map);
      }
      materials[key]=new T.MeshStandardMaterial({map:ventMaps.get(key),roughness:.75});
    }
    if(state.soffits){
      grille('soffitSide');grille('soffitEnd',true);
      const y=outside?base-.064:-.194;
      for(const [x,z,w,d]of [[-1.18,.1,.84,40],[23.34,.1,.84,40],[.5,40.56,22,.84],[.5,-1.33,19,.84]]){
        const along=d>w;
        const insetX=along?.06:0,insetZ=along?0:.06;
        box(x+insetX,z+insetZ,w-2*insetX,d-2*insetZ,.132,along?'soffitSide':'soffitEnd',y).name='Vented soffits';
        for(const side of [0,.78]){
          box(x+(along?side:0),z+(along?0:side),along?.06:w,along?d:.06,.14,'steel',y-.004);
        }
      }
    }
    if(state.ridgeVent){
      grille('ridgeSlots',true);
      materials.ridgeCap=new T.MeshStandardMaterial({color:0x605850,roughness:.94});
      materials.ridgeBase=materials.iron.clone();
      const y=(outside?base:0)+height(...ridge[0]);
      box(11,12.1,1,16,.285,'ridgeSlots',y-.075).name='Ridge vent';
      for(const side of [-1,1]){
        box(11.5+side*.26-.27,12.05,.54,16.1,.085,'ridgeBase',y+.20).rotation.z=-side*.29;
        for(let i=0;i<21;i++){
          const cover=box(11.5+side*.26-.27,12.05+i*.766,.54,.758,.08,'ridgeCap',y+.29);
          cover.rotation.z=-side*.29;
        }
      }
    }
  }

  const registers=[
    {room:'primary',x:2.95,z:3.1,side:true,path:[[8.3,7.35],[5.65,7.35],[2.95,5.8]]},
    {room:'primary',x:12.32,z:2.35,path:[[8.3,7.35],[10.6,7.35],[12.32,5.1]]},
    {room:'bedroom2',x:2.35,z:18.9,side:true,path:[[8.3,19.8],[5.65,19.8],[4,18.9]]},
    {room:'bedroom3',x:6.84,z:37.85,path:[[8.3,33.8],[6.84,35.3]]},
    {room:'bedroom4',x:16.4,z:37.85,path:[[8.3,33.8],[13.8,33.8],[16.4,35.25]]}
  ];
  const possible=[
    {room:'primary-bath',x:20.28,z:6,side:true,path:[[8.3,9.45],[15.7,9.45],[18.1,6]]},
    {room:'hall-bath',x:20.6,z:24,side:true,path:[[8.3,27.6],[17.5,27.6],[20.6,26]]}
  ];
  const hall={room:'hall',x:11.65,z:24.65};

  const ervGrilles=[
    {room:'primary',x:4.4,z:10.6},{room:'bedroom2',x:4.4,z:16.5},
    {room:'bedroom3',x:4.4,z:31.1},{room:'bedroom4',x:16.2,z:31.1},
    {room:'hall',x:14.85,z:14.35}
  ];
  const ervCaps=[4.25,18.1].map((x,i)=>{
    const z=i?11.15:12.7;
    return [x,height(x,z),z];
  });
  function ervTerminals({box,cylinder},offset=base){
    for(const [x,h,z] of ervCaps){
      const y=h+offset;
      box(x-.55,z-.58,1.1,1.16,.055,'iron',y-.015).rotation.z=x<11.5?.34:-.34;
      cylinder(x,z,.35,.78,'iron',y-.22);
      for(const dy of [.27,.4,.53])cylinder(x,z,.394,.035,'steel',y+dy);
      cylinder(x,z,.5,.12,'iron',y+.56);
    }
  }
  const hatch={x:13.14,z:24.1,w:3.33,d:2};
  function hallHatch(box,y,below=false){
    const {x,z,w,d}=hatch;
    box(x-.06,z-.06,w+.12,d+.12,.05,below?'steel':'iron',below?y-.05:y);
    box(x,z,w,d,.065,below?'ceiling':'worktop',below?y-.08:y+.05).name='Hall hatch';
    box(x+w-.41,z+.75,.13,.5,.035,'iron',below?y-.114:y+.115);
  }
  function grilles({arrange,box,ceiling,atticErv}){
    hallHatch(box,ceiling,true);
    for(const {x,z,side} of registers)arrange(x,z,side?Math.PI/2:0,part=>{
      part.name='Ceiling register';
      box(-.64,-.31,1.28,.62,.045,'appliance',ceiling-.047);
      box(-.55,-.23,1.1,.46,.014,'iron',ceiling-.058);
      for(let i=-4;i<=4;i++)box(-.035+i*.114,-.225,.07,.45,.022,'appliance',ceiling-.077);
    });
    if(atticErv)for(const {x,z} of ervGrilles){
      box(x-.35,z-.35,.7,.7,.04,'appliance',ceiling-.047);
      box(x-.29,z-.29,.58,.58,.024,'iron',ceiling-.068);
      box(x-.235,z-.235,.47,.47,.038,'appliance',ceiling-.103);
    }
  }

  function make({T,materials,box,pipe,cylinder,arrange,surfaceUV,fabric,state,bedrooms}){
    const solo=state.level==='attic';
    const section=(name,create)=>arrange(0,0,0,g=>{g.name=name;create(g);});
    const tint=(name,source,color)=>{
      const mat=materials[name]=materials[source].clone();
      mat.color.set(color);
      return mat;
    };
    tint('batt','linen',0xffe5bb);
    tint('supply','sheetMetal',0x32999c);
    tint('returnAir','sheetMetal',0xe49b44);
    tint('cabinet','steel',state.system==='gas'?0x536371:0xc8d7d6);
    tint('ply','joist',0xd4a370);

    const [ox,oz]=bedrooms.origin,[sx,sz]=bedrooms.scale;
    const width=(bedrooms.outline[1][0]-ox)/sx,depth=(bedrooms.outline[2][1]-oz)/sz;
    const floor=section('Ceiling joists',()=>{
      for(let i=0;i<12;i++){
        const w=(width-.12)/12,x=w*i;
        box(x,0,.12,depth,.51,'joist');
        if(!solo)box(x+.12,0,w-.12,depth,.45,'batt');
        else for(let j=0;j<5;j++)fabric(x+w/2+.06,(j+.5)*depth/5,w-.13,depth/5-.02,.48,'batt',0,.155);
      }
      box(width-.12,0,.12,depth,.51,'joist');
      for(const z of [0,depth-.13])box(0,z,width,.13,.53,'joist');
    });
    const plan=solo&&section('Bedroom walls below',()=>{
      tint('planWall','wall',0x827566);
      box(0,0,width,depth,.41,'ceiling');
      for(const [x1,z1,x2,z2,holes=[]] of bedrooms.walls){
        const vertical=x1===x2;
        const band=(lo,hi,finish)=>{
          if(hi<=lo)return;
          if(vertical)box((x1-ox)/sx-.1,(lo-oz)/sz,.2,(hi-lo)/sz,.053,finish,.41);
          else box((lo-ox)/sx,(z1-oz)/sz-.1,(hi-lo)/sx,.2,.05,finish,.41);
        };
        let last=vertical?z1:x1;
        for(const [lo,hi,type] of holes){
          band(last,lo,'planWall');
          if(type.includes('window'))band(lo,hi,'sheetMetal');
          last=hi;
        }
        band(last,vertical?z2:x2,'planWall');
      }
    });
    for(let i=0;i<2;i++)box(9.1,15.27+i*4,i?6.64:7.35,3.97,.115,'ply',.51);
    box(hatch.x-.18,23.27,hatch.w+.36,hatch.z+hatch.d+.18-23.27,.115,'ply',.51);
    hallHatch(box,.626);

    function rafter(p,q,w=.14,h=.26){
      const a=new T.Vector3(p[0],height(...p)-.19,p[1]),b=new T.Vector3(q[0],height(...q)-.19,q[1]);
      const len=a.distanceTo(b),d=b.clone().sub(a);
      const wood=box(0,0,len,w,h,'joist');
      wood.position.copy(a).lerp(b,.5);
      wood.rotation.set(0,-Math.atan2(d.z,d.x),Math.atan2(d.y,Math.hypot(d.x,d.z)),'YXZ');
    }
    const sides=[];
    const frame=section('Rafters',()=>{
      rafter(...ridge,.23,.36);
      rim.forEach((p,i)=>rafter(p,ridge[i<2?0:1],.21,.34));
      if(!solo)return;
      for(const sign of [-1,1]){
        const x=11.5+sign*13,z=20.1+sign*21.8;
        sides.push([sign,0,section('Side rafters',()=>{
          for(let i=-10;i<=10;i++){
            const run=Math.min(13,21.8-Math.abs(i*2)),at=20.1+i*2;
            rafter([x,at],[x-sign*run,at]);
          }
        })]);
        sides.push([0,sign,section('End rafters',()=>{
          for(let i=-6;i<=6;i++){
            const at=11.5+i*2;
            if(sign<0&&at>=19.6&&at<=22.97)continue;
            rafter([at,z],[at,z-sign*(13-Math.abs(i*2))]);
          }
        })]);
      }
    });
    for(const x of [-1.49,24.32])box(x,-1.7,.17,43.6,.51,'joist');
    for(const z of [-1.69,41.71])box(-1.32,z,25.64,.17,.51,'joist');
    box(-1.4,-1.6,25.8,43.4,.075,'ply',-.16);
    vents({T,materials,state,box});

    const gas=state.system==='gas';
    section(gas?'Attic furnace':'Attic air handler',()=>{
      box(10,18.35,2.68,4.32,.1,'steel',.635);
      box(10.18,18.39,2.27,4.17,1.96,'iron',.74);
      for(const [z,d] of [[18.4,1.25],[19.69,1.58],[21.31,1.24]]){
        box(10.15,z,2.35,d,2,'cabinet',.755);
        box(12.51,z+.095,.035,d-.19,1.78,'steel',.86);
        box(12.55,z+.23,.05,.31,.085,'iron',2.41);
        if(gas&&z===19.69)for(let i=0;i<7;i++)box(12.55,z+.22,.055,1.14,.05,'iron',1.09+i*.13);
      }
      for(const z of [18.7,18.98]){
        pipe([12.53,1.27,z],[12.99,1.27,z],.056,'brass');
        pipe([12.99,1.27,z],[12.99,.62,z],.056,'brass');
      }
      box(10.24,16.85,2.12,1.54,1.77,'steel',.82);
      box(8.3,17,2,1.21,.92,'supply',.84);
      box(7.68,6.94,1.24,27.28,.97,'supply',.57);
      for(let i=0;i<=9;i++)box(7.65,7+i*3,1.3,.074,1.03,'sheetMetal',.54);
      box(10.28,22.57,2.06,.48,1.68,'steel',.88);
    });

    function duct(parent,points,r,finish){
      const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
      const tube=new T.Mesh(new T.TubeGeometry(curve,points.length*7,r,20,false),materials[finish]);
      tube.castShadow=tube.receiveShadow=true;
      parent.add(tube);
      if(!solo)return;
      const count=Math.ceil(curve.getLength()/1.68);
      for(let i=1;i<count;i++){
        const mid=curve.getPointAt(i/count),v=curve.getTangentAt(i/count).multiplyScalar(.032);
        pipe(mid.clone().sub(v).toArray(),mid.add(v).toArray(),r+.017,'steel');
      }
    }
    function boot(x,z,w,d,finish){
      box(x-w/2-.05,z-d/2-.05,w+.1,d+.1,.13,'iron',.46);
      box(x-w/2,z-d/2,w,d,.5,'sheetMetal',.59);
      box(x-w/2+.07,z-d/2+.07,w-.14,d-.14,.04,finish,1.09);
    }
    const supply=(vent,uncertain)=>{
      const {x,z,path,side}=vent;
      section(uncertain?'Possible bath supply':'Bedroom supply',g=>{
        duct(g,[...path.map(([x,z])=>[x,1.08,z]),[x,.98,z]],.305,'supply');
        boot(x,z,side?.75:1.44,side?1.44:.75,'supply');
      });
    };
    registers.forEach(v=>supply(v,false));
    if(state.atticErv)section('Upstairs ERV',g=>{
      tint('ervFresh','sheetMetal',0x377fe0);
      tint('ervStale','sheetMetal',0x9d5aa7);
      box(9.25,11.32,5.25,3.95,.115,'ply',.51);
      box(10.07,11.92,3.07,2.68,.14,'iron',.63);
      box(10.22,12,2.76,2.5,1.54,'appliance',.77);
      for(const x of [10.25,11.61]){
        box(x,12.04,1.33,2.42,.05,'steel',2.31);
        box(x+.05,14.49,1.23,.045,1.38,'steel',.84);
        box(x+.38,14.53,.57,.08,.08,'iron',1.97);
        for(let i=0;i<5;i++)box(x+.27,12.53+i*.119,.78,.042,.022,'iron',2.357);
      }
      for(const x of [10.22,12.98])for(const z of [12.7,13.94])
        pipe([x-.12,1.68,z],[x+.12,1.68,z],.322,'iron');
      const [intake,exhaust]=ervCaps;
      section('ERV intake',p=>duct(p,[intake,[4.25,2.02,12.7],[4.72,1.73,12.7],[8.35,2.04,12.7],[10.22,1.68,12.7]],.25,'ervFresh'));
      section('ERV exhaust',p=>duct(p,[[12.98,1.68,12.7],[14,1.68,12.7],[17.63,1.84,11.15],[18.1,2.24,11.15],exhaust],.25,'ervStale'));
      duct(g,[[10.22,1.68,13.94],[8.42,2.06,13.94],[6.62,2.06,13.94],[6,2.06,14.56],[6,2.06,20],[6,2.06,31.1]],.24,'ervFresh');
      for(const {x,z,room} of ervGrilles){
        const extract=room==='hall',finish=extract?'ervStale':'ervFresh';
        section(extract?'ERV hall extract':'ERV bedroom supply',p=>{
          const start=extract?[[12.98,1.68,13.94],[14.37,1.68,13.94]]:
            room==='primary'?[[6,2.06,14.56],[6,1.19,12.7],[6,1.25,11.18],[5.45,1.36,z]]:
            [[6,2.06,z],[x<6?5:15.47,2.06,z]];
          duct(p,[...start,[x,1.51,z],[x,1.02,z]],.18,finish);
          boot(x,z,.57,.57,finish);
        });
      }
      ervTerminals({box,cylinder},0);
    });
    if(state.atticExtra){
      possible.forEach(v=>supply(v,true));
      section('Possible hall return',g=>{
        duct(g,[[11.32,1.7,22.93],[11.32,1.6,23.85],[hall.x,1.34,hall.z],[hall.x,.77,hall.z]],.56,'returnAir');
        boot(hall.x,hall.z,2.25,1.6,'returnAir');
      });
    }
    if(!solo)return;
    tint('ridge','wall',0x85786d);
    tint('capstone','wall',0xc6bca6);
    const shingles=tint('shingles','wall',state.photos?0x847a73:0x675f59);
    shingles.side=T.DoubleSide;
    shingles.map=state.photos?outdoorSite.finish(T,'roof'):null;
    const sheathing=tint('sheathing','joist',0xcba77d);
    sheathing.side=T.DoubleSide;
    const faces=[];
    const shell=section('Hip roof',g=>{
      function slope(points,mat){
        const geometry=new T.BufferGeometry();
        geometry.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));
        geometry.setIndex(points.length===4?[0,1,2,0,2,3]:[0,1,2]);
        geometry.computeVertexNormals();
        const mesh=new T.Mesh(surfaceUV(geometry),materials[mat]);
        mesh.receiveShadow=true;
        faces.push(mesh);
        g.add(mesh);
      }
      roof({slope,box,pipe,cylinder},0);
    });
    const chimney=box(19.6,-1.12,3.37,2.85,1.93,'brick');
    const light=new T.PointLight(0xfff2dd,2.2,20,1);
    light.position.set(12.9,3.75,22.9);
    shell.add(light);
    return (inside,nearX,nearZ,atticPlan,showPart)=>{
      const open=!inside&&state.atticView==='open';
      plan.visible=atticPlan;
      floor.visible=!plan.visible;
      if(state.ridgeVent)for(const mat of [materials.ridgeSlots,materials.ridgeBase,materials.ridgeCap]){
        mat.transparent=open;mat.opacity=open?.25:1;mat.depthWrite=!open;
      }
      shell.visible=inside||state.atticView==='roof';
      chimney.visible=!shell.visible;
      light.visible=inside;
      for(const face of faces)face.material=inside?sheathing:shingles;
      frame.visible=inside||!shell.visible&&!plan.visible;
      for(const [x,z,part]of sides)showPart(part,!open||x*nearX+z*nearZ<-.68,true);
    };
  }
  return {base,rim,roof,vents,make,grilles,registers,possible,hall,hatch,ervGrilles,ervCaps,ervTerminals};
})();
