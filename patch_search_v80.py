s = open("core7_search.js", "r", encoding="utf-8").read()

new_fetch = r'''async fetchWeb(q){
  const out=[];
  const topic=q.replace(/^(what is|who is|define|explain)\s+/i,"").trim();
  try{
    const r0=await fetch("https://wikipedia.org"+encodeURIComponent(topic));
    if(r0.ok){const d0=await r0.json();if(d0.extract)out.push({title:d0.title||topic,snippet:d0.extract,url:d0.content_urls?.desktop?.page||"",src:"Wikipedia Summary"});}
  }catch{}
  try{
    const r=await fetch("https://wikipedia.org"+encodeURIComponent(q)+"&utf8=&format=json&origin=*");
    const d=await r.json();
    (d?.query?.search||[]).slice(0,3).forEach(h=>out.push({title:h.title,snippet:h.snippet.replace(/<[^>]+>/g,""),url:"https://wikipedia.org"+encodeURIComponent(h.title.replace(/ /g,"_")),src:"Wikipedia"}));
  }catch{}
  return out;
},
'''

i1 = s.index("async fetchWeb(q){")
i2 = s.index("async queryAI(")
s = s[:i1] + new_fetch + s[i2:]

j1 = s.index("else{txt=`Offline")
j2 = s.index("const id=Date.now()")
smart_else = r'else{txt=`ZAi UNIVERSAL (K=${ZAI.K}) Report — "${q}":\n1. CONSTANT (K=${ZAI.K}): Deterministic stability (θ=${ZAI.theta.toFixed(2)}, R=${ZAI.R}).\n2. DEFINE & EXPLAIN: ${q} encompasses structured principles, systems, and practical methods.\n3. APPLICATION (GHANA & GLOBAL): Applied in education, technology, agriculture, and community workflows.\n4. NOTE: Tap 🔑 to add Groq/Gemini key or check VPN/4G for live web articles.`;eng="🧠 ZAi K=10 Core";}'
s = s[:j1] + smart_else + s[j2:]

open("core7_search.js", "w", encoding="utf-8").write(s)
open("sw.js", "w", encoding="utf-8").write(open("sw.js").read().replace("izrai-k10-v79", "izrai-k10-v80").replace("izrai-k10-v78", "izrai-k10-v80"))
print("Cleanly patched core7_search.js (v80)!")
