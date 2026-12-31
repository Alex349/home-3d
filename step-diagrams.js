function stepDiagrams(id,{choice,spacing=4,stoveHeight='low',slider=2,portrait=false,wallHungToilet=false,prxBench=false,batteryLocation}={}){
  const ink='#264d49',teal='#16776c',mint='#a9dcd0',gold='#efba71',wood='#e4c9a4',
    glass='#cde7ef',blue='#327b95',grey='#dde5e1',paper='#fff',none='none';
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  const box=(x,y,w,h,fill=paper,r=1,c=ink)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+c+'"/>';
  const dot=(x,y,r,fill=paper,c=ink)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+c+'"/>';
  const path=(d,c=ink,w=1.6,fill=none,dash='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+fill+'" stroke-dasharray="'+dash+'"/>';
  const ghost=d=>path(d,teal,1.5,none,'4 4');
  const text=(x,y,s,size=12,c=ink,anchor='middle')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+c+'" stroke="none" text-anchor="'+anchor+'">'+esc(s)+'</text>';
  const group=(x,y,body,scale=1,angle=0)=>'<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+scale+')">'+body+'</g>';
  const arrow=(x,y,X,Y,c=teal,both=false)=>{
    const head=path('M-5 -4L0 0L-5 4',c,2),a=Math.atan2(Y-y,X-x)*180/Math.PI;
    return path('M'+x+' '+y+'L'+X+' '+Y,c,2)+group(X,Y,head,1,a)+(both?group(x,y,head,1,a+180):'');
  };
  const dim=(x,y,X,Y)=>arrow(x,y,X,Y,teal,true);
  const svg=(name,body,h=122,w=320)=>'<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc(name)+'" font-family="system-ui,sans-serif" font-weight="600" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">'+body+'</svg>';
  function sketch(name,body,...pins){
    const number=(x,y,i)=>dot(x,y,7,teal,paper)+text(x,y+3.4,i+1,9.5,paper);
    const marks=pins.map(([s,x,y],i)=>{
      const Y=pins.length===3?22+39*i:36+50*i;
      const leader=path('M'+x+' '+y+'L190 '+Y+'H203','#62837c',1.2)+dot(x,y,3,teal,paper);
      if(!portrait)return leader+text(210,Y+4,s,12,ink,'start');
      const line=131+i*20;
      return leader+number(201,Y,i)+number(18,line,i)+text(32,line+4,s,11,ink,'start');
    }).join('');
    return svg(name+' — '+pins.map(p=>p[0]).join(', '),body+marks,portrait?127+pins.length*20:122,portrait?216:320);
  }
  function flow(...nodes){
    const body=nodes.map((s,i)=>{
      if(portrait){
        const y=9+i*51;
        return box(12,y,167,34,[paper,'#f8e7ca','#d1ebe3'][i],6,teal)+text(95,y+21,s.replaceAll('|',' '),11)+(i<2?arrow(95,y+37,95,y+47):'');
      }
      const lines=s.split('|'),x=8+i*107;
      return box(x,11,90,46,[paper,'#f8e7ca','#d1ebe3'][i],6,['#9eb7ae','#deb77c','#7cb4a7'][i])+
        lines.map((line,j)=>text(x+45,lines.length===1?38:30+j*16,line)).join('')+(i<2?arrow(x+94,34,x+103,34):'');
    }).join('');
    return svg(nodes.join(' → ').replaceAll('|',' '),body,portrait?154:68,portrait?191:320);
  }
  const ground=path('M14 105H178',ink,2.5);
  const fan=(x,y,r)=>dot(x,y,r,glass)+repeat(4,i=>group(x,y,path('M0 0Q-1 -15 10 -12Q14 -5 0 0',ink,1,teal),r/16,90*i))+dot(x,y,r*.18,ink);
  const windowUnit=(x,y,w,h,n=2)=>box(x,y,w,h,paper)+repeat(n,i=>box(x+4+i*(w-6)/n,y+4,(w-6)/n-2,h-8,glass,0));
  const house=path('M28 105V47L94 14L160 47V105Z',ink,2,paper)+path('M15 52L94 12L173 52',ink,4)+path('M28 47H160M28 79H160',ink,2)+ground;
  const roof=path('M15 102L130 18H179',ink,5)+path('M41 85V109H174M41 85H178',ink,2);
  const tree=(x,y,r=15)=>dot(x,y,r,'#c3dcb3','#578260')+dot(x-3,y-3,r*.62,'#9ec492',none)+dot(x,y,2,ink);
  const check=(x,y)=>dot(x,y,9,teal,paper)+group(x,y,path('M-4 0L-1 3L5 -4',paper,2));
  const tank=(x,y,h=74)=>box(x,y,31,h,glass,9)+box(x,y+11,31,9,mint)+path('M'+(x+6)+' '+(y+4)+'h19',blue);
  const door=(x,y,s=1)=>group(x,y,ghost('M0 -38A38 38 0 0 1 38 0')+path('M0 0V-38',wood,5)+dot(0,0,2,ink),s);
  const machine=(x,y)=>box(x,y,45,41,paper,4)+dot(x+22,y+23,14,grey)+dot(x+22,y+23,11,glass)+path('M'+(x+6)+' '+(y+5)+'h12',teal,2.5)+dot(x+38,y+5,2,teal);
  const stack=machine(36,22)+machine(36,64)+ground;
  const kitchenSink=box(74,25,46,18,glass,4)+path('M97 25V43M96 20v11',ink,2);
  const airUnit=x=>box(x,52,54,45,paper,4)+fan(x+21,74,16)+box(x-4,97,62,8,grey);
  const wall=box(24,14,139,91,wood)+repeat(9,i=>path('M'+(37+i*14)+' 14v91','#ad8c66',1))+ground;
  const swatches=repeat(4,i=>box(19+i*40,32,33,57,[wood,'#dbc8b3','#bbcac3','#adbaa5'][i],3)+box(19+i*40,78,33,17,paper));
  const boards=repeat(5,i=>box(22+i*28,27,27,69,wood)+path('M'+(30+i*28)+' 32v57m9 -52v35','#ba966b',1));
  const stump=path('M17 81H180V108H17Z','#b69a76',1,wood)+path('M75 15V56Q74 74 59 81H108Q93 72 93 56V15',ink,1.6,'#c39d74')+path('M83 80Q65 95 42 95M83 80Q110 94 138 91M86 82L93 102',ink,2);
  const eave=sketch('Vented eave section',path('M12 90L124 9H176',ink,5)+path('M40 88V109H177',ink,2)+path('M43 107V90L96 51H174V107Z',none,0,gold)+path('M41 89L125 28',teal,4)+arrow(25,93,120,24,blue),['Air path',98,40],['Baffle',83,59],['Insulation',137,91]);
  const glassWall=windowUnit(25,22,137,76,3);
  const sink=path('M42 40H148L137 72H53Z',ink,2,glass)+path('M57 40V22Q57 9 78 17V24M94 73V87Q94 97 104 97H145',ink,3);
  switch(id){
    case 'solar':{
      const panels=repeat(15,i=>box(30+i%5*26,25+Math.floor(i/5)*24,24,22,'#315966',1)+path('M'+(42+i%5*26)+' '+(26+Math.floor(i/5)*24)+'v20m-11 -10h22','#87a9b0',.8));
      const array=box(15,13,158,96,grey,2)+panels;
      return [
        sketch('Garage roof plan, 15 modules in three rows',array+dot(23,20,4,paper)+path('M159 94H166V107',teal,3),['Roof edge',148,14],['15 panels',128,60],['Route study',166,99]),
        sketch('Solar equipment selection',group(6,35,panels,.42)+path('M73 61H89',ink,2)+box(89,34,45,56,mint,5)+box(99,44,25,13)+path('M100 76h22M100 81h22',teal,2),
          [choice==='grid'?'Grid inverter':'Hybrid inverter',123,43],['Roof array',51,69]),
        flow('Utility|review','Permit|scope','Equipment|order'),
        sketch('Roof attachment review, schematic section',path('M19 104L163 40',ink,7)+path('M17 96L161 32',wood,6)+path('M33 70L155 16',ink,10)+path('M64 57l8 17M122 31l8 17',teal,5)+path('M92 76l12 26h22',gold,7),['Module',141,22],['Mount',129,45],['Roof',126,56]),
        flow('Inspection','Utility|release','Monitoring')
      ];
    }
    case 'heat':{
      const split=choice==='split';
      return [
        sketch('Service zones to confirm',house+box(75,32,39,14,mint)+box(49,83,41,19,mint)+ghost('M96 47V65H143M68 83V65H40'),['Attic unit',111,38],['Rooms',141,65],['Basement',86,94]),
        sketch('Outdoor equipment and hot water concept',airUnit(15)+(split?airUnit(79):'')+tank(145,24,81),[split?'HP water tank':'Indirect tank',162,39],[split?'Two units':'One unit',split?110:48,81]),
        split?flow('Two|systems','Separate|controls','Drain|review'):flow('Air to water','Two air|handlers','Control|review'),
        flow('Removal','New units','Inspection'),
        sketch('Commissioning checks',box(20,22,80,78,grey,6)+fan(60,60,27)+tank(137,37,65)+check(95,26)+check(167,93),['Air balance',81,51],['Hot water',149,79])
      ];
    }
    case 'openings':return [
      sketch('Rough opening measurements',windowUnit(44,27,115,58)+dim(44,17,159,17)+dim(32,28,32,85)+dim(145,87,145,104)+ground,['Width',135,17],['Height',32,56],['Sill height',145,96]),
      sketch('Patio slider and front entry',windowUnit(12,25,109,80,slider)+box(132,25,44,80,wood)+dot(166,65,3,ink)+arrow(53,66,84,66)+ground,['Front door',152,39],['Slider',86,82]),
      flow('Site sizes','Landed|quote','Shop|drawings'),
      sketch('Opening and exterior finish',wall+box(47,20,91,75,gold)+windowUnit(52,25,81,65),['Flashing',127,22],['Unit',117,58],['Siding',151,91]),
      sketch('Trimless window jamb in plan',box(16,19,90,62,grey)+box(106,19,13,70,paper)+box(119,23,22,34,ink)+box(141,34,41,9,glass)+box(16,81,103,8,paper)+path('M16 90H119V57',teal,3),['Glass',162,38],['Frame',129,50],['Wall return',114,86])
    ];
    case 'checks':return [
      sketch('Rain survey at the house',house+path('M163 52h9v44h10',blue,4)+path('M17 82h22v23M7 90h10',ink,3)+windowUnit(60,52,60,23),['Roof edge',147,39],['Downspout',172,71],['Wall base',135,105]),
      sketch('Inspect the wall one bay at a time',wall+box(66,15,13,89,gold)+dot(110,49,27,none,teal)+path('M129 69l24 25',teal,6),['Board bays',72,35],['Pest survey',130,68]),
      sketch('Drainage survey section',path('M18 31H73V74H178V110H18Z',ink,2,wood)+box(60,29,22,66,grey)+path('M30 91H48V99H157',ink,11)+path('M30 91H48V99H157',gold,7),['Retaining wall',74,42],['Clay line',141,99]),
      flow('Survey|findings','Urgent|repairs','Planting|access')
    ];
    case 'air':return [
      sketch('Exhaust and combustion inventory',house+box(62,32,47,14,mint)+box(44,85,41,18,glass)+box(101,83,20,21,glass,5)+path('M130 69v-8h20v8Z M140 60V34H174',ink,2),['Furnace',105,39],['Hood',145,65],['Gas units',116,94]),
      sketch('Chimney review',path('M13 73L83 31L168 73',ink,5)+box(95,13,37,92,wood)+box(103,16,19,83,paper)+box(77,70,56,35,grey)+box(83,76,44,24,ink)+ground,['Flue',114,35],['Stove site',111,84]),
      flow('Exhaust|loads','Make-up air|and ERV','Safety|review'),
      flow('Design','Open items','Final tests')
    ];
    case 'fans':{
      const blades=repeat(5,i=>group(92,60,box(-6,-44,12,40,wood,4),1,i*72))+dot(92,60,10,teal);
      return [
        sketch('Fan and door clearances in plan',box(27,10,139,101)+dot(92,60,44,mint,teal)+blades+door(29,109,.8),['Blade sweep',123,29],['Door swing',41,91]),
        sketch('Fixture and control selection',blades+box(144,39,29,44,grey)+box(152,48,13,25,paper,3)+dot(158,55,4,teal),['Fan',102,50],['Control',161,64]),
        sketch('Ceiling support review',box(22,22,22,39,wood)+box(147,22,22,39,wood)+box(44,32,103,10,mint)+box(68,42,49,22,gold)+path('M15 62H67M118 62H180M92 65V85M32 86H154',ink,4)+dot(92,86,14,grey),['Support',126,37],['Fan box',112,52],['Motor',100,93]),
        sketch('Test both rooms',box(10,23,86,76)+box(100,23,86,76)+fan(53,61,26)+fan(143,61,26)+check(85,27)+check(169,93),['Guest room',61,42],['Office',140,73])
      ];
    }
    case 'hood':{
      const cook=box(26,90,143,18,wood)+path('M54 87h87',ink,4);
      const hood=path('M65 60L78 42H116L130 60Z',ink,2,choice==='black'?'#344643':grey)+box(64,60,67,6,teal);
      const duct=path('M97 42V22H172V35',blue,11);
      return [
        sketch('Hood centered on the cooking surface',cook+hood+box(26,15,33,52,wood)+box(135,15,34,52,wood)+ghost('M97 20V104')+dim(63,26,131,26),['Cabinet gap',119,26],['Hood',116,55],['Cooktop',121,87]),
        sketch('Wall exhaust concept',cook+duct+hood+arrow(108,22,160,22)+arrow(82,84,82,68)+arrow(110,84,110,68),['Exterior',171,34],['Hood inlet',106,64]),
        sketch('Hood components',duct+hood+box(162,24,19,18,gold)+path('M78 42H116',ink,4),['Wall cap',174,35],['Transition',112,44]),
        sketch('Hood operation check',cook+hood+fan(97,29,17)+path('M145 47q10 8 0 16m7 -23q18 15 0 30',blue,2)+check(79,76),['Noise',156,56],['Controls',120,63])
      ];
    }
    case 'atticErv':
    case 'erv':{
      const unit=box(64,27,72,67,paper,6)+path('M100 34L128 60L100 87L72 60Z',ink,1.5,mint)+path('M85 48L112 74M89 44L116 70',teal);
      const upstairs=id==='atticErv';
      return [
        upstairs?sketch('Upstairs ERV under the ridge',roof+box(103,51,37,31,glass)+fan(121,66,12)+ghost('M144 52H174V81H144')+box(143,86,31,5,wood),['ERV',127,54],['Filter access',158,69],['Hall hatch',155,89]):
        sketch('ERV on the left wall in place of the green shelf, facing the furnace',
          path('M12 114V9H177',ink,4)+box(14,76,51,38,wood)+box(14,34,45,52,mint,3)+
          box(108,25,66,61,grey)+ghost('M61 35H88V85H61')+dim(62,66,105,66),
          ['Furnace',140,36],['ERV',39,48],['Service gap',87,67]),
        upstairs?sketch('Dedicated bedroom supplies and hall extract',box(19,9,158,103)+path('M21 59H176M80 10V111M116 10V111','#bccac5')+
          path('M98 28H66V91H40M66 28H41M66 91H151M66 28H151',blue,4)+
          repeat(4,i=>dot(i%2?151:41,i<2?28:91,6,glass))+arrow(99,70,99,43,'#90479b')+dot(99,74,5,gold)+box(86,17,25,24,mint),['Upstairs ERV',101,23],['Hall extract',99,74],['Bedrooms × 4',151,91]):
        svg('Shelf wall ERV. Intake through the left window pane, exhaust left of the furnace.',
          box(7,21,306,99,'#f4f5f2')+box(96,62,63,57,grey)+path('M97 89H158 M107 72H148 M107 78H148')+
          box(176,66,49,53,paper,10)+box(232,24,70,22,glass)+box(232,24,35,22,grey)+
          box(9,65,56,35,mint,4)+fan(37,82,12)+
          path('M24 65V43Q24 35 32 35H66','#ba4673',5)+dot(66,35,6,'#ba4673')+arrow(35,35,52,35,paper)+
          path('M249 35V46Q249 53 242 53H57Q50 53 50 60V65',blue,5)+dot(249,35,6,blue)+arrow(145,53,119,53,paper)+
          text(66,15,'Exhaust')+text(249,15,'Intake')+text(128,107,'Furnace',10)+text(200,92,'Water',10)+text(200,104,'heater',10)+text(37,114,'ERV',10),128),
        sketch('ERV installation review',unit+path('M63 45H21V18M63 76H40V107M137 45H164V18M137 76H174V107',blue,8)+path('M75 27V11H126V27',ink,2),['Mount',122,17],['Seals',162,45],['Ducts',174,94]),
        sketch('Measured airflows and maintenance',unit+arrow(14,48,60,48,blue)+arrow(60,75,14,75)+check(130,26)+path('M75 94v11h50V94',gold,5),['Flow test',129,26],['Filters',117,105])
      ];
    }
    case 'soffits':
    case 'ridgeVent':{
      const intake=id==='soffits';
      const section=path('M10 81L93 24L176 81',ink,5)+path('M30 81V106H156V81M12 81H174',ink,2)+
        path('M11 81H31M155 81H175',blue,7)+arrow(18,108,18,88,blue)+arrow(168,108,168,88,blue)+
        path('M72 32L93 18L114 32',teal,6)+arrow(93,58,93,31)+arrow(33,73,71,46,blue)+arrow(153,73,115,46,blue);
      const outline=box(20,14,143,94,grey)+path('M20 14L67 61H116L163 14M20 108L67 61M116 61L163 108');
      return [
        intake?sketch('Main roof perimeter',outline+path('M25 19H158V103H25Z',blue,5),['Eaves',134,19],['Hip',139,84]):
          sketch('Main roof ridge',outline+path('M70 61H113',teal,7)+dot(88,44,5,ink)+dot(100,44,5,ink),['Roof outlets',100,44],['Usable ridge',113,61]),
        sketch('Intake and exhaust',section,['Ridge exhaust',108,29],['Soffit intake',168,81]),
        intake?sketch('Vented soffit panel',box(16,27,150,66,grey)+repeat(12,i=>path('M'+(25+i*12)+' 29v62',ink,1))+box(16,49,150,22,mint)+repeat(28,i=>path('M'+(22+i*5)+' 54v12',teal,2)),['Panel',130,38],['Vent slots',125,61]):
          sketch('Raised ridge cap',path('M12 92L80 42M105 42L173 92',ink,7)+path('M51 58L93 28L135 58',teal,10)+path('M41 56L93 19L145 56',ink,5)+arrow(92,94,92,45),['Shingle cap',111,32],['Vent',127,52],['Exhaust',92,76]),
        intake?eave:sketch('Ridge finish',box(16,42,151,39,grey)+box(21,48,141,26,mint)+repeat(8,i=>path('M'+(30+i*17)+' 48v26',ink,1))+box(156,46,7,30,teal),['End closure',160,52],['Cap shingles',102,66])
      ];
    }
    case 'attic':
    case 'garage-roof':{
      const garage=id==='garage-roof';
      return [
        garage?sketch('Garage and bonus room section',house+path('M29 47L94 16L159 47V77H29Z',teal,2,mint)+box(46,82,97,23,grey),['Sloped ceiling',130,34],['Bonus room',115,62],['Garage',134,96]):
          sketch('Attic survey section',roof+box(107,55,49,29,grey)+path('M60 88H170',teal,4),['Roof deck',113,30],['Furnace',138,64],['Air barrier',155,88]),
        flow('Roof|survey','Vented or|unvented','Depth by|zone'),
        garage?sketch('Hidden services before close-up',boards+path('M33 91V14H158',blue,4)+box(55,48,85,17,gold)+dot(103,84,9,paper),['Conduit',143,14],['Rack backing',128,56],['Light box',106,84]):
          sketch('Attic access before insulation',roof+box(81,58,45,27,grey)+box(137,77,27,9,gold)+ghost('M69 49H136V76M128 87H176'),['Service area',114,52],['Fan box',151,80]),
        eave,
        sketch('Insulation depth and access',box(14,80,160,7,grey)+box(16,40,93,40,gold)+box(148,40,25,40,gold)+box(110,72,37,14,paper)+dim(58,41,58,79)+path('M110 71l27 -28',teal,4),['Insulation',84,47],['Hatch',133,76])
      ];
    }
    case 'siding':return [
      sketch('Siding survey',wall+box(52,65,13,39,gold)+box(94,77,13,27,gold)+path('M12 109q49 -22 98 0',ink,1.5,'#aac299'),['North wall',144,40],['Soft spots',102,89]),
      sketch('Finish sample board',swatches+check(122,35),['Test stains',129,53],['Dry samples',153,85]),
      sketch('Interfaces at the exterior wall',wall+windowUnit(40,33,66,53)+box(36,26,74,7,gold)+box(122,52,28,23,grey)+path('M121 61h30l-5 -9h-20Z',ink,1,glass),['Flashing',100,29],['Vent',141,63]),
      sketch('Glass protection and finish area',wall+windowUnit(58,26,66,63)+box(62,30,58,55,glass)+path('M63 31l56 53M119 31L63 84',gold,4)+arrow(142,53,142,94,blue),['Protect glass',101,62],['Drainage',142,89])
    ];
    case 'privacy':
    case 'wrap':{
      const front=id==='wrap';
      return [
        sketch(front?'Front line and driveway visibility':'Rear and side planting limits',path('M14 11H179L148 111H44Z',ink,1.8,paper)+box(64,43,67,34,grey)+path('M118 77L85 110H62L95 77Z',none,0,wood)+
          (front?repeat(6,i=>tree(95+i*9,105,5))+repeat(5,i=>tree(144+3*i,95-10*i,5))+ghost('M61 96H138'):repeat(9,i=>tree(27+17*i,23,8))+repeat(4,i=>tree(35+4*i,40+16*i,7)+tree(160-4*i,40+16*i,7))),
          ['House',125,54],front?['Front hedge',140,105]:['Side hedge',151,77]),
        sketch('Planting clearances in plan',tree(58,54,37)+tree(129,54,34)+path('M14 103H173',gold,6)+ghost('M18 92H172'),['Mature crowns',144,35],['Utility locate',136,103]),
        sketch('Tree stake spacing in plan',repeat(3,i=>tree(38+i*58,69,23))+dim(38,24,96,24)+ghost('M38 28V69M96 28V69'),[spacing+' ft spacing',84,24],['Stake centers',154,69]),
        sketch('Root flare at the soil surface',stump+path('M20 78H57M108 78H177',teal,3),['Root flare',93,65],['Soil line',148,79]),
        sketch('Mulch and irrigation around the tree',stump+box(17,71,35,10,'#b98b64')+box(119,71,58,10,'#b98b64')+dot(143,67,5,blue)+arrow(142,78,142,99,blue),['Drip line',143,66],['Mulch',170,75],['Root zone',128,92])
      ];
    }
    case 'gate':{
      const leaf=box(30,43,117,41,mint)+repeat(10,i=>path('M'+(36+11*i)+' 44v39',teal,2));
      return [
        sketch('Driveway setback in plan',box(54,7,77,99,grey)+path('M14 106H181',ink,5)+path('M43 85H142',teal,5)+box(76,15,32,53,paper,7)+box(80,27,24,16,glass)+dim(152,85,152,106),['Driveway',118,42],['Gate line',124,85],['Curb',160,106]),
        sketch('Sliding gate travel in plan',path('M14 106H181',ink,5)+repeat(4,i=>tree(103+i*21,83,11))+box(15,54,77,8,teal)+ghost('M94 54H172V62H94Z')+arrow(18,27,170,27),['Slide path',114,27],['Gate',76,57],['Hedge',145,83]),
        sketch('Track and posts, elevation',leaf+box(21,30,9,67,wood)+box(148,30,9,67,wood)+box(15,87,165,11,grey)+ground,['Posts',152,37],['Track base',127,92]),
        sketch('Check both ends of travel',group(10,-11,leaf,.73)+group(70,38,leaf,.73)+dim(39,62,164,62)+check(25,33)+check(173,88),['Closed',107,35],['Open',154,87])
      ];
    }
    case 'bonus':{
      const rack=path('M39 105V38M112 38V105M20 66H131',ink,4)+box(22,58,9,16,teal)+box(121,58,9,16,teal);
      return [
        sketch('Rack folding up toward the wall',ground+path('M20 103V7L176 42',wood,6)+
          ghost('M34 14H42V87H34ZM42 39H51V35')+path('M23 42H78M23 94H78',ink,3)+
          box(74,32,8,73,ink)+path('M82 57H94V52',ink,3)+dot(88,52,4,gold)+
          dot(38,42,3,gold)+dot(38,94,3,gold)+arrow(66,80,47,61),
          ['91″ folded',38,14],['73″ open',78,32],['18″ lift',38,87]),
        sketch('Stair and half wall in plan',box(15,18,148,87)+box(100,26,55,71,grey)+repeat(7,i=>path('M100 '+(34+9*i)+'h55'))+path('M96 19V82',teal,5)+box(62,22,30,59,wood)+arrow(125,85,125,34),['Desk wall',96,43],['Stairs',128,79]),
        sketch('Light locations',path('M16 40L104 13H172',ink,3)+box(51,30,55,6,gold)+path('M48 38L19 97H126L108 38Z',none,0,'#faedc9')+path('M126 100H174M157 99V56L146 59',ink,3)+dot(145,59,6,gold),['Gym light',94,35],['Task light',148,61]),
        sketch('Cork edge detail',box(14,76,158,23,grey)+box(22,13,23,63,wood)+box(70,60,102,16,gold)+dim(47,52,68,52),['Edge gap',56,52],['Cork',142,67],['Subfloor',149,88]),
        sketch('Rack and sewing areas',group(0,24,rack,.74)+box(15,101,93,6,mint)+box(114,70,62,7,wood)+path('M119 77v27m52 -27v27',ink,3)+path('M124 66V45H163V66H152V54H131V66Z',ink,1.5,paper)+
          (prxBench?box(43,83,27,6,teal,2)+path('M48 89V101M65 89V101',ink,3):''),['6′ bar',93,73],['Sewing desk',158,72],prxBench?['PRx bench',62,86]:['Rack mat',93,104])
      ];
    }
    case 'sauna':{
      const cabin=box(45,42,95,63,wood)+box(52,50,35,37,glass)+box(97,46,39,57,wood)+box(102,61,4,17,teal);
      return [
        sketch('Delivery route to bonus room',path('M10 105H40V90H61V75H82V60H103V45H178',ink,3)+group(26,57,box(0,0,49,16,wood),1,-32)+arrow(79,34,113,15),['Flat panels',52,50],['Landing',134,45]),
        sketch('Low eave and sauna section',ground+path('M12 11L166 34V105',ink,4)+cabin+dim(142,74,164,74)+arrow(85,35,47,35),['Sliding lid',76,35],['Wall gap',153,74]),
        sketch('Power and training space in plan',box(15,12,157,95)+box(20,16,145,41,grey)+box(57,69,71,34,wood)+box(150,80,17,15,glass)+path('M128 95H143V87H150',teal,2),['Workout mat',86,36],['Outlet',158,87],['Cord',140,95]),
        sketch('BOX sauna final checks',ground+cabin+repeat(6,i=>box(57+4*i,44,2,3,ink))+arrow(129,34,88,34)+path('M136 103Q171 99 169 69',teal,2,none,'3 3'),['Lid',113,34],['Vent',70,45],['Door',130,85])
      ];
    }
    case 'backupBattery':{
      const {count,name}=batterySizes[choice]||batterySizes.single;
      const module=box(0,0,28,49,paper,4)+box(7,8,14,3,mint,1)+path('M16 19L10 28H18L12 36',teal,2);
      const centers=[30,110,155].slice(0,count);
      return [
        flow('Essential|circuits','Hours of|backup',name.split(' · ')[0]+'|to review'),
        batteryLocation==='shed'?sketch('Attached shed clearance study, plan view',
          box(12,18,154,54,wood)+box(16,22,146,48,paper)+path('M16 72L6 105M162 72L173 105',ink,3)+
          repeat(count,i=>box(76+(i-(count-1)/2)*48,22,26,12,mint))+ghost('M23 34V89H155V34Z'),
          ['Shed wall',139,20],['Closed doors',136,72],['Access zone',146,89]):
        sketch('Garage brick wall with room for service',box(8,10,174,91,wood)+
          repeat(5,i=>path('M8 '+(25+i*15)+'h174','#bd956e',1))+
          path('M70 100V36H64',ink,3)+box(81,32,10,16,grey)+
          centers.map(x=>group(x-14,31,module)).join('')+ground,
          ['Brick wall',169,16],['Storage',centers.at(-1),59],['Access',146,92]),
        flow('Battery|system','Backup|controls','Selected|circuits'),
        sketch('Test backup power and grid restoration',box(12,18,42,78,grey,3)+
          repeat(5,i=>box(21,26+i*13,23,8,i<3?mint:paper))+
          path('M54 36H110M54 80H110',teal,2)+dot(125,36,14,gold)+dot(125,80,14,mint)+
          path('M118 80l5 5 9-11',teal,2.5),['Outage test',137,35],['Grid restored',137,81])
      ];
    }
    case 'evCharger':{
      const middle=choice==='middle',right=choice==='right',drop=middle?94:right?168:20;
      const unit=box(0,0,26,36,paper,6)+box(5,6,16,4,mint,2)+path('M15 14L9 22H16L11 29',teal,2);
      const car=box(-17,0,39,62,mint,10)+box(-13,11,31,12,glass,4)+box(-13,43,31,9,glass,3)+
        box(-12,57,8,3,'#c86657')+box(9,57,8,3,'#c86657');
      const parking=(bay,port)=>group(bay,24,car)+arrow(bay+2,61,bay+2,51)+
        path('M'+drop+' 89L'+port+' 77',blue,3,none,middle?'3 4':'')+dot(port,77,3,teal);
      return [
        svg(middle?'One ceiling drop between the doors for either rear port':'Nose-in parking with ceiling drop by the rear port in the '+(right?'right':'left')+' bay',
          path('M12 100V8H176V100',ink,3)+ghost('M94 12V94')+path('M23 100H87M101 100H165',ink,4)+
          (middle?parking(53,75)+parking(130,113):right?parking(130,152):parking(53,36))+
          dot(drop,89,5,gold)+text(94,117,'Driveway',11)+
          text(191,29,middle?'Either bay':right?'Right bay':'Left bay',12,ink,'start')+text(191,62,'Rear port',11,ink,'start')+
          dot(181,58,3,teal)+text(191,89,'Ceiling drop',11,ink,'start')+dot(181,85,4,gold)),
        sketch('Electrician review',box(16,17,54,86,grey)+repeat(5,i=>box(26,26+14*i,13,9,paper)+box(45,26+14*i,13,9,i===4?gold:paper))+
          ghost('M57 86H103V36H137')+group(137,18,unit),['Charger',151,26],['Circuit route',103,62],['Panel load',51,87]),
        middle?sketch('Shared ceiling drop between the two door tracks',ground+path('M12 11H174M77 11V19M110 11V19',ink,3)+
          box(66,19,55,19,paper,5)+box(80,25,25,6,mint,2)+box(14,50,66,7,grey)+box(106,50,66,7,grey)+
          path('M93 38V80',ink,3)+dot(93,69,4,mint)+path('M93 80L97 92H106',ink,7)+box(104,87,10,10,gold,2),
          ['Ceiling unit',113,26],['Door tracks',148,53],['Connector',109,92]):
        sketch('Ceiling drop outside the garage door track',ground+path('M19 11H170M24 11V105',ink,3)+
          path('M40 11V19M73 11V19')+box(31,19,53,19,paper,5)+box(45,25,25,6,mint,2)+
          box(66,50,99,7,grey)+path('M39 38V80',ink,3)+dot(39,69,4,mint)+path('M39 80L43 92H52',ink,7)+box(50,87,10,10,gold,2),
          ['Ceiling unit',77,26],['Door track',146,53],['Connector',55,92]),
        flow('Inspection',middle?'Test each|car':'Test rear|port','Check door|travel')
      ];
    }
    case 'opener':{
      const garage=box(34,32,120,73,grey)+repeat(3,i=>path('M35 '+(50+i*18)+'H153'))+ground;
      const drive=path('M19 25H176M27 36V99',ink,3)+box(113,35,48,27,mint,4)+path('M30 36H133',teal,3);
      return [
        sketch('Garage door elevation',garage+path('M19 10H172',ink,3)+dim(85,12,85,30)+dim(165,33,165,103),['Headroom',86,21],['Door height',165,69]),
        sketch('Opener in side view',drive+box(39,67,19,29,grey,3)+repeat(3,i=>path('M44 '+(74+i*6)+'h9')),['Drive rail',89,36],['Keypad',52,77]),
        sketch('Drive and sensor locations',garage+box(73,10,45,24,mint,4)+box(27,89,11,10,gold)+box(151,89,11,10,gold)+ghost('M40 94H150'),['Drive',104,24],['Sensor pair',155,94]),
        flow('Reversal|test','Sensor|test','Pair|keypad')
      ];
    }
    case 'softener':{
      const vessels=tank(57,28,77)+box(106,56,50,49,grey,7)+box(104,51,54,8,mint)+ground;
      return [
        sketch('Compare water samples',repeat(2,i=>group(29+i*77,24,box(0,0,42,73,paper,8)+box(4,22,34,47,glass,4)+path('M22 -8V53',i?teal:gold,6))),['Untreated',51,37],['Treated',128,69]),
        sketch('Review available service space',vessels+path('M19 41H57M69 28V14H163',blue,4)+ghost('M21 48V99H47V47Z'),['Bypass area',82,14],['Access',41,85]),
        sketch('Softener components',vessels+repeat(4,i=>dot(115+i*10,92-i%2*6,5,paper)),['Tank size',70,45],['Salt supply',134,89]),
        flow('Plumber|setup','Retest|hardness','Refill|schedule')
      ];
    }
    case 'paint':return [
      sketch('Bathroom surfaces to inspect',box(18,15,155,90)+windowUnit(29,34,65,48)+fan(144,35,15)+path('M111 102q8 -26 26 -15t31 -2v17Z',none,0,glass),['Vent fan',154,35],['Window',84,59],['Damp area',147,99]),
      sketch('Compare paint under two light sources',swatches+dot(47,18,8,gold)+path('M139 9V15M126 22L133 15H145L152 22Z',ink,1.7,paper),['Daylight',46,18],['Room light',141,22]),
      sketch('Surface preparation',wall+box(32,26,41,28,paper,7)+path('M89 68H166L175 104H84Z',ink,1.6,glass)+path('M88 68H167',gold,4),['Patch area',67,37],['Cover fixtures',141,78]),
      flow('Primer','Finish|coats','Cure and|refit')
    ];
    case 'fire':{
      const brick=(choice??defaultStoveFinish)==='brick',high=stoveHeight==='raised';
      if(choice==='freestanding'||choice==='arched'){
        const arch=choice==='arched',base=high?64:76;
        const stack=box(42,7,103,98,'#cf8968')+repeat(9,i=>path('M42 '+(16+10*i)+'h103m-24 0v-9m-42 0v9','#f1d8b9',1));
        const archTop=base-24;
        const opening=arch?path('M61 104V'+archTop+'q32 -15 64 0V104Z',ink,2,'#694c40')+path('M58 '+(archTop-5)+'q35 -17 70 0','#8f422b',7):'';
        const flue=arch?path('M93 '+base+'v-30',ink,8):path('M93 '+base+'V32H82',ink,8)+dot(82,32,7,ink);
        const stove=stack+opening+flue+box(71,base-9,44,32,ink)+box(76,base-5,34,20,gold)+path('M76 '+(base+23)+'V103M110 '+(base+23)+'V103',ink,4)+box(29,102,127,5,ink);
        return [
          sketch('Existing chimney',stack+box(83,7,20,98,paper)+ghost('M93 95V13'),['Flue',93,24],['Brick',119,78]),
          sketch(arch?'Masonry recess':'Wall connection',stack+opening+flue,[arch?'Brick arch':'Wall collar',arch?115:82,arch?archTop-7:32],['Stovepipe',93,base-7]),
          sketch('Hearth and stove height',stove+dim(155,base+15,155,103),[high?'Raised':'Low',106,base+14],['Hearth',138,103]),
          sketch(arch?'Recessed stove':'Freestanding stove',stove,[arch?'Recess':'Wall flue',arch?120:93,arch?base-13:41],['Wood stove',98,base+6]),
          flow('Inspection','Commission','Handover')
        ];
      }
      const chimney=box(52,10,84,94,brick?'#d9a380':grey)+repeat(7,i=>path('M52 '+(20+12*i)+'h84m-22 0v-10m-39 0v10','#856f5a',.9));
      const base=high?78:91;
      const stove=chimney+box(58,base-36,72,37,ink)+box(64,base-31,60,26,glass)+path('M69 '+(base-10)+'l14 -13m-6 15l11 -11',paper,2)+(brick?'':box(33,98,123,7,wood))+ground;
      return [
        sketch('Flue inspection area',chimney+box(81,9,26,79,paper)+ghost('M95 81V16')+box(70,72,49,32,grey),['Flue',98,26],['Corner unit',108,88]),
        sketch('Corner footprint in plan',path('M23 100V15H169',ink,5)+path('M29 21H140L29 97Z',ink,1.6,brick?'#d9a380':grey)+path('M44 67L99 29L114 47L58 85Z',ink,1.5,glass)+(brick?'':ghost('M30 108L73 112L160 53L147 26')),['Insert',88,52],[brick?'Keep brick':'Hearth outline',brick?33:110,brick?80:87]),
        sketch('Selected viewing height',stove+dim(151,base-5,151,104),['Glass sill',116,base-5],[high?'Raised':'Low',151,base]),
        sketch('Finished corner concept',stove,[brick?'Brick':'Stone',123,26],['Insert',100,base-12]),
        flow('Inspection','Commission','Handover')
      ];
    }
    case 'oak-wall':{
      const panel=boards+box(17,15,30,90,grey)+repeat(3,i=>box(55,27+i*30,109,5,wood));
      return [
        sketch('Oak wall elevation',panel+dim(174,33,174,56),['Shelf spacing',174,45],['Chimney',39,94]),
        sketch('Shelf section',box(32,10,26,101,wood)+box(58,36,111,13,wood)+path('M58 56h58M58 83l48 -27',ink,4)+box(135,49,24,6,gold),['Lighting',149,53],['Support',86,66]),
        sketch('Lighting zones',panel+repeat(3,i=>box(61,33+i*30,95,4,gold)),['Shelf lights',143,35],['Panel bays',129,80]),
        sketch('Finish review',panel+check(148,23)+check(148,87),['Shelf level',126,30],['Panel joints',111,76])
      ];
    }
    case 'kitchen':{
      const galley=choice==='galley',peninsula=choice==='peninsula';
      const plan=box(21,10,147,102)+box(45,14,97,7,gold)+box(36,23,124,22,wood)+box(139,45,21,34,wood)+box(102,82,33,27,grey)+door(104,81,.8)+
        (peninsula?box(36,43,25,34,wood):'')+(galley?box(23,85,47,24,wood):'')+box(136,86,24,23,wood)+group(galley?-22:0,0,kitchenSink);
      const cabinets=box(21,69,138,36,wood)+box(19,66,142,6,grey)+repeat(3,i=>box(22+i*34,15,33,26,wood)+box(22+i*34,73,33,31,wood))+box(125,15,37,90,wood)+box(129,37,29,21,ink)+box(129,62,29,29,ink)+ground;
      return [
        sketch('Kitchen plan, '+(galley?'baking galley':peninsula?'prep peninsula':'perimeter L'),plan,['Bar opening',118,18],['Passage',89,60],['Fridge',123,98]),
        sketch('Pass-through elevation',box(22,15,145,87,grey)+box(38,35,112,44)+box(31,77,127,8,wood)+path('M37 31H151',teal,5),['Soffit',124,26],['Bar opening',111,51],['Counter',134,81]),
        flow('Temporary|kitchen','Trade|disconnects','Approved|removal'),
        sketch('Kitchen service locations',plan+fan(150,62,9)+dot(81,34,4,blue),['Sink',84,34],['Hood wall',150,62]),
        sketch('Cabinet height coordination',cabinets+dim(11,69,11,103),['Raised uppers',101,26],['Oven tower',146,73],['Floor level',146,105]),
        sketch('Worktop in plan',box(17,16,142,36,wood)+box(122,49,37,58,wood)+group(-20,0,kitchenSink)+repeat(4,i=>dot(133+i%2*15,68+Math.floor(i/2)*19,6,grey)),['Double sink',91,33],['Cooking zone',147,86])
      ];
    }
    case 'entryBench':{
      const seat=box(33,99,116,6,ink)+box(27,73,128,27,wood)+repeat(3,i=>box(33+40*i,77,36,19,paper))+
        box(31,66,120,7,mint,3)+box(27,66,4,39,wood)+box(151,66,4,39,wood);
      const back=box(27,5,128,100,wood)+repeat(24,i=>box(31+5*i,6,4,97,wood,0,'#ac8860'));
      const hooks=box(31,38,120,10,wood)+repeat(4,i=>group(46+30*i,42,
        path('M0 -2v8q6 6 6 -1',ink,2)+dot(0,-2,2.2,gold)));
      const cabinet=box(31,5,120,22,wood)+repeat(3,i=>box(31+40*i,6,40,19,wood)+box(47+40*i,22,8,2,gold));
      return [
        sketch('Footprint beside the stairs',path('M15 14H172V102H131V65H119V14',ink,3)+
          repeat(5,i=>box(119,15+9*i,52,9,grey))+box(50,17,65,20,wood)+arrow(32,101,32,10)+arrow(72,84,145,84),
          ['52″ × 16″',89,27],['Hall',32,55],['First step',141,84]),
        sketch('Cushion and shoe storage',ground+seat+dim(17,66,17,104)+text(16,58,'18″')+dim(31,39,151,39),
          ['48″ wide',142,39],['Cushion',141,69],['Shoe cubbies',133,88]),
        sketch('Slatted back and coat rail',back+hooks+dim(106,22,136,22),
          ['12″ apart',121,22],['Four hooks',136,43],['Side panel',153,90]),
        sketch('Floor-to-ceiling built-in',ground+group(42,0,back+hooks+cabinet+
          group(0,52.5,seat,'1 .5'),'.55 1')+path('M14 4H178',ink,2.5),
          ['Upper cabinet',115,15],['Slatted back',116,60],['Cubbies',114,96])
      ];
    }
    case 'entry':{
      const finish=choice==='walnut'?'#9b7250':'#a6bcaa';
      const foyer=box(18,12,155,94)+repeat(4,i=>box(22,15+i*9,52,9,wood))+box(142,18,27,26,finish)+door(50,105,1.25)+path('M120 15V83H172',ink,3)+arrow(100,98,100,30)+box(137,53,31,21,paper,9);
      const basin=box(37,10,52,38,glass,15)+box(25,58,76,28,finish)+box(22,54,82,6)+path('M26 73H100M54 66h18M54 79h18',ink,1.2);
      const bowl=box(120,72,47,14,paper,7)+box(119,68,49,6,paper,3);
      const toilet=wallHungToilet?box(131,46,26,14,gold,2)+dot(139,53,4)+dot(150,53,3):box(126,44,35,29,grey,3)+box(132,84,22,21);
      return [
        sketch('Entry circulation in plan',foyer,['Stairs',66,27],['Passage',100,60],['Door swing',82,81]),
        sketch('Entry threshold section',box(14,74,162,23,grey)+box(14,60,75,14,wood)+box(111,63,65,11,gold)+box(89,55,22,19,mint)+box(90,13,19,39,paper),['Threshold',100,62],['Tile buildup',152,70]),
        wallHungToilet?sketch('In-wall toilet concept, side view',ground+box(50,10,48,94,grey)+box(56,18,32,41,glass,4)+path('M90 16V104H64',ink,5)+box(97,32,6,13,gold)+path('M98 66H166Q166 90 136 90H98Z',ink,2,paper),['In-wall tank',76,26],['Flush plate',101,41],['Carrier',90,92]):
          sketch('Vanity backing concept',boards+box(23,48,137,18,mint)+ghost('M41 43H143V84H41Z'),['Backing',122,56],['Vanity outline',136,84]),
        sketch('Half bath elevation',ground+basin+toilet+bowl,['Mirror',75,27],['Floating vanity',88,67],[wallHungToilet?'Wall-hung bowl':'Floor toilet',149,81])
      ];
    }
    case 'flooring':{
      const slab=box(16,78,163,26,grey)+repeat(8,i=>dot(25+19*i,87+i%3*4,1.6,'#95a8a1',none));
      const membrane=slab+box(16,70,163,8,wood)+box(16,56,163,14,gold)+repeat(9,i=>box(20+i*18,56,10,8,wood,0));
      const tiles=membrane+box(16,48,163,8,wood)+box(16,31,79,17,paper)+box(100,31,79,17,paper);
      return [
        sketch('Room takeoff in plan',path('M37 27H166V65H124V104H37Z',ink,2,mint)+dim(38,16,165,16)+dim(24,28,24,104)+ghost('M124 27V65H37'),['Room width',114,16],['Separate bay',146,52],['Room depth',24,94]),
        sketch('Floor buildup and door clearance',tiles+box(49,7,16,14,wood)+dim(77,8,77,29),['Door gap',77,20],['Tile assembly',144,48],['Substrate',140,86]),
        flow('Material|testing','Hazard|review','Access and|dust plan'),
        sketch('Salvage trim and expose slab',slab+box(21,14,18,64,grey)+box(54,20,12,38,wood)+arrow(42,46,51,46)+box(80,54,89,11,gold)+arrow(116,51,116,20),['Trim',59,33],['Old finish',155,59],['Slab',143,94]),
        sketch('Straightedge over high and low spots',path('M16 49Q65 88 110 49L174 50V100H16Z',ink,2,grey)+box(13,38,165,10,wood)+dim(65,50,65,67),['Straightedge',145,43],['Low spot',65,62]),
        sketch('Prepared surface after filling a low spot',path('M16 49Q65 88 110 49L174 50V100H16Z',ink,2,grey)+path('M16 49Q65 88 110 49Z',teal,1,mint)+box(13,38,165,10,wood),['Flat plane',144,48],['Patch area',57,60]),
        sketch('Balanced edge cuts in plan',box(17,16,157,90,grey)+repeat(3,i=>group(22,21+i*27,box(0,0,22,25,gold)+box(24,0,49,25)+box(75,0,49,25)+box(126,0,22,25,gold)))+ghost('M96 8V114'),['Centerline',96,20],['Edge cuts',159,59],['Perimeter',171,98]),
        sketch('Membrane section',membrane,['Membrane',146,60],['Mortar',116,74],['Substrate',144,94]),
        sketch('Tile movement across combed ridges in plan',box(22,19,144,86,wood)+repeat(14,i=>path('M'+(29+10*i)+' 23V101','#ac8457',3))+box(32,36,79,54,paper)+dim(42,63,100,63),['Ridges',141,35],['Tile travel',83,63]),
        sketch('Adjacent tiles at a threshold',tiles+path('M67 26H122M96 26V49',teal,4)+path('M127 48H180V30',blue,4),['Clip',101,26],['Profile leg',161,48]),
        sketch('Joint types in plan',box(16,20,155,82,grey)+repeat(3,i=>box(20+i*50,24,46,35,paper)+box(20+i*50,65,46,33,paper))+path('M19 62H169',teal,4),['Field grout',118,38],['Movement joint',130,62]),
        flow('Cure','Refit and|test doors','Label spare|tiles')
      ];
    }
    case 'family':return [
      sketch('Rear wall elevation',glassWall+group(99,45,airUnit(40),.56)+ground,['Picture window',94,44],['AC access',142,90]),
      sketch('Projection and sight lines in section',box(23,24,6,67,ink)+path('M143 26L30 29V88Z',none,0,'#f5dfb6')+box(139,20,32,15,grey)+box(91,78,40,26,mint,5)+box(126,61,14,43,mint,5)+ghost('M118 67L32 46')+ground,['Projector',151,26],['Seating',121,90]),
      sketch('Shades and service route',glassWall+box(21,19,145,11,wood)+box(26,30,135,18,paper)+ghost('M18 104H171V28'),['Shade',151,30],['Signal route',153,104]),
      sketch('Carpet and pad at the stair',path('M14 49H104V85H177V105H14Z',ink,2,wood)+path('M15 43H110V79H177',blue,8)+path('M15 34H120V70H177',choice==='moss'?'#718667':'#b0997d',9),['Carpet',93,33],['Pad',110,56],['Stair edge',122,75])
    ];
    case 'laundry':{
      const lg=choice==='lg';
      return [
        sketch('Stack clearance, front and side',stack+path('M15 12H173',ink,2)+dim(22,13,22,104)+box(111,22,43,83,grey)+path('M172 12V105',ink,3)+dim(156,56,170,56),['Niche height',22,33],['Rear space',164,57]),
        sketch(lg?'Ventless laundry tower':'Stacked pair',stack+box(36,60,45,7,lg?teal:gold),['Dryer',65,39],[lg?'Controls':'Stack kit',72,64],['Washer',64,91]),
        lg?sketch('Ventless dryer review',stack+ghost('M84 33H142V84H166')+box(149,15,21,18,grey)+path('M149 15L170 33M170 15L149 33',ink,2),['Old vent',160,22],['Drain review',142,77]):
          sketch('Vented dryer route review',stack+path('M83 31H165V45',blue,8)+path('M148 13V105',ink,3)+box(154,36,23,10,mint),['Outside hood',169,42],['Wall',149,82]),
        flow('Disconnect','Remove|uppers','Wall and|tile work'),
        sketch('Back wall elevation',box(29,8,132,97)+stack+check(94,40)+check(94,86),['Drying test',104,40],['Fill and spin',104,86])
      ];
    }
    case 'laundry-storage':{
      const utility=box(70,97,56,8,teal,4)+box(84,87,29,10,grey);
      return [
        sketch('Laundry room in plan',box(37,10,123,101)+box(41,14,49,39,grey)+dot(65,34,13,glass)+box(92,14,34,39,wood)+door(95,54,-.73)+box(127,65,29,39,glass)+arrow(72,107,72,65),['Left stack',64,30],['Tall cabinet',110,44],['Sink at entry',139,89]),
        sketch('Utility sink wall',sink+ghost('M100 18H167')+path('M126 11l14 14m0 -14l-14 14',ink,2),['Remove shelf',153,18],['Sink support',136,61],['Drain access',129,96]),
        sketch('Dock below the utility sink',group(14,4,sink,.75)+utility+ground+ghost('M62 78H135V104H62Z'),['Sink',104,46],['Dock space',111,91]),
        sketch('Shield above the dock',group(14,4,sink,.75)+utility+ground+path('M53 82H138',gold,5),['Plumbing',105,76],['Shield',133,82],['Dock',116,101]),
        sketch('Robot travel in plan',box(32,12,118,98)+box(126,53,24,37,mint)+dot(65,73,20,grey)+dot(65,73,7,paper)+arrow(121,65,90,65)+arrow(90,81,121,81),['Dock',140,56],['Return path',111,81])
      ];
    }
    case 'removeChute':{
      const rooms=path('M28 9V111H166M28 53H166M28 64H166',ink,2);
      const pantry=box(88,65,43,45,wood)+path('M88 78H131')+dot(121,91,2,ink);
      const chute=box(29,22,39,30,grey)+box(34,29,29,14,wood)+box(37,53,23,11,grey)+
        box(29,65,39,24,wood)+repeat(6,i=>path('M'+(34+i*5)+' 66v22',ink,1));
      return [
        sketch('Laundry chute in section',rooms+pantry+chute,['Bedroom hatch',54,34],['Laundry outlet',58,79]),
        sketch('Remove the chute and keep the pantry',rooms+pantry+ghost('M29 22H68V89H29Z')+arrow(70,35,123,35),['Remove',94,35],['Keep pantry',121,89]),
        sketch('Close the opening between floors',rooms+box(29,51,46,6,wood)+box(29,58,46,7,mint),['Subfloor',64,54],['Ceiling',64,62]),
        sketch('Match the surrounding finishes',rooms+pantry+path('M32 14V49H161M32 68H80',teal,4)+check(96,20)+check(47,82),['Floor and trim',114,49],['Paint',56,68])
      ];
    }
    case 'primary':{
      const nook=choice==='nook',retreat=choice==='retreat';
      const shower=box(30,16,118,90,glass)+dot(85,58,5,ink);
      const seat=nook?box(31,17,116,22,wood):box(121,17,26,88,wood);
      const vanity=box(35,58,119,45,wood)+box(30,52,129,9,paper)+repeat(2,i=>box(39+i*61,14,49,33,glass,8)+box(47+i*61,48,35,9,paper,4));
      return [
        sketch('Suite shower in plan',shower+seat+dim(48,nook?43:24,48,99),['Bench',133,nook?27:36],['Clear floor',89,85]),
        sketch('Wardrobe locations in the selected suite',box(18,13,158,96)+box(41,52,43,48,grey)+box(45,83,35,12,paper)+
          (nook?box(20,15,44,15,wood)+box(129,93,43,14,wood):box(retreat?105:113,15,14,retreat?43:58,wood))+
          box(132,nook||retreat?16:76,39,29,glass),['Wardrobe',nook?52:retreat?111:120,25],['Bath zone',150,nook||retreat?40:88]),
        flow('Guest bath|available','Framing and|backing','Rough-in|inspection'),
        sketch('Shower waterproofing review in section',path('M24 13V103H170V12',ink,5)+path('M29 16V91L84 97L132 91V55H165V13',teal,5)+box(80,91,13,10,grey)+path('M31 68H130V89L95 93H76L31 88Z',none,0,glass),['Seat',151,56],['Water test',111,81],['Drain',89,97]),
        sketch('Double vanity elevation',vanity+ground,['Mirrors',136,25],['Double basin',130,56],['Storage',122,92]),
        flow('Drainage|and fan','Wardrobe|travel','Final|inspection')
      ];
    }
    case 'upstairs':{
      const f=woodFloors[choice]??woodFloors.knightsbridge,count=Math.round(28/f.width),h=86/count;
      const rows=repeat(count,i=>box(21,18+i*h,142,h,i%2?f.color:wood,0)+path('M'+(42+i*41%92)+' '+(18+i*h)+'v'+h));
      const base=box(14,80,163,20,grey),boards=box(14,62,163,15,f.color);
      return [
        sketch('Bedroom level takeoff',box(50,6,79,110,mint)+path('M50 42H105V82H50M87 82V116M105 42V6')+box(105,6,24,36,glass)+box(105,58,24,24,glass)+box(109,46,20,8,grey)+repeat(4,i=>path('M'+(113+i*4)+' 46v8')),['Bedrooms',82,23],['Stairs',121,50],['Bath tile',114,73]),
        sketch('Two finishes at a door',base+box(14,62,80,18,f.color)+box(96,68,81,12,glass)+path('M83 61h13l12 6',teal,4)+box(43,8,17,37,wood)+dim(71,44,71,62),['Door gap',71,51],['Transition',95,62],['Bath tile',146,76]),
        sketch('Subfloor inspection',base+box(18,69,154,9,wood)+box(96,19,46,38,mint,5)+box(103,26,32,16)+text(119,38,'%',12)+path('M105 57v17m25 -17v17',ink,3),['Meter',136,33],['Subfloor',147,76]),
        sketch('Staggered plank layout',rows+ghost('M15 12H170V110H15Z')+dim(21,8,163,8),['Board run',100,8],['End joints',83,18+1.5*h],['Wall gap',168,99]),
        sketch(f.type+' wood floor section',base+box(14,77,163,3,teal)+boards+box(14,11,16,51,grey)+box(14,61,25,18,grey)+box(39,61,10,19,paper,0,paper)+dim(40,50,50,50)+(f.type==='Engineered'?path('M50 67H176M50 72H176',ink,1):''),['Edge gap',45,51],[f.type+' wood',137,67],['Subfloor',141,90]),
        sketch('Hall floor at the stairs',box(10,43,91,59,grey)+box(101,80,73,22,grey)+box(10,30,80,13,f.color)+path('M90 30H115V50H101V43H90Z',ink,1.6,wood)+box(103,70,71,10,wood),['Hall floor',72,36],['Stair nose',110,45],['Tread',149,73])
      ];
    }
    case 'guest':{
      const tub=box(38,64,125,38,paper,6)+box(42,64,117,9,glass)+path('M46 22V61m0 -37h23v7M47 51h20',blue,4)+path('M33 11V105',ink,6)+ground;
      return [
        sketch('Hall bath tub elevation',tub,['Exterior wall',33,17],['Tub fittings',56,51],['Bathtub',140,85]),
        sketch('Hall bath zones in plan',box(24,10,149,101)+box(28,14,61,31,wood)+box(28,63,141,43,glass,9)+box(107,17,58,39,gold)+path('M112 22h45v9h-45v9h45v10h-45',paper,3),['Vanity',65,31],['Floor heat',144,40],['Tub',132,89]),
        flow('Isolation','Damage|review','Plumbing|and wiring'),
        flow('Waterproof|review','Heat system|test','Inspection'),
        sketch('Finished tub and floor',tub+path('M40 108H171',gold,5)+check(148,84),['Tub test',144,85],['Floor cure',119,107]),
        sketch('Door clearances in plan',box(21,12,151,95)+door(29,103)+door(88,103)+path('M23 58H169',teal,2)+repeat(4,i=>path('M133 '+(20+i*10)+'h37')),['Stair edge',149,49],['Closet swing',108,76])
      ];
    }
    case 'exterior':return [
      flow('Site reports','Repair|priorities','Approvals'),
      sketch('Roof review before solar',roof+path('M44 64L114 13',teal,8)+path('M56 80l22 25M97 48l29 35',wood,6),['Solar zone',91,30],['Decking',115,29],['Framing',118,76]),
      sketch('Drainage and two retaining tiers',path('M12 99H72V70H120V37H180V111H12Z',ink,2,wood)+box(68,61,12,45,grey)+box(117,26,12,50,grey)+path('M21 22V83H44',blue,5),['Upper wall',124,41],['Lower wall',73,76],['Downspout',37,84]),
      sketch('Patio and service access in plan',box(20,68,151,37,grey)+box(33,20,83,48,wood)+box(109,42,23,26,wood)+box(147,44,21,20,mint)+ghost('M139 27H177V67H137Z'),['Patio',83,33],['AC access',159,56],['House',117,89]),
      sketch('Rain collection review',path('M14 45L55 17L104 45H114V63',ink,4)+tank(97,57,48)+path('M129 68H150V85',blue,3)+arrow(151,86,174,96,blue)+ground,['Roof runoff',96,40],['Overflow',150,78],['Tank',115,93]),
      sketch('Garden paths and separate hedge',repeat(7,i=>tree(24+i*23,27,11))+path('M28 106C91 97 71 50 171 64',wood,17)+tree(54,62,15)+tree(129,91,18),['Hedge',142,28],['Path',155,64],['Bed',134,95])
    ];
  }
}
