(() => {
  const root=document.getElementById('home-model');
  const el=id=>root.querySelector('#hm-'+id);
  const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
  const room=(id,name,dim,poly,label,finish='carpet',small=false)=>({id,name,dim,poly,label,finish,small});
  const frontClosets={
    bedroom3:{id:'closet3',x:632,from:665,to:746,angle:-90},
    bedroom4:{id:'closet4',x:677,from:574,to:637,angle:90}
  };
  const landingCloset={x:659,from:279,to:347,angle:90};
  const bathNotch={x:736,from:385,to:423,angle:-90};
  const closetOpening=c=>[c.from,c.to,'door'];
  const splitDoor=center=>[center-19*16/12,center+19*16/12,'split-door'];
  const closetDoors=(bedroom,c)=>['closet-doors',c.x-2,c.from,4,c.to-c.from,c.angle,{bedroom,closet:c.id,single:c===bathNotch}];
  const currentSuitePartitions=[
    [736,32,736,270,[[78,133,'door'],[183,230,'door']]], [758,134,758,181],
    [736,181,847,181], [736,238,847,238,[[742,787,'cased']]]
  ];
  const currentSuiteFixtures=[
    ['vanity',741,35,44,38], ['mirror',741,36,44,1],
    ['toilet',802,87,41,32,-90,{finish:'yellowCeramic'}], ['tub',762,135,81,43,180,{finish:'yellowCeramic'}],
    ['built-in',816,185,27,49,-90], ['mirror',751,184,37,2,0,{dressing:true}],
    ['hanging',740,295,103,18,180], ['hanging',825,242,18,53,-90],
    ['shoe-rack',821,286,22,27,-90], ['closet-cupboard',841,251,2,28,-90], ['closet-rail',740,298,81,2,180]
  ];
  const plans={
    main:{name:'Main floor',origin:[207,32],scale:[19,19],
      outline:[[207,32],[641,32],[641,330],[1074,330],[1074,756],[639,756],[639,720],[489,720],[489,756],[207,756]],
      rooms:[
        room('kitchen','Kitchen',`14′6″ × 15′1″`,[[207,251],[293,251],[293,330],[489,330],[489,540],[207,540]],[340,426],'tile'),
        room('living','Living room',`18′1″ × 15′4″`,rect(293,32,348,298),[457,180]),
        room('dining','Dining area',`14′6″ × 10′11″`,rect(207,540,282,216),[348,646]),
        room('entry','Entry',`11′9″ × 20′2″`,[[489,330],[718,330],[718,655],[639,655],[639,720],[489,720]],[563,590],'entry'),
        room('garage','Garage',`18′3″ × 22′1″`,rect(718,330,356,426),[897,540],'concrete'),
        room('laundry','Laundry',`4′1″ × 11′1″`,rect(207,32,86,219),[250,130],'tile',true),
        room('powder','Half bath',`3′8″ × 4′10″`,rect(639,655,79,101),[678,710],'bathFloor',true)
      ],
      walls:[
        [207,32,641,32,[[322,428,'slider']]], [641,32,641,330],
        [641,330,718,330], [718,330,1074,330], [1074,330,1074,756],
        [718,756,1074,756,[[735,894,'garage'],[914,1058,'garage']]],
        [639,756,718,756,[[654,654+19*19/12,'short-window']]], [639,655,639,756],
        [489,720,639,720,[[507,622,'entry-pair']]], [489,720,489,756],
        [207,756,489,756,[[282,430,'window']]],
        [207,32,207,756,[[258.5,315.5,'side-door'],[360,504,'window']]],
        [293,32,293,330,[splitDoor(298)]],
        [207,251,293,251,[[224,285,'door']]],
        [293,330,641,330,[[333,387,'pass'],splitDoor(521)]],
        [489,330,489,720,[[438,491,'door'],[566,694,'door']]],
        [207,540,489,540,[splitDoor(342)]],
        [718,330,718,756,[[593,653,'garage-entry']]],
        [639,538,639,592], [639,592,718,592,[[645,712,'closet-pair']]],
        [548,399,639,399], [639,538,718,538],
        [639,655,718,655,[[650,701,'door']]]
      ],
      kitchenFixtures:[
        ['counter',296,333,69,38], ['countertop',365,333,29,38], ['counter',394,333,92,38], ['counter',444,371,42,12,-90],
        ['sink',395,339,49,25], ['dishwasher',365,334,29,37], ['stove',444,383,42,48,-90],
        ['fridge',382,486,57,51,180],
        ['counter',445,499,41,38,180], ['microwave',450,505,30,28,180],
        ['upper',296,333,36,19], ['upper',333,333,54,19,0,{bottom:6,height:1.25}], ['upper',389,333,78,19],
        ['upper',467,333,19,50,-90], ['hood',455,383,31,48,-90],
        ['upper',467,383,19,48,-90,{bottom:6,height:1.25}],
        ['upper',445,518,41,19,180], ['upper',382,518,57,19,180,{bottom:6,height:1.25}],
        ['soffit',296,333,190,19], ['soffit',467,352,19,79], ['soffit',382,518,104,19],
        ['backsplash',296,333,36,1], ['backsplash',389,333,97,1], ['backsplash',485,371,1,60,-90], ['backsplash',445,536,41,1,180],
      ],
      originalLaundry:[
        ['washer',241,109,48,45,-90], ['dryer',212,38,46,50],
        ['upper',211,36,58,20,0,{bottom:5.05,height:2.90}], ['upper',270,36,19,113,-90,{bottom:5.05,height:2.90}],
        ['shelf',211,36,58,13]
      ],
      fixtures:[
        ['vanity',684,659,30,45,-90], ['mirror',713,661,1,41,-90], ['toilet',672,711,42,33,-90],
        ['chimney',583,32,58,42]
      ]
    },
    bedrooms:{name:'Bedroom level',origin:[433,32],scale:[18.02,18.02],
      outline:rect(433,32,414,724),
      rooms:[
        room('primary','Primary bedroom',`16′5″ × 12′9″`,rect(433,32,303,238),[580,153]),
        room('primary-bath','Primary bath',`5′9″ × 7′10″`,[[736,32],[791,32],[791,78],[847,78],[847,181],[736,181]],[796,119],'bathFloor',true),
        room('walk-in','Primary dressing / closet',`Approx. 5′9″ × 7′0″`,rect(736,181,111,136),[792,249],'carpet',true),
        room('bedroom2','Bedroom 2',`9′7″ × 13′1″`,rect(433,270,181,240),[523,390]),
        room('hall','Hall',`6′6″ × 13′2″`,[[614,270],[736,270],[736,317],[847,317],[847,380],[758,380],[758,430],[736,430],[736,510],[614,510]],[695,391],'carpet',true),
        room('hall-bath','Hall bath',`5′9″ × 8′10″`,[[758,380],[847,380],[847,544],[736,544],[736,430],[758,430]],[798,480],'bathFloor',true),
        room('bedroom3','Bedroom 3',`13′1″ × 13′3″`,[[433,510],[677,510],[677,566],[632,566],[632,756],[433,756]],[530,635]),
        room('bedroom4','Bedroom 4',`9′1″ × 13′3″`,[[677,510],[736,510],[736,544],[847,544],[847,756],[677,756]],[761,650]),
        room('closet3','Bedroom 3 closet','Front end',rect(632,654,45,102),[654,705],'carpet',true),
        room('closet4','Bedroom 4 closet','Hall end',rect(632,566,45,88),[654,610],'carpet',true)
      ],
      walls:[
        [433,32,847,32,[[555,616,'window']]],
        [433,32,433,756,[[125,186,'window'],[355,427,'window'],[599,669,'window']]],
        [847,32,847,756,[[82,129,'short-window'],[467,523,'short-window'],[677,736,'window']]],
        [433,756,847,756,[[532,592,'window'],[699,758,'window']]],
        ...currentSuitePartitions,[736,270,736,317],
        [791,32,791,78], [791,78,847,78],
        [736,317,847,317],
        [433,270,736,270,[[681,733,'door']]],
        [614,270,614,510,[[356,442,'door'],[446,506,'door']]],
        [614,353,659,353], [659,270,659,353,[closetOpening(landingCloset)]], [659,353,659,445], [614,445,659,445],
        [736,380,847,380], [758,380,758,430], [736,430,758,430],
        [736,380,736,430,[closetOpening(bathNotch)]],
        [736,430,736,544,[[433,488,'door']]], [736,544,847,544],
        [433,510,736,510,[[619,668,'door'],[683,731,'door']]],
        [677,510,677,756,[closetOpening(frontClosets.bedroom4)]], [632,566,677,566],
        [632,566,632,756,[closetOpening(frontClosets.bedroom3)]], [632,654,677,654]
      ],
      fixtures:[
        ...currentSuiteFixtures,
        ['low-hatch',438,193,16,42,90],
        ['closet-doors',612,356,4,86,-90,{bedroom:'bedroom2'}],
        closetDoors('hall',landingCloset),closetDoors('hall',bathNotch),
        ...Object.entries(frontClosets).map(([bedroom,c])=>closetDoors(bedroom,c)),
        ['tub',762,384,81,45,0,{screen:true}], ['toilet',803,461,39,32,-90],
        ['vanity',741,502,99,35,180], ['mirror',741,540,99,1,180]
      ]
    },
    family:{name:'Family room',origin:[376,35],scale:[30.1,30.1],
      outline:[[376,35],[1049,35],[1049,428],[998,428],[998,528],[908,528],[908,428],[495,428],[495,752],[371,752],[371,537],[231,537],[231,428],[376,428]],
      rooms:[room('family-room','Family room',`22′4″ × 16′6″ incl. landing`,rect(376,35,673,393),[680,214]),room('connections','Main & bedroom stairs','Split landing',[[231,428],[495,428],[495,752],[371,752],[371,537],[231,537]],[431,489],'carpet',true)],
      walls:[[376,35,1049,35,[[571,875,'picture']]],[376,35,376,428],[1049,35,1049,428],[495,428,1049,428,[[908,999,'cased']]],[231,428,376,428],[231,537,371,537],[371,537,371,752],[371,752,495,752],[495,428,495,752]],
      fixtures:[]
    },
    bonus:{name:'Bonus room',origin:[44,44],scale:[65.3,65.3],
      outline:[[44,145],[145,44],[910,44],[910,483],[1145,483],[1145,44],[1235,44],[1235,744],[44,744]],
      rooms:[room('bonus-room','Bonus room',`18′3″ × 10′6″`,null,[741,605],'vinyl')],
      walls:[[44,145,145,44],[145,44,910,44],[1145,44,1235,44],[1235,44,1235,744,[[230,603,'window']]],[44,744,1235,744],[44,145,44,744]],
      fixtures:[['upper',60,150,65,90,90,{finish:'appliance',bottom:4.68,height:2.56}],['upper',60,240,65,210,90,{finish:'appliance',bottom:4.68,height:1.7}],['work-cart',210,330,210,145]]
    },
    attic:{name:'Attic',origin:[0,0],scale:[1,1],outline:homeAttic.rim,rooms:[],fixtures:[],walls:[]},
    basement:{name:'Basement',origin:[266,39],scale:[42.7,42.7],
      outline:[[266,39],[1220,39],[1220,601],[436,601],[436,750],[59,750],[59,595],[266,595]],
      rooms:[room('basement-room','Basement','',[[266,39],[1220,39],[1220,601],[436,601],[436,750],[266,750]],[743,320],'concrete')],
      walls:[[266,39,1220,39,[[595,750,'hopper']]],[1220,39,1220,601,[[265,400,'hopper']]],[436,601,1220,601],[436,601,436,750],[59,750,436,750],[59,595,266,595],[266,39,266,595],[885,160,885,601]],
      fixtures:[]
    }
  };
  plans.bonus.rooms[0].poly=plans.bonus.outline;
  if(!window.THREE){el('loading').textContent='3D could not load. Reopen the model to try again.';el('loading').setAttribute('role','alert');return;}
  const T=window.THREE;
  const tallUpper=(x,z,w,d,angle=0,bottom=4.7)=>['upper',x,z,w,d,angle,{bottom,height:8-bottom}];
  const fridgeBank=[['fridge',382,486,57,51,180],tallUpper(382,518,57,19,180,5.85)];
  const wallHood=plans.main.kitchenFixtures.find(f=>f[0]==='hood');
  const eastCookingRun=[
    ['counter',448,333,38,102,-90],['invisacook',454,383,30,48,-90],
    wallHood,tallUpper(467,333,19,50,-90),tallUpper(467,383,19,48,-90,6)
  ];
  const dishwasherBay=(x,z,w,d,angle=0)=>[['dishwasher',x,z,w,d,angle],['countertop',x,z,w,d,angle]];
  const barOpening=[317,450,'bar-pass'],barHeight=3.5,barThickness=.13;
  const livingBar=['breakfast-bar',barOpening[0],303,barOpening[1]-barOpening[0],31];
  const ovenStack=['appliance-tower',440,499,46,38,180,{stacked:true}];
  const sinkBesideDishwasher=[...dishwasherBay(349,333,38,38),['sink-base',387,333,61,38]];
  const kitchenLayouts={
    existing:{name:'Current kitchen',fixtures:plans.main.kitchenFixtures},
    perimeter:{name:'Perimeter L',fixtures:[
      livingBar,...fridgeBank,...eastCookingRun,ovenStack,['counter',296,333,53,38],...sinkBesideDishwasher,
      tallUpper(296,333,20,19),['backsplash',296,333,20,1]
    ]},
    galley:{name:'Baking galley',fixtures:[
      livingBar,...fridgeBank,...eastCookingRun,...dishwasherBay(296,333,38,38),['sink-base',334,333,61,38],['counter',395,333,53,38],
      ['appliance-tower',219,499,46,38,180],['counter',265,499,38,38,180],tallUpper(265,518,38,19,180),
      ['counter',440,499,46,38,180],['microwave',449,505,30,27,180],tallUpper(440,518,46,19,180)
    ]},
    peninsula:{name:'Prep peninsula',fixtures:[
      livingBar,...fridgeBank,...eastCookingRun,ovenStack,['counter',300,333,49,99,90],...sinkBesideDishwasher
    ]}
  };
  const stage=el('stage'), labels=el('labels');
  const barCamera={az:-2.54,elev:.86,zoom:1.06};
  const suiteCamera={az:-.90,elev:1.05,zoom:1.04};
  const closetCamera={az:-1.48,elev:.82,zoom:1.03};
  function bathCamera(){
    const shower=plans.bedrooms.fixtures.find(f=>f[0]==='suite-shower'),angle=shower?.[5]||0;
    const az=shower?.[6]?.cornerEntry?-.38:angle*Math.PI/180+(angle ? .36 : -.18);
    return {az,elev:1.02,zoom:1.1};
  }
  const basementCamera={az:-.30,elev:.93,zoom:1.05};
  const mainCamera={az:-.42,elev:1.1,zoom:1};
  const ductCamera={az:-.55,elev:1.08,zoom:1};
  const ervDefault={show:true,access:true,setback:20,bottom:34,ducts:true,trace:0,view:'overview'};
  let state={schema:11,erv:{...ervDefault},level:'house',room:'',layout:'peninsula',suiteLayout:'existing',cut:true,spread:false,photos:true,az:.64,elev:.66,zoom:1.045,tool:'explore',selected:''};
  let timelineBase=null;
  state.floorFinish='existing';
  state.upstairsFinish='existing';
  Object.assign(state,{dekton:'danae',hoodFinish:'existing',vanityFinish:'existing',familyCarpet:'existing'});
  state.wallHungToilet=false;
  state.entryBench=false;
  state.evCharger='existing';
  state.opener='existing';
  state.openerBay='left';
  state.backupBattery='existing';
  state.batteryLocation='garage';
  state.inverterLocation='panel';
  state.bonusLayout='studio';
  const laundryLayouts={
    ge:{name:'GE Profile',width:28,height:79.5,depth:34,rear:6,open:56.5},
    lg:{name:'LG WashTower',width:27,height:74.375,depth:32.75,rear:4,open:57.5},
    existing:{name:'Current layout'}
  };
  state.laundryLayout='ge';
  state.laundryStorage=true;
  state.removeChute=false;
  const inLaundry=()=>state.level==='main'&&state.room==='laundry';
  const inGarage=()=>state.level==='main'&&state.room==='garage';
  const inches=n=>Math.floor(n)+' ⅛¼⅜½⅝¾⅞'.charAt(Math.round(n%1*8)).trim()+'″';
  Object.assign(state,outdoorSite.defaults);
  state.livingLayout='oak';
  state.stoveFinish=defaultStoveFinish;state.stoveHeight='low';
  state.evening=false;
  state.softDaylightEnabled=true;
  const inLiving=()=>state.level==='main'&&state.room==='living';
  const softDaylight=()=>state.softDaylightEnabled&&!(inLiving()&&state.evening);
  const inDining=()=>state.level==='main'&&state.room==='dining';
  state.tableLength=71;state.chairCount=8;
  state.game='social';state.cue=42;state.cueSpace=true;
  state.loungeChairs=[];
  const currentGame=()=>hostingLayouts[state.livingLayout==='existing'?'fireside':state.game];
  function livingDescription({livingLayout,game,stoveFinish,stoveHeight}=state){
    const corner=stoveFinish==='existing'?'Existing chimney':
      stoveFinishes[stoveFinish].name+' · '+stoveHeights[stoveHeight]+'″';
    return livingLayout==='oak'?hostingLayouts[game].name+' · Oak wall · '+corner:corner;
  }
  function stoveSettings(p){
    const fallback=p.livingLayout==='existing'?'existing':defaultStoveFinish;
    return {stoveFinish:p.stoveFinish==='existing'||Object.hasOwn(stoveFinishes,p.stoveFinish)?p.stoveFinish:fallback,
      stoveHeight:Object.hasOwn(stoveHeights,p.stoveHeight)?p.stoveHeight:'low'};
  }
  const tableSizes={71:71,90:90.5,110:110};
  const diningEntry=[[14.44,4.82,29.46],[6.8,2.15,32.69]];
  state.rackFolded=false;
  state.prxBench=false;
  state.benchFolded=false;
  state.sauna=false;
  state.lightScene='both';
  state.showLights=false;
  state.atticView='open';state.atticExtra=true;state.atticErv=false;
  state.soffits=false;state.ridgeVent=false;
  state.officeMode=false;
  state.murphyDown=false;
  const beds={queen:[60,80],king:[76,80],full:[54,75],twin:[39,75],'cal-king':[72,84]};
  const bedroomIds=['primary','bedroom2','bedroom3','bedroom4'];
  const suite={id:'primary-suite',name:'Primary Suite',dim:'Bedroom, bath & dressing closet',
    rooms:['primary','primary-bath','walk-in'],poly:[[433,32],[791,32],[791,78],[847,78],[847,317],[736,317],[736,270],[433,270]]};
  const originalBedrooms=plans.bedrooms;
  function bedroomOption(rooms,partitions,fixtures){
    return {...originalBedrooms,
      rooms:[...rooms,...originalBedrooms.rooms.filter(r=>!suite.rooms.includes(r.id))],
      walls:[...originalBedrooms.walls.filter(w=>!currentSuitePartitions.includes(w)),...partitions],
      fixtures:[...originalBedrooms.fixtures.filter(f=>!currentSuiteFixtures.includes(f)),...fixtures]};
  }
  const bathShape=(wall,edge)=>[[wall,32],[791,32],[791,78],[847,78],[847,edge],[wall,edge]];
  const showerSeatDepth=1.42;
  function showerDimensions(plan){
    const [, , ,w,d,angle=0,options={}]=plan.fixtures.find(f=>f[0]==='suite-shower');
    const across=w/plan.scale[0],along=d/plan.scale[1],turned=angle%180!==0;
    const width=(turned?along:across)-.08-.05,depth=(turned?across:along)-.09-.06;
    return {width,depth,clearWidth:options.rearBench?width:width-showerSeatDepth,clearDepth:options.rearBench?depth-showerSeatDepth-.01:depth};
  }
  const suiteLayouts={
    existing:{name:'Current suite',plan:originalBedrooms},
    gallery:{name:'Wardrobe wall',plan:bedroomOption([
      room('primary','Primary bedroom','Bedroom-facing storage',[[433,32],[698,32],[698,177],[736,177],[736,270],[433,270]],[565,146]),
      room('primary-bath','Primary bath','Double vanity & seated shower',bathShape(736,317),[787,175],'bathFloor',true),
      room('walk-in','Wardrobe wall','Four bedroom-facing bays',rect(698,32,38,145),[717,106],'carpet',true)
    ],[
      [736,32,736,270,[[180,246,'door']]]
    ],[
      ['wardrobe',700,36,33,138,-90,{aisle:3,bays:4}],['toilet',801,87,42,32,-90],
      ['vanity',810,132,33,94,-90,{bowls:2}],['mirror',842,134,1,90,-90],
      ['suite-shower',740,232,103,81,180]
    ])},
    retreat:{name:'Shower retreat',plan:bedroomOption([
      room('primary','Primary bedroom','Built-in wardrobe beside the bath',[[433,32],[666,32],[666,145],[704,145],[704,177],[736,177],[736,270],[433,270]],[558,145]),
      room('primary-bath','Primary bath','Corner-entry shower & screened toilet',[[704,32],[791,32],[791,78],[847,78],[847,317],[736,317],[736,177],[704,177]],[779,174],'bathFloor',true),
      room('walk-in','Bedroom wardrobe','Full-height built-ins',rect(666,32,38,113),[685,90],'carpet',true)
    ],[
      [704,32,704,177],[704,177,736,177],[736,177,736,270,[[187,244,'door']]],
      [793,255,847,255]
    ],[
      ['wardrobe',668,35,33,107,-90],['suite-shower',708,36,79,113,90,{rightBench:true,cornerEntry:true}],
      ['vanity',809,135,34,106,-90,{bowls:2}],['mirror',842,137,1,102,-90],
      ['toilet',801,272,42,32,-90]
    ])},
    nook:{name:'Paired wardrobes',plan:bedroomOption([
      room('primary','Primary bedroom','Two dressing areas',[[433,32],[668,32],[668,186],[736,186],[736,218],[847,218],[847,277],[736,277],[736,270],[433,270]],[555,145]),
      room('primary-bath','Primary bath','Square shower & double vanity',[[668,32],[791,32],[791,78],[847,78],[847,218],[736,218],[736,186],[668,186]],[783,156],'bathFloor',true),
      room('walk-in','Entry wardrobe','Second bank of fitted storage',rect(736,277,111,40),[790,297],'carpet',true)
    ],[
      [668,32,668,186],[668,186,736,186,[[675,733,'door']]],[736,186,736,218],[736,218,847,218]
    ],[
      ['wardrobe',437,35,108,35],['wardrobe',740,280,103,33,180],
      ['vanity',740,185,103,30,180,{bowls:2}],['mirror',741,214,101,1,180],
      ['suite-shower',672,36,102,102,0,{rearBench:true}],['toilet',802,82,32,42]
    ])}
  };
  plans.bedrooms=suiteLayouts[state.suiteLayout].plan;
  const furnitureNames={bed:'Bed',nightstand:'Nightstand',dresser:'Dresser'};
  const furnitureRoom=()=>state.room===suite.id?'primary':state.room;
  let furniture=[],suiteFurniture={};
  const uid=()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8);
  const round=n=>Math.round(n*100)/100;
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const zoomLimit=()=>state.outdoors==='lot'?16:3;
  let feedbackTimer;
  function status(text){
    const feedback=el('feedback');
    feedback.textContent=text;
    clearTimeout(feedbackTimer);
    feedbackTimer=setTimeout(()=>{feedback.textContent='';},3500);
  }
  const bonusAccess={id:'bonus-stairs',name:'Family ↔ bonus stairs',dim:'Level landing · four steps up to the bonus room'};
  const splitLevel=level=>level==='family'||level==='bonus';
  const roomFor=(level,id)=>splitLevel(level)&&id===bonusAccess.id?bonusAccess:level==='bedrooms'&&id===suite.id?suite:plans[level]?.rooms.find(r=>r.id===id);
  function currentRoomId(level,id,z){
    if(level==='basement')return '';
    if(level!=='bedrooms')return id;
    if(id==='dressing')return 'walk-in';
    if(id==='closets')return z===undefined?'':z*originalBedrooms.scale[1]+originalBedrooms.origin[1]<654?'closet4':'closet3';
    return id;
  }
  const roomPoly=(level,id)=>{const p=plans[level];return roomFor(level,id).poly.map(([x,z])=>[(x-p.origin[0])/p.scale[0],(z-p.origin[1])/p.scale[1]]);};
  function contains(poly,x,z){
    let inside=false;
    for(let i=0,j=poly.length-1;i<poly.length;j=i++){
      const[a,b]=poly[i],[c,d]=poly[j];
      if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)inside=!inside;
    }
    return inside;
  }
  function footprint(f){
    const turn=f.angle%180!==0,w=(turn?f.d:f.w)/2,d=(turn?f.w:f.d)/2;
    return {left:f.x-w,right:f.x+w,top:f.z-d,bottom:f.z+d};
  }
  function placementObstacles(f,others){
    if(f.room!=='primary')return others;
    const {origin,scale,fixtures}=plans.bedrooms;
    const fixed=fixtures.filter(s=>s[0]==='wardrobe').map(([,x,z,w,d,angle=0,options={}])=>{
      const radians=angle*Math.PI/180,aisle=options.aisle||0;
      const dx=Math.round(Math.sin(radians))*aisle,dz=Math.round(Math.cos(radians))*aisle;
      return {room:'primary',x:(x+w/2-origin[0])/scale[0]+dx/2,z:(z+d/2-origin[1])/scale[1]+dz/2,
        w:w/scale[0]+Math.abs(dx),d:d/scale[1]+Math.abs(dz),angle:0};
    });
    return others.concat(fixed);
  }
  function fits(f,others=furniture){
    const poly=roomPoly('bedrooms',f.room),b=footprint(f),margin=.24;
    if([[b.left-margin,b.top-margin],[b.right+margin,b.top-margin],[b.right+margin,b.bottom+margin],[b.left-margin,b.bottom+margin]].some(([x,z])=>!contains(poly,x,z)))return false;
    for(let x=b.left-margin;x<=b.right+margin+.001;x+=Math.min(.5,(b.right-b.left+2*margin)/2)){
      if(!contains(poly,x,b.top-margin)||!contains(poly,x,b.bottom+margin))return false;
    }
    for(let z=b.top-margin;z<=b.bottom+margin+.001;z+=Math.min(.5,(b.bottom-b.top+2*margin)/2)){
      if(!contains(poly,b.left-margin,z)||!contains(poly,b.right+margin,z))return false;
    }
    if(!contains(poly,b.right+margin,b.bottom+margin))return false;
    return !placementObstacles(f,others).some(o=>{if(o.id===f.id||o.room!==f.room)return false;const a=footprint(o);return b.left<a.right-.015&&b.right>a.left+.015&&b.top<a.bottom-.015&&b.bottom>a.top+.015;});
  }
  function findSpot(f,preferred,others=furniture){
    const wanted={...f,x:round(preferred.x),z:round(preferred.z)};
    if(fits(wanted,others))return wanted;
    const {right:halfW,bottom:halfD}=footprint({...f,x:0,z:0});
    const xs=new Set([wanted.x]),zs=new Set([wanted.z]),candidates=[];
    function edges(coords,lo,hi,r){
      coords.add(Math.floor((lo-r)*100)/100);coords.add(Math.ceil((hi+r)*100)/100);
    }
    for(const [x,z] of roomPoly('bedrooms',f.room)){
      edges(xs,x,x,halfW+.25);edges(zs,z,z,halfD+.25);
    }
    for(const o of placementObstacles(f,others)){
      if(o.room!==f.room||o.id===f.id)continue;
      const b=footprint(o);edges(xs,b.left,b.right,halfW);edges(zs,b.top,b.bottom,halfD);
    }
    for(const x of xs)for(const z of zs)candidates.push({x,z});
    candidates.sort((a,b)=>Math.hypot(a.x-preferred.x,a.z-preferred.z)-Math.hypot(b.x-preferred.x,b.z-preferred.z));
    for(const p of candidates)if(fits({...f,...p},others))return {...f,...p};
    return null;
  }
  function cleanPiece(f){
    if(!f||typeof f.id!=='string'||!/^[a-z0-9-]{1,50}$/.test(f.id)||!bedroomIds.includes(f.room)||!Object.hasOwn(furnitureNames,f.kind)||![f.x,f.z,f.w,f.d,f.angle].every(Number.isFinite)||f.w<1||f.w>12||f.d<1||f.d>12)return null;
    return {id:f.id,room:f.room,kind:f.kind,x:round(f.x),z:round(f.z),w:round(f.w),d:round(f.d),angle:((Math.round(f.angle/90)*90)%360+360)%360};
  }
  const packPiece=f=>[f.id,f.kind,f.x,f.z,f.w,f.d,f.angle];
  function unpackPiece(row){
    if(!Array.isArray(row))return null;
    const [id,kind,x,z,w,d,angle]=row;return cleanPiece({room:'primary',id,kind,x,z,w,d,angle});
  }
  function sampleBedroom(){
    return [['bed',7.25,9.25,6,7,180],['nightstand',3,12,2,1.5,180],['nightstand',11.25,12,2,1.5,180],['dresser',2.78,1.11,5,1.67,0]]
      .map(([kind,x,z,w,d,angle])=>({id:uid(),room:'primary',kind,x,z,w,d,angle}));
  }
  function changeSuite(key){
    if(key===state.suiteLayout)return 0;
    suiteFurniture[state.suiteLayout]=furniture.filter(f=>f.room==='primary').map(packPiece);
    const visited=Object.hasOwn(suiteFurniture,key);
    const rows=visited?suiteFurniture[key]:(suiteFurniture.existing||[]);
    const incoming=!visited&&key!=='existing'&&!rows.length?sampleBedroom():rows.map(unpackPiece).filter(Boolean);
    delete suiteFurniture[key];
    state.suiteLayout=key;plans.bedrooms=suiteLayouts[key].plan;
    furniture=furniture.filter(f=>f.room!=='primary');
    return placeSavedPieces(incoming);
  }
  function placeSavedPieces(incoming){
    const pending=[];
    for(const f of incoming){
      if(furniture.length<24&&!furniture.some(o=>o.id===f.id)&&fits(f))furniture.push(f);else pending.push(f);
    }
    let missing=0;
    for(const f of pending){
      const preferred=state.suiteLayout==='nook'&&f.room==='primary'&&f.kind==='dresser'?{x:8.95,z:1.11}:f;
      const position=findSpot(f,preferred);
      if(position&&furniture.length<24&&!furniture.some(o=>o.id===f.id))furniture.push(position);else missing++;
    }
    return missing;
  }
  function acceptSaved(s){
    const p=s?.privateContent,c=s?.modelContent;
    if(![2,3,4,5,6,7,8,9,10,11].includes(p?.schema))return;
    state.floorFinish=Object.hasOwn(mainFloors,p.floorFinish)?p.floorFinish:'existing';
    state.upstairsFinish=Object.hasOwn(woodFloors,p.upstairsFinish)?p.upstairsFinish:'existing';
    state.dekton=Object.hasOwn(dektonFinishes,p.dekton)?p.dekton:'danae';
    state.hoodFinish=['steel','black'].includes(p.hoodFinish)?p.hoodFinish:'existing';
    state.vanityFinish=['sage','walnut'].includes(p.vanityFinish)?p.vanityFinish:'existing';
    state.wallHungToilet=p.wallHungToilet===true;
    state.entryBench=p.entryBench===true;
    state.evCharger=['left','middle','right'].includes(p.evCharger)?p.evCharger:'existing';
    state.opener=Object.hasOwn(garageOpeners,p.opener)?p.opener:'existing';
    state.openerBay=p.openerBay==='right'?'right':'left';
    state.backupBattery=Object.hasOwn(batterySizes,p.backupBattery)?p.backupBattery:'existing';
    state.batteryLocation=p.batteryLocation==='shed'?'shed':'garage';
    state.inverterLocation=p.inverterLocation==='garage'?'garage':'panel';
    state.familyCarpet=['oat','moss'].includes(p.familyCarpet)?p.familyCarpet:'existing';
    state.bonusLayout=p.bonusLayout==='existing'?'existing':'studio';
    state.laundryLayout=Object.hasOwn(laundryLayouts,p.laundryLayout)?p.laundryLayout:'ge';
    state.laundryStorage=p.laundryStorage!==false;
    state.removeChute=p.removeChute===true;
    state.livingLayout=p.livingLayout==='existing'?'existing':'oak';
    Object.assign(state,stoveSettings(p));
    state.evening=!!p.evening;
    state.softDaylightEnabled=p.softDaylightEnabled!==false;
    state.tableLength=Object.values(tableSizes).includes(p.tableLength)?p.tableLength:71;
    state.chairCount=[4,6,8].includes(p.chairCount)?p.chairCount:8;
    state.game=Object.hasOwn(hostingLayouts,p.game)?p.game:'social';
    state.loungeChairs=Object.keys(loungeChairs).filter(key=>Array.isArray(p.loungeChairs)&&p.loungeChairs.includes(key));
    state.cue=[42,48,58].includes(p.cue)?p.cue:42;
    state.cueSpace=p.cueSpace!==false;
    state.rackFolded=p.rackFolded===true;
    state.prxBench=p.prxBench===true;
    state.benchFolded=p.benchFolded===true;
    state.sauna=p.sauna===true;
    state.lightScene=Object.hasOwn(studioScenes,p.lightScene)?p.lightScene:'both';
    state.showLights=p.showLights===true;
    state.atticView=['open','frame','roof'].includes(p.atticView)?p.atticView:'open';
    state.atticErv=p.atticErv===true;
    state.atticExtra=p.atticExtra!==false;
    state.soffits=p.soffits===true;state.ridgeVent=p.ridgeVent===true;
    state.officeMode=p.officeMode===true;
    state.murphyDown=p.murphyDown===true;
    state.erv={...ervDefault,show:p.erv?.show!==false,access:p.erv?.access!==false,ducts:p.erv?.ducts!==false};
    if([1,2,3,4].includes(p.erv?.trace))state.erv.trace=p.erv.trace;
    if(['taps','outside'].includes(p.erv?.view))state.erv.view=p.erv.view;
    for(const key of ['setback','bottom']){
      const slider=el('erv-'+key);
      if(Number.isFinite(p.erv?.[key]))state.erv[key]=clamp(Math.round(p.erv[key]),+slider.min,+slider.max);
    }
    state.suiteLayout=Object.hasOwn(suiteLayouts,p.suiteLayout)?p.suiteLayout:'existing';
    plans.bedrooms=suiteLayouts[state.suiteLayout].plan;suiteFurniture={};
    for(const key of Object.keys(suiteLayouts)){
      const rows=p.suiteFurniture?.[key];
      if(key!==state.suiteLayout&&Array.isArray(rows))suiteFurniture[key]=rows.slice(0,24).map(unpackPiece).filter(Boolean).map(packPiece);
    }
    state.layout=Object.hasOwn(kitchenLayouts,p.layout)?p.layout:p.schema<6&&p.level==='main'&&p.room==='kitchen'?'perimeter':'existing';
    state.level=p.level==='house'||plans[p.level]?p.level:'house';const savedRoom=currentRoomId(state.level,p.room);state.room=roomFor(state.level,savedRoom)?savedRoom:'';
    Object.assign(state,outdoorSite.settings(p));
    if(state.level!=='house')state.outdoors='';
    state.cut=p.cut!==false;state.spread=p.spread!==false;state.tool=p.tool==='furniture'?'furniture':'explore';state.selected=typeof p.selected==='string'?p.selected:'';
    for(const[key,a,b]of [['az',-1000,1000],['elev',.25,1.57],['zoom',.65,zoomLimit()]])if(Number.isFinite(p[key]))state[key]=clamp(p[key],a,b);
    state.lotTarget=state.outdoors==='lot'&&Array.isArray(p.lotTarget)&&p.lotTarget.length===3&&p.lotTarget.every(v=>Number.isFinite(v)&&Math.abs(v)<=200)?p.lotTarget:null;
    if(state.outdoors)state.spread=false;
    if(state.level==='basement'&&(p.room||p.schema<11)){
      state.erv.view='overview';
      state.zoom=1;
      if(state.elev<1.5)Object.assign(state,state.erv.show&&state.erv.ducts?ductCamera:basementCamera);
    }
    const seen=new Set(),incoming=[];furniture=[];
    for(const f of (Array.isArray(c?.furniture)?c.furniture:[]).slice(0,24)){
      const clean=cleanPiece(f);
      if(!clean||seen.has(clean.id))continue;seen.add(clean.id);incoming.push(clean);
    }
    placeSavedPieces(incoming);
    if(p.schema===2){state.level='house';state.room='';state.spread=false;state.tool='explore';state.az=.82;state.elev=.66;state.zoom=1;}
    if(p.schema<7&&state.room===suite.id)changeSuite('gallery');
  }
  function snapshot(){return {
    modelContent:{level:state.level==='house'?'Whole house':plans[state.level].name,view:state.spread?'Exploded':'Connected',materials:state.photos?'Photo samples':'Neutral',focus:roomFor(state.level,state.room)?.name||'All rooms',kitchenLayout:kitchenLayouts[state.layout].name,suiteLayout:suiteLayouts[state.suiteLayout].name,units:'Bedroom furniture coordinates in feet',furniture:furniture.map(f=>({...f})),accuracy:'Listing-based geometry with typical 8 ft ceilings and an estimated sloped ceiling in the bonus room. Dimensions and floor alignment are approximate. Kitchen and suite alternatives are design concepts.',
      bonus:{sauna:state.sauna,...(state.bonusLayout==='studio'
        ?{layout:'Gym & crafts',rackFolded:state.rackFolded,bench:state.prxBench?(state.rackFolded||state.benchFolded?'Folded':'Open'):'Off',lighting:state.lightScene}
        :{layout:'Current room'})},
      living:{layout:livingDescription(),lighting:state.evening?'Evening':state.softDaylightEnabled?'Soft daylight':'Daylight'},
      bedroom3:state.officeMode?(state.murphyDown?'Office · Murphy bed down':'Office · Murphy bed up'):'Bedroom',
      dining:{senoLengthIn:state.tableLength,noshChairs:state.chairCount},
      mainFloor:mainFloors[state.floorFinish].name,
      upstairsFloor:woodFloors[state.upstairsFinish]?.name||'Current carpet',
      kitchenCounter:state.layout==='existing'?'Existing':'Dekton '+dektonFinishes[state.dekton].name,
      laundry:laundryLayouts[state.laundryLayout].name,
      laundryStorage:state.laundryLayout!=='existing'&&state.laundryStorage,
      laundryChute:!state.removeChute,
      evCharger:state.evCharger==='existing'?'Off':state.evCharger==='middle'?'Shared ceiling drop between garage doors':state.evCharger+' garage bay, ceiling drop near door',
      backupBattery:state.backupBattery==='existing'?'Off':batterySizes[state.backupBattery].name+' · '+state.batteryLocation,
      solarInverter:state.solar?solarInverters[state.solarInverter||'hybrid'].name+' · '+state.inverterLocation:'Off',
      outdoors:{view:outdoorSite.views[state.outdoors]?.[0]||'Off',system:outdoorSite.systems[state.system][0],privacy:state.privacy,frontExtension:state.wrap,frontGate:state.gate,spacingFeet:state.spacing,garageSolar:state.solar?outdoorSite.solarSize(state.panels):'Off'},
      atticErv:{shown:state.atticErv,area:'Second floor',routing:'Proposed dedicated bedroom supplies and hall extract'},
      erv:{model:'Broan B130E65RT',shown:state.erv.show,rearWallGapIn:state.erv.setback,bottomIn:state.erv.bottom,area:'Main and family room, 1286 sq ft. Placement concept only.',
        routing:state.erv.show&&state.erv.ducts?'Proposed Broan T-4, assumed return taps, intake through the left pane beside the water heater, exhaust left of the furnace.':'Off',highlight:state.erv.trace}},
    privateContent:{...state,erv:{...state.erv},utilityEye:!!inside?.utilityEye,suiteFurniture}
  };}
  const saved=null;
  function save(){return true;}
  if(saved?.privateContent?.schema===state.schema)acceptSaved(saved);
  else{
    state.suiteLayout='existing';plans.bedrooms=originalBedrooms;furniture=sampleBedroom();
  }
  const CEILING_HEIGHT=8,FINISHED_FLOOR=.04,FLOOR_ASSEMBLY=.96,FLOOR_SKIN=.15;
  const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let explodeAmount=state.spread?1:0,flightAnimation=null,frameTicket=0;
  const smooth=t=>t*t*(3-2*t);
  const motionStyle={attic:[0,4,-.075],main:[0,0,0],bedrooms:[0,4,-.075],bonus:[.08,2.5,.06],family:[.16,1.7,-.045],basement:[.24,-1.3,.04]};
  function levelProgress(level){const delay=motionStyle[level][0];return smooth(clamp((explodeAmount-delay)/(1-delay),0,1));}
  function settleExplosion(){if(frameTicket)cancelAnimationFrame(frameTicket);frameTicket=0;flightAnimation=null;explodeAmount=state.spread?1:0;if(renderer)renderer.shadowMap.enabled=true;stage.setAttribute('aria-busy','false');}
  function animateExplosion(){
    if(frameTicket)cancelAnimationFrame(frameTicket);
    const to=state.spread?1:0;
    if(reducedMotion.matches||!houseGeometry()||Math.abs(to-explodeAmount)<1e-6){settleExplosion();draw();return;}
    renderer.shadowMap.enabled=false;renderer.compile(scene,camera);
    flightAnimation={from:explodeAmount,to,start:performance.now(),duration:Math.max(260,1200*Math.abs(to-explodeAmount))};
    stage.setAttribute('aria-busy','true');
    function tick(now){
      if(!flightAnimation)return;
      const a=flightAnimation,t=clamp((now-a.start)/a.duration,0,1);explodeAmount=a.from+(a.to-a.from)*smooth(t);draw();
      if(t<1)frameTicket=requestAnimationFrame(tick);
      else{explodeAmount=a.to;flightAnimation=null;frameTicket=0;renderer.shadowMap.enabled=true;stage.setAttribute('aria-busy','false');draw();}
    }
    frameTicket=requestAnimationFrame(tick);
  }
  reducedMotion.addEventListener('change',()=>{if(reducedMotion.matches){settleExplosion();draw();}});
  const scene=new T.Scene();
  const orbitCamera=new T.OrthographicCamera(-40,40,30,-30,.1,500);
  const eyeCamera=new T.PerspectiveCamera(68,1,.035,120);
  let camera=orbitCamera,inside=null,walkFrame=0;
  const overhead=[],cutFaces=[];
  let renderer;
  try{renderer=new T.WebGLRenderer({antialias:true,alpha:true});}catch(error){el('loading').textContent='This device could not start the 3D view.';el('loading').setAttribute('role','alert');return;}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.9;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  renderer.setClearColor(0,0);
  renderer.domElement.setAttribute('role','img');renderer.domElement.setAttribute('aria-describedby','hm-description');
  stage.prepend(renderer.domElement);
  const ambient=new T.HemisphereLight(0xffffff,0x9c9c9c,1.25);scene.add(ambient);
  const sun=new T.DirectionalLight(0xffffff,1.8);sun.position.set(-30,65,35);sun.castShadow=true;
  scene.add(sun.target);
  sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-60,right:60,top:60,bottom:-60,near:1,far:160});sun.shadow.bias=-.0004;sun.shadow.normalBias=.025;scene.add(sun);
  const fill=new T.DirectionalLight(0xffffff,.8);fill.position.set(30,25,-30);scene.add(fill);
  let group,modelRoot,materials,palette,activePlan,activeLevel,roomMeshes=[],roomLabels=[],bounds,stairGroups=[],renderWidth=0,renderHeight=0;
  const levelGroups=new Map(),baseFloors=new Map(),itemGroups=new Map(),houseBatches=new Map();
  let atticDisplay=null;
  let yard=null,returnView=null,context=null,gate=null,gateFrame=0;
  const garageDrop=6/12,garageFloor=FINISHED_FLOOR-garageDrop;
  const garageZ=(330-32)/19;
  const familyX=(641-207)/19,familyZ=garageZ-(428-35)/plans.family.scale[1];
  const stairCenter=familyX+(953.5-376)/30.1;
  const bonusX=stairCenter-(1027.5-44)/65.3;
  const placement={attic:[0,homeAttic.base,0],main:[0,0,0],family:[familyX,4.5,familyZ],bonus:[bonusX,6.75,garageZ],bedrooms:[0,9,0],basement:[familyX,-4.5,familyZ]};
  const wells=plans.basement.walls.flatMap(([x,z,x2,,holes])=>
    (holes||[]).filter(h=>h[2]==='hopper').map(([a,b])=>{
      const {origin,scale}=plans.basement,side=x===x2,mid=(a+b)/2;
      return {side,x:familyX+((side?x:mid)-origin[0])/scale[0],
        z:familyZ+((side?mid:z)-origin[1])/scale[1],width:(b-a)/scale[side?1:0]};
    }));
  const bonusStairNorth=garageZ+(255-44)/65.3,bonusStairTop=garageZ+(483-44)/65.3;
  const stairBayEnd=(718-207)/19-.15;
  const basementFlight={id:'basement-main',from:'basement',to:'main',a:[familyX,placement.basement[1],17.55],b:[18.15,0,17.55],width:3.14,steps:6};
  const stairLinks=[
    basementFlight,
    {id:'main-family',from:'main',to:'family',a:[21.35,0,24.65],b:[24.75,4.5,(399-32)/19],width:3.55,steps:8},
    {id:'family-bedrooms',from:'family',to:'bedrooms',a:[familyX,4.5,17.55],b:[18.15,9,17.55],width:2.9,steps:8},
    {id:'family-bonus',from:'family',to:'bonus',a:[stairCenter,4.5,bonusStairNorth],b:[stairCenter,6.75,bonusStairTop],width:235/65.3,steps:4}
  ];
  const floorCuts={
    main:[[basementFlight.b[0],basementFlight.b[2]-basementFlight.width/2,stairBayEnd-basementFlight.b[0],basementFlight.width]],
    bedrooms:[[18.15,16,familyX-18.15,3.14]]
  };
  const connectedOutline={
    family:[[376,35],[1049,35],[1049,428],[495,428],[495,537],[376,537],[376,428]],
    basement:plans.basement.rooms[0].poly
  };
  const houseGeometry=()=>state.level==='house';
  const bedroomStairView=()=>state.level==='bedrooms'&&(!state.room||state.room==='hall');
  const joinedBedroomStairs=()=>houseGeometry()||splitLevel(state.level)||bedroomStairView();
  const connected=()=>houseGeometry()&&!state.spread;
  const spreadBy={attic:[-56,36,-2],main:[0,0,0],family:[0,12,-26],bonus:[28,13,-26],bedrooms:[-28,26,-2],basement:[-28,-12,47]};
  const houseLabels={attic:[11.5,5,20],main:[7,3.9,38],bedrooms:[10,3.9,28],family:[12.2,4,.3],bonus:[9.1,4,10.7],basement:[22.6,4,10.8]};
  const colorToken=(name,fallback)=>{
    const probe=document.createElement('span');probe.style.color='var('+name+','+fallback+')';root.append(probe);
    const c=new T.Color(getComputedStyle(probe).color);probe.remove();return c;
  };
  const mix=(a,b,t)=>a.clone().lerp(b,t);
  const photoSamples=JSON.parse(document.getElementById('hm-photo-samples').textContent),photoMaps=new Map();
  let loadingMaps=false;
  const manager=new T.LoadingManager(()=>{loadingMaps=false;draw();});
  manager.onStart=()=>{loadingMaps=true;};
  const textureLoader=new T.TextureLoader(manager);
  const finishes=createFinishes(T,renderer,textureLoader,status,scene);
  let floorShade;
  function photoMap(name,field='image'){
    const key=name+'/'+field;
    if(photoMaps.has(key))return photoMaps.get(key);
    const sample=photoSamples[name],map=textureLoader.load(sample[field],undefined,undefined,()=>{photoMaps.delete(key);status('A material could not load. Reload Home 3D to retry.');});
    if(field==='image')map.colorSpace=T.SRGBColorSpace;
    if(!sample.fitted){map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(1/sample.feet[0],1/sample.feet[1]);}
    map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());photoMaps.set(key,map);return map;
  }
  function surfaceUV(geometry,dx=0,dy=0,dz=0){
    const p=geometry.attributes.position,n=geometry.attributes.normal,uv=new Float32Array(p.count*2);
    for(let i=0;i<p.count;i++){
      const x=Math.abs(n.getX(i)),y=Math.abs(n.getY(i)),z=Math.abs(n.getZ(i));
      uv[i*2]=x>y&&x>z?p.getZ(i)+dz:p.getX(i)+dx;uv[i*2+1]=y>x&&y>z?p.getZ(i)+dz:p.getY(i)+dy;
    }
    geometry.setAttribute('uv',new T.BufferAttribute(uv,2));return geometry;
  }
  function blockCourses(){
    if(photoMaps.has('courses'))return photoMaps.get('courses');
    const sample=document.createElement('canvas');
    sample.width=sample.height=256;
    const ctx=sample.getContext('2d');
    ctx.fillStyle='#bab9b6';ctx.fillRect(0,0,256,256);
    for(const [x,y] of [[0,0],[-128,128],[128,128]]){
      ctx.fillStyle='#ffffff';ctx.fillRect(x+2,y+2,253,125);
      ctx.fillStyle='#eae9e7';ctx.fillRect(x+2,y+2,253,2);ctx.fillRect(x+2,y+2,2,125);
    }
    const map=new T.CanvasTexture(sample);
    map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;
    map.repeat.set(.75,.75);photoMaps.set('courses',map);
    return map;
  }
  function theme(){
    const bg=colorToken('--background','Canvas'),fg=colorToken('--foreground','CanvasText'),accent=colorToken('--orange','CanvasText'),blue=colorToken('--blue','CanvasText');
    palette={bg,fg,wall:mix(bg,fg,.13),cap:mix(bg,fg,.2),carpet:mix(mix(bg,accent,.07),fg,.05),tile:mix(bg,fg,.045),entry:mix(bg,fg,.64),concrete:mix(bg,fg,.23),wood:mix(mix(bg,accent,.3),fg,.62),appliance:mix(bg,fg,.03),glass:mix(bg,blue,.2),selected:colorToken('--viz-series-1','CanvasText')};
    materials={};for(const [key,c]of Object.entries(palette))materials[key]=new T.MeshStandardMaterial({color:c,roughness:key==='appliance'?.45:.88});
    for(const[name,sample]of Object.entries(photoSamples)){
      const fallback=['bathFloor','vinyl','whiteTile','pinkTile'].includes(name)?palette.tile:name==='countertop'||name==='yellowCeramic'?palette.appliance:['brick','cedar','siding','woodTrim'].includes(name)?palette.wood:palette.wall;
      const mat=materials[name]||new T.MeshStandardMaterial({color:fallback,roughness:.85});materials[name]=mat;
      if(state.photos){
        mat.name=name;mat.color.set(sample.color||'#ffffff');mat.roughness=sample.roughness;
        if(finishes.replaces.has(name))continue;
        if(sample.image)mat.map=photoMap(name);
        if(sample.relief){mat.bumpMap=sample.heightMap?photoMap(name,'heightMap'):mat.map;mat.bumpScale=sample.relief;}
      }
    }
    if(state.photos){
      materials.appliance.color.set('#f1eee9');materials.appliance.roughness=.28;
      materials.cap.color.set('#bbb0a0');materials.wall.color.set('#d6cbb9');
      materials.glass.color.set('#c4d6d7');
    }
    materials.selected.color.copy(palette.tile).lerp(palette.selected,.13);
    if(!state.photos)materials.linen.color.copy(mix(palette.bg,palette.fg,.045));
    materials.blanket=materials.linen.clone();
    materials.blanket.color.copy(state.photos?new T.Color('#929f91'):mix(mix(blue,bg,.15),fg,.2));
    materials.mirror=new T.MeshStandardMaterial({color:mix(bg,blue,.12),metalness:.3,roughness:.2});
    if(state.photos)materials.mirror.color.set('#c2cdcf');
    materials.iron=new T.MeshStandardMaterial({color:state.photos?'#2b2927':palette.cap,roughness:.65,metalness:.2});
    materials.slabFinish=new T.MeshStandardMaterial({color:state.photos?'#e8e2d6':palette.tile,roughness:.39});
    materials.dekton=materials.slabFinish.clone();
    materials.dekton.color.set(dektonFinishes[state.dekton].color);
    materials.dekton.name='Dekton '+dektonFinishes[state.dekton].name;
    materials.vanityUpgrade=state.vanityFinish==='walnut'?materials.wood.clone():materials.wall.clone();
    materials.vanityUpgrade.color.set(state.vanityFinish==='walnut'?'#78482f':'#768b74');
    materials.wool=materials.carpet.clone();
    materials.wool.color.set(state.familyCarpet==='moss'?'#698464':'#f4e2c6');
    materials.steel=new T.MeshStandardMaterial({color:state.photos?'#a2a6a5':mix(palette.bg,palette.fg,.38),metalness:.42,roughness:.32});
    materials.ovenGlass=new T.MeshStandardMaterial({color:state.photos?'#262d30':mix(palette.fg,palette.bg,.22),metalness:.17,roughness:.22});
    for(const [key,color,base] of [
      ['shopGreen','#7b9175','wall'],['files','#d4c9b5','appliance'],['floorStripe','#974d54','cap'],
      ['redBoard','#ff4b35','pegboard'],['yellowBoard','#ffee53','pegboard'],['joist','#bc8654','wood'],
      ['tankBlue','#1b4672','iron'],['brass','#d0a04f','steel'],['copper','#ae6941','steel'],
      ['powderBlue','#b1cad2','glass'],['lightTube','#fffdf4','appliance'],
      ['entryRed','#9c3842','wall'],['sideDoor','#c18362','wood'],['garageDoor','#9a948e','wall'],['garagePanel','#afa9a2','cap']
    ]){
      materials[key]=materials[base].clone();
      if(state.photos)materials[key].color.set(color);
      else if(['shopGreen','redBoard','floorStripe','yellowBoard','files'].includes(key))
        materials[key].color.copy(mix(palette.bg,palette.fg,({shopGreen:.36,redBoard:.48,floorStripe:.42,yellowBoard:.26,files:.14})[key]));
    }
    materials.lightTube.emissive.copy(materials.lightTube.color).multiplyScalar(.55);
    materials.ceiling=new T.MeshBasicMaterial({color:state.photos?'#e4e1db':palette.tile});
    materials.worktop=materials.wood.clone();
    materials.sheetMetal=materials.steel.clone();
    if(state.photos){
      materials.worktop.color.set('#845c43');
      materials.sheetMetal.color.set('#e5e9ea');materials.sheetMetal.metalness=.15;
      materials.concrete.color.set('#f2f7fc');
      materials.blockWall.map=blockCourses();
      materials.blockWall.bumpMap=materials.blockWall.map;materials.blockWall.bumpScale=.025;
      materials.blockWall.color.set('#e4e4e3');
      materials.redBoard.color.set('#ff4a31');materials.yellowBoard.color.set('#fffc62');
      materials.joist.color.set('#eabd88');
    }
    materials.powderBlue.roughness=.6;
    materials.outline=new T.LineBasicMaterial({color:palette.selected,transparent:true,opacity:.8});
    materials.glass.transparent=true;materials.glass.opacity=.4;materials.glass.depthWrite=false;
    ambient.color.copy(mix(bg,new T.Color(1,1,1),.95));ambient.groundColor.copy(mix(bg,fg,.4));
    if(state.photos){ambient.color.set('#fffaf3');ambient.groundColor.set('#d2c6b7');}
    ambient.intensity=state.photos?1.85:1.25;sun.intensity=state.photos?1.5:1.8;fill.intensity=state.photos?.55:.8;
    renderer.toneMapping=state.photos?T.NoToneMapping:T.ACESFilmicToneMapping;
    finishes.apply(materials,ambient,sun,fill,state.photos);
    if(state.siding)materials.siding.color.setRGB(5.9,3.15,1.78);
    if(softDaylight()){
      ambient.color.set('#c7e0ff');ambient.groundColor.set('#ffb595');ambient.intensity=1.48;
      sun.color.set('#ffe4b6');sun.intensity=state.outdoors?2.15:3.45;
      fill.color.set('#fff3da');fill.intensity=.96;
      materials.glass.color.set('#9bc4cb');
      materials.glass.emissive.set('#ccefff');materials.glass.emissiveIntensity=.32;
      materials.cap.color.set('#d1c3af');
      materials.paintWarm.color.set('#f2e3cd');
      if(inLiving())materials.softContact=finishes.softContact();
    }
    materials.carpetEdge=materials.carpet.clone();
    materials.carpetEdge.color.multiplyScalar(.68);
    materials.garageSlab=materials.concrete.clone();
    if(state.photos)materials.garageSlab.color.multiplyScalar(.52);
    if(inLiving()&&state.evening){
      ambient.intensity=.65;sun.intensity=.13;fill.intensity=.22;
      ambient.color.set('#e6e6ff');ambient.groundColor.set('#ffcfac');
    }
    if(state.level==='bonus'&&state.bonusLayout==='studio'){
      ambient.intensity=.78;sun.intensity=.48;fill.intensity=.29;
    }
  }
  const xy=(x,z)=>[(x-activePlan.origin[0])/activePlan.scale[0],(z-activePlan.origin[1])/activePlan.scale[1]];
  const vertex=(p,y=0)=>{const[x,z]=xy(...p);return new T.Vector3(x,y,z);};
  function box(x,z,w,d,h,mat,y=0){
    const m=new T.Mesh(surfaceUV(new T.BoxGeometry(w,h,d),x+w/2,y+h/2,z+d/2),materials[mat]);
    m.position.set(x+w/2,y+h/2,z+d/2);m.castShadow=true;m.receiveShadow=true;group.add(m);return m;
  }
  function slab(poly,mat,depth,y){
    const shape=new T.Shape();
    const contour=poly.map(p=>xy(...p));
    if(y<=0&&(joinedBedroomStairs()||activeLevel==='main'))for(const[x,z,w,d]of floorCuts[activeLevel]||[]){
      const corners=[[x,z],[x,z+d],[x+w,z+d],[x+w,z]];
      if(!corners.every(([a,b])=>contains(contour,a,b)))continue;
      if(activeLevel==='bedrooms'){
        const edge=contour.findIndex(([a,b])=>a>=x+w&&b>=z+d);
        const outer=contour[edge][0];
        contour.splice(edge,0,[outer,z],[x,z],[x,z+d],[outer,z+d]);
        continue;
      }
      if(activeLevel==='main'){
        const edge=contour.findIndex(([a,b])=>b===garageZ&&a>=stairBayEnd);
        const turn=[[familyX,z],...corners,[stairBayEnd,garageZ]];
        if(contour[edge-1][0]!==familyX)turn.unshift([familyX,garageZ]);
        contour.splice(edge,0,...turn);
        continue;
      }
      const hole=new T.Path();corners.forEach(([a,b],i)=>i?hole.lineTo(a,-b):hole.moveTo(a,-b));hole.closePath();shape.holes.push(hole);
    }
    contour.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z));shape.closePath();
    const mesh=new T.Mesh(surfaceUV(new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false})),materials[mat]);mesh.rotation.x=-Math.PI/2;mesh.position.y=y;mesh.receiveShadow=true;mesh.userData.floorHoles=shape.holes.length;group.add(mesh);return mesh;
  }
  function boundaryWall(spec){
    const outline=connectedOutline[activeLevel]||activePlan.outline;
    return [[spec[0],spec[1]],[(spec[0]+spec[2])/2,(spec[1]+spec[3])/2],[spec[2],spec[3]]].every(([x,z])=>outline.some((a,i)=>{
      const b=outline[(i+1)%outline.length],dx=b[0]-a[0],dz=b[1]-a[1],len=dx*dx+dz*dz;
      const t=len?clamp(((x-a[0])*dx+(z-a[1])*dz)/len,0,1):0;
      return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz)<1.5;
    }));
  }
  function roomWallSpans(spec,polygons,keepInside=true){
    const [x1,z1,x2,z2,holes=[]]=spec,vertical=x1===x2;
    const start=vertical?z1:x1,end=vertical?z2:x2;
    const cuts=[start,...new Set(polygons.flat().map(p=>p[vertical?1:0]).filter(n=>n>start&&n<end)),end].sort((a,b)=>a-b);
    const spans=[];
    for(let i=1;i<cuts.length;i++){
      const lo=cuts[i-1],hi=cuts[i],middle=(lo+hi)/2;
      const touches=polygons.some(poly=>[-.5,.5].some(offset=>vertical?contains(poly,x1+offset,middle):contains(poly,middle,z1+offset)));
      if(touches!==keepInside)continue;
      if(spans.length&&spans[spans.length-1][1]===lo)spans[spans.length-1][1]=hi;
      else spans.push([lo,hi]);
    }
    return spans.map(([lo,hi])=>[...(vertical?[x1,lo,x1,hi]:[lo,z1,hi,z1]),
      holes.filter(([a,b])=>b>lo&&a<hi).map(([a,b,type])=>[Math.max(lo,a),Math.min(hi,b),type])]);
  }
  let openingView=null;
  let liveOpenings=new Map();
  const hallBathHead=7.2;
  const openingKey=(level,[x,z,x2],start)=>level+'/'+(x===x2?'x'+x:'z'+z)+'/'+start;
  function openingGeometry(request){
    const [level,room='']=request.room.split('/'),p=plans[level];
    const spec=p.walls.find(w=>w[4]?.some(a=>a[0]===request.wall));
    if(!spec)throw new Error('No traced opening for '+request.room);
    const [x,z,x2,z2,holes]=spec,axis=x===x2?1:0,k=p.scale[axis];
    const index=holes.findIndex(a=>a[0]===request.wall),[first,end,type]=holes[index];
    const {id,scheme,existing,old=[request.h,request.w]}=request,door=id>=17,pair=level==='bonus';
    const [h,w]=existing?old:[request.h,request.w];
    const width=w*k/12;
    const lo=id===17?first:(first+end-width)/2,hi=lo+width;
    const left=holes[index-1]?.[1]??spec[axis],right=holes[index+1]?.[0]??spec[2+axis];
    const valid=lo>left&&hi<right&&(door?h<96:h<=90)&&(!pair||h/12<bonusWindowHead);
    const kind=id===18?(scheme?'double':'pivot'):id===17?['pair','triple','quad'][scheme]:
      pair?'pair':[10,11,12,13,14].includes(id)?'swing':'fixed';
    const headAt=height=>pair?bonusWindowHead:door?height/12:Math.max(height/12+.15,type==='hopper'?7.6:type==='picture'?7.12:room==='hall-bath'?hallBathHead:6.8);
    const head=headAt(h);
    const drawing={kind:existing?(id===18?'double':pair||id===17?'pair':type==='window'&&width/k>5?'pair':'fixed'):kind};
    const span=Math.max(old[1],request.w)/12;
    const center=id===17?first+106*k/24:(first+end)/2;
    const tx=((axis?x:center)-p.origin[0])/p.scale[0],tz=((axis?center:z)-p.origin[1])/p.scale[1];
    const side=(axis?x===p.origin[0]:z===p.origin[1])?1:-1;
    const aim=id===17?3.75:headAt(old[0])-old[0]/24;
    const depth=level==='basement'?-3.35:id===17?8.3:id===9?6.8:
      Math.min(({1:3.15,8:3.8,16:3.9,18:8})[id]||10,Math.max(3.55,span*.95,door?7.25:0));
    const eye=[tx+(axis?depth*side:0),Math.min(5.78,Math.max(4.1,aim)),tz+(axis?0:depth*side)];
    const target=[tx,aim,tz];
    return {spec,level,room,view:[eye,target],first,index,lo,hi,head,sill:head-h/12,h,w,valid,
      framing:span/Math.abs(depth),
      kind,existing,pair,drawing,trimless:!door&&!existing,reverse:axis?side>0:side<0};
  }
  function loadOpenings(requests){
    liveOpenings.clear();
    for(const request of requests){
      let o=openingGeometry(request);
      if(!o.valid&&!request.existing)o=openingGeometry({...request,existing:true});
      liveOpenings.set(openingKey(o.level,o.spec,o.first),o);
    }
  }
  function setOpenings(requests){
    loadOpenings(requests);
    if(!modelRoot)startModel();
    else if(!openingView)build();
  }
  function previewOpening(request){
    if(!request){
      if(!openingView)return;
      openingView=null;inside=null;visit(state.level+(state.room?'/'+state.room:''));
      return;
    }
    const proposed=openingGeometry(request),{valid}=proposed;
    openingView=valid?proposed:openingGeometry({...request,existing:true,w:request.old[1]});
    const {drawing}=openingView;
    visit(request.room);
    enterRoom(openingView.view);draw();
    if(!valid)status('Check dimensions. Original opening shown.');
    return valid?drawing:null;
  }
  function proposalFrame(add,o,lo,hi,sill,head,thick){
    const {kind}=o,span=hi-lo;
    const near=(start,end,base,top,mat,d)=>o.reverse?add(hi-end,hi-start,base,top,mat,d):add(lo+start,lo+end,base,top,mat,d);
    const edge=(start,end,bottom,top,t,mat,d)=>{
      for(const v of [bottom,top-t])near(start,end,v,v+t,mat,d);
      for(const u of [start,end-t])near(u,u+t,bottom+t,top-t,mat,d);
    };
    add(lo,hi,sill,head,'glass',.045);
    const jamb=o.trimless?.066:.115;
    edge(0,span,sill,head,jamb,'iron',o.trimless?.18:thick+.07);
    if(kind==='pivot'){
      const a=span*.19,b=span-a;
      near(a-.07,b+.07,sill+.115,head-.115,'iron',.24);
      near(a,b,sill+.14,head-.14,'worktop',.3);
      for(let j=1;j<7;j++)near(a+j*(b-a)/7,a+j*(b-a)/7+.012,sill+.14,head-.14,'iron',.31);
      near(b-.48,b-.39,2,4.94,'brass',.57);
    }else if(kind==='double'){
      const w=span/2;
      for(const u of [0,w]){
        edge(u,u+w,sill+.12,head-.12,.26,'worktop',.21);
        near(u+.26,u+w-.26,sill+.38,1.65,'worktop',.18);
        near(u+.26,u+w-.26,1.65,1.73,'iron',.21);
        for(const v of [3.25,4.75])near(u+.26,u+w-.26,v,v+.045,'iron',.17);
      }
      for(const u of [w-.26,w+.19])near(u,u+.07,2.55,3.75,'brass',.42);
    }else if(kind!=='fixed'){
      const count=kind==='quad'?4:kind==='triple'?3:kind==='pair'?2:1;
      const swing=kind==='swing'||o.pair;
      const w=(span-2*jamb)/count;
      for(let i=0;i<count;i++){
        const u=jamb+i*w;
        if(!o.pair||i===1)edge(u,u+w,sill+jamb,head-jamb,.092,'iron',.24+i*.03);
        if(count===4?i===1||i===2:swing?i===count-1:i===0){
          const handle=swing||count===4&&i===2?u+.105:u+w-.165,y=swing?(head+sill)/2:3.3;
          near(handle,handle+.06,y-.24,y+.24,'steel',.39);
        }
      }
    }
  }
  const currentBath=()=>state.level==='bedrooms'&&(state.room==='hall-bath'||state.room==='primary-bath'&&state.suiteLayout==='existing');
  const inBedroomHall=()=>state.level==='bedrooms'&&state.room==='hall';
  function wall(spec){
    const[x1,z1,x2,z2,traced=[]]=spec;
    const rear=activeLevel==='main'&&z1===330&&z2===330;
    if(rear&&x1===641&&joinedBedroomStairs())return;
    const garageBack=rear&&x1===718;
    const a=vertex([x1,z1]),b=vertex([x2,z2]),length=a.distanceTo(b);
    const holes=[];
    for(let i=0;i<traced.length;i++){
      const [first,last,type]=traced[i];
      const preview=openingView?.spec===spec&&i===openingView.index?openingView:
        liveOpenings.get(openingKey(activeLevel,spec,first));
      if(preview?.valid)holes.push([preview.lo,preview.hi,type,preview]);
      else holes.push([first,last,type,preview]);
    }
    const laundryView=activeLevel==='main'&&inLaundry();
    const kitchenView=activeLevel==='main'&&state.level==='main'&&state.room==='kitchen';
    const livingView=activeLevel==='main'&&inLiving();
    const diningView=activeLevel==='main'&&inDining();
    const exterior=boundaryWall(spec);
    const frontView=activeLevel==='bedrooms'&&state.level==='bedrooms'&&(frontClosets[state.room]||state.room==='closet3'||state.room==='closet4');
    const powderView=activeLevel==='main'&&state.level==='main'&&state.room==='powder';
    const entryView=activeLevel==='main'&&state.level==='main'&&state.room==='entry';
    const bathView=activeLevel==='bedrooms'&&currentBath();
    const hallView=activeLevel==='bedrooms'&&inBedroomHall();
    const stairSide=hallView&&(x1===x2&&x1>=758||z1===380&&z2===380);
    const stairPartition=activeLevel==='main'&&(state.level==='main'||state.entryBench&&houseGeometry())&&x1===548&&z1===399&&z2===399;
    const garageView=activeLevel==='main'&&inGarage()&&x1>=718;
    const featured=splitLevel(activeLevel)||activeLevel==='basement'||livingView||diningView||laundryView||garageView||powderView||entryView||bathView||stairPartition||(kitchenView&&!exterior)||(frontView&&exterior);
    const stairContext=splitLevel(state.level)&&(activeLevel==='bedrooms'||activeLevel==='main');
    const garageHeight=joinedBedroomStairs()?placement.family[1]-FLOOR_SKIN:placement.bonus[1]-FLOOR_ASSEMBLY-FINISHED_FLOOR;
    const height=garageBack?garageHeight:state.cut&&!exterior&&!featured&&!openingView&&!frontView&&!hallView&&!stairContext?3.8:CEILING_HEIGHT;
    const along=b.clone().sub(a).normalize(),angle=-Math.atan2(along.z,along.x);
    const normal=new T.Vector3(-along.z,0,along.x);
    const pegWall=activeLevel==='bonus'&&z1===44&&z2===44;
    const shared=pegWall||(activeLevel==='family'&&z1===428&&z2===428);
    if(pegWall){a.z+=.12;b.z+=.12;}
    let inset=0;
    if(joinedBedroomStairs()&&x1===x2){
      if(activeLevel==='main'&&x1===641)inset=.04;
      if((activeLevel==='family'&&x1===376)||(activeLevel==='basement'&&x1===266))inset=-.04;
      if(activeLevel==='bedrooms'&&x1===847&&splitLevel(state.level))inset=.15;
    }
    a.x-=inset/2;b.x-=inset/2;
    const thick=(pegWall?.32:exterior?.46:.3)-Math.abs(inset);
    const parent=group;
    if((featured||stairSide)&&!houseGeometry()){
      const full=new T.Group(),low=new T.Group();
      parent.add(full,low);
      const midpoint=a.clone().lerp(b,.5);
      const probe=midpoint.clone().addScaledVector(normal,.1);
      const px=probe.x*activePlan.scale[0]+activePlan.origin[0],pz=probe.z*activePlan.scale[1]+activePlan.origin[1];
      const inward=contains(connectedOutline[activeLevel]||activePlan.outline,px,pz)?1:-1;
      const divider=activeLevel==='basement'&&x1===885;
      const outward=normal.clone().multiplyScalar(-inward);
      if(powderView)outward.set(x1===x2?Math.sign(x1-678):0,0,z1===z2?Math.sign(z1-705):0);
      if(bathView){
        const partition=x1===758&&x2===758;
        outward.copy(normal).multiplyScalar(!partition&&contains(roomFor('bedrooms',state.room).poly,px,pz)?-1:1);
      }
      if(entryView)outward.set(x1===x2?Math.sign(x1-598):0,0,z1===z2?Math.sign(z1-505):0);
      if(entryView&&x1===639&&z1===538&&x2===639)outward.set(-1,0,0);
      if(entryView&&z1===592&&z2===592)outward.set(0,0,-1);
      if(stairPartition)outward.set(0,0,state.entryBench&&(entryView||!state.room)?-1:1);
      if(stairSide)outward.set(x1===x2?1:0,0,z1===z2?1:0);
      if(garageView&&x1===718&&x2===718)outward.set(-1,0,0);
      if(laundryView&&x1===293&&x2===293)outward.set(1,0,0);
      if(laundryView&&z1===251&&z2===251)outward.set(0,0,1);
      if(livingView&&x1===293&&x2===293)outward.set(-1,0,0);
      if(livingView&&z1===330&&z2===330&&x1===293)outward.set(0,0,1);
      if(kitchenView&&x1===489&&x2===489)outward.set(1,0,0);
      if(kitchenView&&z1===540&&z2===540)outward.set(0,0,1);
      if(diningView&&x1===489&&x2===489)outward.set(1,0,0);
      if(diningView&&z1===540&&z2===540)outward.set(0,0,-1);
      cutFaces.push({full,low,normal:outward,divider,shared,stairPartition,level:activeLevel,x1,z1,x2,z2});
      group=low;
      const cutHeight=shared&&activeLevel==='family'?placement.bonus[1]-placement.family[1]+.48:.48;
      let previous=0;
      for(const [first,last,type]of holes){
        if(!['cased','door','split-door','closet-pair','garage-entry','garage','stairwell'].includes(type))continue;
        const axis=x1===x2?1:0;
        add(previous,(first-spec[axis])/activePlan.scale[axis],0,cutHeight,'cap');
        previous=(last-spec[axis])/activePlan.scale[axis];
      }
      add(previous,length,0,cutHeight,'cap');
      if(shared&&activeLevel==='family'){
        for(const edge of [908,999]){
          const x=(edge-x1)/30.1;
          add(x-.062,x+.062,0,cutHeight+.04,'woodTrim',.53);
        }
      }
      group=full;
    }
    const roomEdges=state.photos?activePlan.rooms.flatMap(r=>r.poly.map(p=>vertex(p)))
      .filter(v=>Math.abs(v.clone().sub(a).dot(normal))<.08)
      .map(v=>v.sub(a).dot(along)):[];
    if(state.photos&&activeLevel==='bedrooms'&&x1===x2&&x1===847)roomEdges.push((134-z1)/activePlan.scale[1],(430-z1)/activePlan.scale[1]);
    function bands(point){
      const px=point.x*activePlan.scale[0]+activePlan.origin[0],pz=point.z*activePlan.scale[1]+activePlan.origin[1];
      const r=activePlan.rooms.find(r=>contains(r.poly,px,pz))?.id;
      const solid=finish=>[[CEILING_HEIGHT,finish]];
      const skirting=finish=>[[.24,'darkTrim'],[CEILING_HEIGHT,finish]];
      if(!r){
        if(shared)return solid('paintWhite');
        if(activeLevel==='bedrooms'&&splitLevel(state.level)&&x1===847&&x2===847)return solid('paintWhite');
        if(contains((houseGeometry()&&connectedOutline[activeLevel])||activePlan.outline,px,pz))return solid('paintWhite');
        if(activeLevel==='basement')return solid('blockWall');
        if(activeLevel==='main'&&z1===756&&z2===756)return solid(px<489?'brick':'cedar');
        return solid(activeLevel==='bedrooms'&&z1===756&&z2===756?'cedar':'siding');
      }
      if(r==='primary-bath')return state.suiteLayout==='existing'&&pz>=134&&px>=758?solid('whiteTile'):[[3.8,'whiteTile'],[8,'paintWhite']];
      if(r==='hall-bath')return pz<=430&&px>=758?solid('pinkTile'):[[3.8,'pinkTile'],[7.44,'bathPaper'],[8,'bathBorder']];
      if(r==='powder')return x1===718&&x2===718?[[3.8,'whiteTile'],[8,'grayPaper']]:skirting('grayPaper');
      if(r==='laundry')return skirting('paintWarm');
      if(r==='family-room')return skirting('paintWhite');
      if(r==='primary')return [[.24,'darkTrim'],[7.58,'primaryPaint'],[8,'primaryBorder']];
      if(r==='entry'&&px>=639&&pz<538)return solid('paintWarm');
      if(r==='entry')return skirting('foyerPaper');
      if(activeLevel==='basement')return solid('blockWall');
      if(activeLevel==='bonus')return solid(z1===44&&z2===44?'pegboard':'paintWhite');
      return skirting(r==='kitchen'?'paintKitchen':activeLevel==='bedrooms'||r==='garage'?'paintWhite':'paintWarm');
    }
    function add(lo,hi,bottom,top,mat='wall',depth=thick){
      if(hi-lo<.005||top-bottom<.005)return;
      if(mat==='wall'&&top===height&&top-bottom>.04){
        add(lo,hi,top-.035,top,'cap');
        top-=.035;
      }
      if(mat==='cap'){
        if(x1===x2)top+=.003;
        else if(z1!==z2)top+=.006;
        else if(pegWall)top+=.009;
      }
      if(floorShade&&bottom===0&&mat==='wall'){
        floorShade.edge(a.clone().addScaledVector(along,lo),a.clone().addScaledVector(along,hi),thick);
      }
      const geo=new T.BoxGeometry(hi-lo,top-bottom,depth);
      surfaceUV(geo,(lo+hi)/2,(bottom+top)/2);
      const m=new T.Mesh(geo,materials[mat]);
      m.position.copy(a).addScaledVector(along,(lo+hi)/2);m.position.y=FINISHED_FLOOR+(bottom+top)/2;m.rotation.y=angle;m.castShadow=true;m.receiveShadow=true;m.userData.wall={level:activeLevel,exterior,height};group.add(m);
      if(state.photos&&mat==='wall'){
        const cuts=[lo,...new Set(roomEdges.filter(t=>t>lo+.02&&t<hi-.02)),hi].sort((u,v)=>u-v);
        for(const side of [-1,1])for(let i=1;i<cuts.length;i++){
          const start=cuts[i-1],end=cuts[i],center=a.clone().addScaledVector(along,(start+end)/2);
          const sample=center.clone().addScaledVector(normal,side*(depth/2+.12));
          let bandBase=0;
          for(const [limit,finish] of bands(sample)){
            const low=Math.max(bottom,bandBase),high=Math.min(top,limit);bandBase=limit;
            if(high-low<.004)continue;
            const geo=new T.PlaneGeometry(end-start,high-low),uv=geo.attributes.uv;
            for(let j=0;j<uv.count;j++)uv.setXY(j,(side>0?start:-end)+uv.getX(j)*(end-start),low+uv.getY(j)*(high-low)-(finish==='primaryBorder'?7.58:finish==='bathBorder'?7.44:0));
            const face=new T.Mesh(geo,materials[finish]);
            face.position.copy(center).addScaledVector(normal,side*(depth/2+(finish==='darkTrim'?.026:.004)));
            face.position.y=FINISHED_FLOOR+(low+high)/2;face.rotation.y=angle+(side<0?Math.PI:0);face.receiveShadow=true;face.userData.wallFinish=finish;group.add(face);
          }
        }
      }
    };
    let cursor=0;
    for(const [first,last,type,preview]of holes){
      const lo=(first-(x1===x2?z1:x1))/(x1===x2?activePlan.scale[1]:activePlan.scale[0]);
      const hi=(last-(x1===x2?z1:x1))/(x1===x2?activePlan.scale[1]:activePlan.scale[0]);
      const paired=type==='split-door',foyerCloset=type==='closet-pair',garageEntry=type==='garage-entry';
      const sideDoor=type==='side-door';
      const jamb=sideDoor ? .175 : (type==='cased'||paired||foyerCloset||garageEntry) ? .10 : 0;
      add(cursor,lo-jamb,0,height);
      if(type==='stairwell'){
        const parent=group;group=overheadGroup(true);
        add(lo,hi,6.8,height);
        group=parent;cursor=hi;continue;
      }
      const resize=preview?.valid;
      const bonusWindow=activeLevel==='bonus'&&type==='window';
      const powderWindow=activeLevel==='main'&&type==='short-window';
      const hallWindow=activeLevel==='bedrooms'&&type==='short-window'&&first===467;
      const head=resize?preview.head:hallWindow?hallBathHead:bonusWindow?bonusWindowHead:type==='hopper'?7.6:type==='picture'?7.12:type==='bar-pass'?7.25:type==='garage'?7:type==='pass'?6:type==='side-door'?80/12:6.8;
      const sill=resize?preview.sill:hallWindow?head-21.5/12:powderWindow?head-27/12:bonusWindow?head-45/12:type==='hopper'?6.22:type==='picture'?1.05:type==='short-window'?4.725:type==='window'?2.65:type==='pass'?3:type==='bar-pass'?barHeight-barThickness:0;
      if(preview){
        preview.drawing.h=+((head-sill)*12).toFixed(2);
        preview.drawing.w=+((hi-lo)*12).toFixed(2);
      }
      add(lo,hi,0,Math.min(sill,height));
      const startHeader=group.children.length;
      const lintel=head+(sideDoor ? .18 : jamb ? .12 : 0);
      add(lo-jamb,hi+jamb,lintel,height);
      if(activeLevel==='bedrooms'&&type==='door')for(const part of group.children.slice(startHeader))part.userData.doorHeader=true;
      const inlet=activeLevel==='basement'&&type==='hopper'&&z1===z2&&state.erv.show&&!openingView;
      if(inlet){
        const mid=(lo+hi)/2;
        windowIntake=[(lo+mid)/2,FINISHED_FLOOR+(head+sill)/2,-.402];
        add(lo,mid,sill,head,'steel',.124);
      }
      if(resize&&!preview.existing&&!inlet){
        proposalFrame(add,preview,lo,hi,sill,head,thick);
        cursor=hi;continue;
      }
      if(jamb){
        const trim=sideDoor?'darkTrim':'woodTrim',depth=thick+(sideDoor ? .085 : .12);
        const jambTop=height<head?height-.005:head;
        add(lo-jamb,lo,0,jambTop,trim,depth);
        add(hi,hi+jamb,0,jambTop,trim,depth);
        add(lo-jamb,hi+jamb,head,Math.min(height,lintel),trim,depth);
      }
      if(paired)arrange(a.x,a.z,angle,()=>{
        const side=z1===540?1:-1,depth=Math.min(height,head)-.12,width=(hi-lo)/2;
        for(const edge of [lo,hi]){
          const corner=x1===x2&&edge===hi,sign=edge===lo?-1:1;
          arrange(corner?edge-.075:edge,corner ? .12 : side*.31,corner?Math.PI/2:0,()=>{
            box(sign<0?-width:0,-.065,width,.13,depth,'wood',.11).name='Split door leaf';
            const lock=sign*(width-.19);
            pipe([lock,2.95,0],[lock,2.95,side*.17],.063,'iron');
            for(const y of [.45,2.92,5.67])if(y<depth)cylinder(0,0,.033,.26,'brass',y);
          });
        }
      });
      if(foyerCloset||garageEntry){
        const mid=(lo+hi)/2,top=Math.min(height,head);
        if(garageEntry){
          const full=group;
          group=parent;
          box(a.x+thick/2,a.z+lo-jamb,1,hi-lo+2*jamb,garageDrop,'concrete',garageFloor).name='Garage entry step';
          box(a.x-.08,a.z+lo,thick+.03,hi-lo,.02,'steel',FINISHED_FLOOR);
          group=full;
        }
        if(foyerCloset)add(mid-.018,mid+.018,.02,top,'darkTrim',.158);
        for(const [left,right] of foyerCloset?[[lo,mid],[mid,hi]]:[[lo,hi]]){
          add(left+.012,right-.012,.025,top,'wood',.15);
          group.children.at(-1).name=foyerCloset?'Foyer closet door':'Garage entry door';
          const u=foyerCloset?mid+(left===lo?-.16:.16):hi-.24;
          const knob=d=>[a.x+along.x*u+normal.x*d,3.02,a.z+along.z*u+normal.z*d];
          pipe(knob(.075),knob(.18),.035,'brass');
          pipe(knob(.16),knob(.26),.085,foyerCloset?'iron':'brass');
        }
      }else if(sideDoor){
        add(lo,hi,.04,head,'sideDoor',.148);
        group.children.at(-1).name='Kitchen side door';
        add(lo,hi,0,.04,'steel',thick+.13);
        const lockZ=a.z+hi-.26;
        for(const y of [.92,3.42,5.96])cylinder(.091,a.z+lo+.035,.027,.29,'brass',y);
        for(const side of [-1,1]){
          const fitting=(y,start,end,r)=>pipe([side*start,y,lockZ],[side*end,y,lockZ],r,'brass');
          fitting(3.48,.07,.145,.106);fitting(2.98,.07,.115,.11);
          fitting(2.98,.11,.21,.04);fitting(2.98,.195,.31,.09);
        }
      }else if(type==='entry-pair'){
        const mid=(lo+hi)/2;
        for(const [start,end] of [[lo,mid],[mid,hi]]){
          add(start+.35,end-.35,3.06,6.45,'glass',.04);
          for(const side of [-1,1]){
            const face=(l,r,low,high,d=.075,finish=side===1?'entryRed':'woodTrim')=>
              box(a.x+l,a.z+(side===1?0:-d),r-l,d,high-low,finish,FINISHED_FLOOR+low);
            face(start,end,0,3.06);face(start,end,6.45,head);
            face(start,start+.35,3.06,6.45);face(end-.35,end,3.06,6.45);
            const grille=side===1?'files':'woodTrim';
            for(const t of [1/3,2/3]){
              const x=start+.35+(end-start-.7)*t;
              face(x-.018,x+.018,3.06,6.45,.045,grille);
            }
            for(const y of [3.91,4.76,5.61])face(start+.35,end-.35,y-.02,y+.02,.046,grille);
            for(const x of [start+.32,(start+end)/2+.13]){
              const right=x+(end-start)/2-.45;
              face(x,right,.34,2.38,.1);
              face(x+.064,right-.064,.41,2.31,.125);
            }
          }
        }
        for(const side of [-1,1]){
          const x=a.x+mid+.19,z=a.z+side*.075;
          for(const y of [2.85,3.28])pipe([x,y,z],[x,y,z+side*.07],.097,'steel');
          pipe([x,2.85,z],[x,2.85,z+side*.22],.045,'steel');
          pipe([x,2.85,z+side*.2],[x+.24,2.85,z+side*.2],.038,'steel');
        }
      }else if(type==='garage'){
        const bay=(hi-lo)/4;
        const panelY=y=>y-(1-y/head)*garageDrop;
        add(lo,hi,-garageDrop,head,'garageDoor',.16);
        for(let i=0;i<4;i++){
          const start=lo+i*bay+.13,end=start+bay-.26,mid=(start+end)/2;
          for(const y of [.26,1.99,3.72])add(start,end,panelY(y),panelY(y+1.26),'garagePanel',.23);
          add(start,end,5.63,6.51,'ovenGlass',.205);
          add(mid-.035,mid+.035,5.64,6.50,'garagePanel',.225);
          add(start+.01,end-.01,6.04,6.1,'garagePanel',.23);
        }
        for(const y of [1.72,3.45,5.18])add(lo,hi,panelY(y),panelY(y)+.036,'steel',.18);
      }
      if(type==='hopper'||type==='picture'){
        const hopper=type==='hopper',frame=hopper?'iron':'darkTrim';
        const trimless=inlet&&preview?.trimless,t=trimless?.066:.105,side=trimless?.066:.10,depth=trimless?.18:thick+.085;
        add(inlet?(lo+hi)/2:lo,hi,sill,head,hopper&&!trimless?'powderBlue':'glass',.04);
        for(const y of [sill,head-t])add(lo,hi,y,y+t,frame,depth);
        for(const x of [lo,hi-side])add(x,x+side,sill+t,head-t,frame,depth);
        if(hopper){
          const mid=(lo+hi)/2;
          add(mid-.032,mid+.032,sill,head,'steel',.16);
          if(!trimless)add(mid-.08,mid+.08,sill+.09,sill+.23,'iron',.32);
        }else{
          for(const t of [.25,.75])add(lo+(hi-lo)*t-.07,lo+(hi-lo)*t+.07,sill+.105,head-.105,frame,thick+.04);
          for(let i=1;i<5;i++){
            const y=sill+i*(head-sill)/5;
            add(lo,hi,y-.018,y+.018,'files',.065);
          }
          for(const t of [.125,.35,.45,.55,.65,.875]){
            const x=lo+(hi-lo)*t;
            add(x-.018,x+.018,sill,head,'files',.06);
          }
          add(lo-.1,hi+.1,sill-.09,sill,'woodTrim',.76);
        }
      }else if(['window','short-window','slider'].includes(type)){
        const slider=type==='slider',frame=slider?'appliance':'woodTrim';
        const pane=type==='short-window'?'powderBlue':'glass';
        add(lo+.04,hi-.04,sill+.06,Math.min(head,height)-.03,pane,.055);
        add(lo,hi,sill,Math.min(sill+.1,height),frame,thick+.07);
        add(lo,hi,head-.1,Math.min(head,height),frame,thick+.07);
        add(lo,lo+.09,sill+.1,Math.min(head-.1,height),frame,thick+.07);
        add(hi-.09,hi,sill+.1,Math.min(head-.1,height),frame,thick+.07);
        if(type==='window'){
          const pair=bonusWindow||hi-lo>5,divider=bonusWindow?.18:.08;
          if(pair)add((lo+hi)/2-divider,(lo+hi)/2+divider,sill+.1,head-.1,'woodTrim',bonusWindow?thick+.04:.2);
          for(const t of bonusWindow?[]:pair?[1/6,2/6,4/6,5/6]:[1/3,2/3]){
            const x=lo+(hi-lo)*t;
            add(x-.018,x+.018,sill,head,'files',.075);
          }
          for(const t of bonusWindow?[.5]:[.25,.5,.75]){
            const y=sill+t*(head-sill),sash=t===.5;
            add(lo,hi,y-.02,y+(sash?.06:.02),sash?'woodTrim':'files',sash?.11:.08);
          }
          if(activeLevel==='main'&&z1===756&&z2===756){
            pipe([a.x+lo-.42,7.28,a.z-.49],[a.x+hi+.42,7.28,a.z-.49],.035,'brass');
            for(const end of [lo-.35,hi-.51])for(let i=0;i<7;i++)
              box(a.x+end+i*.127,a.z-.56,.16,.09,7.1,'linen',.12).rotation.y=i%2?.5:-.5;
          }
        }else if(powderWindow){
          const left=a.x+lo+.1,right=a.x+hi-.1,low=sill+.1,mid=(sill+head)/2,high=head-.1;
          const z=a.z-.045;
          for(const [x,end] of [[left,right],[right,left]]){
            pipe([x,low,z],[end,mid,z],.016,'iron');
            pipe([end,mid,z],[x,high,z],.016,'iron');
          }
          const face=a.z-thick/2,bar=face-.17;
          pipe([left,3,bar],[right,3,bar],.038,'steel');
          for(const x of [left,right]){
            pipe([x,3,face],[x,3,bar],.04,'steel');
            pipe([x,3,face],[x,3,face-.04],.095,'steel');
          }
        }else if(slider){
          const mid=(lo+hi)/2;
          add(mid-.075,mid+.075,sill+.1,head-.1,frame,.26);
          box(a.x+lo-.36,a.z+.24,hi-lo+.72,.39,.38,'linen',head+.02);
          for(let i=0;i<11;i++)box(a.x+hi-.44+i*.06,a.z+.27,.029,.26,head-.12,'linen',.12).rotation.y=.16;
        }else{
          add(lo-.04,hi+.04,sill-.055,sill,frame,.68);
          add((lo+hi)/2-.11,(lo+hi)/2+.11,sill+.08,sill+.14,'steel',.59);
        }
      }
      cursor=hi+jamb;
    }
    add(cursor,length,0,height);
    group=parent;
    if(activeLevel==='main'&&x1>=718&&x2>=718){
      const shared=x1===718&&x2===718;
      if(shared)a.x+=thick/4;
      let start=0;
      for(const [first,last,type] of holes)if(type==='garage'){
        add(start,(first-x1)/activePlan.scale[0],-garageDrop,0,'concrete');
        start=(last-x1)/activePlan.scale[0];
      }
      add(start,length,-garageDrop,0,'concrete',shared?thick/2:thick);
    }
  }
  function cylinder(x,z,r,h,mat,y){
    const m=new T.Mesh(new T.CylinderGeometry(r,r,h,r>1?64:20),materials[mat]);m.position.set(x,y+h/2,z);m.castShadow=true;group.add(m);return m;
  }
  function laundryStack(s){
    fixture(['upper',270,109,19,40,-90,{bottom:5.05,height:2.9}]);
    const ge=s===laundryLayouts.ge,w=s.width,h=s.height,d=s.depth;
    const left=.23+1/12,back=.23+s.rear/12;
    floorShade?.edge({x:left+w/24,z:back+w/24},{x:left+w/24,z:back+(d-w/2)/12},w/12);
    arrange(left+w/24,back,0,g=>{
      g.name=s.name;g.userData.roomId='laundry';
      const rise=CEILING_HEIGHT*12-h;
      g.position.y=FINISHED_FLOOR+rise/12;g.scale.setScalar(1/12);
      materials.enamel=materials.appliance.clone();
      materials.enamel.color.set(state.photos?(ge?'#294562':'#424345'):'#dadcdd');
      materials.enamel.roughness=.34;materials.enamel.metalness=.23;
      materials.smoke=materials.ovenGlass.clone();materials.smoke.color.set('#16212c');
      materials.smoke.roughness=.27;
      materials.porthole=materials.smoke.clone();
      materials.porthole.transparent=true;materials.porthole.opacity=.72;materials.porthole.depthWrite=false;
      materials.porthole.roughness=.13;materials.porthole.envMapIntensity=.55;
      materials.display=new T.MeshStandardMaterial({color:0xb2e0ef,emissive:0x487a8a});
      function disc(x,y,z,r,thick,mat){
        return pipe([x,y,z],[x,y,z+thick],r,mat);
      }
      const front=d-1,r=(s.open-d+1)/2;
      arrange(0,0,0,base=>{
        base.name='Laundry pedestal';base.position.y=-rise;
        box(-w/2+.6,.4,w-1.2,front-2,1.5,'iron');
        fabric(0,front/2,w,front,rise-1.5,'enamel',1.5,.32);
        fabric(0,front+.23,w-.7,.46,rise-2.35,'enamel',1.9,.17);
        fabric(0,front+.49,w*.56,.16,1.18,'smoke',rise-3.2,.07);
        box(-w*.28,front+.57,w*.56,.31,.19,'steel',rise-2.14);
      });
      const swung=inLaundry()&&el('laundry-open').checked;
      function drum(y,upper){
        disc(0,y,front-.32,r-.35,.34,'steel');
        disc(0,y,front+.02,r-1.2,.06,'smoke');
        disc(0,y,front+.08,r-2.3,.05,'steel');
        disc(0,y+.42,front+.13,r-2.98,.03,'smoke');
        for(const angle of [0,2.1,4.2]){
          const lip=box(-.45,front+.16,.9,.24,1.64,'steel',y);
          lip.position.set((r-3.22)*Math.sin(angle),y-(r-3.22)*Math.cos(angle),front+.28);
          lip.rotation.z=angle;
        }
        box(-r-.48,front-.2,1.5,.75,4.1,'steel',y-2.05);
        arrange(-r,front,swung?-Math.PI/2:0,door=>{
          door.name=upper?'Dryer door':'Washer door';
          for(const [radius,tube,mat] of [[r-.27,.27,'steel'],[r-1.2,1,'ovenGlass'],[r-2.16,.16,'steel']]){
            const rim=new T.Mesh(new T.TorusGeometry(radius,tube,8,64),materials[mat]);
            rim.position.set(r,y,.62);rim.scale.z=.37/tube;door.add(rim);
          }
          const glass=new T.Mesh(new T.SphereGeometry(1,36,16),materials.porthole);
          glass.scale.set(r-2.02,r-2.02,.52);glass.position.set(r,y,.48);door.add(glass);
        });
      }
      function controls(y){
        fabric(0,front+.06,w-.27,.4,4.85,'ovenGlass',y,.18);
        if(ge){
          box(-w/2+.6,front+.3,7.4,.16,3.9,'enamel',y+.45);
          box(-w/2+1.5,front+.46,5.6,.06,.18,'steel',y+3.6);
          disc(-1.86,y+2.42,front+.28,1.66,.51,'steel');
          disc(-1.86,y+2.42,front+.79,1.43,.17,'smoke');
          box(-1.93,front+.96,.14,.04,.4,'display',y+3.3);
        }
        for(const x of ge?[6.9]:[-6.4,6.4]){
          box(x-1.3,front+.28,2.6,.04,.78,'smoke',y+2.65);
          for(const n of [-1,0,1])box(x+n*.61-.16,front+.33,.32,.025,.57,'display',y+2.72);
          for(const n of [-3,-1,1,3])disc(x+n*1.22,y+1.42,front+.3,.135,.06,'steel');
        }
      }
      box(-w/2+.7,.4,w-1.4,d-2,.62,'iron');
      const mid=h/2;
      for(const upper of [false,true]){
        const offset=upper&&ge?2:0,bottom=upper?mid+.07:.62;
        const shell=fabric(0,(offset+front)/2,w,front-offset,(upper?h:mid-.07)-bottom,'enamel',bottom,.36);
        shell.name=upper?'Stacked dryer':'Front-load washer';
        drum((upper?mid:0)+(ge?17.65:upper?19.1:17.3),upper);
        if(ge)controls((upper?h:mid)-5.84);
      }
      if(!ge)controls(mid-2.42);
      else for(let i=0;i<7;i++)box(-5,front+.01,10,.08,.1,'smoke',2.1+i*.26);
    });
    if(state.laundryStorage)return laundryStorage();
    arrange(4.35,5.22,-Math.PI/2,g=>{
      g.userData.roomId='laundry';
      box(-.46,0,.92,.04,.78,'appliance',3.69);
      box(-.39,.04,.78,.02,.62,'cap',3.77);
      for(const x of [-.23,.23]){
        pipe([x,4.08,.06],[x,4.08,.19],.053,'brass');
        cylinder(x,.14,.067,.07,x<0?'redBoard':'tankBlue',4.14);
      }
    });
  }
  function laundryStorage(){
    const [,x,z,w,d]=activePlan.originalLaundry.find(([type])=>type==='washer');
    const [,washerCenter]=xy(x+w/2,z+d/2);
    const right=xy(293,32)[0]-.15;
    arrange(right-19/12,.23,0,g=>{
      g.name='Laundry tall cabinet';g.userData.roomId='laundry';
      g.position.y=FINISHED_FLOOR;
      const top=CEILING_HEIGHT,depth=2.2;
      box(.04,0,1.42,depth-.16,.3,'darkTrim');
      box(0,0,1.5,depth,top-.3,'wood',.3);
      box(1.5,0,1/12,depth+.05,top,'wood');
      for(const [bottom,end,pull] of [[.31,5.22,3.12],[5.24,top-.12,5.52]]){
        box(.012,depth,1.476,.034,end-bottom,'wood',bottom);
        for(const x of [.012,1.33])box(x,depth+.034,.158,.028,end-bottom,'wood',bottom);
        for(const y of [bottom,end-.16])box(.17,depth+.034,1.16,.028,.16,'wood',y);
        for(const y of [pull,pull+.4])pipe([.105,y,depth+.06],[.105,y,depth+.15],.018,'steel');
        cylinder(.105,depth+.15,.023,.46,'steel',pull-.03);
      }
    });
    arrange(right,washerCenter+18/12,-Math.PI/2,g=>{
      g.userData.roomId='laundry';g.position.y=FINISHED_FLOOR;g.scale.setScalar(1/12);
      arrange(0,0,0,sink=>{
        sink.name='Laundry utility sink';
        box(-11.5,.5,23,19,1,'appliance',23);
        for(const x of [-11.5,10.5])box(x,.5,1,19,11,'appliance',24);
        box(-10.5,.5,21,3.75,11,'appliance',24);
        box(-10.5,18.5,21,1,11,'appliance',24);
        for(const x of [-11.25,11.25])fabric(x,10,1.5,20,1,'appliance',35,.23);
        fabric(0,2.25,21,4.5,1,'appliance',35,.2);
        fabric(0,19,21,2,1,'appliance',35,.2);
        box(-12,0,24,.6,3,'appliance',36);
        cylinder(0,6,1.6,.1,'steel',24);cylinder(0,6,1.15,.12,'iron',24);
        const tube=(path,r)=>group.add(new T.Mesh(new T.TubeGeometry(
          new T.CatmullRomCurve3(path.map(p=>new T.Vector3(...p))),24,r,12,false),materials.steel));
        tube([[0,36,2.5],[0,44,2.5],[0,47,4],[0,47,8],[0,44.5,10]],.46);
        cylinder(0,10,.65,1,'steel',43.8);
        tube([[0,23,6],[0,17,6],[0,16,4],[0,18,2.5],[0,18,0]],.78);
        for(const side of [-1,1]){
          cylinder(side*4,2.5,.86,1.65,'steel',36);
          pipe([side*4,37.65,2.5],[side*6.6,37.65,2.5],.35,'steel');
          cylinder(side*4,2.5,.48,.16,side<0?'redBoard':'tankBlue',38);
          pipe([side*10,14,0],[side*10,22.7,16],.42,'steel');
          box(side*10-.55,0,1.1,17,.55,'steel',22.45);
        }
        box(-10,0,20,18,.35,'sheetMetal',13.5);
      });
      arrange(0,.65,0,dock=>{
        dock.name='Vacuum dock';
        fabric(0,1.9,8.5,3.8,5.1,'ovenGlass',0,.45);
        box(-1,3.8,2,.05,.14,'display',4.4);
      });
      arrange(0,11.25,0,robot=>{
        robot.name='Robot vacuum';
        cylinder(0,0,6.4,.6,'iron',0);
        cylinder(0,0,6.75,1.8,'ovenGlass',.6);
        cylinder(0,0,6.72,.58,'appliance',2.4);
        cylinder(0,-1.75,1.84,.64,'iron',2.98);
        cylinder(0,-1.75,1.88,.25,'appliance',3.62);
        for(const x of [-.6,.6])cylinder(x,3.4,.34,.08,'steel',2.98);
      });
    });
  }
  function bathtub(w,d,angle,finish,screen){
    const half=w/2,side=d/2;
    box(-half,-side,w,d,.19,finish);
    const shell=new T.Shape();
    shell.moveTo(-half,-side);shell.lineTo(-half,side);shell.lineTo(half,side);shell.lineTo(half,-side);shell.closePath();
    const basin=new T.Path(),u=half-.24,v=side-.2,r=.36;
    basin.moveTo(-u+r,-v);basin.lineTo(u-r,-v);basin.quadraticCurveTo(u,-v,u,-v+r);
    basin.lineTo(u,v-r);basin.quadraticCurveTo(u,v,u-r,v);
    basin.lineTo(-u+r,v);basin.quadraticCurveTo(-u,v,-u,v-r);
    basin.lineTo(-u,-v+r);basin.quadraticCurveTo(-u,-v,-u+r,-v);
    shell.holes.push(basin);
    const tub=new T.Mesh(new T.ExtrudeGeometry(shell,{depth:1.19,bevelSize:.03,bevelThickness:.035,bevelSegments:3,curveSegments:6}),materials[finish]);
    tub.rotation.x=-Math.PI/2;tub.position.y=.18;tub.castShadow=tub.receiveShadow=true;group.add(tub);

    const x=inset=>(angle===180?-1:1)*(half-inset);
    const chrome=(a,b,r)=>pipe([x(a[0]),a[1],a[2]||0],[x(b[0]),b[1],b[2]||0],r,'steel');
    cylinder(x(.67),0,.09,.02,'steel',.19);
    chrome([.21,1.11],[.28,1.11],.1);
    for(const z of [-.36,.36]){
      chrome([0,2.14,z],[.065,2.14,z],.115);
      chrome([.065,2.14,z],[.21,2.14,z],.075);
    }
    chrome([0,1.91],[.55,1.91],.072).userData.part='tub-spout';
    chrome([.52,1.91],[.52,1.8],.065);
    chrome([0,6.22],[.07,6.22],.1);
    chrome([.07,6.22],[.39,6.22],.035);
    chrome([.39,6.22],[.61,6.09],.055);
    chrome([.6,6.1],[.67,6.01],.145).userData.part='tub-head';
    if(screen){
      for(const [y,h] of [[1.4,.075],[6.01,.14]])box(-half,side-.19,w,.16,h,'steel',y);
      for(const i of [0,1]){
        const left=i?-.055:-half,z=side-.17+i*.075,width=half+.055;
        const panel=box(left,z,width,.04,4.55,'glass',1.47);
        panel.castShadow=false;panel.userData.part='tub-screen';
        for(const edge of [left,left+width-.044])box(edge,z-.01,.044,.06,4.55,'steel',1.47);
        const bar=z+(i?.18:-.14);
        pipe([left+.08,3.58,bar],[left+width-.08,3.58,bar],.033,'steel');
        for(const end of [left+.08,left+width-.08])pipe([end,3.58,z],[end,3.58,bar],.033,'steel');
      }
    }else{
      pipe([-half,6.76,side-.08],[half,6.76,side-.08],.035,'steel');
      const shelf=new T.Shape();
      shelf.moveTo(0,0);shelf.lineTo(.78,0);shelf.lineTo(0,-.78);shelf.closePath();
      const corner=new T.Mesh(new T.ExtrudeGeometry(shelf,{depth:.075,bevelEnabled:false}),materials.appliance);
      corner.rotation.x=-Math.PI/2;corner.position.set(-half,4.43,-side);group.add(corner);
      const hose=new T.CatmullRomCurve3([[.15,6.2,0],[.32,4.24,.19],[.36,3.04,.15],[.35,2.88,-.19],[.3,4.47,-.2],[.39,6.22,0]].map(([dx,y,z])=>new T.Vector3(x(dx),y,z)));
      group.add(new T.Mesh(new T.TubeGeometry(hose,36,.021,8,false),materials.steel));
    }
  }
  function fixture([type,x,z,w,d,angle=0,options={}]){
    if(type==='low-hatch'&&state.removeChute)return;
    const position=xy(x,z),planW=w/activePlan.scale[0],planD=d/activePlan.scale[1],turn=angle%180!==0;
    const ww=turn?planD:planW,dd=turn?planW:planD,a=-ww/2,b=-dd/2,ceramic=options.finish||'appliance',cabinetFinish=options.finish||'wood';
    const parent=group,assembly=new T.Group();group=assembly;
    assembly.userData.fixture={type,rect:[x,z,w,d],angle,...options};
    const owner=options.bedroom||activePlan.rooms.find(r=>contains(r.poly,x+w/2,z+d/2))?.id;
    if(options.bedroom)assembly.userData.roomId=owner;
    assembly.userData.fixtureRoom=owner;
    const proposed=owner==='kitchen'&&state.layout!=='existing',worktop=proposed?'dekton':'countertop';
    if(floorShade&&!options.floating&&['counter','vanity','sink-base','appliance-tower','fridge','dishwasher','wardrobe','range','chimney','washer','dryer'].includes(type)){
      const [px,pz]=position, r=Math.min(planW,planD)/2;
      if(type==='chimney'&&state.stoveFinish==='stone')floorShade.edge({x:18.16,z:2.41},{x:22.32,z:2.41},4.15);
      else floorShade.edge({x:px+r,z:pz+r},{x:px+planW-r,z:pz+planD-r},2*r);
    }
    function front(finish,left,bottom,width,height,flip=false){
      if(state.photos&&proposed&&['upperDoor','shortDoor','baseDoor','drawerBank','sinkBase'].includes(finish)){
        const upper=finish==='upperDoor'||finish==='shortDoor',drawers=finish==='drawerBank';
        const cols=finish==='sinkBase'?2:1,rows=drawers?3:1;
        for(let col=0;col<cols;col++)for(let row=0;row<rows;row++){
          const l=left+col*width/cols+.008,y=bottom+row*height/rows+.008;
          const w=width/cols-.016,h=height/rows-.016,t=Math.min(w*.22,h*.21,.155);
          const z=b+dd+.044;
          box(l+t,z,w-2*t,.023,h-2*t,'oakPanel',y+t);
          for(const x of [l,l+w-t])box(x,z,t,.055,h,'wood',y);
          for(const s of [y,y+h-t])box(l+t,z,w-2*t,.055,t,'oakRail',s);
          const knobX=drawers?l+w/2:(flip||col?l+t*.56:l+w-t*.56);
          const knobY=drawers?y+h/2:(upper?y+.23:y+h-.23);
          const pull=new T.Mesh(new T.SphereGeometry(.058,12,8),materials.appliance);
          pull.position.set(knobX,knobY,z+.107);pull.castShadow=true;group.add(pull);
        }
        return;
      }
      const geometry=new T.PlaneGeometry(width,height),uv=geometry.attributes.uv;
      if(flip)for(let i=0;i<uv.count;i++)uv.setX(i,1-uv.getX(i));
      const plane=new T.Mesh(geometry,materials[finish]);
      plane.position.set(left+width/2,bottom+height/2,b+dd+.049);plane.receiveShadow=true;
      assembly.add(plane);
    }
    const powderBasin=type==='vanity'&&owner==='powder';
    const cabinet=(bottom,height)=>{
      if(type==='sink-base'||type==='vanity'){
        box(a+.045,b,ww-.09,dd,height-.7,cabinetFinish,bottom);
        box(a,b,.045,dd,height,cabinetFinish,bottom);box(a+ww-.045,b,.045,dd,height,cabinetFinish,bottom);
      }else box(a,b,ww,dd,height,cabinetFinish,bottom);
      if(state.photos&&owner==='hall-bath'&&type==='vanity'){
        const count=Math.max(2,Math.round(ww/1.4));
        for(let i=0;i<count;i++)front('vanityBay',a+i*ww/count+.012,bottom+.04,ww/count-.024,height-.08,i%2===1);
        return;
      }
      if(state.photos&&owner==='kitchen'){
        const isUpper=type==='upper',sinkUnit=type==='sink-base'||(!proposed&&!isUpper&&x===394);
        const count=sinkUnit?1:Math.max(1,Math.round(ww/1.48)),bay=ww/count;
        if(!isUpper)box(a+.045,b+.06,ww-.09,dd-.13,.16,'darkTrim');
        for(let i=0;i<count;i++){
          const finish=isUpper?(height<1.8?'shortDoor':'upperDoor'):sinkUnit?'sinkBase':x===296&&i===count-1?'drawerBank':'baseDoor';
          const left=a+i*bay+.018;
          box(left,b+dd,bay-.036,.043,height-.06,'wood',bottom+.03);
          front(finish,left,bottom+.03,bay-.036,height-.06,(isUpper||proposed)&&i%2===1);
        }
        return;
      }
      const count=powderBasin?2:Math.max(1,Math.round(ww/1.6));
      for(let i=0;i<count;i++){
        box(a+i*ww/count+.025,b+dd+.008,ww/count-.05,.035,height-.1,cabinetFinish,bottom+.05);
        if(owner==='laundry'&&type==='upper'){
          const start=a+i*ww/count,end=start+ww/count,front=b+dd+.043;
          for(const x of [start+.024,end-.15])box(x,front,.126,.032,height-.1,'wood',bottom+.05);
          for(const y of [bottom+.05,bottom+height-.20])box(start+.15,front,end-start-.30,.032,.15,'wood',y);
          const knob=i%2?start+.19:end-.19;
          pipe([knob,bottom+.25,front],[knob,bottom+.25,front+.12],.05,'darkTrim');
          continue;
        }
        if(i)box(a+i*ww/count-.01,b+dd+.01,.02,.035,height-.1,'cap',bottom+.05);
        if(powderBasin)cylinder((i?1:-1)*.14,b+dd+.08,.022,.32,'brass',bottom+height-.62);
        else cylinder(a+(i+.78)*ww/count,b+dd+.08,.04,.12,'appliance',bottom+.16);
      }
    };
    if(type==='breakfast-bar'){
      assembly.userData.roomId='kitchen';
      box(a,b,ww,dd,barThickness,'dekton',barHeight-barThickness);
      for(const x of [a+.12,-ww/6,ww/6,-a-.12]){
        box(x-.05,b+.2,.10,dd-.42,.07,'iron',barHeight-barThickness-.07);
        box(x-.05,b+dd-.40,.10,.08,.55,'iron',barHeight-barThickness-.55);
      }
      const seatZ=b-.30;
      for(const seatX of [-ww/3,0,ww/3]){
        cylinder(seatX,seatZ,.64,.13,'wood',2.37).userData.part='bar-seat';
        for(const dx of [-.38,.38])for(const dz of [-.38,.38]){
          cylinder(seatX+dx,seatZ+dz,.045,2.37,'iron',0);
        }
        for(const side of [-.38,.38]){
          box(seatX-.38,seatZ+side-.027,.76,.054,.06,'iron',.78);
          box(seatX+side-.027,seatZ-.38,.054,.76,.06,'iron',.78);
        }
      }
    }else if(type==='sink-base'){
      cabinet(.12,2.68);
      const half=1.36,near=-.60,far=.76;
      const strip=(x,z,width,depth)=>box(x,z,width,depth,.13,worktop,2.8);
      strip(a,b,ww,near-b);strip(a,far,ww,-b-far);
      strip(a,near,-half-a,far-near);strip(half,near,-a-half,far-near);
      box(-.04,near,.08,far-near,.51,'steel',2.4);
      for(const [left,right] of [[-half,-.04],[.04,half]]){
        const basin=box(left,near,right-left,far-near,.04,'steel',2.38);
        basin.userData.part='sink-bowl';
        for(const edge of [left,right-.026])box(edge,near,.026,far-near,.49,'steel',2.42);
        for(const edge of [near,far-.026])box(left,edge,right-left,.026,.49,'steel',2.42);
        cylinder((left+right)/2,.08,.085,.018,'iron',2.423);
      }
      const spout=new T.CatmullRomCurve3([[0,2.93,-.71],[0,3.6,-.71],[0,3.89,-.56],[0,3.85,-.2],[0,3.66,-.15]].map(v=>new T.Vector3(...v)));
      assembly.add(new T.Mesh(new T.TubeGeometry(spout,18,.04,10,false),materials.steel));
    }else if(type==='invisacook'){
      box(a,b,ww,dd,.12,'iron',2.64).userData.appliance='invisacook';
      cylinder(0,0,.49,.18,'iron',2.94);cylinder(0,0,.45,.012,'ovenGlass',3.12);
      box(.43,-.05,.49,.1,.07,'steel',3.04);
    }else if(type==='appliance-tower'){
      box(a,b,ww,dd,8,'wood');
      function builtIn(name,bottom,height){
        const face=box(a+.055,b+dd+.01,ww-.11,.055,height,'steel',bottom);
        face.userData.appliance=name;
        box(a+.12,b+dd+.072,ww-.24,.025,height-.24,'ovenGlass',bottom+.08);
        box(a+.17,b+dd+.12,ww-.34,.08,.065,'steel',bottom+height-.30);
        box(-.16,b+dd+.081,.32,.022,.065,'iron',bottom+height-.13);
      }
      builtIn('wall-oven',2.02,2.26);
      if(options.stacked)builtIn('microwave',4.47,1.32);
      const top=options.stacked?5.93:4.45;
      if(state.photos){front('upperDoor',a+.035,top,ww/2-.055,7.94-top);front('upperDoor',.02,top,ww/2-.055,7.94-top,true);}
      else box(a+.035,b+dd,ww-.07,.04,7.94-top,'wood',top);
      for(const base of [.28,1.1]){box(a+.03,b+dd,ww-.06,.04,.77,'wood',base);box(-.26,b+dd+.08,.52,.045,.035,'steel',base+.6);}
    }else if(type==='counter'||type==='vanity'){
      if(options.floating){
        box(a,b-.075,ww,dd+.075,1.35,cabinetFinish,1).name='Floating vanity';
        for(const side of [a,a+ww-.05])box(side,b-.075,.05,dd+.075,.45,cabinetFinish,2.35);
        for(const y of [1.025,1.91]){
          box(a+.017,b+dd,ww-.034,.056,.86,cabinetFinish,y);
          const rail=y+.64;
          for(const side of [-.35,.35])pipe([side,rail,b+dd+.05],[side,rail,b+dd+.135],.019,'brass');
          pipe([-.41,rail,b+dd+.135],[.41,rail,b+dd+.135],.022,'brass');
        }
        box(a+.017,b+dd+.002,ww-.034,.009,.025,'darkTrim',1.885);
      }else cabinet(.12,2.68);
      if(type==='vanity'){
        const top=new T.Shape(),halfW=ww/2+.025,halfD=dd/2+.025;
        top.moveTo(-halfW,-halfD);top.lineTo(-halfW,halfD);top.lineTo(halfW,halfD);top.lineTo(halfW,-halfD);top.closePath();
        for(const cx of options.bowls===2?[-ww/4,ww/4]:[0]){
          const hole=new T.Path();hole.absellipse(cx,-.09,.76,.49,0,Math.PI*2,false);top.holes.push(hole);
          const profile=[[.02,2.54],[.33,2.56],[.67,2.64],[.93,2.78],[1,2.935],[1.045,2.94]];
          const bowl=new T.Mesh(new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)).reverse(),40),materials.appliance);
          bowl.scale.set(.76,1,.49);bowl.position.set(cx,0,.09);bowl.userData.part='basin';group.add(bowl);
          cylinder(cx,.09,.067,.018,'steel',2.55);
          const tap=new T.CatmullRomCurve3([[cx,2.94,b+.17],[cx,3.32,b+.17],[cx,3.42,b+.28],[cx,3.34,b+.49]].map(p=>new T.Vector3(...p)));
          group.add(new T.Mesh(new T.TubeGeometry(tap,12,.038,8,false),powderBasin?materials.brass:materials.steel));
          if(powderBasin)for(const side of [-1,1]){
            cylinder(.24*side,b+.17,.064,.14,'brass',2.94);
            pipe([side*.24,3.085,b+.17],[side*.39,3.085,b+.17],.032,'appliance');
          }
        }
        const slab=new T.Mesh(new T.ExtrudeGeometry(top,{depth:.13,bevelEnabled:false,curveSegments:24}),options.bowls===2?materials.slabFinish:materials.appliance);
        slab.rotation.x=-Math.PI/2;slab.position.y=2.8;slab.receiveShadow=true;group.add(slab);
      }else if(type==='counter')box(a,b,ww,dd,.13,worktop,2.8);
      else box(a-.025,b-.025,ww+.05,dd+.05,.13,worktop,2.8);
      if(!powderBasin&&(!state.photos||(owner!=='kitchen'&&owner!=='hall-bath')))box(a+.025,b+dd+.05,ww-.05,.025,.025,'cap',2.3);
    }else if(type==='upper'){
      cabinet(options.bottom??4.55,options.height??2.7);
    }else if(type==='countertop')box(a,b,ww,dd,.13,worktop,2.8);
    else if(type==='soffit')box(a,b,ww,dd,.75,state.photos?'paintKitchen':'paintWarm',7.25);
    else if(type==='backsplash')box(a,b,ww,dd,.65,'whiteTile',2.96);
    else if(type==='dishwasher'){
      box(a,b,ww,dd,2.78,'appliance');
      if(state.photos)front('dishwasherFront',a,.055,ww,2.7);
      else{box(a+.05,b+dd+.04,ww-.1,.04,.11,'cap',2.49);box(a+.15,b+dd+.1,ww-.3,.04,.065,'appliance',2.36);}
    }else if(type==='hood'){
      const shell=state.hoodFinish==='existing'?'appliance':state.hoodFinish==='black'?'iron':'steel';
      box(a,b,ww,dd,.22,shell,5.65);box(a,b,ww,.4,.13,shell,5.87);
      if(state.photos&&state.hoodFinish==='existing')front('hoodFront',a,5.65,ww,.26);
      else box(a+.08,b+dd+.015,ww-.16,.02,.065,'cap',5.72);
    }else if(type==='mirror'&&options.dressing){
      box(a,b,ww,dd,4.45,'woodTrim',2.05);
      box(a+.095,b+dd,ww-.19,.025,4.23,'mirror',2.15);
      box(a-.035,b,ww+.07,dd+.075,.12,'woodTrim',6.46);
    }else if(type==='mirror'&&owner==='hall-bath'){
      box(a,b,ww,.13,3.9,'mirror',3.33);
      if(!state.cut||currentBath()){
        const parent=group;group=overheadGroup();
        box(a,b,ww,1.18,.7,'paintWhite',7.23);
        for(const x of [-ww*.32,0,ww*.32])cylinder(x,b+.72,.2,.035,'appliance',7.2);
        group=parent;
      }
    }else if(type==='mirror'&&owner==='powder'){
      for(const [size,offset,depth,finish] of [[1.04,0,.072,'appliance'],[1,.06,.03,'brass'],[.965,.082,.026,'mirror']]){
        const edge=new T.Shape(),x=ww/2,y=1.48;
        edge.moveTo(0,-y);
        for(const s of [1,-1]){
          edge.bezierCurveTo(.4*s,-s*(y-.2),s*(x-.2),-s*(y+.12),s*x,-s*(y-.19));
          edge.bezierCurveTo(s*(x-.12),-s*.72,s*(x+.06),-s*.32,s*(x-.04),0);
          edge.bezierCurveTo(s*(x+.06),s*.32,s*(x-.12),s*.72,s*x,s*(y-.19));
          edge.bezierCurveTo(s*(x-.2),s*(y+.12),s*.4,s*(y-.2),0,s*y);
        }
        const frame=new T.Mesh(new T.ExtrudeGeometry(edge,{depth,bevelEnabled:false}),materials[finish]);
        frame.scale.set(size,size,1);frame.position.set(0,5.16,b+offset);group.add(frame);
      }
    }else if(type==='mirror'){
      box(a-.045,b-.035,ww+.09,dd+.07,3,'woodTrim',3.6);
      box(a,b-.06,ww,dd+.12,2.88,'mirror',3.66);
    }else if(type==='fridge'){
      box(a,b,ww,dd,5.8,'appliance');
      if(state.photos)front('fridgeFront',a,.04,ww,5.74);
      else{
        box(a+.06,b+dd+.01,ww-.12,.04,.035,'cap',4.15);
        box(a+ww-.19,b+dd+.08,.06,.06,1.2,'cap',2.6);box(a+ww-.19,b+dd+.08,.06,.06,.7,'cap',4.5);
      }
    }else if(type==='stove'){
      box(a,b,ww,dd,2.95,'appliance');box(a+.06,b+.05,ww-.12,dd-.1,.08,state.photos?'appliance':'cap',2.95);
      for(const dx of [.27,.73])for(const dz of [.25,.72]){
        const cx=a+ww*dx,cz=b+dd*dz;
        cylinder(cx,cz,.21,.045,state.photos?'iron':'cap',3.035);
        if(state.photos){box(cx-.3,cz-.033,.6,.066,.05,'iron',3.065);box(cx-.033,cz-.3,.066,.6,.05,'iron',3.065);}
      }
      box(a,b,ww,.16,.45,'appliance',3.03);
      if(state.photos)front('rangeFront',a,.07,ww,2.84);
      else{box(a+.18,b+dd+.015,ww-.36,.04,1.15,'cap',.9);box(a+.18,b+dd+.09,ww-.36,.055,.06,'appliance',2.35);}
    }else if(type==='sink'){
      box(a,b,ww,dd,.035,'appliance',2.94);
      for(const side of [-1,1]){box(side*ww*.24-ww*.2,b+.15,ww*.4,dd-.3,.035,'cap',2.98);box(side*ww*.24-ww*.17,b+.2,ww*.34,dd-.4,.04,'appliance',3.015);}
      cylinder(0,b+.08,.035,.65,'cap',3.02);box(-.025,b+.08,.05,.35,.05,'cap',3.62);
    }else if(type==='microwave'){
      box(a,b,ww,dd,1.05,'appliance',2.93);
      if(state.photos)front('microwaveFront',a,2.94,ww,1.03);
      else box(a+.12,b+dd+.02,ww*.7,.035,.7,'cap',3.1);
    }else if(type==='washer'||type==='dryer'){
      box(a,b,ww,dd,2.98,'appliance');
      box(a,b,ww,.39,.51,'appliance',2.98);
      for(const t of [.14,.27,.4,.78]){
        const x=a+ww*t,r=t>.7?.132:.069;
        pipe([x,3.24,b+.39],[x,3.24,b+.45],r,'steel');
        pipe([x,3.24,b+.45],[x,3.24,b+.51],r*.73,'appliance');
      }
      if(type==='washer'){
        box(a+.15,b+.45,ww-.3,dd-.61,.028,'steel',2.98);
        box(a+.18,b+.48,ww-.36,dd-.67,.036,'appliance',3.008);
        box(a+.54,b+dd-.23,ww-1.08,.05,.018,'steel',3.045);
      }else{
        box(a+.13,b+dd,ww-.26,.035,1.84,'steel',.96);
        box(a+.16,b+dd+.035,ww-.32,.048,1.78,'appliance',.99);
        box(a+ww-.36,b+dd+.088,.099,.067,.52,'appliance',1.67);
      }
    }else if(type==='toilet'&&options.wallHung){
      const back=b-.07,front=b+dd*.9;
      const shell=(radius,rear,nose,y,height,bevel,finish)=>{
        const outline=new T.Shape(),end=nose-radius;
        outline.moveTo(-radius,-rear);outline.lineTo(radius,-rear);outline.lineTo(radius,-end);
        outline.bezierCurveTo(radius,-end-radius*.552,radius*.552,-nose,0,-nose);
        outline.bezierCurveTo(-radius*.552,-nose,-radius,-end-radius*.552,-radius,-end);
        outline.closePath();
        const mesh=new T.Mesh(new T.ExtrudeGeometry(outline,{depth:height,bevelSegments:5,bevelThickness:bevel,bevelSize:bevel}),materials[finish]);
        mesh.rotation.x=-Math.PI/2;mesh.position.y=y;mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);
        return mesh;
      };
      shell(.43,back+.09,front-.22,.64,.54,.14,ceramic).userData.part='bowl';
      shell(.55,back+.03,front-.04,1.21,.10,.05,ceramic);
      shell(.54,back+.26,front-.05,1.37,.02,.012,'cap');
      shell(.545,back+.26,front-.045,1.42,.035,.025,ceramic);
      const plate=box(-.375,back,.75,.055,.45,'brass',2.68);
      plate.userData.part='flush-plate';
      for(const [cx,r] of [[-.13,.116],[.14,.081]]){
        pipe([cx,2.9,back+.05],[cx,2.9,back+.064],r+.014,'darkTrim');
        pipe([cx,2.9,back+.064],[cx,2.9,back+.074],r,'brass');
      }
    }else if(type==='toilet'){
      const tank=box(a+ww*.1,b,ww*.8,dd*.26,2.35,ceramic);tank.userData.part='tank';
      const m=new T.Mesh(new T.SphereGeometry(.5,20,12),materials[ceramic]);m.scale.set(ww*.8,.32,dd*.76);m.position.set(0,1.25,b+dd*.6);m.castShadow=true;m.userData.part='bowl';group.add(m);
      cylinder(0,b+dd*.55,ww*.27,1.1,ceramic,.05);
      if(owner==='powder'||owner==='hall-bath'||owner==='primary-bath'){
        box(a+ww*.08,b-.01,ww*.84,dd*.27,.09,ceramic,2.35);
        for(const [y,h,finish] of [[1.395,.025,'cap'],[1.42,.065,ceramic]]){
          const lid=cylinder(0,b+dd*.62,.5,h,finish,y);
          lid.scale.set(ww*.74,1,dd*.69);
        }
      }
    }else if(type==='tub'){
      bathtub(ww,dd,angle,ceramic,options.screen);
    }else if(type==='suite-shower'){
      box(a,b,ww,dd,.11,'bathFloor');
      box(a,b,ww,.09,6.9,'whiteTile');box(a,b+.09,.08,dd-.09,6.9,'whiteTile');
      const seatDepth=showerSeatDepth,panel=Math.max(seatDepth+.1,ww*.30),sprayX=ww*.20;
      box(a+ww-.05,b,.045,options.cornerEntry?dd*.22:dd,6.5,'glass',.11);
      box(a,b+dd-.055,panel,.04,6.5,'glass',.11);box(a,b+dd-.06,panel,.05,.05,'steel',6.61);
      const seatW=options.rearBench?2.75:seatDepth,seatD=options.rearBench?seatDepth:dd-.22;
      box(a+.09,b+.1,seatW-.09,seatD-.02,1.38,'whiteTile',.11);
      const seat=box(a+.08,b+.1,seatW,seatD,.12,'slabFinish',1.49);seat.userData.part='shower-seat';
      if(options.rightBench)assembly.scale.x=-1;
      box(sprayX-.035,b+.06,.07,.60,.065,'steel',6.26);cylinder(sprayX,b+.6,.24,.055,'steel',6.20);
      box(a+1.06,b+.1,.28,.075,.31,'steel',2.85);
      const railX=a+1.63;cylinder(railX,b+.13,.031,1.88,'steel',2.73);
      const wand=box(railX-.065,b+.16,.13,.10,.51,'steel',3.85);wand.rotation.x=.2;
      const hose=new T.CatmullRomCurve3([[a+1.18,2.9,b+.23],[a+1.26,2.18,b+.37],[railX+.22,2.09,b+.38],[railX,3.86,b+.23]].map(p=>new T.Vector3(...p)));
      group.add(new T.Mesh(new T.TubeGeometry(hose,18,.023,8,false),materials.steel));
      box(sprayX-.33,b+.21,.66,.075,.012,'steel',.112);
    }else if(type==='closet-doors'){
      box(a,b,ww,dd,6.75,'wood');
      if(options.single){
        const pull=a+.24;
        pipe([pull,3,b+dd],[pull,3,b+dd+.1],.055,'brass');
        pipe([pull,3,b+dd+.1],[pull,3,b+dd+.19],.085,'brass');
      }else{
        box(-.018,b+dd+.01,.036,.035,6.7,'cap',.025);
        for(const side of [-1,1]){
          box(side<0?a+.08:.08,b+dd+.025,ww/2-.16,.035,6.45,'wood',.12);
          cylinder(side*.14,b+dd+.08,.035,.32,'cap',2.9);
        }
      }
      box(a-.06,b-.04,.08,dd+.12,6.76,'wood');box(a+ww-.02,b-.04,.08,dd+.12,6.76,'wood');box(a-.06,b-.04,ww+.12,dd+.12,.09,'wood',6.76);
    }else if(type==='work-cart'){
      box(a,b,.08,dd,2.5,'appliance',.2);box(a+ww-.08,b,.08,dd,2.5,'appliance',.2);box(a+.08,b,ww-.16,.08,2.5,'appliance',.2);
      for(const height of [.21,.98,1.46,1.88,2.3])box(a+.08,b+.08,ww-.16,dd-.08,.075,height<1.2?'appliance':'wood',height);
      box(a-.04,b-.04,ww+.08,dd+.08,.12,'appliance',2.7);
      for(const px of [a+.15,a+ww-.15])for(const pz of [b+.15,b+dd-.15])cylinder(px,pz,.1,.2,'cap',0);
    }else if(type==='wardrobe'){
      assembly.userData.roomId=owner;
      const bays=options.bays||Math.max(2,Math.round(ww/2.45)),bay=ww/bays,top=7.75;
      const panelHeight=top-.22-.11;
      box(a,b,ww,.09,panelHeight,'wood',.22);box(a,b,ww,dd,.22,'woodTrim');
      for(let i=0;i<=bays;i++)box(a+i*(ww-.08)/bays,b+.09,.08,dd-.09,panelHeight,'wood',.22);
      for(let i=0;i<bays;i++){
        const left=a+i*bay+.09,width=bay-.17,cx=left+width/2;
        if(i===Math.floor(bays/2)){
          for(let j=0;j<3;j++){
            box(left,b+.07,width,dd-.10,.66,'wood',.25+j*.72);
            box(cx-.23,b+dd-.025,.46,.07,.055,'iron',.70+j*.72);
          }
          for(const h of [2.41,3.72,5.04,6.42])box(left,b+.06,width,dd-.1,.075,'wood',h);
        }else{
          box(left,b+.06,width,dd-.10,.08,'wood',6.79);
          const rod=new T.Mesh(new T.CylinderGeometry(.036,.036,width,12),materials.steel);
          rod.rotation.z=Math.PI/2;rod.position.set(cx,6.41,b+dd*.55);group.add(rod);
        }
        if(!state.cut)box(left,b+dd-.02,width,.045,top-.3,'wood',.24);
      }
      box(a,b,ww,state.cut ? .12 : dd,.11,'woodTrim',top-.11);
    }else if(type==='built-in'){
      if(state.photos){
        box(a,b,ww,dd,7.2,'wood');front('dressingDrawers',a+.025,.12,ww-.05,4.13);front('dressingUpper',a+.025,4.27,ww-.05,2.9);
      }else{
        box(a,b,ww,dd,4.25,'wood');cabinet(4.25,2.95);
        for(let i=0;i<5;i++){box(a+.04,b+dd+.02,ww-.08,.04,.78,'wood',.04+i*.84);for(const side of [-1,1])box(side*ww*.28-.1,b+dd+.09,.2,.04,.04,'cap',.4+i*.84);}
      }
    }else if(type==='hanging'){
      box(a,b,ww,dd,.09,'appliance',6.7);
      box(a,b+.02,ww,.08,.40,'paintWhite',6.28);
      for(const x of [-ww*.34,ww*.34]){
        const brace=box(x-.03,b+dd*.34,.06,.06,.90,'appliance',5.97);brace.rotation.x=.70;
      }
      const rail=new T.Mesh(new T.CylinderGeometry(.05,.05,ww,14),materials.wood);rail.rotation.z=Math.PI/2;rail.position.set(0,6.28,b+dd*.82);group.add(rail);
    }else if(type==='closet-rail'){
      const rail=new T.Mesh(new T.CylinderGeometry(.055,.055,ww,14),materials.wood);rail.rotation.z=Math.PI/2;rail.position.y=3.37;group.add(rail);
      box(-.045,-.69,.09,.72,.06,'steel',3.28);box(-.07,-.72,.14,.06,.47,'steel',2.9);
    }else if(type==='closet-cupboard'){
      box(a,b,ww,dd,2.58,'woodTrim',3.74);
      box(a+.075,b+dd,ww-.15,.065,2.41,'wood',3.83);
      box(a+.16,b+dd+.07,.11,.10,.11,'iron',4.02);
    }else if(type==='shoe-rack'){
      box(a,b,.07,dd,3.7,'paintWhite');box(a+ww-.07,b,.07,dd,3.7,'paintWhite');
      for(let i=0;i<7;i++)box(a+.07,b,ww-.14,dd,.065,'wood',i*.6);
    }else if(type==='low-hatch'){
      box(a,b,ww,dd,2.7,'paintWhite');box(a+.1,b+dd+.01,ww-.2,.04,1.2,'wood',.6);box(a-.08,b-.03,ww+.16,dd+.12,.1,'appliance',2.7);
    }else if(type==='chimney'){
      const chimneyTop=CEILING_HEIGHT+.01,width=ww-.02;
      if(state.stoveFinish==='existing')box(-width/2,b,width,dd,chimneyTop,'brick');
      else cornerStove({T,group,box,pipe,surfaceUV,arrange,materials,state,w:width,d:dd,chimneyTop,detail:inLiving()});
    }
    else if(type==='shelf')box(a,b,ww,dd,.08,'paintWhite',3.7);
    else if(type==='shelf-stack'){
      for(const z of [b+.13,b+dd-.13])box(a+ww-.05,z,.045,.048,6.85,'appliance',.52);
      for(const h of [.62,1.69,2.76,3.83,4.9,5.97,7.04]){
        box(a,b,ww,dd,.035,'appliance',h);
        box(a,b,.025,dd,.027,'appliance',h+.27);
        for(let z=b;z<b+dd;z+=.2)box(a,z,.022,.023,.27,'appliance',h);
        for(const z of [b,b+dd-.025])box(a,z,ww,.025,.027,'appliance',h+.27);
      }
    }
    group=parent;assembly.position.set(position[0]+planW/2,FINISHED_FLOOR,position[1]+planD/2);assembly.rotation.y=angle*Math.PI/180;parent.add(assembly);
    if(activeLevel==='bedrooms'&&state.room==='primary-bath'&&owner==='primary-bath'&&state.suiteLayout!=='existing'){
      const seat=assembly.children.find(c=>c.userData.part==='shower-seat');
      if(seat||type==='vanity'){
        const anchor=seat?seat.position.clone():new T.Vector3(0,3.05,0);
        assembly.updateMatrix();equipmentLabel(seat?'Shower bench':'Double vanity',anchor.applyMatrix4(assembly.matrix),activeLevel,owner);
      }
    }
  }
  function pipe(start,end,radius,finish){
    const a=new T.Vector3(...start),b=new T.Vector3(...end);
    const segment=cylinder(0,0,radius,a.distanceTo(b),finish,0);
    segment.position.copy(a).lerp(b,.5);
    segment.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize());
    return segment;
  }
  function overheadGroup(ceiling=false){
    const parts=new T.Group();
    group.add(parts);
    overhead.push({parts,ceiling});
    return parts;
  }
  function stripLight(x,z,length,across=false,y=7.4){
    const light=box(x,z,across?length:.53,across?.53:length,.10,'steel',y);
    for(const offset of [.13,.39]){
      const lamp=box(x+(across?.035:offset),z+(across?offset:.035),across?length-.07:.085,across?.085:length-.07,.075,'lightTube',y-.07);
      lamp.castShadow=false;
    }
    light.castShadow=false;
  }
  const tankX=7.68,tankZ=1.6,tankBase=1.02,trunkBottom=6.68,ervBack=.275,rearWall=.23;
  const broan={width:21,depth:16.125,body:18.75,height:19.125,top:21.5,service:8};
  function ervPosition(){
    return [ervBack,FINISHED_FLOOR+state.erv.bottom/12,rearWall+(state.erv.setback+broan.width)/12];
  }
  const portCenters=[[6.75,11.125],[16.875,3.6875],[6.375,3.6875],[16.5,11.125]];
  const ductViews={overview:ductCamera,taps:{az:.49,elev:.96,zoom:1},outside:{az:Math.PI-.16,elev:.19,zoom:1}};
  const returnFace=4.68,freshTap=[6.18,7.04,returnFace],staleTap=[9.93,7.04,returnFace];
  const routeEnabled=()=>!openingView&&state.level==='basement'&&state.erv.show&&state.erv.ducts;
  const routable=()=>state.erv.bottom<=37;
  const routePreview=()=>routeEnabled()&&routable();
  const rearExhaust=[.58,7.13,-.57];
  let routing=null,windowIntake,ervHoods;
  function ductCurve(points){
    const path=new T.CurvePath(),v=points.map(a=>new T.Vector3(...a));
    let start=v[0];
    for(let i=1;i<v.length-1;i++){
      const p=v[i],a=p.distanceTo(v[i-1]),b=p.distanceTo(v[i+1]),r=Math.min(.56,.45*a,.45*b);
      const from=p.clone().lerp(v[i-1],r/a),to=p.clone().lerp(v[i+1],r/b);
      path.add(new T.LineCurve3(start,from));
      path.add(new T.QuadraticBezierCurve3(from,p,to));
      start=to;
    }
    path.add(new T.LineCurve3(start,v[v.length-1]));
    return path;
  }
  function makeRouting(){
    const [x,y,z]=ervPosition(),parent=group;
    const ports=portCenters.map(([u,v])=>[x+v/12,y+broan.top/12,z-u/12]);
    const [intake,fresh,stale,exhaust]=ports;
    const [wx,wy]=windowIntake,[fx,fy]=rearExhaust;
    const paths=[
      [intake,[intake[0],5.28,intake[2]],[2.59,5.28,intake[2]],[2.59,4.64,2.16],[2.59,4.64,.95],
        [6.02,4.64,.95],[6.59,4.64,.57],[7.05,5.43,.48],[wx,5.43,.405],[wx,wy,.405],windowIntake],
      [fresh,[fresh[0],6.32,fresh[2]],[fresh[0],6.32,5.49],[fresh[0],7.04,6.12],
        [fresh[0],7.04,7.31],[freshTap[0],7.04,7.31],freshTap],
      [stale,[stale[0],5.26,stale[2]],[stale[0],5.26,3.8],[2.18,5.26,3.8],
        [2.18,6.36,4.68],[2.18,6.36,5.89],[staleTap[0],6.36,5.89],[staleTap[0],7.04,5.37],staleTap],
      [exhaust,[exhaust[0],5.27,exhaust[2]],[exhaust[0],5.27,.65],[fx,5.27,.65],[fx,fy,.65],rearExhaust]
    ];
    const routes=new T.Group();routes.name='ERV duct routes';routes.userData.pose=[x,y,z].join();
    levelGroups.get('basement').add(routes);
    for(let i=0;i<4;i++){
      const id=i+1,key='duct'+id,token='--viz-series-'+id;
      const color=colorToken(token,'Highlight'),button=el('route-'+id);
      button.style.setProperty('--route','var('+token+')');
      const brightness=c=>c.r*.2126+c.g*.7152+c.b*.0722;
      button.style.setProperty('--route-ink',(brightness(color)>.18)===(brightness(palette.bg)>.18)?'var(--foreground)':'var(--background)');
      materials[key]??=new T.MeshStandardMaterial({color,roughness:.58,emissive:color,emissiveIntensity:.26});
      group=new T.Group();group.userData.ductId=id;routes.add(group);
      const path=paths[i],end=path[path.length-1];
      group.userData.end=end;
      const curve=ductCurve(id===1||id===3?path.slice().reverse():path);
      const tube=new T.Mesh(new T.TubeGeometry(curve,152,5/24,16,false),materials[key]);
      if(id===1)windowElbow(tube.geometry);
      tube.name='ERV duct '+id;tube.castShadow=true;group.add(tube);
      if(id===2||id===3){
        pipe(end,[end[0],end[1],returnFace+.11],.31,key);
        pipe([end[0],end[1],returnFace+.11],[end[0],end[1],returnFace+.2],.235,'steel');
      }else ervHood(id,end,key);
    }
    group=parent;
    return routes;
  }
  function windowElbow(geometry){
    const {path,tubularSegments,radialSegments}=geometry.parameters,p=geometry.attributes.position;
    for(let i=0;i<=tubularSegments;i++){
      const {x,y,z}=path.getPointAt(i/tubularSegments);
      if(y<=6)break;
      const k=1-.34*clamp(Math.min((y-6)/.42,(z+.08)/.32),0,1);
      for(let j=0;j<=radialSegments;j++){
        const n=i*(radialSegments+1)+j;
        p.setXYZ(n,x+(p.getX(n)-x)/k,y+(p.getY(n)-y)*k,z+(p.getZ(n)-z)*k);
      }
    }
    geometry.computeVertexNormals();
  }
  function ervHood(id,end,key){
    const parent=group,hood=new T.Group();
    parent.add(hood);group=hood;
    hood.name=id===1?'Left pane intake':'Exhaust left of furnace';
    hood.position.fromArray(end);hood.rotation.y=Math.PI;
    if(id===1)hood.scale.set(.81,.78,1);
    box(-.47,-.34,.94,.12,.96,key,-.48);
    box(-.4,-.22,.8,.38,.75,key,-.37);
    box(-.33,.159,.66,.02,.58,'ovenGlass',-.32);
    for(let k=0;k<4;k++)box(-.34,.18,.68,.09,.046,'steel',-.24+.132*k).rotation.x=.38;
    box(-.46,-.24,.92,.56,.07,key,.35).rotation.x=.19;
    group=parent;
  }
  function syncRouting(){
    const {show,ducts,view,trace}=state.erv,active=routeEnabled(),ready=routePreview();
    if(ervHoods)ervHoods.visible=!ready;
    root.classList.toggle('hm-routing',active);
    el('duct-toggle').hidden=!show;
    el('ducts').checked=ducts;
    el('duct-tools').hidden=!active;
    el('duct-position').hidden=routable();
    el('duct-overview').parentElement.hidden=!ready;
    el('duct-key').hidden=!ready;
    for(let i=1;i<=4;i++){
      const button=el('route-'+i);
      button.setAttribute('aria-pressed',String(trace===i));
    }
    if(!ready){
      if(routing)routing.visible=false;
      el('duct-info').textContent='Routes paused · This sketch covers mounting heights of 34–37″ above the floor.';
      return;
    }
    const pose=ervPosition().join();
    if(routing?.userData.pose!==pose){
      if(routing){routing.removeFromParent();routing.traverse(o=>o.geometry?.dispose());}
      routing=makeRouting();
    }
    routing.visible=true;
    for(const part of routing.children){
      const id=part.userData.ductId;
      if(!id)continue;
      const outside=id===1||id===4;
      part.visible=trace?trace===id:!!inside||view==='overview'||(view==='outside')===outside;
    }
    const descriptions=['Broan T‑4 · Both taps on the assumed return · Furnace blower must run with the ERV',
      'Left pane beside the water heater → front left port',
      'Back right port → downstream return tap, closer to the furnace',
      'Upstream return tap → back left port, before fresh air enters the return',
      'Front right port → rear wall left of the furnace'];
    el('duct-info').textContent=trace?descriptions[trace]:inside?'Four 5″ ports · Select a duct to identify its connection':view==='outside'?'Check hood height and clearance from nearby vents.':view==='taps'?'Taps ≈ 3′ 9″ apart · Verify return direction and 10 ft of duct from fresh tap to furnace':descriptions[0];
  }
  function ervGaps(){
    const [x,y,z]=ervPosition(),front=x+broan.depth/12,edge=z-broan.width/12;
    const furnace=2.99,branchBottom=5.98-.392;
    return {y,front,edge,furnace,branchBottom,aisle:(furnace-front)*12,above:(branchBottom-y)*12-broan.top};
  }
  const guides=el('erv-guides');
  function drawErvGuides(width,height){
    const plan=!inside&&state.elev>=1.5;
    const visible=state.level==='basement'&&!openingView&&state.tool==='explore'&&state.erv.show&&state.erv.access&&(!!inside?.utilityEye||(plan&&!routePreview()));
    guides.style.display=visible?'':'none';
    if(!visible)return;
    const {y,front,edge,furnace,branchBottom,aisle,above}=ervGaps();
    function measure(index,a,b,value,offsetX,offsetY){
      const line=guides.children[index],[path,label]=line.children;
      const [p,q]=[a,b].map(v=>new T.Vector3(...v).project(camera));
      const x1=(p.x+1)*width/2,x2=(q.x+1)*width/2,y1=(1-p.y)*height/2,y2=(1-q.y)*height/2;
      const length=Math.hypot(x2-x1,y2-y1);
      if(length<14||[p,q].some(v=>Math.abs(v.x)>.99||Math.abs(v.y)>.99||Math.abs(v.z)>1)){line.style.display='none';return;}
      line.style.display='';
      const u=4*(y1-y2)/length,v=4*(x2-x1)/length;
      path.setAttribute('d','M'+x1+' '+y1+'L'+x2+' '+y2+' M'+(x1-u)+' '+(y1-v)+'l'+2*u+' '+2*v+' M'+(x2-u)+' '+(y2-v)+'l'+2*u+' '+2*v);
      label.setAttribute('x',clamp((x1+x2)/2+offsetX,17,width-17));
      label.setAttribute('y',clamp((y1+y2)/2+offsetY,10,height-10));
      label.textContent=Math.round(value)+'″';
    }
    const middle=y+.66;
    measure(0,[front,middle,rearWall],[front,middle,edge],state.erv.setback,0,-11);
    if(plan)measure(1,[front,middle,2.6],[furnace,middle,2.6],aisle,0,-10);
    else{
      const port=[ervBack+11.125/12,y+broan.top/12,edge+4.5/12];
      measure(1,port,[port[0],branchBottom,port[2]],above,19,0);
    }
  }
  function ervPreview(){
    const parent=group,unit=new T.Group();
    parent.add(unit);group=unit;
    unit.name='Broan B130E65RT';unit.position.fromArray(ervPosition());unit.scale.setScalar(1/12);
    unit.rotation.y=Math.PI/2;
    const {width,depth,body,height,top,service}=broan,left=width-body;
    materials.ervMetal=new T.MeshStandardMaterial({color:mix(materials.ovenGlass.color,materials.steel.color,.44),metalness:.27,roughness:.42});
    materials.ervDisplay=new T.MeshBasicMaterial({color:colorToken('--blue','Highlight')});
    box(left,0,body,depth-.85,height,'ervMetal');
    box(left+.04,depth-.85,body-.08,.18,height-.08,'ovenGlass',.04);
    box(left,depth-.67,body,.67,height,'ervMetal');
    box(0,2.18,left,12.16,5.05,'steel',5.13);
    box(.16,14.34,1.93,.09,4.8,'ovenGlass',5.24);
    box(.36,14.43,1.53,.05,1.88,'ervDisplay',7.77);
    for(const x of [.64,1.62])pipe([x,6.44,14.42],[x,6.44,14.55],.28,'steel');
    for(const x of [left+1.375,width-1.375]){
      box(x-.49,-.51,.98,.51,height+2.25,'steel',-1.125);
      for(const y of [.61,height-.61])pipe([x,y,depth],[x,y,depth+.035],.133,'steel');
    }
    for(const [x,z] of portCenters){
        cylinder(x,z,3.37,.38,'ovenGlass',height);
        cylinder(x,z,2.5,top-height-.38,'iron',height+.38);
        cylinder(x,z,2.51,.16,'steel',top-.17);
        cylinder(x,z,2.32,.025,'ovenGlass',top-.025);
    }
    box(left+body*.5,depth,.05,.018,height,'steel');
    if(!photoMaps.has('ervPlate')){
      const plate=document.createElement('canvas');plate.width=512;plate.height=140;
      const ctx=plate.getContext('2d');ctx.fillStyle='#1b3959';ctx.fillRect(0,0,512,140);
      ctx.fillStyle='#f3f7fa';ctx.font='bold 94px Arial';ctx.textAlign='center';ctx.fillText('BROAN',256,90);
      ctx.font='bold 30px Arial';ctx.fillText('B130E65RT  •  ERV',256,126);
      const map=new T.CanvasTexture(plate);map.colorSpace=T.SRGBColorSpace;photoMaps.set('ervPlate',map);
    }
    materials.ervPlate=new T.MeshBasicMaterial({map:photoMaps.get('ervPlate')});
    const badge=new T.Mesh(new T.PlaneGeometry(7,1.91),materials.ervPlate);
    badge.position.set(width-4,height-1.34,depth+.035);unit.add(badge);
    if(!houseGeometry()){
      const access=new T.Group();access.name='ERV front access';access.visible=state.erv.access;unit.add(access);
      materials.ervSpace=new T.MeshBasicMaterial({color:palette.selected,opacity:.105,transparent:true,depthWrite:false});
      const zone=new T.Mesh(new T.BoxGeometry(body,height,service),materials.ervSpace);
      zone.position.set(left+body/2,height/2,depth+service/2+.04);
      zone.raycast=()=>{};access.add(zone);
      zone.add(new T.LineSegments(new T.EdgesGeometry(zone.geometry),materials.outline));
    }
    group=parent;
  }
  function foilWrap(){
    if(!photoMaps.has('scrim')){
      const tile=document.createElement('canvas');tile.width=tile.height=96;
      const c=tile.getContext('2d');
      c.fillStyle='#cccac6';c.fillRect(0,0,96,96);
      for(let i=0;i<96;i+=4){
        c.fillStyle='#aaa9a6';c.fillRect(0,i,96,1);c.fillRect(i,0,1,96);
        c.fillStyle='#f2f1ee';c.fillRect(0,i+1,96,1);c.fillRect(i+1,0,1,96);
      }
      const map=new T.CanvasTexture(tile);map.colorSpace=T.SRGBColorSpace;
      map.wrapS=map.wrapT=T.RepeatWrapping;
      photoMaps.set('scrim',map);
    }
    return photoMaps.get('scrim');
  }
  function utilityLine(points,radius,finish,bands=[],bandFinish='steel'){
    const curve=ductCurve(points);
    const segments=houseGeometry()?points.length*6:Math.max(points.length*8,Math.ceil(curve.getLength()*10));
    const mesh=new T.Mesh(new T.TubeGeometry(curve,segments,radius,radius>.14?14:8,false),materials[finish]);
    if(finish==='insulated'){
      const uv=mesh.geometry.attributes.uv,length=curve.getLength();
      for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*length,uv.getY(i)*Math.round(Math.PI*2*radius));
    }
    mesh.castShadow=radius>.08;mesh.receiveShadow=true;group.add(mesh);
    for(const t of bands){
      const p=curve.getPointAt(t),v=curve.getTangentAt(t).multiplyScalar(Math.min(.055,radius*.66));
      pipe(p.clone().sub(v).toArray(),p.add(v).toArray(),radius*1.09,bandFinish);
    }
    return mesh;
  }
  function returnPanel(bottom,top){
    const a=3.61,b=5.91,z=4.465;
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute([
      a,bottom,z,b,bottom,z,b,top,z,a,top,z,(a+b)/2,(bottom+top)/2,z+.083
    ],3));
    geometry.setIndex([0,1,4,1,2,4,2,3,4,3,0,4]);
    const face=geometry.toNonIndexed();geometry.dispose();face.computeVertexNormals();
    const panel=new T.Mesh(surfaceUV(face),materials.sheetMetal);
    panel.receiveShadow=true;group.add(panel);
  }
  function basementHeating(){
    const detail=!houseGeometry();
    materials.safetyYellow=materials.appliance.clone();
    materials.safetyYellow.color.set('#eacb45');
    materials.furnace=materials.steel.clone();
    materials.furnace.color.set('#878275');materials.furnace.metalness=.29;
    materials.foil=materials.steel.clone();
    materials.foil.color.set('#efefeb');materials.foil.roughness=.28;
    materials.insulated=materials.foil.clone();
    if(detail&&state.photos){
      materials.insulated.map=materials.insulated.bumpMap=foilWrap();
      materials.insulated.bumpScale=.003;
    }
    floorShade?.edge({x:4.46,z:2.33},{x:4.76,z:3.38},2.33);
    floorShade?.edge({x:tankX,z:tankZ},{x:tankX,z:tankZ+.01},2*tankBase);
    box(3.03,1.35,2.99,1.88,.12,'iron',.05);
    box(3.04,1.37,.46,1.84,2.66,'furnace',.17);
    box(3.5,1.37,2.5,1.84,4.92,'furnace',.17).name='Furnace cabinet';
    for(const y of [.18,2.83,5.05])box(3.46,1.34,2.58,1.9,.054,'steel',y);
    for(const y of [.26,1.51]){
      box(2.99,1.42,.056,1.74,1.21,'furnace',y);
      for(const z of [1.54,3.03])box(2.95,z,.05,.13,.09,'ovenGlass',y+.57);
    }
    box(2.939,1.89,.055,.82,.23,'ovenGlass',2.26);
    box(3.48,1.4,.025,.66,1.13,'safetyYellow',3.54);
    box(6.005,1.78,.024,.48,.21,'files',4.41);
    box(6.005,2.73,.024,.35,.26,'safetyYellow',3.24);
    for(const y of [.55,1.99])box(6.003,1.67,.022,1.17,.045,'steel',y);
    box(3.61,1.44,2.28,1.7,1.59,'sheetMetal',5.09);
    box(3.55,1.39,2.4,1.81,.15,'ovenGlass',5.26);
    for(const y of [5.1,5.42,5.75,6.54])box(3.56,1.41,2.38,1.77,.085,'foil',y);
    const boot=new T.Shape();
    boot.moveTo(-3.21,.14);boot.lineTo(-3.63,.14);boot.quadraticCurveTo(-4.46,.14,-4.46,.96);
    boot.lineTo(-4.46,1.33);boot.lineTo(-3.36,1.33);boot.lineTo(-3.36,1.12);boot.lineTo(-3.21,1.12);boot.closePath();
    const lower=new T.Mesh(new T.ExtrudeGeometry(boot,{depth:2.3,bevelEnabled:false,curveSegments:12}),materials.sheetMetal);
    lower.rotation.y=Math.PI/2;lower.position.x=3.61;lower.castShadow=lower.receiveShadow=true;group.add(lower);
    const flange=trunkBottom-.055;
    box(3.61,3.36,2.30,1.10,flange-1.33,'sheetMetal',1.33).name='Return drop';
    box(3.59,3.335,2.34,1.15,.16,'ovenGlass',1.35);
    for(const h of [1.22,1.53,3.04,5.26,6.46])box(3.586,3.335,2.35,1.16,.115,'foil',h);
    for(const [lo,hi] of [[1.64,3.04],[3.15,5.26],[5.37,6.46]])returnPanel(lo,hi);
    box(3.57,3.32,2.38,1.2,.055,'steel',flange);
    box(5.913,3.59,.021,.65,.49,'files',4.02);
    if(detail){
      box(5.934,3.63,.01,.57,.04,'tankBlue',4.42);
      for(let i=0;i<6;i++)box(5.934,3.63,.01,.57,.009,'steel',4.09+i*.051);
    }
    for(const [x,z,y] of [[3.13,2.71,5.18],[3.38,1.64,5.78]]){
      utilityLine([[x,2.82,z],[x,y,z],[x,y,1.04],[6.49,y,1.04],[6.49,y,0]],.092,'appliance',[.1,.31,.52,.85,.95],'appliance');
    }
    utilityLine([[2.03,.04,.87],[2.03,2.44,.87],[2.03,2.44,.43],[7.1,2.44,.43]],.14,'appliance',[.03,.16,.23,.37,.57,.88],'appliance');
    pipe([.21,.95,.87],[2.03,.95,.87],.14,'appliance');
    cylinder(2.03,.87,.163,.46,'appliance',.72);
    for(const [x,r,key] of [[6.16,.089,'ovenGlass'],[6.28,.025,'copper']]){
      utilityLine([[6,3.02,3.02],[x,3.02,3.02],[x,3.31,3.02],[x,6.42,1.99],[x,7.66,1.99],[x,7.66,3.26]],r,key,[.15,.56,.81],'iron');
    }
    pipe([5.72,.42,.61],[5.72,7.83,.61],.038,'iron');
    box(5.68,.55,.09,.14,.16,'brass',2.72);
    box(5.62,.49,.29,.04,.055,'safetyYellow',2.83);
    cylinder(tankX,tankZ,tankBase,.13,'iron',.05);
    cylinder(tankX,tankZ,.96,4.76,'appliance',.18);
    for(const h of [.19,4.89])cylinder(tankX,tankZ,.98,.12,'tankBlue',h);
    cylinder(tankX,tankZ,.984,.075,'tankBlue',.34);
    box(7.35,2.47,.68,.135,.84,'files',1.28);
    box(7.37,2.61,.28,.01,.42,'safetyYellow',1.67);
    for(let i=0;i<6;i++)box(7.7,2.61,.30,.01,.018,'steel',1.77+i*.054);
    for(const h of [1.4,1.58])box(7.39,2.61,.602,.01,.046,'entryRed',h);
    box(7.44,2.51,.5,.17,.35,'steel',.65);
    pipe([7.56,.81,2.66],[7.56,.81,2.75],.075,'ovenGlass');
    box(7.48,2.49,.42,.19,.31,'tankBlue',.27);
    pipe([8.43,4.26,1.97],[8.68,4.26,2.08],.115,'ovenGlass');
    box(8.62,2.07,.03,.2,.39,'safetyYellow',3.88);
    for(const x of [tankX-.25,tankX+.25])cylinder(x,tankZ,.023,.13,'steel',5.01);
    const hood=new T.Mesh(new T.CylinderGeometry(.17,.33,.14,24),materials.steel);
    hood.position.set(tankX,5.19,tankZ);group.add(hood);
    for(const x of [7.11,8.23]){
      cylinder(x,1.56,.076,.14,'brass',4.99);
      utilityLine([[x,5.09,1.56],[x+.07,5.44,1.56],[x,5.91,1.56]],.044,'foil',[.09,.92],'brass');
      utilityLine([[x,5.91,1.56],[x,6.31,1.56],[x,6.31,.43],[x,7.88,.43]],.042,'copper',[.04,.41,.79],'brass');
    }
    box(8.18,.56,.1,.48,.06,'tankBlue',6.39);
    pipe([6.53,.74,2.07],[6.53,7.93,2.07],.036,'iron');
    utilityLine([[6.53,.74,2.07],[6.76,.52,2.39],[7.12,.48,2.64],[7.37,.78,2.67],[7.5,.78,2.67]],.038,'safetyYellow');
    utilityLine([[tankX,5.22,tankZ],[tankX,5.56,tankZ],[7.38,6.03,.57],[6.87,6.03,.56],[4.52,6.18,.47],[4.52,6.18,.08]],.16,'steel',[.11,.23,.42,.69],'foil');
    if(!detail)return;
    const [dx,dz]=[2.39,6.48];
    floorShade?.edge({x:3.47,z:5.45},{x:3.69,z:5.45},.84);
    for(const z of [2.99,6.4])floorShade?.edge({x:.28,z},{x:1.64,z},.073);
    cylinder(dx,dz,.225,.016,'brass',.041).name='Floor drain';
    cylinder(dx,dz,.188,.013,'furnace',.058);
    for(const radius of [.069,.138])for(let i=0;i<radius*88;i++){
      const a=i*Math.PI*2/Math.ceil(radius*88);
      cylinder(dx+Math.cos(a)*radius,dz+Math.sin(a)*radius,.024,.004,'iron',.071);
    }
    utilityLine([[6,3.04,2.97],[6.13,3.04,2.97],[6.13,2.39,2.97]],.049,'appliance',[.28,.9],'appliance');
    utilityLine([[6.13,2.39,2.97],[6.17,.68,4.03],[6.13,.08,4.68],[4.54,.077,4.76],[3.06,.077,4.89],[dx,.077,dz]],.031,'files');
    arrange(3.58,5.45,-.08,()=>{
      fabric(0,0,1.04,.88,1.38,'appliance',.055,.066);
      box(-.434,.427,.868,.018,1,'files',.23);
      for(let i=0;i<13;i++)box(-.409,.448,.818,.014,.024,'steel',.4+i*.06);
      cylinder(0,0,.367,.028,'files',1.43);
      for(let i=0;i<9;i++){
        const angle=Math.PI*i/9;
        box(-.344,-.012,.688,.024,.017,'appliance',1.46+i*.0005).rotation.y=angle;
      }
      utilityLine([[-.53,.96,0],[-.53,1.62,0],[-.46,1.7,0],[.46,1.7,0],[.53,1.62,0],[.53,.96,0]],.037,'appliance');
    }).name='Dehumidifier';
    utilityLine([[3.46,.29,5.91],[3.46,.085,6.36],[3,.085,6.85],[dx,.09,dz]],.024,'steel');
  }
  function basementBench(){
    materials.benchBoard=materials.pegboard.clone();
    if(state.photos)materials.benchBoard.color.set('#c58c56');
    if(!state.erv.show)arrange(0,0,0,()=>{
      for(const z of [1.68,2.85])box(.26,z,.93,.075,5.36,'shopGreen',.045);
      for(let i=0;i<7;i++)box(.26,1.755,.94,1.095,.065,'shopGreen',.12+i*.86);
    }).name='Green shelf';
    arrange(0,0,0,()=>{
      for(const z of [2.95,6.36])box(.27,z,1.38,.077,2.56,'shopGreen',.045);
      box(.26,2.92,1.55,3.55,.102,'joist',2.605);
    }).name='Green workbench';
    const rack=state.erv.show?4.09:2.92;
    box(.27,rack+.04,.098,6.37-rack,2.65,'benchBoard',2.707);
    for(const z of [rack,6.39])box(.26,z,.76,.075,2.59,'joist',2.71);
    box(.26,rack,.78,6.47-rack,.072,'joist',5.3);
    box(.255,7.62,.091,2.41,2.09,'benchBoard',3.05);
    box(.27,7.58,1,2.58,1.92,'paintWhite',5.13);
    if(houseGeometry())return;
    box(.85,rack+.075,.19,.105,.32,'steel',4.45);
    utilityLine([[.94,4.6,rack+.18],[1.31,4.58,rack+.28],[1.89,3.03,rack+.5],[1.93,.074,rack+.65],[2.44,.074,4.87],[3.1,.14,5.18]],.014,'appliance');
    const flexX=state.erv.show?1.32:.95;
    utilityLine([[.22,2.63,7.01],[.95,2.63,7.01],[.95,5.24,7.01],[flexX,5.98,6],[flexX,5.98,2.31],[3.63,5.98,2.31]],
      .392,'insulated',[.09,.2,.32,.43,.56,.7,.81,.92]);
    utilityLine([[.2,2.19,1.29],[.91,2.8,1.29],[2.82,6.62,1.29],[3.6,7.09,1.29]],
      .358,'insulated',[.08,.24,.41,.58,.76,.91],'furnace');
  }
  function mechanicalCeiling(){
    const parent=group;
    group=overheadGroup();group.userData.crossTrunks=true;
    box(3.45,.59,10.74,.79,.75,'sheetMetal',trunkBottom);
    for(const x of [5.64,8.8,11.96])box(x,.575,.065,.82,.78,'steel',trunkBottom-.015);
    box(3.56,1.38,2.4,1.8,.75,'sheetMetal',trunkBottom);
    group=parent;group=overheadGroup();group.userData.trunks=true;
    box(.28,3.18,10.14,returnFace-3.18,.75,'sheetMetal',trunkBottom).name='Overhead return';
    for(const x of [.96,3.29,5.74,8.13,10.32])box(x,3.17,.049,1.52,.78,'steel',trunkBottom-.015);
    group=parent;group=overheadGroup();
    for(let i=0;i<11;i++){
      const x=.45+i*1.31;
      box(x,.23,.13,12.68,.52,'joist',7.51);
      if(i<10)for(const a of [-1,1]){
        const brace=box(x+.05,5.53+a*.06,1.34,.096,.083,'joist',7.735);
        brace.rotation.z=.33*a;
      }
    }
    for(const z of [5.13,8.77]){
      pipe([.22,7.42,z],[14.34,7.42,z],.034,'steel');
      for(const x of [1.82,4.44,8.37,12.3])box(x-.055,z-.056,.11,.11,.15,'steel',7.365);
    }
    for(const [x,r,c] of [[6.16,.066,'ovenGlass'],[6.28,.017,'copper']]){
      const y=7.2+r*2;
      utilityLine([[x,7.66,3.26],[x,7.66,4.82],[5.61,y+.1,4.97],[4.9,y-.14,4.97],[3.21,y,4.97],[1.54,y-.22,4.97],[.2,y,4.97]],r,c,[.29,.58,.86]);
    }
    group=parent;
  }
  function powerEquipment(place){
    const panel=place==='panel',shed=place==='shed';
    const ceiling=placement.bonus[1]-.96;
    if(state.solar&&state.inverterLocation===place){
      const hybrid=state.solarInverter==='hybrid';
      const [w,h,d]=hybrid?[20.5/12,29.5/12,11.2/12]:[1.13,1.65,.6];
      const top=panel?5.75:4.42,y=top-h;
      const inverter=arrange(panel?18.15:31.65,panel?.24:15.996,0,()=>{
        box(-w*.42,0,w*.84,.18,h-.18,'steel',y+.09);
        fabric(0,(d+.12)/2,w,d-.12,h,hybrid?'ovenGlass':'appliance',y,.12);
        fabric(0,d,w*.59,.062,.32,hybrid?'steel':'ovenGlass',top-.6,.03);
        box(-.21,d+.033,.42,.012,.16,'powderBlue',top-.51);
        for(const dx of [-.2,.2])pipe([dx,top-.02,.26],[dx,panel?7.84:ceiling,.26],.035,'steel');
        for(let i=0;i<4;i++)box(-.33,d-.002,.66,.009,.018,hybrid?'steel':'ovenGlass',y+.23+i*.058);
      });
      inverter.name='Solar inverter';
      inverter.userData.type=state.solarInverter;
    }
    if(state.batteryLocation!==place||state.backupBattery==='existing')return;
    const eg4=state.backupBattery==='eg4';
    const [w,h,d]=(eg4?[18.1,34.1,10.4]:[21.7,38.6,7.4]).map(n=>n/12);
    const base=(shed?-.12:garageFloor)+1.5;
    materials.batteryStatus=new T.MeshStandardMaterial({color:'#6af1c3',emissive:'#19aa79'});
    const centers=(shed?shedBatteries:garageBatteries)(state.backupBattery);
    for(const offset of centers){
      const battery=arrange(shed?46.5:offset,shed?offset:15.996,shed?Math.PI/2:0,()=>{
        box(-w*.42,0,w*.84,.08,h-.38,'steel',base+.19);
        fabric(0,.17,w-.08,.24,h-.09,'ovenGlass',base+.045,.09);
        fabric(0,(d+.21)/2,w,d-.21,h,'appliance',base,.13);
        const y=base+h-.54;
        fabric(0,d,.63,.054,eg4?.39:.137,'ovenGlass',y,.024);
        if(eg4)box(-.217,d+.028,.434,.008,.165,'steel',y+.154);
        for(let i=0;i<4;i++)box(-.205+i*.108,d+.029,.088,.01,.046,'batteryStatus',y+.047);
        for(let i=0;i<5;i++)box(-.31,d-.004,.62,.01,.015,'ovenGlass',base+.22+i*.055);
        const top=base+h;
        pipe([0,top-.02,.3],[0,shed?6.88:offset>40?4.87:ceiling,.3],.043,'steel');
        cylinder(0,.3,.079,.095,'ovenGlass',top);
      });
      battery.name='Backup battery';
    }
  }
  function basementDetails(){
    const parent=group;
    const divider=(885-266)/42.7,back=(601-39)/42.7-.24;
    const face=divider-.16,bench=divider+.16;
    box(10.28,.32,2.46,back-.32,.008,'floorStripe',FINISHED_FLOOR);
    box(12.74,.32,2.35,2.36,.008,'floorStripe',FINISHED_FLOOR);
    cylinder(13.34,9.65,.23,.014,'brass',.045);
    cylinder(13.34,9.65,.18,.014,'steel',.06);
    basementHeating();
    basementBench();
    if(state.erv.show)ervPreview();
    arrange(0,0,0,()=>{
      for(const x of [8.95,10.04,11.13])box(x,.39,.08,1.87,3.16,'wood',.06);
      for(const y of [.08,1.08,2.08,3.15])box(8.95,.39,2.26,1.87,.08,'wood',y);
      box(8.95,.32,2.26,.07,3.16,'wood',.06);
    }).name='Wood cubbies';
    const mural=[
      ['#743452',[[10.97,.05],[11.96,.05],[11.96,1.62],[10.97,1.17]]],
      ['#365c4a',[[10.96,1.25],[11.72,4.27],[13.85,3.32],[11.95,1.4],[11.56,1.6],[12.88,3.12],[12.06,3.5],[11.51,1.65]]],
      ['#686772',[[11.46,4.24],[12.98,5.55],[12.98,1.23],[12.58,2.04],[12.58,4.43],[11.85,3.61]]],
      ['#bf8fa0',[[11.12,5.65],[11.64,6.06],[12.32,5.73],[12.49,5.1],[11.82,4.59],[11.22,4.9]]],
      ['#487287',[[11.07,5.67],[11.24,6.17],[12.17,6.18],[12.46,5.54],[11.59,5.92]]],
      ['#f1dec0',[[11.19,5.22],[11.56,5.43],[12.14,5.32],[12.39,5.07],[11.72,4.95]]]
    ];
    if(state.photos)mural.forEach(([color,points],index)=>{
      const name='paint'+index;
      materials[name]=new T.MeshStandardMaterial({color,roughness:.96});
      const shape=new T.Shape();
      points.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();
      const panel=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.002,bevelEnabled:false}),materials[name]);
      panel.position.z=.24+.003*index;panel.receiveShadow=true;group.add(panel);
    });
    for(const [z,finish] of [[2.91,'redBoard'],[5.37,'yellowBoard']]){
      box(face-.09,z,.09,2.46,3.79,finish,3.31);
      for(let j=0;j<5;j++){
        const hookZ=z+.29+j*.46,hookY=4.26+(j%3)*.71;
        box(face-.32,hookZ,.24,.035,.04,'iron',hookY);
        box(face-.32,hookZ,.032,.035,.065,'iron',hookY+.04);
      }
    }
    for(const y of [3.23,7.1])box(face-.13,2.88,.13,4.99,.075,'darkTrim',y);
    for(const z of [8.37,10.26,12.29])box(face-.06,z,.06,.07,6.68,'steel',.59);
    for(const y of [1.75,2.66,3.54,5.52,6.41,7.26])box(face-.94,8.03,.94,4.62,.073,'joist',y);
    for(const x of [12.98,14.01])for(const z of [5.05,7.31]){
      cylinder(x,z,.04,2.78,'steel',.27);
      const wheel=cylinder(x,z,.15,.085,'iron',0);
      wheel.rotation.z=Math.PI/2;wheel.position.y=.20;
    }
    for(const y of [.61,1.39,2.16,2.93])box(12.92,5,1.15,2.37,.065,y>2.9?'steel':'wood',y);
    const deskZ=back-2.18;
    box(bench,deskZ,5.94,2.17,.15,'worktop',2.59);
    box(bench,5.43,1.96,deskZ-5.43,.15,'worktop',2.59);
    box(bench,4.24,1.96,1.19,.15,'appliance',2.59);
    box(bench,4.27,1.78,1.24,2.55,'shopGreen',.04);
    box(bench,back-.17,5.87,.16,2.58,'shopGreen',.04);
    box(bench,deskZ+.07,5.87,.14,.28,'shopGreen',2.31);
    box(18.86,deskZ+.06,1.60,2.05,2.5,'shopGreen',.05);
    for(let i=0;i<3;i++){
      const y=.18+i*.78;
      box(18.92,deskZ-.014,1.48,.095,.72,'shopGreen',y);
      pipe([19.66,y+.38,deskZ-.024],[19.66,y+.38,deskZ-.142],.057,'shopGreen');
    }
    box(20.65,back-2.07,1.43,2.07,5.04,'files',.04);
    for(let i=0;i<5;i++){
      const y=.15+i*.968;
      box(20.72,back-2.12,1.29,.055,.92,'files',y);
      box(21.1,back-2.15,.53,.045,.18,'steel',y+.56);
      box(21.16,back-2.174,.41,.04,.068,'iron',y+.565);
    }
    for(const h of [5.86,6.66,7.49])box(bench,back-.94,5.96,.94,.087,'paintWhite',h);
    for(const x of [bench,20.51])box(x,back-.93,.085,.92,2.32,'paintWhite',5.25);
    for(const z of [5.93,8.27,10.31]){
      box(bench,z,.06,.09,3.15,'steel',3.52);
      for(const h of [4.08,5.32,6.53])box(bench,z,.73,.08,.057,'paintWhite',h-.057);
    }
    for(const h of [4.08,5.32,6.53])box(bench,5.81,.88,4.73,.076,'joist',h);
    stripLight(15,back-1.02,5.23,true,5.22);
    const wallGroup=houseGeometry()?parent:cutFaces.find(w=>w.level==='basement'&&w.z1===39&&w.z2===39).full;
    if(state.erv.show&&!openingView){
      ervHoods=new T.Group();wallGroup.add(ervHoods);group=ervHoods;
      ervHood(1,windowIntake,'steel');
      ervHood(4,rearExhaust,'steel');
    }
    group=new T.Group();group.name='Electrical panel';wallGroup.add(group);
    group.position.set(20.07,2.96,.24);
    group.rotation.y=Math.PI/2;
    box(-.32,0,.33,1.32,2.86,'steel');
    box(-.345,.08,.025,1.16,2.7,'iron',.08);
    box(-.36,.103,.015,1.114,2.654,'steel',.103);
    box(-.382,.98,.022,.12,.29,'ovenGlass',1.22);
    box(-.407,1.015,.025,.052,.17,'steel',1.27);
    for(const y of [.38,2.23])pipe([-.36,y,.086],[-.36,y+.24,.086],.027,'steel');
    box(-.367,.43,.007,.46,.13,'paintWhite',2.37);
    for(const offset of [.28,.97])pipe([-.1,2.86,offset],[-.1,4.26,offset],.044,'steel');
    pipe([-.1,4.26,.28],[-.1,4.26,1.95],.033,'steel');
    group=wallGroup;
    powerEquipment('panel');
    group=houseGeometry()?parent:cutFaces.find(w=>w.level==='basement'&&w.x1===1220).full;
    for(const z of [3.67,5.44])box(22.035,z,.092,.17,3.73,'paintWhite',2.5);
    pipe([22.02,7.22,.34],[22.02,7.22,12.81],.033,'steel');
    pipe([22.02,7.22,4.38],[22.02,5.21,4.38],.038,'steel');
    box(21.956,4.24,.13,.29,.43,'files',4.92);
    for(const h of [5.04,5.21])pipe([21.935,h,4.39],[21.954,h,4.39],.061,'iron');
    group=parent;
    if(!houseGeometry()){
      mechanicalCeiling();
      group=overheadGroup();
      stripLight(6.06,7.92,4.06,true,7.31);
      stripLight(12.01,4.85,4.12,false,7.33);
      cylinder(18.3,6.79,.16,.13,'appliance',7.71);
      cylinder(18.3,6.79,.088,.26,'lightTube',7.45);
      group=overheadGroup(true);
      box(.15,.14,14.37,12.92,.08,'darkTrim',8.04);
      box(14.52,.14,7.64,12.92,.08,'ceiling',7.84);
      for(let x=14.7;x<22;x+=2)box(x,.14,.016,12.92,.012,'files',7.83);
      for(let z=.24;z<13;z+=2)box(14.52,z,7.64,.016,.012,'files',7.83);
      box(.12,13,3.92,3.52,.09,'paintWhite',8.04);
      for(const [x,z,power] of [[7.52,6.41,34],[11.73,4.56,26],[18.3,6.79,28],[17.82,11.23,4]]){
        const light=new T.PointLight(0xfffafa,power,14,2);
        light.position.set(x,z>11?5:6.98,z);group.add(light);
      }
    }
    group=parent;
  }
  function currentRoom(id){
    const parent=group;
    group=new T.Group();group.userData.roomId=id;parent.add(group);
    const overhead=(ceiling,make)=>{
      const owner=group;group=overheadGroup(ceiling);make(group);group=owner;
    };
    furnishCurrentRoom(id,{T,box,pipe,cylinder,fabric,materials,arrange,floorShade,overhead,state,placement,garageZ,garageFloor});
    if(id==='garage')powerEquipment('garage');
    if(id==='entry'&&!houseGeometry())cutFaces.find(w=>w.stairPartition).full.attach(group.getObjectByName('Entry coat storage'));
    if(id==='laundry'){
      const sideUpper=parent.children.find(o=>o.userData.fixtureRoom==='laundry'&&o.userData.fixture?.type==='upper'&&o.userData.fixture.angle===-90);
      sideUpper?.attach(group.getObjectByName('Laundry corner shelves'));
    }
    group=parent;
  }
  function familyDetails(){
    const parent=group;
    currentRoom('family-room');
    if(!houseGeometry())group=cutFaces.find(w=>w.level==='family'&&w.z1===35&&w.z2===35).full;
    const left=(571-376)/30.1,right=(875-376)/30.1;
    for(const edge of [left-.34,right-.71]){
      box(edge,.71,1.06,.46,.029,'iron',.045);
    }
    if(!houseGeometry())group=cutFaces.find(w=>w.level==='family'&&w.shared).full;
    box(4.12,12.73,1.67,.084,.5,'files',.075);
    for(let i=0;i<12;i++)box(4.18+i*.13,12.71,.078,.04,.41,'steel',.11);
    if(!houseGeometry()){
      group=overheadGroup(true);
      const end=Math.max(...roomFor('family','connections').poly.map(([,z])=>z));
      const lid=connectedOutline.family.map(([x,z])=>[x,z===537?end:z]);
      slab(lid,'ceiling',.075,CEILING_HEIGHT+FINISHED_FLOOR).castShadow=false;
      const [width,depth]=xy(495,end),drop=placement.family[1]-placement.main[1];
      box(0,depth-.15,width,.15,drop,'paintWhite',CEILING_HEIGHT+FINISHED_FLOOR-drop);
      cylinder(17.85,5.36,.215,.11,'appliance',7.93);
      for(const x of [5.2,16.7]){
        const light=new T.PointLight(0xfff5e5,36,18,2);light.position.set(x,6.84,6.9);group.add(light);
      }
      group=parent;
    }
  }
  const bonusWindowHead=bonusRoof.height((603-44)/65.3)-.22;
  function pitchBonusTop(m){
    const geo=m.geometry;
    m.updateMatrix();geo.applyMatrix4(m.matrix);
    m.position.set(0,0,0);m.rotation.set(0,0,0);
    const p=geo.attributes.position;
    for(let i=0;i<p.count;i++){
      const y=p.getY(i),z=p.getZ(i);
      if(y>=FINISHED_FLOOR+CEILING_HEIGHT-.04)p.setXYZ(i,p.getX(i),y-CEILING_HEIGHT+bonusRoof.height(z),z);
    }
    geo.computeVertexNormals();
    return m;
  }
  function bonusDetails(){
    const parent=group;
    if(state.sauna)boxSauna({box,arrange,materials,floorShade,base:FINISHED_FLOOR});
    if(!houseGeometry()){
      group=overheadGroup(true);
      const outline=plans.bonus.outline.filter(([,z])=>z!==483);
      const ceiling=pitchBonusTop(slab(outline,'ceiling',.08,CEILING_HEIGHT+FINISHED_FLOOR));
      ceiling.name='Bonus sloped ceiling';ceiling.castShadow=false;
      group=parent;
    }
    if(!houseGeometry())group=cutFaces.find(w=>w.level==='bonus'&&w.shared).full;
    pitchBonusTop(box((910-44)/65.3,-.03,235/65.3,.31,2.25,'paintWhite',5.79));
    if(state.bonusLayout==='studio'){
      group=parent;
      const edge=(910-44)/65.3, end=bonusStairTop-garageZ;
      furnishStudio({T,box,pipe,cylinder,fabric,materials,state,edge,floorShade,arrange});
      box(edge-.38,.22,.38,end-.22,3.39,'paintWhite',FINISHED_FLOOR).name='Stair half wall';
      box(edge-.415,.21,.45,end-.175,.11,'wood',FINISHED_FLOOR+3.39);
      const start=bonusStairNorth-garageZ;
      pipe([edge+.21,1.32,start],[edge+.21,3.01,end-.12],.061,'wood').name='Stair handrail';
      for(const t of [.07,.93]){
        const z=start+(end-.12-start)*t, y=1.32+1.69*t;
        pipe([edge,y-.11,z],[edge+.21,y-.11,z],.026,'iron');
        pipe([edge+.21,y-.11,z],[edge+.21,y,z],.026,'iron');
      }
      if(!houseGeometry()){
        group=overheadGroup();
        group.userData.studio=true;
        studioLights({T,box,materials,state,room:parent});
        group=parent;
      }
      return;
    }
    for(const x of [4.62,9.7]){
      box(x-.91,.29,1.82,.095,.09,'steel',5.85);
      for(const dx of [-.72,.72])pipe([x+dx,5.9,.3],[x+dx,5.9,.64],.098,'lightTube');
    }
    group=parent;
    if(!houseGeometry()){
      group=overheadGroup();
      for(const x of [6.56,7.43]){
        stripLight(x,1.35,4.2,false,6.48);
        for(const z of [1.48,5.42])cylinder(x+.27,z,.018,bonusRoof.height(z)+FINISHED_FLOOR-6.58,'steel',6.58);
      }
      group=parent;
      group=overheadGroup(true);
      for(const x of [5.56,13.2]){
        const light=new T.PointLight(0xf6faff,28,14,2);light.position.set(x,6.19,3.42);group.add(light);
      }
      group=parent;
    }
  }
  function bonusFlight(link,flight){
    const parent=group;
    group=flight;
    const width=link.width,landing=link.a[2]-garageZ,run=link.b[2]-link.a[2];
    const rise=link.b[1]-link.a[1],tread=run/link.steps,step=rise/link.steps;
    const h=FINISHED_FLOOR,left=-width/2,right=width/2;
    flight.position.set(stairCenter-familyX,0,garageZ-familyZ);
    flight.userData.roomId=bonusAccess.id;
    box(left,0,width,landing,.23,'carpet',h-.23).userData.part='lower-landing';
    for(let i=0;i<link.steps;i++){
      const z=landing+i*tread,top=h+(i+1)*step;
      box(left,z,width,tread,top-h,'carpet',h).userData.part='bonus-step';
      box(left,z-.048,width,.048,.078,'carpet',top-.078);
      box(left,z-.044,width,.064,.026,'darkTrim',top-.106);
    }
    for(const side of [-1,1]){
      const x=side*(width/2+.035),length=landing+run;
      box(x-.065,.11,.13,length-.11,rise-FLOOR_SKIN,'paintWhite',h);
      if(state.bonusLayout==='studio')continue;
      box(x-.102,.19,.204,length-.19,.065,'woodTrim',h+rise);
      for(const z of [.28,length-.06]){
        box(x-.07,z-.07,.14,.14,2.84,'iron',h+rise);
        cylinder(x,z,.106,.066,'iron',h+rise+2.83);
      }
      for(const y of [.13,2.72])box(x-.055,.28,.11,length-.35,.09,'iron',h+rise+y);
      for(let i=1;i<16;i++){
        const z=.28+(length-.34)*i/16;
        const spindle=box(x-.028,z-.028,.056,.056,2.56,'iron',h+rise+.2);
        const geo=new T.BoxGeometry(.068,2.56,.045,1,20,1),points=geo.attributes.position;
        for(let j=0;j<points.count;j++){
          const angle=points.getY(j)*4.1,px=points.getX(j),pz=points.getZ(j);
          points.setXYZ(j,px*Math.cos(angle)-pz*Math.sin(angle),points.getY(j),px*Math.sin(angle)+pz*Math.cos(angle));
        }
        geo.computeVertexNormals();spindle.geometry.dispose();spindle.geometry=geo;
      }
    }
    group=parent;
  }
  function stairFlight(link,host=link.from){
    const origin=new T.Vector3(...placement[host]),a=new T.Vector3(...link.a),b=new T.Vector3(...link.b);a.y+=FINISHED_FLOOR;b.y+=FINISHED_FLOOR;
    const run=Math.hypot(b.x-a.x,b.z-a.z),rise=b.y-a.y;
    const flight=new T.Group();flight.userData.stairLink=link.id;flight.userData.endpoints=[a.toArray(),b.toArray()];levelGroups.get(host).add(flight);stairGroups.push(flight);
    if(link.to==='bonus'){
      bonusFlight(link,flight);
      if(host==='bonus')flight.position.add(new T.Vector3(...placement.family).sub(origin));
      return;
    }
    flight.userData.roomId=host==='family'?'connections':host==='basement'?'basement-room':'entry';
    if(link===basementFlight){
      const parent=group;group=flight;
      flight.position.copy(a).sub(origin);
      const half=link.width/2,step=rise/link.steps,depth=run/(link.steps-1);
      for(let i=1;i<link.steps;i++){
        const top=i*step;
        box(-i*depth,-half,depth,link.width,top-.06,'concrete');
        box(-i*depth,-half,depth-.04,link.width,.06,'concrete',top-.06);
        box(-i*depth+depth-.04,-half,.075,link.width,.06,'steel',top-.06);
      }
      const covered=host==='main'||houseGeometry();
      const lip=covered?FLOOR_SKIN:0;
      box(-run-.04,-half,.04,link.width,step-lip,'concrete',rise-step);
      for(const sideZ of [-half-.1,half]){
        const height=host==='basement'&&sideZ<0?rise+2.85:rise-lip;
        box(-run,sideZ+(sideZ<0?-.005:.005),run,.1,height,'paintWarm');
      }
      pipe([0,2.6,-half+.12],[-run,rise+2.6,-half+.12],.055,'woodTrim');
      for(const t of [.1,.5,.9])pipe([-run*t,2.6+t*rise,-half],[-run*t,2.6+t*rise,-half+.12],.035,'steel');
      if(host==='main'){
        const length=stairBayEnd-a.x;
        const back=garageZ-a.z;
        box(0,back,length,half-back,.15,'concrete',-.15);
        box(length,back,.15,half-back,rise,'paintWarm');
        box(0,half+.005,length,.1,rise-lip,'paintWarm');
        box(0,back,length,.02,rise,'cap');
      }else if(!houseGeometry()){
        const main=plans.main,entry=roomFor('main','entry').poly;
        const wallX=(entry[0][0]-main.origin[0])/main.scale[0]-a.x;
        group=overheadGroup(true);
        const edge=half+.005,top=rise+CEILING_HEIGHT;
        box(wallX,-edge,-run-wallX,2*edge,.1,'entry',rise-.1);
        box(wallX,-edge,.15,2*edge,CEILING_HEIGHT,'paintWarm',rise);
        box(wallX,edge,-wallX,.1,CEILING_HEIGHT,'paintWarm',rise);
        box(wallX,-edge-.1,-run-wallX,.1,CEILING_HEIGHT,'paintWarm',rise);
        box(-run,-edge-.1,run,.1,CEILING_HEIGHT-2.85,'paintWarm',rise+2.85);
        box(-.1,-edge,.1,2*edge,top-CEILING_HEIGHT+FINISHED_FLOOR,'paintWarm',CEILING_HEIGHT-FINISHED_FLOOR);
        box(wallX,-edge,-wallX,2*edge,.075,'ceiling',top).castShadow=false;
      }
      group=parent;
      return;
    }
    if(link.id==='main-family'){
      const parent=group;group=flight;
      flight.position.sub(origin);
      const w=link.width,x=b.x-w/2,z=a.z-w/2,rise=(b.y-a.y)/link.steps;
      const steps=link.steps-2,tread=(z-b.z)/steps;
      if(state.level==='main'){
        const thickness=FLOOR_ASSEMBLY+FINISHED_FLOOR;
        box(familyX,garageZ,stairBayEnd-familyX,b.z-garageZ,thickness,
          state.familyCarpet==='existing'?'carpet':'wool',b.y-thickness);
      }
      box(a.x,z,x-a.x,w,rise,'carpet',a.y);
      box(x,z,w,w,2*rise,'carpet',a.y);
      for(let i=0;i<steps;i++){
        const height=rise*(3+i),edge=z-(i+1)*tread;
        box(x,edge,w,tread,height,'carpet',a.y);
        box(x-.09,edge,.09,tread,height,'woodTrim',a.y);
        box(x-.12,edge,.15,tread+.055,.055,'wood',a.y+height-.04);
      }
      const railX=x-.02,top=a.y+3*rise+2.48;
      pipe([railX,top,z],[railX,b.y+2.48,b.z],.077,'woodTrim');
      for(let i=0;i<=steps*2;i++){
        const t=i/(steps*2),pz=z-t*(z-b.z),end=i===0||i===steps*2;
        const base=a.y+Math.min(link.steps,3+Math.floor(i/2))*rise;
        const h=top+t*(b.y+2.48-top)-base;
        cylinder(railX,pz,end?.097:.04,h,'woodTrim',base);
        for(const offset of [.2,h-.24])cylinder(railX,pz,end?.123:.058,.12,'wood',base+offset);
        if(end)cylinder(railX,pz,.134,.15,'woodTrim',base+h);
      }
      group=parent;
      return;
    }
    const parent=group;group=flight;
    const z=a.z-origin.z,edge=z+link.width/2,depth=run/link.steps;
    for(let i=1;i<=link.steps;i++){
      const height=rise*i/link.steps,x=-i*depth,side=z-link.width/2;
      box(x,side,depth,link.width,height-.06,'carpet',FINISHED_FLOOR);
      box(x,side,depth-.035,link.width,.06,'carpet',FINISHED_FLOOR+height-.06);
      box(x+depth-.035,side,.065,link.width,.06,'carpetEdge',FINISHED_FLOOR+height-.06);
    }
    const sides=(bottom,height)=>{
      for(const outer of [edge,z-link.width/2-.46]){
        box(-run,outer,run+.39,.46,height,'paintWhite',bottom);
      }
    };
    sides(FINISHED_FLOOR,rise-FINISHED_FLOOR);
    if(!houseGeometry()){
      group=overheadGroup(true);
      sides(rise,CEILING_HEIGHT+FINISHED_FLOOR);
      box(.16,edge+.46,.12,5,CEILING_HEIGHT-rise+FLOOR_ASSEMBLY,'paintWhite',rise-FLOOR_ASSEMBLY);
      box(.16,z-link.width/2-.84,.12,.39,CEILING_HEIGHT,'paintWhite',FINISHED_FLOOR);
      group=flight;
    }
    for(const side of [edge-.025,z-link.width/2-.025]){
      const skirt=box(-run,side,run,.05,.74,'darkTrim',rise/2+.04);
      skirt.geometry.applyMatrix4(new T.Matrix4().makeShear(-rise/run,0,0,0,0,0));
    }
    const rail=t=>[-run*t,2.91+rise*t,edge-.16];
    pipe(rail(.07),rail(.94),.058,'woodTrim').name='Bedroom stair handrail';
    for(const t of [.12,.52,.9]){
      const [x,y]=rail(t);
      pipe([x,y,edge-.16],[x,y,edge],.025,'brass');
    }
    group=parent;
  }
  function updateModelLabel(){
    if(state.outdoors){
      renderer.domElement.setAttribute('aria-label',outdoorSite.views[state.outdoors][0]+' rotatable 3D model');
      return;
    }
    const r=roomFor(state.level,state.room),name=state.level==='house'?'Whole house':plans[state.level].name;
    const showKitchen=state.level==='house'||(state.level==='main'&&(!r||r.id==='kitchen'));
    const layout=kitchenLayouts[state.layout];
    const showSuite=state.level==='bedrooms'&&(!r||r===suite||suite.rooms.includes(r.id));
    const proposal=suiteLayouts[state.suiteLayout];
    renderer.domElement.setAttribute('aria-label',(r?r.name:name)+' rotatable 3D model'+(showKitchen?' · '+layout.name:'')+(showSuite?' · '+proposal.name:'')+(state.erv.show&&!el('erv-tools').hidden?' · Broan ERV on the shelf wall facing the furnace':''));
  }
  function arrange(x,z,angle,make){
    const parent=group,part=new T.Group();
    group=part;part.position.set(x,0,z);part.rotation.y=angle;
    parent.add(part);make(part);group=parent;return part;
  }
  function fabric(x,z,w,d,h,mat,y,radius,pillow=false){
    const geo=new T.BoxGeometry(w,h,d,w<2?10:28,6,d<2?8:16);
    const p=geo.attributes.position,v=new T.Vector3(),nearest=new T.Vector3();
    const limit=new T.Vector3(w/2-radius,h/2-radius,d/2-radius),min=limit.clone().negate();
    for(let i=0;i<p.count;i++){
      v.fromBufferAttribute(p,i);
      nearest.copy(v).clamp(min,limit);
      v.sub(nearest).setLength(radius).add(nearest);
      if(pillow)v.y*=1+.72*(1-(v.x/(w/2))**2)*(1-(v.z/(d/2))**2);
      if(mat==='blanket')v.y+=.016*Math.sin(v.x*8+Math.sin(v.z*3))+.009*Math.cos(v.z*9-v.x*5);
      p.setXYZ(i,v.x,v.y,v.z);
    }
    geo.computeVertexNormals();
    const mesh=new T.Mesh(surfaceUV(geo,x,y,z),materials[mat]);
    mesh.position.set(x,y+h/2,z);mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);return mesh;
  }
  function addFurnitureMesh(f){
    const parent=group,g=new T.Group();group=g;g.userData.itemId=f.id;g.userData.roomId=f.room;
    if(state.photos){
      const contact=new T.Mesh(new T.PlaneGeometry(f.w+.55,f.d+.55),materials.contact);
      contact.rotation.x=-Math.PI/2;contact.position.y=FINISHED_FLOOR+.009;
      contact.raycast=()=>{};g.add(contact);
    }
    if(f.kind==='bed'){
      box(-f.w/2,-f.d/2,f.w,f.d,.5,'wood',.2);
      box(-f.w/2,-f.d/2,f.w,.15,3.1,'wood');
      fabric(0,0,f.w-.16,f.d-.20,.65,'linen',.72,.14);
      fabric(0,f.d*.18,f.w-.07,f.d*.625,.20,'blanket',1.35,.098);
      fabric(0,-f.d*.087,f.w-.08,.66,.12,state.photos?'fold':'blanket',1.53,.059);
      const count=f.w<4?1:2;
      for(let i=0;i<count;i++)fabric((i-(count-1)/2)*(f.w-.32)/count,-f.d*.34,(f.w-.56)/count,Math.min(1.52,f.d*.24),.28,'linen',1.44,.139,true);
    }else if(f.kind==='dresser'){
      const x=-f.w/2,z=-f.d/2,cols=f.w>=3.5?2:1,bay=f.w/cols;
      box(x+.06,z+.05,f.w-.12,f.d-.10,.20,'darkTrim');
      box(x,z,f.w,f.d,2.48,'wood',.20);box(x-.02,z-.02,f.w+.04,f.d+.04,.10,'woodTrim',2.68);
      for(let row=0;row<3;row++)for(let col=0;col<cols;col++){
        const left=x+col*bay,y=.26+row*.79;
        box(left+.045,f.d/2,bay-.09,.04,.73,'wood',y);
        box(left+bay*.35,f.d/2+.045,bay*.3,.065,.045,'iron',y+.46);
      }
    }else{
      box(-f.w/2,-f.d/2,f.w,f.d,1.8,'wood',.1);box(-f.w/2-.03,-f.d/2-.03,f.w+.06,f.d+.06,.1,'slabFinish',1.9);
      box(-f.w/2+.08,f.d/2+.01,f.w-.16,.025,.035,'cap',1.03);box(-.12,f.d/2+.03,.24,.06,.07,'cap',1.42);
    }
    const height=f.kind==='bed'?1.6:f.kind==='dresser'?2.8:2.1;
    const outline=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(f.w+.08,height,f.d+.08)),materials.outline);outline.position.y=height/2;outline.userData.outline=true;g.add(outline);
    g.position.set(f.x,0,f.z);g.rotation.y=f.angle*Math.PI/180;
    group=parent;levelGroups.get('bedrooms').add(g);itemGroups.set(f.id,g);
  }
  function batchHouse(){
    modelRoot.updateMatrixWorld(true);
    const groups=[...levelGroups];
    if(yard)groups.push(['outdoors',yard]);
    for(const [level,g]of groups){
      const originals=[...g.children],bags=new Map(),inverse=g.matrixWorld.clone().invert(),proxies=[];
      for(const source of originals)source.traverse(m=>{
        if(!m.isMesh||!m.geometry.attributes.normal)return;
        const {geometry,material}=m;
        if(!bags.has(material))bags.set(material,{parts:[],vertices:0,indices:0});
        const bag=bags.get(material),count=geometry.attributes.position.count;
        bag.parts.push(m);bag.vertices+=count;bag.indices+=geometry.index?.count??count;
      });
      const transform=new T.Matrix4(),normalMatrix=new T.Matrix3();
      for(const [material,{parts,vertices,indices}]of bags){
        const p=new Float32Array(vertices*3),n=new Float32Array(vertices*3),uv=new Float32Array(vertices*2);
        const index=vertices<65535?new Uint16Array(indices):new Uint32Array(indices);
        let base=0,offset=0;
        for(const m of parts){
          const {attributes,index:faces}=m.geometry;
          const count=attributes.position.count,start=base*3,end=(base+count)*3;
          transform.multiplyMatrices(inverse,m.matrixWorld);
          p.set(attributes.position.array,start);n.set(attributes.normal.array,start);
          if(attributes.uv)uv.set(attributes.uv.array,base*2);
          new T.BufferAttribute(p.subarray(start,end),3).applyMatrix4(transform);
          new T.BufferAttribute(n.subarray(start,end),3).applyNormalMatrix(normalMatrix.getNormalMatrix(transform));
          const flip=transform.determinant()<0,limit=faces?.count??count;
          for(let i=0;i<limit;i+=3){
            const a=flip?i+1:i,b=flip?i:i+1;
            index[offset++]=base+(faces?faces.array[a]:a);
            index[offset++]=base+(faces?faces.array[b]:b);
            index[offset++]=base+(faces?faces.array[i+2]:i+2);
          }
          base+=count;
        }
        const geo=new T.BufferGeometry();
        geo.setIndex(new T.BufferAttribute(index,1));
        geo.setAttribute('position',new T.BufferAttribute(p,3));
        geo.setAttribute('normal',new T.BufferAttribute(n,3));
        if(material===materials.siding&&placement[level])surfaceUV(geo,...placement[level]);
        else geo.setAttribute('uv',new T.BufferAttribute(uv,2));
        const mesh=new T.Mesh(geo,material);mesh.castShadow=!material.transparent;mesh.receiveShadow=true;mesh.userData.houseBatch=true;g.add(mesh);proxies.push(mesh);
      }
      houseBatches.set(level,{originals,proxies});
    }
  }
  function placeLabel(occupied,x,y,w,h,width,height,lastY=y){
    x=clamp(x,w/2+3,width-w/2-3);
    y=clamp(y,h/2+3,height-h/2-3);
    const nearby=occupied.filter(a=>Math.abs(x-a.x)<(a.w+w)/2+3);
    const fits=cy=>cy>=h/2+3&&cy<=height-h/2-3&&nearby.every(a=>Math.abs(cy-a.y)>=(a.h+h)/2+3);
    if(!fits(y)){
      const cost=cy=>Math.abs(cy-y)+.75*Math.abs(cy-lastY);
      const slots=nearby.flatMap(a=>[a.y-(a.h+h)/2-4,a.y+(a.h+h)/2+4]).filter(fits);
      if(slots.length)y=slots.sort((a,b)=>cost(a)-cost(b))[0];
    }
    occupied.push({x,y,w,h});
    return [x,y];
  }
  function drawDuctLabels(width,height,wide){
    const overlay=el('duct-labels'),{view,trace}=state.erv;
    overlay.replaceChildren();
    for(const v of Object.keys(ductViews))el('duct-'+v).setAttribute('aria-pressed',String(wide&&v===view&&(v!=='overview'||!trace)));
    const attic=state.level==='attic'&&!inside;
    if(!wide&&!attic)return;
    const compact=width<480,occupied=[];
    const leaders=document.createElementNS('http://www.w3.org/2000/svg','g');
    overlay.append(leaders);
    function project(a){
      const v=new T.Vector3(...a).project(camera);
      return [(v.x+1)*width/2,(1-v.y)*height/2];
    }
    function svg(tag,attrs){
      const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
      for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
      (tag==='rect'||tag==='text'?overlay:leaders).append(node);
      return node;
    }
    function tag(point,label,id,dx,dy){
      const [a,b]=project(point);
      if(a<0||a>width||b<0||b>height)return;
      const color=typeof id==='string'?id:id?'var(--viz-series-'+id+')':'var(--foreground)';
      const w=label.length*6.6+16,h=22;
      const [x,y]=placeLabel(occupied,a+dx,b+dy,w,h,width,height);
      svg('line',{x1:a,y1:b,x2:x,y2:y,stroke:'var(--background)','stroke-width':3.5});
      svg('line',{x1:a,y1:b,x2:x,y2:y,stroke:color,'stroke-width':1.6});
      svg('circle',{cx:a,cy:b,r:3.6,fill:color,stroke:'var(--background)','stroke-width':1.3});
      svg('rect',{x:x-w/2,y:y-h/2,width:w,height:h,rx:6,fill:'var(--background)',stroke:color,'stroke-width':attic?.75:1.4});
      svg('text',{x,y,'text-anchor':'middle'}).textContent=label;
    }
    if(attic){
      const {registers,possible,hall,hatch,ervCaps,ervGrilles}=homeAttic;
      const vents=state.atticExtra?[...registers,...possible,hall]:registers;
      const unit=[11.35,2.78,20.32],center=project(unit),erv=[11.6,2.36,13.25];
      const points=state.atticView==='open'?[unit,...vents.map(v=>[v.x,1.14,v.z])]:[];
      if(state.atticView==='open'){
        const corners=[hatch.x,hatch.x+hatch.w].flatMap(x=>[hatch.z,hatch.z+hatch.d].map(z=>project([x,.75,z])));
        const xs=corners.map(p=>p[0]),ys=corners.map(p=>p[1]);
        const x=Math.min(...xs),w=Math.max(...xs)-x;
        const y=Math.min(...ys),h=Math.max(...ys)-y;
        occupied.push({x:x+w/2,y:y+h/2,w,h});
      }
      if(state.atticErv){
        points.push(...ervCaps);
        if(state.atticView!=='roof')points.push(erv,...ervGrilles.map(v=>[v.x,1.14,v.z]));
      }
      for(const point of points){
        const [x,y]=project(point);
        occupied.push({x,y,w:10,h:10});
      }
      if(state.atticErv){
        const [intake,exhaust]=ervCaps,fresh='#2669b5',stale='#88438e';
        if(state.atticView!=='roof'){
          tag(erv,compact?'ERV':'Upstairs ERV','#305174',compact?46:25,-45);
          if(state.atticView==='open'){
            arrow([4.72,1.73,12.7],[8.35,2.04,12.7],fresh);
            arrow([14,1.68,12.7],[17.63,1.84,11.15],stale);
            arrow([6,2.06,20],[6,2.06,28],fresh);
            arrow([8,2.06,31.1],[14,2.06,31.1],fresh);
            if(!compact)tag([14.85,1.1,14.35],'Hall extract',stale,78,3);
          }
        }
        if(!compact||state.atticView==='roof'){
          tag(intake,'ERV intake',fresh,-76,-22);
          tag(exhaust,'ERV exhaust',stale,83,-19);
        }
      }
      const ventTags=()=>{
        if(state.soffits)tag(state.atticView==='roof'?[-1.5,.32,27]:[-.76,0,27],'Vented soffits','#216a79',compact?-58:-91,17);
        if(state.ridgeVent)tag([11.5,5.36,14.4],'Ridge vent','#485568',compact?56:81,-20);
      };
      if(state.atticView!=='open'){ventTags();return;}
      const short=compact?{primary:'Primary',bedroom2:'Bed 2',bedroom3:'Bed 3',bedroom4:'Bed 4','primary-bath':'Bath',hall:'Return'}:{};
      for(const v of vents){
        const point=[v.x,1.14,v.z], [x,y]=project(point);
        const name=short[v.room]||(v===hall?'Hall return':roomFor('bedrooms',v.room).name);
        const dx=(x<center[0]?-1:1)*(compact?53:83);
        tag(point,name+(registers.includes(v)?'':'?'),v===hall?'#b8751d':'#227c7e',dx,Math.sign(y-center[1])*14);
      }
      tag(unit,compact?(state.system==='gas'?'Furnace':'Air handler'):outdoorSite.systems[state.system][1],'#455962',compact?58:87,-31);
      ventTags();
      return;
    }
    function arrow(start,end,color){
      const [a,b]=project(start),[c,d]=project(end);
      if(Math.hypot(c-a,d-b)<17)return;
      const x=(a+c)/2,y=(b+d)/2;
      svg('path',{d:'M-5 -5 L2 0 L-5 5 L0 5 L7 0 L0 -5 Z',fill:'var(--background)',stroke:color,'stroke-width':1.25,'stroke-linejoin':'round',transform:'translate('+x+' '+y+') rotate('+(Math.atan2(d-b,c-a)*180/Math.PI)+')'});
    }
    for(const part of routing.children){
      const {ductId:id,end}=part.userData;
      if(!id||!part.visible)continue;
      const exterior=id===1||id===4;
      if(view==='taps'&&exterior||view==='outside'&&!exterior)continue;
      const color='var(--viz-series-'+id+')';
      if(view!=='outside'){
        const curve=part.getObjectByName('ERV duct '+id).geometry.parameters.path;
        arrow(curve.getPointAt(.48).toArray(),curve.getPointAt(.63).toArray(),color);
      }
      const labels=compact?['','1 Intake','2 Fresh','3 Stale','4 Exhaust']:['','1 Window intake','2 Fresh air in','3 Stale air out','4 Exhaust'];
      if(exterior)tag(end,labels[id],id,id===1?20:0,view==='outside'?50:-42);
      else tag(end,labels[id],id,id===2?(compact?-34:-62):(compact?33:73),id===2?42:32);
    }
    if(view!=='outside'){
      const [x,y,z]=ervPosition();
      tag([x+broan.depth/12,y+.85,z-broan.width/24],'ERV',0,-48,26);
      if(view==='overview'&&(!trace||trace===4))tag([3.5,3.4,2.35],'Furnace',0,-65,-15);
      if(!trace||trace===2||trace===3){
        arrow([9.6,7.43,3.93],[6.2,7.43,3.93],'var(--foreground)');
        if(!compact||view==='taps')tag([5.28,7.43,3.93],'Assumed return',0,-60,-25);
        if(view==='taps'&&!compact)tag([4.36,4.68,4.44],'To blower',0,-68,25);
      }
    }
  }
  function syncErv(){
    const {show,access,setback}=state.erv;
    if(state.level==='basement'&&show)sun.shadow.needsUpdate=true;
    el('basement-views').hidden=state.level!=='basement'||!!openingView;
    el('erv-tools').hidden=state.level!=='basement'||!show;
    syncRouting();
    if(el('erv-tools').hidden)return;
    el('erv-access').checked=access;
    for(const id of ['erv-access-label','erv-adjust','erv-fit'])el(id).hidden=!show;
    if(!show)return;
    for(const key of ['setback','bottom']){
      el('erv-'+key).value=state.erv[key];
      el('erv-'+key+'-value').textContent=state.erv[key]+'″';
    }
    const unit=levelGroups.get('basement')?.getObjectByName('Broan B130E65RT');
    unit?.position.fromArray(ervPosition());
    if(unit)unit.getObjectByName('ERV front access').visible=access;
    const {above,aisle}=ervGaps();
    const fit=el('erv-fit');
    fit.hidden=routePreview()&&!el('erv-adjust').open;
    fit.textContent='Estimated gaps · '+setback+'″ from rear wall · '+Math.round(above)+'″ above ports · '+Math.round(aisle)+'″ to furnace door';
  }
  function syncPlaces(){
    if(timelineBase)return;
    const select=el('visit');
    const here=state.outdoors?'outdoors/'+state.outdoors:state.level+(state.room?'/'+state.room:'');
    select.replaceChildren(new Option('Whole house','house'));
    const outside=document.createElement('optgroup');outside.label='Outdoors';
    for(const [key,[name]] of Object.entries(outdoorSite.views))outside.append(new Option(name,'outdoors/'+key));
    select.append(outside);
    for(const [key,p] of Object.entries(plans)){
      const opt=document.createElement('optgroup');opt.label=p.name;
      opt.append(new Option(['attic','bonus','basement'].includes(key)?p.name:'All · '+p.name,key));
      const rooms=key==='basement'?[]:[...p.rooms];
      if(key==='bedrooms')rooms.unshift(suite);
      if(splitLevel(key))rooms.push(bonusAccess);
      for(const r of rooms){
        if(key==='bonus'&&r.id==='bonus-room'&&here!=='bonus/bonus-room')continue;
        opt.append(new Option(r.name,key+'/'+r.id));
      }
      select.append(opt);
    }
    select.value=here;
  }
  function syncControls(){
    syncErv();
    const outside=!!state.outdoors;
    el('outdoors').checked=outside;
    el('outdoors').parentElement.hidden=state.level!=='house';
    updateModelLabel();
    el('living').hidden=!inLiving();
    el('dining').hidden=!inDining();
    el('laundry').hidden=!inLaundry();
    if(inLaundry()){
      const id=state.laundryLayout,s=laundryLayouts[id];
      el('laundry-ge').hidden=id!=='ge';el('laundry-lg').hidden=id!=='lg';
      el('laundry-check').hidden=el('laundry-swing').hidden=id==='existing';
      const swung=el('laundry-open').checked;
      el('laundry-fit').hidden=id==='existing';
      el('laundry-fit').textContent=id==='existing'?'':
        inches(s.width)+' W × '+inches(s.height)+' H × '+inches(s.depth)+' D · '+inches(s.rear)+' rear gap'+(id==='ge'?' (est.)':'')+
        ' · '+inches(133-s.rear-(swung?s.open:s.depth))+' to doorway (doors '+(swung?'open)':'closed)');
    }
    for(const [id,length] of Object.entries(tableSizes)){
      el('table-'+id).setAttribute('aria-pressed',String(state.tableLength===length));
    }
    el('chair-count').value=state.chairCount;
    el('dining-fit').textContent=Math.round(((282/19-.38)*12-state.tableLength)/2)+'″ end clearance before chairs'+(state.chairCount===8&&state.tableLength===71?' · Tight fit for eight':'');
    const oak=state.livingLayout==='oak';
    el('games').hidden=!oak;
    const game=currentGame();
    for(const key of Object.keys(hostingLayouts)){
      el('game-'+key).setAttribute('aria-pressed',String(key===state.game));
    }
    el('cue-options').hidden=state.game!=='pool';
    el('lounge-chairs').hidden=!game.lounge;
    for(const key of Object.keys(loungeChairs))el('chair-'+key).setAttribute('aria-pressed',String(state.loungeChairs.includes(key)));
    el('cue').value=state.cue;el('cue-space').checked=state.cueSpace;
    el('sofa').textContent=oak&&state.game==='pool'?'Spectator seat':'From sofa';
    el('play-view').hidden=!oak||!game.view;
    el('play-view').textContent=game.action||'';
    for(const [id,on] of Object.entries({day:!state.evening,evening:state.evening})){
      el('living-'+id).setAttribute('aria-pressed',String(on));
    }
    const office=state.room==='bedroom3'&&state.officeMode;
    el('office-switch').hidden=state.room!=='bedroom3';
    el('office-mode').checked=state.officeMode;
    el('office-controls').hidden=!office;
    el('murphy-up').setAttribute('aria-pressed',String(!state.murphyDown));
    el('murphy-down').setAttribute('aria-pressed',String(state.murphyDown));
    el('office-chair').hidden=state.murphyDown;
    const attic=state.level==='attic';
    el('attic').hidden=!attic;
    el('attic-extra').checked=state.atticExtra;
    el('attic-return').hidden=!state.atticExtra;
    el('erv-fresh').hidden=el('erv-stale').hidden=!state.atticErv;
    el('furniture-tool').hidden=office||attic;
    const studio=state.bonusLayout==='studio';
    el('studio').hidden=state.level!=='bonus'||(!studio&&!state.sauna);
    for(const id of ['studio-controls','studio-heading','at-rack','at-desk'])el(id).hidden=!studio;
    el('at-sauna').hidden=!state.sauna;
    el('fold').checked=state.rackFolded;
    el('bench-control').hidden=!state.prxBench;
    el('bench-fold').disabled=state.rackFolded;
    el('bench-fold').checked=state.rackFolded||state.benchFolded;
    for(const name of Object.keys(studioScenes))el('light-'+name).setAttribute('aria-pressed',String(state.lightScene===name));
    el('light-plan').checked=state.showLights;
    el('rack-depth').textContent='PRx CORE · '+(state.rackFolded?'9″ deep · 91″ high':'26¾″ deep · 6′ bar');
    syncPlaces();
    el('daylight').checked=softDaylight();
    el('cut-label').hidden=outside||attic;
    el('cut').checked=state.cut;el('spread').checked=state.spread;el('spread-label').hidden=outside||state.level!=='house';
    el('inside').hidden=!eyePosition();
    el('walk').hidden=!!openingView||!splitLevel(state.level)||state.tool!=='explore';
    el('walk').textContent=state.level==='family'?'Walk to bonus room':'Walk to family room';
    el('inside').setAttribute('aria-pressed',String(!!inside));
    el('cut').disabled=!!inside;
    for(const[id,mode]of [['explore','explore'],['furniture-tool','furniture']])el(id).setAttribute('aria-pressed',String(state.tool===mode));
    el('furniture-tools').hidden=state.tool!=='furniture';
    const targetRoom=furnitureRoom();
    if(bedroomIds.includes(targetRoom))el('bedroom').value=targetRoom;
    const choices=furniture.filter(f=>f.room===targetRoom);
    const selected=choices.find(f=>f.id===state.selected)||(state.tool==='furniture'&&(choices.find(f=>f.kind==='bed')||choices[0]));
    if(selected)state.selected=selected.id;
    el('item-editor').hidden=state.tool!=='furniture'||!choices.length;
    const items=el('item');items.replaceChildren();
    for(const [i,f]of choices.entries())items.add(new Option(furnitureNames[f.kind]+' '+(i+1)+' · '+Math.round(f.w*12)+' × '+Math.round(f.d*12)+' in · '+f.angle+'°',f.id));items.value=selected?.id||'';
    el('width').value=selected?Math.round(selected.w*12):'';el('depth').value=selected?Math.round(selected.d*12):'';
    for(const id of ['width','depth','resize','turn','move-left','move-right','move-up','move-down','remove-item'])el(id).disabled=!selected;
  }
  function equipmentLabel(text,pos,level,room){
    const l=document.createElement('div');l.className='hm-label hm-selected text-small';l.textContent=text;labels.append(l);
    roomLabels.push({el:l,level,equipment:room,pos});
  }
  function build(){
    if(state.room==='bedroom3'&&state.officeMode)state.tool='explore';
    cancelAnimationFrame(gateFrame);gateFrame=0;gate=null;
    if(state.level!=='house')state.outdoors='';
    if(state.wrap&&!state.privacy)state.wrap=false;
    stopWalk();
    if(!houseGeometry())settleExplosion();
    if(inside&&(inside.level!==state.level||inside.room!==state.room))inside=null;
    overhead.length=0;cutFaces.length=0;routing=null;ervHoods=null;
    if(modelRoot){scene.remove(modelRoot);modelRoot.traverse(o=>o.geometry?.dispose());}
    if(materials)Object.values(materials).forEach(m=>m.dispose());
    theme();modelRoot=new T.Group();scene.add(modelRoot);roomMeshes=[];roomLabels=[];stairGroups=[];labels.replaceChildren();levelGroups.clear();baseFloors.clear();itemGroups.clear();houseBatches.clear();
    atticDisplay=null;
    for(const [level,p]of Object.entries(plans)){
      if(level==='attic'&&state.level!=='attic'&&(!houseGeometry()||state.outdoors))continue;
      activePlan=p;activeLevel=level;group=new T.Group();group.userData.level=level;modelRoot.add(group);levelGroups.set(level,group);
      const outline=connectedOutline[level]||p.outline;
      floorShade=state.photos&&level!=='attic'?finishes.floorShading(level):null;
      const base=level==='main'?outline.map(([x,z])=>[Math.min(x,718),z]):outline;
      const slabDepth=FLOOR_ASSEMBLY+FINISHED_FLOOR-FLOOR_SKIN;
      baseFloors.set(level,level==='attic'?box(0,0,22.975,40.18,.075,'ceiling',-.075):slab(base,'concrete',slabDepth,-FLOOR_ASSEMBLY));
      const center=new T.Box3().setFromPoints(p.outline.map(v=>vertex(v))).getCenter(new T.Vector3());
      const label=document.createElement('div');label.className='hm-label hm-selected text-small';label.textContent=p.name;labels.append(label);roomLabels.push({el:label,pos:center.setY(CEILING_HEIGHT+.25),level,overview:true});
      if(level==='attic'){
        atticDisplay=homeAttic.make({T,materials,box,pipe,cylinder,arrange,surfaceUV,fabric,state,bedrooms:plans.bedrooms});
        continue;
      }
      for(const r of p.rooms){
        const poly=level==='family'&&r.id==='connections'?rect(376,428,119,109):r.poly;
        let finish=level==='bonus'&&state.bonusLayout==='studio'?'cork':r.finish;
        if(r.id==='garage')finish='garageSlab';
        if(level==='family'&&r.id==='family-room'&&state.familyCarpet!=='existing')finish='wool';
        if(level==='bedrooms'&&r.finish==='carpet'&&state.upstairsFinish!=='existing'){
          finish='wood-'+state.upstairsFinish;
          materials[finish]??=tileSamples.material(state.upstairsFinish,T);
        }
        if(level==='main'&&r.id!=='garage'&&state.floorFinish!=='existing'){
          finish='tile-'+state.floorFinish;
          materials[finish]??=tileSamples.material(state.floorFinish,T);
        }
        if(floorShade){
          const base=materials[finish];
          finish=level+'-'+finish;
          if(!materials[finish]){
            materials[finish]=base.clone();
            materials[finish].aoMap=floorShade.map;
          }
        }
        const m=r.id==='garage'?slab(poly,finish,FLOOR_ASSEMBLY+garageFloor,-FLOOR_ASSEMBLY):slab(poly,finish,FLOOR_SKIN,FINISHED_FLOOR-FLOOR_SKIN);
        m.userData.room=r;m.userData.level=level;m.userData.finish=finish;roomMeshes.push(m);
        const l=document.createElement('div');l.className='hm-label text-small';l.textContent=r.name;
        const dims=document.createElement('span');dims.textContent=r.dim;l.append(dims);labels.append(l);
        roomLabels.push({el:l,pos:vertex(r.label,.2),level,r});
      }
      let walls=p.walls;
      if(level==='bedrooms'&&joinedBedroomStairs()){
        walls=walls.map(w=>w[0]===847&&w[2]===847&&w[1]===32
          ?[...w.slice(0,4),[w[4][0],[317,380,bedroomStairView()?'stairwell':'door'],...w[4].slice(1)]]:w);
      }
      if(level==='main'&&state.level==='main'||level==='bedrooms'&&(state.level==='bedrooms'||splitLevel(state.level))){
        const parent=group;group=overheadGroup(true);
        slab(base,'ceiling',.075,CEILING_HEIGHT+FINISHED_FLOOR).castShadow=false;
        group=parent;
      }
      const powderOnly=level==='main'&&state.level===level&&state.room==='powder';
      const closet=level==='bedrooms'&&state.level===level&&frontClosets[state.room];
      if(!openingView&&(powderOnly||level==='bedrooms'&&(currentBath()||inBedroomHall()||closet))){
        const parts=[roomFor(level,state.room).poly];
        if(closet)parts.push(roomFor(level,closet.id).poly);
        const parent=group;group=overheadGroup(true);
        walls=walls.flatMap(spec=>{
          roomWallSpans(spec,parts,false).forEach(wall);
          return roomWallSpans(spec,parts);
        });
        group=parent;
      }
      if(level==='bedrooms'&&state.level===level&&!openingView){
        const parent=group;group=overheadGroup(true);
        homeAttic.grilles({arrange,box,ceiling:CEILING_HEIGHT+FINISHED_FLOOR,atticErv:state.atticErv});
        group=parent;
      }
      const suiteOnly=state.level==='bedrooms'&&state.room===suite.id&&level==='bedrooms';
      if(suiteOnly)walls=walls.flatMap(spec=>roomWallSpans(spec,[suite.poly]));
      if(level==='family')walls=[...p.walls.slice(0,4),[495,428,495,537]];
      if(level==='basement')walls=[...p.walls.slice(0,4),[266,750,436,750],p.walls[6],[266,595,266,750,[[607,741,'door']]],p.walls[7]];
      for(const spec of walls){
        if(level==='main'&&state.layout!=='existing'&&spec[4]?.some(h=>h[2]==='pass')){
          wall([...spec.slice(0,4),spec[4].map(h=>h[2]==='pass'?barOpening:h)]);
        }else wall(spec);
      }
      if(level==='bedrooms'&&state.officeMode&&(houseGeometry()||state.level==='bedrooms'&&(!state.room||state.room==='bedroom3')))currentRoom('bedroom3');
      if(level==='basement'&&(houseGeometry()||state.level==='basement'))basementDetails();
      if(level==='family'&&(houseGeometry()||splitLevel(state.level)))familyDetails();
      if(level==='bonus'){
        group.traverse(m=>{if(m.userData.wall||m.userData.wallFinish)pitchBonusTop(m);});
        if(houseGeometry()||splitLevel(state.level))bonusDetails();
      }
      if(level==='main'){
        if(state.level==='main'&&state.room==='entry'){
          const parent=group;group=overheadGroup(true);
          cylinder(18.65,31.65,.42,.08,'brass',7.93);
          cylinder(18.65,31.65,.31,.28,'lightTube',7.66);
          if(!state.entryBench)for(const x of [19.15,21.56]){
            pipe([x,5.38,19.43],[x,5.38,19.63],.18,'brass');
            cylinder(x,19.67,.12,.3,'brass',5.33);
            cylinder(x,19.67,.09,.31,'lightTube',5.63);
          }
          group=parent;
        }
        if(state.laundryLayout==='existing')p.originalLaundry.forEach(fixture);
        else laundryStack(laundryLayouts[state.laundryLayout]);
        if(state.laundryLayout==='existing'||!state.laundryStorage)fixture(['shelf-stack',277,192,12,53]);
        if(houseGeometry()||state.level==='main'){
          if(state.entryBench&&(houseGeometry()||!state.room||state.room==='entry'))currentRoom('entry');
          if(houseGeometry()||!state.room||inGarage())currentRoom('garage');
          if(houseGeometry()||!state.room||inLaundry()||state.room==='kitchen')currentRoom('laundry');
        }
        if(state.level==='main'&&['laundry','kitchen'].includes(state.room)){
          const parent=group;group=overheadGroup(true);
          cylinder(2.18,6.31,.355,.12,'brass',7.91);
          cylinder(2.18,6.31,.331,.157,'lightTube',7.76);
          const light=new T.PointLight(0xfff9f0,8,12,2);
          light.position.set(1.6,6.83,5.67);group.add(light);
          group=parent;
        }
        for(const spec of kitchenLayouts[state.layout].fixtures){
          fixture(spec);
          if(state.level!=='main'||state.room!=='kitchen'||state.layout==='existing')continue;
          const [type,x,z,w,d,,options]=spec;
          const title=({invisacook:'Invisacook','sink-base':'Double sink','appliance-tower':options?.stacked?'Oven + microwave':'Wall oven',microwave:'Microwave','breakfast-bar':'Living-room bar'})[type];
          if(title)equipmentLabel(title,vertex([x+w/2,z+d/2],type==='appliance-tower'?6.5:3.5),level,'kitchen');
        }
      }
      const oak=level==='main'&&state.livingLayout==='oak';
      if(level!=='bonus'||state.bonusLayout==='existing'){
        for(const spec of p.fixtures){
          if(level==='main'&&state.vanityFinish!=='existing'){
            if(spec[0]==='vanity'){fixture([...spec,{finish:'vanityUpgrade',floating:true}]);continue;}
            if(spec[0]==='toilet'&&state.wallHungToilet){fixture([...spec,{wallHung:true}]);continue;}
          }
          fixture(spec);
        }
      }
      if(level==='main'&&(state.level==='main'||houseGeometry())){
        const dining=arrange(141/19,616/19,0,g=>furnishDining({T,g,box,cylinder,pipe,fabric,arrange,materials,state,detail:inDining()}));
        dining.userData.roomId='dining';
      }
      if(level==='main'&&(inLiving()||inDining()||state.level==='main'&&state.room==='kitchen')){
        const parent=group;group=overheadGroup(true);
        if(inLiving()){
          if(state.livingLayout==='existing')for(const x of [7.1,19.6])for(const z of [2.45,13.18])cylinder(x,z,.21,.035,'lightTube',8.01);
        }
        else{
          const dining=inDining();
          if(dining||state.layout==='existing'){
            const x=dining?141/19:4.2,z=dining?616/19:20.8,arms=dining?6:3,metal=dining?'brass':'iron';
            cylinder(x,z,.17,.1,metal,7.94);
            cylinder(x,z,.028,1.99,metal,5.96);
            for(let i=0;i<arms;i++){
              const t=i*2*Math.PI/arms,dx=Math.cos(t),dz=Math.sin(t);
              pipe([x,6.03,z],[x+dx,6.3,z+dz],.027,metal);
              cylinder(x+dx,z+dz,.068,.18,metal,6.23);
              cylinder(x+dx,z+dz,dining?.084:.22,.29,'lightTube',dining?6.4:5.98);
              if(dining)pipe([x+dx,6.23,z+dz],[x+dx,5.97,z+dz],.042,'glass');
            }
          }
        }
        group=parent;
      }
      if(oak&&(state.level==='main'||houseGeometry())){
        const parent=group;group=new T.Group();group.userData.roomId='living';parent.add(group);
        const wallAt=x=>cutFaces.find(face=>face.level==='main'&&face.x1===x&&face.x2===x&&face.z1===32)?.full;
        furnishLiving({T,group,box,cylinder,pipe,fabric,materials,floorShade,arrange,state,photoMaps,wallAt,detail:inLiving(),evening:inLiving()&&state.evening});
        group=parent;
      }
    }
    for(const link of stairLinks){
      if(houseGeometry()||bedroomStairView()&&link.to==='bedrooms')stairFlight(link);
      else if(link===basementFlight&&(state.level==='main'||splitLevel(state.level)))stairFlight(link,'main');
      else if((state.level==='main'||bedroomStairView())&&link.id==='main-family')stairFlight(link);
      else if(state.level==='basement'&&link.from==='basement')stairFlight(link);
      else if(splitLevel(state.level)&&(link.from==='family'||link.to==='family'))stairFlight(link,link.to==='bonus'?state.level:'family');
    }
    for(const f of furniture)if(!state.officeMode||f.room!=='bedroom3')addFurnitureMesh(f);
    activePlan=plans[state.level]||plans.main;
    yard=null;context=null;
    lightView();
    if(state.outdoors){
      yard=group=new T.Group();yard.name='Outdoors';modelRoot.add(yard);
      const site=outdoorSite.make({T,group,materials,box,pipe,cylinder,arrange,surfaceUV,state,wells,garageFloor});
      powerEquipment('shed');
      gate=site.gate;
      if(gate)modelRoot.add(gate);
      context=group=new T.Group();modelRoot.add(context);
      outdoorSite.surroundings({T,group,box,materials,garageFloor});
      const markers=[
        ...site.units,['front','Driveway',23,outdoorSite.grade(54),54],['patio','Covered patio',8,8,-7],
        ['back','Upper lawn',15,7.1,-41],['side','Kitchen ramp',-19,3,-3],
        ['ramp','Garage ramp',55,2,2],['ramp','Attached shed',47.8,7.75,25],
        ...wells.map(({x,z,side})=>['wells',side?'Side well':'Rear well',x+(side?4:0),3.7,z-(side?0:4)]),
        ['shed','Stone shed',48.2,10.1,-21.4],['shed','Footbridge',40.75,5.6,-15.25],['patio','Retaining wall',14,5.8,-20]
      ];
      for(const [view,title,x,y,z]of markers){
        const unit=view==='window'||view==='service';
        const show=unit?['service','back','lot','patio'].includes(state.outdoors):
          view===state.outdoors||state.outdoors==='lot'&&view!=='wells'&&title!=='Attached shed'&&title!=='Footbridge'||
          state.outdoors==='back'&&(view==='patio'||view==='shed')||state.outdoors==='service'&&view==='wells';
        if(!show)continue;
        const tag=document.createElement('div');tag.className='hm-label site-tag'+(unit?' unit':'');tag.textContent=title;
        labels.append(tag);roomLabels.push({el:tag,level:'main',site:true,unit,pos:new T.Vector3(x,y,z)});
      }
    }
    if(houseGeometry())batchHouse();
    syncControls();draw();
  }
  let daylightPass;
  const sunDirection=new T.Vector3();
  const shadowOnly=new T.OrthographicCamera(-1,1,1,-1,500,501);
  let bakedView;
  function renderView(){
    if(daylightPass)daylightPass.render(scene,camera);
    else renderer.render(scene,camera);
  }
  function lightView(){
    const soft=softDaylight();
    root.classList.toggle('hm-daylight',soft);
    if(soft&&renderer.capabilities.isWebGL2)daylightPass??=createDaylightPass(T,renderer);
    else if(daylightPass){daylightPass.dispose();daylightPass=null;}
    renderer.shadowMap.type=soft?T.PCFShadowMap:T.PCFSoftShadowMap;
    sun.shadow.autoUpdate=!(soft&&cutFaces.length);
    sun.shadow.needsUpdate=true;
    sun.shadow.radius=soft?3.6:1;
    sun.shadow.bias=soft?-.00022:-.0004;
    sun.target.position.set(0,0,0);
    const span=state.outdoors?110:60;
    Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span,far:state.outdoors?310:160});
    sun.position.set(-30,65,35).multiplyScalar(state.outdoors?2:1);
    if(soft){
      let opening=openingView;
      for(const o of liveOpenings.values()){
        if(openingView)break;
        if(o.level!==state.level||!o.room)continue;
        if(o.room!==state.room&&!(state.room===suite.id&&suite.rooms.includes(o.room))&&
           !(state.level==='family'&&!state.room&&o.room==='family-room'))continue;
        if(!opening||o.w*o.h>opening.w*opening.h)opening=o;
      }
      if(opening){
        const {spec,lo,hi,sill,head,w,h,level}=opening;
        const {origin,scale}=plans[level],along=spec[0]===spec[2]?1:0;
        const outward=spec[1-along]===origin[1-along]?-1:1;
        const x=along?outward:0,z=along?0:outward;
        sunDirection.set(x+.39*z,.57,z-.39*x);
        sun.intensity=4.1;
        const center=(lo+hi)/2;
        const bounce=new T.PointLight(0xffe4b8,Math.min(36,w*h/144),13,2);
        bounce.position.set(((along?spec[0]:center)-origin[0])/scale[0]-1.25*x,
          (sill+head)/2,((along?center:spec[1])-origin[1])/scale[1]-1.25*z);
        modelRoot.add(bounce);
      }else if(houseGeometry())sunDirection.set(-.72,1.05,.62);
      else sunDirection.set(-.42,.79,-1);
      sunDirection.normalize();
      modelRoot.traverse(o=>{
        if(!o.isMesh)return;
        if(o.material.transparent&&o.material.opacity<.95)o.castShadow=false;
        else if(o.material.isMeshStandardMaterial)o.receiveShadow=true;
      });
    }
    sun.shadow.camera.updateProjectionMatrix();
  }
  function eyePosition(level=state.level){
    if(level==='attic')return [[12.93,3.52,28.6],[11.58,1.83,21.3]];
    if(state.outdoors==='front'&&gate)return outdoorSite.eyes.gate;
    if(level==='house'&&state.outdoors)return outdoorSite.eyes[state.outdoors];
    if(openingView&&level===openingView.level&&state.room===openingView.room)return openingView.view;
    if(level==='bedrooms'&&state.room==='hall')return [[14.75,5,13.55],[14.38,3.86,25.8]];
    if(level==='bedrooms'&&state.room==='hall-bath')return [[16.48,4.55,23.85],[22.55,3.1,23.92]];
    if(level==='bedrooms'&&state.room==='primary-bath'&&state.suiteLayout==='existing')return [[16.53,4.48,4.25],[22.44,3.1,5.37]];
    if(level==='bedrooms'&&state.room==='bedroom3')return state.officeMode?
      [[10.62,5.22,28.67],[4.35,2.32,34.22]]:[[3.3,4.78,34.2],[11,3.45,36.8]];
    if(level==='bedrooms'&&state.room==='bedroom4')return [[20.7,4.78,34.6],[13.55,3.45,32.3]];
    if(level==='main'&&state.room==='dining')return diningEntry;
    if(level==='main'&&state.room==='entry')return state.entryBench?
      [[18.35,4.85,27.95],[20.35,3.94,20]]:[[17.08,4.65,35.76],[23.16,3.54,26.36]];
    if(level==='main'&&state.room==='powder')return [[23.75,4.55,32.4],[25.45,2.86,35.67]];
    if(level==='main'&&state.room==='kitchen')return [[4.24,4.38,18.43],[.42,3.27,13.5]];
    if(level==='main'&&state.room==='living'){
      if(state.livingLayout==='oak')return currentGame().entry||[[7.45,4.55,11.65],[19.9,3.55,4.55]];
      return state.stoveFinish==='existing'?[[15.1,4.65,14.64],[13.46,3.35,.24]]:[[12.2,4.65,10.7],[20,3.55,2.4]];
    }
    if(level==='main'&&state.room==='garage')return [[27.13,4.72,31.66],[36.35,4.36-garageDrop,25.47]];
    if(level==='main'&&state.room==='laundry')return [[2.98,4.44,12.89],[1.6,3.74,5.71]];
    if(level==='basement')return [[3.14,4.56,11.72],[4.39,3.31,2.72]];
    if(level==='family'){
      if(state.room===bonusAccess.id)return [[stairCenter-familyX,4.03,7.1],[stairCenter-familyX,3.03,17.6]];
      if(state.room==='connections')return [[3.35,4.78,15.25],[-5.2,3.82,14.92]];
      return [[1.95,5.35,12.63],[11.34,3.33,3.61]];
    }
    if(level==='bonus')return state.room===bonusAccess.id
      ?[[stairCenter-bonusX,4.16,8.96],[stairCenter-bonusX,-.14,2.65]]
      :[[14.35,4.36,9.26],[5.02,3.47,2.13]];
    return null;
  }
  function enterRoom([position,target]=eyePosition()){
    if(timelineBase)timelineBase.shot=null;
    const direction=new T.Vector3(...target).sub(new T.Vector3(...position)).normalize();
    inside={level:state.level,room:state.room,position,yaw:Math.atan2(direction.x,-direction.z),pitch:Math.asin(direction.y)};
    state.zoom=1;
  }
  function viewShelf(){
    enterRoom([[3.35,4.03,4.15],[1.25,3.91,2.64]]);
    inside.utilityEye=true;
    inside.framing=1.05;
  }
  function stopWalk(){
    if(!walkFrame)return;
    cancelAnimationFrame(walkFrame);walkFrame=0;
    renderer.shadowMap.autoUpdate=true;
    el('walk').disabled=false;
  }
  function walkStairs(){
    if(state.room!==bonusAccess.id){
      state.room=bonusAccess.id;enterRoom();syncControls();
    }else if(!inside)enterRoom();
    const from=state.level,up=from==='family',to=up?'bonus':'family';
    const origin=placement[from],startZ=inside.position[2]+origin[2],endZ=eyePosition(to)[0][2]+placement[to][2];
    const heading=up?Math.PI:0,arrival={yaw:up?-1.07:-.72,pitch:-.18};
    const delta=inside.yaw-heading,turn=Math.atan2(Math.sin(delta),Math.cos(delta)),startPitch=inside.pitch;
    const landing=placement.family[1]+eyePosition('family')[0][1],top=placement.bonus[1]+eyePosition('bonus')[0][1];
    const begin=performance.now(),duration=3400+Math.abs(turn)*320;
    const ease=x=>smooth(clamp(x,0,1));
    state.zoom=1;el('walk').disabled=true;
    renderer.shadowMap.needsUpdate=true;renderer.shadowMap.autoUpdate=false;
    function tick(now){
      const t=reducedMotion.matches?1:clamp((now-begin)/duration,0,1);
      if(t>=1){stopWalk();focus(bonusAccess.id,to,arrival);return;}
      const aim=ease(t/.19),look=ease((t-.73)/.27);
      const z=startZ+(endZ-startZ)*ease((t-.09)/.84);
      const height=landing+(top-landing)*clamp((z-bonusStairNorth)/(bonusStairTop-bonusStairNorth),0,1);
      inside.position[1]=height-origin[1];inside.position[2]=z-origin[2];
      inside.yaw=heading+turn*(1-aim)+(up?Math.PI+arrival.yaw:arrival.yaw)*look;
      const pitch=up?-.26:-.56;
      inside.pitch=startPitch*(1-aim)+pitch*aim+(arrival.pitch-pitch)*look;
      draw();walkFrame=requestAnimationFrame(tick);
    }
    walkFrame=requestAnimationFrame(tick);
  }
  let redrawFrame=0;
  function requestRedraw(){
    if(document.hidden||redrawFrame)return;
    redrawFrame=requestAnimationFrame(()=>{redrawFrame=0;draw();});
  }
  function draw(){
    if(!modelRoot||loadingMaps)return;
    const width=stage.clientWidth,height=stage.clientHeight;
    if(!width||!height){renderWidth=0;return;}
    if(width!==renderWidth||height!==renderHeight){renderer.setSize(width,height,false);renderWidth=width;renderHeight=height;}
    const wide=routePreview()&&!inside,view=state.erv.view;
    const whole=state.level==='house',r=wide?null:roomFor(state.level,state.room);
    const pair=splitLevel(state.level),access=r===bonusAccess;
    const fromHall=bedroomStairView();
    const closet=frontClosets[r?.id];
    const inFocus=id=>!r||id===r.id||(closet&&id===closet.id)||(r===suite&&suite.rooms.includes(id))||(pair&&access&&['family-room','bonus-room'].includes(id));
    camera=inside?eyeCamera:orbitCamera;
    const shot=timelineBase?.shot,orbit=shot?.orbit;
    if(orbit)Object.assign(state,{az:orbit.az,elev:orbit.elev,zoom:orbit.zoom});
    if(inside||state.outdoors!=='lot'||state.zoom<=outdoorSite.views.lot[3])state.lotTarget=null;
    if(!inside&&gate&&state.outdoors==='front'&&state.wrap&&state.grown){
      const {az,elev,zoom}=outdoorSite.camera('front');
      if(state.az===az&&state.elev===elev&&state.zoom===zoom)Object.assign(state,{az:-.4,elev:.51,zoom:1.04});
    }
    if(context)context.visible=!!inside;
    stage.classList.toggle('yard-eye',!!inside&&!!yard);
    const nearX=Math.sin(state.az),nearZ=Math.cos(state.az);
    const bonusOnly=state.level==='bonus'&&!inside&&!access;
    const familyOnly=state.level==='family'&&!!r&&!access&&!inside;
    const profile=bonusOnly&&state.elev===0&&state.az===-Math.PI/2;
    el('at-slope').setAttribute('aria-pressed',String(profile));
    for(const f of furniture){
      const g=itemGroups.get(f.id);if(!g)continue;
      const angle=f.angle*Math.PI/180;
      if(g.position.x!==f.x||g.position.z!==f.z||g.rotation.y!==angle)sun.shadow.needsUpdate=true;
      g.position.set(f.x,0,f.z);g.rotation.y=angle;
      g.visible=whole||(state.level==='bedrooms'&&inFocus(f.room));
      for(const c of g.children)if(c.userData.outline)c.visible=f.id===state.selected&&state.tool==='furniture';
    }
    const atticPlan=state.level==='attic'&&state.atticView==='open'&&!inside&&state.elev>=1.48;
    const lightViewKey=[state.level,state.room,!!inside,profile,state.showLights,wide&&view,state.atticView,atticPlan].join('|');
    if(!sun.shadow.autoUpdate&&bakedView!==lightViewKey)sun.shadow.needsUpdate=true;
    const bake=!sun.shadow.autoUpdate&&sun.shadow.needsUpdate&&renderer.shadowMap.enabled;
    const cuts=bake?[]:null;
    function showPart(part,visible,solid){
      part.visible=visible;
      if(bake&&visible!==solid)cuts.push([part,visible,solid]);
    }
    for(const {full,low,normal,divider,shared,stairPartition,level,x1,z1,z2} of cutFaces){
      if(fromHall&&!inside&&level==='family'){full.visible=low.visible=false;continue;}
      let cut=normal.x*nearX+normal.z*nearZ>.08;
      if(stairPartition&&state.entryBench&&state.elev>=1.5)cut=true;
      if(wide&&view==='outside'&&level==='basement'&&(x1===1220||z1===39&&z2===39))cut=false;
      if(divider)cut=true;
      if(shared)cut=access||(state.level==='family'?nearZ>0:nearZ<0);
      showPart(full,!!inside||!cut||(!state.cut&&!profile),true);
      showPart(low,!full.visible&&!profile,false);
    }
    for(const {parts,ceiling} of overhead){
      if(parts.userData.studio)parts.visible=!!inside||(state.level==='bonus'&&state.showLights);
      else if(wide)parts.visible=!!parts.userData.trunks||!!parts.userData.crossTrunks&&(!state.cut||view==='taps');
      else showPart(parts,!!inside||(!ceiling&&!state.cut&&state.elev<1.5),!!inside||(!ceiling&&!state.cut));
    }
    if(atticDisplay){
      atticDisplay(!!inside,nearX,nearZ,atticPlan,showPart);
      for(const id of ['open','frame','roof'])el('attic-'+id).setAttribute('aria-pressed',String(!inside&&state.atticView===id));
      el('attic-key').hidden=!inside&&state.atticView==='roof';
    }
    for(const [level,g]of levelGroups){
      if(level==='attic'&&whole&&!explodeAmount){g.visible=false;continue;}
      g.visible=whole||level===state.level||(fromHall&&level==='family')||(pair&&!bonusOnly&&!familyOnly&&splitLevel(level))||
        (!!inside&&(pair&&level==='bedrooms'||(pair||fromHall)&&level==='main'));
      const q=whole?levelProgress(level):0,wave=q>0&&q<1?Math.sin(q*Math.PI):0;
      if(!whole)g.position.fromArray(placement[level]).sub(new T.Vector3(...placement[state.level]));
      else if(q===0)g.position.fromArray(placement[level]);
      else if(q===1)g.position.fromArray(spreadBy[level]);
      else g.position.fromArray(placement[level]).lerp(new T.Vector3(...spreadBy[level]),q);
      if(whole)g.position.y+=wave*motionStyle[level][1];
      g.rotation.y=whole?wave*motionStyle[level][2]:0;
      baseFloors.get(level).visible=!!inside||pair||(!r&&!(fromHall&&level==='family'));
    }
    const barView=state.level==='main'&&state.layout!=='existing'&&(r?.id==='kitchen'||r?.id==='living');
    for(const m of roomMeshes){
      const id=m.userData.room.id,selected=!!r&&m.userData.level===state.level&&inFocus(id);
      m.visible=fromHall&&m.userData.level==='family'?!!inside||id==='connections':
        !r||selected||!!inside||(pair&&splitLevel(m.userData.level))||(barView&&m.userData.level==='main'&&(id==='living'||id==='kitchen'));
      m.material=selected&&r!==suite&&!state.photos?materials.selected:materials[m.userData.finish];
    }
    if(!whole)for(const obj of levelGroups.get(state.level).children){
      if(obj.userData.doorHeader)showPart(obj,!!inside||state.elev<1.5,true);
      if(state.level==='main'&&obj.userData.roomId&&!obj.userData.fixture)obj.visible=!!inside||inFocus(obj.userData.roomId);
      if(obj.userData.fixture){
        const type=obj.userData.fixture.type,owner=obj.userData.fixtureRoom;
        const laundrySide=owner==='laundry'&&(type==='shelf-stack'||type==='upper'&&obj.userData.fixture.angle===-90);
        const planCut=state.cut&&((inLaundry()&&laundrySide&&nearX>.08&&state.elev<1.5)||
          (barView&&(state.elev>=1.5||inLiving())&&['upper','hood'].includes(type))||
          (owner==='laundry'&&type==='upper'&&state.elev>=1.5&&state.laundryLayout!=='existing'&&state.laundryStorage));
        const cutMirror=type==='mirror'&&state.cut&&(
          owner==='powder'&&r?.id==='powder'&&nearX>.08||
          currentBath()&&nearZ*(owner==='hall-bath'?1:-1)>.08);
        const present=!owner||inFocus(owner)||r?.id===obj.userData.fixture.closet||(r?.id==='primary'&&type==='wardrobe')||(barView&&(type==='breakfast-bar'||owner==='kitchen'));
        showPart(obj,!!inside||(!cutMirror&&!planCut&&present),!!inside||present);
      }
    }
    if(whole)for(const {originals,proxies}of houseBatches.values()){originals.forEach(o=>o.visible=false);proxies.forEach(o=>o.visible=true);}
    scene.updateMatrixWorld(true);
    let b;
    if(state.outdoors){
      const [,,,,min,max]=outdoorSite.views[state.outdoors];
      b=new T.Box3(new T.Vector3(...min),new T.Vector3(...max));
    }else if(whole){
      b=new T.Box3();
      for(const {proxies} of houseBatches.values())for(const mesh of proxies)b.expandByObject(mesh);
    }
    else if(access){
      const [x,y,z]=placement[state.level];
      b=new T.Box3(new T.Vector3(stairCenter-5.2-x,4.5-y,garageZ-4.5-z),new T.Vector3(stairCenter+3.1-x,14.79-y,bonusStairTop+2.9-z));
    }
    else if(r){
      const poly=closet?r.poly.concat(roomFor(state.level,closet.id).poly):r.poly;
      b=new T.Box3().setFromPoints(poly.map(p=>vertex(p)));
    }
    else b=new T.Box3().setFromPoints(plans[state.level].outline.map(p=>vertex(p)));
    if(pair&&!access){
      if(profile){b.min.z=0;b.min.y=-1;}
      else if(state.level==='bonus')b.min.y=-2.25;
      else if(r?.id==='connections')b.min.y=-placement.family[1];
      else if(!r){b.max.z=bonusStairTop+2.95-familyZ;b.max.x=bonusX+18.24-familyX;b.min.y=-4.5;}
    }
    if(barView&&r.id==='living')b.max.z+=2.35;
    if(fromHall){
      b.min.y=placement.family[1]-placement.bedrooms[1];
      b.max.x=stairBayEnd;
    }
    renderer.clippingPlanes=!inside&&(r||pair)?[
      new T.Plane(new T.Vector3(1,0,0),-b.min.x+(inGarage()?-.01:.3)),new T.Plane(new T.Vector3(-1,0,0),b.max.x+(r?.id==='entry'?1.2:.3)),
      new T.Plane(new T.Vector3(0,0,1),-b.min.z+.3),new T.Plane(new T.Vector3(0,0,-1),b.max.z+.3)
    ]:[];
    if(!whole&&!access)b.max.y=CEILING_HEIGHT+FINISHED_FLOOR+(state.level==='family'&&!r?2.25:0);
    if(state.level==='attic')b.max.y=state.atticView==='roof'?7.75:5.15;
    if(wide){
      const [lo,hi]=view==='outside'?[[-1.35,4.55,-1.15],[12.75,9.28,1.4]]:view==='taps'?[[-1,3.4,.35],[11.6,8.3,8.35]]
        :[[-4.9,0,-1.15],[22.6,8.25,16.7]];
      b=new T.Box3(new T.Vector3(...lo),new T.Vector3(...hi));
    }
    bounds=b.clone();const target=b.getCenter(new T.Vector3());if(!whole&&!pair&&!wide)target.y=state.level==='basement'||currentBath()||inLaundry()?3.3:1;
    if(softDaylight()){
      const span=Math.max(11,b.getSize(new T.Vector3()).length()*.55);
      b.getCenter(sun.target.position);
      sun.position.copy(sun.target.position).addScaledVector(sunDirection,span+16);
      Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span,far:2*span+32});
      sun.shadow.camera.updateProjectionMatrix();
    }
    if(access&&state.cut)target.y-=1.95;
    const aspect=width/height;
    if(inside){
      camera.aspect=aspect;camera.zoom=state.zoom;
      camera.near=state.outdoors ? .55 : .12;
      camera.fov=aspect<1?85:68;
      if(state.level==='basement'&&!openingView)camera.fov=aspect<1?94:80;
      if(inBedroomHall()&&!openingView)camera.fov=aspect<1?94:79;
      if(!openingView&&(inGarage()||inLaundry()||state.level==='family'&&(!state.room||state.room==='family-room')))camera.fov=aspect<1?98:inGarage()?84:77;
      if(currentBath()&&!openingView)camera.fov=aspect<1?92:78;
      const framing=openingView?.framing||inside.framing;
      if(framing)camera.zoom*=Math.min(1,1.55*Math.tan(camera.fov*Math.PI/360)*aspect/framing);
      camera.position.fromArray(inside.position);
      camera.lookAt(camera.position.clone().add(new T.Vector3(Math.sin(inside.yaw),Math.tan(inside.pitch),-Math.cos(inside.yaw))));
      camera.updateProjectionMatrix();camera.updateMatrixWorld();
    }else{
    const distance=state.outdoors?225:100;
    if(orbit)target.copy(orbit.target);
    else if(shot)shot.center=target;
    camera.position.set(target.x+Math.sin(state.az)*Math.cos(state.elev)*distance,target.y+Math.sin(state.elev)*distance,target.z+Math.cos(state.az)*Math.cos(state.elev)*distance);
    camera.lookAt(target);camera.updateMatrixWorld();
    camera.left=-aspect;camera.right=aspect;camera.top=1;camera.bottom=-1;camera.zoom=1;camera.updateProjectionMatrix();
    let extent=1;
    for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z]){
      const p=new T.Vector3(x,y,z).project(camera);extent=Math.max(extent,Math.abs(p.x),Math.abs(p.y));
    }
    const half=(orbit?.radius??extent*1.13)/state.zoom;camera.left=-half*aspect;camera.right=half*aspect;camera.top=half;camera.bottom=-half;camera.updateProjectionMatrix();
    if(state.lotTarget){
      camera.position.add(new T.Vector3().fromArray(state.lotTarget).sub(target));
      camera.updateMatrixWorld();
    }
    }
    labels.hidden=wide||!!inside||access||profile||inLiving()||inDining()||inLaundry()||inGarage()||currentBath()||inBedroomHall()||state.level==='basement'||!!(r&&pair);
    const labelRects=[];
    const compactLabels=width<=600;
    for(const l of roomLabels){
      if(state.outdoors&&!l.site||l.level==='attic'&&whole&&!explodeAmount){l.el.style.display='none';continue;}
      l.el.classList.toggle('hm-selected',!!(l.overview||l.equipment||l.unit||(r&&inFocus(l.r?.id))));
      if(l.r)l.el.lastElementChild.hidden=r===suite||state.suiteLayout!=='existing'&&suite.rooms.includes(l.r.id)&&l.level==='bedrooms';
      const local=l.overview&&whole?new T.Vector3(...houseLabels[l.level]).lerp(l.pos,levelProgress(l.level)):l.pos.clone();
      const p=levelGroups.get(l.level).localToWorld(local).project(camera);
      const fixtureDetail=(r?.id==='entry'&&state.entryBench)||(r?.id==='bedroom3'&&state.officeMode)||(r?.id==='kitchen'&&state.layout!=='existing')||(r?.id==='powder'&&state.vanityFinish!=='existing')||
        (r?.id==='primary-bath'&&state.suiteLayout!=='existing')||r?.id==='closet3'||r?.id==='closet4'||(closet&&l.r?.id===closet.id);
      const visible=l.site?Math.abs(p.x)<1&&Math.abs(p.y)<1:l.equipment?r?.id===l.equipment&&state.tool==='explore':whole?l.overview:!fixtureDetail&&!l.overview&&l.level===state.level&&inFocus(l.r.id)&&(!l.r.small||r)&&state.tool!=='furniture';
      l.el.style.display=visible?'':'none';
      if(!visible||labels.hidden)continue;
      let x=(p.x+1)*width/2,y=(1-p.y)*height/2;
      const anchorY=y;
      if(compactLabels||l.equipment||r===suite||whole){
        [x,y]=placeLabel(labelRects,x,y,l.el.offsetWidth,l.el.offsetHeight,width,height,l.lastY);
        l.lastY=y;
      }
      l.el.style.left=x+'px';l.el.style.top=anchorY+'px';
      l.el.style.translate='0 '+(y-anchorY)+'px';
    }
    const plan=!inside&&state.elev>=1.5;
    if(state.level==='basement'){
      el('furnace-side').setAttribute('aria-pressed',String(!!inside?.furnaceSide));
      el('service-gap').setAttribute('aria-pressed',String(!!inside?.serviceGap));
      el('heater-wall').setAttribute('aria-pressed',String(!!inside?.heaterWall));
      el('erv-close').setAttribute('aria-pressed',String(!!inside?.utilityEye));
    }
    el('3d').setAttribute('aria-pressed',String(!inside&&!plan));
    el('plan').setAttribute('aria-pressed',String(plan));
    el('left').hidden=el('right').hidden=!plan;
    el('inside').setAttribute('aria-pressed',String(!!inside));el('cut').disabled=!!inside;
    drawErvGuides(width,height);
    drawDuctLabels(width,height,wide);
    if(bake){
      renderer.shadowMap.needsUpdate=true;
      if(cuts.length){
        try{
          for(const [part,,solid] of cuts)part.visible=solid;
          renderer.render(scene,shadowOnly);
        }finally{
          for(const [part,visible] of cuts)part.visible=visible;
        }
      }
      bakedView=lightViewKey;
    }
    renderView();
    if(!root.dataset.ready){
      el('loading').hidden=true;
      root.dataset.ready='true';
    }
  }
  function photoOrbit(){
    if(state.level==='attic')return {az:.39,elev:.95,zoom:1.08};
    if(inBedroomHall())return {az:.85,elev:1.17,zoom:1.08};
    if(currentBath())return {az:-1.53,elev:1.03,zoom:1.06};
    if(state.room==='entry')return state.entryBench?{az:-.45,elev:.68,zoom:1.12}:{az:-.59,elev:1.05,zoom:1.06};
    if(state.room==='bedroom3')return state.officeMode?{az:-.58,elev:.84,zoom:1.08}:{az:-1.12,elev:.76,zoom:1.06};
    if(state.room==='bedroom4')return {az:1.16,elev:.76,zoom:1.06};
    if(inDining())return {az:.57,elev:.79,zoom:1.12};
    if(state.room==='powder')return {az:-1.86,elev:.27,zoom:1.17};
    if(state.room==='kitchen')return {az:.71,elev:.79,zoom:1.07};
    if(inLiving())return {az:currentGame()===hostingLayouts.darts ? .84 : -.75,elev:.78,zoom:1.06};
    if(inLaundry())return {az:.88,elev:.55,zoom:1.08};
    if(inGarage())return {az:-.52,elev:.85,zoom:1.07};
    if(state.room===bonusAccess.id)return {az:state.level==='family'?2.74:-.52,elev:.93,zoom:1.045};
    if(state.level==='family')return {az:-.47,elev:.88,zoom:1.09};
    if(state.level==='bonus')return state.bonusLayout==='studio'?{az:.43,elev:.63,zoom:1.08}:{az:.61,elev:.77,zoom:1.09};
    return basementCamera;
  }
  function focus(id,level=state.level,arrival){
    const keepInside=!!inside;
    state.outdoors='';
    state.level=level;state.room=id;state.zoom=1;
    if(keepInside&&eyePosition()){enterRoom();if(arrival)Object.assign(inside,arrival);}
    else if((id==='closet3'||id==='closet4')&&state.elev<1.5)Object.assign(state,{az:id==='closet3'?-1.05:1.05,elev:.77});
    else if(routePreview()){state.erv.view='overview';Object.assign(state,ductCamera);}
    else if(eyePosition()&&state.elev<1.5)Object.assign(state,photoOrbit());
    if(state.tool==='furniture'&&!bedroomIds.includes(furnitureRoom()))state.tool='explore';
    if(state.tool!=='furniture'&&(id===suite.id||id==='walk-in'))Object.assign(state,id===suite.id?suiteCamera:closetCamera);
    if(id==='primary-bath'&&state.suiteLayout!=='existing'&&state.elev<1.5)Object.assign(state,bathCamera());
    activePlan=plans[level]||plans.main;build();save();
  }
  function mode(tool){state.tool=tool==='furniture'?'furniture':'explore';if(tool==='furniture'){state.level='bedrooms';if(!bedroomIds.includes(furnitureRoom()))state.room='primary';state.az=0;state.elev=1.57;state.zoom=1;}build();save();}
  el('explore').addEventListener('click',()=>mode('explore'));
  el('furniture-tool').addEventListener('click',()=>mode('furniture'));
  function visit(place){
    const [level,id='']=place.split('/');
    if(level==='outdoors'){showYard(id);return;}
    if((level!=='house'&&!plans[level])||(id&&!roomFor(level,id)))return;
    inside=null;
    if(state.tool==='furniture')state.tool='explore';
    if(state.elev<1.5)Object.assign(state,level==='main'&&!id?mainCamera:{az:.56,elev:.86});
    focus(id,level);
  }
  el('visit').addEventListener('change',()=>visit(el('visit').value));
  function showYard(view='lot',changes={}){
    if(!Object.hasOwn(outdoorSite.views,view))return;
    if(!state.outdoors){
      const {level,room,az,elev,zoom,spread,tool}=state;
      returnView={level,room,az,elev,zoom,spread,tool,eye:inside&&{...inside}};
    }
    inside=null;
    Object.assign(state,{level:'house',room:'',spread:false,tool:'explore',outdoors:view},outdoorSite.camera(view),changes);
    settleExplosion();build();save();
  }
  el('outdoors').onchange=()=>{
    if(el('outdoors').checked){showYard();return;}
    const {eye,...previous}=returnView||{az:.82,elev:.66,zoom:1};
    inside=eye||null;Object.assign(state,previous,{outdoors:''});
    settleExplosion();build();save();
  };
  for(const [id,length] of Object.entries(tableSizes))el('table-'+id).onclick=()=>{
    state.tableLength=length;build();save();
  };
  el('chair-count').onchange=()=>{state.chairCount=+el('chair-count').value;build();save();};
  for(const key of Object.keys(loungeChairs))el('chair-'+key).onclick=()=>{
    const chairs=state.loungeChairs;
    state.loungeChairs=chairs.includes(key)?chairs.filter(id=>id!==key):[...chairs,key];
    build();save();
  };
  for(const key of Object.keys(hostingLayouts))el('game-'+key).onclick=()=>{
    state.game=key;
    if(inside)enterRoom(currentGame().view||currentGame().sofa);
    else if(state.elev<1.5)Object.assign(state,photoOrbit());
    build();save();
  };
  el('cue').onchange=()=>{state.cue=+el('cue').value;build();save();};
  el('cue-space').onchange=()=>{state.cueSpace=el('cue-space').checked;build();save();};
  el('play-view').onclick=()=>{enterRoom(currentGame().view);syncControls();draw();save();};
  el('sofa').onclick=()=>{
    const game=currentGame();
    if(state.livingLayout==='oak'&&game.lounge&&state.loungeChairs.length){
      enterRoom([[21.58,4.17,9.04],[11.5,1.66,8.04]]);
      inside.framing=1.56;
    }else enterRoom(game.sofa);
    syncControls();draw();save();
  };
  for(const [id,view] of Object.entries({
    'dining-entry':diningEntry,'dining-window':[[2.18,4.85,37.5],[8.16,2.15,31.36]],
    patio:[[9.77,4.6,1.64],[20.52,3.37,9]]
  }))el(id).onclick=()=>{enterRoom(view);syncControls();draw();save();};
  for(const [id,change] of Object.entries({
    day:{evening:false},evening:{evening:true}
  }))el('living-'+id).onclick=()=>{Object.assign(state,change);build();save();};
  el('laundry-open').onchange=build;
  for(const id of ['open','frame','roof'])el('attic-'+id).onclick=()=>{
    if(inside){inside=null;Object.assign(state,photoOrbit());}
    state.atticView=id;syncControls();draw();save();
  };
  el('attic-extra').onchange=()=>{state.atticExtra=el('attic-extra').checked;build();save();};
  el('office-mode').onchange=()=>{
    state.officeMode=el('office-mode').checked;
    if(inside)enterRoom();
    else if(state.elev<1.5)Object.assign(state,photoOrbit());
    build();save();
  };
  for(const down of [false,true])el(down?'murphy-down':'murphy-up').onclick=()=>{
    state.murphyDown=down;
    if(inside&&inside.officeChair)enterRoom();
    build();save();
  };
  el('office-chair').onclick=()=>{
    const desk=levelGroups.get('bedrooms').getObjectByName('Office desk');
    const point=(x,y)=>desk.localToWorld(new T.Vector3(x,y,0)).toArray();
    enterRoom([point(-3.38,3.72),point(.56,3.29)]);
    inside.framing=1.2;inside.officeChair=true;
    draw();save();
  };
  el('fold').addEventListener('change',()=>{
    state.rackFolded=el('fold').checked;
    build();save();
  });
  el('bench-fold').onchange=()=>{
    state.benchFolded=el('bench-fold').checked;
    build();save();
  };
  for(const name of Object.keys(studioScenes))el('light-'+name).addEventListener('click',()=>{
    state.lightScene=name;build();save();
  });
  el('light-plan').addEventListener('change',()=>{
    state.showLights=el('light-plan').checked;
    if(inside||state.room===bonusAccess.id){
      stopWalk();inside=null;state.room='';
      Object.assign(state,photoOrbit());syncControls();
    }
    draw();save();
  });
  el('at-slope').addEventListener('click',()=>{
    stopWalk();inside=null;
    Object.assign(state,{room:'',az:-Math.PI/2,elev:0,zoom:1});
    syncControls();draw();save();
  });
  for(const [id,view] of Object.entries({
    'at-desk':[[7.32,4.91,5.92],[11.6,2.87,3.65]],
    'at-sauna':[[7.76,4.64,3.06],[8.18,1.95,8.16]],
    'at-rack':[[rackCenter+1.18,4.16,9.04],[rackCenter,3.8,1.67]]
  }))el(id).addEventListener('click',()=>{
    stopWalk();state.room='';enterRoom(view);syncControls();draw();save();
  });
  el('bedroom').addEventListener('change',()=>{state.selected='';focus(el('bedroom').value,'bedrooms');});
  el('cut').addEventListener('change',()=>{state.cut=el('cut').checked;build();save();});
  el('daylight').onchange=()=>{
    state.softDaylightEnabled=el('daylight').checked;
    if(state.softDaylightEnabled&&inLiving())state.evening=false;
    build();save();
  };
  function ductView(view,trace=0){
    inside=null;
    state.erv.view=view;state.erv.trace=trace;
    Object.assign(state,ductViews[view]);
    syncErv();draw();save();
  }
  function traceDuct(id){
    const current=state.erv.trace===id?0:id;
    if(!inside&&(state.erv.view==='taps'&&[1,4].includes(id)||state.erv.view==='outside'&&[2,3].includes(id)))return ductView('overview',current);
    state.erv.trace=current;syncErv();draw();save();
  }
  for(const v of Object.keys(ductViews))el('duct-'+v).addEventListener('click',()=>ductView(v));
  for(let i=1;i<=4;i++)el('route-'+i).addEventListener('click',()=>traceDuct(i));
  el('duct-position').addEventListener('click',()=>{state.erv.setback=ervDefault.setback;state.erv.bottom=ervDefault.bottom;ductView('overview');});
  el('erv-adjust').addEventListener('toggle',syncErv);
  el('ducts').addEventListener('change',()=>{
    state.erv.ducts=el('ducts').checked;
    if(routePreview())return ductView('overview');
    state.erv.trace=0;state.erv.view='overview';
    if(!inside)Object.assign(state,basementCamera);
    syncErv();draw();save();
  });
  el('erv-access').addEventListener('change',()=>{state.erv.access=el('erv-access').checked;syncErv();draw();save();});
  el('erv-close').addEventListener('click',()=>{
    viewShelf();syncControls();draw();save();
  });
  el('heater-wall').addEventListener('click',()=>{
    enterRoom([[8.18,5.04,7.94],[9.9,3.48,1.46]]);
    inside.heaterWall=true;
    syncControls();draw();save();
  });
  el('furnace-side').addEventListener('click',()=>{
    enterRoom([[10.12,4.34,4.91],[4.14,3.74,3.75]]);
    inside.furnaceSide=true;
    syncControls();draw();save();
  });
  el('service-gap').addEventListener('click',()=>{
    enterRoom([[2.23,4.29,5.09],[3.15,3.44,1.04]]);
    inside.serviceGap=true;
    syncControls();draw();save();
  });
  for(const key of ['setback','bottom']){
    const slider=el('erv-'+key);
    slider.addEventListener('input',()=>{state.erv[key]=slider.valueAsNumber;syncErv();draw();});
    slider.addEventListener('change',save);
  }
  el('spread').addEventListener('change',()=>{state.spread=el('spread').checked;animateExplosion();save();});
  el('inside').addEventListener('click',()=>{stopWalk();enterRoom();syncErv();draw();save();});
  el('walk').addEventListener('click',walkStairs);
  for(const[id,action]of Object.entries({
    '3d':()=>{
      if(state.outdoors)Object.assign(state,outdoorSite.camera(state.outdoors));
      else if(routePreview())Object.assign(state,ductCamera);
      else if(eyePosition())Object.assign(state,photoOrbit());
      else if(state.room===suite.id)Object.assign(state,suiteCamera);
      else if(state.room==='walk-in')Object.assign(state,closetCamera);
      else if(state.room==='closet3'||state.room==='closet4')Object.assign(state,{az:state.room==='closet3'?-1.05:1.05,elev:.77,zoom:1});
      else if(state.room==='primary-bath'&&state.suiteLayout!=='existing')Object.assign(state,bathCamera());
      else if(state.level==='main'&&state.room==='kitchen'&&state.layout!=='existing')Object.assign(state,barCamera);
      else if(state.level==='main'&&!state.room)Object.assign(state,mainCamera);
      else{state.az=connected()?0.82:0.56;state.elev=connected()?0.66:0.86;state.zoom=1;}
    },
    plan:()=>{state.az=0;state.elev=Math.PI/2-.001;state.zoom=1;},
    left:()=>{state.az-=Math.PI/8;},
    right:()=>{state.az+=Math.PI/8;},
    in:()=>zoomBy(1.2),
    out:()=>zoomBy(1/1.2)
  }))el(id).addEventListener('click',()=>{
    stopWalk();
    if(timelineBase&&id!=='in'&&id!=='out')timelineBase.shot=null;
    if(inside&&(id==='3d'||id==='plan'))inside=null;
    if(routePreview()&&(id==='3d'||id==='plan')){state.erv.view='overview';syncErv();}
    action();draw();save();
  });
  function addPiece(kind){
    if(furniture.length>=24){status('This layout has 24 pieces. Remove a piece before adding another.');return;}
    if(el('bedroom').value!=='primary'&&furniture.filter(f=>f.room!=='primary').length+Math.max(0,...Object.values(suiteFurniture).map(a=>a.length))>=24){
      status('The other suite layouts already use the available furniture slots.');return;
    }
    const size=kind==='bed'?beds[el('bed-size').value]:kind==='dresser'?[60,20]:[24,18],f={id:uid(),room:el('bedroom').value,kind,w:size[0]/12,d:size[1]/12,x:0,z:0,angle:0};
    const poly=roomPoly('bedrooms',f.room),xs=poly.map(p=>p[0]),zs=poly.map(p=>p[1]);let preferred={x:(Math.min(...xs)+Math.max(...xs))/2,z:(Math.min(...zs)+Math.max(...zs))/2};
    const bed=furniture.find(b=>b.room===f.room&&b.kind==='bed');
    if(kind==='nightstand'&&bed){const b=footprint(bed),count=furniture.filter(n=>n.room===f.room&&n.kind==='nightstand').length;preferred={x:count%2?b.right+.3+f.w/2:b.left-.3-f.w/2,z:b.top+f.d/2+.2};}
    if(kind==='dresser')preferred={x:Math.min(...xs)+f.w/2+.28,z:Math.min(...zs)+f.d/2+.28};
    const placed=findSpot(f,preferred);if(!placed){status('There is no clear spot for that size. Try a smaller piece or move existing furniture.');return;}
    furniture.push(placed);state.selected=placed.id;build();save();
  }
  function changePiece(patch){const f=furniture.find(f=>f.id===state.selected);if(!f)return false;const next={...f,...patch};if(!fits(next)){status('Keep furniture inside the bedroom and clear of other pieces and wardrobe access.');return false;}Object.assign(f,next);draw();return true;}
  for(const kind of Object.keys(furnitureNames))el('add-'+kind).addEventListener('click',()=>addPiece(kind));
  el('item').addEventListener('change',()=>{state.selected=el('item').value;syncControls();draw();save();});
  function applyFootprint(patch,action){
    const f=furniture.find(f=>f.id===state.selected);if(!f)return;
    const placed=findSpot({...f,...patch},f);
    if(!placed){status('There is no clear space in this bedroom for that footprint.');return;}
    const shifted=placed.x!==f.x||placed.z!==f.z;
    Object.assign(f,placed);
    if(patch.w!==undefined)build();else{syncControls();draw();}
    save();status(furnitureNames[f.kind]+' '+action+'.'+(shifted?' Shifted to the nearest clear position.':''));
  }
  el('turn').addEventListener('click',()=>{
    const f=furniture.find(f=>f.id===state.selected);if(!f)return;
    const angle=(f.angle+90)%360;applyFootprint({angle},'rotated to '+angle+'°');
  });
  el('resize').addEventListener('click',()=>{if(!el('width').reportValidity()||!el('depth').reportValidity())return;const w=Number(el('width').value),d=Number(el('depth').value);if(w<12||d<12||w>144||d>144)return;applyFootprint({w:round(w/12),d:round(d/12)},'resized');});
  for(const [id,dx,dz]of [['move-left',-.5,0],['move-right',.5,0],['move-up',0,-.5],['move-down',0,.5]])el(id).addEventListener('click',()=>{const f=furniture.find(f=>f.id===state.selected);if(f&&changePiece({x:round(f.x+dx),z:round(f.z+dz)}))save();});
  el('remove-item').addEventListener('click',()=>{furniture=furniture.filter(f=>f.id!==state.selected);state.selected='';build();save();status('Piece removed.');});
  function ductAt(object){
    while(object&&!object.userData.ductId)object=object.parent;
    return object?.userData.ductId;
  }
  function rayAt(e){const b=renderer.domElement.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1),camera);return ray;}
  function pick(e,itemsOnly=false){
    if(yard){
      const hits=[];
      for(const part of modelRoot.children)if(part!==context)part.traverseVisible(o=>{if(o.isMesh)hits.push(o);});
      const hit=rayAt(e).intersectObjects(hits,false)[0];
      return hit?{...hit,level:'main',room:''}:null;
    }
    const targets=[];for(const [level,g]of levelGroups){if(!g.visible)continue;g.traverse(m=>{if(!m.isMesh)return;let current=m,visible=true,itemId='';while(current&&current!==modelRoot){visible=visible&&current.visible;if(current.userData.itemId)itemId=current.userData.itemId;current=current.parent;}if(visible&&(!itemsOnly||itemId))targets.push(m);});}
    for(const hit of rayAt(e).intersectObjects(targets,false)){
      if(renderer.clippingPlanes.some(p=>p.distanceToPoint(hit.point)<-.01))continue;
      let current=hit.object,level='',itemId='',room='';while(current&&current!==modelRoot){level=current.userData.level||level;itemId=current.userData.itemId||itemId;room=current.userData.roomId||current.userData.room?.id||room;current=current.parent;}
      if(!level)continue;const point=levelGroups.get(level).worldToLocal(hit.point.clone());
      if(!room)room=plans[level].rooms.find(r=>contains(roomPoly(level,r.id),point.x,point.z))?.id||plans[level].rooms.slice().sort((a,b)=>Math.hypot((a.label[0]-plans[level].origin[0])/plans[level].scale[0]-point.x,(a.label[1]-plans[level].origin[1])/plans[level].scale[1]-point.z)-Math.hypot((b.label[0]-plans[level].origin[0])/plans[level].scale[0]-point.x,(b.label[1]-plans[level].origin[1])/plans[level].scale[1]-point.z))[0]?.id||'';
      return {...hit,level,room,itemId};
    }
    return null;
  }
  function planePoint(e,level){const g=levelGroups.get(level),point=rayAt(e).ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),-g.position.y-.04),new T.Vector3());return point?g.worldToLocal(point):null;}
  function orbitControl(){
    const shot=timelineBase?.shot;
    if(shot?.orbit)return shot.orbit;
    if(!shot?.target||!shot.center||!stage.classList.contains('tl-crew'))return state;
    const dir=camera.getWorldDirection(new T.Vector3());
    const pivot=shot.target.clone().lerp(shot.center,shot.pullback);
    const depth=pivot.sub(camera.position).dot(dir);
    shot.orbit={target:camera.position.clone().addScaledVector(dir,depth),
      az:Math.atan2(-dir.x,-dir.z),elev:Math.asin(clamp(-dir.y,-1,1)),radius:camera.top,zoom:1};
    return shot.orbit;
  }
  function zoomBy(factor,anchor){
    const view=orbitControl();
    const previous=view.zoom,next=clamp(previous*factor,.65,zoomLimit());
    if(next===previous)return;
    const base=outdoorSite.views.lot[3];
    if(view===state&&state.outdoors==='lot'&&!inside&&next>base){
      const center=bounds.getCenter(new T.Vector3());
      const target=state.lotTarget?new T.Vector3().fromArray(state.lotTarget):center.clone();
      if(next>previous&&anchor){
        const point=pick(anchor)?.point;
        if(point)target.lerp(point,1-previous/next);
      }else if(next<previous){
        target.lerp(center,(1/next-1/previous)/(1/base-1/previous));
      }
      state.lotTarget=target.toArray();
    }
    view.zoom=next;
  }
  const pointers=new Map();let start=null,moved=0,pinchAnchor=null,drag=null,blocked=false;
  const canvas=renderer.domElement;
  let wheelTimer;
  function syncGestureLabels(){
    stage.classList.toggle('hm-interacting',pointers.size>0||!!wheelTimer);
  }
  canvas.addEventListener('touchmove',e=>{if(e.cancelable)e.preventDefault();},{passive:false});
  canvas.addEventListener('pointerdown',stopWalk);
  canvas.addEventListener('wheel',stopWalk);
  canvas.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    syncGestureLabels();
    start={x:e.clientX,y:e.clientY};moved=0;blocked=false;
    if(pointers.size>1){
      const [a,b]=pointers.values();
      pinchAnchor={clientX:(a.x+b.x)/2,clientY:(a.y+b.y)/2,distance:Math.hypot(a.x-b.x,a.y-b.y)};
      drag=null;moved=100;return;
    }
    const hit=state.tool==='furniture'?pick(e,true):null;
    if(hit?.itemId){state.selected=hit.itemId;const f=furniture.find(f=>f.id===hit.itemId),point=planePoint(e,'bedrooms');if(point)drag={id:f.id,x:f.x,z:f.z,point};syncControls();draw();canvas.dataset.drag='true';}
  });
  canvas.addEventListener('pointermove',e=>{
    if(!pointers.has(e.pointerId))return;
    const last=pointers.get(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(drag&&pointers.size===1){const point=planePoint(e,'bedrooms'),f=furniture.find(f=>f.id===drag.id);if(point&&f){const next={...f,x:Math.round((drag.x+point.x-drag.point.x)*4)/4,z:Math.round((drag.z+point.z-drag.point.z)*4)/4};blocked=!fits(next);if(!blocked)Object.assign(f,next);}moved+=Math.hypot(e.clientX-last.x,e.clientY-last.y);}
    else if(pointers.size===2&&pinchAnchor){
      const [a,b]=pointers.values(),distance=Math.hypot(a.x-b.x,a.y-b.y);
      if(pinchAnchor.distance)zoomBy(distance/pinchAnchor.distance,pinchAnchor);
      pinchAnchor.distance=distance;
      moved=100;
    }
    else{
      const dx=e.clientX-last.x,dy=e.clientY-last.y;
      if(inside){inside.yaw-=dx*.005;inside.pitch=clamp(inside.pitch+dy*.005,-1.42,1.42);}
      else if(dx||dy){const view=orbitControl();view.az-=dx*.008;view.elev=clamp(view.elev+dy*.006,.25,1.57);}
      moved+=Math.hypot(dx,dy);
    }
    draw();
  });
  function releasePointer(e){
    if(!pointers.delete(e.pointerId))return;
    syncGestureLabels();
    pinchAnchor=null;
    if(e.type!=='pointerup'){
      start=null;if(drag)save();drag=null;canvas.dataset.drag='false';return;
    }
    if(drag){status(blocked?'Kept the last clear position. Allow room for walls, furniture and wardrobe access.':'Piece positioned.');drag=null;canvas.dataset.drag='false';save();}
    else if(start&&moved<5&&!stage.classList.contains('tl-playing')){
      const hit=pick(e);
      if(hit&&timelineBase)timelineBase.shot=null;
      if(hit&&state.outdoors){
        const {x,z}=hit.point;
        const roof=x>24.5&&x<47.4&&z>=20&&z<40&&hit.point.y>8.3;
        const well=wells.some(w=>Math.abs(x-w.x-(w.side?1.6:0))<2.6&&Math.abs(z-w.z+(w.side?0:1.6))<2.6);
        const garageSide=(x>50&&z<32&&z>=-21)||(x>45.4&&x<50.5&&z>=16&&z<36);
        if(x>=-1.5&&x<=24.5&&z>=-1.7&&z<=41.9&&hit.point.y>=17.5)visit('attic');
        else showYard(roof?'solar':well?'wells':x>34&&x<54&&z< -10&&z> -27?'shed':garageSide?'ramp':
          x>24&&z<16&&z>-6?'service':z>36?'front':z< -20?'back':x<0?'side':z<2?'patio':'lot');
      }
      else if(hit&&routePreview()&&ductAt(hit.object))traceDuct(ductAt(hit.object));
      else if((hit?.level==='basement'||hit?.level==='attic')&&state.tool==='explore'&&!openingView){
        if(state.level!==hit.level)focus('',hit.level);
      }
      else if(hit&&state.tool==='explore'&&!openingView)focus(hit.room,hit.room===bonusAccess.id&&splitLevel(state.level)?state.level:hit.level);
    }
    else save();start=null;
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,releasePointer);
  canvas.addEventListener('wheel',e=>{
    e.preventDefault();
    clearTimeout(wheelTimer);
    const preview=!!timelineBase;
    wheelTimer=setTimeout(()=>{wheelTimer=null;syncGestureLabels();if(!preview)save();},250);
    syncGestureLabels();
    zoomBy(Math.exp(-e.deltaY*.001),e);draw();
  },{passive:false});
  canvas.addEventListener('webglcontextrestored',requestRedraw);
  document.addEventListener('visibilitychange',requestRedraw);
  window.addEventListener('pageshow',e=>{if(e.persisted)requestRedraw();});
  new ResizeObserver(()=>{
    if(renderWidth!==stage.clientWidth||renderHeight!==stage.clientHeight)draw();
  }).observe(stage);
  new MutationObserver(()=>build()).observe(document.documentElement,{attributes:true,attributeFilter:['class','style','data-theme']});
  function verify(){
    if(!stage.clientWidth||!stage.clientHeight)scene.updateMatrixWorld(true);
    if(yard){
      if(!connected()||!state.outdoors||!houseBatches.get('outdoors')?.proxies.length)throw new Error('Missing outdoor scene');
      const driveway=yard.getObjectByName('Driveway').geometry,p=driveway.attributes.position;
      let garage=-Infinity,street=-Infinity;
      for(let i=0;i<p.count;i++){
        if(p.getZ(i)<38.2)garage=Math.max(garage,p.getY(i));
        if(p.getZ(i)>84.99)street=Math.max(street,p.getY(i));
      }
      if(!(garage>street)||Math.abs(garage-street-outdoorSite.driveDrop)>.01)throw new Error('Check driveway drop from garage to street');
      if(Math.abs(garage-garageFloor)>.02)throw new Error('Driveway must meet the garage slab');
      const site=houseBatches.get('outdoors').proxies;
      const heightAt=(x,z,y)=>new T.Raycaster(new T.Vector3(x,y,z),new T.Vector3(0,-1,0)).intersectObjects(site,false)[0]?.point.y;
      const bath=openingGeometry({room:'bedrooms/hall-bath',wall:467,id:16,existing:true,w:29.5,h:21.5});
      const sillZ=(bath.lo-plans.bedrooms.origin[1])/plans.bedrooms.scale[1]-.04;
      const gap=placement.bedrooms[1]+FINISHED_FLOOR+bath.sill-.055-heightAt(23.38,sillZ,16.99);
      if(!(gap>.05&&gap<.55))throw new Error('Garage roof must pass just below the hall bath sill');
      const landingHead=placement.bedrooms[1]+FINISHED_FLOOR+6.8;
      if(!(heightAt(23.38,15.8,16.99)>landingHead&&heightAt(23.38,19.35,16.99)>landingHead))
        throw new Error('Garage roof must cover the upper stair landing');
      for(const [y,z] of [[11,31],[15.1,20],[13.5,11]]){
        const gable=new T.Raycaster(new T.Vector3(48,y,z),new T.Vector3(-1,0,0),0,3).intersectObjects(site,false)[0];
        if(gable?.object.material!==materials.siding)throw new Error('Missing wood siding at garage gable');
      }
      if(!(heightAt(46.05,25,8)<0&&heightAt(47.5,19.95,8)<0&&heightAt(47.5,25,8)>7))
        throw new Error('Wood shed must stand clear of the garage and retaining wall');
      for(const z of [29.59,29.61]){
        const join=new T.Raycaster(new T.Vector3(50,3,z),new T.Vector3(-1,0,0),0,1);
        if(!join.intersectObjects(site,false).length)throw new Error('Bin fence must meet the wood shed');
      }
      if(!(heightAt(47.5,31.8,8)<4.5&&heightAt(47.5,34,8)>4.75&&heightAt(47.5,36,8)<0))
        throw new Error('Check open bin enclosure and driveway gate access');
      for(const [x,z] of [[32,43],[32,50],[17,61],[13,77]]){
        const surface=heightAt(x,z,2);
        if(!(Math.abs(surface-(garage+outdoorSite.grade(z)))<.02))throw new Error('Driveway surface off grade at '+z);
      }
      if(!(heightAt(15,63,2)-heightAt(13,80,2)>4.9&&garage-heightAt(32,45,2)<.5))throw new Error('Check steep approach and garage apron');
      const patio=[[18.7,-6],[20.9,-6],[22.5,-6.4],[23.9,-7.2],[25,-8.4],[25.95,-9.8]];
      let last=heightAt(17,-6,4);
      for(const [x,z] of patio){
        const y=heightAt(x,z,4);
        if(!(y-last>.44&&y-last<.59))throw new Error('Interrupted patio step at '+x+', '+z);
        last=y;
      }
      if(Math.abs(heightAt(26.55,-10.9,4)-last)>.1)throw new Error('Patio steps must meet the garden path');
      for(const [x,z] of [[18.7,-6],[20.9,-6],[24.15,-2.1]]){
        const roof=heightAt(x,z,10);
        if(!(roof>7.4&&roof<8.6))throw new Error('Missing patio roof extension at '+x+', '+z);
      }
      if(!(heightAt(25,-8.4,10)<4&&heightAt(26.8,-.36,10)<7))throw new Error('Patio roof over garden turn or rear AC');
      const lower=heightAt(-7,-13.62,6),upper=heightAt(-7,-17.31,6);
      if(!(lower>1.5&&lower<3&&upper>lower+2))throw new Error('Missing second retaining wall behind the garden well');
      for(const [x,z] of [[25,-17.9],[32,-19.65],[38.6,-21.3],[43.98,-22.645]]){
        if(![-.5,.5].every(d=>Math.abs(heightAt(x,z+d,5)-4.32)<.05)||!(Math.abs(heightAt(x,z-1.7,5)-4.15)<.05))
          throw new Error('Lower wall must run parallel to the upper wall up to the shed');
      }
      if(!(Math.abs(heightAt(43.98,-25.95,5.8)-5.62)<.05))throw new Error('Missing upper wall at shed corner');
      const terraceHeight=depth=>heightAt(19,-depth,18);
      let grass=terraceHeight(32);
      for(const [near,far,face] of [[43,47,49],[51,56,58.5],[67,69,70.5]]){
        const y=terraceHeight(near),cap=terraceHeight(face);
        if(!(y>grass+.8&&Math.abs(terraceHeight(far)-y)<.08&&cap>y+1))
          throw new Error('Check backyard terrace and retaining wall at '+face);
        grass=y;
      }
      if(!(terraceHeight(74)>grass+4&&heightAt(-10,-51,18)>heightAt(-10,-45,18)+1.2))
        throw new Error('Missing rear bank or grassy rise beside the terrace');
      const bankHeight=x=>heightAt(x,-73,18);
      if(!(bankHeight(25)<grass+4&&bankHeight(32)>grass&&bankHeight(45)<grass&&bankHeight(61)<grass-4))
        throw new Error('Rear wall should end halfway and fall away toward the shed-side neighbor');
      const pole=yard.getObjectByName('Shed pole')?.position;
      if(!pole||pole.x<=53.4||pole.z>=-26.8)throw new Error('Pole must clear the far rear corner of the shed roof');
      if(!(Math.abs(heightAt(41.6,-20,5)-3)<.15))throw new Error('Blocked footbridge landing');
      for(const [x,z] of [[40,-11.75],[40.65,-15.25],[41.42,-18.25]]){
        if(!(Math.abs(heightAt(x,z,4)-3.1)<.03))throw new Error('Footbridge must be level with the garden path');
      }
      const bed=heightAt(40.7,-15.25,2.6);
      if(!(bed>.3&&bed<2.2))throw new Error('Missing drainage ditch below the bridge');
      const entry=new T.Raycaster(new T.Vector3(41,5.45,-20),new T.Vector3(1,0,0),0,4);
      if(entry.intersectObjects(site,false)[0]?.object.material!==materials.trunk)throw new Error('Shed door must face the bridge');
      for(const {x,z,side} of wells){
        const height=d=>heightAt(x+(side?d:0),z-(side?0:d),4);
        const ray=new T.Raycaster(new T.Vector3(x+(side?1:0),2.4,z-(side?0:1)),new T.Vector3(side?-1:0,0,side?0:1),0,.99);
        if(ray.intersectObjects(site,false).length)throw new Error('Landscape blocks basement glazing');
        if(!(height(1.3)<1.76&&height(2.9)>2.8))throw new Error('Window well needs an open recess and rim');
      }
      for(const run of [[[-17,6],[-19,-3],[-21,-12],[-21,-15]],[[52,17],[54,6],[56,-5],[57,-13],[57,-22]]]){
        let last=-Infinity;
        for(const [x,z] of run){
          const y=heightAt(x,z,6);
          if(!(y>last))throw new Error('Check side ramp grade at '+x+', '+z);
          last=y;
        }
      }
      const n=outdoorSite.planting(state.spacing);
      for(const run of [n.base,n.extra])if(run.list.length!==run.counts[0]+run.counts[1])throw new Error('Check planting quantities');
      if(state.wrap&&!state.privacy)throw new Error('Front extension without the base screen');
      if(!!gate!==(state.gate!=='existing'))throw new Error('Check front gate selection');
      if(gate&&!gateFrame){
        const panel=new T.Box3().setFromObject(gate);
        const setback=driveway.boundingBox.max.z-gate.position.z;
        if(setback<2||setback>4)throw new Error('Check gate distance from curb');
        if(state.gate==='open'?panel.min.x<20||panel.max.x>34:panel.min.x>9.5||panel.max.x<19)
          throw new Error('Check sliding gate travel across the driveway');
        if(state.wrap&&state.grown)for(const x of [21.25,27,32.6]){
          const sight=new T.Raycaster(new T.Vector3(x,gate.position.y+2,driveway.boundingBox.max.z),new T.Vector3(0,0,-1),0,setback-.3);
          if(!sight.intersectObjects(site,false).length)throw new Error('Front hedge must screen the open gate');
        }
      }
      const faces=houseBatches.get('outdoors').originals.filter(m=>m.userData.solarPanel);
      if(faces.length!==(state.solar?state.panels:0))throw new Error('Check garage panel count');
    }
    for(const [bedroom,x,z,side] of [['bedroom3',632,705,-1],['bedroom4',677,605,1],['hall',659,313,1],['hall',736,404,-1]]){
      const partition=plans.bedrooms.walls.find(([a,start,b,end])=>a===x&&b===x&&start<z&&end>z);
      const gaps=partition?.[4]||[];
      if(gaps.length!==1||gaps[0][0]>=z||gaps[0][1]<=z||gaps[0][2]!=='door')throw new Error('Check the closet opening for '+bedroom);
      const floor=levelGroups.get('bedrooms');
      if(!floor)continue;
      const p=plans.bedrooms;
      const doors=floor.children.filter(o=>o.userData.fixtureRoom===bedroom&&o.userData.fixture?.type==='closet-doors'&&
        Math.abs(o.position.x*p.scale[0]+p.origin[0]-x)<.01);
      const door=doors[0];
      if(doors.length!==1||!door.children.length||Math.abs(Math.sin(door.rotation.y)-side)>.001||
        Math.abs(door.children[0].geometry.parameters.width*p.scale[1]-(gaps[0][1]-gaps[0][0]))>.01||
        Math.abs(door.position.z*p.scale[1]+p.origin[1]-(gaps[0][0]+gaps[0][1])/2)>.01)throw new Error('Missing or reversed closet doors for '+bedroom);
    }
    for(const {valid,h,w,drawing} of openingView?[openingView]:liveOpenings.values()){
      if(!valid||(!openingView&&drawing.h===undefined))continue;
      if(!(Math.abs(h-drawing.h)<.01&&Math.abs(w-drawing.w)<.01))throw new Error('Opening does not match the renovation schedule');
    }
    for(const [key,option] of Object.entries(suiteLayouts)){
      const hallPoly=option.plan.rooms.find(r=>r.id==='hall-bath').poly;
      const hall=option.plan.fixtures.filter(([,x,z,w,d])=>contains(hallPoly,x+w/2,z+d/2));
      if(hall.filter(f=>f[0]==='tub'&&f[6]?.screen).length!==1||hall.some(f=>f[0]==='shower'))throw new Error('Missing hall bathtub with sliding doors in '+option.name);
      if(key==='existing')continue;
      const rooms=option.plan.rooms.filter(r=>suite.rooms.includes(r.id));
      const vertices=[...suite.poly,...rooms.flatMap(r=>r.poly)];
      const midpoints=axis=>{
        const coords=[...new Set(vertices.map(p=>p[axis]))].sort((a,b)=>a-b);
        return coords.slice(1).map((n,i)=>(n+coords[i])/2);
      };
      for(const x of midpoints(0))for(const z of midpoints(1)){
        if(rooms.filter(r=>contains(r.poly,x,z)).length!==Number(contains(suite.poly,x,z)))throw new Error('Gap or overlap in '+option.name);
      }
      const bath=rooms.find(r=>r.id==='primary-bath');
      const fixtures=option.plan.fixtures.filter(([,x,z,w,d])=>contains(bath.poly,x+w/2,z+d/2));
      for(const type of ['toilet','vanity','suite-shower']){
        if(fixtures.filter(f=>f[0]===type).length!==1)throw new Error('Missing or duplicated '+type+' in '+option.name);
      }
      const storage=option.plan.fixtures.filter(f=>f[0]==='wardrobe');
      if(fixtures.find(f=>f[0]==='vanity')[6]?.bowls!==2||fixtures.some(f=>f[0]==='tub')||!storage.length)throw new Error('Suite fixture requirements changed in '+option.name);
      const shower=showerDimensions(option.plan);
      if(Math.min(shower.clearWidth,shower.clearDepth)<4)throw new Error('Shower needs a clear four-foot square in '+option.name);
      if(key==='gallery'){
        const [,x,z,,d,angle,options]=storage[0],bedroom=rooms.find(r=>r.id==='primary');
        if(angle!==-90||!(options?.aisle>=3)||options.bays!==4)throw new Error('Wardrobe fronts must face the reserved bedroom aisle');
        const aisleEdge=x-options.aisle*option.plan.scale[0];
        if(option.plan.walls.some(([x1,z1,x2,z2])=>x2>aisleEdge&&x1<x&&z2>z&&z1<z+d))throw new Error('A wall crosses the wardrobe aisle');
        for(let depth=.2;depth<=3;depth+=.2)for(let pz=z+1;pz<z+d;pz+=3){
          if(!contains(bedroom.poly,x-depth*option.plan.scale[0],pz))throw new Error('A wardrobe bay is blocked by a partition');
        }
      }
      for(const [,x,z,w,d] of fixtures){
        if(![[x,z],[x+w,z],[x,z+d],[x+w,z+d]].every(([a,b])=>contains(bath.poly,a,b)))throw new Error('Bath fixture crosses a wall in '+option.name);
      }
    }
    const kitchenBoundary=plans.main.rooms.find(r=>r.id==='kitchen').poly;
    for(const [key,layout] of Object.entries(kitchenLayouts)){
      if(key==='existing')continue;
      const list=layout.fixtures,units=type=>list.filter(f=>f[0]===type);
      const tower=units('appliance-tower'),cook=units('invisacook'),sink=units('sink-base');
      if(tower.length!==1||cook.length!==1||sink.length!==1||units('microwave').length+Number(tower[0][6]?.stacked===true)!==1)throw new Error('A kitchen appliance is missing or duplicated in '+key);
      if(units('soffit').length||units('stove').length||!units('upper').length||units('upper').some(u=>Math.abs(u[6].bottom+u[6].height-8)>.001))throw new Error('Unexpected stove, soffit or cabinet height in '+key);
      const footprintModules=list.filter(f=>['appliance-tower','counter','sink-base','dishwasher','fridge'].includes(f[0]));
      const overlaps=(f,g)=>f[1]<g[1]+g[3]&&f[1]+f[3]>g[1]&&f[2]<g[2]+g[4]&&f[2]+f[4]>g[2];
      for(const [i,f] of footprintModules.entries()){
        const [,x,z,w,d]=f;
        if(![[x,z],[x+w,z],[x,z+d],[x+w,z+d]].every(p=>contains(kitchenBoundary,...p))||footprintModules.slice(i+1).some(g=>overlaps(f,g)))throw new Error('Kitchen cabinet footprint conflict in '+key);
      }
      const [,x,z,w,d]=cook[0];
      if(!units('counter').some(([,cx,cz,cw,cd])=>x>=cx&&x+w<=cx+cw&&z>=cz&&z+d<=cz+cd))throw new Error('Induction module needs a continuous counter in '+key);
      if(units('hood').length!==1||units('hood')[0]!==wallHood||Math.abs(x+w/2-wallHood[1]-wallHood[3]/2)>3||Math.abs(z+d/2-wallHood[2]-wallHood[4]/2)>1)throw new Error('Cooktop must use the existing wall duct in '+key);
      const crossesBarFace=([,x,z,w])=>x<barOpening[1]&&x+w>barOpening[0]&&z>=330&&z<371;
      if(units('breakfast-bar').length!==1||[...units('upper'),...tower].some(crossesBarFace))throw new Error('Bar sightline is obstructed in '+key);
    }
    for(const [name,p]of Object.entries(plans)){
      if(p.scale.some(s=>s<=0)||p.outline.length<3)throw new Error('Invalid scale or outline: '+name);
      const ids=new Set();for(const r of p.rooms){if(ids.has(r.id)||r.poly.length<3)throw new Error('Invalid room: '+r.id);ids.add(r.id);}
      for(const[x1,z1,x2,z2,holes=[]]of p.walls){let end=x1===x2?z1:x1;for(const[a,b]of holes){if(a<end||b<=a||b>(x1===x2?z2:x2))throw new Error('Invalid opening: '+name);end=b;}}
    }
    const roomBounds=(level,name)=>new T.Box3().setFromObject(level.getObjectByName(name));
    if(levelGroups.has('bedrooms')&&state.officeMode&&state.level==='bedrooms'&&(!state.room||state.room==='bedroom3')){
      const level=levelGroups.get('bedrooms');
      const bed=roomBounds(level,'Murphy bed'),desk=roomBounds(level,'Office desk'),chair=roomBounds(level,'Lounge chair');
      if(bed.max.x>7.6||bed.min.z>27||(bed.max.z>34)!==state.murphyDown||
         desk.min.z-bed.max.z<2.8||chair.min.z-bed.max.z<2.8||desk.max.x>7.5||
         desk.intersectsBox(chair)||chair.min.x<.25||chair.max.z>40||desk.max.z>40||
         (state.murphyDown?desk.max.z<39.8||chair.max.z<39.6:desk.max.z>37.1)||
         furniture.some(f=>f.room==='bedroom3'&&itemGroups.has(f.id)))
        throw new Error('Check the Bedroom 3 office layout and clearance around the Murphy bed');
    }
    const familyGroup=levelGroups.get('family');
    if(familyGroup&&state.level==='family'){
      const sofa=roomBounds(familyGroup,'Sectional'),table=roomBounds(familyGroup,'Oak table');
      if(table.max.x>=sofa.min.x||sofa.min.z<4||Math.abs(sofa.max.z-(garageZ-familyZ-.234))>.01||
        familyGroup.getObjectsByProperty('name','Slat chair').length!==4)
        throw new Error('Check family room seating and the route from the stairs');
    }
    const mainGroup=levelGroups.get('main');
    if(mainGroup){
      mainGroup.updateWorldMatrix(true,true);
      const leaves=mainGroup.getObjectsByProperty('name','Split door leaf');
      if(leaves.length!==6||leaves.some(leaf=>Math.abs(leaf.geometry.parameters.width*12-16)>.01))
        throw new Error('Check the three split doors between the dining area, kitchen, living room and foyer');
      if(mainGroup.getObjectsByProperty('name','Foyer closet door').length!==2)throw new Error('Check the double doors beside the garage entry');
      if(state.level==='main'&&(!state.room||state.room==='entry')){
        const seat=mainGroup.getObjectByName('Entry shoe bench');
        const storage=mainGroup.getObjectByName('Entry coat storage');
        const hooks=mainGroup.getObjectsByProperty('name','Entry coat hook');
        const doors=mainGroup.getObjectsByProperty('name','Entry cabinet door');
        if(!!seat!==!!state.entryBench||!!storage!==!!seat||hooks.length!==(seat?4:0)||doors.length!==(seat?3:0))
          throw new Error('Check entry bench, coat hooks and cabinet preview');
        if(seat){
          const b=new T.Box3().setFromObject(seat),upper=new T.Box3().setFromObject(storage);
          if(b.min.x<18.15||b.max.x>22.8||b.min.z<19.46||b.max.z>21||
              Math.abs(b.max.y-FINISHED_FLOOR-1.5)>.01||Math.abs(b.min.y-FINISHED_FLOOR)>.01||
              Math.abs(upper.min.y-b.max.y)>.01||Math.abs(upper.max.y-FINISHED_FLOOR-CEILING_HEIGHT)>.01||
              Math.abs(upper.min.x-b.min.x)>.01||Math.abs(upper.max.x-b.max.x)>.01||upper.max.z>b.max.z)
            throw new Error('Check built-in alignment between the stairs and the ceiling');
        }
      }
      if(state.level==='main'){
        const floorAt=x=>new T.Raycaster(new T.Vector3(x,1,31.1),new T.Vector3(0,-1,0))
          .intersectObject(mainGroup,true)[0]?.point.y;
        const foyer=floorAt(26),step=floorAt(27.6),bay=floorAt(29);
        if(!(Math.abs(foyer-step)<.01&&foyer-bay>.4&&foyer-bay<.7))
          throw new Error('Expected one step up from the garage slab into the entry');
      }
      if(inGarage()){
        const brick=roomBounds(mainGroup,'Garage brick wall'),post=roomBounds(mainGroup,'Garage column');
        if(brick.min.x>27.1||brick.max.x<45.35||brick.max.y<post.max.y-.1)throw new Error('Brick must cover both bays up to the low ceiling');
        const above=new T.Raycaster(new T.Vector3(31,6.35,16.8),new T.Vector3(0,0,-1),0,1.6);
        if(above.intersectObject(mainGroup,true).length)throw new Error('Garage wall extends above brick in cutaway');
        for(const x of [31.98,41]){
          const bay=new T.Raycaster(new T.Vector3(x,1.5,37),new T.Vector3(0,0,-1),0,20.5);
          if(bay.intersectObject(mainGroup,true).length)throw new Error('Check clear garage bay at '+x);
        }
      }
      if(inLaundry()&&roomBounds(mainGroup,'Mop bucket').max.y>=roomBounds(mainGroup,'Cordless vacuum').min.y)
        throw new Error('Check the vacuum mount above the bucket');
      if(state.level==='main'){
        const entry=roomMeshes.find(m=>m.userData.room.id==='entry');
        const surfaces=[baseFloors.get('main'),entry,...stairGroups];
        const heights=x=>new T.Raycaster(new T.Vector3(x,7,17.55),new T.Vector3(0,-1,0))
          .intersectObjects(surfaces,true).map(hit=>hit.point.y);
        const drop=-placement.basement[1];
        for(let i=1;i<=5;i++){
          const [top]=heights(18.15+(i-.5)*(familyX-18.15)/5);
          if(!(Math.abs(top-(FINISHED_FLOOR-drop*i/6))<.01))throw new Error('Check basement step '+i+' from foyer');
        }
        const turn=heights(24.75);
        if(![placement.family[1],-drop].every(y=>turn.some(h=>Math.abs(h-y-FINISHED_FLOOR)<.01))||turn.some(h=>Math.abs(h)<.1))
          throw new Error('Check stacked stair landings beyond the foyer');
      }
      const laundry=laundryLayouts[state.laundryLayout],washer=mainGroup.getObjectByName('Front-load washer'),dryer=mainGroup.getObjectByName('Stacked dryer');
      const storageShown=state.laundryLayout!=='existing'&&state.laundryStorage;
      const wireShelf=mainGroup.children.some(o=>o.userData.fixture?.type==='shelf-stack');
      if(wireShelf===storageShown)throw new Error('The utility sink replaces the laundry wire shelf');
      if(inLaundry()&&!state.removeChute){
        const pantry=roomBounds(mainGroup,'Pantry door'),chute=roomBounds(mainGroup,'Laundry chute');
        if(Math.abs(pantry.max.x-chute.max.x)>.01)throw new Error('Check flush laundry chute and pantry fronts');
      }
      for(const name of ['Laundry tall cabinet','Laundry utility sink','Robot vacuum','Vacuum dock']){
        if(!!mainGroup.getObjectByName(name)!==storageShown)throw new Error('Check laundry preview for '+name);
      }
      if(state.laundryLayout==='existing'){
        if(washer||dryer||!mainGroup.children.some(o=>o.userData.fixture?.type==='washer'))throw new Error('Original laundry appliances missing');
      }else if(!washer||!dryer||washer.parent!==dryer.parent||dryer.position.y<=washer.position.y||
        washer.geometry.parameters.width!==laundry.width||mainGroup.children.some(o=>['washer','dryer'].includes(o.userData.fixture?.type))){
        throw new Error('Check the laundry stack and its footprint');
      }else{
        const door=washer.parent.getObjectByName('Washer door');
        const top=washer.parent.position.y+laundry.height/12;
        if(!washer.parent.getObjectByName('Laundry pedestal')||Math.abs(top-FINISHED_FLOOR-CEILING_HEIGHT)>.001)
          throw new Error('Check the ceiling-height laundry preview');
        const left=(washer.parent.position.x-.23)*12-laundry.width/2;
        if(Math.abs(left-1)>.01)throw new Error('Check the laundry stack at the left wall');
        const reach=door.position.z+2*door.position.x*Math.sin(door.rotation.y);
        if(inLaundry()&&el('laundry-open').checked&&Math.abs(reach-laundry.open)>.01)throw new Error('Laundry door swing disagrees with the open depth');
      }
      const sideDoor=mainGroup.getObjectByName('Kitchen side door');
      if(!sideDoor||sideDoor.geometry.parameters.width!==3||Math.abs(sideDoor.position.z-13.41)>.05)throw new Error('Check the kitchen side door at the laundry corner');
      const partitions=[];
      const set=mainGroup.children.find(o=>o.userData.roomId==='dining');
      if(set){
        const top=set.children.filter(o=>o.name==='Seno top');
        const width=Math.max(...top.map(o=>o.position.x+o.geometry.parameters.width/2))-Math.min(...top.map(o=>o.position.x-o.geometry.parameters.width/2));
        if(Math.abs(width*12-state.tableLength)>.01||set.children.filter(o=>o.name==='Nosh').length!==state.chairCount)throw new Error('Dining set does not match the selected length or seating');
      }
      if(state.level==='main'||houseGeometry()){
        const lounge=mainGroup.children.find(o=>o.userData.roomId==='living');
        const insert=mainGroup.getObjectByName(stoveFinishes[state.stoveFinish]?.wood?'Wood stove':'Corner insert');
        if(!!mainGroup.getObjectByName('Wall flue')!==(state.stoveFinish==='freestanding')||
           !!mainGroup.getObjectByName('Brick arch')!==(state.stoveFinish==='arched'))throw new Error('Stove connection does not match its preview');
        if(state.stoveFinish==='existing'?!!insert:!insert||Math.abs(insert.position.y*12-stoveHeights[state.stoveHeight])>.01)throw new Error('Corner stove does not match its preview');
        if(!set||!!lounge!==(state.livingLayout==='oak'))throw new Error('Main-floor furnishings do not match the selected layout');
        if(lounge){
          const seats={'Three-seat sofa':3,'Swivel chair':1,'Eames Lounge Chair':1,Pouf:1};
          const count=lounge.children.reduce((total,o)=>total+(seats[o.name]||0),0);
          const added=currentGame().lounge?state.loungeChairs:[];
          const socialSeats=added.length===3?4:5;
          if(!lounge.getObjectByName('Eames Lounge Chair')||count!==({social:socialSeats,board:10,darts:7,pool:3,fireside:4})[state.game])throw new Error('Unexpected seating for '+state.game);
          for(const [key,{name}] of Object.entries(loungeChairs)){
            if(!!lounge.getObjectByName(name)!==added.includes(key))throw new Error('Check living room chair '+name);
          }
          if(state.game!=='pool'){
            const couch=lounge.children.find(o=>o.name==='Three-seat sofa'&&o.rotation.y===Math.PI);
            const gap=couch&&22.41-couch.position.x-1.55;
            if(!couch||gap<0||gap>.2)throw new Error('Check sofa against the oak wall');
          }
          if(state.game==='darts'){
            const face=mainGroup.getObjectByName('Steel-tip board'),line=lounge.getObjectByName('Throw line');
            const distance=line&&face&&(line.position.x+line.geometry.parameters.width/2-face.position.x)*12;
            if(!distance||Math.abs(distance-93.25)>.01||Math.abs((face.position.y-.04)*12-68)>.01)throw new Error('Check dartboard height and throw line');
          }
          if(state.game==='pool'){
            const field=lounge.getObjectByName('Pool playfield')?.geometry.parameters;
            if(!field||Math.abs(field.width*12-68)>.01||Math.abs(field.depth*12-32)>.01)throw new Error('Check pool playing area');
          }
        }
      }
      mainGroup.traverse(o=>{if(o.userData.wall)partitions.push(o);});
      const towardLaundry=new T.Vector3(-1,0,0).transformDirection(mainGroup.matrixWorld);
      const wallAt=z=>new T.Raycaster(mainGroup.localToWorld(new T.Vector3(4.95,2,z)),towardLaundry,0,1).intersectObjects(partitions,false).length>0;
      if(!wallAt(11.95)||wallAt(14.1))throw new Error('Living-room wall or adjoining doorway disagrees with the main-floor plan');
    }
    const kitchen=kitchenLayouts[state.layout].fixtures,fridge=kitchen.find(f=>f[0]==='fridge');
    for(const counter of kitchen.filter(f=>f[0]==='counter')){
      if(fridge[1]<counter[1]+counter[3]&&fridge[1]+fridge[3]>counter[1]&&fridge[2]<counter[2]+counter[4]&&fridge[2]+fridge[4]>counter[2])throw new Error('Fridge overlaps a counter');
    }
    for(const[level,g]of levelGroups)for(const f of g.children.filter(c=>c.userData.fixture)){
      const spec=f.userData.fixture,p=plans[level];
      if(level==='main'&&f.userData.fixtureRoom==='powder'){
        const preview=state.vanityFinish!=='existing';
        if(spec.type==='vanity'){
          const vanity=f.getObjectByName('Floating vanity');
          if(!!vanity!==preview||vanity&&vanity.position.y-vanity.geometry.parameters.height/2<.99)throw new Error('Check the floating vanity and floor gap');
        }
        if(spec.type==='toilet'&&!!spec.wallHung!==(preview&&state.wallHungToilet))throw new Error('Half bath toilet disagrees with the selected option');
        if(spec.type==='mirror'){
          const faces=f.children.flatMap(layer=>[layer.position.z,layer.position.z+layer.geometry.parameters.options.depth]);
          faces.sort((a,b)=>a-b);
          if(faces.some((z,i)=>i&&z-faces[i-1]<.004))throw new Error('Overlapping half bath mirror faces');
        }
      }
      if(spec.type==='tub'){
        const wall=(Math.max(...p.outline.map(([x])=>x))-p.origin[0])/p.scale[0];
        for(const part of ['tub-spout','tub-head']){
          const fitting=f.children.find(c=>c.userData.part===part);
          const pos=fitting?.position.clone().applyMatrix4(f.matrix);
          if(!pos||Math.abs(pos.z-f.position.z)>.1||Math.abs(wall-pos.x)>.98)throw new Error(f.userData.fixtureRoom+' '+part+' must be on the exterior end wall');
        }
        if(spec.screen&&f.children.filter(c=>c.userData.part==='tub-screen').length!==2)throw new Error('Missing hall bath sliding doors');
      }
      if(spec.type==='suite-shower'&&!f.children.some(part=>part.userData.part==='shower-seat'))throw new Error('Suite shower needs its built-in bench');
      if(spec.type==='suite-shower'&&houseGeometry()){
        const origin=f.localToWorld(new T.Vector3(.13,.3,.21));
        const [pan]=new T.Raycaster(origin,new T.Vector3(0,-1,0),0,.3).intersectObjects(houseBatches.get(level).proxies,false);
        if(!pan||Math.abs(pan.distance-.19)>.001)throw new Error('Shower base must face up above the bathroom tile');
      }
      if(spec.type==='vanity'&&spec.bowls===2&&f.children.filter(part=>part.userData.part==='basin').length!==2)throw new Error('Double vanity needs two rendered basins');
      if(spec.type==='toilet'&&(f.userData.fixtureRoom==='powder'||level==='bedrooms'&&(state.suiteLayout==='existing'||f.userData.fixtureRoom==='hall-bath'))){
        const back=f.children.find(c=>c.userData.part===(spec.wallHung?'flush-plate':'tank')),bowl=f.children.find(c=>c.userData.part==='bowl');
        const front=bowl.position.clone().sub(back.position).applyQuaternion(f.quaternion);
        if(front.x>=-.1||Math.abs(front.z)>.01)throw new Error('Bathroom toilet must face west into the room');
      }
      if(['upper','fridge','stove'].includes(spec.type)){
        const body=f.children[0],b=new T.Box3().setFromBufferAttribute(body.geometry.attributes.position);
        b.applyMatrix4(new T.Matrix4().multiplyMatrices(f.matrix,body.matrix));
        const[x,z,w,d]=spec.rect;
        if(Math.abs(b.min.x-(x-p.origin[0])/p.scale[0])>1e-5||Math.abs(b.min.z-(z-p.origin[1])/p.scale[1])>1e-5||Math.abs(b.max.x-b.min.x-w/p.scale[0])>1e-5||Math.abs(b.max.z-b.min.z-d/p.scale[1])>1e-5)throw new Error('Rotated fixture footprint changed: '+spec.type);
      }
    }
    const queen={id:'check',room:'primary',kind:'bed',x:8,z:6.5,w:5,d:80/12,angle:0};
    const stand={id:'stand-check',room:'primary',kind:'nightstand',x:3.25,z:6.5,w:2,d:1.5,angle:0};
    const turnCheck={...queen,x:7.25,z:8.75,w:6,d:7,angle:90},spot=findSpot(turnCheck,turnCheck,[stand]);
    if(fits(turnCheck,[stand])||!spot||spot.x!==7.75||spot.z!==8.75||!fits(spot,[stand]))throw new Error('A bedside piece must allow a clear quarter turn');
    if(!fits(queen,[])||fits({...queen,x:-1},[])||fits(queen,[{...queen,id:'other'}])||fits({...queen,room:'bedroom3',x:12,z:32,w:1,d:1},[]))throw new Error('Furniture boundary or overlap check failed');
    if(Math.abs(footprint({...queen,angle:90}).right-queen.x-queen.d/2)>1e-8)throw new Error('Rotated footprint failed');
    const reached=new Set(['main']);
    for(const link of stairLinks){
      if(Math.abs(link.a[1]-placement[link.from][1])>1e-8||Math.abs(link.b[1]-placement[link.to][1])>1e-8||link.b[1]<=link.a[1])throw new Error('Stair height mismatch: '+link.id);
      const dx=link.b[0]-link.a[0],dz=link.b[2]-link.a[2],run=Math.hypot(dx,dz);
      for(const [level,point,sign]of [[link.from,link.a,-1],[link.to,link.b,1]]){
        const p=plans[level],poly=(connectedOutline[level]||p.outline).map(([x,z])=>[(x-p.origin[0])/p.scale[0],(z-p.origin[1])/p.scale[1]]);
        const landingZ=link.to==='bonus'&&level==='family'?garageZ:point[2];
        if(!contains(poly,point[0]+sign*dx/run*.3-placement[level][0],landingZ+sign*dz/run*.3-placement[level][2]))throw new Error('Stair does not meet a landing: '+link.id+' '+level);
      }
    }
    for(let pass=0;pass<Object.keys(plans).length;pass++)for(const s of stairLinks)if(reached.has(s.from)||reached.has(s.to)){reached.add(s.from);reached.add(s.to);}
    if(Object.keys(plans).some(level=>level!=='attic'&&!reached.has(level)))throw new Error('A floor has no stair connection');
    if(Math.abs(placement.attic[1]-placement.bedrooms[1]-CEILING_HEIGHT-FINISHED_FLOOR)>.001)throw new Error('Attic above bedroom ceiling');
    for(const {room,x,z} of [...homeAttic.registers,...homeAttic.possible,homeAttic.hall,...homeAttic.ervGrilles]){
      if(!contains(roomPoly('bedrooms',room),x,z))throw new Error('Misaligned attic duct over '+room);
    }
    if(state.level==='attic'&&levelGroups.has('attic')){
      const space=levelGroups.get('attic'),count=name=>space.getObjectsByProperty('name',name).length;
      const hatch=roomBounds(space,'Hall hatch');
      if(hatch.max.x-hatch.min.x<3.3||hatch.max.z-hatch.min.z>2.01||
         ![hatch.min,hatch.max].every(p=>contains(roomPoly('bedrooms','hall'),p.x,p.z))||
         !contains(roomPoly('bedrooms','bedroom4'),(hatch.min.x+hatch.max.x)/2,hatch.max.z+.75))
        throw new Error('Attic hatch must run across the hall beside Bedroom 4');
      if(count('Possible hall return')&&hatch.intersectsBox(roomBounds(space,'Possible hall return')))
        throw new Error('Hall return obstructs the attic hatch');
      if(count('Bedroom supply')!==5||count('Possible bath supply')!==(state.atticExtra?2:0)||
        count('Possible hall return')!==(state.atticExtra?1:0))throw new Error('Missing or unexpected attic branches');
      if(count(state.system==='gas'?'Attic furnace':'Attic air handler')!==1)throw new Error('Wrong attic equipment');
      if(count('ERV bedroom supply')!==(state.atticErv?4:0)||
        ['Upstairs ERV','ERV hall extract','ERV intake','ERV exhaust'].some(name=>count(name)!==Number(state.atticErv)))
        throw new Error('Upstairs ERV routes do not match the project selection');
      if(!!count('Vented soffits')!==state.soffits||!!count('Ridge vent')!==state.ridgeVent)throw new Error('Roof vent preview mismatch');
    }
    if(bedroomStairView()&&levelGroups.has('bedrooms')&&stage.clientWidth&&stage.clientHeight){
      const flight=stairGroups.find(g=>g.userData.stairLink==='family-bedrooms');
      if(!flight?.getObjectByName('Bedroom stair handrail'))throw new Error('Missing bedroom stair flight or rail');
      const link=stairLinks.find(s=>s.id===flight.userData.stairLink);
      const [x,y,z]=link.b,run=link.a[0]-x,drop=y-link.a[1];
      for(const side of [-1,1]){
        const edge=new T.Vector3(x+run/2,.1,z+side*(link.width/2+.45));
        const ray=new T.Raycaster(edge,new T.Vector3(0,-1,0),0,.1-FINISHED_FLOOR+.001);
        if(ray.intersectObject(flight,true).length)throw new Error('Stair wall overlaps the upstairs floor finish');
      }
      const surfaces=[baseFloors.get('bedrooms'),flight,...roomMeshes.filter(m=>['hall','connections'].includes(m.userData.room.id))];
      for(let i=0;i<=link.steps;i++){
        const point=new T.Vector3(x+(i+.5)*run/link.steps,1,z);
        const [hit]=new T.Raycaster(point,new T.Vector3(0,-1,0)).intersectObjects(surfaces,true);
        if(!hit||Math.abs(hit.point.y-(FINISHED_FLOOR-i*drop/link.steps))>.01)
          throw new Error('Check bedroom stairs and family landing at step '+i);
      }
      const across=new T.Raycaster(new T.Vector3(x,.4,z),new T.Vector3(1,0,0),0,run+1);
      if(across.intersectObject(levelGroups.get('bedrooms'),true).length)throw new Error('Wall across the hall stairs');
    }
    if(state.level==='family'&&levelGroups.has('family')){
      const down=stairGroups.find(g=>g.userData.stairLink==='main-family');
      const foyer=new T.Box3().setFromObject(down);
      if(Math.abs(foyer.min.y+placement.family[1]-FINISHED_FLOOR)>.01||Math.abs(foyer.min.z-(537-35)/30.1)>.2)
        throw new Error('Foyer stairs must meet the family landing');
      if(inside){
        const hall=levelGroups.get('bedrooms');
        if(!hall.visible)throw new Error('Missing hall above the family landing');
        const wallRay=new T.Raycaster(new T.Vector3(.5,1.3,5.4),new T.Vector3(-1,0,0),0,.4);
        const [wall,back]=wallRay.intersectObjects([familyGroup,mainGroup],true);
        if(!wall||back&&back.distance-wall.distance<.001)throw new Error('Overlapping finishes on the family room wall');
        const approach=new T.Raycaster(new T.Vector3(2,1,12.5),new T.Vector3(0,0,1),0,2);
        if(approach.intersectObject(mainGroup,true).length)throw new Error('Wall crossing the family landing');
        for(const height of [4,5.3]){
          const ray=new T.Raycaster(new T.Vector3(.5,height,17.55-familyZ),new T.Vector3(-1,0,0),0,5.1);
          if(ray.intersectObject(hall,true).length)throw new Error('Floor or wall crossing the bedroom stairs');
        }
      }
    }
    const bonusLinks=stairLinks.filter(s=>s.from==='bonus'||s.to==='bonus');
    if(bonusLinks.length!==1||bonusLinks[0].from!=='family'||bonusLinks[0].to!=='bonus')throw new Error('Bonus stairs must connect only to family room');
    const flight=bonusLinks[0],upperFloor=roomPoly('bonus','bonus-room');
    if(flight.steps!==4||flight.a[2]-garageZ<3)throw new Error('Missing four-step flight or lower landing');
    const bonus=levelGroups.get('bonus');
    if(bonus&&(houseGeometry()||splitLevel(state.level))){
      if(!houseGeometry()){
        const ceiling=bonus.getObjectByName('Bonus sloped ceiling').geometry.attributes.position;
        let high=-Infinity,low=Infinity;
        for(let i=0;i<ceiling.count;i++){
          const z=ceiling.getZ(i),y=ceiling.getY(i)-FINISHED_FLOOR;
          high=Math.max(high,y);low=Math.min(low,y);
          const offset=y-bonusRoof.height(z);
          if(offset<-.001||offset>.081)throw new Error('Bonus ceiling misses the wall profile');
        }
        if(high-low<1)throw new Error('Check the slope above the bonus room');
      }
      const desk=bonus.getObjectByName('Sewing desk'),wall=bonus.getObjectByName('Stair half wall');
      const post=bonus.getObjectByName('PRx upright'),machine=bonus.getObjectByName('Sewing machine');
      const bench=bonus.getObjectByName('PRx folding bench'),sauna=bonus.getObjectByName('Heavenly Heat BOX');
      if(!!bench!==(state.bonusLayout==='studio'&&state.prxBench)||!!sauna!==state.sauna)
        throw new Error('Check bonus room equipment selections');
      if(sauna){
        const cabin=new T.Box3().setFromObject(sauna),size=cabin.getSize(new T.Vector3());
        const obstacle=bench||bonus.children.find(o=>o.userData.fixture?.type==='work-cart');
        if(!(size.y<bonusRoof.low&&sauna.position.z+size.z<=bonusRoof.lowWall-2/12)||
          obstacle&&new T.Box3().setFromObject(obstacle).max.x>=cabin.min.x)
          throw new Error('Check sauna clearance at the eave and entrance');
      }
      if(state.bonusLayout==='studio'){
        if(!post||!machine||!desk||!wall||!bonus.getObjectByName('Stair handrail'))throw new Error('Incomplete bonus studio');
        const right=o=>o.position.x+o.geometry.parameters.width/2;
        const end=o=>o.position.z+o.geometry.parameters.depth/2;
        if(right(desk)>wall.position.x-wall.geometry.parameters.width/2||end(desk)>end(wall)||Math.abs(end(wall)-(bonusStairTop-garageZ))>.001)throw new Error('Desk or partition obstructs the stairs');
        const rack=bonus.getObjectByName('Family wall rack');
        const posts=rack.getObjectsByProperty('name','PRx upright'),bar=rack.getObjectByName('6 ft barbell');
        if(Math.abs(rack.rotation.y+Math.PI/2)>.001||Math.abs(rack.position.z-bonusRoof.wall)>.001||
          rack.position.x-26.5/12<(145-44)/65.3||rack.position.x-barLength/2<.234||
          rack.position.x+barLength/2>desk.position.x-desk.geometry.parameters.width/2||
          (state.rackFolded?!!bar:bar?.geometry.parameters.height!==6))throw new Error('Check rack and bar clearance');
        if(posts.length!==2||Math.abs(Math.abs(posts[0].position.z-posts[1].position.z)*12-45)>.01||
          posts.some(p=>Math.abs(right(p)*12+3.75-rackDepth(state.rackFolded))>.01||
            Math.abs((p.position.y+p.geometry.parameters.height/2-FINISHED_FLOOR)*12-(state.rackFolded?91:73))>.01))
          throw new Error('Check vertical rack travel');
      }else if(post||machine||desk||wall)throw new Error('Studio visible in current room');
    }
    for(const dx of [-1.45,0,1.45]){
      const x=stairCenter-bonusX+dx;
      for(let z=.05;z<bonusStairTop-garageZ;z+=.1)if(contains(upperFloor,x,z))throw new Error('Bonus floor obstructs stairwell');
      if(!contains(upperFloor,x,bonusStairTop-garageZ+.2))throw new Error('Missing upper landing');
    }
    if(plans.basement.rooms.length!==1||plans.basement.walls.filter(w=>w[4]?.some(h=>h[2]==='hopper')).length!==2)throw new Error('Expected one basement with two high windows');
    for(const [lower,upper]of [['main','bedrooms'],['basement','family']])if(Math.abs(placement[lower][1]+FINISHED_FLOOR+CEILING_HEIGHT-(placement[upper][1]-FLOOR_ASSEMBLY))>1e-8)throw new Error('Floating floor assembly: '+lower+' / '+upper);
    return 'Five levels, attic alignment, four stair flights, bonus-to-family connection, wall-to-floor continuity and furniture boundaries verified';
  }
  const initial=saved?.privateContent;
  if(state.level==='basement'&&state.tool==='explore'&&initial?.utilityEye)viewShelf();
  verify();
  function startModel(){
    if(modelRoot)return;
    if(location.hash==='#living')visit('main/living');
    else if(location.hash==='#flooring'){
      if(state.floorFinish==='existing')state.floorFinish='oak';
      visit('main');
    }
    else if(location.hash==='#attic')visit('attic');
    else if(location.hash==='#upstairs')visit('bedrooms');
    else if(location.hash==='#bonus')visit('bonus');
    else if(location.hash==='#laundry')visit('main/laundry');
    else if(location.hash==='#solar')showYard('solar',{solar:true});
    else if(location.hash==='#driveway')showYard('front');
    else build();
  }
  document.addEventListener('DOMContentLoaded',startModel,{once:true});
  root.homeModel={verify,plans,state,renderer,scene,get camera(){return camera;},draw,build,snapshot,acceptSaved,mode,addPiece,changePiece,fits,levelGroups,itemGroups,placement,stairLinks,floorCuts,animateExplosion,get motion(){return {amount:explodeAmount,animating:!!flightAnimation};},get stairGroups(){return stairGroups;},get furniture(){return furniture;}};
  root.homeModel.previewOpening=previewOpening;
  root.homeModel.faceOpening=request=>{
    const o=openingGeometry(request);
    if(state.level!==o.level||state.room!==o.room)visit(request.room);
    enterRoom(o.view);
    inside.framing=o.framing;
    syncControls();draw();
  };
  root.homeModel.setOpenings=setOpenings;
  root.homeModel.previewStage=({place,changes,windows,roof,shot})=>{
    if(!timelineBase)timelineBase={state,inside,openingView,returnView,liveOpenings,furniture,suiteFurniture};
    const base=timelineBase;
    base.shot=shot;
    const {suiteLayout,...overrides}=changes;
    state={...base.state,erv:{...base.state.erv},...overrides,tool:'explore',cut:true,spread:false,
      outdoors:'',lotTarget:null,atticView:roof?'roof':'open',elev:.86,az:.56,zoom:1};
    furniture=base.furniture.slice();
    suiteFurniture={...base.suiteFurniture};
    plans.bedrooms=suiteLayouts[state.suiteLayout].plan;
    if(suiteLayout)changeSuite(suiteLayout);
    liveOpenings=new Map();
    loadOpenings(windows);
    openingView=inside=null;
    settleExplosion();
    visit(place);
  };
  root.homeModel.endStage=()=>{
    if(!timelineBase)return;
    ({state,inside,openingView,returnView,liveOpenings,furniture,suiteFurniture}=timelineBase);
    plans.bedrooms=suiteLayouts[state.suiteLayout].plan;
    settleExplosion();
    build();
    timelineBase=null;
  };
  root.homeModel.renderFrame=renderView;
  root.homeModel.upstairsArea=()=>{
    const rooms=plans.bedrooms.rooms.filter(r=>r.finish==='carpet');
    const gross=rooms.reduce((sum,r)=>sum+Math.abs(T.ShapeUtils.area(
      roomPoly('bedrooms',r.id).map(([x,z])=>new T.Vector2(x,z)))),0);
    const [start,,,depth]=floorCuts.bedrooms[0];
    const edge=Math.max(...roomPoly('bedrooms','hall').map(([x])=>x));
    return Math.ceil(gross-(edge-start)*depth);
  };
  root.homeModel.openingGeometry=openingGeometry;
  root.homeModel.showYard=showYard;
  root.homeModel.kitchens=Object.fromEntries(Object.entries(kitchenLayouts).slice(1).map(([id,{name,fixtures}])=>{
    const tops=fixtures.filter(([type])=>['counter','countertop','sink-base','breakfast-bar'].includes(type));
    const area=tops.reduce((sum,[,,,w,d])=>sum+w*d,0)/(19*19);
    const run=tops.reduce((sum,[type,,,w,d])=>sum+(type==='breakfast-bar'?0:Math.max(w,d)),0)/19;
    return [id,{name,surface:Math.ceil(area*1.12),cabinets:Math.ceil(run+5)}];
  }));
  root.homeModel.suites=Object.fromEntries(Object.entries(suiteLayouts).slice(1).map(([id,{name,plan}])=>{
    const feet=plan.fixtures.reduce((sum,[type,,,w,d])=>sum+(type==='wardrobe'?Math.max(w/plan.scale[0],d/plan.scale[1]):0),0);
    return [id,{name,wardrobeFeet:Math.ceil(feet)}];
  }));
  function slideGate(position){
    cancelAnimationFrame(gateFrame);
    state.gate=position;
    const from=gate.position.x,to=position==='open'?gate.userData.travel:0;
    const start=performance.now(),duration=850*Math.abs(to-from)/gate.userData.travel;
    function tick(now){
      const t=reducedMotion.matches||!duration?1:clamp((now-start)/duration,0,1);
      gate.position.x=from+(to-from)*smooth(t);
      renderView();
      gateFrame=t<1?requestAnimationFrame(tick):0;
    }
    tick(start);save();
  }
  root.homeModel.viewStove=()=>{
    if(!inLiving())visit('main/living');
    enterRoom([[17.8,3.55,8.1],[21.15,2.58,2.52]]);
    inside.framing=.95;
    syncControls();draw();save();
  };
  function viewCharger(){
    if(!inGarage())visit('main/garage');
    const {x,z,inward}=garageCharger(state.evCharger);
    enterRoom([[x+3.25*inward,5.01,z-(inward?4.03:5.65)],[x+.47*inward,5.83,z]]);
    inside.charger=true;
    inside.framing=.92;
  }
  root.homeModel.viewCharger=()=>{viewCharger();syncControls();draw();save();};
  function viewOpener(){
    if(!inGarage())visit('main/garage');
    const x=openerCenter(state.openerBay);
    enterRoom([[x+2.4,5.8,30.95],[x,7.12,27.74]]);
    inside.opener=true;
    inside.framing=.9;
  }
  root.homeModel.viewOpener=()=>{viewOpener();syncControls();draw();save();};
  function viewBattery(){
    if(state.batteryLocation==='shed'){
      if(state.outdoors!=='storage')visit('outdoors/storage');
      enterRoom(outdoorSite.eyes.storage);
      inside.battery=true;
      inside.framing=1.38;
      return;
    }
    if(!inGarage())visit('main/garage');
    const cells=garageBatteries(state.backupBattery);
    const mid=(cells[0]+cells.at(-1))/2;
    const distance=[0,3.5,6.9,9.35][cells.length];
    enterRoom([[mid+(cells.length===1?1.1:0),3.5,16.4+distance],[mid,2.7,16.35]]);
    inside.battery=true;
    inside.framing=cells.length===1?.73:1.49;
  }
  root.homeModel.viewBattery=()=>{viewBattery();syncControls();draw();save();};
  function viewInverter(){
    const panel=state.inverterLocation==='panel';
    if(panel&&state.level!=='basement')visit('basement');
    if(!panel&&!inGarage())visit('main/garage');
    enterRoom(panel?[[18.6,4.65,4.8],[19.36,4.42,.65]]:[[32.8,3.73,19.6],[31.65,3.3,16.4]]);
    inside.inverter=true;
    inside.framing=panel?1.15:.75;
  }
  root.homeModel.viewInverter=()=>{viewInverter();syncControls();draw();save();};
  root.homeModel.previewDesign=changes=>{
    if(gate&&['open','closed'].includes(changes.gate))return slideGate(changes.gate);
    const {suiteLayout,...other}=changes;
    const missing=suiteLayout&&changeSuite(suiteLayout);
    Object.assign(state,other);
    if(other.batteryLocation)return visit(state.batteryLocation==='shed'?'outdoors/storage':'main/garage');
    if(other.inverterLocation){
      viewInverter();build();save();return;
    }
    if(inside?.inverter&&other.solar===false)inside=null;
    if(inside?.opener&&other.opener){
      if(state.opener==='existing')inside=null;
      else if(other.openerBay)viewOpener();
    }
    if(inside?.battery&&other.backupBattery){
      if(state.backupBattery==='existing')inside=null;
      else viewBattery();
    }
    if(inside?.charger&&other.evCharger){
      if(state.evCharger==='existing')inside=null;
      else viewCharger();
    }
    if(suiteLayout&&state.room==='primary-bath'){
      if(!eyePosition())inside=null;
      if(!inside&&state.elev<1.5)Object.assign(state,currentBath()?photoOrbit():bathCamera());
    }
    if(other.erv&&routePreview()){inside=null;Object.assign(state,ductCamera);}
    if(other.erv&&!other.erv.show&&state.level==='basement'&&!inside)Object.assign(state,basementCamera);
    build();save();
    if(missing)status(missing+' furniture piece(s) could not fit in this option.');
  };
})();
