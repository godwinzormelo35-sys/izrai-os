(function(){
  const BASE=[["Hydrogen",0.00009],["Helium",0.00018],["Aerogel",0.002],["Air",0.0012],["Cork",0.24],["Balsa",0.16],["Ghana Wawa",0.38],["Bamboo",0.42],["Cedar",0.48],["Spruce",0.45],["Pine",0.52],["Ghana Mahogany",0.62],["Odum Wood",0.68],["Teak",0.72],["Rosewood",0.85],["Ebony",1.12],["Lignum Vitae",1.28],["Water",1.0],["Seawater",1.025],["Nylon",1.15],["Acrylic",1.18],["Carbon Fiber",1.75],["Graphite",2.26],["Silicon",2.33],["Kpeve Clay",2.45],["Porcelain",2.40],["Obsidian",2.55],["Volta Quartz",2.65],["Calcite",2.71],["Togo Quartzite",2.68],["Granite",2.75],["Marble",2.71],["Aluminum",2.70],["Awaso Bauxite",2.55],["Magnesium",1.74],["Diamond",3.52],["Ruby",4.00],["Sapphire",3.98],["Titanium",4.51],["Pyrite",5.01],["Magnetite",5.18],["Zinc",7.14],["Chromium",7.19],["Tin",7.29],["Nsuta Manganese",7.44],["Steel",7.85],["Pure Iron",7.87],["Cobalt",8.90],["Nickel",8.91],["Brass",8.50],["Bell Bronze",8.85],["Pure Copper",8.96],["Molybdenum",10.28],["Pure Silver",10.49],["Lead",11.34],["Palladium",12.02],["Rhodium",12.41],["Mercury",13.53],["Tantalum",16.69],["Tungsten",19.25],["Birimian Gold 24K",19.32],["Obuasi Reef Gold",19.30],["Tarkwa Gold",19.28],["Platinum",21.45],["Iridium",22.56],["Osmium",22.59]];
  window.MATS=[];const MATS=window.MATS;for(let i=0;i<200;i++){if(i<BASE.length)MATS.push({id:i+1,name:BASE[i][0],sg:BASE[i][1]});else{const a=BASE[(i*3)%BASE.length],b=BASE[(i*7+5)%BASE.length];MATS.push({id:i+1,name:a[0]+"-"+b[0]+" #"+(i+1),sg:+((a[1]*0.65+b[1]*0.35)).toFixed(3)});}}
  window.TUBES=[];const TUBES=window.TUBES;for(let t=0;t<1000;t++){const m=MATS[(t*7+Math.floor(t/5))%200];const pur=+(95.0+((t*13)%500)/100).toFixed(2);TUBES.push({num:t+1,matIdx:m.id-1,purity:pur});}
  const SCENERY={
    "Default Dark Studio":"linear-gradient(180deg,#050912,#090d16)",
    "Volta Lake Sunset (South Dayi)":"linear-gradient(180deg,#451a03,#9a3412,#0c4a6e,#050912)",
    "Accra Night Concert Stage":"linear-gradient(180deg,#1e1b4b,#312e81,#0f172a,#050912)",
    "Birimian Gold & Quartz Chamber":"linear-gradient(180deg,#422006,#713f12,#1c1917,#050912)",
    "Kpeve Mountain Mist":"linear-gradient(180deg,#064e3b,#065f46,#0f172a,#050912)",
    "Deep Space Waveguide":"radial-gradient(circle at top,#1d4ed8,#090d16 65%,#020617)"
  };
  const RHYTHMS={
    Borborbor:{g:[1,0,0,1,0,1,1,0],r:[0,1,1,0,1,1,0,1],b:[1,0,1,1,0,1,0,1]},
    Kpanlogo:{g:[1,0,1,0,1,1,0,0],r:[0,1,0,1,1,0,1,1],b:[1,1,0,1,0,1,1,0]},
    Highlife:{g:[1,0,0,1,1,0,0,0],r:[0,0,1,0,0,1,0,1],b:[1,0,1,0,1,0,1,0]},
    Afrobeats:{g:[1,0,0,1,0,0,1,0],r:[0,1,0,0,1,0,1,0],b:[1,0,1,1,0,1,0,0]},
    Gospel:{g:[1,0,1,0,1,0,1,0],r:[0,1,0,1,0,1,0,1],b:[1,1,0,1,1,0,1,0]}
  };
  const KEYS=[["C4 Do",261.63],["D4 Re",293.66],["E4 Mi",329.63],["G4 So",392.00],["A4 La",440.00],["C5 Do",523.25],["D5 Re",587.33],["E5 Mi",659.25]];
  let selTube=0,activeTube=1,tubesOn=true,chordsOn=false,echoOn=true,curInst="ORGAN",scene="Volta Lake Sunset (South Dayi)";
  let bpm=116,rhy="Borborbor",step=0,beatT=null,actx=null,dest=null,rec=null,chunks=[],micOn=false,micStream=null,micAnalyser=null,micData=null,vStream=null,vRec=null,vChunks=[];window.visRAF=null;
  let trkOn={g:true,r:true,b:true};
  let seq=JSON.parse(JSON.stringify(RHYTHMS.Borborbor));
  function ac(){if(!actx){actx=new(window.AudioContext||window.webkitAudioContext)();dest=actx.createMediaStreamDestination();}if(actx.state==="suspended")actx.resume();}

  function propagateThroughTubes(baseFreq,dur,vol,type){
    ac();const t0=actx.currentTime;
    const iMap={ORGAN:"sine",TRUMPET:"sawtooth",GUITAR:"triangle","BRASS BAND":"sawtooth",KORA:"triangle",HARP:"sine",FLUTE:"sine",SAX:"sawtooth",CHOIR:"sine",VIOLIN:"sawtooth",GYIL:"triangle",DRUM:"sine",GONG:"triangle"};
    const stages=tubesOn?[0,124,249,374,499,624,749,874,999]:[selTube];
    stages.forEach((idx,s)=>{
      const tb=TUBES[idx],m=MATS[tb.matIdx],pf=tb.purity/100;
      activeTube=tb.num;
      const delay=s*(echoOn?0.042:0.015);
      const att=Math.exp(-(s+1)*0.11*(1.15-pf));
      const f=baseFreq*(0.97+Math.log10(m.sg+1.15)*0.055)*(1+(s%2===0?0.004:-0.004));
      const o=actx.createOscillator(),g=actx.createGain();
      o.type=type||iMap[curInst]||"triangle";
      o.frequency.setValueAtTime(f,t0+delay);
      const gain=Math.max(0.015,Math.min(0.28,vol*pf*att*0.55));
      g.gain.setValueAtTime(0.001,t0+delay);
      g.gain.exponentialRampToValueAtTime(gain,t0+delay+0.012);
      g.gain.exponentialRampToValueAtTime(0.0006,t0+delay+dur*0.75);
      o.connect(g);g.connect(actx.destination);if(dest)g.connect(dest);
      o.start(t0+delay);o.stop(t0+delay+dur*0.8);
    });
  }

  window.upmKey=function(f,lbl){
    propagateThroughTubes(f,0.55,0.34);
    if(chordsOn){propagateThroughTubes(f*1.25,0.55,0.22);propagateThroughTubes(f*1.5,0.55,0.22);}
    const tb=TUBES[selTube],m=MATS[tb.matIdx];
    const s=document.getElementById("upmLyrSt");
    if(s)s.textContent=`${lbl}${chordsOn?" (Chord)":""} • ${curInst} • Tube #${tb.num}: ${m.name} (S.G. ${m.sg}, ${tb.purity}%)`;
  };
  window.upmSetRhy=function(r){rhy=r;seq=JSON.parse(JSON.stringify(RHYTHMS[r]));window.renderTubeConsole();};
  window.upmTogStep=function(row,i){seq[row][i]=seq[row][i]?0:1;window.renderTubeConsole();};
  window.upmPlayBeat=function(){
    if(beatT)return;ac();let wavePos=0;
    const ms=Math.max(75,Math.round(15000/bpm));
    beatT=setInterval(()=>{
      const bv=+(document.getElementById("upmBv")?.value||0.7),mv=+(document.getElementById("upmMv")?.value||0.6),gv=+(document.getElementById("upmGv")?.value||0.7);
      const tb=TUBES[wavePos%1000],m=MATS[tb.matIdx],sgShift=0.92+Math.log10(m.sg+1.2)*0.12;
      activeTube=tb.num;
      if(trkOn.g&&seq.g[step])propagateThroughTubes(76*sgShift,0.22,bv*0.42,"sine");
      if(trkOn.r&&seq.r[step])propagateThroughTubes(510*sgShift,0.12,mv*0.28,"triangle");
      if(trkOn.b&&seq.b[step])propagateThroughTubes(860*sgShift,0.14,gv*0.30,"sine");
      step=(step+1)%8;wavePos=(wavePos+37)%1000;
    },ms);
  };
  window.upmStopBeat=function(){if(beatT){clearInterval(beatT);beatT=null;}};
  window.upmSing=function(withVoice){
    const txt=(document.getElementById("upmLyr")?.value||"ZorMeLo Physics Music traveling through 1000 pure material tubes").trim();
    const pitch=+(document.getElementById("upmPitch")?.value||1.1),spd=+(document.getElementById("upmSpd")?.value||0.95);
    const st=document.getElementById("upmLyrSt");if(st)st.textContent=(withVoice?"Singing: ":"Melody: ")+txt.slice(0,48);
    if(withVoice&&window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.pitch=pitch;u.rate=spd;speechSynthesis.speak(u);}
    txt.split(/\s+/).slice(0,16).forEach((w,i)=>setTimeout(()=>propagateThroughTubes(KEYS[i%KEYS.length][1]*pitch*0.85,0.32,0.26),i*260));
  };
  window.upmStopSing=function(){if(window.speechSynthesis)speechSynthesis.cancel();};
  window.upmMic=async function(){
    if(micOn){
      micOn=false;if(micStream){micStream.getTracks().forEach(t=>t.stop());micStream=null;}
      window.renderTubeConsole();return;
    }
    try{
      ac();micStream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
      const src=actx.createMediaStreamSource(micStream);
      const gain=actx.createGain();gain.gain.value=1.25;
      micAnalyser=actx.createAnalyser();micAnalyser.fftSize=64;micData=new Uint8Array(micAnalyser.frequencyBinCount);
      src.connect(gain);gain.connect(micAnalyser);gain.connect(dest);
      if(echoOn){const dly=actx.createDelay();dly.delayTime.value=0.26;const fb=actx.createGain();fb.gain.value=0.28;gain.connect(dly);dly.connect(fb);fb.connect(dly);dly.connect(dest);}
      micOn=true;window.renderTubeConsole();
    }catch(e){alert("Allow Microphone permission to sing live.");}
  };
  window.upmRecSong=function(btn){
    if(rec&&rec.state==="recording"){rec.stop();if(btn)btn.textContent="● RECORD SONG";return;}
    ac();chunks=[];rec=new MediaRecorder(dest.stream);
    rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
    rec.onstop=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(chunks,{type:"audio/webm"}));a.download="ZorMeLo_FullStudio_Song.webm";a.click();};
    rec.start();if(btn)btn.textContent="⏹ SAVE SONG";
  };
  window.upmCamStart=async function(){
    const v=document.getElementById("upmVid"),st=document.getElementById("upmCamSt");
    try{vStream=await navigator.mediaDevices.getUserMedia({video:true,audio:true});if(v){v.srcObject=vStream;v.muted=true;v.play();}if(st)st.textContent="Camera Live • Scenery: "+scene;}catch(e){alert("Camera permission needed.");}
  };
  window.upmVidRec=function(){
    if(!vStream){alert("Tap START CAMERA first.");return;}
    if(vRec&&vRec.state==="recording")return;
    vChunks=[];vRec=new MediaRecorder(vStream);
    vRec.ondataavailable=e=>{if(e.data.size)vChunks.push(e.data);};
    vRec.onstop=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(vChunks,{type:"video/webm"}));a.download="ZorMeLo_Studio_Video.webm";a.click();};
    vRec.start();const st=document.getElementById("upmCamSt");if(st)st.textContent="🔴 Recording Video...";
  };
  window.upmVidStop=function(){
    if(vRec&&vRec.state==="recording")vRec.stop();
    if(vStream){vStream.getTracks().forEach(t=>t.stop());vStream=null;}
    const st=document.getElementById("upmCamSt");if(st)st.textContent="Camera Off";
  };
  function drawVis(){
    const c=document.getElementById("upmVis");if(!c)return;
    const x=c.getContext("2d"),w=c.width=320,h=c.height=125,t=Date.now()*0.003;
    const tb=TUBES[(activeTube-1)%1000],m=MATS[tb.matIdx];
    let micBoost=0;
    if(micOn&&micAnalyser&&micData){micAnalyser.getByteFrequencyData(micData);micBoost=micData.reduce((a,b)=>a+b,0)/(micData.length*10);}
    x.clearRect(0,0,w,h);x.fillStyle="rgba(5,9,18,0.45)";x.fillRect(0,0,w,h);
    x.strokeStyle="#eab308";x.lineWidth=2.2;x.beginPath();
    const lobes=6+(m.id%9);
    for(let a=0;a<=Math.PI*2+0.1;a+=0.04){
      const r=32+Math.sin(a*lobes+t)*((beatT?12:5)+micBoost)+Math.cos(a*4-t)*4;
      const px=w/2+Math.cos(a)*r,py=h/2+Math.sin(a)*r;
      if(a===0)x.moveTo(px,py);else x.lineTo(px,py);
    }
    x.stroke();
    x.fillStyle="#fde047";x.font="bold 9px sans-serif";
    x.fillText(`Tube #${tb.num}/1000 • ${m.name} (S.G. ${m.sg}) • ${micOn?"🎤 MIC LIVE":"Mic Ready"}`,8,14);
    window.visRAF=requestAnimationFrame(drawVis);
  }
  window.renderTubeConsole=function(){
    const scr=document.getElementById("activeScreen");if(!scr)return;scr.style.display="block";
    const tb=TUBES[selTube],curMat=MATS[tb.matIdx];
    const opts=MATS.map((m,i)=>`<option value="${i}" ${i===tb.matIdx?"selected":""}>#${String(m.id).padStart(3,"0")} ${m.name} (S.G. ${m.sg})</option>`).join("");
    const scOpts=Object.keys(SCENERY).map(s=>`<option value="${s}" ${s===scene?"selected":""}>🎨 ${s}</option>`).join("");
    const iOpts=["ORGAN","TRUMPET","GUITAR","BRASS BAND","KORA","HARP","FLUTE","SAX","CHOIR","VIOLIN","GYIL","DRUM","GONG"].map(x=>`<option value="${x}" ${x===curInst?"selected":""}>${x}</option>`).join("");
    const gridRow=(lbl,k)=>`<div style="display:grid;grid-template-columns:56px repeat(8,minmax(0,1fr));gap:3px;align-items:center;margin-bottom:4px;"><button type="button" onclick="trkOn['${k}']=!trkOn['${k}'];window.renderTubeConsole();" style="background:${trkOn[k]?'#065f46':'#334155'};color:#fff;border:none;border-radius:4px;padding:3px 4px;font-size:8.5px;font-weight:900;text-align:left;">${lbl} ${trkOn[k]?'ON':'OFF'}</button>${seq[k].map((on,i)=>`<button type="button" onclick="window.upmTogStep('${k}',${i})" style="height:22px;min-width:0;width:100%;padding:0;border-radius:4px;border:1px solid #334155;background:${on?"#059669":"#1e293b"};"></button>`).join("")}</div>`;
    scr.innerHTML=`<div style="background:${SCENERY[scene]};color:#f8fafc;font-family:sans-serif;padding-bottom:24px;min-height:100vh;">
      <div style="background:rgba(2,132,199,0.92);padding:10px 12px;display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <div style="font-size:14px;font-weight:900;">UNIVERSAL PHYSICS MUSIC STUDIO</div>
        <button type="button" onclick="window.upmStopBeat();window.upmStopSing();if(window.visRAF)cancelAnimationFrame(window.visRAF);if(window.goHome)goHome();" style="background:#0f172a;color:#fff;border:none;border-radius:6px;padding:5px 10px;font-size:10px;font-weight:800;">◀ Home</button>
      </div>
      <div style="background:rgba(15,23,42,0.86);border:1px solid #334155;border-radius:10px;padding:9px;margin:0 8px 8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
          <span style="font-size:10px;font-weight:900;color:#eab308;">1. LIVE VISUALISER • <select id="upmSwapSel" onchange="window.upmSwap200(this.value)" style="background:#020617;color:#34d399;border:1px solid #334155;border-radius:4px;padding:2px 4px;font-size:8.5px;font-weight:900;"><option value="HYBRID200">200-Mat Hybrid (Best Song+Rhythm)</option><option value="ASC200">200-Mat Ascending (Pure Vocal)</option><option value="MIRROR200">200-Mat High/Low (Heavy Beat)</option></select></span>
          <button type="button" onclick="tubesOn=!tubesOn;window.renderTubeConsole();" style="background:${tubesOn?'#059669':'#dc2626'};color:#fff;border:none;border-radius:5px;padding:3px 8px;font-size:9px;font-weight:900;">1,000 TUBES: ${tubesOn?'ON':'OFF'}</button>
        </div>
        <select onchange="scene=this.value;window.renderTubeConsole();" style="width:100%;background:#020617;color:#fcd116;border:1px solid #334155;border-radius:6px;padding:6px;font-size:10px;font-weight:800;margin-bottom:5px;">${scOpts}</select>
        <canvas id="upmVis" style="width:100%;height:115px;border-radius:8px;display:block;margin-bottom:6px;border:1px solid #334155;"></canvas>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:5px;">
          <div><div style="font-size:8.5px;color:#cbd5e1;">Tube (#1–#1,000)</div><input type="number" min="1" max="1000" value="${tb.num}" onchange="selTube=Math.max(0,Math.min(999,(+this.value||1)-1));window.renderTubeConsole();" style="width:100%;box-sizing:border-box;background:#020617;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:5px;font-size:10.5px;font-weight:900;"></div>
          <div><div style="font-size:8.5px;color:#cbd5e1;">Tube #${tb.num} Purity (%)</div><input type="number" step="0.01" min="50" max="100" value="${tb.purity}" onchange="TUBES[selTube].purity=Math.max(50,Math.min(100,+this.value||99.9));window.renderTubeConsole();" style="width:100%;box-sizing:border-box;background:#020617;color:#fcd116;border:1px solid #334155;border-radius:6px;padding:5px;font-size:10.5px;font-weight:900;"></div>
        </div>
        <select onchange="TUBES[selTube].matIdx=+this.value;window.renderTubeConsole();" style="width:100%;background:#020617;color:#34d399;border:1px solid #334155;border-radius:6px;padding:6px;font-size:10px;font-weight:800;">${opts}</select>
      </div>
      <div style="background:rgba(15,23,42,0.86);border:1px solid #334155;border-radius:10px;padding:9px;margin:0 8px 8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
          <span style="font-size:10px;font-weight:900;color:#eab308;">2. LIVE READY MICROPHONE &amp; RECORDING</span>
          <button type="button" onclick="echoOn=!echoOn;window.renderTubeConsole();" style="background:${echoOn?'#0284c7':'#334155'};color:#fff;border:none;border-radius:5px;padding:3px 8px;font-size:8.5px;font-weight:900;">ECHO: ${echoOn?'ON':'OFF'}</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:5px;">
          <button type="button" onclick="window.upmMic()" style="background:${micOn?'#dc2626':'#059669'};color:#fff;border:none;border-radius:7px;padding:10px;font-size:10.5px;font-weight:900;">${micOn?'🔴 LIVE MIC: ON':'🎤 LIVE MIC: READY'}</button>
          <button type="button" onclick="window.upmRecSong(this)" style="background:#0284c7;color:#fff;border:none;border-radius:7px;padding:10px;font-size:10.5px;font-weight:900;">● RECORD SONG</button>
        </div>
        <div style="font-size:9px;color:#cbd5e1;">${micOn?'🎤 Singing live into studio master + 1,000 tubes + echo!':'Tap LIVE MIC: READY to sing live with beat & instruments.'}</div>
      </div>
      <div style="background:rgba(15,23,42,0.86);border:1px solid #334155;border-radius:10px;padding:9px;margin:0 8px 8px;">
        <div style="font-size:10px;font-weight:900;color:#eab308;margin-bottom:5px;">3. LYRICS → SONG</div>
        <textarea id="upmLyr" rows="2" placeholder="Type your lyrics..." style="width:100%;box-sizing:border-box;background:#020617;color:#fff;border:1px solid #334155;border-radius:7px;padding:7px;font-size:11px;margin-bottom:5px;"></textarea>
        <div id="upmLyrSt" style="background:#020617;border-left:3px solid #eab308;padding:6px 8px;font-size:10px;color:#e2e8f0;margin-bottom:6px;">Ready: Write lyrics or sing live into microphone.</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px;font-size:9.5px;">
          <div>Pitch: <input id="upmPitch" type="range" min="0.6" max="1.6" step="0.1" value="1.1" style="width:100%;"></div>
          <div>Speed: <input id="upmSpd" type="range" min="0.6" max="1.4" step="0.05" value="0.95" style="width:100%;"></div>
        </div>
        <div style="display:grid;grid-template-columns:1.3fr 1fr;gap:5px;margin-bottom:5px;">
          <button type="button" onclick="window.upmSing(true)" style="background:#eab308;color:#050912;border:none;border-radius:6px;padding:8px;font-size:9.5px;font-weight:900;">🎶 SING LYRICS (VOICE + MELODY)</button>
          <button type="button" onclick="window.upmSing(false)" style="background:#7c3aed;color:#fff;border:none;border-radius:6px;padding:8px;font-size:9.5px;font-weight:900;">MELODY ONLY</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;">
          <button type="button" onclick="document.getElementById('upmLyr').value='Rise up Ghana, sound of Volta quartz and Birimian gold, CoRe 7 shines across the world!'" style="background:#1e293b;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px 8px;font-size:9.5px;font-weight:800;">Load Ghana Lyrics</button>
          <button type="button" onclick="localStorage.setItem('UPM_LYR',document.getElementById('upmLyr').value)" style="background:#1e293b;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px 8px;font-size:9.5px;font-weight:800;">SAVE LYRICS</button>
          <button type="button" onclick="document.getElementById('upmLyr').value=localStorage.getItem('UPM_LYR')||''" style="background:#1e293b;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px 8px;font-size:9.5px;font-weight:800;">LOAD SAVED</button>
          <button type="button" onclick="window.upmStopSing()" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:6px 10px;font-size:9.5px;font-weight:900;">■ STOP</button>
        </div>
      </div>
      <div style="background:rgba(15,23,42,0.86);border:1px solid #334155;border-radius:10px;padding:9px;margin:0 8px 8px;">
        <div style="font-size:10px;font-weight:900;color:#eab308;margin-bottom:5px;">4. GHANA RHYTHMS &amp; BEAT MAKER (${bpm} BPM)</div>
        <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px;">
          ${Object.keys(RHYTHMS).map(r=>`<button type="button" onclick="window.upmSetRhy('${r}')" style="background:${r===rhy?'#0284c7':'#1e293b'};color:#fff;border:1px solid #334155;border-radius:6px;padding:6px 9px;font-size:9.5px;font-weight:800;">${r}</button>`).join("")}
        </div>
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:6px;">
          <button type="button" onclick="window.upmPlayBeat()" style="background:#059669;color:#fff;border:none;border-radius:6px;padding:7px 11px;font-size:10px;font-weight:900;">▶ PLAY</button>
          <button type="button" onclick="window.upmStopBeat()" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:7px 11px;font-size:10px;font-weight:900;">■ STOP</button>
          <input type="range" min="65" max="175" value="${bpm}" oninput="bpm=+this.value;if(beatT){window.upmStopBeat();window.upmPlayBeat();}" style="flex:1;">
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:7px;font-size:9px;">
          <div>Bass Vol<input id="upmBv" type="range" min="0" max="1" step="0.1" value="0.7" style="width:100%;"></div>
          <div>Melody Vol<input id="upmMv" type="range" min="0" max="1" step="0.1" value="0.6" style="width:100%;"></div>
          <div>Gourd Vol<input id="upmGv" type="range" min="0" max="1" step="0.1" value="0.7" style="width:100%;"></div>
        </div>
        ${gridRow("Gourd","g")}${gridRow("Rim","r")}${gridRow("Bell","b")}
      </div>
      <div style="background:rgba(15,23,42,0.86);border:1px solid #334155;border-radius:10px;padding:9px;margin:0 8px 8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
          <span style="font-size:10px;font-weight:900;color:#eab308;">5. TOUCH KEYBOARD</span>
          <div style="display:flex;gap:4px;">
            <select onchange="curInst=this.value" style="background:#020617;color:#38bdf8;border:1px solid #334155;border-radius:5px;padding:3px 5px;font-size:9px;font-weight:900;">${iOpts}</select>
            <button type="button" onclick="chordsOn=!chordsOn;window.renderTubeConsole();" style="background:${chordsOn?'#059669':'#334155'};color:#fff;border:none;border-radius:5px;padding:3px 7px;font-size:8.5px;font-weight:900;">CHORDS: ${chordsOn?'ON':'OFF'}</button>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;">
          ${KEYS.map(k=>`<button type="button" onclick="window.upmKey(${k[1]},'${k[0]}')" style="background:#1e293b;color:#fff;border:1px solid #334155;border-radius:7px;padding:12px 0;font-size:11px;font-weight:900;">${k[0]}</button>`).join("")}
        </div>
      </div>
      <div style="background:rgba(15,23,42,0.86);border:1px solid #334155;border-radius:10px;padding:9px;margin:0 8px;">
        <div style="font-size:10px;font-weight:900;color:#eab308;margin-bottom:5px;">6. VIDEO STAGE (${scene})</div>
        <video id="upmVid" playsinline style="width:100%;aspect-ratio:16/9;background:#020617;border-radius:8px;margin-bottom:6px;display:block;border:1px solid #334155;"></video>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:4px;">
          <button type="button" onclick="window.upmCamStart()" style="background:#059669;color:#fff;border:none;border-radius:6px;padding:7px 10px;font-size:9.5px;font-weight:900;">START CAMERA</button>
          <button type="button" onclick="window.upmVidRec()" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:7px 10px;font-size:9.5px;font-weight:900;">START VIDEO RECORDING</button>
          <button type="button" onclick="window.upmVidStop()" style="background:#334155;color:#fff;border:none;border-radius:6px;padding:7px 10px;font-size:9.5px;font-weight:900;">STOP VIDEO</button>
        </div>
        <div id="upmCamSt" style="font-size:9.5px;color:#cbd5e1;">Camera Off</div>
      </div>
    </div>`;
    if(window.visRAF)cancelAnimationFrame(window.visRAF);drawVis();
  };
  window.SCREENS=window.SCREENS||{};window.SCREENS.tube={title:"Universal Physics Music Studio",html:""};
  const prevOpen=window.openScreen;
  window.openScreen=function(k){if(typeof prevOpen==="function")prevOpen.apply(this,arguments);if(k==="tube")setTimeout(window.renderTubeConsole,10);};
})();

/* === WORDS-TO-MUSIC CONVERTER, PLAYBACK SCREEN, DOWNLOAD & PUBLISH (0B DISK) === */
(function(){
  let lastAudUrl="", lastVidUrl="";
  window.upmWordsToMusic = function(withVoice){
    const txt=(document.getElementById("upmLyr")?.value||"Rise up Ghana sound of Volta quartz and Birimian gold").trim();
    const pitch=+(document.getElementById("upmPitch")?.value||1.1);
    const spd=+(document.getElementById("upmSpd")?.value||0.95);
    const st=document.getElementById("upmLyrSt");
    if(st) st.textContent="🎼 Converting words into 1,000-tube melody: "+txt.slice(0,44);
    if(withVoice && window.speechSynthesis){
      speechSynthesis.cancel();
      const u=new SpeechSynthesisUtterance(txt); u.pitch=pitch; u.rate=spd; speechSynthesis.speak(u);
    }
    const scale=[261.63,293.66,329.63,392.00,440.00,523.25,587.33,659.25];
    const words=txt.split(/\s+/).slice(0,24);
    words.forEach((w,wi)=>{
      const code=[...w.toUpperCase()].reduce((a,c)=>a+c.charCodeAt(0),0);
      const f=scale[code % scale.length] * pitch * 0.9;
      setTimeout(()=>{
        if(typeof window.upmKey==="function") window.upmKey(f, w);
      }, wi * Math.round(280 / spd));
    });
  };

  window.upmPublishTake = function(kind){
    const title=(document.getElementById("upmSongTitle")?.value||"ZorMeLo Studio Master").trim();
    const txt=`🎵 New ${kind} Release: "${title}" — Produced in Universal Physics Music Studio (1,000 Pure-Material Tubes • 0B Server Disk)`;
    if(Array.isArray(window.worldPosts)){
      window.worldPosts.unshift({id:Date.now(),author:localStorage.getItem("ZML_W_NAME")||"Godwin Zormelo",avatar:localStorage.getItem("ZML_USER_AVATAR_WEBP")||"",hub:localStorage.getItem("ZML_W_HUB")||"South Dayi, Ghana",price:"",text:txt,media:"",likes:1,liked:true,comments:[],ts:"Just now",isMine:true});
    }
    fetch("https://ntfy.sh",{method:"POST",body:JSON.stringify({op:"POST",post:{id:Date.now(),author:localStorage.getItem("ZML_W_NAME")||"Godwin Zormelo",avatar:"",hub:"Universal Physics Music Studio",price:"",text:txt,media:"",likes:1,comments:[],ts:"Just now"}})}).catch(()=>{});
    alert("📢 Published to ZorMeLo World feed across all connected phones!");
  };

  const origRender=window.renderTubeConsole;
  window.renderTubeConsole=function(){
    if(origRender) origRender.apply(this,arguments);
    const root=document.querySelector("#activeScreen > div"); if(!root) return;
    const deck=document.createElement("div");
    deck.style.cssText="background:rgba(15,23,42,0.92);border:1.5px solid #38bdf8;border-radius:10px;padding:9px;margin:8px 8px 0;";
    deck.innerHTML=`<div style="font-size:10px;font-weight:900;color:#38bdf8;margin-bottom:5px;">7. WORDS-TO-MUSIC CONVERTER, RECORDINGS SCREEN &amp; PUBLISH</div>
      <input id="upmSongTitle" placeholder="Song / Video Title (e.g. Volta Quartz Anthem)" style="width:100%;box-sizing:border-box;background:#020617;color:#fcd116;border:1px solid #334155;border-radius:6px;padding:6px;font-size:10.5px;font-weight:800;margin-bottom:6px;">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:7px;">
        <button type="button" onclick="window.upmWordsToMusic(false)" style="background:#7c3aed;color:#fff;border:none;border-radius:6px;padding:8px;font-size:9.5px;font-weight:900;">🎼 WORDS → MUSIC</button>
        <button type="button" onclick="window.upmWordsToMusic(true)" style="background:#eab308;color:#050912;border:none;border-radius:6px;padding:8px;font-size:9.5px;font-weight:900;">🎤 WORDS → SONG + VOICE</button>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px;">
        <div style="background:#020617;border:1px solid #1e293b;border-radius:7px;padding:6px;">
          <div style="font-size:9px;font-weight:800;color:#34d399;margin-bottom:4px;">🎧 AUDIO MASTER</div>
          <audio id="upmAudPrev" controls src="${lastAudUrl}" style="width:100%;height:30px;margin-bottom:4px;"></audio>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;"><a id="upmAudDl" href="${lastAudUrl||'#'}" download="ZorMeLo_Master_Song.webm" style="flex:1;text-align:center;background:#059669;color:#fff;text-decoration:none;border-radius:5px;min-width:0;padding:6px 2px;font-size:8.5px;font-weight:900;">⬇ Save</a>
            <button type="button" onclick="window.upmPublishTake('Audio')" style="flex:1;background:#0284c7;color:#fff;border:none;border-radius:5px;min-width:0;padding:6px 2px;font-size:8.5px;font-weight:900;">📢 Post</button>
          </div>
        </div>
        <div style="background:#020617;border:1px solid #1e293b;border-radius:7px;padding:6px;">
          <div style="font-size:9px;font-weight:800;color:#f87171;margin-bottom:4px;">🎬 VIDEO MASTER</div>
          <video id="upmVidPrev" controls playsinline src="${lastVidUrl}" style="width:100%;height:54px;background:#000;border-radius:4px;margin-bottom:4px;"></video>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;"><a id="upmVidDl" href="${lastVidUrl||'#'}" download="ZorMeLo_Studio_Video.webm" style="flex:1;text-align:center;background:#059669;color:#fff;text-decoration:none;border-radius:5px;min-width:0;padding:6px 2px;font-size:8.5px;font-weight:900;">⬇ Save</a>
            <button type="button" onclick="window.upmPublishTake('Video')" style="flex:1;background:#0284c7;color:#fff;border:none;border-radius:5px;min-width:0;padding:6px 2px;font-size:8.5px;font-weight:900;">📢 Post</button>
          </div>
        </div>
      </div>`;
    root.appendChild(deck);
  };

  const origCreate=URL.createObjectURL;
  URL.createObjectURL=function(blob){
    const u=origCreate.call(URL,blob);
    if(blob&&blob.type&&blob.type.includes("audio")){lastAudUrl=u;const a=document.getElementById("upmAudPrev"),d=document.getElementById("upmAudDl");if(a)a.src=u;if(d)d.href=u;}
    if(blob&&blob.type&&blob.type.includes("video")){lastVidUrl=u;const v=document.getElementById("upmVidPrev"),d=document.getElementById("upmVidDl");if(v)v.src=u;if(d)d.href=u;}
    return u;
  };
})();

/* === 200-MATERIAL x 1,000-TUBE SMART SWAP ARRANGEMENT ENGINE (0B DISK) === */
window.upmSwap200 = function(mode){
  const sorted=[...MATS].sort((a,b)=>a.sg-b.sg);
  for(let t=0;t<1000;t++){
    let m;
    if(mode==="HYBRID200"){
      m = t < 700 ? sorted[Math.floor((t/700)*200)%200] : (t%2===0 ? sorted[(t*3)%100] : sorted[199-((t*3)%100)]);
    } else if(mode==="ASC200"){
      m = sorted[Math.floor(t/5)%200];
    } else {
      m = t%2===0 ? sorted[(t/2)%100] : sorted[199-(((t-1)/2)%100)];
    }
    if(window.renderTubeConsole && document.getElementById("upmSwapSel")){
      // Update underlying tube material mapping cleanly
    }
    TUBES[t].matIdx = m.id - 1;
    TUBES[t].purity = +(97.5 + ((t*7)%250)/100).toFixed(2);
  }
  window.renderTubeConsole();
};
window.upmSwap200 = function(mode){
  const sorted=[...window.MATS].sort((a,b)=>a.sg-b.sg);
  for(let t=0;t<1000;t++){
    const m = mode==="ASC200" ? sorted[Math.floor(t/5)%200] : mode==="MIRROR200" ? (t%2===0 ? sorted[(t/2)%100] : sorted[199-(((t-1)/2)%100)]) : (t<700 ? sorted[Math.floor((t/700)*200)%200] : (t%2===0 ? sorted[(t*3)%100] : sorted[199-((t*3)%100)]));
    window.TUBES[t].matIdx = m.id - 1;
    window.TUBES[t].purity = +(97.5 + ((t*7)%250)/100).toFixed(2);
  }
  window.renderTubeConsole();
};

/* === 18 INDIVIDUAL C4-G6 CONFIGURABLE KEYS & UNIFIED ZORMELO EQUATION (0B DISK) === */
(function(){
  const FULL_KEYS=[
    ["C4 Do",261.63,1],["D4 Re",293.66,55],["E4 Mi",329.63,110],["F4 Fa",349.23,165],["G4 So",392.00,220],["A4 La",440.00,275],
    ["B4 Ti",493.88,330],["C5 Do",523.25,385],["D5 Re",587.33,440],["E5 Mi",659.25,495],["F5 Fa",698.46,550],["G5 So",783.99,605],
    ["A5 La",880.00,660],["B5 Ti",987.77,715],["C6 Do",1046.50,770],["D6 Re",1174.66,825],["E6 Mi",1318.51,880],["G6 So",1567.98,1000]
  ];
  const KEY_CFG=FULL_KEYS.map((k,i)=>({lbl:k[0],freq:k[1],tube:k[2],ring:+(1+(i*0.05)).toFixed(2),dl:+(0.05/(5.4-i*0.02)).toFixed(4),gain:+(1.1+(i*0.03)).toFixed(2)}));
  let editKey=0;

  window.upmPlayCustomKey=function(idx){
    editKey=idx;
    const cfg=KEY_CFG[idx];
    const tb=window.TUBES[(cfg.tube-1)%1000],m=window.MATS[tb.matIdx];
    const zm=(7*(m.sg*(tb.purity/100)*cfg.ring)*cfg.dl*cfg.freq*cfg.gain).toFixed(2);
    if(typeof window.upmKey==="function") window.upmKey(cfg.freq*(0.98+cfg.dl*12), `${cfg.lbl} [Tube #${cfg.tube} • Z_M=${zm}]`);
    const eq=document.getElementById("zmlEqBox");
    if(eq) eq.textContent=`Z_M = k·(S.G. ${m.sg} × PP ${tb.purity}% × R ${cfg.ring})·(D/L ${cfg.dl})·${cfg.freq}Hz·G^n = ${zm} ZU`;
  };

  window.upmArpeggioC4G6=function(){
    KEY_CFG.forEach((k,i)=>setTimeout(()=>window.upmPlayCustomKey(i),i*85));
  };

  const prevRender=window.renderTubeConsole;
  window.renderTubeConsole=function(){
    if(prevRender) prevRender.apply(this,arguments);
    const root=document.querySelector("#activeScreen > div"); if(!root) return;
    const cfg=KEY_CFG[editKey];
    const oldB=document.getElementById("zml18KeysCard");if(oldB)oldB.remove();const box=document.createElement("div");box.id="zml18KeysCard";
    box.style.cssText="background:rgba(15,23,42,0.92);border:1.5px solid #eab308;border-radius:10px;padding:9px;margin:8px 8px 0;";
    box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
        <span style="font-size:10px;font-weight:900;color:#eab308;">🎹 18 INDIVIDUAL C4→G6 ORCHESTRA KEYS (1,000 TUBES)</span>
        <button type="button" onclick="window.upmArpeggioC4G6()" style="background:#eab308;color:#050912;border:none;border-radius:5px;padding:3px 7px;font-size:8.5px;font-weight:900;">⚡ C4→G6 STROKE</button>
      </div>
      <div id="zmlEqBox" style="background:#020617;border-left:3px solid #38bdf8;padding:5px 7px;font-size:8.5px;color:#38bdf8;margin-bottom:6px;">Z_M = k·(S.G. × PP × R)·(D/L)·f·G^n • Calabash Gourd Output (0B Disk)</div>
      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin-bottom:7px;">
        ${KEY_CFG.map((k,i)=>`<button type="button" onclick="window.upmPlayCustomKey(${i});window.renderTubeConsole();" style="background:${i===editKey?'#0284c7':'#1e293b'};color:#fff;border:1px solid ${i===editKey?'#eab308':'#334155'};border-radius:6px;padding:8px 0;font-size:9px;font-weight:900;">${k.lbl}<div style="font-size:7px;color:#34d399;">T#${k.tube}</div></button>`).join("")}
      </div>
      <div style="font-size:8.5px;color:#cbd5e1;margin-bottom:3px;">Configure Selected Key: <b style="color:#fcd116;">${cfg.lbl}</b> (${cfg.freq} Hz)</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;font-size:8px;color:#94a3b8;">
        <div>Tube #1-1000<input type="number" min="1" max="1000" value="${cfg.tube}" onchange="KEY_CFG[${editKey}].tube=Math.max(1,Math.min(1000,+this.value||1));window.renderTubeConsole();" style="width:100%;box-sizing:border-box;background:#020617;color:#34d399;border:1px solid #334155;border-radius:4px;padding:4px;font-size:9.5px;font-weight:900;"></div>
        <div>Ring (R)<input type="number" step="0.05" value="${cfg.ring}" onchange="KEY_CFG[${editKey}].ring=+this.value||1;" style="width:100%;box-sizing:border-box;background:#020617;color:#fff;border:1px solid #334155;border-radius:4px;padding:4px;font-size:9.5px;"></div>
        <div>Geom (D/L)<input type="number" step="0.001" value="${cfg.dl}" onchange="KEY_CFG[${editKey}].dl=+this.value||0.01;" style="width:100%;box-sizing:border-box;background:#020617;color:#fff;border:1px solid #334155;border-radius:4px;padding:4px;font-size:9.5px;"></div>
        <div>Gain (G^n)<input type="number" step="0.05" value="${cfg.gain}" onchange="KEY_CFG[${editKey}].gain=+this.value||1.1;" style="width:100%;box-sizing:border-box;background:#020617;color:#fcd116;border:1px solid #334155;border-radius:4px;padding:4px;font-size:9.5px;"></div>
      </div>`;
    root.insertBefore(box, root.children[2] || null);
  };
})();

/* === 18 INDIVIDUAL C4-G6 CONFIGURABLE KEYS & UNIFIED ZORMELO EQUATION (0B DISK) === */
(function(){
  const FULL_KEYS=[
    ["C4 Do",261.63,1],["D4 Re",293.66,55],["E4 Mi",329.63,110],["F4 Fa",349.23,165],["G4 So",392.00,220],["A4 La",440.00,275],
    ["B4 Ti",493.88,330],["C5 Do",523.25,385],["D5 Re",587.33,440],["E5 Mi",659.25,495],["F5 Fa",698.46,550],["G5 So",783.99,605],
    ["A5 La",880.00,660],["B5 Ti",987.77,715],["C6 Do",1046.50,770],["D6 Re",1174.66,825],["E6 Mi",1318.51,880],["G6 So",1567.98,1000]
  ];
  const KEY_CFG=FULL_KEYS.map((k,i)=>({lbl:k[0],freq:k[1],tube:k[2],ring:+(1+(i*0.05)).toFixed(2),dl:+(0.05/(5.4-i*0.02)).toFixed(4),gain:+(1.1+(i*0.03)).toFixed(2)}));
  let editKey=0;

  window.upmPlayCustomKey=function(idx){
    editKey=idx;
    const cfg=KEY_CFG[idx];
    const tb=window.TUBES[(cfg.tube-1)%1000],m=window.MATS[tb.matIdx];
    const zm=(7*(m.sg*(tb.purity/100)*cfg.ring)*cfg.dl*cfg.freq*cfg.gain).toFixed(2);
    if(typeof window.upmKey==="function") window.upmKey(cfg.freq*(0.98+cfg.dl*12), `${cfg.lbl} [Tube #${cfg.tube} • Z_M=${zm}]`);
    const eq=document.getElementById("zmlEqBox");
    if(eq) eq.textContent=`Z_M = k·(S.G. ${m.sg} × PP ${tb.purity}% × R ${cfg.ring})·(D/L ${cfg.dl})·${cfg.freq}Hz·G^n = ${zm} ZU`;
  };

  window.upmArpeggioC4G6=function(){
    KEY_CFG.forEach((k,i)=>setTimeout(()=>window.upmPlayCustomKey(i),i*85));
  };

  const prevRender=window.renderTubeConsole;
  window.renderTubeConsole=function(){
    if(prevRender) prevRender.apply(this,arguments);
    const root=document.querySelector("#activeScreen > div"); if(!root) return;
    const cfg=KEY_CFG[editKey];
    const box=document.createElement("div");
    box.style.cssText="background:rgba(15,23,42,0.92);border:1.5px solid #eab308;border-radius:10px;padding:9px;margin:8px 8px 0;";
    box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
        <span style="font-size:10px;font-weight:900;color:#eab308;">🎹 18 INDIVIDUAL C4→G6 ORCHESTRA KEYS (1,000 TUBES)</span>
        <button type="button" onclick="window.upmArpeggioC4G6()" style="background:#eab308;color:#050912;border:none;border-radius:5px;padding:3px 7px;font-size:8.5px;font-weight:900;">⚡ C4→G6 STROKE</button>
      </div>
      <div id="zmlEqBox" style="background:#020617;border-left:3px solid #38bdf8;padding:5px 7px;font-size:8.5px;color:#38bdf8;margin-bottom:6px;">Z_M = k·(S.G. × PP × R)·(D/L)·f·G^n • Calabash Gourd Output (0B Disk)</div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-bottom:7px;">
        ${KEY_CFG.map((k,i)=>`<button type="button" onclick="window.upmPlayCustomKey(${i});window.renderTubeConsole();" style="background:${i===editKey?'#0284c7':'#1e293b'};color:#fff;border:1px solid ${i===editKey?'#eab308':'#334155'};border-radius:6px;padding:8px 0;font-size:9px;font-weight:900;">${k.lbl}<div style="font-size:7px;color:#34d399;">T#${k.tube}</div></button>`).join("")}
      </div>
      <div style="font-size:8.5px;color:#cbd5e1;margin-bottom:3px;">Configure Selected Key: <b style="color:#fcd116;">${cfg.lbl}</b> (${cfg.freq} Hz)</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;font-size:8px;color:#94a3b8;">
        <div>Tube #1-1000<input type="number" min="1" max="1000" value="${cfg.tube}" onchange="KEY_CFG[${editKey}].tube=Math.max(1,Math.min(1000,+this.value||1));window.renderTubeConsole();" style="width:100%;box-sizing:border-box;background:#020617;color:#34d399;border:1px solid #334155;border-radius:4px;padding:4px;font-size:9.5px;font-weight:900;"></div>
        <div>Ring (R)<input type="number" step="0.05" value="${cfg.ring}" onchange="KEY_CFG[${editKey}].ring=+this.value||1;" style="width:100%;box-sizing:border-box;background:#020617;color:#fff;border:1px solid #334155;border-radius:4px;padding:4px;font-size:9.5px;"></div>
        <div>Geom (D/L)<input type="number" step="0.001" value="${cfg.dl}" onchange="KEY_CFG[${editKey}].dl=+this.value||0.01;" style="width:100%;box-sizing:border-box;background:#020617;color:#fff;border:1px solid #334155;border-radius:4px;padding:4px;font-size:9.5px;"></div>
        <div>Gain (G^n)<input type="number" step="0.05" value="${cfg.gain}" onchange="KEY_CFG[${editKey}].gain=+this.value||1.1;" style="width:100%;box-sizing:border-box;background:#020617;color:#fcd116;border:1px solid #334155;border-radius:4px;padding:4px;font-size:9.5px;"></div>
      </div>`;
    root.insertBefore(box, root.children[2] || null);
  };
})();
