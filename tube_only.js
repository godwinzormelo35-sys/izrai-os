(function(){
  const BASE=[["Hydrogen",0.00009],["Helium",0.00018],["Aerogel",0.002],["Air",0.0012],["Cork",0.24],["Balsa",0.16],["Ghana Wawa",0.38],["Bamboo",0.42],["Cedar",0.48],["Spruce",0.45],["Pine",0.52],["Ghana Mahogany",0.62],["Odum Wood",0.68],["Teak",0.72],["Rosewood",0.85],["Ebony",1.12],["Lignum Vitae",1.28],["Water",1.0],["Seawater",1.025],["Nylon",1.15],["Acrylic",1.18],["Carbon Fiber",1.75],["Graphite",2.26],["Silicon",2.33],["Kpeve Clay",2.45],["Porcelain",2.40],["Obsidian",2.55],["Volta Quartz",2.65],["Calcite",2.71],["Togo Quartzite",2.68],["Granite",2.75],["Marble",2.71],["Aluminum",2.70],["Awaso Bauxite",2.55],["Magnesium",1.74],["Diamond",3.52],["Ruby",4.00],["Sapphire",3.98],["Titanium",4.51],["Pyrite",5.01],["Magnetite",5.18],["Zinc",7.14],["Chromium",7.19],["Tin",7.29],["Nsuta Manganese",7.44],["Steel",7.85],["Pure Iron",7.87],["Cobalt",8.90],["Nickel",8.91],["Brass",8.50],["Bell Bronze",8.85],["Pure Copper",8.96],["Molybdenum",10.28],["Pure Silver",10.49],["Lead",11.34],["Palladium",12.02],["Rhodium",12.41],["Mercury",13.53],["Tantalum",16.69],["Tungsten",19.25],["Birimian Gold 24K",19.32],["Obuasi Reef Gold",19.30],["Tarkwa Gold",19.28],["Platinum",21.45],["Iridium",22.56],["Osmium",22.59]];
  const MATS=[];for(let i=0;i<200;i++){if(i<BASE.length)MATS.push({id:i+1,name:BASE[i][0],sg:BASE[i][1]});else{const a=BASE[(i*3)%BASE.length],b=BASE[(i*7+5)%BASE.length];MATS.push({id:i+1,name:a[0]+"-"+b[0]+" #"+(i+1),sg:+((a[1]*0.65+b[1]*0.35)).toFixed(3)});}}
  const TUBES=[];for(let t=0;t<1000;t++){const m=MATS[(t*7+Math.floor(t/5))%200];const pur=+(95.0+((t*13)%500)/100).toFixed(2);TUBES.push({num:t+1,matIdx:m.id-1,purity:pur,on:true});}
  const RHYTHMS={
    Borborbor:{g:[1,0,0,1,0,1,1,0],r:[0,1,1,0,1,1,0,1],b:[1,0,1,1,0,1,0,1]},
    Kpanlogo:{g:[1,0,1,0,1,1,0,0],r:[0,1,0,1,1,0,1,1],b:[1,1,0,1,0,1,1,0]},
    Highlife:{g:[1,0,0,1,1,0,0,0],r:[0,0,1,0,0,1,0,1],b:[1,0,1,0,1,0,1,0]},
    Afrobeats:{g:[1,0,0,1,0,0,1,0],r:[0,1,0,0,1,0,1,0],b:[1,0,1,1,0,1,0,0]},
    Gospel:{g:[1,0,1,0,1,0,1,0],r:[0,1,0,1,0,1,0,1],b:[1,1,0,1,1,0,1,0]}
  };
  const KEYS=[["C4 Do",261.63],["D4 Re",293.66],["E4 Mi",329.63],["G4 So",392.00],["A4 La",440.00],["C5 Do",523.25],["D5 Re",587.33],["E5 Mi",659.25]];
  let selTube=0,activeTube=1,tubesOn=true,curInst="ORGAN",rhy="Borborbor",step=0,beatT=null,actx=null,dest=null,rec=null,chunks=[],micOn=false,vStream=null,vRec=null,vChunks=[],visRAF=null;
  let seq=JSON.parse(JSON.stringify(RHYTHMS.Borborbor));
  function ac(){if(!actx){actx=new(window.AudioContext||window.webkitAudioContext)();dest=actx.createMediaStreamDestination();}if(actx.state==="suspended")actx.resume();}

  function propagateThroughTubes(baseFreq,dur,vol,type){
    ac();const t0=actx.currentTime;
    const stages=tubesOn?[0,124,249,374,499,624,749,874,999]:[selTube];
    stages.forEach((idx,s)=>{
      const tb=TUBES[idx],m=MATS[tb.matIdx],pf=tb.purity/100;
      activeTube=tb.num;
      const delay=s*0.042;
      const att=Math.exp(-(s+1)*0.11*(1.15-pf));
      const f=baseFreq*(0.97+Math.log10(m.sg+1.15)*0.055)*(1+(s%2===0?0.004:-0.004));
      const o=actx.createOscillator(),g=actx.createGain();
      const iMap={ORGAN:"sine",TRUMPET:"sawtooth",GUITAR:"triangle","BRASS BAND":"sawtooth",KORA:"triangle",HARP:"sine",FLUTE:"sine",SAX:"sawtooth",CHOIR:"sine",VIOLIN:"sawtooth",GYIL:"triangle",DRUM:"sine",GONG:"triangle"};o.type=type||iMap[curInst]||"triangle";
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
    const tb=TUBES[selTube],m=MATS[tb.matIdx];
    const s=document.getElementById("upmLyrSt");
    if(s)s.textContent=`${lbl} traveled Tube #1→#1000 • Inspected Tube #${tb.num}: ${m.name} (S.G. ${m.sg}, Purity ${tb.purity}%)`;
  };
  window.upmSetRhy=function(r){rhy=r;seq=JSON.parse(JSON.stringify(RHYTHMS[r]));window.renderTubeConsole();};
  window.upmTogStep=function(row,i){seq[row][i]=seq[row][i]?0:1;window.renderTubeConsole();};
  window.upmPlayBeat=function(){
    if(beatT)return;ac();let wavePos=0;
    beatT=setInterval(()=>{
      const bv=+(document.getElementById("upmBv")?.value||0.7),mv=+(document.getElementById("upmMv")?.value||0.6),gv=+(document.getElementById("upmGv")?.value||0.7);
      const tb=TUBES[wavePos%1000],m=MATS[tb.matIdx],sgShift=0.92+Math.log10(m.sg+1.2)*0.12;
      activeTube=tb.num;
      if(seq.g[step])propagateThroughTubes(76*sgShift,0.22,bv*0.42,"sine");
      if(seq.r[step])propagateThroughTubes(510*sgShift,0.12,mv*0.28,"triangle");
      if(seq.b[step])propagateThroughTubes(860*sgShift,0.14,gv*0.30,"sine");
      step=(step+1)%8;wavePos=(wavePos+37)%1000;
    },145);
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
  window.upmMic=async function(btn){
    if(micOn){micOn=false;if(btn)btn.textContent="🎤 MIC VOCALS";return;}
    try{ac();const s=await navigator.mediaDevices.getUserMedia({audio:true});actx.createMediaStreamSource(s).connect(dest);micOn=true;if(btn)btn.textContent="🟢 MIC LIVE";}catch(e){alert("Mic permission needed.");}
  };
  window.upmRecSong=function(btn){
    if(rec&&rec.state==="recording"){rec.stop();if(btn)btn.textContent="● RECORD SONG";return;}
    ac();chunks=[];rec=new MediaRecorder(dest.stream);
    rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
    rec.onstop=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(chunks,{type:"audio/webm"}));a.download="ZorMeLo_1000Tubes_Song.webm";a.click();};
    rec.start();if(btn)btn.textContent="⏹ SAVE SONG";
  };
  window.upmCamStart=async function(){
    const v=document.getElementById("upmVid"),st=document.getElementById("upmCamSt");
    try{vStream=await navigator.mediaDevices.getUserMedia({video:true,audio:true});if(v){v.srcObject=vStream;v.muted=true;v.play();}if(st)st.textContent="Camera Live (0B Server Disk)";}catch(e){alert("Camera permission needed.");}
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
    x.fillStyle="#090d16";x.fillRect(0,0,w,h);x.strokeStyle="#eab308";x.lineWidth=2.1;x.beginPath();
    const lobes=6+(m.id%9);
    for(let a=0;a<=Math.PI*2+0.1;a+=0.04){
      const r=32+Math.sin(a*lobes+t)*(beatT?14:7)+Math.cos(a*4-t)*4;
      const px=w/2+Math.cos(a)*r,py=h/2+Math.sin(a)*r;
      if(a===0)x.moveTo(px,py);else x.lineTo(px,py);
    }
    x.stroke();
    x.fillStyle="#38bdf8";x.font="bold 9px sans-serif";
    x.fillText(`Wave @ Tube #${tb.num}/1000 • ${m.name} (S.G. ${m.sg} • ${tb.purity}%)`,8,14);
    visRAF=requestAnimationFrame(drawVis);
  }
  window.renderTubeConsole=function(){
    const scr=document.getElementById("activeScreen");if(!scr)return;scr.style.display="block";
    const tb=TUBES[selTube],curMat=MATS[tb.matIdx];
    const opts=MATS.map((m,i)=>`<option value="${i}" ${i===tb.matIdx?"selected":""}>#${String(m.id).padStart(3,"0")} ${m.name} (S.G. ${m.sg})</option>`).join("");
    const gridRow=(lbl,k)=>`<div style="display:grid;grid-template-columns:76px repeat(8,1fr);gap:3px;align-items:center;margin-bottom:4px;"><span style="font-size:9.5px;color:#cbd5e1;">${lbl}</span>${seq[k].map((on,i)=>`<button type="button" onclick="window.upmTogStep('${k}',${i})" style="height:22px;border-radius:4px;border:1px solid #334155;background:${on?"#059669":"#1e293b"};"></button>`).join("")}</div>`;
    scr.innerHTML=`<div style="background:#050912;color:#f8fafc;font-family:sans-serif;padding-bottom:24px;">
      <div style="background:#0284c7;padding:10px 12px;display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <div style="font-size:15px;font-weight:900;letter-spacing:0.3px;">UNIVERSAL PHYSICS MUSIC</div>
        <button type="button" onclick="window.upmStopBeat();window.upmStopSing();if(visRAF)cancelAnimationFrame(visRAF);if(window.goHome)goHome();" style="background:#0f172a;color:#fff;border:none;border-radius:6px;padding:5px 10px;font-size:10px;font-weight:800;">◀ Home</button>
      </div>
      <div style="background:#0f172a;border:1px solid #1e293b;border-radius:10px;padding:9px;margin:0 8px 8px;">
        <div style="font-size:10px;font-weight:900;color:#eab308;margin-bottom:5px;">1. LIVE VISUALISER <button type="button" onclick="tubesOn=!tubesOn;window.renderTubeConsole();" style="float:right;background:${tubesOn?'#059669':'#dc2626'};color:#fff;border:none;border-radius:5px;padding:2px 8px;font-size:9px;font-weight:900;">1,000 TUBES: ${tubesOn?'ON':'OFF'}</button></div>
        <canvas id="upmVis" style="width:100%;height:120px;border-radius:8px;display:block;margin-bottom:6px;"></canvas>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:5px;">
          <div><div style="font-size:8.5px;color:#94a3b8;">Select Tube (#1–#1,000)</div><input type="number" min="1" max="1000" value="${tb.num}" onchange="selTube=Math.max(0,Math.min(999,(+this.value||1)-1));window.renderTubeConsole();" style="width:100%;box-sizing:border-box;background:#020617;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:5px;font-size:10.5px;font-weight:900;"></div>
          <div><div style="font-size:8.5px;color:#94a3b8;">Tube #${tb.num} Purity (%)</div><input type="number" step="0.01" min="50" max="100" value="${tb.purity}" onchange="TUBES[selTube].purity=Math.max(50,Math.min(100,+this.value||99.9));window.renderTubeConsole();" style="width:100%;box-sizing:border-box;background:#020617;color:#fcd116;border:1px solid #334155;border-radius:6px;padding:5px;font-size:10.5px;font-weight:900;"></div>
        </div>
        <div style="font-size:8.5px;color:#94a3b8;margin-bottom:2px;">Pure Material Inside Tube #${tb.num} (S.G. ${curMat.sg})</div>
        <select onchange="TUBES[selTube].matIdx=+this.value;window.renderTubeConsole();" style="width:100%;background:#020617;color:#34d399;border:1px solid #334155;border-radius:6px;padding:6px;font-size:10px;font-weight:800;">${opts}</select>
      </div>
      <div style="background:#0f172a;border:1px solid #1e293b;border-radius:10px;padding:9px;margin:0 8px 8px;">
        <div style="font-size:10px;font-weight:900;color:#eab308;margin-bottom:5px;">2. LYRICS → SONG</div>
        <textarea id="upmLyr" rows="2" placeholder="Type your lyrics..." style="width:100%;box-sizing:border-box;background:#020617;color:#fff;border:1px solid #334155;border-radius:7px;padding:7px;font-size:11px;margin-bottom:5px;"></textarea>
        <div id="upmLyrSt" style="background:#020617;border-left:3px solid #eab308;padding:6px 8px;font-size:10px;color:#e2e8f0;margin-bottom:6px;">Ready: Sound travels sequentially through all 1,000 pure-material tubes.</div>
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
      <div style="background:#0f172a;border:1px solid #1e293b;border-radius:10px;padding:9px;margin:0 8px 8px;">
        <div style="font-size:10px;font-weight:900;color:#eab308;margin-bottom:5px;">3. GHANA RHYTHMS &amp; BEAT MAKER (116 BPM)</div>
        <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px;">
          ${Object.keys(RHYTHMS).map(r=>`<button type="button" onclick="window.upmSetRhy('${r}')" style="background:${r===rhy?'#0284c7':'#1e293b'};color:#fff;border:1px solid #334155;border-radius:6px;padding:6px 9px;font-size:9.5px;font-weight:800;">${r}</button>`).join("")}
        </div>
        <div style="display:flex;gap:6px;margin-bottom:6px;">
          <button type="button" onclick="window.upmPlayBeat()" style="background:#059669;color:#fff;border:none;border-radius:6px;padding:7px 12px;font-size:10px;font-weight:900;">▶ PLAY BEAT</button>
          <button type="button" onclick="window.upmStopBeat()" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:7px 12px;font-size:10px;font-weight:900;">■ STOP BEAT</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:7px;font-size:9px;">
          <div>Bass Vol<input id="upmBv" type="range" min="0" max="1" step="0.1" value="0.7" style="width:100%;"></div>
          <div>Melody Vol<input id="upmMv" type="range" min="0" max="1" step="0.1" value="0.6" style="width:100%;"></div>
          <div>Gourd Vol<input id="upmGv" type="range" min="0" max="1" step="0.1" value="0.7" style="width:100%;"></div>
        </div>
        ${gridRow("Gourd Bass","g")}${gridRow("Metal Rim","r")}${gridRow("Dawuro Bell","b")}
        <div style="font-size:9px;color:#94a3b8;margin-top:5px;">Echo 0.30s • Gourd Bass Deep • Gold Shimmer • 1,000 Tubes transform rhythm as sound travels</div>
      </div>
      <div style="background:#0f172a;border:1px solid #1e293b;border-radius:10px;padding:9px;margin:0 8px 8px;">
        <div style="font-size:10px;font-weight:900;color:#eab308;margin-bottom:5px;">4. TOUCH KEYBOARD • <select onchange="curInst=this.value" style="background:#020617;color:#38bdf8;border:1px solid #334155;border-radius:5px;padding:2px 6px;font-size:9.5px;font-weight:900;"><option>ORGAN</option><option>TRUMPET</option><option>GUITAR</option><option>BRASS BAND</option><option>KORA</option><option>HARP</option><option>FLUTE</option><option>SAX</option><option>CHOIR</option><option>VIOLIN</option><option>GYIL</option><option>DRUM</option><option>GONG</option></select></div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;">
          ${KEYS.map(k=>`<button type="button" onclick="window.upmKey(${k[1]},'${k[0]}')" style="background:#1e293b;color:#fff;border:1px solid #334155;border-radius:7px;padding:12px 0;font-size:11px;font-weight:900;">${k[0]}</button>`).join("")}
        </div>
      </div>
      <div style="background:#0f172a;border:1px solid #1e293b;border-radius:10px;padding:9px;margin:0 8px 8px;">
        <div style="font-size:10px;font-weight:900;color:#eab308;margin-bottom:5px;">5. RECORD AUDIO</div>
        <div style="display:flex;gap:6px;margin-bottom:4px;">
          <button type="button" onclick="window.upmMic(this)" style="background:#059669;color:#fff;border:none;border-radius:6px;padding:8px 11px;font-size:10px;font-weight:900;">🎤 MIC VOCALS</button>
          <button type="button" onclick="window.upmRecSong(this)" style="background:#059669;color:#fff;border:none;border-radius:6px;padding:8px 11px;font-size:10px;font-weight:900;">● RECORD SONG</button>
        </div>
        <div style="font-size:9.5px;color:#cbd5e1;">Record beat + singing.</div>
      </div>
      <div style="background:#0f172a;border:1px solid #1e293b;border-radius:10px;padding:9px;margin:0 8px;">
        <div style="font-size:10px;font-weight:900;color:#eab308;margin-bottom:5px;">6. VIDEO RECORDING SIDE</div>
        <video id="upmVid" playsinline style="width:100%;aspect-ratio:16/9;background:#1e293b;border-radius:8px;margin-bottom:6px;display:block;"></video>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:4px;">
          <button type="button" onclick="window.upmCamStart()" style="background:#059669;color:#fff;border:none;border-radius:6px;padding:7px 10px;font-size:9.5px;font-weight:900;">START CAMERA</button>
          <button type="button" onclick="window.upmVidRec()" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:7px 10px;font-size:9.5px;font-weight:900;">START VIDEO RECORDING</button>
          <button type="button" onclick="window.upmVidStop()" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:7px 10px;font-size:9.5px;font-weight:900;">STOP VIDEO</button>
        </div>
        <div id="upmCamSt" style="font-size:9.5px;color:#94a3b8;">Camera Off</div>
      </div>
    </div>`;
    if(visRAF)cancelAnimationFrame(visRAF);drawVis();
  };
  window.SCREENS=window.SCREENS||{};window.SCREENS.tube={title:"Universal Physics Music",html:""};
  const prevOpen=window.openScreen;
  window.openScreen=function(k){if(typeof prevOpen==="function")prevOpen.apply(this,arguments);if(k==="tube")setTimeout(window.renderTubeConsole,10);};
})();
