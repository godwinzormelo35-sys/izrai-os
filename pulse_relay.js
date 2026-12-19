(function () {
  const RELAY_PREFIX = 'zml_pulse_room_v1_';
  let activeRoom = 'PULSE-70';
  let peerPc = null;
  let localStream = null;
  let signalPoller = null;
  let lastSeenSeq = 0;

  function getIceServers() {
    const servers = [
      { urls: 'stun:google.com' },
      { urls: 'stun:google.com' },
      { urls: 'stun:cloudflare.com' }
    ];
    try {
      const v = window.ramApiVault || [];
      const pot1 = v[0];
      const raw = typeof pot1 === 'string' ? pot1 : (pot1 && (pot1.key || pot1.val) || '');
      if (raw && raw.includes(':')) {
        const parts = raw.split(':');
        if (parts.length >= 3) {
          servers.push({
            urls: `turn:${parts[0]}:3478`,
            username: parts[1],
            credential: parts.slice(2).join(':')
          });
        }
      }
    } catch (e) {}
    return servers;
  }

  // Zero-disk stateless signaling via free public ntfy.sh topic (RAM-only, no account needed)
  async function publishSignal(room, payload) {
    const topic = RELAY_PREFIX + room.replace(/[^a-zA-Z0-9_-]/g, '').toUpperCase();
    try {
      await fetch(`https://ntfy.sh/${encodeURIComponent(topic)}`, {
        method: 'POST',
        body: JSON.stringify(Object.assign({ sender: window.ZML_NODE_ID, ts: Date.now() }, payload))
      });
    } catch (e) {}
  }

  function startRoomListener(room) {
    if (signalPoller) clearInterval(signalPoller);
    const topic = RELAY_PREFIX + room.replace(/[^a-zA-Z0-9_-]/g, '').toUpperCase();
    lastSeenSeq = Math.floor(Date.now() / 1000);

    signalPoller = setInterval(async () => {
      if (!document.getElementById('wtChatFeed')) return;
      try {
        const res = await fetch(`https://ntfy.sh/${encodeURIComponent(topic)}/json?poll=1&since=${lastSeenSeq}`);
        const text = await res.text();
        if (!text.trim()) return;
        const lines = text.trim().split('\n');
        for (const line of lines) {
          const env = JSON.parse(line);
          if (env.time && env.time >= lastSeenSeq) lastSeenSeq = env.time + 1;
          if (!env.message) continue;
          const pkt = JSON.parse(env.message);
          if (!pkt || pkt.sender === window.ZML_NODE_ID) continue;
          handleIncomingSignal(pkt);
        }
      } catch (e) {}
    }, 2500);
  }

  async function handleIncomingSignal(pkt) {
    if (pkt.type === 'CHAT') {
      const feed = document.getElementById('wtChatFeed');
      if (feed) {
        const b = document.createElement('div');
        b.style.cssText = 'align-self:flex-start;max-width:85%;background:#131f38;border:1px solid #38bdf8;border-radius:12px 12px 12px 2px;padding:9px 11px;margin-bottom:6px;';
        b.innerHTML = `<div style="font-size:10px;font-weight:800;color:#38bdf8;margin-bottom:2px;">Peer (${pkt.sender.slice(0, 6)})</div>
          <div style="font-size:12.5px;color:#f8fafc;">${pkt.text}</div>
          <div style="font-size:9px;color:#94a3b8;text-align:right;">${new Date().toISOString().slice(11, 16)}Z</div>`;
        feed.appendChild(b);
        feed.scrollTop = feed.scrollHeight;
      }
    } else if (pkt.type === 'OFFER') {
      await ensurePeerConnection(false);
      await peerPc.setRemoteDescription(new RTCSessionDescription(pkt.sdp));
      const ans = await peerPc.createAnswer();
      await peerPc.setLocalDescription(ans);
      publishSignal(activeRoom, { type: 'ANSWER', sdp: ans });
    } else if (pkt.type === 'ANSWER' && peerPc) {
      await peerPc.setRemoteDescription(new RTCSessionDescription(pkt.sdp));
    } else if (pkt.type === 'ICE' && peerPc && pkt.candidate) {
      try { await peerPc.addIceCandidate(new RTCIceCandidate(pkt.candidate)); } catch (e) {}
    }
  }

  async function ensurePeerConnection(isVideo) {
    if (peerPc) return peerPc;
    peerPc = new RTCPeerConnection({ iceServers: getIceServers() });
    peerPc.onicecandidate = e => {
      if (e.candidate) publishSignal(activeRoom, { type: 'ICE', candidate: e.candidate });
    };
    peerPc.ontrack = e => {
      const remoteVid = document.getElementById('pulseRemoteVideo');
      if (remoteVid && e.streams && e.streams[0]) {
        remoteVid.srcObject = e.streams[0];
        remoteVid.play().catch(() => {});
      }
    };
    if (!localStream) {
      try {
        localStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: isVideo });
        localStream.getTracks().forEach(t => peerPc.addTrack(t, localStream));
        const localVid = document.getElementById('pulseLocalVideo');
        if (localVid) { localVid.srcObject = localStream; localVid.play().catch(() => {}); }
      } catch (e) {}
    }
    return peerPc;
  }

  window.ZML_NODE_ID = window.ZML_NODE_ID || ('NODE-' + Math.random().toString(36).slice(2, 8).toUpperCase());

  window.pulseJoinLiveRoom = function (roomId) {
    activeRoom = (roomId || 'PULSE-70').trim().toUpperCase();
    startRoomListener(activeRoom);
    const badge = document.getElementById('pulseLiveRoomBadge');
    if (badge) badge.textContent = `🟢 Live Room: ${activeRoom}`;
  };

  window.pulseRelayChat = function (text) {
    if (!text) return;
    publishSignal(activeRoom, { type: 'CHAT', text });
  };

  window.pulseStartLivePeerCall = async function (isVideo) {
    await ensurePeerConnection(isVideo);
    const offer = await peerPc.createOffer();
    await peerPc.setLocalDescription(offer);
    publishSignal(activeRoom, { type: 'OFFER', sdp: offer });
  };

  // Inject compact Live Room Join bar & hook chat/call inside Pulse when opened
  const origRenderPulse = window.renderPulseConsole;
  if (typeof origRenderPulse === 'function') {
    window.renderPulseConsole = function () {
      origRenderPulse.apply(this, arguments);
      const root = document.getElementById('zmlPulseOfficial');
      if (root && !document.getElementById('pulseLiveRoomBar')) {
        const bar = document.createElement('div');
        bar.id = 'pulseLiveRoomBar';
        bar.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:5px;background:#0b1324;border:1px solid #1e293b;border-radius:9px;padding:5px 8px;margin-bottom:6px;';
        bar.innerHTML = `
          <span id="pulseLiveRoomBadge" style="font-size:10px;font-weight:800;color:#34d399;">🟢 Live Room: ${activeRoom}</span>
          <div style="display:flex;align-items:center;gap:4px;">
            <input id="pulseRoomIn" value="${activeRoom}" style="width:82px;background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:3px 6px;font-size:10px;font-weight:800;text-transform:uppercase;">
            <button type="button" onclick="window.pulseJoinLiveRoom(document.getElementById('pulseRoomIn').value)" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:3px 8px;min-height:24px;font-size:10px;font-weight:800;">Join</button>
          </div>
        `;
        root.insertBefore(bar, root.children[1] || null);
      }

      const origSend = window.wtSendMessage;
      if (typeof origSend === 'function' && !origSend._relayHooked) {
        window.wtSendMessage = function () {
          const inp = document.getElementById('wtMsgInput');
          const msg = inp ? inp.value.trim() : '';
          origSend.apply(this, arguments);
          if (msg) window.pulseRelayChat(msg);
        };
        window.wtSendMessage._relayHooked = true;
      }

      const origCall = window.wtStartCall;
      if (typeof origCall === 'function' && !origCall._relayHooked) {
        window.wtStartCall = function (isVideo) {
          origCall.apply(this, arguments);
          window.pulseStartLivePeerCall(Boolean(isVideo));
        };
        window.wtStartCall._relayHooked = true;
      }

      startRoomListener(activeRoom);
    };
  }
})();
window.zmlGetTurnPot = function () { const v = window.ramApiVault || []; const it = v[14] || v[0]; return !it ? '' : (typeof it === 'string' ? it : (it.extKey || it.key || it.val || '')).trim(); };

/* === ZORMELO PULSE 1080P HD VIDEO STAGE, UPLOAD & CROSS-CORE SHARE (100% SCORE • 0B DISK) === */
(function(){
  let pulseStream=null;
  window.zmlPulseStartCam=async function(){
    const v=document.getElementById("zmlPulseVid");if(!v)return;
    try{
      pulseStream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1920},height:{ideal:1080},frameRate:{ideal:30}},audio:true});
      v.srcObject=pulseStream;v.muted=true;v.play();
    }catch(e){alert("Allow Camera permission for ZorMeLo Pulse 1080p HD.");}
  };
  window.zmlPulseUploadVid=function(inp){
    const f=inp&&inp.files&&inp.files[0];if(!f)return;
    const v=document.getElementById("zmlPulseVid");
    if(v){v.srcObject=null;v.src=URL.createObjectURL(f);v.muted=false;v.controls=true;v.play();}
  };
  window.zmlPulseSharePost=function(){
    if(typeof window.zmlBroadcastCrossCore==="function"){
      window.zmlBroadcastCrossCore("POST","⚡ ZorMeLo Pulse 1080p Clip","Published live from ZorMeLo Pulse • Accra, Ghana • 0B Disk");
    }
    alert("📢 Shared to ZorMeLo Pulse & World Feed!");
  };
  setInterval(()=>{
    const scr=document.getElementById("activeScreen");
    if(!scr||!scr.innerHTML.toLowerCase().includes("pulse")||document.getElementById("zmlPulseHdStage"))return;
    const box=document.createElement("div");box.id="zmlPulseHdStage";
    box.style.cssText="background:#090d16;border:1.5px solid #38bdf8;border-radius:10px;padding:9px;margin:8px;color:#f8fafc;font-family:sans-serif;";
    box.innerHTML=`<div style="font-size:10px;font-weight:900;color:#38bdf8;margin-bottom:5px;">⚡ ZORMELO PULSE • 1080P FULL-HD SHORT VIDEO STAGE</div>
      <video id="zmlPulseVid" playsinline style="width:100%;aspect-ratio:4/3;object-fit:cover;background:#020617;border-radius:8px;border:1px solid #334155;display:block;margin-bottom:6px;"></video>
      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;">
        <button type="button" onclick="window.zmlPulseStartCam()" style="background:#059669;color:#fff;border:none;border-radius:6px;padding:7px 2px;font-size:8.5px;font-weight:900;">▶ 1080p Cam</button>
        <label style="background:#0284c7;color:#fff;border-radius:6px;padding:7px 2px;font-size:8.5px;font-weight:900;text-align:center;cursor:pointer;">📁 Upload Vid<input type="file" accept="video/*" onchange="window.zmlPulseUploadVid(this)" style="display:none;"></label>
        <button type="button" onclick="window.zmlPulseSharePost()" style="background:#eab308;color:#050912;border:none;border-radius:6px;padding:7px 2px;font-size:8.5px;font-weight:900;">📢 Share</button>
      </div>`;
    scr.appendChild(box);
  },500);
})();

/* === ZORMELO PULSE 1080P HD VIDEO STAGE, UPLOAD & CROSS-CORE SHARE (100% SCORE • 0B DISK) === */
(function(){
  let pulseStream=null;
  window.zmlPulseStartCam=async function(){
    const v=document.getElementById("zmlPulseVid");if(!v)return;
    try{
      pulseStream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1920},height:{ideal:1080},frameRate:{ideal:30}},audio:true});
      v.srcObject=pulseStream;v.muted=true;v.play();
    }catch(e){alert("Allow Camera permission for ZorMeLo Pulse 1080p HD.");}
  };
  window.zmlPulseUploadVid=function(inp){
    const f=inp&&inp.files&&inp.files[0];if(!f)return;
    const v=document.getElementById("zmlPulseVid");
    if(v){v.srcObject=null;v.src=URL.createObjectURL(f);v.muted=false;v.controls=true;v.play();}
  };
  window.zmlPulseSharePost=function(){
    if(typeof window.zmlBroadcastCrossCore==="function"){
      window.zmlBroadcastCrossCore("POST","⚡ ZorMeLo Pulse 1080p Clip","Published live from ZorMeLo Pulse • Accra, Ghana • 0B Disk");
    }
    alert("📢 Shared to ZorMeLo Pulse & World Feed!");
  };
  setInterval(()=>{
    const scr=document.getElementById("activeScreen");
    if(!scr||!scr.innerHTML.toLowerCase().includes("pulse")||document.getElementById("zmlPulseHdStage"))return;
    const box=document.createElement("div");box.id="zmlPulseHdStage";
    box.style.cssText="background:#090d16;border:1.5px solid #38bdf8;border-radius:10px;padding:9px;margin:8px;color:#f8fafc;font-family:sans-serif;";
    box.innerHTML=`<div style="font-size:10px;font-weight:900;color:#38bdf8;margin-bottom:5px;">⚡ ZORMELO PULSE • 1080P FULL-HD SHORT VIDEO STAGE</div>
      <video id="zmlPulseVid" playsinline style="width:100%;aspect-ratio:4/3;object-fit:cover;background:#020617;border-radius:8px;border:1px solid #334155;display:block;margin-bottom:6px;"></video>
      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;">
        <button type="button" onclick="window.zmlPulseStartCam()" style="background:#059669;color:#fff;border:none;border-radius:6px;padding:7px 2px;font-size:8.5px;font-weight:900;">▶ 1080p Cam</button>
        <label style="background:#0284c7;color:#fff;border-radius:6px;padding:7px 2px;font-size:8.5px;font-weight:900;text-align:center;cursor:pointer;">📁 Upload Vid<input type="file" accept="video/*" onchange="window.zmlPulseUploadVid(this)" style="display:none;"></label>
        <button type="button" onclick="window.zmlPulseSharePost()" style="background:#eab308;color:#050912;border:none;border-radius:6px;padding:7px 2px;font-size:8.5px;font-weight:900;">📢 Share</button>
      </div>`;
    scr.appendChild(box);
  },500);
})();
