(function () {
  var SCENERY_1000 = Object.freeze([
  {
    "id": "scn-0001",
    "name": "Sunshine",
    "category": "sun",
    "gradient": "linear-gradient(160deg,#fef08a 0%,#38bdf8 55%,#0f172a 100%)",
    "filter": "brightness(1.12) saturate(1.2)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0002",
    "name": "Raining",
    "category": "rain",
    "gradient": "linear-gradient(180deg,#334155 0%,#0f172a 65%,#020617 100%)",
    "filter": "contrast(1.08) saturate(0.82)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0003",
    "name": "Rainbow",
    "category": "sky",
    "gradient": "linear-gradient(135deg,#ef4444,#f59e0b,#eab308,#22c55e,#3b82f6,#8b5cf6)",
    "filter": "saturate(1.25)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0004",
    "name": "River bed",
    "category": "stream",
    "gradient": "linear-gradient(180deg,#0ea5e9 0%,#0369a1 55%,#78350f 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0005",
    "name": "Flower on springs",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#f472b6 0%,#34d399 48%,#0369a1 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0006",
    "name": "Flowers on moving streams",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#065f46 100%)",
    "filter": "saturate(1.2)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0007",
    "name": "Stream flowing down mountains",
    "category": "mountain",
    "gradient": "linear-gradient(180deg,#94a3b8 0%,#0284c7 55%,#0f172a 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0008",
    "name": "Stream quenching fires",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0284c7 100%)",
    "filter": "contrast(1.12)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0009",
    "name": "Stream watering plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0ea5e9 55%,#14532d 100%)",
    "filter": "saturate(1.16)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0010",
    "name": "Stream forming vapors",
    "category": "vapor",
    "gradient": "linear-gradient(180deg,#e2e8f0 0%,#38bdf8 55%,#0f172a 100%)",
    "filter": "brightness(1.08) contrast(0.96)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0011",
    "name": "Stream cooling car engines",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#0284c7 52%,#1e293b 100%)",
    "filter": "contrast(1.1)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0012",
    "name": "Clear spring stream under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0013",
    "name": "Clear spring stream in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0014",
    "name": "Clear spring stream beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0015",
    "name": "Clear spring stream over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0016",
    "name": "Clear spring stream carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0017",
    "name": "Clear spring stream drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0018",
    "name": "Clear spring stream rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0019",
    "name": "Clear spring stream quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0020",
    "name": "Clear spring stream watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0021",
    "name": "Clear spring stream rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0022",
    "name": "Clear spring stream cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0023",
    "name": "Clear spring stream shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0024",
    "name": "Clear spring stream sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0025",
    "name": "Clear spring stream winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0026",
    "name": "Clear spring stream splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0027",
    "name": "Clear spring stream feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0028",
    "name": "Clear spring stream meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0029",
    "name": "Clear spring stream reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0030",
    "name": "Clear spring stream glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0031",
    "name": "Clear spring stream swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0032",
    "name": "Clear spring stream brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0033",
    "name": "Clear spring stream carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0034",
    "name": "Clear spring stream bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0035",
    "name": "Clear spring stream gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0036",
    "name": "Clear spring stream streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0037",
    "name": "Clear spring stream catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0038",
    "name": "Clear spring stream mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0039",
    "name": "Clear spring stream rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0040",
    "name": "Clear spring stream carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0041",
    "name": "Clear spring stream rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0042",
    "name": "Clear spring stream steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0043",
    "name": "Clear spring stream pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0044",
    "name": "Clear spring stream spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0045",
    "name": "Clear spring stream trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0046",
    "name": "Clear spring stream splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0047",
    "name": "Clear spring stream tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0048",
    "name": "Clear spring stream pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0049",
    "name": "Clear spring stream racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0050",
    "name": "Clear spring stream drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0051",
    "name": "Clear spring stream cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0052",
    "name": "Clear spring stream weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0053",
    "name": "Clear spring stream tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0054",
    "name": "Clear spring stream misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0055",
    "name": "Mountain brook under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0056",
    "name": "Mountain brook in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0057",
    "name": "Mountain brook beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0058",
    "name": "Mountain brook over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0059",
    "name": "Mountain brook carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0060",
    "name": "Mountain brook drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0061",
    "name": "Mountain brook rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0062",
    "name": "Mountain brook quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0063",
    "name": "Mountain brook watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0064",
    "name": "Mountain brook rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0065",
    "name": "Mountain brook cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0066",
    "name": "Mountain brook shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0067",
    "name": "Mountain brook sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0068",
    "name": "Mountain brook winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0069",
    "name": "Mountain brook splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0070",
    "name": "Mountain brook feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0071",
    "name": "Mountain brook meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0072",
    "name": "Mountain brook reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0073",
    "name": "Mountain brook glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0074",
    "name": "Mountain brook swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0075",
    "name": "Mountain brook brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0076",
    "name": "Mountain brook carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0077",
    "name": "Mountain brook bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0078",
    "name": "Mountain brook gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0079",
    "name": "Mountain brook streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0080",
    "name": "Mountain brook catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0081",
    "name": "Mountain brook mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0082",
    "name": "Mountain brook rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0083",
    "name": "Mountain brook carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0084",
    "name": "Mountain brook rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0085",
    "name": "Mountain brook steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0086",
    "name": "Mountain brook pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0087",
    "name": "Mountain brook spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0088",
    "name": "Mountain brook trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0089",
    "name": "Mountain brook splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0090",
    "name": "Mountain brook tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0091",
    "name": "Mountain brook pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0092",
    "name": "Mountain brook racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0093",
    "name": "Mountain brook drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0094",
    "name": "Mountain brook cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0095",
    "name": "Mountain brook weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0096",
    "name": "Mountain brook tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0097",
    "name": "Mountain brook misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0098",
    "name": "Forest creek under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0099",
    "name": "Forest creek in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0100",
    "name": "Forest creek beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0101",
    "name": "Forest creek over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0102",
    "name": "Forest creek carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0103",
    "name": "Forest creek drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0104",
    "name": "Forest creek rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0105",
    "name": "Forest creek quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0106",
    "name": "Forest creek watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0107",
    "name": "Forest creek rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0108",
    "name": "Forest creek cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0109",
    "name": "Forest creek shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0110",
    "name": "Forest creek sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0111",
    "name": "Forest creek winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0112",
    "name": "Forest creek splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0113",
    "name": "Forest creek feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0114",
    "name": "Forest creek meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0115",
    "name": "Forest creek reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0116",
    "name": "Forest creek glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0117",
    "name": "Forest creek swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0118",
    "name": "Forest creek brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0119",
    "name": "Forest creek carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0120",
    "name": "Forest creek bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0121",
    "name": "Forest creek gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0122",
    "name": "Forest creek streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0123",
    "name": "Forest creek catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0124",
    "name": "Forest creek mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0125",
    "name": "Forest creek rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0126",
    "name": "Forest creek carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0127",
    "name": "Forest creek rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0128",
    "name": "Forest creek steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0129",
    "name": "Forest creek pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0130",
    "name": "Forest creek spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0131",
    "name": "Forest creek trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0132",
    "name": "Forest creek splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0133",
    "name": "Forest creek tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0134",
    "name": "Forest creek pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0135",
    "name": "Forest creek racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0136",
    "name": "Forest creek drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0137",
    "name": "Forest creek cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0138",
    "name": "Forest creek weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0139",
    "name": "Forest creek tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0140",
    "name": "Forest creek misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0141",
    "name": "Rain-fed cascade under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0142",
    "name": "Rain-fed cascade in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0143",
    "name": "Rain-fed cascade beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0144",
    "name": "Rain-fed cascade over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0145",
    "name": "Rain-fed cascade carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0146",
    "name": "Rain-fed cascade drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0147",
    "name": "Rain-fed cascade rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0148",
    "name": "Rain-fed cascade quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0149",
    "name": "Rain-fed cascade watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0150",
    "name": "Rain-fed cascade rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0151",
    "name": "Rain-fed cascade cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0152",
    "name": "Rain-fed cascade shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0153",
    "name": "Rain-fed cascade sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0154",
    "name": "Rain-fed cascade winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0155",
    "name": "Rain-fed cascade splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0156",
    "name": "Rain-fed cascade feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0157",
    "name": "Rain-fed cascade meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0158",
    "name": "Rain-fed cascade reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0159",
    "name": "Rain-fed cascade glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0160",
    "name": "Rain-fed cascade swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0161",
    "name": "Rain-fed cascade brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0162",
    "name": "Rain-fed cascade carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0163",
    "name": "Rain-fed cascade bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0164",
    "name": "Rain-fed cascade gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0165",
    "name": "Rain-fed cascade streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0166",
    "name": "Rain-fed cascade catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0167",
    "name": "Rain-fed cascade mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0168",
    "name": "Rain-fed cascade rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0169",
    "name": "Rain-fed cascade carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0170",
    "name": "Rain-fed cascade rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0171",
    "name": "Rain-fed cascade steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0172",
    "name": "Rain-fed cascade pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0173",
    "name": "Rain-fed cascade spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0174",
    "name": "Rain-fed cascade trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0175",
    "name": "Rain-fed cascade splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0176",
    "name": "Rain-fed cascade tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0177",
    "name": "Rain-fed cascade pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0178",
    "name": "Rain-fed cascade racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0179",
    "name": "Rain-fed cascade drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0180",
    "name": "Rain-fed cascade cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0181",
    "name": "Rain-fed cascade weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0182",
    "name": "Rain-fed cascade tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0183",
    "name": "Rain-fed cascade misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0184",
    "name": "Mist waterfall under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0185",
    "name": "Mist waterfall in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0186",
    "name": "Mist waterfall beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0187",
    "name": "Mist waterfall over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0188",
    "name": "Mist waterfall carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0189",
    "name": "Mist waterfall drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0190",
    "name": "Mist waterfall rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0191",
    "name": "Mist waterfall quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0192",
    "name": "Mist waterfall watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0193",
    "name": "Mist waterfall rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0194",
    "name": "Mist waterfall cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0195",
    "name": "Mist waterfall shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0196",
    "name": "Mist waterfall sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0197",
    "name": "Mist waterfall winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0198",
    "name": "Mist waterfall splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0199",
    "name": "Mist waterfall feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0200",
    "name": "Mist waterfall meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0201",
    "name": "Mist waterfall reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0202",
    "name": "Mist waterfall glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0203",
    "name": "Mist waterfall swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0204",
    "name": "Mist waterfall brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0205",
    "name": "Mist waterfall carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0206",
    "name": "Mist waterfall bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0207",
    "name": "Mist waterfall gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0208",
    "name": "Mist waterfall streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0209",
    "name": "Mist waterfall catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0210",
    "name": "Mist waterfall mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0211",
    "name": "Mist waterfall rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0212",
    "name": "Mist waterfall carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0213",
    "name": "Mist waterfall rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0214",
    "name": "Mist waterfall steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0215",
    "name": "Mist waterfall pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0216",
    "name": "Mist waterfall spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0217",
    "name": "Mist waterfall trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0218",
    "name": "Mist waterfall splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0219",
    "name": "Mist waterfall tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0220",
    "name": "Mist waterfall pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0221",
    "name": "Mist waterfall racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0222",
    "name": "Mist waterfall drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0223",
    "name": "Mist waterfall cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0224",
    "name": "Mist waterfall weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0225",
    "name": "Mist waterfall tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0226",
    "name": "Mist waterfall misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0227",
    "name": "Sunlit rapids under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0228",
    "name": "Sunlit rapids in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0229",
    "name": "Sunlit rapids beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0230",
    "name": "Sunlit rapids over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0231",
    "name": "Sunlit rapids carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0232",
    "name": "Sunlit rapids drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0233",
    "name": "Sunlit rapids rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0234",
    "name": "Sunlit rapids quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0235",
    "name": "Sunlit rapids watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0236",
    "name": "Sunlit rapids rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0237",
    "name": "Sunlit rapids cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0238",
    "name": "Sunlit rapids shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0239",
    "name": "Sunlit rapids sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0240",
    "name": "Sunlit rapids winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0241",
    "name": "Sunlit rapids splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0242",
    "name": "Sunlit rapids feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0243",
    "name": "Sunlit rapids meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0244",
    "name": "Sunlit rapids reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0245",
    "name": "Sunlit rapids glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0246",
    "name": "Sunlit rapids swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0247",
    "name": "Sunlit rapids brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0248",
    "name": "Sunlit rapids carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0249",
    "name": "Sunlit rapids bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0250",
    "name": "Sunlit rapids gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0251",
    "name": "Sunlit rapids streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0252",
    "name": "Sunlit rapids catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0253",
    "name": "Sunlit rapids mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0254",
    "name": "Sunlit rapids rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0255",
    "name": "Sunlit rapids carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0256",
    "name": "Sunlit rapids rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0257",
    "name": "Sunlit rapids steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0258",
    "name": "Sunlit rapids pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0259",
    "name": "Sunlit rapids spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0260",
    "name": "Sunlit rapids trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0261",
    "name": "Sunlit rapids splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0262",
    "name": "Sunlit rapids tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0263",
    "name": "Sunlit rapids pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0264",
    "name": "Sunlit rapids racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0265",
    "name": "Sunlit rapids drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0266",
    "name": "Sunlit rapids cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0267",
    "name": "Sunlit rapids weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0268",
    "name": "Sunlit rapids tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0269",
    "name": "Sunlit rapids misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0270",
    "name": "Lotus pond stream under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0271",
    "name": "Lotus pond stream in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0272",
    "name": "Lotus pond stream beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0273",
    "name": "Lotus pond stream over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0274",
    "name": "Lotus pond stream carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0275",
    "name": "Lotus pond stream drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0276",
    "name": "Lotus pond stream rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0277",
    "name": "Lotus pond stream quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0278",
    "name": "Lotus pond stream watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0279",
    "name": "Lotus pond stream rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0280",
    "name": "Lotus pond stream cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0281",
    "name": "Lotus pond stream shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0282",
    "name": "Lotus pond stream sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0283",
    "name": "Lotus pond stream winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0284",
    "name": "Lotus pond stream splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0285",
    "name": "Lotus pond stream feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0286",
    "name": "Lotus pond stream meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0287",
    "name": "Lotus pond stream reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0288",
    "name": "Lotus pond stream glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0289",
    "name": "Lotus pond stream swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0290",
    "name": "Lotus pond stream brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0291",
    "name": "Lotus pond stream carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0292",
    "name": "Lotus pond stream bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0293",
    "name": "Lotus pond stream gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0294",
    "name": "Lotus pond stream streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0295",
    "name": "Lotus pond stream catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0296",
    "name": "Lotus pond stream mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0297",
    "name": "Lotus pond stream rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0298",
    "name": "Lotus pond stream carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0299",
    "name": "Lotus pond stream rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0300",
    "name": "Lotus pond stream steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0301",
    "name": "Lotus pond stream pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0302",
    "name": "Lotus pond stream spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0303",
    "name": "Lotus pond stream trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0304",
    "name": "Lotus pond stream splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0305",
    "name": "Lotus pond stream tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0306",
    "name": "Lotus pond stream pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0307",
    "name": "Lotus pond stream racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0308",
    "name": "Lotus pond stream drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0309",
    "name": "Lotus pond stream cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0310",
    "name": "Lotus pond stream weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0311",
    "name": "Lotus pond stream tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0312",
    "name": "Lotus pond stream misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0313",
    "name": "Fern gully brook under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0314",
    "name": "Fern gully brook in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0315",
    "name": "Fern gully brook beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0316",
    "name": "Fern gully brook over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0317",
    "name": "Fern gully brook carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0318",
    "name": "Fern gully brook drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0319",
    "name": "Fern gully brook rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0320",
    "name": "Fern gully brook quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0321",
    "name": "Fern gully brook watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0322",
    "name": "Fern gully brook rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0323",
    "name": "Fern gully brook cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0324",
    "name": "Fern gully brook shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0325",
    "name": "Fern gully brook sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0326",
    "name": "Fern gully brook winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0327",
    "name": "Fern gully brook splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0328",
    "name": "Fern gully brook feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0329",
    "name": "Fern gully brook meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0330",
    "name": "Fern gully brook reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0331",
    "name": "Fern gully brook glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0332",
    "name": "Fern gully brook swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0333",
    "name": "Fern gully brook brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0334",
    "name": "Fern gully brook carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0335",
    "name": "Fern gully brook bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0336",
    "name": "Fern gully brook gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0337",
    "name": "Fern gully brook streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0338",
    "name": "Fern gully brook catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0339",
    "name": "Fern gully brook mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0340",
    "name": "Fern gully brook rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0341",
    "name": "Fern gully brook carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0342",
    "name": "Fern gully brook rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0343",
    "name": "Fern gully brook steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0344",
    "name": "Fern gully brook pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0345",
    "name": "Fern gully brook spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0346",
    "name": "Fern gully brook trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0347",
    "name": "Fern gully brook splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0348",
    "name": "Fern gully brook tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0349",
    "name": "Fern gully brook pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0350",
    "name": "Fern gully brook racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0351",
    "name": "Fern gully brook drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0352",
    "name": "Fern gully brook cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0353",
    "name": "Fern gully brook weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0354",
    "name": "Fern gully brook tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0355",
    "name": "Fern gully brook misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0356",
    "name": "Basalt canyon river under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0357",
    "name": "Basalt canyon river in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0358",
    "name": "Basalt canyon river beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0359",
    "name": "Basalt canyon river over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0360",
    "name": "Basalt canyon river carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0361",
    "name": "Basalt canyon river drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0362",
    "name": "Basalt canyon river rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0363",
    "name": "Basalt canyon river quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0364",
    "name": "Basalt canyon river watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0365",
    "name": "Basalt canyon river rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0366",
    "name": "Basalt canyon river cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0367",
    "name": "Basalt canyon river shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0368",
    "name": "Basalt canyon river sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0369",
    "name": "Basalt canyon river winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0370",
    "name": "Basalt canyon river splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0371",
    "name": "Basalt canyon river feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0372",
    "name": "Basalt canyon river meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0373",
    "name": "Basalt canyon river reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0374",
    "name": "Basalt canyon river glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0375",
    "name": "Basalt canyon river swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0376",
    "name": "Basalt canyon river brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0377",
    "name": "Basalt canyon river carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0378",
    "name": "Basalt canyon river bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0379",
    "name": "Basalt canyon river gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0380",
    "name": "Basalt canyon river streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0381",
    "name": "Basalt canyon river catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0382",
    "name": "Basalt canyon river mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0383",
    "name": "Basalt canyon river rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0384",
    "name": "Basalt canyon river carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0385",
    "name": "Basalt canyon river rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0386",
    "name": "Basalt canyon river steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0387",
    "name": "Basalt canyon river pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0388",
    "name": "Basalt canyon river spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0389",
    "name": "Basalt canyon river trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0390",
    "name": "Basalt canyon river splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0391",
    "name": "Basalt canyon river tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0392",
    "name": "Basalt canyon river pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0393",
    "name": "Basalt canyon river racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0394",
    "name": "Basalt canyon river drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0395",
    "name": "Basalt canyon river cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0396",
    "name": "Basalt canyon river weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0397",
    "name": "Basalt canyon river tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0398",
    "name": "Basalt canyon river misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0399",
    "name": "Glacial melt stream under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0400",
    "name": "Glacial melt stream in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0401",
    "name": "Glacial melt stream beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0402",
    "name": "Glacial melt stream over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0403",
    "name": "Glacial melt stream carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0404",
    "name": "Glacial melt stream drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0405",
    "name": "Glacial melt stream rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0406",
    "name": "Glacial melt stream quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0407",
    "name": "Glacial melt stream watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0408",
    "name": "Glacial melt stream rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0409",
    "name": "Glacial melt stream cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0410",
    "name": "Glacial melt stream shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0411",
    "name": "Glacial melt stream sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0412",
    "name": "Glacial melt stream winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0413",
    "name": "Glacial melt stream splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0414",
    "name": "Glacial melt stream feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0415",
    "name": "Glacial melt stream meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0416",
    "name": "Glacial melt stream reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0417",
    "name": "Glacial melt stream glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0418",
    "name": "Glacial melt stream swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0419",
    "name": "Glacial melt stream brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0420",
    "name": "Glacial melt stream carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0421",
    "name": "Glacial melt stream bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0422",
    "name": "Glacial melt stream gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0423",
    "name": "Glacial melt stream streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0424",
    "name": "Glacial melt stream catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0425",
    "name": "Glacial melt stream mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0426",
    "name": "Glacial melt stream rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0427",
    "name": "Glacial melt stream carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0428",
    "name": "Glacial melt stream rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0429",
    "name": "Glacial melt stream steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0430",
    "name": "Glacial melt stream pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0431",
    "name": "Glacial melt stream spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0432",
    "name": "Glacial melt stream trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0433",
    "name": "Glacial melt stream splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0434",
    "name": "Glacial melt stream tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0435",
    "name": "Glacial melt stream pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0436",
    "name": "Glacial melt stream racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0437",
    "name": "Glacial melt stream drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0438",
    "name": "Glacial melt stream cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0439",
    "name": "Glacial melt stream weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0440",
    "name": "Glacial melt stream tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0441",
    "name": "Glacial melt stream misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0442",
    "name": "Mossy stone creek under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0443",
    "name": "Mossy stone creek in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0444",
    "name": "Mossy stone creek beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0445",
    "name": "Mossy stone creek over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0446",
    "name": "Mossy stone creek carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0447",
    "name": "Mossy stone creek drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0448",
    "name": "Mossy stone creek rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0449",
    "name": "Mossy stone creek quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0450",
    "name": "Mossy stone creek watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0451",
    "name": "Mossy stone creek rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0452",
    "name": "Mossy stone creek cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0453",
    "name": "Mossy stone creek shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0454",
    "name": "Mossy stone creek sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0455",
    "name": "Mossy stone creek winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0456",
    "name": "Mossy stone creek splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0457",
    "name": "Mossy stone creek feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0458",
    "name": "Mossy stone creek meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0459",
    "name": "Mossy stone creek reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0460",
    "name": "Mossy stone creek glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0461",
    "name": "Mossy stone creek swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0462",
    "name": "Mossy stone creek brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0463",
    "name": "Mossy stone creek carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0464",
    "name": "Mossy stone creek bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0465",
    "name": "Mossy stone creek gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0466",
    "name": "Mossy stone creek streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0467",
    "name": "Mossy stone creek catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0468",
    "name": "Mossy stone creek mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0469",
    "name": "Mossy stone creek rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0470",
    "name": "Mossy stone creek carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0471",
    "name": "Mossy stone creek rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0472",
    "name": "Mossy stone creek steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0473",
    "name": "Mossy stone creek pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0474",
    "name": "Mossy stone creek spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0475",
    "name": "Mossy stone creek trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0476",
    "name": "Mossy stone creek splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0477",
    "name": "Mossy stone creek tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0478",
    "name": "Mossy stone creek pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0479",
    "name": "Mossy stone creek racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0480",
    "name": "Mossy stone creek drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0481",
    "name": "Mossy stone creek cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0482",
    "name": "Mossy stone creek weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0483",
    "name": "Mossy stone creek tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0484",
    "name": "Mossy stone creek misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0485",
    "name": "Terrace irrigation stream under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0486",
    "name": "Terrace irrigation stream in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0487",
    "name": "Terrace irrigation stream beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0488",
    "name": "Terrace irrigation stream over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0489",
    "name": "Terrace irrigation stream carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0490",
    "name": "Terrace irrigation stream drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0491",
    "name": "Terrace irrigation stream rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0492",
    "name": "Terrace irrigation stream quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0493",
    "name": "Terrace irrigation stream watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0494",
    "name": "Terrace irrigation stream rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0495",
    "name": "Terrace irrigation stream cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0496",
    "name": "Terrace irrigation stream shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0497",
    "name": "Terrace irrigation stream sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0498",
    "name": "Terrace irrigation stream winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0499",
    "name": "Terrace irrigation stream splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0500",
    "name": "Terrace irrigation stream feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0501",
    "name": "Terrace irrigation stream meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0502",
    "name": "Terrace irrigation stream reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0503",
    "name": "Terrace irrigation stream glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0504",
    "name": "Terrace irrigation stream swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0505",
    "name": "Terrace irrigation stream brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0506",
    "name": "Terrace irrigation stream carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0507",
    "name": "Terrace irrigation stream bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0508",
    "name": "Terrace irrigation stream gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0509",
    "name": "Terrace irrigation stream streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0510",
    "name": "Terrace irrigation stream catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0511",
    "name": "Terrace irrigation stream mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0512",
    "name": "Terrace irrigation stream rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0513",
    "name": "Terrace irrigation stream carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0514",
    "name": "Terrace irrigation stream rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0515",
    "name": "Terrace irrigation stream steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0516",
    "name": "Terrace irrigation stream pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0517",
    "name": "Terrace irrigation stream spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0518",
    "name": "Terrace irrigation stream trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0519",
    "name": "Terrace irrigation stream splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0520",
    "name": "Terrace irrigation stream tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0521",
    "name": "Terrace irrigation stream pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0522",
    "name": "Terrace irrigation stream racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0523",
    "name": "Terrace irrigation stream drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0524",
    "name": "Terrace irrigation stream cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0525",
    "name": "Terrace irrigation stream weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0526",
    "name": "Terrace irrigation stream tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0527",
    "name": "Terrace irrigation stream misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0528",
    "name": "Meadow canal under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0529",
    "name": "Meadow canal in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0530",
    "name": "Meadow canal beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0531",
    "name": "Meadow canal over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0532",
    "name": "Meadow canal carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0533",
    "name": "Meadow canal drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0534",
    "name": "Meadow canal rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0535",
    "name": "Meadow canal quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0536",
    "name": "Meadow canal watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0537",
    "name": "Meadow canal rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0538",
    "name": "Meadow canal cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0539",
    "name": "Meadow canal shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0540",
    "name": "Meadow canal sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0541",
    "name": "Meadow canal winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0542",
    "name": "Meadow canal splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0543",
    "name": "Meadow canal feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0544",
    "name": "Meadow canal meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0545",
    "name": "Meadow canal reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0546",
    "name": "Meadow canal glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0547",
    "name": "Meadow canal swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0548",
    "name": "Meadow canal brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0549",
    "name": "Meadow canal carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0550",
    "name": "Meadow canal bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0551",
    "name": "Meadow canal gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0552",
    "name": "Meadow canal streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0553",
    "name": "Meadow canal catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0554",
    "name": "Meadow canal mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0555",
    "name": "Meadow canal rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0556",
    "name": "Meadow canal carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0557",
    "name": "Meadow canal rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0558",
    "name": "Meadow canal steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0559",
    "name": "Meadow canal pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0560",
    "name": "Meadow canal spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0561",
    "name": "Meadow canal trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0562",
    "name": "Meadow canal splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0563",
    "name": "Meadow canal tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0564",
    "name": "Meadow canal pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0565",
    "name": "Meadow canal racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0566",
    "name": "Meadow canal drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0567",
    "name": "Meadow canal cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0568",
    "name": "Meadow canal weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0569",
    "name": "Meadow canal tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0570",
    "name": "Meadow canal misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0571",
    "name": "Volcanic thermal spring under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0572",
    "name": "Volcanic thermal spring in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0573",
    "name": "Volcanic thermal spring beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0574",
    "name": "Volcanic thermal spring over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0575",
    "name": "Volcanic thermal spring carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0576",
    "name": "Volcanic thermal spring drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0577",
    "name": "Volcanic thermal spring rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0578",
    "name": "Volcanic thermal spring quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0579",
    "name": "Volcanic thermal spring watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0580",
    "name": "Volcanic thermal spring rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0581",
    "name": "Volcanic thermal spring cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0582",
    "name": "Volcanic thermal spring shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0583",
    "name": "Volcanic thermal spring sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0584",
    "name": "Volcanic thermal spring winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0585",
    "name": "Volcanic thermal spring splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0586",
    "name": "Volcanic thermal spring feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0587",
    "name": "Volcanic thermal spring meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0588",
    "name": "Volcanic thermal spring reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0589",
    "name": "Volcanic thermal spring glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0590",
    "name": "Volcanic thermal spring swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0591",
    "name": "Volcanic thermal spring brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0592",
    "name": "Volcanic thermal spring carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0593",
    "name": "Volcanic thermal spring bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0594",
    "name": "Volcanic thermal spring gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0595",
    "name": "Volcanic thermal spring streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0596",
    "name": "Volcanic thermal spring catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0597",
    "name": "Volcanic thermal spring mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0598",
    "name": "Volcanic thermal spring rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0599",
    "name": "Volcanic thermal spring carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0600",
    "name": "Volcanic thermal spring rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0601",
    "name": "Volcanic thermal spring steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0602",
    "name": "Volcanic thermal spring pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0603",
    "name": "Volcanic thermal spring spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0604",
    "name": "Volcanic thermal spring trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0605",
    "name": "Volcanic thermal spring splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0606",
    "name": "Volcanic thermal spring tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0607",
    "name": "Volcanic thermal spring pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0608",
    "name": "Volcanic thermal spring racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0609",
    "name": "Volcanic thermal spring drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0610",
    "name": "Volcanic thermal spring cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0611",
    "name": "Volcanic thermal spring weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0612",
    "name": "Volcanic thermal spring tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0613",
    "name": "Volcanic thermal spring misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0614",
    "name": "Tidal estuary channel under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0615",
    "name": "Tidal estuary channel in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0616",
    "name": "Tidal estuary channel beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0617",
    "name": "Tidal estuary channel over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0618",
    "name": "Tidal estuary channel carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0619",
    "name": "Tidal estuary channel drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0620",
    "name": "Tidal estuary channel rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0621",
    "name": "Tidal estuary channel quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0622",
    "name": "Tidal estuary channel watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0623",
    "name": "Tidal estuary channel rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0624",
    "name": "Tidal estuary channel cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0625",
    "name": "Tidal estuary channel shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0626",
    "name": "Tidal estuary channel sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0627",
    "name": "Tidal estuary channel winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0628",
    "name": "Tidal estuary channel splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0629",
    "name": "Tidal estuary channel feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0630",
    "name": "Tidal estuary channel meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0631",
    "name": "Tidal estuary channel reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0632",
    "name": "Tidal estuary channel glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0633",
    "name": "Tidal estuary channel swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0634",
    "name": "Tidal estuary channel brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0635",
    "name": "Tidal estuary channel carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0636",
    "name": "Tidal estuary channel bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0637",
    "name": "Tidal estuary channel gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0638",
    "name": "Tidal estuary channel streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0639",
    "name": "Tidal estuary channel catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0640",
    "name": "Tidal estuary channel mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0641",
    "name": "Tidal estuary channel rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0642",
    "name": "Tidal estuary channel carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0643",
    "name": "Tidal estuary channel rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0644",
    "name": "Tidal estuary channel steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0645",
    "name": "Tidal estuary channel pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0646",
    "name": "Tidal estuary channel spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0647",
    "name": "Tidal estuary channel trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0648",
    "name": "Tidal estuary channel splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0649",
    "name": "Tidal estuary channel tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0650",
    "name": "Tidal estuary channel pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0651",
    "name": "Tidal estuary channel racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0652",
    "name": "Tidal estuary channel drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0653",
    "name": "Tidal estuary channel cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0654",
    "name": "Tidal estuary channel weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0655",
    "name": "Tidal estuary channel tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0656",
    "name": "Tidal estuary channel misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0657",
    "name": "Savanna oasis stream under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0658",
    "name": "Savanna oasis stream in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0659",
    "name": "Savanna oasis stream beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0660",
    "name": "Savanna oasis stream over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0661",
    "name": "Savanna oasis stream carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0662",
    "name": "Savanna oasis stream drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0663",
    "name": "Savanna oasis stream rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0664",
    "name": "Savanna oasis stream quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0665",
    "name": "Savanna oasis stream watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0666",
    "name": "Savanna oasis stream rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0667",
    "name": "Savanna oasis stream cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0668",
    "name": "Savanna oasis stream shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0669",
    "name": "Savanna oasis stream sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0670",
    "name": "Savanna oasis stream winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0671",
    "name": "Savanna oasis stream splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0672",
    "name": "Savanna oasis stream feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0673",
    "name": "Savanna oasis stream meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0674",
    "name": "Savanna oasis stream reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0675",
    "name": "Savanna oasis stream glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0676",
    "name": "Savanna oasis stream swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0677",
    "name": "Savanna oasis stream brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0678",
    "name": "Savanna oasis stream carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0679",
    "name": "Savanna oasis stream bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0680",
    "name": "Savanna oasis stream gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0681",
    "name": "Savanna oasis stream streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0682",
    "name": "Savanna oasis stream catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0683",
    "name": "Savanna oasis stream mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0684",
    "name": "Savanna oasis stream rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0685",
    "name": "Savanna oasis stream carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0686",
    "name": "Savanna oasis stream rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0687",
    "name": "Savanna oasis stream steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0688",
    "name": "Savanna oasis stream pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0689",
    "name": "Savanna oasis stream spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0690",
    "name": "Savanna oasis stream trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0691",
    "name": "Savanna oasis stream splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0692",
    "name": "Savanna oasis stream tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0693",
    "name": "Savanna oasis stream pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0694",
    "name": "Savanna oasis stream racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0695",
    "name": "Savanna oasis stream drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0696",
    "name": "Savanna oasis stream cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0697",
    "name": "Savanna oasis stream weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0698",
    "name": "Savanna oasis stream tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0699",
    "name": "Savanna oasis stream misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0700",
    "name": "Highland tarn outflow under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0701",
    "name": "Highland tarn outflow in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0702",
    "name": "Highland tarn outflow beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0703",
    "name": "Highland tarn outflow over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0704",
    "name": "Highland tarn outflow carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0705",
    "name": "Highland tarn outflow drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0706",
    "name": "Highland tarn outflow rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0707",
    "name": "Highland tarn outflow quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0708",
    "name": "Highland tarn outflow watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0709",
    "name": "Highland tarn outflow rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0710",
    "name": "Highland tarn outflow cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0711",
    "name": "Highland tarn outflow shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0712",
    "name": "Highland tarn outflow sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0713",
    "name": "Highland tarn outflow winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0714",
    "name": "Highland tarn outflow splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0715",
    "name": "Highland tarn outflow feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0716",
    "name": "Highland tarn outflow meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0717",
    "name": "Highland tarn outflow reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0718",
    "name": "Highland tarn outflow glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0719",
    "name": "Highland tarn outflow swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0720",
    "name": "Highland tarn outflow brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0721",
    "name": "Highland tarn outflow carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0722",
    "name": "Highland tarn outflow bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0723",
    "name": "Highland tarn outflow gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0724",
    "name": "Highland tarn outflow streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0725",
    "name": "Highland tarn outflow catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0726",
    "name": "Highland tarn outflow mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0727",
    "name": "Highland tarn outflow rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0728",
    "name": "Highland tarn outflow carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0729",
    "name": "Highland tarn outflow rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0730",
    "name": "Highland tarn outflow steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0731",
    "name": "Highland tarn outflow pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0732",
    "name": "Highland tarn outflow spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0733",
    "name": "Highland tarn outflow trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0734",
    "name": "Highland tarn outflow splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0735",
    "name": "Highland tarn outflow tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0736",
    "name": "Highland tarn outflow pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0737",
    "name": "Highland tarn outflow racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0738",
    "name": "Highland tarn outflow drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0739",
    "name": "Highland tarn outflow cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0740",
    "name": "Highland tarn outflow weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0741",
    "name": "Highland tarn outflow tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0742",
    "name": "Highland tarn outflow misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0743",
    "name": "Bamboo grove brook under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0744",
    "name": "Bamboo grove brook in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0745",
    "name": "Bamboo grove brook beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0746",
    "name": "Bamboo grove brook over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0747",
    "name": "Bamboo grove brook carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0748",
    "name": "Bamboo grove brook drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0749",
    "name": "Bamboo grove brook rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0750",
    "name": "Bamboo grove brook quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0751",
    "name": "Bamboo grove brook watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0752",
    "name": "Bamboo grove brook rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0753",
    "name": "Bamboo grove brook cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0754",
    "name": "Bamboo grove brook shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0755",
    "name": "Bamboo grove brook sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0756",
    "name": "Bamboo grove brook winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0757",
    "name": "Bamboo grove brook splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0758",
    "name": "Bamboo grove brook feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0759",
    "name": "Bamboo grove brook meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0760",
    "name": "Bamboo grove brook reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0761",
    "name": "Bamboo grove brook glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0762",
    "name": "Bamboo grove brook swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0763",
    "name": "Bamboo grove brook brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0764",
    "name": "Bamboo grove brook carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0765",
    "name": "Bamboo grove brook bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0766",
    "name": "Bamboo grove brook gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0767",
    "name": "Bamboo grove brook streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0768",
    "name": "Bamboo grove brook catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0769",
    "name": "Bamboo grove brook mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0770",
    "name": "Bamboo grove brook rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0771",
    "name": "Bamboo grove brook carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0772",
    "name": "Bamboo grove brook rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0773",
    "name": "Bamboo grove brook steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0774",
    "name": "Bamboo grove brook pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0775",
    "name": "Bamboo grove brook spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0776",
    "name": "Bamboo grove brook trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0777",
    "name": "Bamboo grove brook splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0778",
    "name": "Bamboo grove brook tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0779",
    "name": "Bamboo grove brook pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0780",
    "name": "Bamboo grove brook racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0781",
    "name": "Bamboo grove brook drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0782",
    "name": "Bamboo grove brook cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0783",
    "name": "Bamboo grove brook weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0784",
    "name": "Bamboo grove brook tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0785",
    "name": "Bamboo grove brook misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0786",
    "name": "Driftwood river bend under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0787",
    "name": "Driftwood river bend in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0788",
    "name": "Driftwood river bend beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0789",
    "name": "Driftwood river bend over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0790",
    "name": "Driftwood river bend carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0791",
    "name": "Driftwood river bend drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0792",
    "name": "Driftwood river bend rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0793",
    "name": "Driftwood river bend quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0794",
    "name": "Driftwood river bend watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0795",
    "name": "Driftwood river bend rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0796",
    "name": "Driftwood river bend cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0797",
    "name": "Driftwood river bend shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0798",
    "name": "Driftwood river bend sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0799",
    "name": "Driftwood river bend winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0800",
    "name": "Driftwood river bend splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0801",
    "name": "Driftwood river bend feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0802",
    "name": "Driftwood river bend meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0803",
    "name": "Driftwood river bend reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0804",
    "name": "Driftwood river bend glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0805",
    "name": "Driftwood river bend swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0806",
    "name": "Driftwood river bend brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0807",
    "name": "Driftwood river bend carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0808",
    "name": "Driftwood river bend bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0809",
    "name": "Driftwood river bend gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0810",
    "name": "Driftwood river bend streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0811",
    "name": "Driftwood river bend catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0812",
    "name": "Driftwood river bend mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0813",
    "name": "Driftwood river bend rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0814",
    "name": "Driftwood river bend carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0815",
    "name": "Driftwood river bend rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0816",
    "name": "Driftwood river bend steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0817",
    "name": "Driftwood river bend pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0818",
    "name": "Driftwood river bend spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0819",
    "name": "Driftwood river bend trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0820",
    "name": "Driftwood river bend splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0821",
    "name": "Driftwood river bend tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0822",
    "name": "Driftwood river bend pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0823",
    "name": "Driftwood river bend racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0824",
    "name": "Driftwood river bend drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0825",
    "name": "Driftwood river bend cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0826",
    "name": "Driftwood river bend weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0827",
    "name": "Driftwood river bend tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0828",
    "name": "Driftwood river bend misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0829",
    "name": "Pebble shallow stream under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0830",
    "name": "Pebble shallow stream in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0831",
    "name": "Pebble shallow stream beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0832",
    "name": "Pebble shallow stream over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0833",
    "name": "Pebble shallow stream carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0834",
    "name": "Pebble shallow stream drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0835",
    "name": "Pebble shallow stream rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0836",
    "name": "Pebble shallow stream quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0837",
    "name": "Pebble shallow stream watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0838",
    "name": "Pebble shallow stream rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0839",
    "name": "Pebble shallow stream cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0840",
    "name": "Pebble shallow stream shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0841",
    "name": "Pebble shallow stream sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0842",
    "name": "Pebble shallow stream winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0843",
    "name": "Pebble shallow stream splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0844",
    "name": "Pebble shallow stream feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0845",
    "name": "Pebble shallow stream meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0846",
    "name": "Pebble shallow stream reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0847",
    "name": "Pebble shallow stream glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0848",
    "name": "Pebble shallow stream swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0849",
    "name": "Pebble shallow stream brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0850",
    "name": "Pebble shallow stream carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0851",
    "name": "Pebble shallow stream bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0852",
    "name": "Pebble shallow stream gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0853",
    "name": "Pebble shallow stream streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0854",
    "name": "Pebble shallow stream catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0855",
    "name": "Pebble shallow stream mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0856",
    "name": "Pebble shallow stream rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0857",
    "name": "Pebble shallow stream carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0858",
    "name": "Pebble shallow stream rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0859",
    "name": "Pebble shallow stream steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0860",
    "name": "Pebble shallow stream pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0861",
    "name": "Pebble shallow stream spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0862",
    "name": "Pebble shallow stream trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0863",
    "name": "Pebble shallow stream splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0864",
    "name": "Pebble shallow stream tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0865",
    "name": "Pebble shallow stream pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0866",
    "name": "Pebble shallow stream racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0867",
    "name": "Pebble shallow stream drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0868",
    "name": "Pebble shallow stream cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0869",
    "name": "Pebble shallow stream weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0870",
    "name": "Pebble shallow stream tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0871",
    "name": "Pebble shallow stream misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0872",
    "name": "Dewy valley rill under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0873",
    "name": "Dewy valley rill in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0874",
    "name": "Dewy valley rill beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0875",
    "name": "Dewy valley rill over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0876",
    "name": "Dewy valley rill carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0877",
    "name": "Dewy valley rill drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0878",
    "name": "Dewy valley rill rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0879",
    "name": "Dewy valley rill quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0880",
    "name": "Dewy valley rill watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0881",
    "name": "Dewy valley rill rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0882",
    "name": "Dewy valley rill cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0883",
    "name": "Dewy valley rill shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0884",
    "name": "Dewy valley rill sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0885",
    "name": "Dewy valley rill winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0886",
    "name": "Dewy valley rill splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0887",
    "name": "Dewy valley rill feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0888",
    "name": "Dewy valley rill meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0889",
    "name": "Dewy valley rill reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0890",
    "name": "Dewy valley rill glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0891",
    "name": "Dewy valley rill swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0892",
    "name": "Dewy valley rill brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0893",
    "name": "Dewy valley rill carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0894",
    "name": "Dewy valley rill bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0895",
    "name": "Dewy valley rill gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0896",
    "name": "Dewy valley rill streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0897",
    "name": "Dewy valley rill catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0898",
    "name": "Dewy valley rill mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0899",
    "name": "Dewy valley rill rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0900",
    "name": "Dewy valley rill carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0901",
    "name": "Dewy valley rill rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0902",
    "name": "Dewy valley rill steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0903",
    "name": "Dewy valley rill pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0904",
    "name": "Dewy valley rill spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0905",
    "name": "Dewy valley rill trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0906",
    "name": "Dewy valley rill splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0907",
    "name": "Dewy valley rill tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0908",
    "name": "Dewy valley rill pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0909",
    "name": "Dewy valley rill racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0910",
    "name": "Dewy valley rill drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0911",
    "name": "Dewy valley rill cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0912",
    "name": "Dewy valley rill weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0913",
    "name": "Dewy valley rill tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0914",
    "name": "Dewy valley rill misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0915",
    "name": "Red-clay river channel under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0916",
    "name": "Red-clay river channel in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0917",
    "name": "Red-clay river channel beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0918",
    "name": "Red-clay river channel over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0919",
    "name": "Red-clay river channel carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0920",
    "name": "Red-clay river channel drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0921",
    "name": "Red-clay river channel rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0922",
    "name": "Red-clay river channel quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0923",
    "name": "Red-clay river channel watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0924",
    "name": "Red-clay river channel rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0925",
    "name": "Red-clay river channel cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0926",
    "name": "Red-clay river channel shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0927",
    "name": "Red-clay river channel sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0928",
    "name": "Red-clay river channel winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0929",
    "name": "Red-clay river channel splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0930",
    "name": "Red-clay river channel feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0931",
    "name": "Red-clay river channel meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0932",
    "name": "Red-clay river channel reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0933",
    "name": "Red-clay river channel glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0934",
    "name": "Red-clay river channel swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0935",
    "name": "Red-clay river channel brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0936",
    "name": "Red-clay river channel carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0937",
    "name": "Red-clay river channel bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0938",
    "name": "Red-clay river channel gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0939",
    "name": "Red-clay river channel streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0940",
    "name": "Red-clay river channel catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0941",
    "name": "Red-clay river channel mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0942",
    "name": "Red-clay river channel rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0943",
    "name": "Red-clay river channel carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0944",
    "name": "Red-clay river channel rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0945",
    "name": "Red-clay river channel steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0946",
    "name": "Red-clay river channel pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0947",
    "name": "Red-clay river channel spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0948",
    "name": "Red-clay river channel trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0949",
    "name": "Red-clay river channel splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0950",
    "name": "Red-clay river channel tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0951",
    "name": "Red-clay river channel pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0952",
    "name": "Red-clay river channel racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0953",
    "name": "Red-clay river channel drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0954",
    "name": "Red-clay river channel cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0955",
    "name": "Red-clay river channel weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0956",
    "name": "Red-clay river channel tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0957",
    "name": "Red-clay river channel misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0958",
    "name": "Cedar ridge creek under golden sunshine",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0959",
    "name": "Cedar ridge creek in warm monsoon rain",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0960",
    "name": "Cedar ridge creek beneath a double rainbow",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0961",
    "name": "Cedar ridge creek over smooth river bed stones",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0962",
    "name": "Cedar ridge creek carrying floating wild blossoms",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0963",
    "name": "Cedar ridge creek drifting petals on moving currents",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0964",
    "name": "Cedar ridge creek rushing down steep mountain slopes",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0965",
    "name": "Cedar ridge creek quenching glowing forest embers",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0966",
    "name": "Cedar ridge creek watering riverbank plants and flowers",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0967",
    "name": "Cedar ridge creek rising into cool silver vapors",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0968",
    "name": "Cedar ridge creek cooling steaming engine blocks",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0969",
    "name": "Cedar ridge creek shimmering with morning mist",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0970",
    "name": "Cedar ridge creek sparkling under equatorial sun",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0971",
    "name": "Cedar ridge creek winding past green reeds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0972",
    "name": "Cedar ridge creek splitting around granite boulders",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0973",
    "name": "Cedar ridge creek feeding terraced hillside gardens",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0974",
    "name": "Cedar ridge creek meeting cool ocean spray",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0975",
    "name": "Cedar ridge creek reflecting twilight clouds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0976",
    "name": "Cedar ridge creek glowing under starlit skies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0977",
    "name": "Cedar ridge creek swirling through limestone pools",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0978",
    "name": "Cedar ridge creek brushing low willow branches",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0979",
    "name": "Cedar ridge creek carving fresh sandbars",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0980",
    "name": "Cedar ridge creek bubbling over mineral springs",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0981",
    "name": "Cedar ridge creek gliding past mossy roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0982",
    "name": "Cedar ridge creek streaming beneath drifting fog",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0983",
    "name": "Cedar ridge creek catching crisp mountain wind",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0984",
    "name": "Cedar ridge creek mirroring distant snow peaks",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0985",
    "name": "Cedar ridge creek rinsing volcanic ash beds",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0986",
    "name": "Cedar ridge creek carrying fallen acacia petals",
    "category": "botanical",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0987",
    "name": "Cedar ridge creek rippling across shallow gravel",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-0988",
    "name": "Cedar ridge creek steaming in cool dawn air",
    "category": "vapor",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  },
  {
    "id": "scn-0989",
    "name": "Cedar ridge creek pouring through narrow gorges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Africa/Johannesburg"
  },
  {
    "id": "scn-0990",
    "name": "Cedar ridge creek spreading across floodplains",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Europe/London"
  },
  {
    "id": "scn-0991",
    "name": "Cedar ridge creek trickling over slate ledges",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Europe/Paris"
  },
  {
    "id": "scn-0992",
    "name": "Cedar ridge creek splashing against timber piers",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "America/New_York"
  },
  {
    "id": "scn-0993",
    "name": "Cedar ridge creek tracing sunlit valley curves",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "America/Sao_Paulo"
  },
  {
    "id": "scn-0994",
    "name": "Cedar ridge creek pooling around water lilies",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Asia/Tokyo"
  },
  {
    "id": "scn-0995",
    "name": "Cedar ridge creek racing after tropical thunder",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#cbd5e1 0%,#475569 55%,#020617 100%)",
    "filter": "contrast(1.06)",
    "region": "Asia/Kolkata"
  },
  {
    "id": "scn-0996",
    "name": "Cedar ridge creek drifting beside wild hibiscus",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#f97316 0%,#64748b 50%,#0369a1 100%)",
    "filter": "contrast(1.1)",
    "region": "Australia/Sydney"
  },
  {
    "id": "scn-0997",
    "name": "Cedar ridge creek cooling sun-baked basalt rock",
    "category": "thermal",
    "gradient": "linear-gradient(160deg,#38bdf8 0%,#0369a1 55%,#0f172a 100%)",
    "filter": "saturate(1.12)",
    "region": "Africa/Accra"
  },
  {
    "id": "scn-0998",
    "name": "Cedar ridge creek weaving through mangrove roots",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fde047 0%,#0ea5e9 55%,#1e293b 100%)",
    "filter": "brightness(1.1)",
    "region": "Africa/Lagos"
  },
  {
    "id": "scn-0999",
    "name": "Cedar ridge creek tumbling down mossy steps",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#4ade80 0%,#0284c7 55%,#064e3b 100%)",
    "filter": "saturate(1.15)",
    "region": "Africa/Nairobi"
  },
  {
    "id": "scn-1000",
    "name": "Cedar ridge creek misting cliffside ferns",
    "category": "stream",
    "gradient": "linear-gradient(160deg,#fb7185 0%,#38bdf8 52%,#0f172a 100%)",
    "filter": "saturate(1.18)",
    "region": "Africa/Cairo"
  }
].map(function (item) { return Object.freeze(item); }));

  function search(query, limit) {
    var q = String(query || '').trim().toLowerCase();
    var cap = Number(limit) > 0 ? Number(limit) : 40;
    var out = [];
    for (var i = 0; i < SCENERY_1000.length; i += 1) {
      var s = SCENERY_1000[i];
      if (!q || s.name.toLowerCase().indexOf(q) !== -1 || s.category.indexOf(q) !== -1 || s.region.toLowerCase().indexOf(q) !== -1) {
        out.push(s);
        if (out.length >= cap) break;
      }
    }
    return out;
  }

  function globalNow(tz) {
    var now = new Date();
    var zone = tz || 'UTC';
    var local = now.toISOString();
    try {
      local = new Intl.DateTimeFormat('en-GB', { timeZone: zone, dateStyle: 'short', timeStyle: 'medium', hour12: false }).format(now);
    } catch (_) {}
    return { utc: now.toISOString(), zone: zone, local: local };
  }

  var api = Object.freeze({
    count: SCENERY_1000.length,
    list: SCENERY_1000,
    search: search,
    globalNow: globalNow
  });
  window.STREAMTALK_SCENERY = api;
  if (window.CORE7_ENGINE && typeof window.CORE7_ENGINE === 'object') {
    try { window.CORE7_ENGINE.scenery = api; } catch (_) {}
  }
})();
