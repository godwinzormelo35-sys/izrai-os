(function(){
  let _i=0,_v=128,_q=0;
  const _s=[
    ['STREAM #01 • EDGE TELEMETRY','CoRe7 Edge Mesh & Zero-Disk Stream','Vertical stage governed by IZRAi-ZUF Relay β_t.','[ISO 639 CC] Real-time speech-to-text synchronized.'],
    ['STREAM #02 • CREATOR STAGE','Zero-Server-Cost Web Architecture','Client-side GPU & RAM execution without cloud lock-in.','[ISO 639 CC] Local compute handles 100% of rendering.'],
    ['STREAM #03 • APPLIED SCIENCES','Physics & Electronics Demonstration','Live technical showcase across CoRe7.OS nodes.','[ISO 639 CC] Live subtitles active for accessibility.']
  ];
  window.stNextStream=()=>{_i=(_i+1)%3;const v=document.getElementById('stVideoPlayer');if(v){v.pause();v.style.display='none';}document.getElementById('stTag').textContent=_s[_i][0];document.getElementById('stTitle').textContent=_s[_i][1];document.getElementById('stDesc').textContent=_s[_i][2];document.getElementById('stCaptionBar').textContent=_s[_i][3];};
  const _qs=[['HD','1.2 Mbps HD'],['ECO','480 kbps Eco'],['AUDIO','64 kbps Audio-Only']];
  window.stVoteStage=()=>{_v++;document.getElementById('stVotes').textContent=_v;};
  window.stCycleQuality=()=>{_q=(_q+1)%3;document.getElementById('stQualLbl').textContent=_qs[_q][0];document.getElementById('stBitrateBadge').textContent=_qs[_q][1];};
  window.stLoadVideo=f=>{if(!f)return;const v=document.getElementById('stVideoPlayer');if(v){v.src=URL.createObjectURL(f);v.style.display='block';v.play();}document.getElementById('stTag').textContent='LOCAL RAM STREAM • 0B DISK';document.getElementById('stTitle').textContent=f.name;};
})();
