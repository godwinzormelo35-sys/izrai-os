
    window.initTenDefinedPots = function(){
      const definedPots = [
        { id:'POT-01', name:'Marketplace Organic Products (Store & Escrow)', key:'MML-9C53', bal:1250.00, active:true },
        { id:'POT-02', name:'ZorMeLo Sovereign Platform Fees (2%/5%/10%)', key:'ZML-FEE-02', bal:480.00, active:true },
        { id:'POT-03', name:'Enterprise Mining & Mineral License ($1k/₵15.8k)', key:'MIN-1000-03', bal:15800.00, active:true },
        { id:'POT-04', name:'StreamTalk Shorts, Boosts & Creator Subs', key:'STK-VIP-04', bal:320.00, active:true },
        { id:'POT-05', name:'Tube Live TV Music Stage & VIP Tips', key:'TUB-STG-05', bal:275.00, active:true },
        { id:'POT-06', name:'3-Pillar Exhibition Pavilion Booths', key:'EXH-PAV-06', bal:190.00, active:true },
        { id:'POT-07', name:'Global Node / Global Solar & Agri Reserve', key:'SDG-SOL-07', bal:950.00, active:true },
        { id:'POT-08', name:'Zero-Disk & WebRTC Infrastructure Pool', key:'ZDK-NET-08', bal:410.00, active:true },
        { id:'POT-09', name:'Paystack MoMo & Card Clearing Pot', key:'PSK-CLR-09', bal:640.00, active:true },
        { id:'POT-10', name:'Sovereign USD / EUR FX Treasury Reserve', key:'SFX-USD-10', bal:1343.00, active:true }
      ];
      if(typeof accountPots !== 'undefined'){
        for(let i = 0; i < definedPots.length; i++){
          if(!accountPots[i]) accountPots[i] = definedPots[i];
          else {
            accountPots[i].id = definedPots[i].id;
            accountPots[i].name = definedPots[i].name;
            accountPots[i].active = true;
          }
        }
      }
      if(typeof renderVaultPots === 'function') renderVaultPots();
    };

    window.createCustomPot = async function(){
      const pName = prompt('Enter New Account Pot Name (e.g. Regional Gold Export Pot):');
      if(!pName || !pName.trim()) return;
      const initBal = parseFloat(prompt('Initial Allocation in GHS (₵):', '500')) || 0;
      const idx = (typeof accountPots !== 'undefined' ? accountPots.length : 0) + 1;
      const id = 'POT-' + String(idx).padStart(2, '0');
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(id + pName + Date.now()));
      const key = 'ZML-' + Array.from(new Uint8Array(buf)).map(function(b){ return b.toString(16).padStart(2,'0'); }).join('').toUpperCase().slice(0, 6);
      if(typeof accountPots !== 'undefined'){
        accountPots.push({ id: id, name: pName.trim(), key: key, bal: initBal, active: true });
      }
      if(typeof logVaultTx === 'function') logVaultTx('Created ' + id + ': ' + pName.trim() + ' (₵' + initBal.toFixed(2) + ' • Key: ' + key + ')');
      if(typeof renderVaultPots === 'function') renderVaultPots();
      alert('✓ ' + id + ' Created & Activated in Volatile RAM (0B Disk)!\nPot Key: ' + key);
    };

    // Route Mineral Licenses directly to POT-03 (index 2) if present
    const _origUnlockMin = typeof unlockMineralLicense === 'function' ? unlockMineralLicense : null;
    if(_origUnlockMin){
      window.unlockMineralLicense = function(curr){
        _origUnlockMin(curr);
        if(typeof accountPots !== 'undefined' && accountPots[2]){
          accountPots[2].bal += (curr === 'USD' ? 15800 : 15800);
        }
      };
    }

    window.addEventListener('DOMContentLoaded', function(){ window.initTenDefinedPots(); });
    if(document.readyState !== 'loading') window.initTenDefinedPots();
  