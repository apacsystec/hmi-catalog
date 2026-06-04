// ─── IMAGE URLS (from systec-solutions.com) ─────────────────────────────────
const FAMILY_IMAGES = {
  wave:    "https://www.systec-solutions.com/fileadmin/_processed_/9/7/csm_header-hmi-systeme_16e543ba93.jpg",
  pilot:   "https://www.systec-solutions.com/fileadmin/_processed_/2/7/csm_202409_PILOT_3rd_Gen_Profil_links_3f662d0316.png",
  control: "https://www.systec-solutions.com/fileadmin/_processed_/0/5/csm_raum-ohne-geraete-neu_ea1bf1db63.jpg",
  modi:    "https://www.systec-solutions.com/fileadmin/_processed_/7/0/csm_hmi-modi-107_b53eae325a.jpg",
  tablet:  "https://www.systec-solutions.com/fileadmin/_processed_/9/6/csm_raum-ohne-geraete-neu_b2c746ed74.jpg",
  ex:      "https://www.systec-solutions.com/fileadmin/_processed_/a/a/csm_202409_PILOT_Rueckseite_Typenschild_6cb27710ea.png"
};

const MODEL_IMAGES = {
  wave221: "https://www.systec-solutions.com/fileadmin/_processed_/f/4/csm_hmi-wave-221_d61dae7bad.jpg",
  wave224: "https://www.systec-solutions.com/fileadmin/_processed_/f/4/csm_hmi-wave-221_d61dae7bad.jpg",
  wave227: "https://www.systec-solutions.com/fileadmin/_processed_/f/4/csm_hmi-wave-221_d61dae7bad.jpg",
  wave232: "https://www.systec-solutions.com/fileadmin/_processed_/f/4/csm_hmi-wave-221_d61dae7bad.jpg",
  wave255: "https://www.systec-solutions.com/fileadmin/_processed_/f/4/csm_hmi-wave-221_d61dae7bad.jpg",
  pilot318: "https://www.systec-solutions.com/fileadmin/_processed_/2/7/csm_202409_PILOT_3rd_Gen_Profil_links_3f662d0316.png",
  pilot324: "https://www.systec-solutions.com/fileadmin/_processed_/6/b/csm_Pilot_324_d05bd6f3f6.png",
  ctrl317: "https://www.systec-solutions.com/fileadmin/_processed_/1/3/csm_control-dritte-gen_0f0a46d9ba.jpg",
  ctrl321: "https://www.systec-solutions.com/fileadmin/_processed_/1/3/csm_control-dritte-gen_0f0a46d9ba.jpg",
  ctrl324: "https://www.systec-solutions.com/fileadmin/_processed_/1/3/csm_control-dritte-gen_0f0a46d9ba.jpg",
  ctrl332: "https://www.systec-solutions.com/fileadmin/_processed_/1/3/csm_control-dritte-gen_0f0a46d9ba.jpg",
  modi107: "https://www.systec-solutions.com/fileadmin/_processed_/7/0/csm_hmi-modi-107_b53eae325a.jpg",
  modi110: "https://www.systec-solutions.com/fileadmin/_processed_/e/b/csm_hmi-modi-110_17bae7d5ad.jpg",
  tablet:  "https://www.systec-solutions.com/fileadmin/_processed_/9/6/csm_raum-ohne-geraete-neu_b2c746ed74.jpg",
  ex:      "https://www.systec-solutions.com/fileadmin/_processed_/2/7/csm_202409_PILOT_3rd_Gen_Profil_links_3f662d0316.png"
};

// ─── PRODUCT DATA ──────────────────────────────────────────────────────────
const PRODUCTS = [
  // ── WAVE ──────────────────────────────────────────────────────────────────
  {
    id: "wave221", family: "wave", name: "WAVE 221",
    tagline: "Flagship 21.5\" cleanroom HMI",
    screen: "21.5\"", resolution: "1920×1080 FHD", ip: "IP65",
    housing: "Stainless Steel 1.4301", weight: "~10 kg",
    cpu: "Intel Core i5-1145G7E · 1.5/4.1 GHz · Quad-Core",
    ram: "8 GB", storage: "128 GB SSD",
    os: ["Windows 10/11", "IGEL OS", "ThinManager"],
    use: "MES · ERP · Process Control",
    features: ["PCT Multi-touch", "Optical bonding", "178° IPS", "EASY CLICK", "PAS-X Ready"],
    badge: null,
    url: "https://www.systec-solutions.com/en/hmi-systems/wave/technical-specifications-for-wave-221"
  },
  {
    id: "wave224", family: "wave", name: "WAVE 224",
    tagline: "Wide 24\" display for production floor",
    screen: "24\"", resolution: "1920×1080 FHD", ip: "IP65",
    housing: "Stainless Steel 1.4301", weight: "~10 kg",
    cpu: "Intel Core i5-1145G7E · 1.5/4.1 GHz · Quad-Core",
    ram: "8 GB", storage: "128 GB SSD",
    os: ["Windows 10/11", "IGEL OS", "ThinManager"],
    use: "MES · ERP · Process Control",
    features: ["PCT Multi-touch", "Optical bonding", "178° IPS", "EASY CLICK"],
    badge: null,
    url: "https://www.systec-solutions.com/en/hmi-systems/wave/technical-specifications-for-wave-224"
  },
  {
    id: "wave227", family: "wave", name: "WAVE 227",
    tagline: "27\" with optional UHD 4K",
    screen: "27\"", resolution: "FHD / UHD 4K", ip: "IP65",
    housing: "Stainless Steel 1.4301", weight: "~12 kg",
    cpu: "Intel Core i5-1145G7E · 1.5/4.1 GHz · Quad-Core",
    ram: "8 GB", storage: "128 GB SSD",
    os: ["Windows 10/11", "IGEL OS", "ThinManager"],
    use: "MES · Large-format visualization",
    features: ["4K UHD optional", "PCT Multi-touch", "Optical bonding", "178° IPS"],
    badge: "4K",
    url: "https://www.systec-solutions.com/en/hmi-systems/wave/technical-specifications-for-wave-227"
  },
  {
    id: "wave232", family: "wave", name: "WAVE 232",
    tagline: "32\" large screen UHD",
    screen: "32\"", resolution: "UHD 4K", ip: "IP65",
    housing: "Stainless Steel 1.4301", weight: "~14 kg",
    cpu: "Intel Core i5-1145G7E · 1.5/4.1 GHz · Quad-Core",
    ram: "8 GB", storage: "128 GB SSD",
    os: ["Windows 10/11", "IGEL OS", "ThinManager"],
    use: "Dual-display · OEE dashboards",
    features: ["UHD 4K", "Dual-display option", "Portrait/landscape", "PCT Multi-touch"],
    badge: "4K",
    url: "https://www.systec-solutions.com/en/hmi-systems/wave/technical-specifications-for-wave-232"
  },
  {
    id: "wave255", family: "wave", name: "WAVE 255",
    tagline: "55\" KPI & status display",
    screen: "55\"", resolution: "UHD 4K", ip: "IP65",
    housing: "Stainless Steel 1.4301", weight: "—",
    cpu: "Intel Core i5-1145G7E · 1.5/4.1 GHz · Quad-Core",
    ram: "8 GB", storage: "128 GB SSD",
    os: ["Windows 10/11", "IGEL OS"],
    use: "KPI display · Room status · OEE",
    features: ["55\" large format", "UHD 4K", "Wall/ceiling mount", "Room status display"],
    badge: "55\"",
    url: "https://www.systec-solutions.com/en/hmi-systems/wave/technical-specifications-for-wave-255"
  },
  // ── PILOT ─────────────────────────────────────────────────────────────────
  {
    id: "pilot318", family: "pilot", name: "PILOT 318",
    tagline: "Slim 18.5\" electropolished HMI",
    screen: "18.5\"", resolution: "1366×768 HD", ip: "IP67 / NEMA 6",
    housing: "SS 1.4404/316L · Electropolished", weight: "—",
    cpu: "Intel Core i5 or Celeron (configurable)",
    ram: "8 GB", storage: "128 GB SSD",
    os: ["Windows 10/11", "IGEL OS", "ThinManager", "Delta V", "NoTouch OS"],
    use: "Pharmaceutical · Cleanroom Class A-D",
    features: ["IP67 standard", "Electropolished", "Integrated RFID", "ATEX Zone 2", "Capacitive buttons"],
    badge: "IP67",
    url: "https://www.systec-solutions.com/en/hmi-systems/pilot"
  },
  {
    id: "pilot324", family: "pilot", name: "PILOT 324",
    tagline: "Frameless 23.8\" premium HMI",
    screen: "23.8\"", resolution: "1920×1080 FHD", ip: "IP67 / NEMA 6",
    housing: "SS 1.4404/316L · Electropolished", weight: "—",
    cpu: "Intel Core i5 or Celeron (configurable)",
    ram: "8 GB", storage: "128 GB SSD",
    os: ["Windows 10/11", "IGEL OS", "ThinManager", "Delta V"],
    use: "High-hygiene pharma · Food · Cosmetics",
    features: ["IP67 standard", "Frameless rimless look", "Integrated RFID", "ATEX Zone 2/22"],
    badge: "IP67",
    url: "https://www.systec-solutions.com/en/hmi-systems/pilot"
  },
  // ── CONTROL ───────────────────────────────────────────────────────────────
  {
    id: "ctrl317", family: "control", name: "CONTROL 317",
    tagline: "17.3\" flush-mounted wall panel",
    screen: "17.3\"", resolution: "1920×1080 FHD", ip: "IP65 (front)",
    housing: "Stainless Steel frame · Easy Click Magnetic", weight: "—",
    cpu: "Intel Core i5-1145G7E · 1.5/4.1 GHz · Quad-Core",
    ram: "8 GB", storage: "128 GB SSD",
    os: ["Windows 10/11", "IGEL OS", "ThinManager"],
    use: "Cleanroom wall integration · Space-saving",
    features: ["Flush-mounted", "Easy Click Magnetic Mount", "Front IP65", "Protective liner"],
    badge: null,
    url: "https://www.systec-solutions.com/en/hmi-systems/control/technical-specifications-for-control-317"
  },
  {
    id: "ctrl321", family: "control", name: "CONTROL 321",
    tagline: "21.5\" integrated wall HMI",
    screen: "21.5\"", resolution: "1920×1080 FHD", ip: "IP65 (front)",
    housing: "Stainless Steel frame · Easy Click Magnetic", weight: "—",
    cpu: "Intel Core i5-1145G7E · 1.5/4.1 GHz · Quad-Core",
    ram: "8 GB", storage: "128 GB SSD",
    os: ["Windows 10/11", "IGEL OS", "ThinManager"],
    use: "Cleanroom wall · GMP environments",
    features: ["Flush-mounted", "Easy Click Magnetic Mount", "Front IP65", "Frameless"],
    badge: null,
    url: "https://www.systec-solutions.com/en/hmi-systems/control/technical-specifications-for-control-321"
  },
  {
    id: "ctrl324", family: "control", name: "CONTROL 324",
    tagline: "24\" integrated cleanroom panel",
    screen: "24\"", resolution: "1920×1080 FHD", ip: "IP65 (front)",
    housing: "Stainless Steel frame · Easy Click Magnetic", weight: "—",
    cpu: "Intel Core i5-1145G7E · 1.5/4.1 GHz · Quad-Core",
    ram: "8 GB", storage: "128 GB SSD",
    os: ["Windows 10/11", "IGEL OS", "ThinManager"],
    use: "Cleanroom wall · Large panel GMP",
    features: ["Flush-mounted", "Easy Click Magnetic Mount", "Front IP65"],
    badge: null,
    url: "https://www.systec-solutions.com/en/hmi-systems/control/technical-specifications-for-control-324"
  },
  {
    id: "ctrl332", family: "control", name: "CONTROL 332",
    tagline: "32\" UHD large wall panel",
    screen: "32\"", resolution: "UHD 4K", ip: "IP65 (front)",
    housing: "Stainless Steel frame · Easy Click Magnetic", weight: "—",
    cpu: "Intel Core i5-1145G7E · 1.5/4.1 GHz · Quad-Core",
    ram: "8 GB", storage: "128 GB SSD",
    os: ["Windows 10/11", "IGEL OS"],
    use: "Large-format wall display · 4K GMP",
    features: ["UHD 4K", "Flush-mounted", "Easy Click Magnetic Mount"],
    badge: "4K",
    url: "https://www.systec-solutions.com/en/hmi-systems/control/technical-specifications-for-control-332"
  },
  // ── MODI ──────────────────────────────────────────────────────────────────
  {
    id: "modi107", family: "modi", name: "MODI 107",
    tagline: "7\" IoT room information display",
    screen: "7\"", resolution: "1024×600", ip: "IP65 (front)",
    housing: "Stainless Steel frame · Easy Click Magnetic", weight: "—",
    cpu: "ARM / x86 · Fanless · PoE supported",
    ram: "—", storage: "—",
    os: ["Linux", "Android", "Windows 10 IoT Core"],
    use: "Room status · Building automation · BMS",
    features: ["Fanless", "PoE Power over Ethernet", "WiFi + BT 4.0", "Kiosk mode", "Easy Click"],
    badge: "IoT",
    url: "https://www.systec-solutions.com/en/hmi-systems/modi/technical-specifications-for-modi-107"
  },
  {
    id: "modi110", family: "modi", name: "MODI 110",
    tagline: "10.1\" IoT room display",
    screen: "10.1\"", resolution: "1280×800", ip: "IP65 (front)",
    housing: "Stainless Steel frame · Easy Click Magnetic", weight: "—",
    cpu: "ARM / x86 · Fanless · PoE supported",
    ram: "—", storage: "—",
    os: ["Linux", "Android", "Windows 10 IoT Core"],
    use: "Room status · Building automation · VEYA",
    features: ["Fanless", "PoE Power over Ethernet", "WiFi + BT 4.0", "Kiosk mode"],
    badge: "IoT",
    url: "https://www.systec-solutions.com/en/hmi-systems/modi/technical-specifications-for-modi-110"
  },
  // ── TABLET ────────────────────────────────────────────────────────────────
  {
    id: "tablet", family: "tablet", name: "Cleanroom Tablet",
    tagline: "Surface Pro · iPad Pro · Zebra ET51",
    screen: "10.1\"–12.3\"", resolution: "Varies by model", ip: "IP65",
    housing: "Stainless Steel cleanroom enclosure", weight: "—",
    cpu: "Intel Core (Surface) · Apple M-series (iPad) · Qualcomm (Zebra)",
    ram: "Varies", storage: "Varies",
    os: ["Windows 11 Pro", "iPadOS", "Android / Zebra OS"],
    use: "Mobile cleanroom · Lab · Flexible working",
    features: ["Mobile IP65", "3 platform options", "Surface / iPad / Zebra", "Cleanroom glove operable"],
    badge: "Mobile",
    url: "https://www.systec-solutions.com/en/hmi-systems/cleanroom-tablet"
  },
  // ── EX ────────────────────────────────────────────────────────────────────
  {
    id: "ex", family: "ex", name: "EX Solutions",
    tagline: "ATEX Zone 2/22 · HazLoc Class 1 Div 2",
    screen: "18.5\" / 23.8\"", resolution: "1920×1080 FHD", ip: "IP66 / IP67",
    housing: "SS 1.4404 · ATEX/IECEx certified", weight: "—",
    cpu: "Intel Core i5 / Celeron · ATEX-rated",
    ram: "8 GB", storage: "128 GB SSD",
    os: ["Windows 10/11", "IGEL OS"],
    use: "Explosive atmosphere · Chemical · Oil & Gas",
    features: ["ATEX Zone 2/22", "HazLoc Class 1 Div 2", "IP67", "Ex-rated hardware"],
    badge: "ATEX",
    url: "https://www.systec-solutions.com/en/hmi-systems/ex-solutions"
  }
];

// ─── STANDARD VERSIONS DATA ─────────────────────────────────────────────────
const VERSIONS = [
  {
    name: "ENDPOINT",
    icon: "⚡",
    color: "blue",
    tagline: "Thin Client & Virtualization",
    cpu: "Intel Celeron J6412",
    ghz: "2.00 / Burst 2.60 GHz · Quad-Core",
    ram: "8 GB", storage: "128 GB SSD",
    usb: "2×", eth: "2× Gigabit", bt: "Yes", dp: "—",
    bestFor: "Microsoft TSE/RDP · Citrix · IGEL · ThinManager",
    note: "Full HD only. IGEL Workspace Edition compatible."
  },
  {
    name: "ALLROUND",
    icon: "🎯",
    color: "green",
    tagline: "Balanced Performance",
    cpu: "Intel Core i5-1145G7E (11th Gen)",
    ghz: "1.5 / Turbo 4.1 GHz · Quad-Core",
    ram: "8 GB", storage: "128 GB SSD",
    usb: "2×", eth: "2× Gigabit", bt: "Yes", dp: "—",
    bestFor: "MES · ERP · DCS · Process Control · PAS-X",
    note: "All screen sizes. Best price-performance ratio.",
    highlight: true
  },
  {
    name: "PERFORMANCE",
    icon: "🚀",
    color: "amber",
    tagline: "High-Performance Applications",
    cpu: "Intel Core i7-1185G7E (11th Gen)",
    ghz: "1.8 / Turbo 4.4 GHz · Quad-Core",
    ram: "16 GB", storage: "256 GB SSD",
    usb: "4×", eth: "2× Gigabit", bt: "Yes", dp: "1×",
    bestFor: "High-load applications · Multiple interfaces · 4K",
    note: "Includes DisplayPort. Storage upgrade available."
  },
  {
    name: "MONITOR",
    icon: "🖥",
    color: "gray",
    tagline: "Display Only",
    cpu: "No onboard CPU",
    ghz: "Connect to external server/PC",
    ram: "—", storage: "—",
    usb: "—", eth: "—", bt: "—", dp: "HDMI / DP input",
    bestFor: "Remote desktop · Thin display · External compute",
    note: "Lowest cost option. Full HMI enclosure."
  }
];

// ─── FAMILY META ────────────────────────────────────────────────────────────
const FAMILY_META = {
  wave:    { label: "WAVE",         color: "#1D4ED8", bg: "#EFF6FF", desc: "Flagship HMI · 21.5\"–55\" · IP65 · SS 1.4301" },
  pilot:   { label: "PILOT",       color: "#7C3AED", bg: "#F5F3FF", desc: "Premium HMI · 18.5\"–23.8\" · IP67 · SS 1.4404" },
  control: { label: "CONTROL",     color: "#B45309", bg: "#FFFBEB", desc: "Wall Panel · 17\"–32\" · IP65 front · Flush-mount" },
  modi:    { label: "MODI",        color: "#0F766E", bg: "#F0FDFA", desc: "IoT Display · 7\"–10.1\" · IP65 · PoE · Fanless" },
  tablet:  { label: "Tablet",      color: "#0369A1", bg: "#F0F9FF", desc: "Mobile · 10–12.3\" · IP65 · Surface/iPad/Zebra" },
  ex:      { label: "EX",          color: "#DC2626", bg: "#FFF1F2", desc: "ATEX Zone 2/22 · IP67 · HazLoc · Explosive areas" }
};
