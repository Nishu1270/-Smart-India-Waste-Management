// ============================================================================
// BHARAT SMART WASTE MANAGEMENT - CORE APPLICATION CONTROLLER
// ============================================================================

window.BSW_APP = {
  currentView: "dashboard",
  currentRole: "Citizen (Swachh Champion)",
  audioContext: null,
  facilityMapInstance: null,

  init() {
    this.bindNavigation();
    this.bindRoleSwitcher();
    this.refreshMetrics();
    this.renderLastUpdatedTime();

    // Initialize Submodules
    if (window.BSW_TRAINING) window.BSW_TRAINING.init();
    if (window.BSW_REPORT) window.BSW_REPORT.init();
    if (window.BSW_TRACKING) window.BSW_TRACKING.init();
    if (window.BSW_STORE) window.BSW_STORE.init();
    if (window.BSW_REWARDS) window.BSW_REWARDS.init();
    if (window.BSW_SWACHHBOT) window.BSW_SWACHHBOT.init();

    this.initFacilityMap();
    this.switchView("dashboard");
  },

  toggleSidebar() {
    const sidebar = document.getElementById("app-sidebar");
    if (sidebar) sidebar.classList.toggle("-translate-x-full");
  },

  bindNavigation() {
    const navLinks = document.querySelectorAll("[data-nav-target]");
    navLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = link.dataset.navTarget;
        this.switchView(target);
        if (window.innerWidth < 1024) {
          const sidebar = document.getElementById("app-sidebar");
          if (sidebar) sidebar.classList.add("-translate-x-full");
        }
      });
    });
  },

  bindRoleSwitcher() {
    const roleSelect = document.getElementById("role-switcher-select");
    if (roleSelect) {
      roleSelect.addEventListener("change", (e) => {
        this.currentRole = e.target.value;
        this.showToast(`Active Persona set to: ${this.currentRole}`, "info");
      });
    }
  },

  switchView(viewName) {
    this.currentView = viewName;

    // Hide all view containers
    const views = document.querySelectorAll(".app-view-container");
    views.forEach((v) => v.classList.add("hidden"));

    // Show target view container
    const targetEl = document.getElementById(`view-${viewName}`);
    if (targetEl) targetEl.classList.remove("hidden");

    // Update nav active states
    const navLinks = document.querySelectorAll("[data-nav-target]");
    navLinks.forEach((link) => {
      if (link.dataset.navTarget === viewName) {
        link.classList.add("nav-item-active");
        link.classList.remove("text-slate-400", "hover:bg-slate-800/80", "hover:text-slate-200");
      } else {
        link.classList.remove("nav-item-active");
        link.classList.add("text-slate-400", "hover:bg-slate-800/80", "hover:text-slate-200");
      }
    });

    const titleMap = {
      dashboard: "Swachh Dashboard & National Indicators",
      training: "Citizen & Sanitation Worker Digital Academy",
      report: "See Waste, Send Photo (Geo-Tagged Report)",
      tracking: "Live Collection Vehicle Fleet Telematics",
      map: "Pan-India Solid Waste Processing Facilities",
      store: "Waste Utilities & Composting Store",
      rewards: "Swachh Reward Incentives & Points Wallet"
    };

    const breadcrumbEl = document.getElementById("header-view-title");
    if (breadcrumbEl) {
      breadcrumbEl.innerText = titleMap[viewName] || "Overview";
    }

    if (viewName === "map" && this.facilityMapInstance) {
      setTimeout(() => this.facilityMapInstance.invalidateSize(), 150);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  refreshMetrics() {
    const m = window.BSW_DATA.metrics;

    const treatedEl = document.getElementById("treated-waste-metric");
    const untreatedEl = document.getElementById("untreated-waste-metric");
    const uncountedEl = document.getElementById("uncounted-waste-metric");
    const segregationEl = document.getElementById("segregation-rate");
    const reportsEl = document.getElementById("reports-filed");
    const activeVehEl = document.getElementById("active-vehicles");

    if (treatedEl) treatedEl.innerText = `${m.treatedWastePercent}%`;
    if (untreatedEl) untreatedEl.innerText = `${m.untreatedWastePercent}%`;
    if (uncountedEl) uncountedEl.innerText = `${m.uncountedWastePercent}%`;
    if (segregationEl) segregationEl.innerText = `${m.segregationRatePercent}%`;
    if (reportsEl) reportsEl.innerText = m.reportsFiledTotal.toLocaleString("en-IN");
    if (activeVehEl) activeVehEl.innerText = m.activeCollectionVehicles.toLocaleString("en-IN");
  },

  renderLastUpdatedTime() {
    const el = document.getElementById("last-updated");
    if (el) {
      el.innerText = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
    }
  },

  initFacilityMap() {
    const mapEl = document.getElementById("facility-leaflet-map");
    if (!mapEl || typeof L === "undefined") return;

    this.facilityMapInstance = L.map("facility-leaflet-map", {
      center: [21.5000, 78.9629],
      zoom: 5,
      scrollWheelZoom: true
    });

    L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: "abcd",
      maxZoom: 18
    }).addTo(this.facilityMapInstance);

    window.BSW_DATA.facilities.forEach((f) => {
      const pinIcon = L.divIcon({
        className: "custom-facility-pin",
        html: `
          <div style="background:${f.color}; color:#ffffff; width:32px; height:32px; border-radius:50%; border:2px solid #ffffff; display:flex; align-items:center; justify-content:center; box-shadow:0 0 10px ${f.color}; cursor:pointer;">
            <i class="fa-solid ${f.type === 'wtoe' ? 'fa-bolt' : f.type === 'biomethanization' ? 'fa-gas-pump' : f.type === 'recycling' ? 'fa-recycle' : 'fa-dumpster'} text-xs"></i>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      const popup = `
        <div class="p-2 font-sans" style="min-width: 220px;">
          <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded text-white" style="background:${f.color}">${f.typeName}</span>
          <h4 class="font-bold text-slate-900 text-xs mt-1.5">${f.name}</h4>
          <p class="text-[11px] text-slate-500">${f.city}, ${f.state}</p>
          <div class="mt-2 text-xs bg-slate-50 p-2 rounded border border-slate-200">
            <div>Capacity: <b>${f.dailyCapacityMT} MT/day</b></div>
            <div>Output: <b class="text-emerald-700">${f.output}</b></div>
            <div>Status: <span class="text-emerald-600 font-bold">${f.status}</span></div>
          </div>
        </div>
      `;

      L.marker([f.lat, f.lng], { icon: pinIcon })
        .bindPopup(popup)
        .addTo(this.facilityMapInstance);
    });
  },

  playSuccessBeep() {
    try {
      if (!this.audioContext) {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      }
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, this.audioContext.currentTime);
      gain.gain.setValueAtTime(0.08, this.audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(this.audioContext.destination);
      osc.start();
      osc.stop(this.audioContext.currentTime + 0.12);
    } catch (e) {}
  },

  toggleFullScreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      this.showToast("Full screen mode activated", "info");
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        this.showToast("Exited full screen mode", "info");
      }
    }
  },

  showToast(message, type = "success") {
    const toast = document.createElement("div");
    const colors = {
      success: "bg-emerald-800 text-white border-emerald-600",
      info: "bg-slate-900 text-white border-slate-700",
      error: "bg-red-700 text-white border-red-500"
    };

    toast.className = `fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl shadow-2xl border text-xs font-medium flex items-center gap-2.5 transition-all duration-300 transform translate-y-4 opacity-0 ${colors[type] || colors.success}`;
    toast.innerHTML = `
      <i class="fa-solid ${type === 'error' ? 'fa-triangle-exclamation' : 'fa-circle-check'} text-sm"></i>
      <span>${message}</span>
    `;

    document.body.appendChild(toast);

    setTimeout(() => toast.classList.remove("translate-y-4", "opacity-0"), 50);
    setTimeout(() => {
      toast.classList.add("translate-y-4", "opacity-0");
      setTimeout(() => toast.remove(), 300);
    }, 3800);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  window.BSW_APP.init();
});
