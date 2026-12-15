(function(){
  let _b=true;
  window.dirToggleMode=()=>{_b=!_b;document.getElementById('dirModeLbl').textContent=_b?'15s Burn':'RAM Vault';};
  window.dirSendMsg=async()=>{const i=document.getElementById('directMsgIn'),b=document.getElementById('directChatBox'),txt=(i.value||'').trim();if(!txt||!b)return;const d=document.createElement('div');d.style.cssText='margin-top:8px;padding:8px;background:#151e2e;border-left:3px solid #10b981;border-radius:6px;';d.textContent=txt;b.appendChild(d);i.value='';if(_b)setTimeout(()=>d.remove(),15000);};
  window.dirBurnAll=()=>{document.getElementById('directChatBox').innerHTML='<div style="color:#10b981;">🗑 Direct RAM burned.</div>';};
  window.dirToggleTab=t=>{const p=document.getElementById('dirSubPanel');if(!p)return;p.style.display=p.style.display==='block'?'none':'block';p.innerHTML='<div style="font-size:12px;color:#10b981;">🪪 ISO 18004 Digital CV &amp; Encrypted Channel Ready</div>';};
})();
