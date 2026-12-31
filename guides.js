const dektonFinishes={
  danae:{name:'Danae',color:'#d9c5a9',rate:115},
  zenith:{name:'Zenith',color:'#f6f5ee',rate:120},
  kreta:{name:'Kreta',color:'#918f87',rate:125},
  sirius:{name:'Sirius',color:'#303631',rate:135}
};

const garageOpeners={
  B4210:{name:'Chamberlain B4210',detail:'¾ HP · dual lights',price:249,product:343535254},
  B3010:{name:'Chamberlain B3010',detail:'½ HP · single light',price:229,product:336430699},
  B5330:{name:'Chamberlain B5330',detail:'1 HP · camera',price:339,product:336430711}
};
const garageKeypad={name:'Chamberlain CH348 keypad',price:44.62,product:334376463};
const equipment={
  fan:{name:'Hunter Dempsey 44″ · 59244',price:199.99,product:300241335,match:'Price per fan. Verify the drop and blade clearance.'},
  steel:{name:'Broan Glacier 30″ · BCSQ130SS',price:286.15,product:308016060,match:'Check cabinet fit and duct requirements.'},
  black:{name:'Broan Glacier 30″ · BCDF130BLS',price:424,product:302792125,match:'Black stainless reference for the matte finish. Check fit.'},
  erv:{name:'Broan B130E65RT',price:1159.82,product:'https://www.supplyhouse.com/Broan-B130E65RT-130-CFM-AI-Series-Energy-Recovery-Ventilator-w-Top-Ports-67-Efficiency'},
  charger:{name:'Emporia Classic Level 2',price:449,product:'https://shop.emporiaenergy.com/products/emporia-ev-charger',match:'Charger only. Confirm connector and overhead hardware.'},
  rack:{name:'PRx CORE Low Ceiling',price:749.99,product:'https://prxperformance.com/products/profile-core-low-ceiling-squat-rack'},
  bench:{name:'PRx Profile Flat bench',price:499.99,product:'https://prxperformance.com/products/profile-folding-bench'},
  sauna:{name:'Heavenly Heat BOX',price:3399,product:'https://heavenlyheatsaunas.com/products/box-sauna'},
  softener:{name:'GE 40,200 grain · GXSH40V',price:497,product:203219780,match:'Size after testing water hardness.'},
  paint:{name:'BEHR Premium Plus · 305001',price:43.98,product:202761530,match:'White semi-gloss, per gallon.'},
  washer:{name:'GE Profile washer · PFW870SPVRS',price:1304.10,product:328425580},
  dryer:{name:'GE Profile dryer · PFD87ESPVRS',price:1304.10,product:328425596},
  tower:{name:'LG WashTower · WKHC252HBA',price:2599,product:328507711}
};
const solarInverters={hybrid:{name:'Hybrid inverter'},grid:{name:'Grid-tied inverter'}};
const batterySizes={
  single:{name:'5 kWh · 1 unit',count:1},
  pair:{name:'10 kWh · 2 units',count:2},
  trio:{name:'15 kWh · 3 units',count:3},
  eg4:{name:'14.3 kWh · EG4',count:1}
};

function renovationGuide(id, {floor,area,waste,system,laundry,panels,pv,planting,plants,edits={},choice,kitchen,dekton='danae',wardrobeFeet=12,wallHungToilet=false,prxBench=false,batteryLocation,inverterLocation}){
  function guide(note,steps,materials,trades=[],labour=[]){
    return {note,steps,lines:[materials,trades,labour].flatMap((group,k)=>
      group.map(([name,qty,rate,unit='lot',link])=>({
        name,qty,rate:rate?.price??rate,retail:rate?.product?rate:undefined,unit,link,kind:['materials','trades','labour'][k]
      })))};
  }
  switch(id){
    case 'flooring':{
      const f=mainFloors[floor],cases=Math.ceil(area*(100+waste)/(100*f.caseFt)-1e-9);
      const big='DITRA · 323 ft²',small='DITRA · 54 ft²';
      const bigPrice=edits[big]?.rate??648.48,smallPrice=edits[small]?.rate??123.95;
      const target=Math.ceil(area*105/100);
      let best=Infinity,large=0,short=0;
      for(let n=0;n<=Math.ceil(target/323);n++){
        const m=Math.max(0,Math.ceil((target-323*n)/54));
        const total=n*Math.round(bigPrice*100)+m*Math.round(smallPrice*100);
        if(total<=best){best=total;large=n;short=m;}
      }
      return guide(f.name+' · '+cases+(cases===1?' case covers ':' cases cover ')+(cases*f.caseFt).toFixed(1)+' ft². Tile includes '+waste+'% extra. The lowest-cost roll mix covers 5% extra for cuts. Labour uses net area. Prep assumes scattered low spots. Excludes a full pour, abatement and major repairs.',[
        'Measure each room. Check the substrate under every finish. If any floor is framed, verify its structure and tile assembly separately. Confirm stove, cabinet and entry plans first.',
        'Order samples. Check wear, wet slip rating, actual sizes, shade lots and joint widths. Allow for the dishwasher, door swings, stair edges and the full tile buildup.',
        'Have suspect flooring, backing or adhesive tested before disturbing it. Resolve any hazards first. Arrange dust controls, wet cutting, temporary access and appliance moves.',
        'Label and remove reusable trim. Remove the old flooring and approved residues, haul out debris and clean the slab.',
        'Check concrete moisture, cracks and joints. Resolve moisture or displacement before covering. Mark high and low spots with a straightedge.',
        'Flatten before tiling. Use compatible primer and patch or leveller where needed. Follow cure times and recheck flatness against the tile specification.',
        'Dry-lay a run through the entry and kitchen. Balance edge cuts and mark transitions, perimeter gaps and field movement joints. Follow the tile maker’s offset limit.',
        'Spread approved thinset on the prepared slab. Embed the uncoupling membrane fleece, lift a corner to check transfer, then reseat. Detail seams where waterproofing is part of the design.',
        'Fill membrane cavities, comb fresh thinset in one direction and coat tile backs as needed. Bed tiles across the ridges. Lift samples to verify coverage.',
        'As you set tile, use spacers and clips, bed threshold profile legs under the edges and keep movement joints clear. Check adjacent edges for height changes.',
        'Protect the floor through cure. Remove spacers and clips, clean the joints and grout the field. Use specified flexible sealant or profiles at movement joints.',
        'Clean haze, let the system cure for traffic and heavy loads, then refit trim and appliances. Test doors and save labelled spare tiles.'
      ],[
        [f.name+' porcelain',cases,f,'cases','count'],
        ['Removal supplies & dust control',1,150],['Disposal & haul-off',1,385],
        ['Primer',2,42,'gal'],['Patch / leveller',Math.ceil(area/115),41,'bags'],
        [big,large,bigPrice,'rolls','count'],[small,short,smallPrice,'rolls','count'],
        ['Thinset below · 150 ft²/bag',Math.ceil(area/150),36.98,'bags','count'],
        ['Thinset above · 40 ft²/bag',Math.ceil(area/40),36.98,'bags','count'],
        ['Spacers, clips & wedges',Math.ceil(area/100),26,'packs'],
        ['Edge profiles · 98½″',2,13.98,'pcs'],['Threshold reducers · 98½″',3,23.74,'pcs'],
        ['Grout · ~'+f.grout+' ft²/box',Math.ceil(area/f.grout),40.87,'boxes','count'],
        ['Backer rod & flexible sealant',8,19,'sets'],['Trim & touch-ups',150,1.85,'ft'],
        ['Saw, mixer & tools',1,295]
      ],[['Testing allowance',1,275,'visit']],[
        ['Remove existing flooring',area,1.5,'ft²','count'],['Slab prep',area,1,'ft²','count'],
        ['Lay membrane',area,1.25,'ft²','count'],['Set & grout · '+f.name,area,f.rate,'ft²','count'],
        ['Refit trim & appliances',8,55,'hr']
      ]);
    }
    case 'checks':return guide('Diagnostic visit allowances. Price the repairs after the reports.',[
      'Photograph the north siding, kitchen beds, downspout and retaining wall during rain from a safe spot.',
      'Arrange a roof and moisture survey and a separate pest inspection. Mark affected siding bays.',
      'Have the clay line scoped. Obtain a drainage and wall assessment before disturbing the grade.',
      'Record repairs in order of urgency and mark access routes to preserve during planting.'
    ],[['Moisture meter',1,45,'tool'],['Flags & marking supplies',1,15]],
    [['Roof & moisture survey',1,250,'visit'],['Pest inspection',1,125,'visit'],['Clay line camera',1,275,'visit'],['Drainage & wall review',1,350,'visit']],[['Document conditions',3,45,'hr']]);
    case 'heat':{
      const split=system==='split';
      return guide((split?'Two ducted systems and a separate heat pump water heater.':'One air-to-water unit, two air handlers and an indirect tank.')+' Excludes service upgrades, full duct replacement and insulation.',[
        'Have a contractor model room loads after the planned window and insulation work. Identify which furnace serves each room.',
        'Compare winter capacity, backup heat, hot-water recovery and electrical demand. Verify both pads, attic access and duct capacity.',
        'Agree on equipment, controls and permits. Plan condensate routes, freeze protection and the switch from existing gas appliances.',
        'Schedule professional removal, installation and inspections before closing attic or basement work.',
        'Request air balancing, heating and cooling tests, hot-water checks, controller training and warranty records.'
      ],[...(split?[['Heat pump & air handler pair',2,5500,'sets'],['Heat pump water heater',1,2300,'unit']]:
        [['Air-to-water heat pump',1,8500,'unit'],['Ducted water coil handlers',2,2250,'units'],['Indirect tank',1,2400,'unit']]),
        ['Lines, valves & controls',1,2300],['Pads, drains & duct adapters',2,550,'sets'],['Permits & recycling',1,650]],
      [['Load design & balancing',1,950],['Mechanical installation',64,115,'hr'],['Electrical & plumbing',24,125,'hr']],[['Access & finish repairs',12,55,'hr']]);
    }
    case 'openings':return guide('One package for 16 windows and two doors. No supplier quote assumed. Includes two enlarged openings and a provisional front door. Reconcile freight, duties and local approvals before ordering.',[
      'Verify all 18 entries against the rough openings. Confirm height versus width, handing, sill height and the second guest bathroom dimension.',
      'Choose the slider panels and front door. Obtain a structural review for the primary window and slider changes. Verify egress, glazing and energy requirements locally.',
      'Compare landed quotes including screens, hardware, packaging and delivery. Approve shop drawings after field verification.',
      'Arrange permits and staging. Have the crew prepare the openings, flash and set each unit before final siding.',
      'Test operation, drainage and locks. Seal the openings and finish trimless wall returns on all 16 windows, without casing or projecting wood sills. Record warranties and sign off each room.'
    ],[['Picture windows',9,535,'units'],['Inswing casements',5,610,'units'],['Bonus double casement',1,975,'unit'],['Family picture window',1,1450,'unit'],['Lift & slide',1,5400,'unit'],['Front door set',1,3900,'set'],['Flashing, seals & finishes',18,95,'sets'],['Delivery & import allowance',1,2400],['Framing materials',2,550,'openings'],['Permits',1,450]],
    [['Design & structural work',2,1750,'openings'],['Window fitting',16,325,'units'],['Door fitting',2,850,'units']],[['Wall returns & touch-ups',18,85,'openings']]);
    case 'air':return guide('Planning and testing only. Equipment belongs to the stove, hood and ERV projects.',[
      'List the two gas furnaces, water heater, kitchen exhaust and proposed stove. Collect equipment ratings and vent routes.',
      'Arrange a professional chimney inspection, including the corner stove proposal.',
      'Have the HVAC designer review exhaust, make-up air, four ERV paths and combustion safety together.',
      'Save the written design and unresolved items with each quote. Schedule final testing after equipment changes.'
    ],[['Test plugs & consumables',1,35]],[['Chimney inspection',1,325,'visit'],['Ventilation design',4,120,'hr'],['Baseline safety testing',1,245,'visit']],[['Equipment inventory',2,45,'hr']]);
    case 'fans':return guide('Assumes two rooms. Change the quantities for additional fans.',[
      'Mark the guest room and office ceiling centers. Check door, light and blade clearances.',
      'Select quiet fixtures and compatible controls. Combine the work with upstairs wiring.',
      'Have an electrician verify supports, fit fan-rated boxes and install switches before attic sealing.',
      'Mount and test both fans with the electrician. Check vibration and touch up ceilings.'
    ],[['Fans',2,equipment.fan,'units'],['Rated supports',2,28,'sets'],['Switches & wiring',2,42,'sets'],['Patch supplies',1,25]],
    [['Electrical & mounting',4,105,'hr']],[['Patch & paint',2,45,'hr']]);
    case 'hood':return guide('Existing wall route assumed. Allow separately for make-up air equipment if required.',[
      'Confirm the cooking position, cooktop specifications and cabinet dimensions before ordering the raised uppers.',
      'Have the installer verify the existing exterior path, hood sizing and make-up air needs.',
      'Order a compatible hood, transition and termination. Coordinate wiring and duct work while the wall is accessible.',
      'Have the installer fit and commission the hood. Check discharge, noise and controls, then finish surrounding trim.'
    ],[choice==='black'?['Black hood insert',1,equipment.black,'unit']:['Hood insert',1,equipment.steel,'unit'],['Duct, transition & cap',1,220],['Electrical supplies',1,80],['Cabinet infill',1,125]],
    [['Mechanical & electrical',7,110,'hr']],[['Cabinet finishing',4,60,'hr']]);
    case 'erv':return guide('Uses the basement Broan concept. All four modeled paths need site verification.',[
      'The ERV replaces the green shelf facing the furnace. Check the fit above the workbench, access to both units, airflow target and return duct with the installer.',
      'Intake through the left pane beside the water heater. Exhaust left of the furnace. Verify the window elbow, hood heights and clearance from combustion vents.',
      'Have the installer mount the unit and complete approved ducts, weather sealing, power and controls before siding.',
      'Request measured supply and exhaust flows, blower interlock and combustion safety checks. Record filter access and maintenance dates.'
    ],[['Broan B130E65RT',1,equipment.erv,'unit'],['Exterior insulated runs',2,125,'runs'],['Interior ducts & taps',2,85,'runs'],['Weather hoods',2,65,'units'],['Controls & mounting kit',1,190],['Seals & insulation',1,65]],
    [['HVAC & electrical',10,110,'hr'],['Balance & safety tests',1,275,'visit']],[['Access & patching',4,50,'hr']]);
    case 'atticErv':return guide('Second floor only · Dedicated ducts. Unit and attic temperature protection to be confirmed.',[
      'Have an HVAC designer size the upstairs ERV alongside the basement system. Check attic temperature limits, frost protection and filter access.',
      'Confirm four bedroom supplies, the hall extract and airflow with doors shut. Review both outdoor locations against flues and roof vents.',
      'Have the crew install the approved unit, insulated ducts, roof terminals, power and controls. Check seals and drainage requirements.',
      'Balance both airflows and record room readings, combustion safety checks and the filter schedule.'
    ],[['Compact ERV allowance',1,1650,'unit'],['Insulated ductwork',75,14,'ft'],['Bedroom diffusers',4,42,'units'],['Hall extract grille',1,55],
      ['Roof terminals & flashing',2,165,'units'],['Platform & temperature protection',1,480],['Controls & wiring',1,220]],
    [['HVAC & electrical',16,110,'hr'],['Roofing',4,95,'hr'],['Balancing & safety tests',1,275,'visit']],[['Access & patching',4,50,'hr']]);
    case 'soffits':return guide('Main roof · 121 ft allowance. Baffles are in the insulation project.',[
      'Map the eaves and mark blocked bays, the chimney and roof junctions.',
      'Have the roofer match the intake area to the planned exhaust using the panel ratings.',
      'Have the crew fit the vented panels and matching trim along the agreed runs.',
      'Check each intake path from the attic before insulation goes in.'
    ],[['Vented soffit panels',121,7,'ft'],['Channels & trim',1,240],['Fasteners & ends',1,85]],
    [['Soffit crew',16,85,'hr']],[['Ground prep & cleanup',4,45,'hr']]);
    case 'ridgeVent':return guide('Main hip roof · 16 ft allowance. Existing roof outlets shown pending identification.',[
      'Identify each roof outlet and measure usable ridge length.',
      'Have the roofer confirm available intake, exhaust capacity and which roof outlets stay.',
      'Have the roofing crew install the specified ridge vent and matching cap shingles.',
      'Check the end closures and roof finish with the roofer. Record the installed vent length.'
    ],[['Ridge vent',16,12,'ft'],['Cap shingles',1,95,'bundle'],['End closures & fasteners',1,60]],
    [['Roofing crew',8,95,'hr']],[['Ground prep & cleanup',2,45,'hr']]);
    case 'backupBattery':{
      const {name,count}=batterySizes[choice]||batterySizes.single;
      const steps=[
        'List essential circuits and desired backup hours. Have the installer check startup loads and expected runtime. Leave EV charging out unless sized for it.',
        batteryLocation==='shed'?'Measure the shed with doors closed. Check structural support, clearances, temperature, dampness and fire separation with the installer and permitting office. Price any rebuild separately.':
          'Mark the proposed battery positions on the garage brick wall. Have the installer check wall support, clearances, vehicle protection and access with both cars parked.',
        'Request a quote for compatible backup controls and installation. Confirm solar compatibility, permits and electrical capacity with the licensed installer.',
        'After inspection, have the installer simulate an outage, verify the selected circuits stay on and confirm the system returns to grid power.'
      ];
      if(choice==='eg4')return guide('Former solar add-on. Requires a compatible hybrid inverter. Enter a separate quote for installation and permits below.',steps,
        [['EG4 · 14.3 kWh',1,3700,'unit','count'],['Backup equipment',1,1200,'lot','count']],
        [['Installation & permits · enter quote',1,0,'job','count']]);
      return guide(name+' · Enphase IQ Battery 5P for selected circuits. Installed estimate before incentives. Hardware and labor splits are illustrative. Panel or service upgrades are extra.',steps,
        [['IQ Battery 5P · 5 kWh',count,4000,'units','count'],['Backup controller & equipment',1,3000,'lot','count']],
        [['Battery installation',count,1000,'units','count'],['Integration, permits & commissioning',1,4000,'job','count']]);
    }
    case 'evCharger':return guide('One hardwired Level 2 charger with a ceiling drop by the garage door. The base estimate includes an electrician, circuit materials and routine permit fees. Overhead hardware and panel upgrades need separate quotes.',[
      choice==='middle'?'Park both cars nose-first. Check cable reach from between the doors to each rear port and confirm the connector fits both cars.':
        'Pull in nose-first. Check the reach from the outer edge of the bay to the rear charge port and confirm the connector fits your car.',
      'Have a licensed electrician assess capacity at the basement panel, including planned loads. Confirm a circuit route and ask for a quote before closing the garage ceiling.',
      'Confirm permits and have the electrician verify the ceiling mount, cable support and door travel before installing the dedicated circuit and charger.',
      'After inspection, test charging at the rear port. Return the handle to its hanging position and check clearance through the full travel of both doors.'
    ],[['Level 2 charger',1,equipment.charger,'unit']],[['Electrical installation, materials & permits',1,1250,'job']]);
    case 'garage-roof':
    case 'attic':{
      const garage=id==='garage-roof';
      return guide(garage?'Allow 600 ft² across both roof zones pending a site takeoff. Subtract any work included in the attic bid.':'Assumes 1,000 ft² in the main attic only. Confirm the scope behind the existing $4,000 allowance.',[
        garage?'Survey both the garage and sloping bonus ceiling. Mark the heated boundary and preserve the garage separation.':'Locate roof leaks, suspect insulation, exhaust terminations, attic furnace access and the existing air barrier.',
        'Have the contractor specify vented or unvented assemblies and insulation depth for each zone. Price baffles only along vented paths.',
        garage?'Finish solar conduit, sewing lights and rack backing. Photograph hidden services before covering.':'Finish fan boxes, switch wiring and HVAC work. Protect equipment access and verify required clearances.',
        'Repair leaks, seal approved penetrations and fit eave baffles in the vented bays. Inspect the air path before covering.',
        'Install the specified insulation without blocking ventilation or service access. Check depth and continuity, then close access panels.'
      ],[['Baffles',garage?30:45,4,'pcs'],['Seals & dams',1,garage?175:225],['Insulation',garage?600:1000,garage?2.4:1.6,'ft²'],[garage?'Access & ceiling patch':'Insulated hatch & markers',1,185]],
      [['Assembly & air-seal review',1,275,'visit'],['Insulation crew',garage?14:16,78,'hr']],[['Prep & reinstatement',garage?10:6,50,'hr']]);
    }
    case 'solar':{
      const [panel,mount,parts,site,grid,hybrid]=pv;
      const inverter=solarInverters[choice]||solarInverters.hybrid;
      const fees=Math.round(site*50)/100;
      return guide(panels+' panels · '+inverter.name+'. Site allowance split equally between fees and specialist work. Edit linked prices above. Excludes roof repairs, storage and panel upgrades.',[
        'Check the garage roof, structure, shading and service capacity. Resolve roof repairs and mark the conduit route before insulation.',
        'Have the installer check the inverter '+(inverterLocation==='garage'?'on the garage brick wall':'beside the basement panel')+' for working space, door swing, cooling, cable routing and compatibility with any storage system.',
        'Get the utility and permitting requirements in writing before purchasing. Confirm which portions you can handle.',
        'Coordinate approved roof attachments, weather protection and electrical installation with qualified trades.',
        'Arrange inspection and permission to operate. Have the installer commission production monitoring.'
      ],[['Panels',panels,panel,'units','linked'],['Mounting',panels,mount,'sets','linked'],['Electrical parts',panels,parts,'sets','linked'],[inverter.name,1,choice==='grid'?grid:hybrid,'unit','linked'],
        ['Site fees',1,fees,'lot','linked']],
      [['Site specialist share',1,Math.round((site-fees)*100)/100,'lot','linked']],[['Additional installer crew',panels,265,'panels','count'],['Coordination & logistics',8,65,'hr']]);
    }
    case 'siding':return guide('Localized repairs and stain. Measure exposed siding area. Excludes full replacement.',[
      'Map soft spots on the north wall and near beds. Resolve moisture and pests before covering damage.',
      'Match siding profile and test stain on a dry sample. Confirm safe coating removal before surface prep.',
      'Complete opening changes and external vent work. Have a siding contractor inspect flashing and replace damaged boards.',
      'Prepare clean dry surfaces, protect glass and apply the specified finish. Check seals and drainage before planting.'
    ],[['Replacement siding',120,6,'ft²'],['Flashings & fasteners',1,195],['Wash & masking',1,105],['Stain',10,62,'gal'],['Access equipment',1,350]],
    [['Elevated work & flashing',18,85,'hr']],[['Prep & accessible staining',32,55,'hr']]);
    case 'gate':return guide('Planning allowance for a manual gate with a 12 ft opening. Excludes automation and fencing.',[
      'Confirm the property line, required setback and where a car can wait.',
      'Measure the slope and mark the full slide path behind the front hedge.',
      'Get a site quote for the track base, drainage and posts.',
      'Fit the gate and check travel, stops and latch in both positions.'
    ],[['Cedar slats & metal frame',1,1750,'panel'],['Track, rollers & guides',1,395,'set'],['Gate posts',3,125,'each'],['Latch, handle & stops',1,130,'set']],
    [['Track base & post footings',1,850]],[['Gate installation',12,70,'hr']]);
    case 'privacy':
    case 'wrap':{
      const {counts:[j,a],length}=planting,front=id==='wrap';
      return guide((front?'Extra front run only. Check sight lines and agree the return point first.':'Rear and side runs only.')+' Counts follow the model spacing. Blank nursery prices use $95 per Taylor and $65 per Pillar. Edit both above.',[
        front?'Stake the optional line on your side and check driveway visibility, easements and local restrictions.':'Survey boundaries and mature roots. Finish drainage, wall repairs and siding access before staking the hedge.',
        'Request a utility locate before digging. Check mature spread, sunlight, equipment access and water supply at every position.',
        'Mark each tree on site and confirm quantities by species. Compare nursery sizes, warranties and delivery.',
        'Lay out the plants and irrigation. Check root flare depth and soil conditions with the nursery before planting.',
        'Water in and mulch clear of trunks. Test the drip line and track watering, settling and replacements.'
      ],[['Taylor junipers',j,plants[0]??95,'trees','linked'],['American Pillar',a,plants[1]??65,'trees','linked'],['Drip line & fittings',Math.ceil(length),1.3,'ft','count'],['Mulch',Math.ceil(length/45),48,'yd³'],['Delivery',1,front?95:175]],[],
      [['Planting',j+a,48,'trees','count'],['Irrigation & cleanup',front?5:12,52,'hr']]);
    }
    case 'bonus':return guide('Cork allowance includes cuts. Roof, insulation and window are separate. Assumes you own the sewing machine.',[
      'Check the 91″ folded height under the slope. Confirm the 6′ bar fits the J-cups and leaves room to load plates.'+(prxBench?' Mark the bench’s 63″ reach and check the folded position.':''),
      'Confirm stair protection, structural backing and the desk half wall with a contractor. Keep the stair usable throughout.',
      'Complete rough wiring for the desk, diffuse gym lighting and task light. Finish roof insulation and the casement before wall repair.',
      'Patch and paint. Check the subfloor and cork specification, acclimate as required and lay cork with the specified edge gaps.',
      (prxBench?'Have the rack and folding bench mounted and checked together.':'Have the rack anchored and checked.')+' Test the full upward fold. Add the mat, desk and sewing machine.'
    ],[['PRx CORE Low Ceiling allowance',1,equipment.rack,'rack'],...(prxBench?[['PRx folding bench · Profile Flat',1,equipment.bench,'bench']]:[]),
      ['Backing, half wall & trim',1,520],['Cork',212,6.25,'ft²'],['Underlay & transitions',1,215],['Protective mat',1,165],['Sewing counter & storage',1,530],['Lights & dimming',1,390],['Paint & supplies',1,135]],
    [['Electrical',6,110,'hr'],['Stair protection & rack installation',10,85,'hr']],[['Cork & trim',192,3.75,'ft²'],['Paint & desk assembly',14,50,'hr']]);
    case 'sauna':return guide('BOX · 53.54″ × 34.25″ × 47.05″ planning envelope. Existing power assumed. Hired assembly is an allowance.',[
      'Check the delivery route up the stairs and confirm the loaded weight is suitable for the floor.',
      'Mark the footprint under the low eave. Check the wall gaps, sliding lid and door swing against the manual.',
      'Confirm the outlet and circuit meet the unit’s requirements. Keep the cord clear of the training area.',
      'Assemble the panels with a helper. Test the door, lid, vents and controls as directed in the manual.'
    ],[['Heavenly Heat BOX infrared sauna',1,equipment.sauna,'unit']],[],[['Delivery upstairs & assembly',4,55,'hr']]);
    case 'opener':{
      const kit=garageOpeners[choice]||garageOpeners.B4210;
      return guide('One garage door. Existing power and a sound door assumed. The keypad is separate. Remove its cost if buying a bundle.',[
      'Measure clearance and door height. Have a door technician check balance and hardware before ordering.',
      'Choose a compatible opener and rail. Confirm the keypad, remotes and sensors in the box.',
      'Have the technician fit the drive and safety equipment. Keep spring and cable work with the technician.',
      'Witness the manufacturer’s reversal and sensor tests. Pair the keypad and record the manual release procedure.'
    ],[[kit.name,1,kit,'kit'],['Keypad',1,garageKeypad,'unit'],['Hangers & fixings',1,35]],
    [['Door technician',2.5,95,'hr']],[['Removal & setup help',1,45,'hr']]);
    }
    case 'softener':return guide('Replace only if hardness testing and the existing equipment check justify it.',[
      'Test untreated and treated water. Record hardness and daily household demand.',
      'Check the current bypass, drain, outlet, appliance access and proposed ERV space with a plumber.',
      'Select capacity and compare regeneration and salt use. Confirm local discharge requirements.',
      'Have the plumber install and commission the unit. Retest hardness and document the settings and refill schedule.'
    ],[['Softener & brine tank',1,equipment.softener,'set'],['Bypass, fittings & drain',1,210],['Hardness test',1,35],['Starter salt',3,10,'bags']],
    [['Plumber',5,115,'hr']],[['Haul-away & cleanup',2,45,'hr']]);
    case 'paint':return guide('Small standalone refresh only. Skip if the upcoming guest bath scope includes this work.',[
      'Resolve damp spots, fan issues and the window repair. Check existing coatings before sanding.',
      'Measure paint area, test swatches in both lighting conditions and select a bathroom-rated finish.',
      'Remove accessories, protect fixtures and clean the walls. Patch, prime and allow to dry.',
      'Apply coats on the label schedule. Let the finish cure before steam exposure and refit the hardware.'
    ],[['Primer',1,35,'gal'],['Bathroom paint',2,equipment.paint,'gal'],['Patch & caulk',1,26],['Rollers, tape & covers',1,44]],[],[['Prep & paint',9,48,'hr']]);
    case 'fire':{
      if(choice==='freestanding'||choice==='arched'){
        const arch=choice==='arched';
        return guide(arch?'Brick recess and stove allowance. Masonry feasibility is unconfirmed.':'Freestanding stove with a wall connection and dark hearth.',[
          'Get a chimney inspection and have the installer identify the flue serving this corner.',
          arch?'Have a masonry specialist assess the chimney structure, proposed arch and lining.':'Mark the stove footprint and proposed pipe entry on the brick face.',
          'Confirm the appliance, hearth, clearances and approvals with a certified installer.',
          arch?'Have the masonry and stove specialists complete the approved recess and install the stove.':'Have the installer fit the hearth, stove and wall connection.',
          'Arrange inspection and commissioning.'
        ],[['Wood stove',1,2800,'unit'],[arch?'Recess flue & liner':'Wall flue & liner',1,1650],['Slate hearth',1,620],
          ...(arch?[['Brick arch & lining materials',1,880]]:[]),['Permits',1,275]],
        [['Stove installer & commissioning',18,135,'hr'],...(arch?[['Masonry review & reconstruction',32,110,'hr']]:[])]);
      }
      const brick=(choice??defaultStoveFinish)==='brick';
      return guide(brick?'Assumes the insert fits the existing brick. Excludes masonry changes and new floor protection.':'Includes a stone surround and hearth.',[
        'Have the installer inspect the chimney and confirm the flue and ventilation plan.',
        brick?'Confirm the insert fits the existing brick corner.':'Mark the stone surround and hearth on the floor.',
        'Confirm the insert height, clearances, floor protection and permits with the installer.',
        brick?'Have the installer fit the insert and flue.':'Have the installer fit the unit, flue, hearth and surround.',
        'Arrange inspection and commissioning.'
      ],[['Corner glass unit',1,5400,'unit'],['Flue components',1,1600],...(brick?[]:[['Hearth & surround',1,1550]]),['Permits',1,275]],
      [['Stove installer & commissioning',28,135,'hr'],...(brick?[]:[['Masonry',14,110,'hr']])]);
    }
    case 'oak-wall':return guide('Oak panels, open shelves and lighting.',[
      'Mark the panel edges and shelf heights. Check clearances at the chimney.',
      'Confirm the shelf supports and lighting locations.',
      'Have the electrician run power for the lights.',
      'Fit the oak panels, mount the shelves and test the lights.'
    ],[['Oak veneer & shelving',1,1250],['Lighting',1,280]],
    [['Electrical',4,110,'hr']],[['Shelving & finish',24,68,'hr']]);
    case 'kitchen':{
      const stone=dektonFinishes[dekton],{name='Prep peninsula',surface=58,cabinets=26}=kitchen||{};
      return guide(name+' · Dekton '+stone.name+'. Surface area includes the bar and 12% for cutting. Confirm slab yield and Invisacook compatibility with the fabricator. Keep the fridge. Hood, flooring and windows are separate.',[
      'Pick a layout. Confirm the door and bar opening, cabinet run lengths, fridge swing and passages with tape on the floor.',
      'Check the opening and soffit for structure or utilities. Get a framing plan and confirm compatible counter material with the Invisacook supplier.',
      'Arrange permits, temporary cooking and trade disconnects. Remove existing cabinets and approved soffit work.',
      'Complete opening work, plumbing and appliance circuits. Keep extraction on the existing wall. Inspect before closing.',
      'Set cabinet and appliance heights with the floor installer. Fit raised cabinets, tall oven housing and bar bases to the agreed sequence.',
      'Template and install counters, double sink, cooktop, oven and microwave. Finish splash, bar trim and task lights. Test each appliance and check for leaks.'
    ],[['Bases & raised cabinets',cabinets,360,'linear ft','count'],['Bar & pantry units',1,2450],['Dekton '+stone.name+' & cuts',surface,stone.rate,'ft²','count'],['Invisacook allowance',1,2900,'set'],['Wall oven',1,1600,'unit'],['Microwave',1,575,'unit'],['Double sink & faucet',1,650],['Splash, lights & hardware',1,1050],['Framing, permits & disposal',1,1500]],
    [['Opening design & framing',1,2350],['Plumbing & electrical',32,115,'hr'],['Counter & appliance fitting',1,1800]],[['Removal & making good',28,55,'hr'],['Cabinetry & finish',64,72,'hr']]);
    }
    case 'entryBench':return guide('52″ × 16″ walnut built-in · 48″ seat',[
      'Check the footprint between the stairs and measure to the ceiling. Have the two wall lights disconnected and removed.',
      'Level the recessed base. Fit the three shoe cubbies and check the cushioned seat height at 18″.',
      'Fit the side panels and slatted back. Anchor the rail to solid backing and space four hooks 12″ apart.',
      'Secure the upper cabinet to the framing. Align the three doors with the cubbies and scribe the top trim to the ceiling.'
    ],[['Shoe bench',1,385,'each'],['Slatted back & side panels',1,210,'set'],['Walnut coat rail',1,55,'each'],['Coat hooks',4,12,'each'],['Upper cabinet & doors',1,350,'set'],['Mounting hardware',1,12,'set']],
    [],[['Assembly & fitting',10,60,'hr']]);
    case 'entry':return guide('Door package and main-floor tile priced separately.',[
      'Mark the door swing, floating vanity and kitchen opening. Check passage and stair landing widths.',
      wallHungToilet?'Have the contractor check space for the concealed tank, carrier and drain at the garage wall. Confirm vanity support and the door threshold.':'Confirm vanity support, plumbing, lighting and the door threshold with the trades.',
      wallHungToilet?'Have the trades fit the carrier, tank and vanity backing. Check plumbing, flush access and garage separation before closing the wall.':'Have the trades fit vanity backing, plumbing and lighting before patching and painting.',
      'Fit the slats, floating vanity and mirror. '+(wallHungToilet?'Have the bowl and flush plate fitted. Test the flush and check for leaks.':'Reconnect the sink and check the door swing.')
    ],[['Slats & rails',1,580],choice==='walnut'?['Walnut floating vanity & faucet',1,1050]:['Sage floating vanity & faucet',1,750],
      ...(wallHungToilet?[['Wall-hung toilet & seat',1,650],['Concealed tank, carrier & flush plate',1,550]]:[]),
      ['Mirror & lights',1,340],['Wall repairs & paint',1,230]],
    [['Electrical & plumbing',10,115,'hr'],['Partition carpentry',8,80,'hr'],
      ...(wallHungToilet?[['Toilet plumbing',6,115,'hr'],['Carrier framing',3,80,'hr']]:[])],
    [['Trim, paint & fitting',20,60,'hr']]);
    case 'family':return guide('About 363 ft² net plus carpet cuts. Assumes existing projector and separate window package.',[
      'Finalize the rear picture window and AC service access. Check for moisture and agree on the stair transitions.',
      'Test the projector throw, screen height and seating from both ends of the split level.',
      'Route power and signal before patching. Fit shades and paint before the floor crew arrives.',
      'Remove the old carpet and inspect the base. Install pad, wool carpet and stair edges, then align and test the projector.'
    ],[choice==='moss'?['Moss wool carpet',400,10,'ft²']:['Wool carpet',400,8,'ft²'],['Pad',363,1.2,'ft²'],['Stair trim & disposal',1,290],['Signal cable & mount',1,235],['Shades & paint',1,470]],
    [['Projector power',4,110,'hr']],[['Carpet removal & fitting',363,2.5,'ft²'],['Finish & AV setup',10,55,'hr']]);
    case 'laundry':{
      const lg=laundry==='lg';
      return guide((lg?'LG heat pump WashTower, ventless.':'GE Profile washer and vented dryer stack.')+' Price follows the selected model. Floor tile is separate.',[
        'Measure the delivery route, niche height, valve access and door swing. Confirm the stacked footprint including hoses at the rear.',
        'Confirm the exact pair and stacking hardware. Review circuits, water, drain and appliance specifications with the installer.',
        lg?'Agree on condensate drainage, ventilation space and treatment of the old exhaust.':'Verify the dryer exhaust route and exterior termination. Check washer vent features on the exact model.',
        'Remove rear cabinets after disconnects. Complete service changes, wall repairs and the main-floor tile before delivery.',
        'Level the stack directly on the floor at the far left of the back wall. Test both doors, fill, drain, spin and drying.'
      ],[...(lg?[['LG heat pump tower',1,equipment.tower,'set'],['Drain & duct closure',1,85]]:[['GE venting washer',1,equipment.washer,'unit'],['GE dryer',1,equipment.dryer,'unit'],['Stack kit & vent parts',1,155]]),
        ['Hoses, valves & pan',1,155],['Storage & touch-ups',1,390],['Delivery & haul-off',1,130]],
      [['Hookups & commissioning',5,105,'hr']],[['Cabinet removal & storage',8,55,'hr']]);
    }
    case 'laundry-storage':return guide('24″ × 20″ wall-hung sink, compact charging dock and 18″ cabinet. Appliances priced separately.',[
      'Measure the gap right of the stack. Check cabinet and appliance door swings against the sink.',
      'Remove the wire shelf. Confirm support, drain routing and shutoff access for the sink nearer the doorway with the plumber.',
      'Have an electrician check the outlet and dock location. Confirm the vacuum allows docking under a sink.',
      'Fit the full-height cabinet and sink. Leak-test the plumbing before fitting the removable shield above the dock.',
      'Test the vacuum leaving and returning to the dock.'
    ],[['Utility sink & brackets',1,320],['Faucet, drain & fittings',1,130],['Floor-to-ceiling cabinet',1,595],
      ['Fillers & removable shield',1,55],['Robot vacuum & compact dock',1,350,'set']],
    [['Sink plumbing',4,105,'hr'],['Dock outlet allowance',1,180]],[['Cabinet, sink & shield installation',5,55,'hr']]);
    case 'removeChute':return guide('One chute across both rooms. Allowance assumes local repairs only.',[
      'Mark the bedroom hatch and laundry outlet. Have a carpenter check the opening and plan the closure.',
      'Remove the hatch, chute and slatted box. Keep the pantry and its doors in place.',
      'Have the carpenter close the opening between floors and restore the subfloor and ceiling.',
      'Match the bedroom floor and baseboard, then patch and paint both rooms.'
    ],[['Protection & disposal',1,45],['Floor & ceiling patch materials',1,95],['Flooring, trim & paint',1,110]],
    [['Carpenter · opening repair',3,85,'hr']],[['Removal & finishing',6,55,'hr']]);
    case 'primary':return guide('Built-ins, double vanity and a seated shower without a tub. Window enlargement and bedroom flooring are separate.',[
      'Pick the suite layout. Tape out the bed, wardrobe doors, vanity and a shower at least 4 × 4 ft. Check usable space with the seat deployed.',
      'Confirm structure, window, drain and vent routes. Approve the wall plan and order waterproofing, fittings and cabinetry.',
      'Keep the guest bath available. Arrange safe removal, finish framing and seat backing, then inspect rough plumbing and wiring.',
      'Have the installer build the shower slope, integrate the seat and waterproof the full assembly. Document the water test before tile.',
      'Set tile and finish joints. Measure for glass after finishes. Fit the vanity, sinks and lights, then install glass and accessible built-ins.',
      'Check drainage, fixtures, exhaust and wardrobe travel. Complete inspection before starting the guest bath.'
    ],[['Removal, permits & framing',1,1650],['Waterproofing, drain & seat',1,1420],['Tile & setting materials',185,11,'ft²'],['Glass enclosure',1,1600],['Shower trim & toilet',1,1250],['Double vanity & taps',1,2200],['Mirrors, lights & fan',1,650],['Built-in wardrobes',wardrobeFeet,360,'linear ft','count']],
    [['Design & rough trades',42,115,'hr'],['Shower system & glass fitting',1,2350]],[['Removal & finish carpentry',44,65,'hr'],['Tile labour',165,16,'ft²'],['Wardrobe assembly',20,65,'hr']]);
    case 'upstairs':{
      const f=woodFloors[choice]??woodFloors.knightsbridge,cartons=Math.ceil(area*(100+waste)/(100*f.caseFt)-1e-9);
      const solid=f.type==='Solid',click=f===woodFloors.knightsbridge;
      return guide(f.name+' · '+area+' ft² + '+waste+'% for cuts · '+f.caseFt+' ft² per carton.',[
        'Measure the bedrooms, hall and closets. Exclude both bathrooms and the stair opening. Compare samples beside the doors in daylight.',
        'Check the finished height at the stair landing, bathroom tile and closet doors before ordering.',
        'Remove carpet and pad. Check subfloor flatness, fix squeaks and verify moisture and acclimation against the product instructions.',
        'Dry-lay rows along the hall. Balance the edge cuts, mix cartons and stagger the end joints.',
        (click?'Click the boards together over the specified underlay.':solid?'Fasten the oak or maple strips to an approved wood subfloor.':'Use the approved tongue-and-groove installation method for the subfloor.')+' Follow the product’s spacing and expansion requirements.',
        'Fit the stair nose and bathroom transitions. Refit baseboards, test the doors and save spare planks.'
      ],[
        [f.name,cartons,f,'cartons','count'],['Carpet disposal',1,185],['Subfloor prep supplies',area,.32,'ft²','count'],
        [solid?'Fasteners & underlayment':click?'Underlay & joint supplies':'Bonding & installation supplies',area,solid?.48:click?.52:.85,'ft²','count'],
        ['Stair nose',1,115],['Bathroom transitions',2,55,'pieces'],['Baseboard supplies',1,175],['Tools & rental',1,solid?230:120]
      ],[],[['Carpet removal & prep',area,1.1,'ft²','count'],['Floor fitting',area,f.rate,'ft²','count'],['Baseboards & transitions',8,65,'hr']]);
    }
    case 'guest':return guide('Assumes tub reuse. Upstairs wood floors are separate.',[
      'Confirm that the primary bath is usable. Verify tub condition, support and plumbing with the contractor.',
      'Select the floor heat system, vanity, sconces and doors. Check closet swings.',
      'Have utilities isolated. Remove finishes, resolve damage and complete plumbing, fan and electrical rough work.',
      'Have the installer detail waterproofing, test the floor heat system per instructions and inspect before covering.',
      'Tile the bathroom, refit fixtures, finish walls and test drainage. Follow the specified cure before using heat.',
      'Fit the doors and trim. Check both office and bedroom closet doors for clearance.'
    ],[['Tub service & waterproofing',1,1050],['Bath tile & mortar',135,9,'ft²'],['Heated mat & control',1,535],['Vanity, fixtures & lights',1,1650],['Paint & disposal',1,395],['Doors & hardware',6,285,'sets'],['Door trim',1,475]],
    [['Plumbing, heat & electrical',24,115,'hr'],['Waterproofing labour',1,920]],[['Bath tile labour',120,14,'ft²'],['Removal, doors & trim',32,65,'hr']]);
    case 'exterior':return guide('Provisional roof and garden sizes only. Excludes solar, hedges, siding and HVAC. Split urgent repairs from optional landscaping when quoting.',[
      'Use the water and roof reports to rank urgent repairs. Confirm lot boundaries, utility locations and approvals.',
      'Have a roofer verify roof area, decking and solar readiness. Complete required roof work before solar mounting.',
      'Set a drainage and retaining wall design with a qualified contractor. Resolve the downspout and clay pipe before final grading.',
      'Mark the porch, paths, patio and pergola. Preserve equipment and siding access. Complete underground work before paving.',
      'Build approved bases, structures and surfaces. Fit rain capture and test the overflow route in rain before planting.',
      'Finish beds and paths, then coordinate the separately priced perimeter hedge.'
    ],[['Roof covering & underlay',22,235,'100 ft²'],['Roof edges & flashing',1,1100],['Drainage & pipe',1,1550],['Retaining wall materials',90,24,'face ft²'],['Porch, patio & path materials',320,11,'ft²'],['Pergola kit',1,2300],['Rain capture & beds',1,645],['Permits & disposal',1,975]],
    [['Roof removal & installation',22,290,'100 ft²'],['Drainage, grading & wall crew',1,4800],['Footings & structure',1,1850]],[['Paving & bed finishing',64,65,'hr']]);
    default:throw new Error('Missing renovation guide for '+id);
  }
}

function priceGuide(guide,edits={}){
  const sums={materials:0,trades:0,labour:0};
  const lines=guide.lines.map(line=>{
    const edit=edits[line.name];
    const qty=(!line.link?edit?.qty:null)??line.qty;
    const rate=(line.link!=='linked'?edit?.rate:null)??line.rate;
    const total=Math.round(qty*Math.round(rate*100));
    sums[line.kind]+=total;
    return {...line,qty,rate,total:total/100};
  });
  sums.diy=sums.materials+sums.trades;
  sums.hired=sums.diy+sums.labour;
  return {...guide,lines,sums:Object.fromEntries(Object.entries(sums).map(([k,v])=>[k,v/100]))};
}
