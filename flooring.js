const mainFloors={
  existing:{name:'Current floors',note:'Mixed finishes from the listing'},
  oak:{name:'Honey oak',label:'Daltile Suttongrove Oak',product:337962082,note:'8 × 48″ wood-look porcelain',caseFt:13.09,price:33.62,grout:200,rate:8,color:'#dca56a'},
  walnut:{name:'Smoked walnut',label:'Ivy Hill Basswood Walnut',product:316684783,note:'8 × 48″ wood-look porcelain',caseFt:15.49,price:123.15,grout:200,rate:8,color:'#93624a'},
  parquet:{name:'Teak parquet',label:'Florida Tile Tahoe Cedar Brown',product:322719066,match:'Cedar substitute. Dry-fit the basketweave first.',note:'MCM · 6 × 24″ basketweave porcelain',caseFt:14,price:32.06,grout:155,rate:11,color:'#b9743e'},
  terrazzo:{name:'Ivory terrazzo',label:'Daltile Outlander Sterling',product:333630567,match:'Greyer than the preview.',note:'MCM · 24 × 24″ porcelain',caseFt:15.21,price:114.68,grout:460,rate:9},
  stella:{name:'Atomic star',label:'Merola Cassis Stella Black',product:317210997,note:'MCM · 9¾″ patterned porcelain',caseFt:10.88,price:127.62,grout:155,rate:12}
};

const woodFloors={
  knightsbridge:{name:'Knightsbridge walnut',label:'Home Decorators Collection Knightsbridge Walnut',type:'Engineered',width:5,thickness:'⅜″',caseFt:19.7,price:64.78,product:333423663,color:'#905c40',rate:4},
  whiteOak:{name:'Natural white oak',label:'Home Decorators Collection Natural White Oak',type:'Engineered',width:7.5,thickness:'⅜″',caseFt:42.948,price:128.41,product:329987531,color:'#d3b186',rate:5},
  gunstock:{name:'Gunstock oak',label:'Bruce Plano Gunstock Oak',type:'Solid',width:2.25,thickness:'¾″',caseFt:20,price:95.80,product:206213570,color:'#b56937',rate:6},
  maple:{name:'Natural maple',label:'Bruce American Originals Country Natural Maple',type:'Solid',width:3.25,thickness:'¾″',caseFt:22,price:158.33,product:204468638,color:'#e8c68c',rate:6}
};
const woodLabel=f=>f.type+' · '+f.width+'″';
const courses=f=>Math.round(96/f.width);

const tileSamples=(()=>{
  const sheets=new Map(),oak=new Image();
  const chipColors=['#a0644a','#c48a62','#d4b28c','#545b52','#687e73','#ede6d8','#a79681','#f8eee2'];
  function paint(id,c){
    const ctx=c.getContext('2d'),wood=woodFloors[id],item=wood||mainFloors[id];
    let seed=321;
    const rand=()=>((seed=seed*16807%2147483647)/2147483647);
    ctx.fillStyle=item.color?'#67513e':'#978975';ctx.fillRect(0,0,1024,1024);
    function tile(x,y,w,h,turned=false){
      ctx.save();ctx.translate(x,y);
      if(turned){ctx.translate(h,0);ctx.rotate(Math.PI/2);}
      const joint=wood?.45:1;
      ctx.beginPath();ctx.rect(joint,joint,w-2*joint,h-2*joint);ctx.clip();
      ctx.fillStyle=item.color|| (id==='terrazzo'?'#dfd4be':'#f1e3ca');ctx.fillRect(0,0,w,h);
      if(item.color){
        if(oak.naturalWidth){
          ctx.save();ctx.rotate(-Math.PI/2);ctx.translate(-h,0);
          ctx.globalCompositeOperation='luminosity';ctx.globalAlpha=wood?(id==='maple'?.20:.42):.62;
          ctx.drawImage(oak,Math.floor(rand()*.73*oak.width),0,Math.floor(oak.width*.245),oak.height,0,0,h,w);
          ctx.restore();
        }
        ctx.fillStyle=rand()<.45?'#492711':'#fff4dc';ctx.globalAlpha=rand()*.17;ctx.fillRect(0,0,w,h);
      }else if(id==='terrazzo'){
        for(let j=0;j<900;j++){
          const u=rand()*w,v=rand()*h,r=.5+Math.pow(rand(),3)*6;
          ctx.fillStyle=chipColors[Math.floor(rand()*chipColors.length)];
          ctx.beginPath();
          for(let k=0;k<6;k++){
            const a=k*1.047+rand()*.6,t=r*(.55+rand()*.6);
            ctx.lineTo(u+Math.cos(a)*t,v+Math.sin(a)*t);
          }
          ctx.fill();
        }
      }else{
        ctx.translate(w/2,h/2);ctx.fillStyle='#384342';ctx.beginPath();
        for(let k=0;k<16;k++){
          const a=k*Math.PI/8,t=k%2?w*.125:k%4?w*.59:w*.51;
          ctx.lineTo(Math.sin(a)*t,Math.cos(a)*t);
        }
        ctx.closePath();ctx.fill();ctx.fillStyle='#c07443';ctx.beginPath();ctx.arc(0,0,6,0,2*Math.PI);ctx.fill();
      }
      ctx.restore();
    }
    if(wood){
      const rows=courses(wood),h=1024/rows;
      for(let row=0;row<rows;row++){
        const count=wood.type==='Solid'?4+row%2:2+row%2;
        const start=-rand()*640/count;
        let x=start;
        for(let i=1;i<=count;i++){
          const next=start+(i+(i===count?0:(rand()-.5)*.48))*1024/count,initial=seed;
          tile(x,row*h,next-x,h);
          if(x<0){seed=initial;tile(x+1024,row*h,next-x,h);}
          x=next;
        }
      }
    }else if(id==='oak'||id==='walnut'){
      for(let row=0;row<12;row++){
        const shift=row%3*512/3;
        for(let col=0;col<2;col++){
          const x=col*512-shift,initial=seed;
          tile(x,row*1024/12,512,1024/12);
          if(x<0){seed=initial;tile(x+1024,row*1024/12,512,1024/12);}
        }
      }
    }else if(id==='parquet'){
      for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++){
        const turn=(i+j)%2;
        tile(256*i+(turn?64*k:0),256*j+(turn?0:64*k),256,64,turn);
      }
    }else{
      const size=id==='stella'?128:256;
      for(let x=0;x<1024;x+=size)for(let y=0;y<1024;y+=size)tile(x,y,size,size);
    }
    const pixels=ctx.getImageData(0,0,1024,1024);
    for(let i=0;i<pixels.data.length;i+=4){
      const n=(rand()-.5)*11;
      for(let j=0;j<3;j++)pixels.data[i+j]+=n;
    }
    ctx.putImageData(pixels,0,0);
  }
  function sheet(id){
    if(!sheets.has(id)){
      const canvas=document.createElement('canvas');canvas.width=canvas.height=1024;
      paint(id,canvas);sheets.set(id,{canvas});
    }
    return sheets.get(id);
  }
  function sample(c){
    const id=c.dataset.sample;
    const size=id==='stella'?310:id==='terrazzo'?430:id==='parquet'?890:580;
    c.getContext('2d').drawImage(sheet(id).canvas,22,24,size,size*c.height/c.width,0,0,c.width,c.height);
  }
  oak.onload=()=>{
    if(!sheets.size)return;
    for(const [id,s] of sheets)if((woodFloors[id]||mainFloors[id]).color){
      paint(id,s.canvas);
      if(s.map)s.map.needsUpdate=true;
    }
    document.querySelectorAll('canvas[data-sample]').forEach(sample);
    document.getElementById('home-model').homeModel?.draw();
  };
  oak.src=finishMaps.oak_veneer_01_diff;
  function material(id,T){
    const s=sheet(id);
    if(!s.map){
      const ft=id==='stella'?6.5:8;
      s.map=new T.CanvasTexture(s.canvas);
      s.map.wrapS=s.map.wrapT=T.RepeatWrapping;s.map.repeat.set(1/ft,1/ft);
      const wood=woodFloors[id];
      if(wood){
        s.map.rotation=Math.PI/2;
        s.map.repeat.set(1/12,12/(courses(wood)*wood.width));
      }
      s.map.colorSpace=T.SRGBColorSpace;s.map.anisotropy=4;
    }
    return new T.MeshStandardMaterial({map:s.map,roughness:.56,envMapIntensity:.23,bumpMap:s.map,bumpScale:.004});
  }
  return {material,sample};
})();
