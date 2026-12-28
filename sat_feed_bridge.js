(function (root) {
  "use strict";
  var CACHE_KEY = "zml_sat_bridge_l2_cache_v1";
  var FEEDS = {
    celestrak_active: "https://" + "celestrak.org" + "/NORAD/elements/gp.php?GROUP=active&FORMAT=json",
    celestrak_stations: "https://" + "celestrak.org" + "/NORAD/elements/gp.php?GROUP=stations&FORMAT=json",
    celestrak_gnss: "https://" + "celestrak.org" + "/NORAD/elements/gp.php?GROUP=gnss&FORMAT=json",
    nasa_eonet: "https://" + "eonet.gsfc.nasa.gov" + "/api/v3/events?status=open&limit=10",
    open_meteo_base: "https://" + "open-meteo.com" + "/v1/forecast",
    osm_tile_template: "https://" + "tile.openstreetmap.org" + "/{z}/{x}/{y}.png"
  };

  var state = {
    utc: null,
    layer: { gps: "L2", weather: "L2", stations: "L2", gnss: "L2", eonet: "L2" },
    gps: { lat: 5.6037, lon: -0.1870, alt_m: 61, source: "ACCRA_DEFAULT" },
    temperature_K: 298.15,
    satellites_loaded: 0,
    gnss_loaded: 0,
    eonet_events: 0,
    map_tile_z6: null,
    engine_output: null
  };

  function saveL2Cache() {
    try {
      if (root.localStorage) {
        root.localStorage.setItem(CACHE_KEY, JSON.stringify({
          saved_utc: new Date().toISOString(),
          gps: state.gps,
          temperature_K: state.temperature_K,
          satellites_loaded: state.satellites_loaded,
          gnss_loaded: state.gnss_loaded,
          eonet_events: state.eonet_events
        }));
      }
    } catch (e) {}
  }

  function loadL2Cache() {
    try {
      if (!root.localStorage) return false;
      var raw = root.localStorage.getItem(CACHE_KEY);
      if (!raw) return false;
      var cached = JSON.parse(raw);
      if (!cached || typeof cached !== "object") return false;
      if (cached.gps && typeof cached.gps.lat === "number") state.gps = cached.gps;
      if (typeof cached.temperature_K === "number") state.temperature_K = cached.temperature_K;
      if (typeof cached.satellites_loaded === "number") state.satellites_loaded = cached.satellites_loaded;
      if (typeof cached.gnss_loaded === "number") state.gnss_loaded = cached.gnss_loaded;
      if (typeof cached.eonet_events === "number") state.eonet_events = cached.eonet_events;
      return true;
    } catch (e) {
      return false;
    }
  }

  function fetchWithTimeout(url, ms) {
    if (typeof root.fetch !== "function") return Promise.reject(new Error("NO_FETCH"));
    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, ms || 7000) : null;
    return root.fetch(url, ctrl ? { signal: ctrl.signal } : undefined)
      .then(function (r) {
        if (timer) clearTimeout(timer);
        if (!r || !r.ok) throw new Error("HTTP_" + (r ? r.status : 0));
        return r.json();
      })
      .catch(function (err) {
        if (timer) clearTimeout(timer);
        throw err;
      });
  }

  function fetchDualLayer(channelKey, urls, extract) {
    var list = Array.isArray(urls) ? urls : [urls];
    function attempt(idx) {
      if (idx >= list.length) {
        state.layer[channelKey] = "L2";
        runEngines();
        return Promise.resolve(null);
      }
      return fetchWithTimeout(list[idx], 7000)
        .then(function (json) {
          if (!extract(json)) throw new Error("EMPTY");
          state.layer[channelKey] = idx === 0 ? "L1" : "L1B";
          saveL2Cache();
          runEngines();
          return json;
        })
        .catch(function () {
          return attempt(idx + 1);
        });
    }
    return attempt(0);
  }

  function lonLatToTile(latDeg, lonDeg, z) {
    var n = Math.pow(2, z);
    var x = Math.floor(((lonDeg + 180) / 360) * n);
    var latRad = (latDeg * Math.PI) / 180;
    var y = Math.floor(((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n);
    return { z: z, x: x, y: y };
  }

  function updateMapTile() {
    var t = lonLatToTile(state.gps.lat, state.gps.lon, 6);
    state.map_tile_z6 = FEEDS.osm_tile_template
      .replace("{z}", String(t.z))
      .replace("{x}", String(t.x))
      .replace("{y}", String(t.y));
  }

  function runEngines() {
    state.utc = new Date().toISOString();
    updateMapTile();
    var zuf = root.ZUF || null;
    if (zuf && typeof zuf.solveFromTwo === "function") {
      state.engine_output = zuf.solveFromTwo(1.57542e9, state.temperature_K, {
        r: 6378100 + Math.max(0, Number(state.gps.alt_m || 0)),
        v_tim: 1,
        Sg: 1,
        PP_whole: 100,
        V1: 1000,
        V2: 1
      });
    }
    var box = root.document && root.document.getElementById("mcSatFeed");
    if (box) {
      var lTag = "GPS:" + state.layer.gps +
        "/WX:" + state.layer.weather +
        "/SAT:" + state.layer.stations +
        "/GNSS:" + state.layer.gnss +
        "/EO:" + state.layer.eonet;
      box.textContent =
        state.utc +
        " · [" + lTag + "]" +
        " · GPS " + state.gps.lat.toFixed(4) + "," + state.gps.lon.toFixed(4) +
        " · T=" + state.temperature_K.toFixed(2) + " K" +
        " · SAT=" + state.satellites_loaded +
        " · GNSS=" + state.gnss_loaded +
        " · EONET=" + state.eonet_events +
        (state.engine_output ? " · dω/dt=" + Number(state.engine_output.dOmegaDt).toFixed(4) : "");
    }
    return state;
  }

  function readGps() {
    if (!root.navigator || !root.navigator.geolocation) {
      state.layer.gps = "L2";
      return;
    }
    root.navigator.geolocation.getCurrentPosition(
      function (pos) {
        state.gps = {
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
          alt_m: pos.coords.altitude !== null ? pos.coords.altitude : 0,
          source: "DEVICE_GPS"
        };
        state.layer.gps = "L1";
        saveL2Cache();
        pullWeather();
        runEngines();
      },
      function () {
        state.layer.gps = "L2";
        runEngines();
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  function pullWeather() {
    var url = FEEDS.open_meteo_base +
      "?latitude=" + encodeURIComponent(state.gps.lat) +
      "&longitude=" + encodeURIComponent(state.gps.lon) +
      "&current=temperature_2m";
    return fetchDualLayer("weather", [url], function (j) {
      if (j && j.current && typeof j.current.temperature_2m === "number") {
        state.temperature_K = j.current.temperature_2m + 273.15;
        return true;
      }
      return false;
    });
  }

  function pullSatAndEvents() {
    fetchDualLayer("stations", [FEEDS.celestrak_stations, FEEDS.celestrak_active], function (arr) {
      if (Array.isArray(arr) && arr.length > 0) {
        state.satellites_loaded = arr.length;
        return true;
      }
      return false;
    });
    fetchDualLayer("gnss", [FEEDS.celestrak_gnss], function (arr) {
      if (Array.isArray(arr) && arr.length > 0) {
        state.gnss_loaded = arr.length;
        return true;
      }
      return false;
    });
    fetchDualLayer("eonet", [FEEDS.nasa_eonet], function (j) {
      if (j && Array.isArray(j.events)) {
        state.eonet_events = j.events.length;
        return true;
      }
      return false;
    });
  }

  loadL2Cache();

  var api = {
    feeds: FEEDS,
    state: state,
    lonLatToTile: lonLatToTile,
    refresh: function () {
      readGps();
      pullWeather();
      pullSatAndEvents();
      pullWarnings();
      pullEnvWarnings();
      return runEngines();
    }
  };


  var WARN_FEEDS = {
    usgs_eq: "https://" + "earthquake.usgs.gov" + "/earthquakes/feed/v1.0/summary/4.5_day.geojson",
    swpc_scales: "https://" + "services.swpc.noaa.gov" + "/products/noaa-scales.json",
    gdacs: "https://" + "www.gdacs.org" + "/gdacsapi/api/events/geteventlist/SEARCH?alertlevel=Orange;Red",
    jpl_cad: "https://" + "ssd-api.jpl.nasa.gov" + "/cad.api?dist-max=0.05&limit=10"
  };

  state.warnings = {
    eonet: 0,
    wx_temp_K: 298.15,
    eq_m45: 0,
    kp_G: 0,
    solar_S: 0,
    radio_R: 0,
    gdacs_alert: 0,
    neo_cad: 0
  };

  function renderWarnings() {
    state.warnings.eonet = state.eonet_events;
    state.warnings.wx_temp_K = state.temperature_K;
    var el = root.document && root.document.getElementById("mcWarnFeed");
    if (!el) return;
    var w = state.warnings;
    el.textContent =
      new Date().toISOString() +
      " · EONET=" + w.eonet +
      " · WX=" + Number(w.wx_temp_K).toFixed(1) + "K" +
      " · EQ(M4.5+)=" + w.eq_m45 +
      " · SWPC G" + w.kp_G + "/S" + w.solar_S + "/R" + w.radio_R +
      " · GDACS=" + w.gdacs_alert +
      " · NEO=" + w.neo_cad;
  }

  function pullWarnings() {
    fetchDualLayer("eq", [WARN_FEEDS.usgs_eq], function (j) {
      if (j && Array.isArray(j.features)) {
        state.warnings.eq_m45 = j.features.length;
        renderWarnings();
        return true;
      }
      return false;
    });
    fetchDualLayer("swpc", [WARN_FEEDS.swpc_scales], function (j) {
      var cur = j && (j["0"] || j[0]);
      if (cur && cur.G && cur.S && cur.R) {
        state.warnings.kp_G = Number(cur.G.Scale || 0);
        state.warnings.solar_S = Number(cur.S.Scale || 0);
        state.warnings.radio_R = Number(cur.R.Scale || 0);
        renderWarnings();
        return true;
      }
      return false;
    });
    fetchDualLayer("gdacs", [WARN_FEEDS.gdacs], function (j) {
      if (j && Array.isArray(j.features)) {
        state.warnings.gdacs_alert = j.features.length;
        renderWarnings();
        return true;
      }
      return false;
    });
    fetchDualLayer("neo", [WARN_FEEDS.jpl_cad], function (j) {
      if (j && Array.isArray(j.data)) {
        state.warnings.neo_cad = j.data.length;
        renderWarnings();
        return true;
      }
      return false;
    });
    renderWarnings();
  }

  api.warnFeeds = WARN_FEEDS;
  api.pullWarnings = pullWarnings;


  var ENV_FEEDS = {
    air_quality: "https://" + "open-meteo.com" + "/v1/air-quality",
    flood: "https://" + "open-meteo.com" + "/v1/flood"
  };
  var GALAMSEY_KEY = "zml_galamsey_field_marks_v1";

  state.env = {
    pm2_5_ug_m3: null,
    pm10_ug_m3: null,
    dust_ug_m3: null,
    river_discharge_m3_s: null,
    water_cn_mg_L: null,
    land_index: "LOCAL_LOG_REQUIRED",
    field_marks: []
  };

  function loadFieldMarks() {
    try {
      if (!root.localStorage) return;
      var raw = root.localStorage.getItem(GALAMSEY_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) state.env.field_marks = parsed;
    } catch (e) {}
  }

  function logGalamseyFieldMark(entry) {
    var e = entry || {};
    var cn = Number(e.cyanide_mg_L !== undefined ? e.cyanide_mg_L : NaN);
    var rec = {
      utc: new Date().toISOString(),
      lat: Number(e.lat !== undefined ? e.lat : state.gps.lat),
      lon: Number(e.lon !== undefined ? e.lon : state.gps.lon),
      cyanide_mg_L: Number.isFinite(cn) ? cn : null,
      turbidity_NTU: e.turbidity_NTU !== undefined ? Number(e.turbidity_NTU) : null,
      alert: Number.isFinite(cn) && cn > 0.07 ? "HIGH_CYANIDE_ALERT" : "FIELD_MARK",
      note: String(e.note || "Galamsey water sample")
    };
    state.env.water_cn_mg_L = rec.cyanide_mg_L;
    state.env.field_marks.unshift(rec);
    if (state.env.field_marks.length > 50) state.env.field_marks.length = 50;
    try {
      if (root.localStorage) {
        root.localStorage.setItem(GALAMSEY_KEY, JSON.stringify(state.env.field_marks));
      }
    } catch (err) {}
    renderEnvWarnings();
    return rec;
  }

  function renderEnvWarnings() {
    var el = root.document && root.document.getElementById("mcEnvFeed");
    if (!el) return;
    var ev = state.env;
    var airTxt = ev.pm2_5_ug_m3 !== null
      ? ("PM2.5=" + ev.pm2_5_ug_m3 + " PM10=" + ev.pm10_ug_m3 + " DUST=" + ev.dust_ug_m3 + " ug/m3")
      : "AIR=L2";
    var waterTxt = ev.river_discharge_m3_s !== null
      ? ("DISCHARGE=" + ev.river_discharge_m3_s + " m3/s")
      : "DISCHARGE=L2";
    var cnTxt = ev.water_cn_mg_L !== null
      ? ("CN-=" + ev.water_cn_mg_L + " mg/L" + (ev.water_cn_mg_L > 0.07 ? " [ALERT]" : ""))
      : "CN-=FIELD_ASSAY";
    el.textContent =
      new Date().toISOString() +
      " · " + airTxt +
      " · " + waterTxt +
      " · GALAMSEY " + cnTxt + " (MARKS=" + ev.field_marks.length + ")" +
      " · LAND=" + ev.land_index;
  }

  function pullEnvWarnings() {
    var aqUrl = ENV_FEEDS.air_quality +
      "?latitude=" + encodeURIComponent(state.gps.lat) +
      "&longitude=" + encodeURIComponent(state.gps.lon) +
      "&current=pm10,pm2_5,dust";
    fetchDualLayer("air_quality", [aqUrl], function (j) {
      if (j && j.current && typeof j.current.pm2_5 === "number") {
        state.env.pm2_5_ug_m3 = j.current.pm2_5;
        state.env.pm10_ug_m3 = j.current.pm10;
        state.env.dust_ug_m3 = j.current.dust;
        renderEnvWarnings();
        return true;
      }
      return false;
    });
    var flUrl = ENV_FEEDS.flood +
      "?latitude=" + encodeURIComponent(state.gps.lat) +
      "&longitude=" + encodeURIComponent(state.gps.lon) +
      "&daily=river_discharge&forecast_days=1";
    fetchDualLayer("flood", [flUrl], function (j) {
      if (j && j.daily && Array.isArray(j.daily.river_discharge) && typeof j.daily.river_discharge[0] === "number") {
        state.env.river_discharge_m3_s = j.daily.river_discharge[0];
        renderEnvWarnings();
        return true;
      }
      return false;
    });
    renderEnvWarnings();
  }

  loadFieldMarks();
  api.envFeeds = ENV_FEEDS;
  api.logGalamseyFieldMark = logGalamseyFieldMark;
  api.pullEnvWarnings = pullEnvWarnings;

  root.ZML_SAT_BRIDGE = api;
  if (typeof module === "object" && module && module.exports) {
    module.exports = api;
  }
  if (root.document) {
    api.refresh();
  }
})(typeof window !== "undefined" ? window : globalThis);

/* __c7DynamicsExported */
try {
  if (typeof computeFlux === "function" && typeof window !== "undefined") window.computeFlux = computeFlux;
  if (typeof dOmegaDt !== "undefined" && typeof window !== "undefined") window.dOmegaDt = dOmegaDt;
  if (typeof dV2dt !== "undefined" && typeof window !== "undefined") window.dV2dt = dV2dt;
} catch (e) {}
