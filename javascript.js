(function () {
  "use strict";

  const BUSINESS_INFO = {
    name: "Ranganath Enterprises",
    established: "2002",
    addressLine1: "Plot No. 94-A, 2nd Stage, 4th Phase",
    addressLine2: "Sri Maruthi Industrial Town, Peenya Industrial Area",
    cityPostal: "Bengaluru, Karnataka 560015 / 560058",
    landmark: "Near Pushpagiri Forgings, Peenya 2nd Stage",
    googleMapsUrl: "https://maps.app.goo.gl/wTXZn7zSgBG27v439",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=13.0150657,77.4980736&z=16&output=embed",
    email: "ranganathenterprises.peenya@gmail.com",
    phoneDisplay: "+91 80 2836 4192",
    phoneHref: "tel:+918028364192",
    leadership: "N. S. Ramesh & N. S. Dayanand",
  };

  const HERO_SHOWCASE = [
    {
      id: "bevel-ring-flanges",
      name: "Bevelled Ring Flanges",
      shortLabel: "Ring Flanges",
      category: "CNC Turning",
      image: "./assets/images/IMG-20261206-WA0030_756a8664.jpg",
      imageAlt: "Stacked black-oxide CNC machined bevelled ring flanges with precision drilled bolt holes",
      panelBg: "#ACD084",
      tolerance: "±0.01 mm",
      material: "EN24 / Alloy Steel (Black Oxide)",
      batchRange: "10 – 500 pcs",
      partCode: "C80-200223-01",
      summary:
        "Concentric multi-hole bevelled bearing rings turned and indexed with strict face runout control.",
      specs: [
        "Concentricity held within 0.015 mm TIR",
        "12-hole precision PCD chamfered indexing",
        "Black-oxide corrosion-resistant finish",
      ],
    },
    {
      id: "tapered-spindle-shaft",
      name: "Tapered Spindle Shafts",
      shortLabel: "Spindle Shafts",
      category: "Spindles & Shafts",
      image: "./assets/images/IMG-20261206-WA0013_2e0de871.jpg",
      imageAlt: "Precision ground and externally threaded tapered spindle shaft",
      panelBg: "#FFD372",
      tolerance: "±0.008 mm",
      material: "20MnCr5 Case-Hardened Steel",
      batchRange: "5 – 250 pcs",
      partCode: "RE-SP-408",
      summary:
        "Cylindrically ground tapered mandrels and drive spindles with pitch-accurate multi-start threading.",
      specs: [
        "Hardness 58–62 HRC induction case",
        "Mirror cylindrical grinding on bearing journals",
        "CNC single-point thread profile checked by ring gauge",
      ],
    },
    {
      id: "slotted-fixture-plate",
      name: "Slotted Fixture Plates",
      shortLabel: "Fixture Plates",
      category: "VMC Milling",
      image: "./assets/images/IMG-20261206-WA0015_5a2e620c.jpg",
      imageAlt: "Precision VMC milled mounting plate with through-slots and reamed dowel hole pattern",
      panelBg: "#88C1F8",
      tolerance: "±0.015 mm",
      material: "6061-T6 / Mild Steel Stress-Relieved",
      batchRange: "1 – 100 pcs",
      partCode: "RE-VM-214",
      summary:
        "Flatness-stabilized machine sub-plates with interpolated keyways, counterbores, and H7 dowel bores.",
      specs: [
        "Surface flatness within 0.02 mm over 450 mm",
        "H7 reamed locator pins & slotted T-channels",
        "Deburred edges ready for machine assembly",
      ],
    },
    {
      id: "threaded-studs-batch",
      name: "Laser-Marked Threaded Studs",
      shortLabel: "Threaded Studs",
      category: "Fasteners & Pins",
      image: "./assets/images/IMG-20261206-WA0005_40586713.jpg",
      imageAlt: "Batch of black-oxide double-ended precision threaded studs laser-marked MB55020128",
      panelBg: "#F4A582",
      tolerance: "±0.02 mm",
      material: "EN19 High-Tensile Steel",
      batchRange: "50 – 5,000 pcs",
      partCode: "MB55020128",
      summary:
        "High-repeatability CNC turned double-end studs with wrench flats and serialized batch traceability.",
      specs: [
        "Go / No-Go thread gauge verified per batch",
        "Milled wrench flats with zero burr transition",
        "Permanent laser part-number & date marking",
      ],
    },
  ];

  const ALL_PRODUCTS = HERO_SHOWCASE.concat([
    {
      id: "housing-cups-milled",
      name: "Milled Housing Cups",
      shortLabel: "Housing Cups",
      category: "CNC Turning",
      image: "./assets/images/IMG-20261206-WA0025_838c2890.jpg",
      imageAlt: "Four CNC turned circular housing cups with internal milled pocket flats",
      panelBg: "#E8DCC4",
      tolerance: "±0.015 mm",
      material: "C45 Carbon Steel (Blackened)",
      batchRange: "20 – 1,000 pcs",
      partCode: "RE-TC-112",
      summary:
        "Turned and internally pocket-milled drive cups engineered for hydraulic and gearbox couplings.",
      specs: [
        "Combined CNC turning + VMC pocket milling",
        "Parallel internal key flats within ±0.02 mm",
        "100% bore plug-gauge check before dispatch",
      ],
    },
    {
      id: "manifold-bearing-blocks",
      name: "Square Manifold Blocks",
      shortLabel: "Manifold Blocks",
      category: "VMC Milling",
      image: "./assets/images/IMG-20261206-WA0010_65844108.jpg",
      imageAlt: "Production batch of black-oxide CNC machined square manifold blocks",
      panelBg: "#ACD084",
      tolerance: "±0.01 mm",
      material: "EN8 / Forged Steel Blocks",
      batchRange: "25 – 2,000 pcs",
      partCode: "RE-MB-305",
      summary:
        "Multi-face square hydraulic and pneumatic blocks with perpendicular tapped ports and spot-faces.",
      specs: [
        "6-face squareness within 0.015 mm",
        "Cross-drilled intersecting fluid passages",
        "Ultrasonic chip-free cleaning & oil dipping",
      ],
    },
    {
      id: "conical-live-pins",
      name: "Conical Center Pins",
      shortLabel: "Center Pins",
      category: "Fasteners & Pins",
      image: "./assets/images/IMG-20261206-WA0004_1d27ded3.jpg",
      imageAlt: "Two precision-turned conical point pins beside machined flat bar and V-block",
      panelBg: "#FFD372",
      tolerance: "±0.005 mm",
      material: "OHNS / Tool Steel Hardened",
      batchRange: "10 – 400 pcs",
      partCode: "RE-CP-089",
      summary:
        "Hard-turned 60-degree conical locating pins and threaded stoppers for fixtures and machine tails.",
      specs: [
        "Point concentricity held below 0.005 mm",
        "Precision ground cylindrical shank",
        "Matched to custom fixture baseplates",
      ],
    },
    {
      id: "collar-bracket-assemblies",
      name: "Flanged Collars & Brackets",
      shortLabel: "Collars & Brackets",
      category: "CNC Turning",
      image: "./assets/images/IMG-20261206-WA0008_f4eded4c.jpg",
      imageAlt: "Inspection bench showing flanged collars, stepped bushings, and mounting brackets",
      panelBg: "#88C1F8",
      tolerance: "±0.015 mm",
      material: "Alloy Steel & Stainless 304/316",
      batchRange: "15 – 1,500 pcs",
      partCode: "RE-CB-514",
      summary:
        "Stepped shaft collars, drill-bush sleeves, and multi-bore clamping brackets built to OEM prints.",
      specs: [
        "Stepped shoulder perpendicularity ≤ 0.01 mm",
        "Laser-marked part identification on flange",
        "Ready-to-assemble matched hardware kits",
      ],
    },
    {
      id: "vertical-drive-arbor",
      name: "Vertical Drive Arbors",
      shortLabel: "Drive Arbors",
      category: "Spindles & Shafts",
      image: "./assets/images/IMG-20261206-WA0012_2798f240.jpg",
      imageAlt: "Vertical precision-turned and ground drive arbor in inspection office",
      panelBg: "#F4A582",
      tolerance: "±0.008 mm",
      material: "EN36 Case-Hardened Alloy",
      batchRange: "2 – 120 pcs",
      partCode: "RE-DA-701",
      summary:
        "Long-reach precision arbors with balanced tapers, wrench flats, and ground concentric journals.",
      specs: [
        "Dynamic runout verified on V-block dial stand",
        "Cross-hole lubrication port precision drilled",
        "Individually packed with VCI corrosion protection",
      ],
    },
  ]);

  const PILLAR_CARDS = [
    {
      title: "0.01 mm Accuracy",
      description:
        "Every bore, thread, and shoulder is machined to tight engineering tolerances verified at the machine.",
      headerBg: "#195E1C",
      tiltDeg: -2.6,
      icon: "micrometer",
    },
    {
      title: "Batch Repeatability",
      description:
        "From 10 prototype units to 2,000-piece production runs, the last component matches the first.",
      headerBg: "#2B3D73",
      tiltDeg: 2.2,
      icon: "gears",
    },
    {
      title: "100% Gauge Checked",
      description:
        "Dial indicators, thread ring gauges, height gauges, and surface plates guard every dispatch.",
      headerBg: "#C85A32",
      tiltDeg: -1.8,
      icon: "caliper",
    },
    {
      title: "Built in Peenya",
      description:
        "Direct communication with shop-floor engineers in Peenya 2nd Stage and dependable turnaround.",
      headerBg: "#3D5A80",
      tiltDeg: 2.4,
      icon: "compass",
    },
  ];

  const OPENING_HOURS = [
    { day: "Monday", dayIndex: 1, hours: "09:00 AM – 06:30 PM", open: 540, close: 1110 },
    { day: "Tuesday", dayIndex: 2, hours: "09:00 AM – 06:30 PM", open: 540, close: 1110 },
    { day: "Wednesday", dayIndex: 3, hours: "09:00 AM – 06:30 PM", open: 540, close: 1110 },
    { day: "Thursday", dayIndex: 4, hours: "09:00 AM – 06:30 PM", open: 540, close: 1110 },
    { day: "Friday", dayIndex: 5, hours: "09:00 AM – 06:30 PM", open: 540, close: 1110 },
    { day: "Saturday", dayIndex: 6, hours: "09:00 AM – 06:00 PM", open: 540, close: 1080 },
    { day: "Sunday", dayIndex: 0, hours: "Closed", open: null, close: null },
  ];

  const GALLERY_PHOTOS = [
    {
      image: "./assets/images/IMG-20261206-WA0030_756a8664.jpg",
      caption: "Bevelled Ring Flanges on Inspection Table",
      partNote: "C80-200223-01 · Black Oxide",
      tiltDeg: -3,
    },
    {
      image: "./assets/images/IMG-20261206-WA0025_838c2890.jpg",
      caption: "Turned & Milled Coupling Cups",
      partNote: "Internal Pocket & Central Bore",
      tiltDeg: 2.5,
    },
    {
      image: "./assets/images/IMG-20261206-WA0015_5a2e620c.jpg",
      caption: "VMC Slotted Fixture Mounting Plate",
      partNote: "Reamed Dowels & Keyways",
      tiltDeg: -2,
    },
    {
      image: "./assets/images/IMG-20261206-WA0005_40586713.jpg",
      caption: "Laser-Marked Batch Studs",
      partNote: "MB55020128 · RE-12/25",
      tiltDeg: 3,
    },
    {
      image: "./assets/images/IMG-20261206-WA0010_65844108.jpg",
      caption: "Precision Square Manifold Blocks",
      partNote: "Multi-Face Tapped Bores",
      tiltDeg: -2.5,
    },
    {
      image: "./assets/images/IMG-20261206-WA0008_f4eded4c.jpg",
      caption: "Flanged Collars & Quality Bench",
      partNote: "Peenya 2nd Stage Workshop",
      tiltDeg: 2,
    },
  ];

  const CATEGORIES = [
    "All",
    "CNC Turning",
    "VMC Milling",
    "Spindles & Shafts",
    "Fasteners & Pins",
  ];

  const state = {
    route: "home",
    heroIndex: 0,
    sliderOffset: 0,
    productCategory: "All",
    searchQuery: "",
    preselectedComponent: "",
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildGearLogoSvg() {
    const teeth = 20;
    const outerR = 39;
    const rootR = 31.5;
    const cx = 60;
    const cy = 60;
    const pts = [];
    for (let i = 0; i < teeth; i++) {
      const a0 = (i / teeth) * Math.PI * 2;
      const a1 = ((i + 0.22) / teeth) * Math.PI * 2;
      const a2 = ((i + 0.5) / teeth) * Math.PI * 2;
      const a3 = ((i + 0.72) / teeth) * Math.PI * 2;
      pts.push(
        `${(cx + rootR * Math.cos(a0)).toFixed(2)},${(cy + rootR * Math.sin(a0)).toFixed(2)}`,
        `${(cx + outerR * Math.cos(a1)).toFixed(2)},${(cy + outerR * Math.sin(a1)).toFixed(2)}`,
        `${(cx + outerR * Math.cos(a2)).toFixed(2)},${(cy + outerR * Math.sin(a2)).toFixed(2)}`,
        `${(cx + rootR * Math.cos(a3)).toFixed(2)},${(cy + rootR * Math.sin(a3)).toFixed(2)}`
      );
    }
    const gearPath = `M ${pts[0]} L ${pts.slice(1).join(" L ")} Z`;
    return `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" class="logo-svg" aria-hidden="true">
      <path d="M 46 14 C 21 20, 7 44, 11 70 C 16 97, 42 113, 71 108 C 94 104, 108 86, 108 63 C 108 39, 90 21, 66 19 C 52 18, 39 23, 30 32" stroke="#0E0E0E" stroke-width="5.2" stroke-linecap="round"/>
      <path d="M 27 25 C 14 38, 10 58, 16 77 C 22 95, 40 107, 62 106" stroke="#0E0E0E" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/>
      <path d="${gearPath}" fill="#0E0E0E"/>
      <g fill="#FEF7E6">
        <path d="M 45 40 H 67 C 74.5 40, 79 44.5, 79 51 C 79 55.8, 76.2 59.5, 71.5 61.2 L 80 79 H 69.5 L 62.5 64 H 54 V 79 H 45 V 40 Z"/>
        <rect x="54" y="47.5" width="12.5" height="6.8" rx="1.5" fill="#0E0E0E"/>
        <path d="M 54 69 H 63.5 L 66 74.5 H 54 Z" fill="#0E0E0E"/>
      </g>
    </svg>`;
  }

  function mountStaticLogos() {
    const hosts = document.querySelectorAll('[data-logo="true"]');
    const svg = buildGearLogoSvg();
    hosts.forEach((host) => {
      const withWordmark = host.getAttribute("data-wordmark") === "true";
      host.innerHTML = `<span class="logo-wrap">${svg}${
        withWordmark ? '<span class="logo-wordmark">Ranganath Enterprises</span>' : ""
      }</span>`;
    });
  }

  function getShopStatus(date) {
    const row = OPENING_HOURS.find((r) => r.dayIndex === date.getDay());
    if (!row || row.open === null || row.close === null) {
      return "Closed today · Opens Mon 9:00 AM";
    }
    const mins = date.getHours() * 60 + date.getMinutes();
    if (mins >= row.open && mins < row.close) {
      return "Open now · " + row.hours;
    }
    if (mins < row.open) {
      return "Opens today at 09:00 AM";
    }
    return "Closed now · Opens next business day";
  }

  function pillarGraphicSvg(type, accent) {
    if (type === "micrometer") {
      return `<svg viewBox="0 0 120 76" fill="none" width="112" height="80" style="margin:0 auto" aria-hidden="true">
        <path d="M22 46 C22 24, 58 24, 58 46" stroke="${accent}" stroke-width="9" stroke-linecap="round"/>
        <rect x="58" y="34" width="44" height="14" rx="4" fill="#FEF7E6" stroke="${accent}" stroke-width="3"/>
        <path d="M68 34 V48 M78 34 V44 M88 34 V48" stroke="${accent}" stroke-width="2.5"/>
        <circle cx="24" cy="48" r="7" fill="${accent}"/>
      </svg>`;
    }
    if (type === "gears") {
      return `<svg viewBox="0 0 120 76" fill="none" width="112" height="80" style="margin:0 auto" aria-hidden="true">
        <circle cx="44" cy="42" r="19" stroke="${accent}" stroke-width="7" stroke-dasharray="7 5"/>
        <circle cx="44" cy="42" r="7" fill="${accent}"/>
        <circle cx="80" cy="30" r="14" stroke="#F15B40" stroke-width="6" stroke-dasharray="6 4"/>
        <circle cx="80" cy="30" r="5" fill="#F15B40"/>
      </svg>`;
    }
    if (type === "caliper") {
      return `<svg viewBox="0 0 120 76" fill="none" width="112" height="80" style="margin:0 auto" aria-hidden="true">
        <rect x="18" y="30" width="84" height="14" rx="4" fill="${accent}"/>
        <path d="M26 44 L36 64 H44 V44 Z" fill="${accent}"/>
        <path d="M58 44 L68 64 H76 V44 Z" fill="#FFD372" stroke="${accent}" stroke-width="2.5"/>
        <path d="M30 34 V40 M42 34 V40 M54 34 V40 M66 34 V40 M78 34 V40" stroke="#FEF7E6" stroke-width="2"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 120 76" fill="none" width="112" height="80" style="margin:0 auto" aria-hidden="true">
      <circle cx="60" cy="38" r="24" stroke="${accent}" stroke-width="3.5" fill="#FEF7E6"/>
      <path d="M60 20 L68 38 L60 56 L52 38 Z" fill="#F15B40"/>
      <path d="M60 20 L68 38 H52 Z" fill="${accent}"/>
      <circle cx="60" cy="38" r="3.5" fill="#FEF7E6"/>
    </svg>`;
  }

  function heroLeftIllustration() {
    return `<svg viewBox="0 0 260 280" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M128 16 L142 54 L182 32 L166 72 L208 78 L174 104 L200 138 L158 134 L152 174 L126 142 L94 166 L100 124 L62 114 L96 90 L76 54 L116 66 Z" fill="#FFD372" opacity="0.92"/>
      <g transform="translate(36, 74) rotate(-8)">
        <rect x="24" y="36" width="136" height="148" rx="52" fill="#F15B40" stroke="#0E0E0E" stroke-width="2.5"/>
        <circle cx="92" cy="90" r="38" fill="#FEF7E6" stroke="#0E0E0E" stroke-width="2.5"/>
        <path d="M92 90 L114 70" stroke="#195E1C" stroke-width="4" stroke-linecap="round"/>
        <circle cx="92" cy="90" r="6" fill="#0E0E0E"/>
        <path d="M52 150 Q72 138 92 150 T132 150" stroke="#FEF7E6" stroke-width="3" stroke-linecap="round"/>
      </g>
      <circle cx="198" cy="198" r="24" fill="#195E1C"/>
      <circle cx="198" cy="198" r="9" fill="#ACD084"/>
    </svg>`;
  }

  function heroRightIllustration() {
    return `<svg viewBox="0 0 260 280" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="176" cy="112" rx="46" ry="74" fill="#88C1F8" stroke="#0E0E0E" stroke-width="2.2"/>
      <path d="M144 92 H208 M140 120 H212 M176 52 V172" stroke="#FEF7E6" stroke-width="2.5" stroke-dasharray="6 6"/>
      <g transform="translate(24, 52) rotate(12)">
        <rect x="28" y="12" width="22" height="162" rx="6" fill="#FFD372" stroke="#0E0E0E" stroke-width="2.5"/>
        <path d="M50 16 H104 L92 42 H50 Z" fill="#195E1C" stroke="#0E0E0E" stroke-width="2.5"/>
        <path d="M50 58 H96 L84 82 H50 Z" fill="#FFFFFF" stroke="#0E0E0E" stroke-width="2.5"/>
      </g>
      <circle cx="152" cy="222" r="28" fill="#F15B40" stroke="#0E0E0E" stroke-width="2.2"/>
      <circle cx="152" cy="222" r="11" fill="#ACD084" stroke="#0E0E0E" stroke-width="2.2"/>
    </svg>`;
  }

  function openLightbox(image, title, subtitle) {
    document.getElementById("lightbox-img").src = image;
    document.getElementById("lightbox-img").alt = title;
    document.getElementById("lightbox-title").textContent = title;
    document.getElementById("lightbox-subtitle").textContent = subtitle || "";
    document.getElementById("lightbox-modal").classList.remove("hidden");
  }

  function closeLightbox() {
    document.getElementById("lightbox-modal").classList.add("hidden");
  }

  function navigateTo(route, componentForQuote) {
    if (componentForQuote !== undefined) {
      state.preselectedComponent = componentForQuote;
    }
    const targetHash = route === "home" ? "#/" : "#/" + route;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      render();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderHome() {
    const activeHero = HERO_SHOWCASE[state.heroIndex];
    const shopStatus = getShopStatus(new Date());
    const visibleSlides = [0, 1, 2].map(
      (offset) => ALL_PRODUCTS[(state.sliderOffset + offset) % ALL_PRODUCTS.length]
    );
    const spreadLetters = "PRECISION".split("");

    return `
      <section class="hero-section" id="hero-section" style="background-color: ${activeHero.panelBg}">
        <div class="container">
          <div class="hero-header">
            <h1 class="hero-title">Precision CNC Components, Built for Machine Builders</h1>
            <p class="hero-subtitle">
              Turned, milled, and gauge-checked in Peenya 2nd Stage, Bengaluru since 2002.
              Calm accuracy from prototype to production batch.
            </p>
          </div>

          <div class="hero-stage">
            <div class="hero-float-col animate-float-slow">${heroLeftIllustration()}</div>
            <div class="hero-card-wrap">
              <div class="hero-card">
                <div class="hero-img-box">
                  <img src="${activeHero.image}" alt="${escapeHtml(activeHero.imageAlt)}" />
                  <div class="hero-img-overlay">
                    <span class="hero-img-code tabular-nums">${activeHero.partCode} · ${activeHero.tolerance}</span>
                    <button
                      type="button"
                      class="zoom-circle-btn"
                      data-zoom-img="${activeHero.image}"
                      data-zoom-title="${escapeHtml(activeHero.name)}"
                      data-zoom-sub="${escapeHtml(activeHero.material + " · " + activeHero.tolerance)}"
                      aria-label="Zoom ${escapeHtml(activeHero.name)}"
                    >
                      <svg viewBox="0 0 24 24" class="icon-sm" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/></svg>
                    </button>
                  </div>
                </div>
                <div class="hero-card-meta">
                  <div>
                    <div class="hero-meta-cat">${activeHero.category} · ${activeHero.material}</div>
                    <div class="hero-meta-title">${activeHero.name}</div>
                  </div>
                  <span class="hero-meta-batch tabular-nums">${activeHero.batchRange}</span>
                </div>
              </div>
            </div>
            <div class="hero-float-col animate-float-alt">${heroRightIllustration()}</div>
          </div>

          <div class="hero-switcher">
            <button type="button" id="btn-hero-prev" class="round-arrow-btn" aria-label="Previous component highlight">←</button>
            <button type="button" id="btn-hero-quote" class="hero-quote-pill" data-quote="${escapeHtml(activeHero.name)}">
              ${escapeHtml(activeHero.shortLabel)} — Request Quote
            </button>
            <button type="button" id="btn-hero-next" class="round-arrow-btn" aria-label="Next component highlight">→</button>
          </div>
        </div>

        <div class="hero-bottom-arc">
          <svg viewBox="0 0 1440 72" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0 72 Q720 0 1440 72 L1440 72 L0 72 Z" fill="#FEF7E6"/>
          </svg>
        </div>
      </section>

      <section class="pillars-section container">
        <div class="section-center-head">
          <h2 class="section-h2">Ranganath Enterprises? Why machine builders stay with us.</h2>
          <p class="section-sub">(straight from our Peenya 2nd Stage floor — accurate parts, calm communication)</p>
        </div>
        <div class="pillars-grid">
          ${PILLAR_CARDS.map(
            (card) => `
            <article class="pillar-card" style="transform: rotate(${card.tiltDeg}deg)">
              <div class="pillar-cap" style="background-color: ${card.headerBg}">${card.title}</div>
              <div class="pillar-body">
                <p>${card.description}</p>
                <div>${pillarGraphicSvg(card.icon, card.headerBg)}</div>
              </div>
            </article>
          `
          ).join("")}
        </div>
      </section>

      <section class="photo-duo">
        <button
          type="button"
          class="duo-panel"
          data-zoom-img="./assets/images/IMG-20261206-WA0030_756a8664.jpg"
          data-zoom-title="CNC Turned & Indexed Ring Flanges"
          data-zoom-sub="Stacked black-oxide finish · C80-200223-01"
        >
          <img src="./assets/images/IMG-20261206-WA0030_756a8664.jpg" alt="CNC machined bevelled black-oxide ring flanges" />
          <div class="duo-overlay">
            <div>
              <div class="duo-kicker" style="color:#FFD372">CNC Turning · ±0.01 mm</div>
              <div class="duo-title">Multi-Hole Bevelled Flanges</div>
            </div>
          </div>
        </button>
        <button
          type="button"
          class="duo-panel"
          data-zoom-img="./assets/images/IMG-20261206-WA0013_2e0de871.jpg"
          data-zoom-title="Precision Ground Tapered Spindle Shaft"
          data-zoom-sub="20MnCr5 Case-Hardened · Cylindrical Grinding & Threading"
        >
          <img src="./assets/images/IMG-20261206-WA0013_2e0de871.jpg" alt="Precision ground and threaded tapered spindle shaft" />
          <div class="duo-overlay">
            <div>
              <div class="duo-kicker" style="color:#88C1F8">Spindles &amp; Grinding · ±0.008 mm</div>
              <div class="duo-title">Hardened Tapered Mandrels</div>
            </div>
          </div>
        </button>
      </section>

      <section class="spread-section container">
        <div id="spread-word" class="spread-word" aria-label="Precision">
          ${spreadLetters
            .map(
              (letter, idx) =>
                `<span class="spread-letter" style="transition-delay:${idx * 40}ms; transform: translateY(${
                  idx % 2 === 0 ? -16 : 16
                }px)">${letter}</span>`
            )
            .join("")}
        </div>
        <p class="spread-copy">
          Clean turning, multi-axis milling, cylindrical grinding, and verified finishes—ready for
          immediate assembly on your machine floor.
        </p>
      </section>

      <section aria-label="Featured Precision Components">
        <div class="container slider-top-row">
          <h2 class="section-h2" style="font-size: 1.85rem">Featured Components</h2>
          <button type="button" class="btn-dark-pill" data-nav="products">
            <span>See all our products</span><span>↗</span>
          </button>
        </div>

        <div class="slider-band">
          <button type="button" id="btn-slider-prev" class="slider-arrow left" aria-label="Previous product group">←</button>
          <button type="button" id="btn-slider-next" class="slider-arrow right" aria-label="Next product group">→</button>
          <div class="slider-grid">
            ${visibleSlides
              .map(
                (item) => `
              <article class="slider-cell" style="background-color: ${item.panelBg}">
                <div>
                  <h3 class="slider-cell-title">${item.name}</h3>
                  <div class="slider-cell-meta tabular-nums">${item.category} · ${item.tolerance}</div>
                </div>
                <button
                  type="button"
                  class="slider-thumb-btn"
                  data-zoom-img="${item.image}"
                  data-zoom-title="${escapeHtml(item.name)}"
                  data-zoom-sub="${escapeHtml(item.partCode + " · " + item.material)}"
                >
                  <img src="${item.image}" alt="${escapeHtml(item.imageAlt)}" />
                </button>
                <div>
                  <p class="slider-summary">${item.summary}</p>
                  <button type="button" class="btn-outline-pill" data-quote="${escapeHtml(item.name)}">
                    <span>Quote ${escapeHtml(item.shortLabel)}</span><span>↗</span>
                  </button>
                </div>
              </article>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      <section class="story-map-section container">
        <div class="two-col-grid">
          <div class="col-span-6" style="display:flex;flex-direction:column;gap:2rem">
            <div>
              <div class="kicker-mono">Peenya Industrial Area · Est. 2002</div>
              <h2 class="section-h2" style="margin-top:0.5rem">Crafted with steady hands for machine builders.</h2>
              <p class="story-copy">
                Founded in Peenya 2nd Stage, Bengaluru, Ranganath Enterprises partners with CNC
                component makers, special-purpose machine builders, and industrial OEMs. Led by
                N. S. Ramesh &amp; N. S. Dayanand, our shop floor pairs dependable CNC turning and
                VMC capacity with quiet, transparent communication and timely dispatch.
              </p>
              <div style="margin-top:1.25rem">
                <button type="button" class="btn-navy-pill" data-nav="about">
                  <span>Read our story</span><span>↗</span>
                </button>
              </div>
            </div>

            <div class="card-white-bordered card-pad">
              <div class="hours-head">
                <div class="hours-title">Opening Hours</div>
                <span class="status-badge tabular-nums">${shopStatus}</span>
              </div>
              <dl class="hours-list">
                ${OPENING_HOURS.map(
                  (r) => `
                  <div class="hours-row">
                    <dt>${r.day}</dt>
                    <dd class="${r.hours === "Closed" ? "hours-closed" : ""} tabular-nums">${r.hours}</dd>
                  </div>
                `
                ).join("")}
              </dl>
            </div>
          </div>

          <div class="col-span-6">
            <div class="card-white-bordered">
              <div class="card-pad" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;border-bottom:1px solid rgba(14,14,14,0.12)">
                <div>
                  <div class="hours-title">Visit Our Peenya Facility</div>
                  <p style="font-size:0.875rem;color:rgba(14,14,14,0.75);margin-top:0.25rem">
                    ${BUSINESS_INFO.addressLine1}, ${BUSINESS_INFO.addressLine2}, ${BUSINESS_INFO.cityPostal}
                  </p>
                  <p style="font-size:0.75rem;color:rgba(14,14,14,0.6);margin-top:0.15rem">${BUSINESS_INFO.landmark}</p>
                </div>
                <a
                  href="${BUSINESS_INFO.googleMapsUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-outline-pill"
                  style="background:#FFD372"
                >
                  Directions ↗
                </a>
              </div>
              <div class="map-frame">
                <iframe
                  title="Ranganath Enterprises Peenya 2nd Stage Map"
                  src="${BUSINESS_INFO.googleMapsEmbedUrl}"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <div class="map-footer-bar">
                <a href="${BUSINESS_INFO.phoneHref}" class="tabular-nums" style="font-family:var(--font-mono);font-weight:600">
                  ${BUSINESS_INFO.phoneDisplay}
                </a>
                <button type="button" data-nav="contact" style="background:none;border:none;font-weight:600;color:var(--navy);cursor:pointer">
                  Send Drawing / RFQ →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="gallery-section">
        <div class="container">
          <div class="gallery-head">
            <div>
              <p class="kicker-mono">Peenya 2nd Stage · Real Shop Floor Archive</p>
              <h2 class="section-h2" style="margin-top:0.5rem">Fresh off the CNC chuck &amp; inspection bench.</h2>
            </div>
            <button type="button" class="btn-outline-pill" style="padding:0.75rem 1.5rem;font-size:0.875rem" data-nav="products">
              Browse Full Catalog
            </button>
          </div>
          <div class="gallery-grid">
            ${GALLERY_PHOTOS.map(
              (p) => `
              <button
                type="button"
                class="gallery-card"
                style="transform: rotate(${p.tiltDeg}deg)"
                data-zoom-img="${p.image}"
                data-zoom-title="${escapeHtml(p.caption)}"
                data-zoom-sub="${escapeHtml(p.partNote)}"
              >
                <div class="gallery-thumb">
                  <img src="${p.image}" alt="${escapeHtml(p.caption)}" />
                </div>
                <div class="gallery-caption">
                  <div class="gallery-caption-title">${p.caption}</div>
                  <div class="gallery-caption-note">${p.partNote}</div>
                </div>
              </button>
            `
            ).join("")}
          </div>
        </div>
      </section>

      <section class="cta-strip-section">
        <div class="cta-strip-card">
          <h2 class="section-h2" style="font-size:clamp(1.6rem,3vw,2.4rem)">
            Need a reliable machining partner for your next batch?
          </h2>
          <p class="page-lead" style="color:rgba(14,14,14,0.85)">
            Share your component dimensions, material grade, and batch size. We respond promptly
            with clear lead times and fair pricing.
          </p>
          <div class="cta-btn-row">
            <button type="button" class="btn-green-lg" data-quote="">Request Manufacturing Quote</button>
            <a href="${BUSINESS_INFO.googleMapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-white-lg">
              View Google Maps Location
            </a>
          </div>
        </div>
      </section>
    `;
  }

  function renderAbout() {
    const capabilities = [
      {
        title: "01. CNC Precision Turning",
        detail:
          "High-repeatability shaft turning, bevelled ring flanges, stepped bearing collars, and multi-start threading in alloy steels, stainless, and brass.",
      },
      {
        title: "02. VMC Milling & Slotting",
        detail:
          "Flatness-controlled mounting plates, T-slotted fixtures, pocket-milled housing cups, and intersecting manifold blocks.",
      },
      {
        title: "03. Cylindrical Grinding & Finishing",
        detail:
          "Bearing-journal finishing to ±0.008 mm, surface black-oxide treatment, and permanent laser part-number serialization.",
      },
      {
        title: "04. Shop-Floor Metrology",
        detail:
          "Every production lot passes V-block runout checks, Go/No-Go thread ring gauging, bore plug checks, and surface-plate height inspection.",
      },
    ];

    return `
      <section class="page-hero-banner blue">
        <div class="container">
          <h1 class="page-h1">Built on Calm Accuracy Since 2002</h1>
          <p class="page-lead">
            Inside Ranganath Enterprises in Peenya 2nd Stage, Bengaluru—where machine builders and
            component OEMs count on honest timelines and repeatable tolerances.
          </p>
        </div>
      </section>

      <section class="container" style="padding-top:4rem;padding-bottom:4rem">
        <div class="two-col-grid" style="align-items:center">
          <div class="col-span-6">
            <div class="kicker-mono">Our Story · Peenya Industrial Estate</div>
            <h2 class="section-h2" style="font-size:clamp(1.75rem,3vw,2.4rem);margin-top:0.5rem">
              Two decades of turning raw bar stock into trusted machine assemblies.
            </h2>
            <p class="story-copy">
              Started in 2002 at Sri Maruthi Industrial Town, Peenya 2nd Stage, Ranganath Enterprises
              grew alongside Bengaluru’s machine tool and automation ecosystem. Guided by N. S. Ramesh
              &amp; N. S. Dayanand, our team works closely with design engineers, maintenance heads,
              and purchasing managers who value parts that drop straight into assembly without rework.
            </p>
            <div class="stats-row">
              <div class="stat-box">
                <div class="stat-val tabular-nums" style="color:var(--green)">22+ Yrs</div>
                <div style="font-size:0.75rem;color:rgba(14,14,14,0.75)">Peenya Shop Experience</div>
              </div>
              <div class="stat-box">
                <div class="stat-val tabular-nums" style="color:var(--navy)">±0.008 mm</div>
                <div style="font-size:0.75rem;color:rgba(14,14,14,0.75)">Precision Spindle Runs</div>
              </div>
              <div class="stat-box">
                <div class="stat-val tabular-nums" style="color:var(--terracotta)">100%</div>
                <div style="font-size:0.75rem;color:rgba(14,14,14,0.75)">Pre-Dispatch Check</div>
              </div>
            </div>
          </div>

          <div class="col-span-6" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:1.5rem">
            <div class="gallery-card" style="transform:rotate(-1deg)">
              <div class="gallery-thumb" style="aspect-ratio:3/4">
                <img src="./assets/images/IMG-20261206-WA0012_2798f240.jpg" alt="Ranganath Enterprises Peenya office with quality certificates" />
              </div>
              <div class="gallery-caption-note" style="padding:0.65rem 0.25rem 0">Shop Floor Office &amp; Certifications</div>
            </div>
            <div class="gallery-card" style="transform:rotate(1deg)">
              <div class="gallery-thumb" style="aspect-ratio:3/4">
                <img src="./assets/images/IMG-20261206-WA0008_f4eded4c.jpg" alt="Inspection bench with flanged collars and brackets" />
              </div>
              <div class="gallery-caption-note" style="padding:0.65rem 0.25rem 0">Inspection Bench · Peenya 2nd Stage</div>
            </div>
          </div>
        </div>
      </section>

      <section class="gallery-section" style="border-bottom:1.5px solid var(--ink)">
        <div class="container">
          <h2 class="section-h2" style="margin-bottom:2rem">Machining &amp; Quality Disciplines</h2>
          <div class="form-grid-2">
            ${capabilities
              .map(
                (c) => `
              <div class="card-white-bordered card-pad">
                <h3 style="font-size:1.2rem;font-weight:700;margin-bottom:0.5rem">${c.title}</h3>
                <p style="font-size:0.95rem;color:rgba(14,14,14,0.8)">${c.detail}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderProducts() {
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = ALL_PRODUCTS.filter((item) => {
      const catOk = state.productCategory === "All" || item.category === state.productCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.material.toLowerCase().includes(q) ||
        item.partCode.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q)
      );
    });

    return `
      <section class="page-hero-banner sage">
        <div class="container">
          <h1 class="page-h1">Services &amp; Precision Components</h1>
          <p class="page-lead">
            Every photograph below shows actual CNC turned, milled, and ground parts produced in our
            Peenya 2nd Stage workshop.
          </p>

          <div class="filter-bar">
            <div class="tab-group" role="tablist" aria-label="Filter components">
              ${CATEGORIES.map(
                (cat) => `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${state.productCategory === cat}"
                  class="filter-tab ${state.productCategory === cat ? "active" : ""}"
                  data-cat="${cat}"
                >
                  ${cat}
                </button>
              `
              ).join("")}
            </div>
            <input
              type="search"
              id="product-search-input"
              class="search-input"
              value="${escapeHtml(state.searchQuery)}"
              placeholder="Search part, material, code..."
              aria-label="Search precision components"
            />
          </div>
        </div>
      </section>

      <section class="container">
        ${
          filtered.length === 0
            ? `<div class="card-white-bordered card-pad" style="margin:4rem 0;text-align:center">
                <h2 style="font-size:1.5rem">No matching components found</h2>
                <p style="margin-top:0.5rem;color:rgba(14,14,14,0.75)">We also machine custom parts strictly to your CAD drawing or physical sample.</p>
                <button type="button" id="reset-filters-btn" class="btn-outline-pill" style="margin-top:1rem;background:#FFD372">Reset Filters</button>
               </div>`
            : `<div class="products-grid">
                ${filtered
                  .map(
                    (item) => `
                  <article class="product-card">
                    <div class="product-cap" style="background-color:${item.panelBg}">
                      <span>${item.category}</span>
                      <span class="tabular-nums">${item.partCode}</span>
                    </div>
                    <div class="product-img-wrap">
                      <img src="${item.image}" alt="${escapeHtml(item.imageAlt)}" />
                      <button
                        type="button"
                        class="product-zoom-btn"
                        data-zoom-img="${item.image}"
                        data-zoom-title="${escapeHtml(item.name)}"
                        data-zoom-sub="${escapeHtml(item.partCode + " · " + item.material)}"
                        aria-label="Inspect ${escapeHtml(item.name)}"
                      >
                        <svg viewBox="0 0 24 24" class="icon-sm" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/></svg>
                      </button>
                    </div>
                    <div class="product-body">
                      <div>
                        <h2 style="font-size:1.25rem;font-weight:700">${item.name}</h2>
                        <p style="font-size:0.875rem;color:rgba(14,14,14,0.8);margin-top:0.5rem">${item.summary}</p>
                        <div style="margin-top:0.75rem;font-family:var(--font-mono);font-size:0.75rem;color:rgba(14,14,14,0.75)">
                          <div>Material: <strong style="color:var(--ink)">${item.material}</strong></div>
                          <div class="tabular-nums">Tolerance: <strong style="color:var(--green)">${item.tolerance}</strong> · Batch: <strong style="color:var(--ink)">${item.batchRange}</strong></div>
                        </div>
                        <ul class="spec-list">
                          ${item.specs.map((s) => `<li>· ${s}</li>`).join("")}
                        </ul>
                      </div>
                      <button type="button" class="hero-quote-pill" style="width:100%" data-quote="${escapeHtml(item.name)}">
                        Request Quote for This Part ↗
                      </button>
                    </div>
                  </article>
                `
                  )
                  .join("")}
              </div>`
        }
      </section>
    `;
  }

  function renderContact() {
    const shopStatus = getShopStatus(new Date());
    return `
      <section class="page-hero-banner yellow">
        <div class="container">
          <h1 class="page-h1">Contact &amp; Request a Quote</h1>
          <p class="page-lead">
            Speak directly with our Peenya 2nd Stage engineering team or send your part requirements
            for a clear lead-time and pricing quote.
          </p>
        </div>
      </section>

      <section class="container" style="padding-top:4rem;padding-bottom:4rem">
        <div class="two-col-grid">
          <div class="col-span-7 card-white-bordered card-pad" id="rfq-panel">
            <form id="rfq-form" class="rfq-form" novalidate>
              <div>
                <h2 style="font-size:1.5rem;font-weight:700">Send Component Requirement</h2>
                <p style="font-size:0.875rem;color:rgba(14,14,14,0.7);margin-top:0.25rem">
                  Include material grade, tolerance, and approximate batch quantity for the fastest turnaround.
                </p>
              </div>
              <div class="form-grid-2">
                <div>
                  <label class="form-label" for="rfq-name">Your Name *</label>
                  <input id="rfq-name" type="text" class="form-input" placeholder="e.g. Suresh Kulkarni" />
                  <div class="field-error hidden" id="err-name"></div>
                </div>
                <div>
                  <label class="form-label" for="rfq-company">Company / Machine Builder</label>
                  <input id="rfq-company" type="text" class="form-input" placeholder="Optional" />
                </div>
              </div>
              <div class="form-grid-2">
                <div>
                  <label class="form-label" for="rfq-contact">Phone Number or Email *</label>
                  <input id="rfq-contact" type="text" class="form-input" placeholder="+91 98XXX XXXXX or name@company.com" />
                  <div class="field-error hidden" id="err-contact"></div>
                </div>
                <div>
                  <label class="form-label" for="rfq-qty">Batch Quantity (pcs)</label>
                  <input id="rfq-qty" type="number" min="1" class="form-input tabular-nums" placeholder="e.g. 100" />
                  <div class="field-error hidden" id="err-qty"></div>
                </div>
              </div>
              <div>
                <label class="form-label" for="rfq-component">Component / Machining Service *</label>
                <input id="rfq-component" list="component-suggestions" class="form-input" value="${escapeHtml(state.preselectedComponent)}" placeholder="Select a component or type custom part name" />
                <datalist id="component-suggestions">
                  ${ALL_PRODUCTS.map((p) => `<option value="${escapeHtml(p.name)}"></option>`).join("")}
                  <option value="Custom CNC Turning Job Work"></option>
                  <option value="Custom VMC Milling Job Work"></option>
                </datalist>
                <div class="field-error hidden" id="err-component"></div>
              </div>
              <div>
                <label class="form-label" for="rfq-notes">Material, Tolerance &amp; Drawing Notes *</label>
                <textarea id="rfq-notes" rows="4" class="form-textarea" placeholder="Example: EN24 alloy steel, black-oxide finish, ±0.01 mm concentricity..."></textarea>
                <div class="field-error hidden" id="err-notes"></div>
              </div>
              <button type="submit" class="btn-green-lg" style="width:100%">Submit Quote Inquiry</button>
            </form>
          </div>

          <div class="col-span-5" style="display:flex;flex-direction:column;gap:1.5rem">
            <div class="card-white-bordered card-pad">
              <div class="hours-head">
                <div class="hours-title">Shop Hours</div>
                <span class="status-badge tabular-nums">${shopStatus}</span>
              </div>
              <dl class="hours-list">
                ${OPENING_HOURS.map(
                  (r) => `
                  <div class="hours-row">
                    <dt>${r.day}</dt>
                    <dd class="${r.hours === "Closed" ? "hours-closed" : ""} tabular-nums">${r.hours}</dd>
                  </div>
                `
                ).join("")}
              </dl>
            </div>

            <div class="card-white-bordered">
              <div class="card-pad">
                <div class="hours-title">Peenya 2nd Stage Workshop</div>
                <p style="font-size:0.875rem;color:rgba(14,14,14,0.8);margin-top:0.5rem">
                  ${BUSINESS_INFO.addressLine1}<br/>
                  ${BUSINESS_INFO.addressLine2}<br/>
                  ${BUSINESS_INFO.cityPostal}
                </p>
                <div style="margin-top:1rem;display:flex;flex-wrap:wrap;gap:0.75rem">
                  <a href="${BUSINESS_INFO.phoneHref}" class="btn-outline-pill" style="background:var(--cream)">
                    ${BUSINESS_INFO.phoneDisplay}
                  </a>
                  <a href="${BUSINESS_INFO.googleMapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline-pill" style="background:var(--yellow)">
                    Open Google Maps ↗
                  </a>
                </div>
              </div>
              <div class="map-frame" style="border-top:1px solid rgba(14,14,14,0.15)">
                <iframe
                  title="Ranganath Enterprises Location Map"
                  src="${BUSINESS_INFO.googleMapsEmbedUrl}"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function wirePageInteractions() {
    document.querySelectorAll("[data-zoom-img]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(
          btn.getAttribute("data-zoom-img"),
          btn.getAttribute("data-zoom-title"),
          btn.getAttribute("data-zoom-sub")
        );
      });
    });

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => navigateTo(btn.getAttribute("data-nav")));
    });

    document.querySelectorAll("[data-quote]").forEach((btn) => {
      btn.addEventListener("click", () => navigateTo("contact", btn.getAttribute("data-quote") || ""));
    });

    const heroPrev = document.getElementById("btn-hero-prev");
    const heroNext = document.getElementById("btn-hero-next");
    if (heroPrev) {
      heroPrev.addEventListener("click", () => {
        state.heroIndex = (state.heroIndex - 1 + HERO_SHOWCASE.length) % HERO_SHOWCASE.length;
        render();
      });
    }
    if (heroNext) {
      heroNext.addEventListener("click", () => {
        state.heroIndex = (state.heroIndex + 1) % HERO_SHOWCASE.length;
        render();
      });
    }

    const sliderPrev = document.getElementById("btn-slider-prev");
    const sliderNext = document.getElementById("btn-slider-next");
    if (sliderPrev) {
      sliderPrev.addEventListener("click", () => {
        state.sliderOffset = (state.sliderOffset - 1 + ALL_PRODUCTS.length) % ALL_PRODUCTS.length;
        render();
      });
    }
    if (sliderNext) {
      sliderNext.addEventListener("click", () => {
        state.sliderOffset = (state.sliderOffset + 1) % ALL_PRODUCTS.length;
        render();
      });
    }

    const spreadWord = document.getElementById("spread-word");
    if (spreadWord) {
      if ("IntersectionObserver" in window) {
        const obs = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              spreadWord.classList.add("visible");
              obs.disconnect();
            }
          },
          { threshold: 0.25 }
        );
        obs.observe(spreadWord);
      } else {
        spreadWord.classList.add("visible");
      }
    }

    document.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.productCategory = btn.getAttribute("data-cat");
        render();
      });
    });

    const searchInput = document.getElementById("product-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const refreshed = document.getElementById("product-search-input");
        if (refreshed) {
          refreshed.focus();
          if (pos !== null) refreshed.setSelectionRange(pos, pos);
        }
      });
    }

    const resetBtn = document.getElementById("reset-filters-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.productCategory = "All";
        state.searchQuery = "";
        render();
      });
    }

    const rfqForm = document.getElementById("rfq-form");
    if (rfqForm) {
      rfqForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("rfq-name").value.trim();
        const company = document.getElementById("rfq-company").value.trim();
        const contact = document.getElementById("rfq-contact").value.trim();
        const qty = document.getElementById("rfq-qty").value.trim();
        const component = document.getElementById("rfq-component").value.trim();
        const notes = document.getElementById("rfq-notes").value.trim();

        const setErr = (id, msg) => {
          const el = document.getElementById(id);
          if (msg) {
            el.textContent = msg;
            el.classList.remove("hidden");
          } else {
            el.textContent = "";
            el.classList.add("hidden");
          }
        };

        let valid = true;
        if (name.length < 2) {
          setErr("err-name", "Please enter your full name.");
          valid = false;
        } else setErr("err-name", "");

        const looksEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
        const digits = contact.replace(/\D/g, "");
        const looksPhone = digits.length >= 10 && digits.length <= 15;
        if (!contact || (!looksEmail && !looksPhone)) {
          setErr("err-contact", "Enter a valid 10-digit phone number or email address.");
          valid = false;
        } else setErr("err-contact", "");

        if (!component) {
          setErr("err-component", "Please select or describe the component required.");
          valid = false;
        } else setErr("err-component", "");

        if (qty && (!Number.isFinite(Number(qty)) || Number(qty) < 1)) {
          setErr("err-qty", "Quantity must be at least 1.");
          valid = false;
        } else setErr("err-qty", "");

        if (notes.length < 10) {
          setErr("err-notes", "Please share material, tolerance, or drawing notes (min. 10 characters).");
          valid = false;
        } else setErr("err-notes", "");

        if (!valid) return;

        const refId = `RE-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
        const mailSubject = encodeURIComponent(`RFQ ${refId}: ${component}`);
        const mailBody = encodeURIComponent(
          `Name: ${name}\nCompany: ${company}\nContact: ${contact}\nComponent: ${component}\nQuantity: ${qty}\nNotes: ${notes}`
        );

        document.getElementById("rfq-panel").innerHTML = `
          <div style="padding:2rem 1rem;text-align:center">
            <div class="kicker-mono">Inquiry Reference · ${refId}</div>
            <h2 style="font-size:1.85rem;font-weight:700;margin-top:0.75rem">Quote Request Prepared</h2>
            <p style="margin:0.75rem auto;max-width:26rem;color:rgba(14,14,14,0.8)">
              Thank you, <strong>${escapeHtml(name)}</strong>. Your inquiry for
              <strong>${escapeHtml(component)}</strong> is ready.
            </p>
            <div style="margin-top:1.5rem;display:flex;flex-wrap:wrap;justify-content:center;gap:0.75rem">
              <a href="mailto:${BUSINESS_INFO.email}?subject=${mailSubject}&body=${mailBody}" class="btn-green-lg">Open in Email App</a>
              <button type="button" id="another-rfq-btn" class="btn-outline-pill" style="padding:0.85rem 1.5rem;font-size:0.875rem">Submit Another Request</button>
            </div>
          </div>
        `;
        document.getElementById("another-rfq-btn").addEventListener("click", () => {
          state.preselectedComponent = "";
          render();
        });
      });
    }
  }

  function updateActiveNav() {
    document.querySelectorAll("[data-route]").forEach((el) => {
      const match = el.getAttribute("data-route") === state.route;
      el.classList.toggle("active", match);
      if (match) el.setAttribute("aria-current", "page");
      else el.removeAttribute("aria-current");
    });
  }

  function syncRouteFromHash() {
    const clean = (window.location.hash || "#/").replace(/^#\/?/, "").toLowerCase();
    if (clean === "about") state.route = "about";
    else if (clean === "products") state.route = "products";
    else if (clean === "contact") state.route = "contact";
    else state.route = "home";
  }

  function render() {
    const main = document.getElementById("main-content");
    if (state.route === "about") main.innerHTML = renderAbout();
    else if (state.route === "products") main.innerHTML = renderProducts();
    else if (state.route === "contact") main.innerHTML = renderContact();
    else main.innerHTML = renderHome();
    updateActiveNav();
    wirePageInteractions();
  }

  function init() {
    document.getElementById("footer-year").textContent = String(new Date().getFullYear());
    mountStaticLogos();

    window.addEventListener("scroll", () => {
      document.getElementById("nav-bar-wrap").classList.toggle("scrolled", window.scrollY > 28);
    }, { passive: true });

    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    const iconOpen = document.getElementById("menu-icon-open");
    const iconClose = document.getElementById("menu-icon-close");

    function closeDrawer() {
      drawer.classList.add("hidden");
      iconOpen.classList.remove("hidden");
      iconClose.classList.add("hidden");
      toggleBtn.setAttribute("aria-expanded", "false");
    }

    toggleBtn.addEventListener("click", () => {
      const opening = drawer.classList.contains("hidden");
      drawer.classList.toggle("hidden", !opening);
      iconOpen.classList.toggle("hidden", opening);
      iconClose.classList.toggle("hidden", !opening);
      toggleBtn.setAttribute("aria-expanded", opening ? "true" : "false");
    });

    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));

    document.getElementById("header-quote-btn").addEventListener("click", () => navigateTo("contact", ""));
    document.getElementById("mobile-quote-btn").addEventListener("click", () => {
      closeDrawer();
      navigateTo("contact", "");
    });

    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox-modal").addEventListener("click", (e) => {
      if (e.target.id === "lightbox-modal") closeLightbox();
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });

    window.addEventListener("hashchange", () => {
      syncRouteFromHash();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    syncRouteFromHash();
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
