(function(){
  let _st=null,_mt=false,_cc=true,_rm='';
  window.pulseStartSession=async v=>{_rm='ZML-PULSE-'+Math.random().toString(36).slice(2,7).toUpperCase();const b=document.getElementById('pulseRoomBadge'),f=document.getElementById('pulseLiveFeed');if(b)b.textContent=_rm;if(f)f.innerHTML='✅ <b>'+(v?'VIDEO':'VOICE')+' LIVE:</b> '+_rm;try{if(_st)_st.getTracks().forEach(t=>t.stop());_st=await navigator.mediaDevices.getUserMedia({audio:true,video:!!v});const el=document.getElementById('pulseLocalVid');if(el){el.srcObject=_st;el.style.display=v?'block':'none';}}catch(e){}};
  window.pulseToggleMute=()=>{_mt=!_mt;if(_st)_st.getAudioTracks().forEach(t=>t.enabled=!_mt);const l=document.getElementById('pulseMuteLbl');if(l)l.textContent=_mt?'ON':'OFF';};
  window.pulseEndSession=()=>{if(_st){_st.getTracks().forEach(t=>t.stop());_st=null;}_rm='';const el=document.getElementById('pulseLocalVid');if(el){el.srcObject=null;el.style.display='none';}const b=document.getElementById('pulseRoomBadge'),f=document.getElementById('pulseLiveFeed');if(b)b.textContent='PURGED';if(f)f.textContent='🗑 RAM media buffer purged.';};
  window.pulseCopyRoomId=()=>{if(_rm&&navigator.clipboard)navigator.clipboard.writeText(_rm);};
  window.pulseToggleCaptions=()=>{_cc=!_cc;const l=document.getElementById('pulseCcLbl');if(l)l.textContent=_cc?'ON':'OFF';};
  window.pulseSendPing=()=>{const i=document.getElementById('pulsePingIn'),f=document.getElementById('pulseLiveFeed'),txt=(i&&i.value||'').trim();if(!txt||!f)return;f.innerHTML='📡 '+txt.split('<').join('&lt;')+'<br>'+f.innerHTML;i.value='';};
})();
