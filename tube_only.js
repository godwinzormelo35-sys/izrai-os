(function(){
  const BASE=[["Hydrogen",0.00009],["Helium",0.00018],["Aerogel",0.002],["Air",0.0012],["Cork",0.24],["Balsa",0.16],["Ghana Wawa",0.38],["Bamboo",0.42],["Cedar",0.48],["Spruce",0.45],["Pine",0.52],["Ghana Mahogany",0.62],["Odum Wood",0.68],["Teak",0.72],["Rosewood",0.85],["Ebony",1.12],["Lignum Vitae",1.28],["Water",1.0],["Seawater",1.025],["Nylon",1.15],["Acrylic",1.18],["Carbon Fiber",1.75],["Graphite",2.26],["Silicon",2.33],["Kpeve Clay",2.45],["Porcelain",2.40],["Obsidian",2.55],["Volta Quartz",2.65],["Calcite",2.71],["Togo Quartzite",2.68],["Granite",2.75],["Marble",2.71],["Aluminum",2.70],["Awaso Bauxite",2.55],["Magnesium",1.74],["Diamond",3.52],["Ruby",4.00],["Sapphire",3.98],["Titanium",4.51],["Pyrite",5.01],["Magnetite",5.18],["Zinc",7.14],["Chromium",7.19],["Tin",7.29],["Nsuta Manganese",7.44],["Steel",7.85],["Pure Iron",7.87],["Cobalt",8.90],["Nickel",8.91],["Brass",8.50],["Bell Bronze",8.85],["Pure Copper",8.96],["Molybdenum",10.28],["Pure Silver",10.49],["Lead",11.34],["Palladium",12.02],["Rhodium",12.41],["Mercury",13.53],["Tantalum",16.69],["Tungsten",19.25],["Birimian Gold 24K",19.32],["Obuasi Reef Gold",19.30],["Tarkwa Gold",19.28],["Platinum",21.45],["Iridium",22.56],["Osmium",22.59]];
  const MATS=[];for(let i=0;i<200;i++){if(i<BASE.length)MATS.push({id:i+1,name:BASE[i][0],sg:BASE[i][1]});else{const a=BASE[(i*3)%BASE.length],b=BASE[(i*7+5)%BASE.length];MATS.push({id:i+1,name:a[0]+"-"+b[0],sg:+((a[1]*0.65+b[1]*0.35)).toFixed(3)});}}
  const BANK_LEADS=["Brass","Pure Silver","Aluminum","Birimian Gold 24K","Rosewood","Bell Bronze","Volta Quartz","Pure Copper","Titanium","Platinum"];
  const leadIds=BANK_LEADS.map(nm=>{const f=MATS.find(m=>m.name.toLowerCase().includes(nm.toLowerCase()));return f?f.id-1:0;});
  const TUBES=[];for(let b=0;b<10;b++){const li=leadIds[b];for(let j=0;j<100;j++){TUBES.push({num:b*100+j+1,matIdx:j<25?li:(li+j)%200,purity:+(98.5+(j%15)*0.1).toFixed(2)});}}

  const SCALE=[130.81,146.83,164.81,174.61,196.00,220.00,246.94,261.63,293.66,329.63,349.23,392.00,440.00,493.88,523.25,587.33,659.25,698.46,783.99,880.00,987.77,1046.50,1174.66,1318.51,1567.98];
  const NOTES=["C3","D3","E3","F3","G3","A3","B3","C4","D4","E4","F4","G4","A4","B4","C5","D5","E5","F5","G5","A5","B5","C6","D6","E6","G6"];
  const MAT_KEYS=MATS.map((m,i)=>({kNum:i+1,matIdx:i,note:NOTES[i%NOTES.length],freq:SCALE[i%SCALE.length],tube:((i*5)%1000)+1,purity:+(98.5+((i*7)%150)/100).toFixed(2),ring:+(1+(i%10)*0.05).toFixed(2),dl:+(0.05/(5.4-(i%20)*0.02)).toFixed(4),gain:+(1.1+(i%12)*0.03).toFixed(2)}));

  const SCENERY={"Volta Lake Sunset (Accra, Ghana)":"linear-gradient(180deg,#451a03,#9a3412,#0c4a6e,#050912)","Accra Night Concert Stage":"linear-gradient(180deg,#1e1b4b,#312e81,#0f172a,#050912)","Birimian Gold Chamber":"linear-gradient(180deg,#422006,#713f12,#1c1917,#050912)","Kpeve Mountain Mist":"linear-gradient(180deg,#064e3b,#065f46,#0f172a,#050912)","Deep Space Waveguide":"radial-gradient(circle at top,#1d4ed8,#090d16 65%,#020617)"};
  const RHYTHMS={Borborbor:{g:[1,0,0,1,0,1,1,0],r:[0,1,1,0,1,1,0,1],b:[1,0,1,1,0,1,0,1]},Kpanlogo:{g:[1,0,1,0,1,1,0,0],r:[0,1,0,1,1,0,1,1],b:[1,1,0,1,0,1,1,0]},Highlife:{g:[1,0,0,1,1,0,0,0],r:[0,0,1,0,0,1,0,1],b:[1,0,1,0,1,0,1,0]},Afrobeats:{g:[1,0,0,1,0,0,1,0],r:[0,1,0,0,1,0,1,0],b:[1,0,1,1,0,1,0,0]},Gospel:{g:[1,0,1,0,1,0,1,0],r:[0,1,0,1,0,1,0,1],b:[1,1,0,1,1,0,1,0]}};
  const QUICK_KEYS=[["C4 Do",261.63],["D4 Re",293.66],["E4 Mi",329.63],["F4 Fa",349.23],["G4 So",392.00],["A4 La",440.00],["B4 Ti",493.88],["C5 Do",523.25]];

  let activeTube=1,tubesOn=true,calabashOn=true,chordsOn=false,echoOn=true,curInst="ORGAN",scene="Volta Lake Sunset (Accra, Ghana)";
  const INST_DEF_KEYS={ORGAN:61,TRUMPET:24,GUITAR:36,"BRASS BAND":48,KORA:21,HARP:47,FLUTE:24,SAX:32,CHOIR:36,VIOLIN:32,GYIL:18,DRUM:12,GONG:10};const savedKeys=JSON.parse(localStorage.getItem("UPM_INST_KEYS")||"{}");let bank=0,activeMatKey=0,keyCount=savedKeys.ORGAN||61,bpm=116,rhy="Borborbor",step=0,beatT=null,actx=null,dest=null,rec=null,chunks=[],micOn=false,micStream=null,micAnalyser=null,micData=null,vStream=null,vRec=null,vChunks=[],lastAudUrl="",lastVidUrl="";
  let trkOn={g:true,r:true,b:true},seq=JSON.parse(JSON.stringify(RHYTHMS.Borborbor));
  window.visRAF=null;

  function ac(){if(!actx){actx=new(window.AudioContext||window.webkitAudioContext)();dest=actx.createMediaStreamDestination();}if(actx.state==="suspended")actx.resume();}

  function propagate100x10(baseFreq,dur,vol,type,gainBoost){
    ac();const t0=actx.currentTime;
    const iMap={ORGAN:"sine",TRUMPET:"sawtooth",GUITAR:"triangle","BRASS BAND":"sawtooth",KORA:"triangle",HARP:"sine",FLUTE:"sine",SAX:"sawtooth",CHOIR:"sine",VIOLIN:"sawtooth",GYIL:"triangle",DRUM:"sine",GONG:"triangle"};
    const bankStarts=tubesOn?[0,100,200,300,400,500,600,700,800,900]:[MAT_KEYS[activeMatKey].tube-1];
    bankStarts.forEach((idx,s)=>{
      const tb=TUBES[idx%1000],m=MATS[tb.matIdx],pf=tb.purity/100;
      activeTube=tb.num;
      const delay=s*(echoOn?0.028:0.01);
      const att=Math.exp(-(s+1)*0.08*(1.15-pf));
      const f=baseFreq*(0.985+Math.log10(m.sg+1.15)*0.04)*(1+(s%2===0?0.003:-0.003));
      const o=actx.createOscillator(),g=actx.createGain();
      o.type=type||iMap[curInst]||"triangle";
      o.frequency.setValueAtTime(f,t0+delay);
      const gn=Math.max(0.015,Math.min(0.26,vol*pf*att*(gainBoost||1)*0.5));
      g.gain.setValueAtTime(0.001,t0+delay);
      g.gain.exponentialRampToValueAtTime(gn,t0+delay+0.01);
      g.gain.exponentialRampToValueAtTime(0.0006,t0+delay+dur*0.72);
      o.connect(g);g.connect(actx.destination);if(dest)g.connect(dest);
      o.start(t0+delay);o.stop(t0+delay+dur*0.78);
    });
  }
  function playWithCalabashRing(f,lbl,dur,vol,type,isRing){
    propagate100x10(f,dur||0.5,vol||0.32,type,1);
    if(chordsOn&&!isRing){propagate100x10(f*1.25,dur||0.5,0.2,type,1);propagate100x10(f*1.5,dur||0.5,0.2,type,1);}
    if(!calabashOn||isRing)return;
    const stepMs=Math.max(75,Math.round(15000/bpm));
    const ring=[
      {ms:stepMs*1,ratio:0.50,g:0.55},{ms:stepMs*2,ratio:1.00,g:0.50},
      {ms:stepMs*3,ratio:1.25,g:0.42},{ms:stepMs*4,ratio:1.50,g:0.36},
      {ms:stepMs*6,ratio:1.00,g:0.30}
    ];
    ring.forEach(r=>setTimeout(()=>{if(calabashOn)propagate100x10(f*r.ratio,0.34,(vol||0.3)*r.g,type,r.g);},r.ms));
  }

  window.upmPlay200Key=function(idx){
    activeMatKey=idx;const k=MAT_KEYS[idx];
    const zm=(7*(MATS[k.matIdx].sg*(k.purity/100)*k.ring)*k.dl*k.freq*k.gain).toFixed(2);
    playWithCalabashRing(k.freq*(0.98+k.dl*12),`K#${String(k.kNum).padStart(3,"0")} (${k.note})`,0.52,0.34);
    const st=document.getElementById("upmLyrSt");
    if(st)st.textContent=`Key #${String(k.kNum).padStart(3,"0")} (${k.note}) • 100×10 Banks + 5-Calabash Ring • Z_M=${zm} ZU`;
  };
  window.upmSweepBank=function(){const s=bank*20,e=Math.min(keyCount,s+20);for(let j=s;j<e;j++)setTimeout(()=>window.upmPlay200Key(j),(j-s)*80);};
  window.upmKey=function(f,lbl){playWithCalabashRing(f,lbl,0.5,0.32);const st=document.getElementById("upmLyrSt");if(st)st.textContent=`${lbl} • ${curInst} • 100×10 Tube Circle`;};

  window.upmPlayBeat=function(){
    if(beatT)return;ac();const ms=Math.max(75,Math.round(15000/bpm));
    beatT=setInterval(()=>{
      const bv=+(document.getElementById("upmBv")?.value||0.7),mv=+(document.getElementById("upmMv")?.value||0.6),gv=+(document.getElementById("upmGv")?.value||0.7);
      if(trkOn.g&&seq.g[step])playWithCalabashRing(78,"Gourd",0.2,bv*0.42,"sine",false);
      if(trkOn.r&&seq.r[step])propagate100x10(520,0.11,mv*0.28,"triangle",1);
      if(trkOn.b&&seq.b[step])propagate100x10(880,0.13,gv*0.30,"sine",1);
      step=(step+1)%8;
    },ms);
  };
  window.upmStopBeat=function(){if(beatT){clearInterval(beatT);beatT=null;}};

  window.upmWordsToMusic=function(withVoice){
    const txt=(document.getElementById("upmLyr")?.value||"Rise up Ghana sound of Volta and Birimian gold").trim();
    const pitch=+(document.getElementById("upmPitch")?.value||1.1),spd=+(document.getElementById("upmSpd")?.value||0.95);
    const st=document.getElementById("upmLyrSt");if(st)st.textContent=(withVoice?"🎤 Singing + Music: ":"🎼 Words → Music: ")+txt.slice(0,42);
    if(withVoice&&window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.pitch=pitch;u.rate=spd;speechSynthesis.speak(u);}
    const sc=[261.63,293.66,329.63,392.00,440.00,523.25,587.33,659.25];
    txt.split(/\s+/).slice(0,20).forEach((w,i)=>{
      const c=[...w.toUpperCase()].reduce((a,ch)=>a+ch.charCodeAt(0),0);
      setTimeout(()=>playWithCalabashRing(sc[c%sc.length]*pitch*0.9,w,0.34,0.28),i*Math.round(280/spd));
    });
  };
  window.upmStopSing=function(){if(window.speechSynthesis)speechSynthesis.cancel();};

  window.upmMic=async function(){
    if(micOn){micOn=false;if(micStream){micStream.getTracks().forEach(t=>t.stop());micStream=null;}window.renderTubeConsole();return;}
    try{
      ac();micStream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
      const src=actx.createMediaStreamSource(micStream),gn=actx.createGain();gn.gain.value=1.25;
      micAnalyser=actx.createAnalyser();micAnalyser.fftSize=64;micData=new Uint8Array(micAnalyser.frequencyBinCount);
      src.connect(gn);gn.connect(micAnalyser);gn.connect(dest);
      if(echoOn){const d=actx.createDelay();d.delayTime.value=0.25;const fb=actx.createGain();fb.gain.value=0.28;gn.connect(d);d.connect(fb);fb.connect(d);d.connect(dest);}
      micOn=true;window.renderTubeConsole();
    }catch(e){alert("Allow Microphone permission to sing live.");}
  };
  window.upmRecSong=function(btn){
    if(rec&&rec.state==="recording"){rec.stop();if(btn)btn.textContent="● RECORD SONG";return;}
    ac();chunks=[];rec=new MediaRecorder(dest.stream);
    rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
    rec.onstop=()=>{lastAudUrl=URL.createObjectURL(new Blob(chunks,{type:"audio/webm"}));window.renderTubeConsole();};
    rec.start();if(btn)btn.textContent="⏹ SAVE SONG";
  };
  window.upmCamStart=async function(){
    const v=document.getElementById("upmVid"),st=document.getElementById("upmCamSt");
    try{vStream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1920},height:{ideal:1080},frameRate:{ideal:30}},audio:true});if(v){v.srcObject=vStream;v.muted=true;v.play();}if(st)st.textContent="Camera Live • "+scene;}catch(e){alert("Allow Camera permission.");}
  };
  window.upmVidRec=function(){
    if(!vStream){alert("Tap START CAMERA first.");return;}
    if(vRec&&vRec.state==="recording")return;
    vChunks=[];vRec=new MediaRecorder(vStream);
    vRec.ondataavailable=e=>{if(e.data.size)vChunks.push(e.data);};
    vRec.onstop=()=>{lastVidUrl=URL.createObjectURL(new Blob(vChunks,{type:"video/webm"}));window.renderTubeConsole();};
    vRec.start();const st=document.getElementById("upmCamSt");if(st)st.textContent="🔴 Recording Video...";
  };
  window.upmVidStop=function(){
    if(vRec&&vRec.state==="recording")vRec.stop();
    if(vStream){vStream.getTracks().forEach(t=>t.stop());vStream=null;}
    const st=document.getElementById("upmCamSt");if(st)st.textContent="Camera Off";
  };
  window.upmPublishTake=function(kind){
    const title=(document.getElementById("upmSongTitle")?.value||"ZorMeLo Studio Release").trim();
    if(typeof window.zmlBroadcastCrossCore==="function") window.zmlBroadcastCrossCore("POST",`🎵 ${kind}: ${title}`,"Produced in Universal Physics Music Studio (100×10 Tube Circle + 5-Calabash Ring • 0B Disk)");
    alert(`📢 Published "${title}" across CoRe7 OS!`);
  };
  function drawVis(){
    const c=document.getElementById("upmVis");if(!c)return;
    const x=c.getContext("2d"),w=c.width=320,h=c.height=110,t=Date.now()*0.003;
    let boost=0;if(micOn&&micAnalyser&&micData){micAnalyser.getByteFrequencyData(micData);boost=micData.reduce((a,b)=>a+b,0)/(micData.length*10);}
    x.clearRect(0,0,w,h);x.fillStyle="rgba(5,9,18,0.5)";x.fillRect(0,0,w,h);
    x.strokeStyle="#eab308";x.lineWidth=2.2;x.beginPath();
    for(let a=0;a<=Math.PI*2+0.1;a+=0.04){
      const r=30+Math.sin(a*10+t)*((beatT?11:5)+boost)+Math.cos(a*5-t)*4;
      const px=w/2+Math.cos(a)*r,py=h/2+Math.sin(a)*r;
      if(a===0)x.moveTo(px,py);else x.lineTo(px,py);
    }
    x.stroke();
    x.fillStyle="#fde047";x.font="bold 8.5px sans-serif";
    x.fillText(`100×10 Banks • Bank #${Math.ceil(activeTube/100)}/10 • 5-Calabash ${calabashOn?"ON":"OFF"} • ${micOn?"🎤 MIC LIVE":"Mic Ready"}`,8,13);
    window.visRAF=requestAnimationFrame(drawVis);
  }

  window.renderTubeConsole=function(){
    const scr=document.getElementById("activeScreen");if(!scr)return;scr.style.display="block";
    if(activeMatKey>=keyCount)activeMatKey=keyCount-1;const maxB=Math.max(1,Math.ceil(keyCount/20));if(bank>=maxB)bank=0;const cur=MAT_KEYS[activeMatKey],slice=MAT_KEYS.slice(bank*20,Math.min(keyCount,(bank+1)*20));
    const scOpts=Object.keys(SCENERY).map(s=>`<option value="${s}" ${s===scene?"selected":""}>🎨 ${s}</option>`).join("");
    const iOpts=["ORGAN","TRUMPET","GUITAR","BRASS BAND","KORA","HARP","FLUTE","SAX","CHOIR","VIOLIN","GYIL","DRUM","GONG"].map(x=>`<option value="${x}" ${x===curInst?"selected":""}>${x}</option>`).join("");
    const gridRow=(lbl,k)=>`<div style="display:grid;grid-template-columns:54px repeat(8,minmax(0,1fr));gap:3px;align-items:center;margin-bottom:4px;"><button type="button" onclick="window.zmlTogTrk('${k}')" style="min-width:0;background:${trkOn[k]?'#065f46':'#334155'};color:#fff;border:none;border-radius:4px;padding:4px 2px;font-size:8px;font-weight:900;">${lbl} ${trkOn[k]?'ON':'OFF'}</button>${seq[k].map((on,i)=>`<button type="button" onclick="window.zmlTogStep('${k}',${i})" style="min-width:0;width:100%;height:22px;padding:0;border-radius:4px;border:1px solid #334155;background:${on?"#059669":"#1e293b"};"></button>`).join("")}</div>`;

    scr.innerHTML=`<div style="background:${SCENERY[scene]};color:#f8fafc;font-family:sans-serif;padding-bottom:24px;min-height:100vh;overflow-x:hidden;">
      <div style="background:rgba(2,132,199,0.92);padding:9px 10px;display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;">
        <div style="font-size:12px;font-weight:900;">UNIVERSAL PHYSICS MUSIC</div>
        <div style="display:flex;gap:4px;">
          <button type="button" onclick="window.zmlTogCalabash()" style="background:${calabashOn?'#b45309':'#334155'};color:#fff;border:1px solid #fcd116;border-radius:6px;padding:5px 7px;font-size:8.5px;font-weight:900;">🥥 RING:${calabashOn?'ON':'OFF'}</button>
          <button type="button" onclick="window.upmStopBeat();window.upmStopSing();if(window.visRAF)cancelAnimationFrame(window.visRAF);if(window.goHome)goHome();" style="background:#0f172a;color:#fff;border:none;border-radius:6px;padding:5px 9px;font-size:9.5px;font-weight:800;">◀ Home</button>
        </div>
      </div>

      <div style="background:rgba(15,23,42,0.88);border:1px solid #334155;border-radius:10px;padding:9px;margin:0 8px 8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
          <span style="font-size:9.5px;font-weight:900;color:#eab308;">1. LIVE VISUALISER &amp; SCENERY</span>
          <button type="button" onclick="window.zmlTogTubes()" style="background:${tubesOn?'#059669':'#dc2626'};color:#fff;border:none;border-radius:5px;padding:3px 7px;font-size:8.5px;font-weight:900;">100×10 TUBES:${tubesOn?'ON':'OFF'}</button>
        </div>
        <select onchange="window.zmlSetScene(this.value)" style="width:100%;background:#020617;color:#fcd116;border:1px solid #334155;border-radius:6px;padding:6px;font-size:9.5px;font-weight:800;margin-bottom:5px;">${scOpts}</select>
        <canvas id="upmVis" style="width:100%;height:105px;border-radius:8px;display:block;border:1px solid #334155;"></canvas>
      </div>

      <div style="background:rgba(15,23,42,0.88);border:1.5px solid #eab308;border-radius:10px;padding:9px;margin:0 8px 8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
          <span style="font-size:9.5px;font-weight:900;color:#eab308;">2. ${curInst} (<input type="number" min="1" max="200" value="${keyCount}" onchange="window.zmlSetKeyCount(+this.value)" style="width:44px;background:#020617;color:#fcd116;border:1px solid #eab308;border-radius:4px;padding:1px 3px;font-size:9px;font-weight:900;text-align:center;"> KEYS)</span>
          <button type="button" onclick="window.upmSweepBank()" style="background:#eab308;color:#050912;border:none;border-radius:5px;padding:3px 7px;font-size:8.5px;font-weight:900;">⚡ SWEEP ${slice.length}</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px;margin-bottom:6px;">
          ${maxB>1?Array.from({length:maxB},(_,b)=>`<button type="button" onclick="window.zmlSetBank(${b})" style="min-width:0;padding:4px 0;background:${b===bank?'#059669':'#1e293b'};color:#fff;border:1px solid #334155;border-radius:4px;font-size:8px;font-weight:900;">${b*20+1}-${Math.min(keyCount,(b+1)*20)}</button>`).join(""):""}
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin-bottom:6px;">
          ${slice.map(k=>{const sel=(k.kNum-1)===activeMatKey;return `<button type="button" onclick="window.upmPlay200Key(${k.kNum-1});window.renderTubeConsole();" style="min-width:0;background:${sel?'#0284c7':'#1e293b'};color:#fff;border:1px solid ${sel?'#eab308':'#334155'};border-radius:6px;padding:6px 2px;font-size:8.5px;font-weight:900;"><div>K#${String(k.kNum).padStart(3,"0")}</div><div style="font-size:7.5px;color:#38bdf8;">${k.note}</div></button>`;}).join("")}
        </div>
        <div style="font-size:8.5px;color:#cbd5e1;margin-bottom:3px;">Tune Selected Key: <b style="color:#fcd116;">K#${String(cur.kNum).padStart(3,"0")} (${cur.note})</b></div>
        <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;font-size:8px;color:#94a3b8;">
          <div>Purity %<input type="number" step="0.01" min="50" max="100" value="${cur.purity}" onchange="window.zmlTuneKey('purity',+this.value)" style="width:100%;min-width:0;box-sizing:border-box;background:#020617;color:#fcd116;border:1px solid #334155;border-radius:4px;padding:4px;font-size:9px;font-weight:900;"></div>
          <div>Tube #1-1k<input type="number" min="1" max="1000" value="${cur.tube}" onchange="window.zmlTuneKey('tube',+this.value)" style="width:100%;min-width:0;box-sizing:border-box;background:#020617;color:#34d399;border:1px solid #334155;border-radius:4px;padding:4px;font-size:9px;font-weight:900;"></div>
          <div>Ring (R)<input type="number" step="0.05" value="${cur.ring}" onchange="window.zmlTuneKey('ring',+this.value)" style="width:100%;min-width:0;box-sizing:border-box;background:#020617;color:#fff;border:1px solid #334155;border-radius:4px;padding:4px;font-size:9px;"></div>
          <div>Gain (G^n)<input type="number" step="0.05" value="${cur.gain}" onchange="window.zmlTuneKey('gain',+this.value)" style="width:100%;min-width:0;box-sizing:border-box;background:#020617;color:#38bdf8;border:1px solid #334155;border-radius:4px;padding:4px;font-size:9px;"></div>
        </div>
      </div>

      <div style="background:rgba(15,23,42,0.88);border:1px solid #334155;border-radius:10px;padding:9px;margin:0 8px 8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
          <span style="font-size:9.5px;font-weight:900;color:#eab308;">3. LIVE READY MIC &amp; RECORDING</span>
          <button type="button" onclick="window.zmlTogEcho()" style="background:${echoOn?'#0284c7':'#334155'};color:#fff;border:none;border-radius:5px;padding:3px 7px;font-size:8.5px;font-weight:900;">ECHO:${echoOn?'ON':'OFF'}</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
          <button type="button" onclick="window.upmMic()" style="min-width:0;background:${micOn?'#dc2626':'#059669'};color:#fff;border:none;border-radius:7px;padding:9px 4px;font-size:9.5px;font-weight:900;">${micOn?'🔴 LIVE MIC: ON':'🎤 LIVE MIC: READY'}</button>
          <button type="button" onclick="window.upmRecSong(this)" style="min-width:0;background:#0284c7;color:#fff;border:none;border-radius:7px;padding:9px 4px;font-size:9.5px;font-weight:900;">● RECORD SONG</button>
        </div>
      </div>

      <div style="background:rgba(15,23,42,0.88);border:1px solid #334155;border-radius:10px;padding:9px;margin:0 8px 8px;">
        <div style="font-size:9.5px;font-weight:900;color:#eab308;margin-bottom:5px;">4. LYRICS &amp; WORDS → MUSIC CONVERTER</div>
        <textarea id="upmLyr" rows="2" placeholder="Type words or lyrics..." style="width:100%;box-sizing:border-box;background:#020617;color:#fff;border:1px solid #334155;border-radius:7px;padding:6px;font-size:10.5px;margin-bottom:5px;"></textarea>
        <div id="upmLyrSt" style="background:#020617;border-left:3px solid #eab308;padding:5px 7px;font-size:9.5px;color:#e2e8f0;margin-bottom:5px;">Ready: 100×10 Tube Circle + BPM-Locked 5-Calabash Ring</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:5px;font-size:9px;">
          <div>Pitch<input id="upmPitch" type="range" min="0.6" max="1.6" step="0.1" value="1.1" style="width:100%;"></div>
          <div>Speed<input id="upmSpd" type="range" min="0.6" max="1.4" step="0.05" value="0.95" style="width:100%;"></div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:5px;">
          <button type="button" onclick="window.upmWordsToMusic(false)" style="min-width:0;background:#7c3aed;color:#fff;border:none;border-radius:6px;padding:8px 4px;font-size:9px;font-weight:900;">🎼 WORDS → MUSIC</button>
          <button type="button" onclick="window.upmWordsToMusic(true)" style="min-width:0;background:#eab308;color:#050912;border:none;border-radius:6px;padding:8px 4px;font-size:9px;font-weight:900;">🎶 SING + MUSIC</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;">
          <button type="button" onclick="document.getElementById('upmLyr').value='Rise up Ghana, sound of Volta and Birimian gold, CoRe 7 shines across the world!'" style="min-width:0;background:#1e293b;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px 2px;font-size:8.5px;font-weight:800;">Ghana Lyrics</button>
          <button type="button" onclick="localStorage.setItem('UPM_LYR',document.getElementById('upmLyr').value)" style="min-width:0;background:#1e293b;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px 2px;font-size:8.5px;font-weight:800;">Save Lyrics</button>
          <button type="button" onclick="window.upmStopSing()" style="min-width:0;background:#dc2626;color:#fff;border:none;border-radius:6px;padding:6px 2px;font-size:8.5px;font-weight:900;">■ Stop</button>
        </div>
      </div>

      <div style="background:rgba(15,23,42,0.88);border:1px solid #334155;border-radius:10px;padding:9px;margin:0 8px 8px;">
        <div style="font-size:9.5px;font-weight:900;color:#eab308;margin-bottom:5px;">5. GHANA RHYTHMS &amp; BEAT MAKER (${bpm} BPM)</div>
        <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px;margin-bottom:6px;">
          ${Object.keys(RHYTHMS).map(r=>`<button type="button" onclick="window.zmlSetRhy('${r}')" style="min-width:0;background:${r===rhy?'#0284c7':'#1e293b'};color:#fff;border:1px solid #334155;border-radius:5px;padding:6px 1px;font-size:8px;font-weight:800;">${r}</button>`).join("")}
        </div>
        <div style="display:flex;align-items:center;gap:5px;margin-bottom:6px;">
          <button type="button" onclick="window.upmPlayBeat()" style="background:#059669;color:#fff;border:none;border-radius:6px;padding:7px 9px;font-size:9.5px;font-weight:900;">▶ PLAY</button>
          <button type="button" onclick="window.upmStopBeat()" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:7px 9px;font-size:9.5px;font-weight:900;">■ STOP</button>
          <input type="range" min="65" max="175" value="${bpm}" oninput="window.zmlSetBpm(+this.value)" style="flex:1;min-width:0;">
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin-bottom:6px;font-size:8.5px;">
          <div>Bass<input id="upmBv" type="range" min="0" max="1" step="0.1" value="0.7" style="width:100%;"></div>
          <div>Melody<input id="upmMv" type="range" min="0" max="1" step="0.1" value="0.6" style="width:100%;"></div>
          <div>Gourd<input id="upmGv" type="range" min="0" max="1" step="0.1" value="0.7" style="width:100%;"></div>
        </div>
        ${gridRow("Gourd","g")}${gridRow("Rim","r")}${gridRow("Bell","b")}
      </div>

      <div style="background:rgba(15,23,42,0.88);border:1px solid #334155;border-radius:10px;padding:9px;margin:0 8px 8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;margin-bottom:5px;">
          <span style="font-size:9.5px;font-weight:900;color:#eab308;">6. INSTRUMENTS &amp; CHORDS</span>
          <div style="display:flex;gap:4px;">
            <select onchange="window.zmlSetInst(this.value)" style="background:#020617;color:#38bdf8;border:1px solid #334155;border-radius:5px;padding:3px 4px;font-size:8.5px;font-weight:900;">${iOpts}</select>
            <button type="button" onclick="window.zmlTogChords()" style="background:${chordsOn?'#059669':'#334155'};color:#fff;border:none;border-radius:5px;padding:3px 6px;font-size:8px;font-weight:900;">CHORDS:${chordsOn?'ON':'OFF'}</button>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;">
          ${QUICK_KEYS.map(k=>`<button type="button" onclick="window.upmKey(${k[1]},'${k[0]}')" style="min-width:0;background:#1e293b;color:#fff;border:1px solid #334155;border-radius:6px;padding:10px 2px;font-size:9.5px;font-weight:900;">${k[0]}</button>`).join("")}
        </div>
      </div>

      <div style="background:rgba(15,23,42,0.88);border:1.5px solid #38bdf8;border-radius:10px;padding:9px;margin:0 8px;">
        <div style="font-size:9.5px;font-weight:900;color:#38bdf8;margin-bottom:5px;">7. VIDEO STAGE &amp; MASTER DOWNLOAD / PUBLISH</div>
        <video id="upmVid" playsinline style="width:100%;aspect-ratio:4/3;object-fit:cover;background:#020617;border-radius:8px;margin-bottom:5px;display:block;border:1px solid #334155;"></video>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin-bottom:5px;">
          <button type="button" onclick="window.upmCamStart()" style="min-width:0;background:#059669;color:#fff;border:none;border-radius:6px;padding:7px 2px;font-size:8.5px;font-weight:900;">START CAM</button>
          <button type="button" onclick="window.upmVidRec()" style="min-width:0;background:#dc2626;color:#fff;border:none;border-radius:6px;padding:7px 2px;font-size:8.5px;font-weight:900;">● REC VID</button>
          <button type="button" onclick="window.upmVidStop()" style="min-width:0;background:#334155;color:#fff;border:none;border-radius:6px;padding:7px 2px;font-size:8.5px;font-weight:900;">■ STOP</button>
        </div>
        <div id="upmCamSt" style="font-size:8.5px;color:#cbd5e1;margin-bottom:6px;">Camera Off</div>
        <input id="upmSongTitle" placeholder="Release Title (e.g. Volta Sunset Anthem)" style="width:100%;box-sizing:border-box;background:#020617;color:#fcd116;border:1px solid #334155;border-radius:6px;padding:6px;font-size:10px;font-weight:800;margin-bottom:6px;">
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;">
          <div style="min-width:0;overflow:hidden;background:#020617;border:1px solid #1e293b;border-radius:7px;padding:6px;">
            <div style="font-size:8.5px;font-weight:900;color:#34d399;margin-bottom:3px;">🎧 AUDIO MASTER</div>
            <audio controls src="${lastAudUrl}" style="width:100%;height:28px;margin-bottom:4px;"></audio>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;">
              <a href="${lastAudUrl||'#'}" download="ZorMeLo_Song.webm" style="min-width:0;text-align:center;background:#059669;color:#fff;text-decoration:none;border-radius:5px;padding:6px 2px;font-size:8.5px;font-weight:900;">⬇ Save</a>
              <button type="button" onclick="window.upmPublishTake('Audio')" style="min-width:0;background:#0284c7;color:#fff;border:none;border-radius:5px;padding:6px 2px;font-size:8.5px;font-weight:900;">📢 Post</button>
            </div>
          </div>
          <div style="min-width:0;background:#020617;border:1px solid #1e293b;border-radius:7px;padding:6px;">
            <div style="font-size:8.5px;font-weight:900;color:#f87171;margin-bottom:3px;">🎬 VIDEO MASTER</div>
            <video controls playsinline src="${lastVidUrl}" style="object-fit:cover;width:100%;height:48px;background:#000;border-radius:4px;margin-bottom:4px;"></video>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;">
              <a href="${lastVidUrl||'#'}" download="ZorMeLo_Video.webm" style="min-width:0;text-align:center;background:#059669;color:#fff;text-decoration:none;border-radius:5px;padding:6px 2px;font-size:8.5px;font-weight:900;">⬇ Save</a>
              <button type="button" onclick="window.upmPublishTake('Video')" style="min-width:0;background:#0284c7;color:#fff;border:none;border-radius:5px;padding:6px 2px;font-size:8.5px;font-weight:900;">📢 Post</button>
            </div>
          </div>
        </div>
      </div>
    </div>`;
    if(window.visRAF)cancelAnimationFrame(window.visRAF);drawVis();
  };

  window.zmlTogTubes=()=>{tubesOn=!tubesOn;window.renderTubeConsole();};
  window.zmlTogCalabash=()=>{calabashOn=!calabashOn;window.renderTubeConsole();};
  window.zmlTogEcho=()=>{echoOn=!echoOn;window.renderTubeConsole();};
  window.zmlTogChords=()=>{chordsOn=!chordsOn;window.renderTubeConsole();};
  window.zmlSetScene=v=>{scene=v;window.renderTubeConsole();};
  window.zmlSetInst=v=>{curInst=v;keyCount=savedKeys[v]||INST_DEF_KEYS[v]||24;bank=0;window.renderTubeConsole();};
  window.zmlSetBank=b=>{bank=b;window.renderTubeConsole();};window.zmlSetKeyCount=n=>{keyCount=Math.max(1,Math.min(200,Math.floor(n)||12));savedKeys[curInst]=keyCount;try{localStorage.setItem("UPM_INST_KEYS",JSON.stringify(savedKeys));}catch(e){}bank=0;window.renderTubeConsole();};
  window.zmlTuneKey=(p,v)=>{if(MAT_KEYS[activeMatKey])MAT_KEYS[activeMatKey][p]=v;window.renderTubeConsole();};
  window.zmlSetRhy=r=>{rhy=r;seq=JSON.parse(JSON.stringify(RHYTHMS[r]));window.renderTubeConsole();};
  window.zmlSetBpm=v=>{bpm=v;if(beatT){window.upmStopBeat();window.upmPlayBeat();}window.renderTubeConsole();};
  window.zmlTogTrk=k=>{trkOn[k]=!trkOn[k];window.renderTubeConsole();};
  window.zmlTogStep=(k,i)=>{seq[k][i]=seq[k][i]?0:1;window.renderTubeConsole();};

  window.SCREENS=window.SCREENS||{};window.SCREENS.tube={title:"Universal Physics Music",html:""};
  const prevOpen=window.openScreen;
  window.openScreen=function(k){if(typeof prevOpen==="function")prevOpen.apply(this,arguments);if(k==="tube")setTimeout(window.renderTubeConsole,10);};
})();

/* === K=10 MULTI-FRAME SUPER-SAMPLED 1080P PHOTO ENGINE (0B SERVER DISK) === */
(function(){
  window.zmlCaptureK10Photo = async function(videoId){
    const v = document.getElementById(videoId || "upmVid") || document.querySelector("#activeScreen video");
    if(!v || !v.videoWidth){ alert("Tap START CAM first to capture a K=10 HD Photo."); return; }
    const w = v.videoWidth || 1280, h = v.videoHeight || 720, K = 10;
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    const ctx = cv.getContext("2d");
    ctx.filter = "contrast(1.06) saturate(1.08)";
    // K=10 temporal multi-frame burst averaging to eliminate sensor noise
    for(let k = 0; k < K; k++){
      ctx.globalAlpha = k === 0 ? 1.0 : (1 / (k + 1));
      ctx.drawImage(v, 0, 0, w, h);
      await new Promise(r => setTimeout(r, 25));
    }
    ctx.globalAlpha = 1.0;
    const url = cv.toDataURL("image/jpeg", 0.96);
    const a = document.createElement("a");
    a.href = url; a.download = `ZorMeLo_K10_HD_${w}x${h}.jpg`; a.click();
    if(typeof window.zmlBroadcastCrossCore === "function"){
      window.zmlBroadcastCrossCore("POST", `📸 K=10 HD Photo (${w}×${h})`, "Captured with ZorMeLo K=10 Multi-Frame Optical Engine • Accra, Ghana • 0B Disk");
    }
    const st = document.getElementById("upmCamSt");
    if(st) st.textContent = `📸 K=10 HD Photo Saved (${w}×${h} • 10-Frame Noise Reduction)`;
  };

  setInterval(() => {
    const st = document.getElementById("upmCamSt");
    if(st && !document.getElementById("zmlK10SnapBtn")){
      const btn = document.createElement("button");
      btn.id = "zmlK10SnapBtn"; btn.type = "button";
      btn.textContent = "📸 K=10 HD PHOTO (10-FRAME BURST)";
      btn.style.cssText = "width:100%;margin-top:5px;background:#eab308;color:#050912;border:none;border-radius:6px;padding:7px;font-size:9.5px;font-weight:900;";
      btn.onclick = () => window.zmlCaptureK10Photo("upmVid");
      st.parentNode.insertBefore(btn, st.nextSibling);
    }
  }, 500);
})();

/* === K=10 MICROSCOPE & MACRO ZOOM MODE (1x - 40x + PHASE CONTRAST + um SCALE) === */
(function(){
  let microZoom = 1, microContrast = false;
  window.zmlSetMicroZoom = function(z){
    microZoom = Math.max(1, Math.min(40, Number(z) || 1));
    const v = document.getElementById("upmVid");
    if(v){
      v.style.transform = `scale(${microZoom})`;
      v.style.transformOrigin = "center center";
      v.style.filter = microContrast ? "contrast(1.42) brightness(1.06) saturate(1.15)" : "contrast(1.06) saturate(1.08)";
    }
    const track = v && v.srcObject && v.srcObject.getVideoTracks && v.srcObject.getVideoTracks()[0];
    if(track && track.getCapabilities){
      const caps = track.getCapabilities();
      if(caps.zoom) track.applyConstraints({advanced:[{zoom: Math.min(caps.zoom.max, Math.max(caps.zoom.min, microZoom))}]}).catch(()=>{});
    }
    const lbl = document.getElementById("zmlMicroLbl");
    if(lbl) lbl.textContent = `🔬 Zoom: ${microZoom}× • Scale: ~${Math.max(1, Math.round(500 / microZoom))} µm • ${microContrast ? "Phase Contrast ON" : "Standard"}`;
  };
  window.zmlToggleMicroContrast = function(){
    microContrast = !microContrast;
    window.zmlSetMicroZoom(microZoom);
  };

  setInterval(() => {
    const snap = document.getElementById("zmlK10SnapBtn");
    if(snap && !document.getElementById("zmlMicroBar")){
      const v = document.getElementById("upmVid");
      if(v && v.parentNode){
        const wrap = document.createElement("div");
        wrap.style.cssText = "overflow:hidden;border-radius:8px;margin-bottom:5px;border:1px solid #334155;";
        v.parentNode.insertBefore(wrap, v);
        wrap.appendChild(v);
        v.style.marginBottom = "0";
        v.style.border = "none";
      }
      const bar = document.createElement("div");
      bar.id = "zmlMicroBar";
      bar.style.cssText = "background:#020617;border:1px solid #334155;border-radius:7px;padding:6px;margin-top:5px;font-size:8.5px;color:#38bdf8;";
      bar.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
          <span id="zmlMicroLbl" style="font-weight:900;">🔬 Zoom: 1× • Scale: ~500 µm • Standard</span>
          <button type="button" onclick="window.zmlToggleMicroContrast()" style="background:#0284c7;color:#fff;border:none;border-radius:4px;padding:3px 6px;font-size:8px;font-weight:900;">Phase Contrast</button>
        </div>
        <input type="range" min="1" max="40" step="1" value="1" oninput="window.zmlSetMicroZoom(this.value)" style="width:100%;">`;
      snap.parentNode.insertBefore(bar, snap.nextSibling);
    }
  }, 500);
})();
