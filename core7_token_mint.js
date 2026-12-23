/* Core7.OS Deterministic ZML-TK-* License Token Generator & Paystack Receipt Minter (0B Server Disk) */
(function () {
  var FORMULA_IP_SEAL = "ZML-IP-58E85C90"; // 7(6.85 + 3.15) = 70 • Z_uc = 0.497

  window.zmlMintSystemToken = function (tierLabel, amountGhs, paystackRef) {
    var entropy = Math.random().toString(36).substring(2, 7).toUpperCase();
    var tsHex = Date.now().toString(36).toUpperCase();
    var token = "ZML-TK-" + tsHex + "-" + entropy;
    var record = {
      token: token,
      tier: tierLabel || "Core7 Pro License",
      amountGhs: Number(amountGhs || 0),
      reference: paystackRef || ("ZML-REF-" + Date.now()),
      seal: FORMULA_IP_SEAL,
      issuedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem("zml_active_license_token", JSON.stringify(record));
      var prevGhs = parseFloat(localStorage.getItem("zml_creator_revenue_ghs") || "0") || 0;
      localStorage.setItem("zml_creator_revenue_ghs", (prevGhs + record.amountGhs).toFixed(2));
    } catch (e) {}
    return record;
  };
})();
