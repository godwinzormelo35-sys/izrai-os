(function(){try{if(localStorage.getItem("core7_biz_ver")!=="3"){localStorage.removeItem("core7_biz_config");localStorage.setItem("core7_biz_ver","3");}}catch(e){}})();
(function(){try{var k="core7_biz_config",raw=localStorage.getItem(k);if(!raw)return;var d=JSON.parse(raw),chg=false;Object.keys(d).forEach(function(f){var v=String(d[f]||"").trim();if(v==="Zormelo Godwin"){d[f]="Zormelo Godwin";chg=true;}else if(v===""||v===""||v===""||v===""||v==="https://paystack.com"){d[f]="";chg=true;}});if(chg)localStorage.setItem(k,JSON.stringify(d));}catch(e){}})();
/* Core7.OS Direct Ghana Mobile Money (MTN MoMo, Telecel/Vodafone Cash, AirtelTigo Money) & Paystack Module (0B Disk) */
(function () {
  function escHtml(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function getBizConfig() {
    try {
      var c = JSON.parse(localStorage.getItem("core7_biz_config") || "null");
      if (c && (c.mtnNum || c.payLink)) return c;
    } catch (e) {}
    return {
      accountName: "Zormelo Godwin",
      mtnNum: "0543795845",
      telecelNum: "0209879135",
      atNum: "",
      payLink: "",
      waPhone: ""
    };
  }

  window.zmlCopyMomoNum = function (network, num) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(num.replace(/\s+/g, "")).catch(function () {});
    }
    var st = document.getElementById("zmlMomoCopyStatus");
    if (st) st.textContent = "📋 Copied " + network + " Number: " + num + " — Dial USSD or confirm on WhatsApp!";
  };

  window.zmlSaveBizConfig = function () {
    var cfg = getBizConfig();
    var fields = {
      zmlBizAccName: "accountName",
      zmlBizMtn: "mtnNum",
      zmlBizTelecel: "telecelNum",
      zmlBizAt: "atNum",
      zmlBizPayLink: "payLink",
      zmlBizWaPhone: "waPhone"
    };
    Object.keys(fields).forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.value.trim()) cfg[fields[id]] = el.value.trim();
    });
    try { localStorage.setItem("core7_biz_config", JSON.stringify(cfg)); } catch (e) {}
    window.zmlOpenMonetizeModal();
    var st = document.getElementById("zmlMomoCopyStatus");
    if (st) st.textContent = "✅ All MTN, Telecel/Vodafone & AirtelTigo MoMo Numbers Saved!";
  };

  window.zmlOpenMonetizeModal = function () {
    var cfg = getBizConfig();
    var modal = document.getElementById("zmlMonetizeModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "zmlMonetizeModal";
      modal.style.cssText = "position:fixed;inset:0;z-index:999999;background:rgba(2,6,23,0.96);display:flex;align-items:flex-start;justify-content:center;padding:10px;font-family:sans-serif;overflow-y:auto;";
      document.body.appendChild(modal);
    }
    modal.style.display = "flex";

    var cleanWa = cfg.waPhone.replace(/[^0-9]/g, "");
    var confirmMsg = encodeURIComponent("Hello " + cfg.accountName + ", I have sent a ZUMS Core7.OS MoMo payment/tip. Here is my transaction ID:");

    modal.innerHTML =
      '<div style="width:100%;max-width:450px;background:#050912;border:1px solid #10b981;border-radius:12px;padding:11px;color:#f8fafc;margin:auto;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
          '<div>' +
            '<div style="font-size:13px;font-weight:900;color:#34d399;">💳 DIRECT GHANA MOMO & GLOBAL CHECKOUT</div>' +
            '<div style="font-size:10px;color:#94a3b8;">Recipient: <strong style="color:#fff;">' + cfg.accountName + '</strong></div>' +
          '</div>' +
          '<button type="button" onclick="document.getElementById(\'zmlMonetizeModal\').style.display=\'none\'" style="padding:5px 9px;border-radius:6px;background:#1e293b;color:#fff;border:1px solid #334155;font-size:11px;font-weight:800;">✕</button>' +
        '</div>' +

        '<div id="zmlMomoCopyStatus" style="font-size:10px;color:#eab308;font-weight:800;margin-bottom:6px;">Select your mobile money network below to pay directly:</div>' +

        '<!-- 1. MTN MoMo -->' +
        '<div style="background:#1c1704;border:1px solid #eab308;border-radius:8px;padding:8px;margin-bottom:6px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;">' +
            '<div><div style="font-size:11px;font-weight:900;color:#facc15;">🟡 MTN MoMo (Ghana)</div>' +
            '<div style="font-size:12px;font-weight:800;color:#fff;">' + cfg.mtnNum + '</div></div>' +
            '<div style="display:flex;gap:5px;">' +
              '<button type="button" onclick="window.zmlCopyMomoNum(\'MTN MoMo\',\'' + cfg.mtnNum + '\')" style="padding:6px 8px;border-radius:5px;background:#eab308;color:#020617;border:none;font-size:10px;font-weight:900;">📋 Copy</button>' +
              '<a href="tel:*170%23" style="padding:6px 8px;border-radius:5px;background:#0f172a;color:#facc15;border:1px solid #eab308;text-decoration:none;font-size:10px;font-weight:900;">📞 *170#</a>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<!-- 2. Telecel / Vodafone Cash -->' +
        '<div style="background:#1f0709;border:1px solid #ef4444;border-radius:8px;padding:8px;margin-bottom:6px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;">' +
            '<div><div style="font-size:11px;font-weight:900;color:#f87171;">🔴 Telecel Cash / Vodafone Cash</div>' +
            '<div style="font-size:12px;font-weight:800;color:#fff;">' + cfg.telecelNum + '</div></div>' +
            '<div style="display:flex;gap:5px;">' +
              '<button type="button" onclick="window.zmlCopyMomoNum(\'Telecel / Vodafone Cash\',\'' + cfg.telecelNum + '\')" style="padding:6px 8px;border-radius:5px;background:#ef4444;color:#fff;border:none;font-size:10px;font-weight:900;">📋 Copy</button>' +
              '<a href="tel:*110%23" style="padding:6px 8px;border-radius:5px;background:#0f172a;color:#f87171;border:1px solid #ef4444;text-decoration:none;font-size:10px;font-weight:900;">📞 *110#</a>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<!-- 3. AirtelTigo Money (ATMoney) -->' +
        '<div style="background:#061326;border:1px solid #38bdf8;border-radius:8px;padding:8px;margin-bottom:7px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;">' +
            '<div><div style="font-size:11px;font-weight:900;color:#38bdf8;">🔵 AirtelTigo Money (ATMoney)</div>' +
            '<div style="font-size:12px;font-weight:800;color:#fff;">' + cfg.atNum + '</div></div>' +
            '<div style="display:flex;gap:5px;">' +
              '<button type="button" onclick="window.zmlCopyMomoNum(\'AirtelTigo Money\',\'' + cfg.atNum + '\')" style="padding:6px 8px;border-radius:5px;background:#0284c7;color:#fff;border:none;font-size:10px;font-weight:900;">📋 Copy</button>' +
              '<a href="tel:*110%23" style="padding:6px 8px;border-radius:5px;background:#0f172a;color:#38bdf8;border:1px solid #38bdf8;text-decoration:none;font-size:10px;font-weight:900;">📞 *110#</a>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<!-- Instant Checkout & WhatsApp Confirmation -->' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:8px;">' +
          '<a href="' + cfg.payLink + '" target="_blank" rel="noopener" style="text-align:center;padding:8px 4px;border-radius:6px;background:#0284c7;color:#fff;text-decoration:none;font-weight:900;font-size:10px;">🌐 Auto MoMo / Card Link</a>' +
          '<a href="https://wa.me/' + cleanWa + '?text=' + confirmMsg + '" target="_blank" rel="noopener" style="text-align:center;padding:8px 4px;border-radius:6px;background:#10b981;color:#020617;text-decoration:none;font-weight:900;font-size:10px;">✅ Confirm on WhatsApp</a>' +
        '</div>' +

        '<!-- Owner Network Numbers Setup -->' +
        '<div style="background:#041318;border:1px solid #334155;border-radius:8px;padding:8px;">' +
          '<div style="font-size:10px;font-weight:900;color:#94a3b8;margin-bottom:4px;">⚙️ OWNER MOMO NETWORK NUMBERS SETUP</div>' +
          '<input id="zmlBizAccName" value="' + cfg.accountName.replace(/"/g, "&quot;") + '" placeholder="Registered MoMo Account Name" style="width:100%;padding:6px;border-radius:5px;border:1px solid #334155;background:#020617;color:#fff;font-size:10px;margin-bottom:4px;">' +
          '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;margin-bottom:4px;">' +
            '<input id="zmlBizMtn" value="' + cfg.mtnNum.replace(/"/g, "&quot;") + '" placeholder="MTN (024...)" style="padding:6px;border-radius:5px;border:1px solid #eab308;background:#020617;color:#facc15;font-size:10px;">' +
            '<input id="zmlBizTelecel" value="' + cfg.telecelNum.replace(/"/g, "&quot;") + '" placeholder="Telecel (020...)" style="padding:6px;border-radius:5px;border:1px solid #ef4444;background:#020617;color:#f87171;font-size:10px;">' +
            '<input id="zmlBizAt" value="' + cfg.atNum.replace(/"/g, "&quot;") + '" placeholder="ATMoney (027...)" style="padding:6px;border-radius:5px;border:1px solid #38bdf8;background:#020617;color:#38bdf8;font-size:10px;">' +
          '</div>' +
          '<input id="zmlBizPayLink" value="' + cfg.payLink.replace(/"/g, "&quot;") + '" placeholder="Paystack / Hubtel Checkout URL" style="width:100%;padding:6px;border-radius:5px;border:1px solid #334155;background:#020617;color:#38bdf8;font-size:10px;margin-bottom:4px;">' +
          '<input id="zmlBizWaPhone" value="' + cfg.waPhone.replace(/"/g, "&quot;") + '" placeholder="WhatsApp Confirmation (+233...)" style="width:100%;padding:6px;border-radius:5px;border:1px solid #334155;background:#020617;color:#34d399;font-size:10px;margin-bottom:5px;">' +
          '<button type="button" onclick="window.zmlSaveBizConfig()" style="width:100%;padding:7px;border-radius:5px;background:#1e293b;color:#fff;border:1px solid #10b981;font-size:10px;font-weight:800;">💾 Save All MoMo Network Numbers</button>' +
        '</div>' +
      '</div>';
  };

  setInterval(function () {
    if (!document.getElementById("zmlProSupportBtn") && document.body) {
      var btn = document.createElement("button");
      btn.id = "zmlProSupportBtn";
      btn.type = "button";
      btn.textContent = "💳 MoMo / Pro";
      btn.onclick = window.zmlOpenMonetizeModal;
      btn.style.cssText = "position:relative;display:inline-flex;margin:4px;";
      document.body.appendChild(btn);
    }
  }, 1000);
})();
(function(){if(location.search.indexOf("owner=1")>=0)return;function hideSetup(){document.querySelectorAll("div,section,form").forEach(function(el){if(el===document.body||el===document.documentElement)return;var t=el.innerText||"";if(t.indexOf("OWNER MOMO NETWORK NUMBERS SETUP")>=0&&t.indexOf("Save All MoMo Network Numbers")>=0&&t.indexOf("DIRECT GHANA MOMO")<0&&t.length<450){el.style.setProperty("display","none","important");}});}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",hideSetup);else hideSetup();setInterval(function(){if(document.hidden===false)hideSetup();},1200);})();
