function createFinishes(T,renderer,loader,status,scene){
  const maps=new Map();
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
      const texture=loader.load(finishMaps[id],undefined,undefined,()=>{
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
    if(sky)return sky.texture;
    const c=canvas(512,256),grad=c.createLinearGradient(0,0,0,256);
    for(const [p,tone] of [[0,'#f7faff'],[.37,'#c8d5e0'],[.5,'#736861'],[.67,'#918473'],[1,'#cdc4ae']])grad.addColorStop(p,tone);
    c.fillStyle=grad;c.fillRect(0,0,512,256);c.fillStyle='#fffcf3';
    for(const x of [63,260,430])for(let j=0;j<3;j++)c.fillRect(x+j*17,75,15,70);
    const source=new T.CanvasTexture(c.canvas);
    source.mapping=T.EquirectangularReflectionMapping;source.colorSpace=T.SRGBColorSpace;
    const filter=new T.PMREMGenerator(renderer),planes=renderer.clippingPlanes;
    renderer.clippingPlanes=[];
    try{
      sky=filter.fromEquirectangular(source);
      return sky.texture;
    }finally{
      renderer.clippingPlanes=planes;
      filter.dispose();
      source.dispose();
    }
  }
  renderer.domElement.addEventListener('webglcontextrestored',()=>{
    sky?.dispose();sky=null;
    if(scene.environment)scene.environment=daylight();
  });
  function tileMap(name){
    if(name==='whiteTile'||name==='pinkTile')return image('whiteTile','diff',2.88,2.88);
    const feet=name==='limestone'?18:8;
    return image(name==='vinyl'||name==='bathFloor'?name:'tile','diff',feet,feet);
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
  function softContact(){
    if(!maps.has('contact-soft')){
      const c=canvas(96,96),fade=c.createRadialGradient(48,48,0,48,48,48);
      for(const [pos,opacity] of [[0,.46],[.36,.33],[.67,.13],[1,0]])fade.addColorStop(pos,'rgba(255,255,255,'+opacity+')');
      c.fillStyle=fade;c.fillRect(0,0,96,96);
      maps.set('contact-soft',new T.CanvasTexture(c.canvas));
    }
    return new T.MeshBasicMaterial({map:maps.get('contact-soft'),color:0x2f1c20,transparent:true,depthWrite:false});
  }
  function apply(m,ambient,sun,fill,photos){
    m.cork=m.carpet.clone();m.cork.name='cork';
    if(!photos){
      scene.environment=null;sun.color.set(0xffffff);fill.color.set(0xffffff);
      return;
    }
    scene.environment=daylight();
    m.cork.map=image('cork','diff',9,6);m.cork.bumpMap=m.cork.map;m.cork.bumpScale=.009;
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
    m.cedar.map=image('shakes','diff',16,8);m.cedar.bumpMap=m.cedar.map;m.cedar.bumpScale=.048;m.cedar.roughness=.9;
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
  return {replaces,apply,floorShading,softContact};
}

function createDaylightPass(T,renderer){
  const target=new T.WebGLRenderTarget(1,1,{samples:renderer.getPixelRatio()>1?0:4});
  target.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType);
  const post=new T.Scene(),screen=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const uniforms={
    colour:{value:target.texture},depth:{value:target.depthTexture},
    pixel:{value:new T.Vector2()},extent:{value:new T.Vector2()},
    planes:{value:new T.Vector2()},perspective:{value:false}
  };
  const material=new T.ShaderMaterial({
    uniforms,depthTest:false,depthWrite:false,
    vertexShader:`
      varying vec2 vUv;
      void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`
      uniform sampler2D colour,depth;
      uniform vec2 pixel,extent,planes;
      uniform bool perspective;
      varying vec2 vUv;
      vec3 viewPoint(vec2 uv){
        float z=texture2D(depth,uv).r;
        float d=perspective?planes.x*planes.y/mix(planes.y,planes.x,z):mix(planes.x,planes.y,z);
        return vec3((uv*2.-1.)*extent*(perspective?d:1.),-d);
      }
      vec3 tangent(vec3 p,vec2 s){
        vec3 a=viewPoint(vUv+s)-p,b=p-viewPoint(vUv-s);
        return abs(a.z)<abs(b.z)?a:b;
      }
      void main(){
        vec4 sampleColor=texture2D(colour,vUv);
        if(sampleColor.a<.001){gl_FragColor=vec4(0.);return;}
        vec3 p=viewPoint(vUv);
        vec3 n=normalize(cross(tangent(p,vec2(pixel.x,0.)),tangent(p,vec2(0.,pixel.y))));
        float scale=2.*extent.y*pixel.y*(perspective?-p.z:1.);
        float reach=clamp(1.7/scale,6.,82.);
        float a=6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        vec2 dir=vec2(cos(a),sin(a));
        float shade=0.;
        for(int i=0;i<20;i++){
          float t=(float(i)+.5)/20.;
          vec3 delta=viewPoint(vUv+pixel*dir*(1.4+reach*t*t))-p;
          float dist=max(.001,length(delta));
          float alignment=(dot(n,delta)-.52*scale)/dist;
          shade+=max(0.,alignment-.035)*max(0.,1.-dist/(reach*scale));
          dir=mat2(-.737369,.67549,-.67549,-.737369)*dir;
        }
        vec3 c=sampleColor.rgb/sampleColor.a;
        c*=1.-vec3(.97,1.,.92)*min(.7,shade*.19);
        gl_FragColor=vec4(c,sampleColor.a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb*=gl_FragColor.a;
      }`
  });
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),material);
  post.add(quad);
  function render(scene,camera){
    const {width,height}=renderer.domElement;
    target.setSize(width,height);
    uniforms.pixel.value.set(1/width,1/height);
    uniforms.extent.value.set(1/camera.projectionMatrix.elements[0],1/camera.projectionMatrix.elements[5]);
    uniforms.planes.value.set(camera.near,camera.far);
    uniforms.perspective.value=!!camera.isPerspectiveCamera;
    const planes=renderer.clippingPlanes;
    try{
      renderer.setRenderTarget(target);
      renderer.render(scene,camera);
      renderer.setRenderTarget(null);
      renderer.clippingPlanes=[];
      renderer.render(post,screen);
    }finally{
      renderer.setRenderTarget(null);
      renderer.clippingPlanes=planes;
    }
  }
  return {render,dispose(){target.dispose();quad.geometry.dispose();material.dispose();}};
}
