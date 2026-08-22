// ============================================================================
// BHARAT SMART WASTE MANAGEMENT - CORE DATA STORE
// ============================================================================

window.BSW_DATA = {
  // National & Municipal Waste Indicators
  metrics: {
    treatedWastePercent: 54,
    untreatedWastePercent: 24,
    uncountedWastePercent: 22,
    segregationRatePercent: 75,
    dailyGeneratedMT: 165000,
    landfillDivertedMT: 89100,
    carbonCreditsEarnedMT: 42300,
    activeCollectionVehicles: 1248,
    reportsFiledTotal: 3412,
    reportsResolvedTotal: 3280,
    facilitiesSummary: {
      wtePlants: 249,
      biomassPowerPlants: 819,
      smallBiogasPlants: "50.8 Lakhs",
      recyclingCenters: 1420
    }
  },

  // Processing & Treatment Facilities Master
  facilities: [
    {
      id: "FAC-01",
      name: "Indore Bio-CNG Super-Plant (Gobar-Dhan)",
      type: "biomethanization",
      typeName: "Biomethanization & CBG",
      city: "Indore",
      state: "Madhya Pradesh",
      lat: 22.7196,
      lng: 75.8577,
      dailyCapacityMT: 550,
      output: "17,500 kg Bio-CNG / day",
      status: "Operational 100%",
      manager: "A. K. Sharma",
      contact: "+91 731 254 9901",
      color: "#f59e0b"
    },
    {
      id: "FAC-02",
      name: "Okhla Integrated Waste-to-Energy Plant",
      type: "wtoe",
      typeName: "Waste-to-Energy (WtE)",
      city: "New Delhi",
      state: "Delhi",
      lat: 28.5355,
      lng: 77.2750,
      dailyCapacityMT: 2000,
      output: "23 MW Clean Electricity",
      status: "Operational 98%",
      manager: "Sunil Narain",
      contact: "+91 11 2681 4402",
      color: "#ef4444"
    },
    {
      id: "FAC-03",
      name: "Hadapsar Municipal Composting & Bio-Gas",
      type: "biomethanization",
      typeName: "Biomethanization",
      city: "Pune",
      state: "Maharashtra",
      lat: 18.5089,
      lng: 73.9259,
      dailyCapacityMT: 300,
      output: "45 MT Organic Fertilizer / day",
      status: "Operational 96%",
      manager: "P. Deshmukh",
      contact: "+91 20 2687 1102",
      color: "#f59e0b"
    },
    {
      id: "FAC-04",
      name: "Sriperumbudur Plastic Upcycling Cluster",
      type: "recycling",
      typeName: "Plastic Recycling & Flaking",
      city: "Chennai",
      state: "Tamil Nadu",
      lat: 12.9675,
      lng: 79.9406,
      dailyCapacityMT: 450,
      output: "High-Grade rPET Granules",
      status: "Operational 100%",
      manager: "S. Venkatesh",
      contact: "+91 44 2716 3390",
      color: "#3b82f6"
    },
    {
      id: "FAC-05",
      name: "Jawaharnagar Solid Waste Processing Terminal",
      type: "wtoe",
      typeName: "Waste-to-Energy (WtE)",
      city: "Hyderabad",
      state: "Telangana",
      lat: 17.5250,
      lng: 78.5860,
      dailyCapacityMT: 2400,
      output: "24 MW Power to Grid",
      status: "Operational 99%",
      manager: "K. Raghunath",
      contact: "+91 40 2719 8812",
      color: "#ef4444"
    },
    {
      id: "FAC-06",
      name: "Dankuni E-Waste & Metal Scrap Recovery",
      type: "scrap",
      typeName: "Authorized Scrap Recovery",
      city: "Kolkata",
      state: "West Bengal",
      lat: 22.6853,
      lng: 88.2934,
      dailyCapacityMT: 180,
      output: "Recovered Copper, Aluminium & Gold",
      status: "Operational 94%",
      manager: "D. Banerjee",
      contact: "+91 33 2659 0041",
      color: "#10b981"
    }
  ],

  // Live Collection Vehicle Fleet
  vehicles: [
    {
      id: "SW-104",
      regNo: "DL 01 EV 104",
      type: "Electric Hydraulic Tipper (EV)",
      driver: "Rameshwar Singh",
      phone: "+91 98114 99201",
      ward: "Ward 42 - Rohini Sector 14",
      city: "Delhi",
      lat: 28.7041,
      lng: 77.1025,
      speedKmh: 24,
      batteryPercent: 78,
      binFillPercent: 68,
      status: "Collecting Route",
      etaMins: 8,
      wasteCollectedKg: 850
    },
    {
      id: "SW-208",
      regNo: "MH 12 TC 208",
      type: "CNG Waste Compactor 6-Ton",
      driver: "Santosh Ghorpade",
      phone: "+91 98220 33819",
      ward: "Ward 18 - Kothrud & Karve Nagar",
      city: "Pune",
      lat: 18.5074,
      lng: 73.8077,
      speedKmh: 18,
      batteryPercent: 92,
      binFillPercent: 84,
      status: "Enroute to Hadapsar Plant",
      etaMins: 14,
      wasteCollectedKg: 4200
    },
    {
      id: "SW-312",
      regNo: "KA 05 GW 312",
      type: "E-Cart Segregated Door-to-Door",
      driver: "Manjunath Gowda",
      phone: "+91 94480 66120",
      ward: "Ward 85 - Indiranagar 100ft Road",
      city: "Bengaluru",
      lat: 12.9784,
      lng: 77.6408,
      speedKmh: 12,
      batteryPercent: 65,
      binFillPercent: 42,
      status: "Door-to-Door Pickup",
      etaMins: 5,
      wasteCollectedKg: 340
    }
  ],

  // Citizen Reports Database
  reports: [
    {
      id: "SWM-REP-9041",
      date: "2026-08-23 01:15",
      photoUrl: "https://images.unsplash.com/photo-1605600659908-0ef719419d41?w=400&q=80",
      category: "Mixed Commercial & Plastic Dump",
      urgency: "HIGH",
      estTonnageKg: 420,
      location: "Near Ring Road Flyover, Ward 42, Delhi",
      lat: 28.7012,
      lng: 77.1044,
      status: "Assigned to Tipper SW-104",
      reporter: "Ananya Deshmukh",
      pointsAwarded: 50
    },
    {
      id: "SWM-REP-9038",
      date: "2026-08-22 18:40",
      photoUrl: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&q=80",
      category: "Market Vegetable & Wet Organic Scrap",
      urgency: "NORMAL",
      estTonnageKg: 280,
      location: "Subzi Mandi Gate 2, Pune",
      lat: 18.5110,
      lng: 73.8120,
      status: "Cleaned & Dispatched to Composter",
      reporter: "Karan Johar",
      pointsAwarded: 50
    },
    {
      id: "SWM-REP-9022",
      date: "2026-08-22 14:10",
      photoUrl: "https://images.unsplash.com/photo-1526951521990-620dc14c214b?w=400&q=80",
      category: "Construction & Demolition Debris",
      urgency: "CRITICAL",
      estTonnageKg: 1200,
      location: "Outer Ring Road, Bengaluru",
      lat: 12.9750,
      lng: 77.6430,
      status: "Resolved & Cleared",
      reporter: "Sneha Reddy",
      pointsAwarded: 50
    }
  ],

  // Training Curriculums
  trainingCitizen: [
    {
      step: 1,
      title: "3-Way Source Segregation",
      icon: "fa-trash-can",
      content: "Master the 3-Bin Color Coding: Green Bin for Wet/Biodegradable kitchen waste, Blue Bin for Dry recyclables (paper, plastic, glass, metal), and Red/Black Bin for Domestic Hazardous waste (sanitary, batteries, paints).",
      keyRule: "Never mix wet food scraps with dry recyclable paper or cardboard.",
      quiz: {
        question: "Which bin should banana peels and vegetable scraps go into?",
        options: ["Blue Bin (Dry Waste)", "Green Bin (Wet Waste)", "Red Bin (Hazardous)"],
        answer: 1
      }
    },
    {
      step: 2,
      title: "Aerobic Home Composting",
      icon: "fa-seedling",
      content: "Transform daily food waste into nutrient-rich black gold for potted plants. Mix 60% wet scraps with 40% carbon-rich dry leaves or coco-peat. Ensure adequate aeration to prevent foul odors.",
      keyRule: "Avoid adding excess dairy, meat bones, or oily gravies in home composting bins.",
      quiz: {
        question: "What is needed alongside food scraps to maintain a healthy compost balance?",
        options: ["Plastic bags", "Carbon-rich dry leaves / coco-peat", "Chemical bleach"],
        answer: 1
      }
    },
    {
      step: 3,
      title: "Single-Use Plastic Reduction & Extended Producer Responsibility",
      icon: "fa-recycle",
      content: "Clean, dry and flatten plastic milk pouches, bottles, and snack wrappers before depositing in the dry waste bin. Segregated dry plastics enter formal recyclers instead of choking urban storm drains.",
      keyRule: "Rinse milk pouches and food containers with a splash of water before disposal.",
      quiz: {
        question: "Why should plastic food containers be rinsed before dry bin disposal?",
        options: ["To weigh more", "To prevent mold contamination and enable recycling", "It is not necessary"],
        answer: 1
      }
    },
    {
      step: 4,
      title: "Swachh Bharat Citizen Certification",
      icon: "fa-award",
      content: "You are now fully trained in responsible waste generation. Pledge to maintain 100% segregation at source and encourage your residential society!",
      keyRule: "Segregation at source eliminates 90% of landfill accumulation.",
      quiz: {
        question: "What percentage of urban waste can be diverted from landfills via source segregation?",
        options: ["Up to 10%", "Up to 30%", "Up to 90%"],
        answer: 2
      }
    }
  ],

  trainingWorker: [
    {
      step: 1,
      title: "PPE Gear & Occupational Safety",
      icon: "fa-vest",
      content: "Mandatory safety gear for sanitation heroes: Heavy-duty puncture-resistant nitrile gloves, steel-toe boots, reflective high-visibility jackets, and N95 dust masks during sweeping and tipper loading.",
      keyRule: "Never handle broken glass or medical needles with bare hands.",
      quiz: {
        question: "Which gloves are mandatory when handling segregated waste containers?",
        options: ["Thin polythene gloves", "Puncture-resistant heavy-duty nitrile gloves", "No gloves needed"],
        answer: 1
      }
    },
    {
      step: 2,
      title: "Hydraulic Tipper & Compactor Operation",
      icon: "fa-truck-ramp-box",
      content: "Safe operation of hydraulic bin lifters and tailgate compactors. Always verify that bystanders are clear of the rear hopper sweep zone before engaging hydraulic PTO controls.",
      keyRule: "Never bypass safety interlocks on compactor mechanisms.",
      quiz: {
        question: "What must be checked before engaging the hydraulic compactor blade?",
        options: ["Verify rear zone is completely clear of personnel", "Accelerate vehicle engine to max", "Close eyes"],
        answer: 0
      }
    },
    {
      step: 3,
      title: "GPS Route Optimization & Ward Telematics",
      icon: "fa-route",
      content: "Adhere to the GIS-optimized route schedule to ensure zero missed collection points, 20% fuel conservation, and real-time citizen ETA synchronization on the SmartWaste portal.",
      keyRule: "Report road blockages immediately on the driver telematics console.",
      quiz: {
        question: "What is the primary benefit of adhering to GIS-mapped collection routes?",
        options: ["Zero missed pickups and optimized fuel consumption", "Allows speeding", "No benefit"],
        answer: 0
      }
    },
    {
      step: 4,
      title: "Hazardous & Sanitary Waste Segregated Handling",
      icon: "fa-biohazard",
      content: "Specialized yellow bag protocol for sanitary pads, expired medicaments, and battery cells. Deliver directly to authorized incinerator / TSDDF treatment centers without secondary compaction.",
      keyRule: "Domestic sanitary waste must be wrapped in marked paper and kept segregated.",
      quiz: {
        question: "Where should segregated domestic hazardous waste be routed?",
        options: ["Open municipal drain", "Authorized TSDF / Incinerator treatment facility", "Compost pit"],
        answer: 1
      }
    }
  ],

  // Waste Utilities Store Catalog
  products: [
    {
      id: "PROD-01",
      name: "Twin Segregation Bins (Wet + Dry)",
      category: "Bins",
      priceINR: 499,
      image: "🗑️",
      description: "Color-coded 20L Wet (Green) and Dry (Blue) heavy-duty bins with foot pedal lids.",
      inStock: true
    },
    {
      id: "PROD-02",
      name: "Aerobic Home Composter Kit",
      category: "Composting",
      priceINR: 799,
      image: "🌱",
      description: "Dual-tier odor-free composter bin with 2kg bio-enzyme microbe starter powder.",
      inStock: true
    },
    {
      id: "PROD-03",
      name: "Microbe Compost Bio-Activator (1kg)",
      category: "Composting",
      priceINR: 199,
      image: "🧪",
      description: "Accelerates organic decomposition in 25 days with zero odor and zero flies.",
      inStock: true
    },
    {
      id: "PROD-04",
      name: "Sanitation Hero PPE Safety Kit",
      category: "Safety",
      priceINR: 599,
      image: "🦺",
      description: "Puncture-proof heavy nitrile gloves, reflective jacket, N95 masks, and safety goggles.",
      inStock: true
    },
    {
      id: "PROD-05",
      name: "Biodegradable Garbage Bags (Pack of 60)",
      category: "Accessories",
      priceINR: 249,
      image: "🛍️",
      description: "100% plant-starch based compostable bags (IS/ISO 17088 certified).",
      inStock: true
    },
    {
      id: "PROD-06",
      name: "Hazardous Red Box (Sharps & E-Waste)",
      category: "Bins",
      priceINR: 299,
      image: "🔴",
      description: "Puncture-resistant container for battery cells, expired pharma & tube lights.",
      inStock: true
    }
  ],

  // Swachh Rewards Catalog
  rewards: [
    { id: "REW-01", pointsCost: 100, title: "₹100 Municipal Property Tax Rebate", desc: "Digital voucher deductible on municipal portal.", icon: "fa-receipt" },
    { id: "REW-02", pointsCost: 150, title: "Free 5kg Organic Compost Bag", desc: "Redeemable at any city municipal park nursery.", icon: "fa-seedling" },
    { id: "REW-03", pointsCost: 200, title: "₹200 Green Utility Store Coupon", desc: "Applicable on home composter bins & biodegradable liners.", icon: "fa-bag-shopping" },
    { id: "REW-04", pointsCost: 300, title: "Swachh Bharat Green Champion Trophy", desc: "Official digital badge and civic honor certificate.", icon: "fa-award" }
  ]
};
