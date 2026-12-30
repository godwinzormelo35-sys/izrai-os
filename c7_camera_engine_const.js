(function () {
  if (window._c7CamEngineBound) return;
  window._c7CamEngineBound = true;

  var RHO_REF_G_PER_L = 1000.0;
  var V_REF_L = 1.0;

  if (!window.c7EngineConst) {
    window.c7EngineConst = {
      rhoRefGPerL: RHO_REF_G_PER_L,
      volumeL: V_REF_L,
      massFromSg: function (sg) {
        return (Number(sg) || 1.0) * (RHO_REF_G_PER_L / V_REF_L) * V_REF_L;
      }
    };
  }

  function engineK() {
    var raw = (window.c7EngineConst && typeof window.c7EngineConst.massFromSg === "function")
      ? (window.c7EngineConst.massFromSg(1.0) / RHO_REF_G_PER_L)
      : 1.0;
    return Math.max(0.5, Math.min(2.0, Number(raw) || 1.0));
  }

  function scaleVideoConstraints(videoCfg) {
    var k = engineK();
    var w = Math.max(320, Math.min(1920, Math.round(1280 * k)));
    var h = Math.max(240, Math.min(1080, Math.round(720 * k)));
    var fps = Math.max(15, Math.min(60, Math.round(30 * k)));
    var base = (videoCfg && typeof videoCfg === "object") ? Object.assign({}, videoCfg) : {};
    if (!base.width) base.width = { ideal: w };
    if (!base.height) base.height = { ideal: h };
    if (!base.frameRate) base.frameRate = { ideal: fps, max: Math.max(30, fps) };
    return base;
  }

  window.c7ScaleCameraConstraints = scaleVideoConstraints;

  if (navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === "function") {
    var origGUM = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
    navigator.mediaDevices.getUserMedia = function (constraints) {
      var next = (constraints && typeof constraints === "object") ? Object.assign({}, constraints) : {};
      if (next.video) {
        next.video = scaleVideoConstraints(next.video);
      }
      return origGUM(next);
    };
  }
})();
