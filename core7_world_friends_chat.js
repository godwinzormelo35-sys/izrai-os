/* Core7.OS ZorMeLo World Friend Search, Friend Requests (Send/Accept) & Direct Friend Chat (0B Server Disk) */
(function () {
  var DIRECTORY = [
    { id: "U-01", name: "Kwame Mensah", hub: "Peki, South Dayi", phone: "+233 24 410 7001", status: "FRIEND" },
    { id: "U-02", name: "Akosua Boateng", hub: "Kpeve, South Dayi", phone: "+233 20 512 7002", status: "FRIEND" },
    { id: "U-03", name: "Dr. Kofi Owusu", hub: "Accra, Ghana", phone: "+233 55 618 7003", status: "NONE" },
    { id: "U-04", name: "Abena Ofori", hub: "Ho, Volta Region", phone: "+233 27 724 7004", status: "INCOMING" },
    { id: "U-05", name: "Volta Solar Supply", hub: "Peki Marketplace", phone: "+233 24 830 7005", status: "NONE" },
    { id: "U-06", name: "Emmanuel Tetteh", hub: "Kumasi, Ashanti", phone: "+233 54 912 7006", status: "NONE" }
  ];

  function loadPeople() {
    try {
      var saved = JSON.parse(localStorage.getItem("core7_world_friends") || "null");
      if (Array.isArray(saved) && saved.length) return saved;
    } catch (e) {}
    return DIRECTORY;
  }

  function savePeople(list) {
    try { localStorage.setItem("core7_world_friends", JSON.stringify(list)); } catch (e) {}
  }

  function loadFriendChats() {
    try {
      var c = JSON.parse(localStorage.getItem("core7_world_friend_chats") || "null");
      if (c && typeof c === "object") return c;
    } catch (e) {}
    return {
      "U-01": [{ from: "Kwame Mensah", text: "Welcome to ZorMeLo World from Peki! Signal is super fast.", ts: "18:01Z" }],
      "U-02": [{ from: "Akosua Boateng", text: "Kpeve node connected! Ready to test video and chat.", ts: "18:04Z" }]
    };
  }

  function saveFriendChats(map) {
    try { localStorage.setItem("core7_world_friend_chats", JSON.stringify(map)); } catch (e) {}
  }

  var activeFriendId = "U-01";
  var modalMode = "FRIENDS"; // FRIENDS | CHAT

  window.zmlOpenWorldFriends = function (mode, friendId) {
    if (mode) modalMode = mode;
    if (friendId) activeFriendId = friendId;

    var modal = document.getElementById("zmlWorldFriendsModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "zmlWorldFriendsModal";
      modal.style.cssText = "position:fixed;inset:0;z-index:999999;background:rgba(2,6,23,0.96);display:flex;align-items:flex-start;justify-content:center;padding:10px;font-family:sans-serif;overflow-y:auto;";
      document.body.appendChild(modal);
    }
    modal.style.display = "flex";
    renderWorldModal();
  };

  window.zmlSendFriendReq = function (uid) {
    var list = loadPeople();
    var p = list.find(function (x) { return x.id === uid; });
    if (!p) return;
    p.status = (p.status === "INCOMING") ? "FRIEND" : "PENDING";
    savePeople(list);
    renderWorldModal();
  };

  window.zmlAcceptFriendReq = function (uid) {
    var list = loadPeople();
    var p = list.find(function (x) { return x.id === uid; });
    if (!p) return;
    p.status = "FRIEND";
    savePeople(list);
    renderWorldModal();
  };

  window.zmlAddCustomFriend = function () {
    var nIn = document.getElementById("zmlAddFriendName");
    var hIn = document.getElementById("zmlAddFriendHub");
    var phIn = document.getElementById("zmlAddFriendPhone");
    var name = (nIn && nIn.value || "").trim();
    var hub = (hIn && hIn.value || "").trim() || "South Dayi, Ghana";
    var phone = (phIn && phIn.value || "").trim() || "+233 ";
    if (!name) return;
    var list = loadPeople();
    var newId = "U-" + Date.now();
    list.unshift({ id: newId, name: name, hub: hub, phone: phone, status: "PENDING" });
    savePeople(list);
    renderWorldModal();
  };

  window.zmlSendWorldFriendMsg = function () {
    var inp = document.getElementById("zmlWorldChatInput");
    var txt = (inp && inp.value || "").trim();
    if (!txt) return;
    var map = loadFriendChats();
    if (!map[activeFriendId]) map[activeFriendId] = [];
    map[activeFriendId].push({
      from: "Godwin Zormelo",
      text: txt,
      ts: new Date().toISOString().slice(11, 16) + "Z"
    });
    saveFriendChats(map);
    if (inp) inp.value = "";
    renderWorldModal();
  };

  function renderWorldModal() {
    var modal = document.getElementById("zmlWorldFriendsModal");
    if (!modal) return;
    var list = loadPeople();
    var qEl = document.getElementById("zmlFriendSearchInput");
    var query = (qEl && qEl.value || "").toLowerCase().trim();

    var filtered = list.filter(function (u) {
      if (!query) return true;
      return u.name.toLowerCase().indexOf(query) !== -1 ||
             u.hub.toLowerCase().indexOf(query) !== -1 ||
             u.phone.toLowerCase().indexOf(query) !== -1;
    });

    var friendsOnly = list.filter(function (u) { return u.status === "FRIEND"; });
    var activeFriend = list.find(function (u) { return u.id === activeFriendId; }) || friendsOnly[0] || list[0];
    if (activeFriend) activeFriendId = activeFriend.id;

    var tabStyle = function (m) {
      var on = modalMode === m;
      return "padding:8px 4px;border-radius:7px;border:1px solid " + (on ? "#38bdf8" : "#334155") + ";background:" + (on ? "#0284c7" : "#0f172a") + ";color:#fff;font-size:11px;font-weight:900;";
    };

    var bodyHtml = "";
    if (modalMode === "CHAT" && activeFriend) {
      var chats = loadFriendChats()[activeFriend.id] || [];
      bodyHtml =
        '<div style="background:#041318;border:1px solid #10b981;border-radius:8px;padding:7px 9px;margin-bottom:7px;display:flex;justify-content:space-between;align-items:center;">' +
          '<div>' +
            '<div style="font-size:12px;font-weight:900;color:#34d399;">💬 ' + activeFriend.name + '</div>' +
            '<div style="font-size:10px;color:#94a3b8;">📍 ' + activeFriend.hub + ' • 📱 ' + activeFriend.phone + '</div>' +
          '</div>' +
          '<div style="display:flex;gap:4px;">' +
            '<button type="button" onclick="if(window.zmlStartVoiceOrVideoCall)window.zmlStartVoiceOrVideoCall(true,\'' + activeFriend.phone + '\')" style="padding:5px 8px;border-radius:6px;background:#0284c7;color:#fff;border:none;font-size:10px;font-weight:800;">📹</button>' +
            '<button type="button" onclick="window.zmlOpenWorldFriends(\'FRIENDS\')" style="padding:5px 8px;border-radius:6px;background:#1e293b;color:#fff;border:1px solid #334155;font-size:10px;font-weight:800;">All Friends</button>' +
          '</div>' +
        '</div>' +

        '<div style="max-height:210px;overflow-y:auto;background:#020617;border:1px solid #1e293b;border-radius:8px;padding:8px;margin-bottom:7px;">' +
          (chats.length
            ? chats.map(function (m) {
                var isMe = m.from === "Godwin Zormelo";
                return '<div style="margin-bottom:6px;text-align:' + (isMe ? "right" : "left") + ';">' +
                  '<div style="display:inline-block;max-width:85%;padding:7px 10px;border-radius:10px;background:' + (isMe ? "#065f46" : "#0f172a") + ';border:1px solid ' + (isMe ? "#10b981" : "#1e3a8a") + ';text-align:left;">' +
                    '<div style="font-size:9px;color:#38bdf8;font-weight:800;">' + m.from + ' • ' + m.ts + ' ✓✓</div>' +
                    '<div style="font-size:12px;color:#f8fafc;">' + m.text.replace(/</g, "&lt;") + '</div>' +
                  '</div>' +
                '</div>';
              }).join("")
            : '<div style="font-size:11px;color:#94a3b8;text-align:center;padding:16px;">Say hello to ' + activeFriend.name + '!</div>') +
        '</div>' +

        '<div style="display:grid;grid-template-columns:1fr auto;gap:6px;">' +
          '<input id="zmlWorldChatInput" onkeydown="if(event.key===\'Enter\')window.zmlSendWorldFriendMsg()" placeholder="Message ' + activeFriend.name + '..." style="padding:9px;border-radius:7px;border:1px solid #38bdf8;background:#0f172a;color:#fff;font-size:12px;">' +
          '<button type="button" onclick="window.zmlSendWorldFriendMsg()" style="padding:9px 14px;border-radius:7px;background:#10b981;color:#020617;border:none;font-weight:900;font-size:12px;">Send ➤</button>' +
        '</div>';
    } else {
      bodyHtml =
        '<input id="zmlFriendSearchInput" oninput="window.zmlOpenWorldFriends(\'FRIENDS\')" value="' + query.replace(/"/g, "&quot;") + '" placeholder="🔍 Search friends by name, Peki, Kpeve, Accra, or +233..." style="width:100%;padding:9px;border-radius:8px;border:1px solid #38bdf8;background:#0f172a;color:#fff;font-size:12px;margin-bottom:8px;">' +

        '<div style="background:#041318;border:1px solid #1e3a8a;border-radius:8px;padding:7px;margin-bottom:8px;">' +
          '<div style="font-size:10px;font-weight:900;color:#38bdf8;margin-bottom:4px;">➕ INVITE OR SEND NEW FRIEND REQUEST</div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:4px;">' +
            '<input id="zmlAddFriendName" placeholder="Friend Name" style="padding:6px;border-radius:5px;border:1px solid #334155;background:#020617;color:#fff;font-size:11px;">' +
            '<input id="zmlAddFriendHub" placeholder="Town (e.g. Peki / Kpeve)" style="padding:6px;border-radius:5px;border:1px solid #334155;background:#020617;color:#fff;font-size:11px;">' +
          '</div>' +
          '<div style="display:grid;grid-template-columns:1fr auto;gap:4px;">' +
            '<input id="zmlAddFriendPhone" type="tel" placeholder="+233 XX XXX XXXX" style="padding:6px;border-radius:5px;border:1px solid #334155;background:#020617;color:#34d399;font-size:11px;">' +
            '<button type="button" onclick="window.zmlAddCustomFriend()" style="padding:6px 10px;border-radius:5px;background:#0284c7;color:#fff;border:none;font-size:10px;font-weight:900;">➕ Send Request</button>' +
          '</div>' +
        '</div>' +

        '<div style="max-height:240px;overflow-y:auto;">' +
          filtered.map(function (u) {
            var actionBtn = "";
            if (u.status === "FRIEND") {
              actionBtn = '<button type="button" onclick="window.zmlOpenWorldFriends(\'CHAT\',\'' + u.id + '\')" style="padding:6px 10px;border-radius:6px;background:#10b981;color:#020617;border:none;font-size:10px;font-weight:900;">💬 Chat</button>';
            } else if (u.status === "INCOMING") {
              actionBtn = '<button type="button" onclick="window.zmlAcceptFriendReq(\'' + u.id + '\')" style="padding:6px 10px;border-radius:6px;background:#eab308;color:#020617;border:none;font-size:10px;font-weight:900;">✅ Accept</button>';
            } else if (u.status === "PENDING") {
              actionBtn = '<span style="padding:5px 8px;border-radius:6px;background:#1e293b;color:#94a3b8;font-size:10px;font-weight:800;">⏳ Sent</span>';
            } else {
              actionBtn = '<button type="button" onclick="window.zmlSendFriendReq(\'' + u.id + '\')" style="padding:6px 10px;border-radius:6px;background:#0284c7;color:#fff;border:none;font-size:10px;font-weight:900;">➕ Add Friend</button>';
            }

            return '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;background:#0f172a;border:1px solid #1e293b;border-radius:8px;padding:8px;margin-bottom:5px;">' +
              '<div>' +
                '<div style="font-size:12px;font-weight:800;color:#f8fafc;">' + u.name + '</div>' +
                '<div style="font-size:10px;color:#34d399;">📍 ' + u.hub + ' • 📱 ' + u.phone + '</div>' +
              '</div>' +
              actionBtn +
            '</div>';
          }).join("") +
        '</div>';
    }

    modal.innerHTML =
      '<div style="width:100%;max-width:440px;background:#050912;border:1px solid #38bdf8;border-radius:12px;padding:11px;color:#f8fafc;margin:auto;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
          '<div>' +
            '<div style="font-size:13px;font-weight:900;color:#38bdf8;">👥 ZORMELO WORLD • FRIENDS & CHAT</div>' +
            '<div style="font-size:10px;color:#94a3b8;">Search People, Send/Accept Requests & Direct Chat</div>' +
          '</div>' +
          '<button type="button" onclick="document.getElementById(\'zmlWorldFriendsModal\').style.display=\'none\'" style="padding:5px 9px;border-radius:6px;background:#1e293b;color:#fff;border:1px solid #334155;font-size:11px;font-weight:800;">✕</button>' +
        '</div>' +

        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;">' +
          '<button type="button" onclick="window.zmlOpenWorldFriends(\'FRIENDS\')" style="' + tabStyle("FRIENDS") + '">🔍 Find & Add Friends (' + friendsOnly.length + ')</button>' +
          '<button type="button" onclick="window.zmlOpenWorldFriends(\'CHAT\')" style="' + tabStyle("CHAT") + '">💬 Direct Friend Chat</button>' +
        '</div>' +
        bodyHtml +
      '</div>';
  }

  setInterval(function () {
    document.querySelectorAll("button").forEach(function (btn) {
      if (btn.dataset.zmlWorldHooked) return;
      var txt = (btn.innerText || "").trim();
      var html = (btn.innerHTML || "");
      if (txt === "🔍" || html.indexOf("🔍") !== -1) {
        btn.dataset.zmlWorldHooked = "1";
        btn.onclick = function (e) { e.preventDefault(); window.zmlOpenWorldFriends("FRIENDS"); };
      } else if (txt === "Chat" || txt === "💬 Chat" || (txt === "💬" && btn.closest("div") && btn.closest("div").innerText.indexOf("ZorMeLo World") !== -1)) {
        btn.dataset.zmlWorldHooked = "1";
        btn.onclick = function (e) { e.preventDefault(); window.zmlOpenWorldFriends("CHAT"); };
      }
    });
  }, 650);

  // Mount Unified Friend Search, Friend Chat & Video/Voice Call Bar across ZorMeLo Lens & ALL Views
  setInterval(function () {
    document.querySelectorAll("div").forEach(function (el) {
      if (el.dataset.zmlCommsBarInjected) return;
      var txt = (el.innerText || "");
      if (txt.indexOf("FORMULA IP SEAL ACTIVE") !== -1 && el.children.length <= 4 && el.offsetHeight < 140) {
        el.dataset.zmlCommsBarInjected = "1";
        var bar = document.createElement("div");
        bar.style.cssText = "margin-bottom:8px;padding:8px;border-radius:9px;background:#041318;border:1px solid #0284c7;font-family:sans-serif;";
        bar.innerHTML =
          '<div style="font-size:10px;font-weight:900;color:#38bdf8;margin-bottom:5px;text-align:center;">🌐 CORE7 UNIVERSAL FRIENDS, CHAT & CALLS (0B DISK)</div>' +
          '<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;">' +
            '<button type="button" onclick="window.zmlOpenWorldFriends(\'FRIENDS\')" style="padding:7px 2px;border-radius:6px;background:#0284c7;color:#fff;border:none;font-size:10px;font-weight:900;">🔍 Friends</button>' +
            '<button type="button" onclick="window.zmlOpenWorldFriends(\'CHAT\')" style="padding:7px 2px;border-radius:6px;background:#10b981;color:#020617;border:none;font-size:10px;font-weight:900;">💬 Chat</button>' +
            '<button type="button" onclick="if(window.zmlStartVoiceOrVideoCall)window.zmlStartVoiceOrVideoCall(true)" style="padding:7px 2px;border-radius:6px;background:#eab308;color:#020617;border:none;font-size:10px;font-weight:900;">📹 Video</button>' +
            '<button type="button" onclick="if(window.zmlStartVoiceOrVideoCall)window.zmlStartVoiceOrVideoCall(false)" style="padding:7px 2px;border-radius:6px;background:#065f46;color:#34d399;border:1px solid #10b981;font-size:10px;font-weight:900;">📞 Call</button>' +
          '</div>';
        el.parentElement.insertBefore(bar, el);
      }
    });
  }, 700);

})();

// CORE7_ADAPTER_EXPORT
export async function publish(roomId, envelope) {
  const payload = { ...(envelope || {}), roomId, bridge: "core7_world_friends_chat" };
  if (typeof globalThis.dispatchEvent === "function" && typeof CustomEvent === "function") {
    globalThis.dispatchEvent(new CustomEvent("core7:bridge-send", { detail: payload }));
  }
  return { ok: true, bridge: "core7_world_friends_chat", id: payload.id ?? null };
}
