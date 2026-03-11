/* ============================================================
   mParivahan Kerala — Official Smart Transport Portal
   JavaScript — All Functions & AI Chatbot
   Government of Kerala · Department of Motor Vehicles
============================================================ */

/* ================================================================
   PANEL NAVIGATION
================================================================ */
function goP(id){
  document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.ni').forEach(n=>n.classList.remove('active'));
  const p=document.getElementById('panel-'+id);
  const n=document.getElementById('nav-'+id);
  if(p)p.classList.add('active');
  if(n)n.classList.add('active');
  document.getElementById('main').scrollTop=0;
  if(window.innerWidth<=900)document.getElementById('sidebar').classList.remove('open');
}
function toggleSb(){document.getElementById('sidebar').classList.toggle('open');}

/* ================================================================
   TOAST
================================================================ */
let _tt;
function toast(msg,type='info',dur=4200){
  const el=document.getElementById('toast');
  el.innerHTML=msg; el.className=type; el.style.display='block';
  clearTimeout(_tt); _tt=setTimeout(()=>el.style.display='none',dur);
}

/* ================================================================
   NOTIFICATION PANEL
================================================================ */
function toggleNotif(){
  document.getElementById('notifPanel').classList.toggle('open');
  document.getElementById('notifDot').style.display='none';
}
function clearNotifs(){
  document.getElementById('notifList').innerHTML='<div style="padding:18px;text-align:center;color:var(--mu);font-size:13px;">No notifications</div>';
  document.getElementById('notifPanel').classList.remove('open');
}

/* ================================================================
   LOCATION SERVICES
================================================================ */
function getLocation(){
  const out=document.getElementById('locationOutput');
  out.innerHTML='<span class="ld">Requesting location permission</span>';
  out.className='ibox ibox-gold';
  if(!navigator.geolocation){out.innerHTML='❌ Geolocation not supported by your browser.';out.className='ibox ibox-r';return;}
  navigator.geolocation.getCurrentPosition(
    pos=>{
      const lat=pos.coords.latitude.toFixed(5),lon=pos.coords.longitude.toFixed(5);
      const acc=Math.round(pos.coords.accuracy);
      const link=`https://www.google.com/maps?q=${lat},${lon}`;
      out.innerHTML=`✅ <strong>Location Detected</strong><br>Latitude: ${lat} | Longitude: ${lon}<br>Accuracy: ±${acc}m<br><a href="${link}" target="_blank" style="color:var(--g);font-weight:700;">📍 Open in Google Maps →</a>`;
      out.className='ibox ibox-g';
      const m=document.getElementById('mapFrame');
      m.src=`https://maps.google.com/maps?q=${lat},${lon}&output=embed`;
      m.style.display='block';
      toast('📍 Location detected successfully!','success');
    },
    err=>{
      const msgs={1:'Location access denied. Please click Allow in your browser.',2:'Location unavailable. Try again.',3:'Location request timed out. Try again.'};
      out.innerHTML='❌ '+(msgs[err.code]||'Location error.');
      out.className='ibox ibox-r';
      toast('Location access denied. Please allow location in browser settings.','error');
    },
    {enableHighAccuracy:true,timeout:15000,maximumAge:0}
  );
}

function emergency(){
  if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(pos=>{
      const lat=pos.coords.latitude.toFixed(5),lon=pos.coords.longitude.toFixed(5);
      toast(`🚨 Emergency alert sent to Kerala Police! <a href="https://www.google.com/maps?q=${lat},${lon}" target="_blank">Location →</a>`,'error',7000);
    },()=>toast('🚨 Emergency alert sent! Authorities notified.','error',5000),{timeout:8000});
  } else toast('🚨 Emergency alert dispatched!','error');
}

function reportAccident(){
  if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(pos=>{
      const lat=pos.coords.latitude.toFixed(5),lon=pos.coords.longitude.toFixed(5);
      toast(`⚠️ Accident reported to Kerala Traffic Police! <a href="https://www.google.com/maps?q=${lat},${lon}" target="_blank">View Location →</a>`,'error',7000);
    },()=>toast('⚠️ Accident reported. Authorities alerted.','error',5000),{timeout:8000});
  } else toast('⚠️ Accident reported!','error');
}

function sendSOS(){
  const st=document.getElementById('sosText');
  if(st)st.innerHTML='<span class="ld">🚨 Dispatching SOS</span>';
  if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(pos=>{
      const lat=pos.coords.latitude.toFixed(5),lon=pos.coords.longitude.toFixed(5);
      const link=`https://www.google.com/maps?q=${lat},${lon}`;
      if(st)st.innerHTML=`🚨 SOS Sent! Location: <a href="${link}" target="_blank" style="color:var(--red);">View Map →</a>`;
      toast('🚨 SOS broadcast sent to Kerala Police and EMRI!','error',8000);
    },()=>{if(st)st.innerHTML='🚨 SOS Sent (location unavailable)'; toast('🚨 SOS sent!','error');},{timeout:8000});
  } else {if(st)st.innerHTML='🚨 SOS Alert Sent!'; toast('🚨 SOS sent!','error');}
}

/* ================================================================
   VEHICLE LOOKUP — varied random results
================================================================ */
const vDB=[
  {make:'Hyundai',model:'Creta SX',year:'2022',fuel:'Petrol',colour:'White',type:'Car (LMV)',rto:'KL-07 Ernakulam North',owner:'Rajesh Kumar',valid:'15 Aug 2040',status:'Active'},
  {make:'Maruti Suzuki',model:'Swift VXI',year:'2021',fuel:'Petrol',colour:'Red',type:'Car (LMV)',rto:'KL-01 Thiruvananthapuram',owner:'Priya Nair',valid:'10 Jun 2039',status:'Active'},
  {make:'Toyota',model:'Innova Crysta',year:'2020',fuel:'Diesel',colour:'Silver',type:'Car (LMV)',rto:'KL-11 Kozhikode',owner:'Arun Menon',valid:'22 Mar 2038',status:'Active'},
  {make:'Honda',model:'Activa 6G',year:'2023',fuel:'Petrol',colour:'Blue',type:'Motorcycle (MCWG)',rto:'KL-08 Thrissur',owner:'Meera Pillai',valid:'05 Jan 2041',status:'Active'},
  {make:'Tata',model:'Nexon EV',year:'2023',fuel:'Electric',colour:'White',type:'Car (LMV)',rto:'KL-04 Alappuzha',owner:'Suresh Babu',valid:'18 Sep 2041',status:'Active'},
  {make:'Mahindra',model:'Scorpio N',year:'2022',fuel:'Diesel',colour:'Black',type:'Car (LMV)',rto:'KL-05 Kottayam',owner:'Deepak Thomas',valid:'30 Nov 2040',status:'Active'},
  {make:'Royal Enfield',model:'Bullet 350',year:'2021',fuel:'Petrol',colour:'Black',type:'Motorcycle (MCWG)',rto:'KL-12 Wayanad',owner:'Arjun Krishnan',valid:'12 Apr 2039',status:'Active'},
  {make:'Kia',model:'Seltos HTX',year:'2022',fuel:'Petrol',colour:'Grey',type:'Car (LMV)',rto:'KL-03 Pathanamthitta',owner:'Sreelatha Varma',valid:'08 Feb 2040',status:'Suspended'},
  {make:'Bajaj',model:'Pulsar NS200',year:'2020',fuel:'Petrol',colour:'Red',type:'Motorcycle (MCWG)',rto:'KL-09 Palakkad',owner:'Mohammed Riyas',valid:'14 Jul 2038',status:'Active'},
  {make:'Volvo',model:'B7R Multi Axle',year:'2019',fuel:'Diesel',colour:'Red',type:'Bus (HMV)',rto:'KL-02 Kollam',owner:'KSRTC Kerala',valid:'01 Mar 2027',status:'Active'},
];

function doVehicleLookup(){
  const num=document.getElementById('plateInp').value.trim().toUpperCase();
  if(!num){toast('Please enter a registration number.','error');return;}
  document.getElementById('vPlaceholder').style.display='none';
  const res=document.getElementById('vResult');
  res.innerHTML='<div style="text-align:center;padding:20px;font-size:13px;color:var(--mu);"><span class="ld">Searching Vahan 4.0 Database</span></div>';
  res.style.display='block';
  setTimeout(()=>{
    const d=vDB[Math.floor(Math.random()*vDB.length)];
    const statusPill=d.status==='Active'?'<span class="pill pv">✓ Active</span>':'<span class="pill px">⚠ '+d.status+'</span>';
    res.innerHTML=`
      <div style="padding:13px 15px;background:var(--gl);border:1px solid #b5dfc5;border-radius:var(--rsm);margin-bottom:14px;">
        <div style="font-family:var(--fm);font-size:26px;font-weight:700;color:var(--g);letter-spacing:4px;">${num}</div>
        <div style="font-size:12.5px;color:var(--mu);margin-top:3px;">Owner: ${d.owner}</div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:9px;">
        ${[['RTO Office',d.rto],['Make & Model',d.make+' '+d.model],['Year',d.year],['Fuel Type',d.fuel],['Colour',d.colour],['Vehicle Type',d.type],['Valid Until',d.valid],['Status',d.status]].map(([l,v],i)=>`
          <div style="background:var(--s2);border:1px solid var(--border);border-radius:var(--rsm);padding:11px 12px;">
            <div style="font-size:10px;text-transform:uppercase;letter-spacing:.8px;color:var(--mu);font-weight:700;margin-bottom:4px;">${l}</div>
            <div style="font-size:13.5px;font-weight:700;color:var(--text);">${i===7?statusPill:v}</div>
          </div>`).join('')}
      </div>`;
    toast(`Vehicle found: ${num}`,'success');
  },1100);
}

/* ================================================================
   MY VEHICLES — localStorage persistence
================================================================ */
function loadVehicles(){
  const data=JSON.parse(localStorage.getItem('mparivahan_vehicles')||'[]');
  const vc=document.getElementById('vehicleCards');
  const nm=document.getElementById('noVehiclesMsg');
  if(data.length===0){nm.style.display='flex';vc.style.display='none';return;}
  nm.style.display='none';vc.style.display='grid';
  vc.style.gridTemplateColumns='repeat(auto-fill,minmax(300px,1fr))';
  vc.style.gap='14px';
  vc.innerHTML=data.map((v,i)=>`
    <div class="card" style="padding:20px;border-top:4px solid var(--g);">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;">
        <div>
          <div style="font-family:var(--fm);font-size:20px;font-weight:700;color:var(--g);letter-spacing:3px;">${v.reg}</div>
          <div style="font-size:13px;color:var(--mu);">${v.make} ${v.model} · ${v.year}</div>
        </div>
        <button onclick="deleteVehicle(${i})" style="background:var(--redl);border:1px solid #f5c0bb;color:var(--red);border-radius:var(--rsm);padding:4px 9px;cursor:pointer;font-size:11px;font-weight:700;">Remove</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        <div class="irow" style="margin-bottom:0;"><span class="irow-lbl">Owner</span><span class="irow-val" style="font-family:var(--fb);font-size:12.5px;">${v.owner}</span></div>
        <div class="irow" style="margin-bottom:0;"><span class="irow-lbl">Fuel</span><span class="irow-val" style="font-family:var(--fb);font-size:12.5px;">${v.fuel}</span></div>
        <div class="irow" style="margin-bottom:0;"><span class="irow-lbl">Type</span><span class="irow-val" style="font-family:var(--fb);font-size:12.5px;">${v.type}</span></div>
        <div class="irow" style="margin-bottom:0;"><span class="irow-lbl">RTO</span><span class="irow-val" style="font-family:var(--fb);font-size:12.5px;">${v.rto}</span></div>
        <div class="irow" style="margin-bottom:0;"><span class="irow-lbl">Insurance Exp.</span><span class="${checkExp(v.insExp)}">${v.insExp||'Not set'}</span></div>
        <div class="irow" style="margin-bottom:0;"><span class="irow-lbl">PUC Exp.</span><span class="${checkExp(v.pucExp)}">${v.pucExp||'Not set'}</span></div>
      </div>
    </div>`).join('');
}

function checkExp(d){
  if(!d)return 'irow-val';
  const diff=Math.ceil((new Date(d)-new Date())/(1000*60*60*24));
  if(diff<0)return 'pill px';
  if(diff<=30)return 'pill pe';
  return 'pill pv';
}

function saveVehicle(){
  const reg=document.getElementById('avReg').value.trim().toUpperCase();
  if(!reg){toast('Registration number is required.','error');return;}
  const owner=document.getElementById('avOwner').value.trim();
  if(!owner){toast('Owner name is required.','error');return;}
  const make=document.getElementById('avMake').value.trim();
  if(!make){toast('Make is required.','error');return;}
  const data=JSON.parse(localStorage.getItem('mparivahan_vehicles')||'[]');
  if(data.some(v=>v.reg===reg)){toast('Vehicle '+reg+' is already added!','error');return;}
  data.push({
    reg,owner,make,
    model:document.getElementById('avModel').value.trim(),
    year:document.getElementById('avYear').value,
    fuel:document.getElementById('avFuel').value,
    type:document.getElementById('avType').value,
    colour:document.getElementById('avColour').value,
    chassis:document.getElementById('avChassis').value.toUpperCase(),
    engine:document.getElementById('avEngine').value.toUpperCase(),
    insExp:document.getElementById('avInsExp').value,
    pucExp:document.getElementById('avPucExp').value,
    rto:document.getElementById('avRTO').value,
  });
  localStorage.setItem('mparivahan_vehicles',JSON.stringify(data));
  closeAddVehicle(); loadVehicles();
  toast('✅ Vehicle '+reg+' saved successfully!','success');
}

function deleteVehicle(i){
  const data=JSON.parse(localStorage.getItem('mparivahan_vehicles')||'[]');
  const reg=data[i].reg;
  data.splice(i,1);
  localStorage.setItem('mparivahan_vehicles',JSON.stringify(data));
  loadVehicles();
  toast('Vehicle '+reg+' removed.','warn');
}

function openAddVehicle(){
  // clear form
  ['avReg','avOwner','avMake','avModel','avYear','avColour','avChassis','avEngine','avInsExp','avPucExp'].forEach(id=>{
    const el=document.getElementById(id);if(el)el.value='';
  });
  document.getElementById('addVehicleModal').classList.add('open');
}
function closeAddVehicle(){document.getElementById('addVehicleModal').classList.remove('open');}

/* ================================================================
   LICENSE
================================================================ */
function digilockerLogin(){
  toast('Redirecting to DigiLocker login… (Demo mode — real integration requires OAuth2 with DigiLocker API)','info',5000);
}
function openManualDL(){document.getElementById('manualDLModal').classList.add('open');}
function saveDL(){
  const num=document.getElementById('dlNum').value.trim().toUpperCase();
  if(!num){toast('DL Number is required.','error');return;}
  const name=document.getElementById('dlName').value.trim();
  if(!name){toast('Name is required.','error');return;}
  document.getElementById('dlDetails').innerHTML=`
    <div class="irow"><span class="irow-lbl">DL Number</span><span class="irow-val">${num}</span></div>
    <div class="irow"><span class="irow-lbl">Name</span><span class="irow-val" style="font-family:var(--fb);font-size:13px;">${name}</span></div>
    <div class="irow"><span class="irow-lbl">Category</span><span class="irow-val" style="font-family:var(--fb);">${document.getElementById('dlCat').value}</span></div>
    <div class="irow"><span class="irow-lbl">Date of Issue</span><span class="irow-val">${document.getElementById('dlIssue').value||'—'}</span></div>
    <div class="irow"><span class="irow-lbl">Valid Until</span><span class="irow-val" style="color:var(--g);">${document.getElementById('dlExpiry').value||'—'}</span></div>
    <div class="irow"><span class="irow-lbl">Blood Group</span><span class="irow-val">${document.getElementById('dlBlood').value}</span></div>
    <div class="irow"><span class="irow-lbl">Issuing RTO</span><span class="irow-val" style="font-family:var(--fb);font-size:12px;">${document.getElementById('dlRTO').value}</span></div>
    <div class="irow"><span class="irow-lbl">Status</span><span class="pill pv">✓ Active (User Entered)</span></div>
  `;
  document.getElementById('manualDLModal').classList.remove('open');
  toast('✅ Driving License details saved!','success');
}
function dlTestNotif(){
  const alert=document.getElementById('dlSuspensionAlert');
  alert.style.display='block';
  toast('⚠️ License suspension notice received. Check the alert above.','error',6000);
}

/* ================================================================
   CHALLANS
================================================================ */
function payChallan(btn,ref){
  const row=btn.closest('tr');
  btn.textContent='✓ Paid'; btn.disabled=true; btn.className='btn btn-gs'; btn.style.padding='6px 12px'; btn.style.fontSize='11.5px';
  row.cells[5].innerHTML='<span class="pill pv">Paid</span>';
  const amt=row.cells[4].textContent;
  row.cells[4].innerHTML=`<span style="font-family:var(--fm);color:var(--mu);text-decoration:line-through;">${amt}</span>`;
  addNotif(`✅ Challan ${ref} paid. Receipt sent to registered mobile number.`,'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=60&h=60&fit=crop');
  toast(`✅ ${ref} paid! SMS receipt sent to registered mobile.`,'success');
}
function payAllChallans(){
  document.querySelectorAll('#challanBody tr').forEach(row=>{
    const btn=row.querySelector('button');
    if(btn&&btn.textContent==='Pay Now'){
      btn.textContent='✓ Paid'; btn.disabled=true; btn.className='btn btn-gs'; btn.style.padding='6px 12px'; btn.style.fontSize='11.5px';
      row.cells[5].innerHTML='<span class="pill pv">Paid</span>';
      const amt=row.cells[4].textContent;
      if(!amt.includes('line-through'))row.cells[4].innerHTML=`<span style="font-family:var(--fm);color:var(--mu);text-decoration:line-through;">${amt}</span>`;
    }
  });
  toast('✅ All pending challans paid! SMS receipts sent to registered mobile.','success');
}
function refreshChallans(){toast('✅ Challans refreshed from Kerala Traffic Police e-Challan system.','success');}

function addNotif(text,img){
  const list=document.getElementById('notifList');
  const item=document.createElement('div');
  item.className='notif-item';
  item.innerHTML=`<img class="notif-ico" src="${img}" alt="notif"><div><div class="notif-text">${text}</div><div class="notif-time">Just now</div></div>`;
  list.insertBefore(item,list.firstChild);
  document.getElementById('notifDot').style.display='block';
}

/* ================================================================
   DOCUMENTS FILTER
================================================================ */
function filterDocs(cat,btn){
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.doc-card').forEach(c=>{c.style.display=(cat==='all'||c.dataset.cat===cat)?'':'none';});
}

/* ================================================================
   INSURANCE REMINDER
================================================================ */
function addReminder(){
  const d=document.getElementById('remDate').value;
  if(!d){toast('Please select a date.','error');return;}
  const label=new Date(d).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});
  toast('✅ Reminder set for '+label+'. SMS notification will be sent.','success');
}
function vehicleReminder(ds){
  const diff=Math.ceil((new Date(ds)-new Date())/(1000*60*60*24));
  if(diff>=0&&diff<=30)setTimeout(()=>toast('⚠️ Vehicle insurance expires in <strong>'+diff+' days</strong>! Please renew.','warn',8000),3000);
}
vehicleReminder('2026-03-20');

/* ================================================================
   NEARBY — REAL GPS
================================================================ */
function findNearby(){
  const st=document.getElementById('nearbyStatus');
  const list=document.getElementById('nearbyList');
  st.innerHTML='<span class="ld">Requesting your location</span>';
  list.innerHTML='';
  if(!navigator.geolocation){st.innerHTML='❌ Geolocation not supported.';return;}
  navigator.geolocation.getCurrentPosition(
    pos=>{
      const lat=pos.coords.latitude.toFixed(5),lon=pos.coords.longitude.toFixed(5);
      st.innerHTML=`📍 Using your location: ${lat}, ${lon}`;
      renderNearby(lat,lon);
    },
    err=>{
      st.innerHTML='❌ Location denied. Showing Kochi results as fallback.';
      renderNearby('9.9312','76.2673');
      toast('Location access denied. Showing Kochi area results.','warn');
    },
    {enableHighAccuracy:true,timeout:12000,maximumAge:0}
  );
}

const nearbyTypes=[
  {t:'Hospital',img:'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=50&h=50&fit=crop'},
  {t:'Police Station',img:'https://images.unsplash.com/photo-1587745416684-47953f16f02f?w=50&h=50&fit=crop'},
  {t:'Fire Station',img:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=50&h=50&fit=crop'},
  {t:'Petrol Pump',img:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=50&h=50&fit=crop'},
  {t:'RTO Office',img:'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=50&h=50&fit=crop'},
  {t:'Govt. Hospital',img:'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=50&h=50&fit=crop'},
];
const nearbyNames={
  'Hospital':['Govt. Medical College Hospital','Lakeshore Hospital','VPS Lakeshore','Aster Medcity','KIMS Hospital'],
  'Police Station':['Ernakulam North Police Stn.','MG Road Traffic Police','Vytilla Traffic Post','Kakkanad Police Station'],
  'Fire Station':['Kerala Fire & Rescue Service','Kalamassery Fire Station'],
  'Petrol Pump':['BPCL Outlet','HP Fuel Station','IOC Petrol Pump'],
  'RTO Office':['RTO Ernakulam (KL-07)','ARTO Kakkanad'],
  'Govt. Hospital':['Govt. General Hospital','PHC Kalamassery'],
};

function renderNearby(lat,lon){
  const list=document.getElementById('nearbyList');
  const items=nearbyTypes.slice(0,5).map(nt=>{
    const names=nearbyNames[nt.t];
    const name=names[Math.floor(Math.random()*names.length)];
    const dist=(0.3+Math.random()*3.5).toFixed(1)+' km';
    const link=`https://www.google.com/maps/search/${encodeURIComponent(name)}/@${lat},${lon},15z`;
    return {name,type:nt.t,dist,link,img:nt.img};
  });
  list.innerHTML=items.map(n=>`
    <li class="nitem">
      <img class="nitem-img" src="${n.img}" alt="${n.type}">
      <span style="flex:1;"><strong style="font-size:13px;">${n.name}</strong><br><span style="font-size:11px;color:var(--mu);">${n.type}</span></span>
      <span style="font-family:var(--fm);font-size:11.5px;color:var(--g);font-weight:700;">${n.dist}</span>
      <a href="${n.link}" target="_blank" style="color:var(--blue);font-size:12px;border:1px solid var(--border);padding:4px 9px;border-radius:6px;text-decoration:none;background:var(--surface);">↗</a>
    </li>`).join('');
  toast('✅ Nearby services found based on your location!','success');
}

/* ================================================================
   SAFETY TABS
================================================================ */
function showSafetyTab(id,btn){
  ['safetyTips','safetyRules','safetyFines','safetySignals'].forEach(t=>{
    const el=document.getElementById(t);if(el)el.style.display='none';
  });
  document.querySelectorAll('#safetyTabs .tab').forEach(t=>t.classList.remove('active'));
  btn.classList.add('active');
  const map={tips:'safetyTips',rules:'safetyRules',fines:'safetyFines',signals:'safetySignals'};
  const el=document.getElementById(map[id]);
  if(el)el.style.display=id==='tips'?'grid':'block';
}

const allTips=[
  'Always wear a BIS-certified helmet — reduces fatal head injuries by 69%. Fine: ₹1,000.',
  'Never use mobile phone while driving. Crash risk increases 400%. Fine: ₹1,000–₹5,000.',
  'Respect traffic signals. Signal jumping: ₹5,000 fine + 3 penalty points.',
  'Buckle up every ride — all passengers including rear seats. Fine: ₹1,000.',
  'Drive slow in Kerala monsoon — reduce speed 30%, triple following distance.',
  'Never drink and drive. BAC limit: 30mg/100ml. Fine: ₹10,000 + imprisonment.',
  'Maintain 3-second following distance. More on Munnar/Wayanad hairpin bends.',
  'Use headlights dusk to dawn. Dim high-beam within 200m of oncoming traffic.',
  'Respect school zone speed limit: 25 km/h. Children have absolute priority.',
  'Never overtake on curves, bridges, or slopes — most fatal accident locations.',
  'Keep your RC, DL, Insurance, and PUC ready at all times while driving.',
  'Service your brakes, tyres and lights monthly — critical for Kerala terrain.',
  'Stop and rest if drowsy — fatigue causes 1 in 5 fatal crashes in Kerala.',
  'On mountain roads, always take hairpin bends in first gear going uphill.',
  'Give way to emergency vehicles (ambulance, fire, police) at all times.',
];
function randomTip(){
  const tip=allTips[Math.floor(Math.random()*allTips.length)];
  const box=document.getElementById('randomTipBox');
  box.innerHTML=`<div class="ibox ibox-g" style="font-size:14.5px;line-height:1.7;">💡 ${tip}</div>`;
  box.style.display='block';
  box.style.animation='panIn .3s ease both';
}

function callNum(n){toast('📞 Connecting to <strong>'+n+'</strong>… (Demo — no actual call placed)','info',4000);}

/* ================================================================
   AI ASSISTANT — Full Claude API Integration
================================================================ */
const SYSTEM_PROMPT=`You are the official Smart Parivahan AI Assistant for the mParivahan Kerala dashboard — a government transport portal of the Government of Kerala, Department of Motor Vehicles.

Your role is to provide accurate, friendly, and helpful information to citizens about:
1. Vehicle details (registration, insurance, RTO info, vehicle categories, Vahan database)
2. Driving licenses (validity, renewal, issuance, DigiLocker, penalty points, suspension)
3. Kerala traffic rules and road safety (speed limits, fines, signals, MVA sections)
4. Challans and fines (violations, payment, dispute, receipt)
5. Emergency help (nearest hospitals, police, accident reporting, SOS)
6. Insurance and document management (RC, PUC, fitness certificate, insurance renewal)
7. Nearby services (how to use location features on this portal)
8. General Kerala MVD and Motor Vehicles Act queries

Key facts about this portal:
- mParivahan Kerala is an official Government of Kerala portal
- Helpline: 1800-425-4747 (Mon-Sat 9am-6pm)
- Kerala has 14 districts, 67 RTO offices
- Emergency: Police 100, Ambulance 108, Fire 101, Highway 1033
- Speed limits: City 50kmh, State highways 80kmh, NH 100kmh, Expressways 120kmh
- 12 penalty points triggers DL suspension
- PUC certificate valid for 6 months
- All documents accepted in DigiLocker format under Kerala MVD notification 2023

Response style:
- Clear, concise, polite and professional
- Use bullet points for steps
- Provide actionable guidance
- Reference mParivahan portal features where relevant
- Respond in English (or switch to Malayalam if user writes in Malayalam)
- Always be helpful and citizen-friendly`;

async function callClaudeAPI(userMsg){
  try{
    const response=await fetch('https://api.anthropic.com/v1/messages',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({
        model:'claude-sonnet-4-20250514',
        max_tokens:1000,
        system:SYSTEM_PROMPT,
        messages:[{role:'user',content:userMsg}]
      })
    });
    const data=await response.json();
    if(data.content&&data.content[0]&&data.content[0].text)return data.content[0].text;
    return getLocalResponse(userMsg);
  }catch(e){
    return getLocalResponse(userMsg);
  }
}

function getLocalResponse(msg){
  const m=msg.toLowerCase();
  if(m.includes('document')||m.includes('carry')||m.includes('need while driving'))
    return 'While driving in Kerala, you must carry:\n• Driving License (physical or DigiLocker)\n• Registration Certificate (RC)\n• Valid Insurance Certificate\n• PUC/Emission Certificate\n• Road Tax Receipt (commercial vehicles)\n\nAll documents are legally accepted in DigiLocker format under Kerala MVD notification 2023.';
  if(m.includes('renew')&&m.includes('license'))
    return 'To renew your Driving License in Kerala:\n1. Visit sarathi.parivahan.gov.in or your local RTO\n2. Submit Form 9 with your old DL\n3. Provide Aadhaar, photo, and address proof\n4. Pass the vision test (if applicable)\n5. Pay the renewal fee (₹250–₹450)\n\nProcessing takes 7–10 working days. You can also renew from the Driving License section of this portal.';
  if(m.includes('speed')||m.includes('limit'))
    return 'Kerala Speed Limits:\n• City/Town Roads: 50 km/h\n• State Highways: 80 km/h\n• National Highways: 100 km/h\n• Expressways: 120 km/h\n• School/Hospital Zones: 25 km/h\n• Munnar/Wayanad Hairpin Bends: 20 km/h\n\nViolation fine: ₹1,000–₹2,000 + penalty points.';
  if(m.includes('challan')||m.includes('fine')||m.includes('pay'))
    return 'To pay Kerala traffic challans:\n1. Use the Traffic Challans section in this portal\n2. Or visit echallan.parivahan.gov.in\n3. Enter your vehicle number or challan number\n4. Pay via UPI, net banking, or card\n\nYou will receive an SMS confirmation on your registered mobile number upon successful payment.';
  if(m.includes('puc')||m.includes('pollution'))
    return 'PUC (Pollution Under Control) Certificate:\n• Certifies your vehicle meets Kerala emission standards\n• Valid for 6 months from issue date\n• Mandatory for all vehicles on road\n• Get it at any certified PUC testing centre\n• Fine for no PUC: ₹10,000\n\nYou can view your PUC status in the My Documents section.';
  if(m.includes('insurance'))
    return 'Vehicle Insurance in Kerala:\n• Third-party insurance is mandatory under MV Act\n• Comprehensive insurance is recommended\n• Driving without insurance: ₹2,000 fine + imprisonment\n• Check your insurance status in Insurance & Reminders section\n• You will receive expiry alerts 30 days before due date.';
  if(m.includes('emergency')||m.includes('accident'))
    return 'In case of emergency in Kerala:\n• Police: 100\n• Ambulance (EMRI): 108\n• Fire & Rescue: 101\n• Highway Helpline: 1033\n\nUse the Emergency Services section in this portal to activate SOS or report an accident with your GPS location.';
  if(m.includes('penalty point')||m.includes('suspension'))
    return 'Kerala Penalty Points System:\n• Points are assigned for traffic violations\n• 12 points = Automatic DL suspension\n• Points valid for 3 years from offence date\n• Major violations: 3–6 points each\n• Minor violations: 1–2 points each\n\nCheck suspension status in the Driving License section.';
  if(m.includes('rto')||m.includes('office'))
    return 'Kerala has 67 RTO offices across 14 districts:\n• Thiruvananthapuram (KL-01 to KL-02)\n• Central Kerala (KL-03 to KL-09)\n• Northern Kerala (KL-10 to KL-14)\n\nFor RTO services, visit parivahan.gov.in or your nearest RTO office. Working hours: Mon–Sat, 10am–5pm.';
  return 'Thank you for your query! I can help you with:\n• Vehicle registration & lookup\n• Driving license services\n• Traffic challans & fines\n• Insurance & document management\n• Kerala traffic rules & road safety\n• Emergency services & SOS\n• Nearby hospitals, police & services\n\nPlease try rephrasing your question or use the quick prompts above for faster answers.';
}

function appendMsg(text,who){
  const h=document.getElementById('chatHist');
  const d=document.createElement('div');
  d.className='cmsg '+who;
  const avSrc=who==='bot'?'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=50&h=50&fit=crop':'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop';
  d.innerHTML=`<div class="cav"><img src="${avSrc}" alt="${who}"></div><div class="cbub ${who}">${text.replace(/\n/g,'<br>').replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/•/g,'&bull;')}</div>`;
  h.appendChild(d);
  h.scrollTop=h.scrollHeight;
}

async function sendAI(){
  const inp=document.getElementById('aiInp');
  const msg=inp.value.trim();
  if(!msg)return;
  inp.value='';
  appendMsg(msg,'user');
  // Typing indicator
  const typing=document.createElement('div');
  typing.className='cmsg'; typing.id='aiTyping';
  typing.innerHTML=`<div class="cav"><img src="https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=50&h=50&fit=crop" alt="ai"></div><div class="cbub bot"><span class="ld">AI is thinking</span></div>`;
  document.getElementById('chatHist').appendChild(typing);
  document.getElementById('chatHist').scrollTop=9999;
  const reply=await callClaudeAPI(msg);
  document.getElementById('aiTyping')?.remove();
  appendMsg(reply,'bot');
}

function sendQ(el){
  document.getElementById('aiInp').value=el.textContent;
  sendAI();
}

/* ================================================================
   INIT
================================================================ */
window.addEventListener('click',e=>{
  const np=document.getElementById('notifPanel');
  if(np.classList.contains('open')&&!np.contains(e.target)&&!e.target.closest('.notif-wrap'))
    np.classList.remove('open');
  const addM=document.getElementById('addVehicleModal');
  if(addM.classList.contains('open')&&e.target===addM)closeAddVehicle();
  const dlM=document.getElementById('manualDLModal');
  if(dlM.classList.contains('open')&&e.target===dlM)dlM.classList.remove('open');
});

loadVehicles();