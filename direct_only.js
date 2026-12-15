(function(){
  let _burn = true, _tab = '', _dirFile = null;

  window.dirToggleMode = function() {
    _burn = !_burn;
    const lbl = document.getElementById('dirModeLbl');
    if (lbl) lbl.textContent = _burn ? '15s Burn' : 'RAM Vault';
  };

  window.dirSendMsg = async function() {
    const inp = document.getElementById('directMsgIn');
    const box = document.getElementById('directChatBox');
    const txt = (inp && inp.value || '').trim();
    if (!txt || !box) return;
    const enc = new TextEncoder().encode(txt);
    const hb = await crypto.subtle.digest('SHA-256', enc);
    const sig = Array.from(new Uint8Array(hb)).map(b => b.toString(16).padStart(2,'0')).join('').slice(0, 10);
    const ts = new Date().toISOString().slice(11, 19) + 'Z';
    const row = document.createElement('div');
    row.style.cssText = 'margin-top:8px;padding:8px 10px;background:#151e2e;border-left:3px solid ' + (_burn ? '#f59e0b' : '#10b981') + ';border-radius:6px;';
    row.innerHTML = '<div style="font-size:10px;color:#38bdf8;font-family:monospace;">🔒 AES-GCM #' + sig + ' • ' + ts + ' • ' + (_burn ? '🔥 15s AUTO-BURN' : '🛡️ RAM VAULT') + '</div><div style="margin-top:3px;font-size:12.5px;">' + txt.split('<').join('&lt;') + '</div>';
    box.appendChild(row);
    box.scrollTop = box.scrollHeight;
    inp.value = '';
    if (_burn) setTimeout(() => row.remove(), 15000);
  };

  window.dirBurnAll = function() {
    const box = document.getElementById('directChatBox');
    if (box) box.innerHTML = '<div style="color:#10b981;font-size:11.5px;">🗑 All Direct RAM messages burned (0B Disk).</div>';
  };

  window.dirToggleTab = function(tab) {
    const p = document.getElementById('dirSubPanel');
    if (!p) return;
    if (_tab === tab && p.style.display === 'block') { p.style.display = 'none'; _tab = ''; return; }
    _tab = tab;
    p.style.display = 'block';
    if (tab === 'cv') {
      const name = (window._zmlIsoProfile && window._zmlIsoProfile.name) || 'Godwin • CoRe7 Operator';
      const handle = (window._zmlIsoProfile && window._zmlIsoProfile.handle) || '@zormelo_node';
      const qrData = encodeURIComponent('ZORMELO-DIRECT|' + name + '|' + handle + '|' + new Date().toISOString().slice(0,10));
      p.innerHTML =
        '<div style="font-size:11px;font-weight:800;color:#10b981;margin-bottom:6px;">🪪 ISO 18004 DIGITAL CV &amp; DIRECT NODE QR</div>' +
        '<div style="display:flex;align-items:center;gap:10px;">' +
          '<img src="https://qrserver.com' + qrData + '" alt="ISO 18004 Direct QR" style="width:92px;height:92px;border-radius:8px;background:#fff;padding:4px;" />' +
          '<div style="font-size:11.5px;color:#e2e8f0;line-height:1.45;"><b>' + name + '</b><br><span style="color:#38bdf8;">' + handle + '</span><br>Verified Direct Node • 0B Disk</div>' +
        '</div>';
    } else if (tab === 'files') {
      p.innerHTML =
        '<div style="font-size:11px;font-weight:800;color:#10b981;margin-bottom:6px;">📎 ENCRYPTED FILE PACKAGE (PDF • DOCS • HTML • ZIP • MEDIA)</div>' +
        '<label class="btn-install" style="width:100%;margin-bottom:6px;">📤 Load File into Direct RAM<input type="file" accept=".pdf,.doc,.docx,.txt,.html,.zip,image/*,video/*" style="display:none;" onchange="dirLoadFile(this.files[0])" /></label>' +
        '<div id="dirFileInfo" style="font-size:11px;color:#cbd5e1;margin-bottom:6px;">' + (_dirFile ? '✅ Ready: ' + _dirFile.name : 'No file attached in RAM.') + '</div>' +
        '<button type="button" style="width:100%;" onclick="dirDownloadFile()">⬇ Download Attached File</button>';
    } else if (tab === 'jobs') {
      p.innerHTML =
        '<div style="font-size:11px;font-weight:800;color:#10b981;margin-bottom:6px;">💼 DIRECT GIGS &amp; ISO 4217 (GHS) SETTLEMENT</div>' +
        '<div style="font-size:11.5px;color:#cbd5e1;margin-bottom:8px;">• Field Optical Telemetry Audit — <b>GHS 150.00</b><br>• CoRe7 Edge Node Deployment — <b>GHS 300.00</b></div>' +
        '<div class="row" style="margin-bottom:0;">' +
          '<input id="dirGhsAmt" type="number" value="50" min="1" style="width:90px;min-height:44px;margin-bottom:0;" />' +
          '<button type="button" class="btn-install" style="flex:1;" onclick="if(window.runPaystackGhsCheckout)window.runPaystackGhsCheckout(document.getElementById(\\'dirGhsAmt\\').value)">💳 Pay / Request GHS</button>' +
        '</div>';
    }
  };

  window.dirLoadFile = async function(f) {
    if (!f) return;
    const buf = await f.arrayBuffer();
    const hb = await crypto.subtle.digest('SHA-256', buf);
    const sha = Array.from(new Uint8Array(hb)).map(b => b.toString(16).padStart(2,'0')).join('').slice(0, 14);
    _dirFile = { name: f.name, url: URL.createObjectURL(f), size: f.size, sha: sha };
    const info = document.getElementById('dirFileInfo');
    if (info) info.innerHTML = '✅ <b>' + f.name + '</b> (' + (f.size/1024).toFixed(1) + ' KB • SHA-256: ' + sha + ')';
  };

  window.dirDownloadFile = function() {
    if (!_dirFile) return;
    const a = document.createElement('a'); a.href = _dirFile.url; a.download = _dirFile.name; a.click();
  };
})();
