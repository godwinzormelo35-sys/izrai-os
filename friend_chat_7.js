(function(){
  let room = new URLSearchParams(location.search).get("chat") || localStorage.getItem("ZML_CHAT_ROOM") || "GHANA70";
  let me = localStorage.getItem("ZML_CHAT_ME") || ("Friend-" + Math.floor(100 + Math.random()*900));
  let msgs = new Array(), es = null;
  function topic(){ return "zormelo_core7_chat_" + room.replace(/[^a-zA-Z0-9_-]/g,"").toUpperCase(); }
  window.zmlJoinFriendChat = function(){
    const rIn = document.getElementById("zmlChatRoomIn"), nIn = document.getElementById("zmlChatNameIn");
    if(rIn && rIn.value.trim()) room = rIn.value.trim().toUpperCase();
    if(nIn && nIn.value.trim()) me = nIn.value.trim();
    try{ localStorage.setItem("ZML_CHAT_ROOM", room); localStorage.setItem("ZML_CHAT_ME", me); }catch(e){}
    if(es){ try{ es.close(); }catch(e){} }
    msgs = new Array(); renderFeed();
    es = new EventSource("https://" + "ntfy.sh/" + topic() + "/sse?since=12h");
    es.onmessage = function(ev){
      try{ const d = JSON.parse(ev.data); if(!d.message) return; const p = JSON.parse(d.message); if(p && p.txt && !msgs.some(m=>m.id===p.id)){ msgs.push(p); renderFeed(); } }catch(e){}
    };
  };
  window.zmlSendFriendMsg = async function(){
    const box = document.getElementById("zmlChatMsgIn"), txt = (box ? box.value : "").trim();
    if(!txt) return; box.value = "";
    const pkt = { id: Date.now() + "_" + Math.random().toString(36).slice(2,6), from: me, txt: txt, t: new Date().toLocaleTimeString(undefined,{hour:"2-digit",minute:"2-digit"}) };
    msgs.push(pkt); renderFeed();
    try{ await fetch("https://" + "ntfy.sh/" + topic(), { method: "POST", body: JSON.stringify(pkt) }); }catch(e){}
  };
  window.zmlCopyChatInvite = async function(){
    const r = (document.getElementById("zmlChatRoomIn")?.value || room).trim().toUpperCase();
    const u = location.origin + location.pathname + "?chat=" + encodeURIComponent(r);
    try{ if(navigator.clipboard) await navigator.clipboard.writeText(u); }catch(e){}
    if(navigator.share){
      try{ await navigator.share({ title: "ZorMeLo Live Friend Chat", text: "Join my live chat room (" + r + "):", url: u }); return; }catch(e){}
    }
    alert("📲 Invite Link Copied!\nSend to friend:\n" + u + "\nRoom: " + r);
  };
  function renderFeed(){
    const f = document.getElementById("zmlFriendFeed"); if(!f) return;
    f.innerHTML = msgs.length ? msgs.map(m=>`<div style="margin-bottom:6px;padding:7px 9px;border-radius:9px;background:${m.from===me?"#0284c7":"#1e293b"};color:#fff;max-width:85%;${m.from===me?"margin-left:auto;":""}"><div style="font-size:8px;color:#fcd116;font-weight:900;">${m.from} • ${m.t}</div><div style="font-size:11px;margin-top:2px;">${m.txt}</div></div>`).join("") : `<div style="color:#94a3b8;font-size:10px;text-align:center;padding:24px 8px;">Connected to Room <b style="color:#fcd116;">${room}</b> (0B Server Disk).<br>Tap <b>📲 Invite Friend (ZorMeLo Direct / Share)</b> below!</div>`;
    f.scrollTop = f.scrollHeight;
  }
  window.zmlOpenFriendChat = function(){
    const scr = document.getElementById("activeScreen"); if(!scr) return; scr.style.display = "block";
    scr.innerHTML = `<div style="width:100%;min-height:88vh;padding:10px;box-sizing:border-box;background:#050912;color:#f8fafc;font-family:sans-serif;border-radius:12px;border:1.5px solid #38bdf8;display:flex;flex-wrap:wrap;gap:4px;max-width:100%;flex-direction:column;"><div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;justify-content:space-between;align-items:center;margin-bottom:6px;"><div><div style="font-size:13px;font-weight:900;color:#38bdf8;">💬 ZORMELO FRIEND CHAT (LIVE)</div><div style="font-size:8.5px;color:#34d399;">Cross-Phone Relay • 7(6.85+3.15)=70 • 0B Disk</div></div><button type="button" onclick="if(window.goHome)goHome();" style="min-width:0;box-sizing:border-box;background:#1e293b;color:#fff;border:1px solid #475569;border-radius:7px;padding:6px 10px;font-size:10px;font-weight:800;">◀ Back</button></div><div style="display:grid;grid-template-columns:1fr 1fr auto;gap:4px;margin-bottom:6px;"><input id="zmlChatNameIn" value="${me}" placeholder="Your Name" style="background:#0f172a;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px;font-size:9.5px;"><input id="zmlChatRoomIn" value="${room}" placeholder="Room Code" style="background:#0f172a;color:#fcd116;border:1px solid #334155;border-radius:6px;padding:6px;font-size:9.5px;font-weight:900;"><button type="button" onclick="window.zmlJoinFriendChat()" style="min-width:0;box-sizing:border-box;background:#059669;color:#fff;border:none;border-radius:6px;padding:6px 9px;font-size:9px;font-weight:900;">Join</button></div><button type="button" onclick="window.zmlCopyChatInvite()" style="min-width:0;box-sizing:border-box;width:100%;margin-bottom:6px;background:#1e293b;color:#38bdf8;border:1px solid #38bdf8;border-radius:6px;padding:7px;font-size:9.5px;font-weight:900;">📲 Invite Friend (ZorMeLo Direct / Share Link)</button><div id="zmlFriendFeed" style="flex:1;min-height:46vh;max-height:56vh;overflow-y:auto;background:#090d16;border:1px solid #1e293b;border-radius:9px;padding:8px;margin-bottom:6px;"></div><div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;gap:5px;"><input id="zmlChatMsgIn" onkeydown="if(event.key==='Enter')window.zmlSendFriendMsg()" placeholder="Type message to your friend..." style="flex:1;background:#0f172a;color:#fff;border:1px solid #38bdf8;border-radius:8px;padding:9px;font-size:11px;"><button type="button" onclick="window.zmlSendFriendMsg()" style="min-width:0;box-sizing:border-box;background:#0284c7;color:#fff;border:none;border-radius:8px;padding:9px 14px;font-size:11px;font-weight:900;">Send ➤</button></div></div>`;
    window.zmlJoinFriendChat();
  };
  setInterval(()=>{
    const scr = document.getElementById("activeScreen");
    if(scr && scr.innerHTML.includes("Executive Node Lead") && !document.getElementById("zmlDirectChatBtn")){
      const b = document.createElement("button"); b.id = "zmlDirectChatBtn"; b.type = "button";
      b.textContent = "💬 Open Live Friend Chat (Room: " + room + ")";
      b.style.cssText = "width:100%;margin-bottom:8px;background:linear-gradient(90deg,#0284c7,#059669);color:#fff;border:none;border-radius:8px;padding:9px;font-size:10.5px;font-weight:900;";
      b.onclick = window.zmlOpenFriendChat;
      scr.insertBefore(b, scr.firstChild);
    }
  }, 600);
  if(new URLSearchParams(location.search).get("chat")) setTimeout(window.zmlOpenFriendChat, 700);
})();
setInterval(()=>{
  const a=document.getElementById("activeScreen"),open=a&&getComputedStyle(a).display!=="none"&&a.innerHTML.trim().length>20;
  let fab=document.getElementById("zmlHomeChatFab");
  if(open){ if(fab) fab.style.display="none"; return; }
  if(!fab){
    fab=document.createElement("button"); fab.id="zmlHomeChatFab"; fab.type="button";
    fab.textContent="💬 Friend Chat";
    fab.style.cssText="position:fixed;bottom:14px;right:12px;z-index:9990;background:linear-gradient(90deg,#0284c7,#059669);color:#fff;border:1.5px solid #38bdf8;border-radius:999px;padding:9px 14px;font-size:11px;font-weight:900;box-shadow:0 4px 14px rgba(0,0,0,0.45);";
    fab.onclick=window.zmlOpenFriendChat;
    document.body.appendChild(fab);
  }
  fab.style.display="block";
}, 450);
