(function(){
  const W_URL = "https://ntfy.sh";
  const SEEN = new Set();
  let tab = "FEED", menuOpen = false, composeOpen = false;
  let me = {
    name: localStorage.getItem("ZML_W_NAME") || "Godwin Zormelo",
    hub: localStorage.getItem("ZML_W_HUB") || "Accra, Ghana",
    avatar: localStorage.getItem("ZML_USER_AVATAR_WEBP") || ""
  };
  let stories = [
    { id: 1, name: "Accra, Ghana Hub", tag: "Volta Mesh Online", bg: "linear-gradient(160deg,#0284c7,#0f172a)" },
    { id: 2, name: "Accra Center", tag: "CoRe7 Launch Node", bg: "linear-gradient(160deg,#059669,#0f172a)" },
    { id: 3, name: "Kpeve / Peki", tag: "0B Disk Verified", bg: "linear-gradient(160deg,#b45309,#0f172a)" }
  ];
  window.worldPosts = [
    { id: 101, author: "Godwin Zormelo", avatar: me.avatar, hub: "Accra, Ghana", price: "", text: "Welcome to ZorMeLo World — real-time social feed, live stories, and zero-disk community mesh across Ghana.", media: "", likes: 24, liked: false, comments: ["Accra Hub: Live and crystal clear!"], ts: "Just now", isMine: false },
    { id: 102, author: "Volta Solar Supply", avatar: "", hub: "Marketplace • Peki", price: "450", text: "12V LiFePO4 Portable Router & Phone Power Pack — ideal for continuous 4G uptime.", media: "", likes: 15, liked: false, comments: [], ts: "1h ago", isMine: false }
  ];

  function bcast(pkt){ try{ fetch(W_URL, { method: "POST", body: JSON.stringify(pkt) }).catch(()=>{}); }catch(e){} }
  const es = new EventSource(W_URL + "/sse?since=24h");
  es.onmessage = function(ev){
    try{
      const env = JSON.parse(ev.data); if(!env.message || SEEN.has(env.id)) return; SEEN.add(env.id);
      const p = JSON.parse(env.message);
      if(p.op === "POST" && p.post && !window.worldPosts.some(x => x.id === p.post.id)){
        window.worldPosts.unshift(Object.assign({}, p.post, { isMine: false, liked: false }));
        window.renderWorldScreen();
      } else if(p.op === "LIKE"){
        const item = window.worldPosts.find(x => x.id === p.id);
        if(item && typeof p.likes === "number"){ item.likes = p.likes; window.renderWorldScreen(); }
      } else if(p.op === "COMMENT" && p.line){
        const item = window.worldPosts.find(x => x.id === p.id);
        if(item && !item.comments.includes(p.line)){ item.comments.push(p.line); window.renderWorldScreen(); }
      }
    }catch(e){}
  };
  window.wSetTab = function(t){ tab = t; menuOpen = false; window.renderWorldScreen(); };
  window.wToggleMenu = function(){ menuOpen = !menuOpen; window.renderWorldScreen(); };
  window.wToggleCompose = function(open){ composeOpen = open; window.renderWorldScreen(); };
  window.wSaveProfile = function(){
    const n = document.getElementById("wProfName")?.value.trim();
    const h = document.getElementById("wProfHub")?.value.trim();
    if(n) me.name = n; if(h) me.hub = h;
    try{ localStorage.setItem("ZML_W_NAME", me.name); localStorage.setItem("ZML_W_HUB", me.hub); }catch(e){}
    menuOpen = false; window.renderWorldScreen();
  };
  window.wLike = function(id){
    const p = window.worldPosts.find(x => x.id === id); if(!p) return;
    p.liked = !p.liked; p.likes += p.liked ? 1 : -1;
    bcast({ op: "LIKE", id: p.id, likes: p.likes }); window.renderWorldScreen();
  };
  window.wComment = function(id){
    const inp = document.getElementById("wComIn_" + id);
    const txt = (inp ? inp.value : "").trim(); if(!txt) return;
    const p = window.worldPosts.find(x => x.id === id); if(!p) return;
    const line = me.name + ": " + txt;
    p.comments.push(line); bcast({ op: "COMMENT", id: p.id, line }); window.renderWorldScreen();
  };
  window.wDel = function(id){
    window.worldPosts = window.worldPosts.filter(x => x.id !== id); window.renderWorldScreen();
  };
  window.wPublish = function(){
    const txt = (document.getElementById("wPostTxt")?.value || "").trim();
    const price = (document.getElementById("wPostPrice")?.value || "").trim();
    const hub = (document.getElementById("wPostHub")?.value || me.hub).trim();
    const media = window._wPendingImg || "";
    if(!txt && !media) return;
    const post = { id: Date.now(), author: me.name, avatar: localStorage.getItem("ZML_USER_AVATAR_WEBP") || me.avatar, hub, price, text: txt, media, likes: 0, liked: false, comments: [], ts: "Just now", isMine: true };
    window._wPendingImg = ""; composeOpen = false;
    window.worldPosts.unshift(post);
    const lite = Object.assign({}, post, { avatar: "" });
    if(lite.media && lite.media.length > 3800) lite.media = "";
    bcast({ op: "POST", post: lite }); window.renderWorldScreen();
  };
  window.wPickImg = function(inp){
    const f = inp.files && inp.files[0]; if(!f) return;
    const r = new FileReader();
    r.onload = function(ev){
      const img = new Image();
      img.onload = function(){
        const c = document.createElement("canvas"); const sc = Math.min(1, 240 / Math.max(img.width, img.height));
        c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        window._wPendingImg = c.toDataURL("image/webp", 0.65);
        composeOpen = true; window.renderWorldScreen();
      };
      img.src = ev.target.result;
    };
    r.readAsDataURL(f);
  };
  window.renderWorldScreen = function(){
    const scr = document.getElementById("activeScreen"); if(!scr) return;
    scr.style.display = "block";
    me.avatar = localStorage.getItem("ZML_USER_AVATAR_WEBP") || me.avatar;
    const avHtml = me.avatar ? `<img src="${me.avatar}" style="width:36px;height:36px;border-radius:50%;object-fit:cover;">` : `<div style="width:36px;height:36px;border-radius:50%;background:#0284c7;color:#fff;font-weight:900;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;max-width:100%;align-items:center;justify-content:center;">${me.name[0]||"G"}</div>`;
    const list = window.worldPosts.filter(p => tab === "MARKET" ? !!p.price : tab === "MEDIA" ? !!p.media : true);
    const cards = list.map(p => `<div style="background:#0f172a;border-top:1px solid #1e293b;border-bottom:1px solid #1e293b;padding:11px 12px;margin-bottom:6px;">
      <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;align-items:center;gap:8px;margin-bottom:7px;">
        ${p.avatar ? `<img src="${p.avatar}" style="width:34px;height:34px;border-radius:50%;object-fit:cover;">` : `<div style="width:34px;height:34px;border-radius:50%;background:#1e293b;color:#38bdf8;font-weight:900;display:flex;flex-wrap:wrap;gap:4px;max-width:100%;align-items:center;justify-content:center;">${(p.author||"Z")[0]}</div>`}
        <div style="flex:1;"><div style="font-size:12px;font-weight:800;color:#f8fafc;">${p.author}</div><div style="font-size:9.5px;color:#94a3b8;">${p.ts} • ${p.hub}</div></div>
        ${p.price ? `<span style="background:#065f46;color:#6ee7b7;font-size:10px;font-weight:900;padding:3px 7px;border-radius:6px;">₵${p.price}</span>` : ""}
        ${(p.isMine || sessionStorage.getItem("ZML_INVENTOR_AUTH")==="1") ? `<button type="button" onclick="window.wDel(${p.id})" style="min-width:0;box-sizing:border-box;background:none;border:none;color:#f87171;font-size:13px;">✕</button>` : ""}
      </div>
      ${p.text ? `<div style="font-size:12.5px;color:#f1f5f9;line-height:1.4;margin-bottom:7px;">${p.text}</div>` : ""}
      ${p.media ? `<img src="${p.media}" style="width:100%;border-radius:8px;margin-bottom:7px;max-height:260px;object-fit:cover;">` : ""}
      <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;justify-content:space-between;border-top:1px solid #1e293b;padding:7px 4px 2px;font-size:11px;font-weight:700;">
        <button type="button" onclick="window.wLike(${p.id})" style="min-width:0;box-sizing:border-box;background:none;border:none;color:${p.liked?"#38bdf8":"#94a3b8"};">👍 Like (${p.likes})</button>
        <button type="button" onclick="document.getElementById('wComIn_${p.id}')?.focus()" style="min-width:0;box-sizing:border-box;background:none;border:none;color:#94a3b8;">💬 Comment (${p.comments.length})</button>
        <button type="button" onclick="if(navigator.share)navigator.share({title:'ZorMeLo World',text:'${(p.text||"").replace(/'/g,"")}',url:location.href}).catch(()=>{})" style="background:none;border:none;color:#94a3b8;">↗ Share</button>
      </div>
      ${p.comments.map(c=>`<div style="background:#1e293b;border-radius:7px;padding:5px 8px;font-size:10.5px;color:#e2e8f0;margin-top:5px;">${c}</div>`).join("")}
      <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;gap:5px;margin-top:6px;"><input id="wComIn_${p.id}" onkeydown="if(event.key==='Enter')window.wComment(${p.id})" placeholder="Write a comment..." style="flex:1;background:#020617;color:#fff;border:1px solid #334155;border-radius:999px;padding:5px 10px;font-size:10.5px;"><button type="button" onclick="window.wComment(${p.id})" style="min-width:0;box-sizing:border-box;background:#0284c7;color:#fff;border:none;border-radius:999px;padding:5px 10px;font-size:10px;font-weight:800;">Post</button></div>
    </div>`).join("");

    scr.innerHTML = `<div style="width:100%;min-height:92vh;background:#050912;color:#f8fafc;font-family:sans-serif;padding-bottom:54px;">
      <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;align-items:center;justify-content:space-between;padding:10px 12px;background:#0f172a;border-bottom:1px solid #1e293b;">
        <div style="font-size:17px;font-weight:900;color:#38bdf8;letter-spacing:-0.3px;">ZorMeLo World</div>
        <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;align-items:center;gap:8px;">
          <button type="button" onclick="if(window.openScreen)openScreen('search')" style="min-width:0;box-sizing:border-box;width:32px;height:32px;border-radius:50%;background:#1e293b;color:#fff;border:none;font-size:13px;">🔍</button>
          <button type="button" onclick="if(window.zmlOpenFriendChat)window.zmlOpenFriendChat()" style="min-width:0;box-sizing:border-box;width:32px;height:32px;border-radius:50%;background:#1e293b;color:#38bdf8;border:none;font-size:13px;">💬</button>
          <button type="button" onclick="window.wToggleMenu()" style="min-width:0;box-sizing:border-box;width:32px;height:32px;border-radius:50%;background:#1e293b;color:#fff;border:none;font-size:14px;">☰</button>
        </div>
      </div>

      ${menuOpen ? `<div style="background:#0f172a;border-bottom:1.5px solid #38bdf8;padding:12px;">
        <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;align-items:center;gap:9px;margin-bottom:10px;">${avHtml}<div><div style="font-size:13px;font-weight:900;">${me.name}</div><div style="font-size:10px;color:#34d399;">● Online • ${me.hub} • 0B Disk</div></div></div>
        <input id="wProfName" value="${me.name}" placeholder="Display Name" style="width:100%;margin-bottom:6px;background:#020617;color:#fff;border:1px solid #334155;border-radius:7px;padding:7px;font-size:11px;">
        <input id="wProfHub" value="${me.hub}" placeholder="Location / Hub" style="width:100%;margin-bottom:8px;background:#020617;color:#fff;border:1px solid #334155;border-radius:7px;padding:7px;font-size:11px;">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
          <button type="button" onclick="window.wSaveProfile()" style="min-width:0;box-sizing:border-box;background:#059669;color:#fff;border:none;border-radius:7px;padding:8px;font-size:11px;font-weight:800;">Save Profile</button>
          <button type="button" onclick="if(window.goHome)goHome()" style="min-width:0;box-sizing:border-box;background:#1e293b;color:#fff;border:1px solid #475569;border-radius:7px;padding:8px;font-size:11px;font-weight:800;">🏠 Back to CoRe7</button>
        </div>
      </div>` : ""}

      <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;align-items:center;gap:8px;padding:9px 12px;background:#0f172a;margin-bottom:6px;">
        ${avHtml}
        <button type="button" onclick="window.wToggleCompose(true)" style="min-width:0;box-sizing:border-box;flex:1;text-align:left;background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:999px;padding:9px 14px;font-size:12px;">What's on your mind, ${me.name.split(" ")[0]}?</button>
        <label style="color:#34d399;font-size:18px;cursor:pointer;">📷<input type="file" accept="image/*" onchange="window.wPickImg(this)" style="display:none;"></label>
      </div>

      ${composeOpen ? `<div style="background:#0f172a;border:1.5px solid #38bdf8;border-radius:10px;margin:0 8px 8px;padding:10px;">
        <textarea id="wPostTxt" rows="3" placeholder="Share a post with friends..." style="width:100%;background:#020617;color:#fff;border:1px solid #334155;border-radius:8px;padding:8px;font-size:12px;margin-bottom:6px;"></textarea>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:7px;">
          <input id="wPostHub" value="${me.hub}" placeholder="Location" style="background:#020617;color:#fff;border:1px solid #334155;border-radius:7px;padding:6px;font-size:10.5px;">
          <input id="wPostPrice" placeholder="Price ₵ (optional)" style="background:#020617;color:#fcd116;border:1px solid #334155;border-radius:7px;padding:6px;font-size:10.5px;">
        </div>
        ${window._wPendingImg ? `<img src="${window._wPendingImg}" style="max-height:110px;border-radius:7px;margin-bottom:6px;">` : ""}
        <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;gap:6px;">
          <button type="button" onclick="window.wPublish()" style="min-width:0;box-sizing:border-box;flex:1;background:#0284c7;color:#fff;border:none;border-radius:7px;padding:8px;font-size:11.5px;font-weight:900;">Post</button>
          <button type="button" onclick="window.wToggleCompose(false)" style="min-width:0;box-sizing:border-box;background:#1e293b;color:#94a3b8;border:none;border-radius:7px;padding:8px 12px;font-size:11px;">Cancel</button>
        </div>
      </div>` : ""}

      <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;gap:7px;overflow-x:auto;padding:8px 10px;background:#0f172a;margin-bottom:6px;">
        <div onclick="window.wToggleCompose(true)" style="min-width:92px;height:132px;border-radius:10px;background:#1e293b;border:1px solid #334155;display:flex;flex-wrap:wrap;gap:4px;max-width:100%;flex-direction:column;align-items:center;justify-content:center;padding:6px;text-align:center;cursor:pointer;"><div style="width:30px;height:30px;border-radius:50%;background:#0284c7;color:#fff;font-size:18px;font-weight:900;line-height:30px;margin-bottom:6px;">+</div><div style="font-size:10px;font-weight:800;">Create story</div></div>
        ${stories.map(s=>`<div style="min-width:92px;height:132px;border-radius:10px;background:${s.bg};padding:8px;display:flex;flex-wrap:wrap;gap:4px;max-width:100%;flex-direction:column;justify-content:space-between;"><span style="font-size:8.5px;background:rgba(0,0,0,0.45);padding:2px 5px;border-radius:5px;color:#6ee7b7;">${s.tag}</span><div style="font-size:10.5px;font-weight:900;color:#fff;">${s.name}</div></div>`).join("")}
      </div>

      ${cards}

      <div style="position:fixed;bottom:0;left:0;right:0;background:#0f172a;border-top:1px solid #1e293b;display:flex;flex-wrap:wrap;gap:4px;max-width:100%;justify-content:space-around;padding:9px 0;z-index:9980;box-shadow:0 -2px 10px rgba(0,0,0,0.4);">
        <button type="button" onclick="window.wSetTab('FEED')" style="min-width:0;box-sizing:border-box;background:none;border:none;color:${tab==='FEED'?'#38bdf8':'#94a3b8'};font-size:10.5px;font-weight:800;">🏠 Feed</button>
        <button type="button" onclick="if(window.openScreen)openScreen('tube')" style="min-width:0;box-sizing:border-box;background:none;border:none;color:#94a3b8;font-size:10.5px;font-weight:800;">🎬 Video</button>
        <button type="button" onclick="window.wSetTab('MARKET')" style="min-width:0;box-sizing:border-box;background:none;border:none;color:${tab==='MARKET'?'#38bdf8':'#94a3b8'};font-size:10.5px;font-weight:800;">🛒 Market</button>
        <button type="button" onclick="if(window.zmlOpenFriendChat)window.zmlOpenFriendChat()" style="min-width:0;box-sizing:border-box;background:none;border:none;color:#94a3b8;font-size:10.5px;font-weight:800;">💬 Chat</button>
        <button type="button" onclick="if(window.goHome)goHome()" style="min-width:0;box-sizing:border-box;background:none;border:none;color:#34d399;font-size:10.5px;font-weight:800;">◀ CoRe7</button>
      </div>
    </div>`;
  };

  window.SCREENS = window.SCREENS || {};
  window.SCREENS.world = { title: "ZorMeLo World", html: "" };
  const prevOpen = window.openScreen;
  window.openScreen = function(k){
    if(typeof prevOpen === "function") prevOpen.apply(this, arguments);
    if(k === "world") setTimeout(window.renderWorldScreen, 10);
  };
})();
