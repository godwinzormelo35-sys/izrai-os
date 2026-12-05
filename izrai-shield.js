(function(){
  const ALLOWED_HOSTS = ["js.paystack.co", "api.paystack.co", "supabase.co", "workers.dev", "cloudinary.com"];
  // 1. Block unauthorized runtime <script> or <iframe> injections
  const obs = new MutationObserver(muts => {
    for(const m of muts){
      for(const n of m.addedNodes){
        if(n.nodeType !== 1) continue;
        const tag = n.tagName;
        if(tag === "SCRIPT" && n.src){
          try{
            const u = new URL(n.src, location.href);
            if(u.origin !== location.origin && !ALLOWED_HOSTS.some(h => u.hostname.endsWith(h))){
              n.remove();
            }
          }catch(e){ n.remove(); }
        }
        if(tag === "IFRAME" && n.src && !n.src.includes("paystack.com") && !n.src.includes("paystack.co")){
          n.remove();
        }
      }
    }
  });
  obs.observe(document.documentElement, { childList: true, subtree: true });

  // 2. Freeze critical security & payment functions against console/extension overrides
  window.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
      ["unlockVault", "lockVault", "saveKeys", "unlockAppPass", "bypassGate"].forEach(fn => {
        if(typeof window[fn] === "function"){
          try{
            Object.defineProperty(window, fn, { value: window[fn], writable: false, configurable: false });
          }catch(e){}
        }
      });
    }, 500);
  });
})();
