(function(){
  const LANGS=[
    {lang:"Ewe (Accra, Ghana / Volta)",hello:"Ŋdi / Woezɔ",thanks:"Akpe kakaka",peace:"Ŋutifafa na wò",note:"Spoken across Accra, Ghana, Peki, Kpeve, Ho & Volta Region"},
    {lang:"Twi (Akan)",hello:"Maakye / Akwaaba",thanks:"Medaase paa",peace:"Asomdwoe nka wo",note:"Widely spoken across Accra, Ashanti, Eastern & Central Ghana"},
    {lang:"Ga (Accra)",hello:"Ojekoo / Oobakɛ",thanks:"Oyiwaladɔŋŋ",peace:"Toiŋjɔlɛ ahã bo",note:"Indigenous language of Greater Accra (Launch Center)"},
    {lang:"Dagbani (Northern)",hello:"Dasiba / Maraba",thanks:"Mpagya",peace:"Suhudoo",note:"Spoken across Tamale & Northern Ghana"},
    {lang:"Swahili (Pan-African)",hello:"Habari / Karibu",thanks:"Asante sana",peace:"Amani iwe nawe",note:"East & Pan-African continental lingua franca"}
  ];
  const FESTS=[
    {name:"Tedudu (Yam Festival)",loc:"Peki & Accra, Ghana, Volta",desc:"Annual harvest thanksgiving, royal durbar, drumming, and ancestral remembrance across Accra, Ghana."},
    {name:"Hogbetsotso Za",loc:"Anlo, Volta Region",desc:"Historic migration festival celebrating unity, Borborbor & Agbadza dance, and peace."},
    {name:"Homowo Festival",loc:"Accra (Ga State)",desc:"Celebration of harvest abundance ('hooting at hunger') with Kpokpoi and traditional processions."},
    {name:"Damba Festival",loc:"Dagbon, Mamprugu & Gonja",desc:"Royal horsemanship, Takai drumming, and cultural heritage celebration in Northern Ghana."}
  ];
  const ADINKRA=[
    {sym:"Gye Nyame",meaning:"Except God — Supremacy & Omnipotence of the Creator"},
    {sym:"Sankofa",meaning:"Go back and fetch it — Learn from heritage to build the future"},
    {sym:"Dwennimmen",meaning:"Ram's Horns — Humility combined with strength"},
    {sym:"Nyansapo",meaning:"Wisdom Knot — Ingenuity, intelligence & engineering mastery"}
  ];
  let tab="LANG";

  window.zmlSpeakPhrase=function(txt){
    if(window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.rate=0.9;speechSynthesis.speak(u);}
  };

  window.renderCultureHub=function(){
    const scr=document.getElementById("activeScreen");if(!scr)return;scr.style.display="block";
    scr.innerHTML=`<div style="min-height:92vh;background:#050912;color:#f8fafc;font-family:sans-serif;padding:10px;border-radius:12px;border:1.5px solid #eab308;">
      <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <div><div style="font-size:14px;font-weight:900;color:#eab308;">🌍 ZORMELO CULTURE &amp; HERITAGE</div><div style="font-size:8.5px;color:#34d399;">Ghana &amp; Pan-African Languages, Festivals &amp; Symbols • 0B Disk</div></div>
        <button type="button" onclick="if(window.goHome)goHome();" style="min-width:0;box-sizing:border-box;background:#1e293b;color:#fff;border:1px solid #475569;border-radius:7px;padding:6px 10px;font-size:10px;font-weight:800;">◀ Home</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin-bottom:8px;">
        <button type="button" onclick="tab='LANG';window.renderCultureHub();" style="min-width:0;box-sizing:border-box;background:${tab==='LANG'?'#0284c7':'#1e293b'};color:#fff;border:none;border-radius:7px;padding:8px;font-size:10px;font-weight:900;">🗣️ Languages</button>
        <button type="button" onclick="tab='FEST';window.renderCultureHub();" style="min-width:0;box-sizing:border-box;background:${tab==='FEST'?'#059669':'#1e293b'};color:#fff;border:none;border-radius:7px;padding:8px;font-size:10px;font-weight:900;">🥁 Festivals</button>
        <button type="button" onclick="tab='SYM';window.renderCultureHub();" style="min-width:0;box-sizing:border-box;background:${tab==='SYM'?'#b45309':'#1e293b'};color:#fff;border:none;border-radius:7px;padding:8px;font-size:10px;font-weight:900;">⚜️ Adinkra</button>
      </div>
      ${tab==="LANG"?LANGS.map(l=>`<div style="background:#0f172a;border:1px solid #1e293b;border-radius:9px;padding:9px;margin-bottom:6px;">
        <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;justify-content:space-between;align-items:center;margin-bottom:4px;"><b style="color:#38bdf8;font-size:11.5px;">${l.lang}</b><button type="button" onclick="window.zmlSpeakPhrase('${l.hello}. ${l.thanks}')" style="min-width:0;box-sizing:border-box;background:#059669;color:#fff;border:none;border-radius:5px;padding:3px 8px;font-size:9px;font-weight:900;">🔊 Speak</button></div>
        <div style="font-size:10.5px;color:#f8fafc;"><b>Welcome:</b> ${l.hello} • <b>Thanks:</b> ${l.thanks}</div>
        <div style="font-size:10px;color:#fde047;"><b>Peace:</b> ${l.peace}</div>
        <div style="font-size:8.5px;color:#94a3b8;margin-top:3px;">${l.note}</div>
      </div>`).join("")
      :tab==="FEST"?FESTS.map(f=>`<div style="background:#0f172a;border:1px solid #1e293b;border-radius:9px;padding:9px;margin-bottom:6px;">
        <div style="font-size:11.5px;font-weight:900;color:#eab308;">🥁 ${f.name}</div>
        <div style="font-size:9px;color:#34d399;margin-bottom:3px;">📍 ${f.loc}</div>
        <div style="font-size:10.5px;color:#e2e8f0;line-height:1.4;">${f.desc}</div>
      </div>`).join("")
      :ADINKRA.map(a=>`<div style="background:#0f172a;border:1px solid #1e293b;border-radius:9px;padding:9px;margin-bottom:6px;">
        <div style="font-size:11.5px;font-weight:900;color:#fcd116;">⚜️ ${a.sym}</div>
        <div style="font-size:10.5px;color:#e2e8f0;margin-top:2px;">${a.meaning}</div>
      </div>`).join("")}
    </div>`;
  };

  window.SCREENS=window.SCREENS||{};window.SCREENS.culture={title:"ZorMeLo Culture & Heritage",html:""};
  const prevOpen=window.openScreen;
  window.openScreen=function(k){if(typeof prevOpen==="function")prevOpen.apply(this,arguments);if(k==="culture")setTimeout(window.renderCultureHub,10);};
})();

/* Live Wikipedia Heritage API + Cross-Core Mesh Bridge */
window.zmlCultureLiveApi=(q)=>fetch("https://wikipedia.org"+encodeURIComponent(q||"Ghana culture")+"&format=json&origin=*").then(r=>r.json()).catch(()=>null);window.zmlCultureShare=(t,b)=>window.zmlBroadcastCrossCore&&window.zmlBroadcastCrossCore("POST",t,b);
