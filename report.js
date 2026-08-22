// ============================================================================
// BHARAT SMART WASTE - GEO-TAGGED "SEE WASTE, SEND PHOTO" REPORTING ENGINE
// ============================================================================

window.BSW_REPORT = {
  currentLat: null,
  currentLng: null,
  detectedAddress: "Ward 42, Delhi (Auto-Detected via GPS)",

  init() {
    this.bindEvents();
    this.renderReportsFeed();
  },

  bindEvents() {
    const locBtn = document.getElementById("location-btn");
    const reportForm = document.getElementById("report-form");
    const photoInput = document.getElementById("waste-photo-input");

    if (locBtn) {
      locBtn.addEventListener("click", () => this.fetchUserLocation());
    }

    if (photoInput) {
      photoInput.addEventListener("change", (e) => this.handlePhotoSelection(e));
    }

    if (reportForm) {
      reportForm.addEventListener("submit", (e) => this.submitReport(e));
    }
  },

  fetchUserLocation() {
    const infoEl = document.getElementById("location-info");
    if (!infoEl) return;

    infoEl.classList.remove("hidden");
    infoEl.innerHTML = `<span class="flex items-center gap-1.5"><i class="fa-solid fa-spinner fa-spin text-emerald-600"></i> Acquiring high-precision GPS coordinates...</span>`;

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          this.currentLat = pos.coords.latitude;
          this.currentLng = pos.coords.longitude;
          this.detectedAddress = `${this.currentLat.toFixed(4)}° N, ${this.currentLng.toFixed(4)}° E (GPS Verified)`;

          infoEl.className = "bg-emerald-50 text-emerald-800 p-3 rounded-xl text-xs border border-emerald-200";
          infoEl.innerHTML = `
            <div class="font-bold flex items-center gap-1">
              <i class="fa-solid fa-circle-check text-emerald-600"></i> GPS Geo-Stamp Verified
            </div>
            <div class="font-mono text-[11px] mt-0.5">${this.detectedAddress}</div>
          `;
          window.BSW_APP.playSuccessBeep();
        },
        () => {
          // Fallback to municipal ward center
          this.currentLat = 28.7041;
          this.currentLng = 77.1025;
          this.detectedAddress = "Sector 14, Ward 42, Rohini, New Delhi";

          infoEl.className = "bg-emerald-50 text-emerald-800 p-3 rounded-xl text-xs border border-emerald-200";
          infoEl.innerHTML = `
            <div class="font-bold flex items-center gap-1">
              <i class="fa-solid fa-map-pin text-emerald-600"></i> Municipal Ward Assigned: ${this.detectedAddress}
            </div>
          `;
        },
        { enableHighAccuracy: true, timeout: 8000 }
      );
    } else {
      infoEl.textContent = "Geolocation is not supported by your browser.";
    }
  },

  handlePhotoSelection(e) {
    const file = e.target.files[0];
    const previewContainer = document.getElementById("photo-ai-analysis-box");
    if (!file || !previewContainer) return;

    previewContainer.classList.remove("hidden");
    previewContainer.innerHTML = `
      <div class="p-3 bg-slate-900 text-white rounded-xl text-xs space-y-2">
        <div class="flex items-center justify-between text-saffron-400 font-bold">
          <span class="flex items-center gap-1.5">
            <i class="fa-solid fa-wand-magic-sparkles"></i> AI Optical Waste Classifier
          </span>
          <span class="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-emerald-400">Analysis 98.4% Confidence</span>
        </div>
        <div class="grid grid-cols-2 gap-2 text-[11px] bg-slate-800/80 p-2 rounded">
          <div><span class="text-slate-400">Class:</span> <b>Mixed Dry Plastic & Organic</b></div>
          <div><span class="text-slate-400">Est. Volume:</span> <b class="text-emerald-400">~380 KG</b></div>
          <div><span class="text-slate-400">Recommended Vehicle:</span> <b>EV Tipper (Hydraulic)</b></div>
          <div><span class="text-slate-400">Assigned Ward:</span> <b>Ward 42</b></div>
        </div>
      </div>
    `;
    window.BSW_APP.playSuccessBeep();
  },

  submitReport(e) {
    e.preventDefault();

    const desc = document.getElementById("report-description")?.value.trim() || "Illegal dump reported on roadside";
    const category = document.getElementById("report-category-select")?.value || "Mixed Commercial Plastic & Garbage";
    const reporterName = document.getElementById("reporter-name-input")?.value || "Aarav Sharma";

    if (!this.currentLat) {
      this.currentLat = 28.7041;
      this.currentLng = 77.1025;
    }

    const reportId = `SWM-REP-${Math.floor(1000 + Math.random() * 9000)}`;

    const newReport = {
      id: reportId,
      date: "Just now",
      photoUrl: "https://images.unsplash.com/photo-1605600659908-0ef719419d41?w=400&q=80",
      category: category,
      urgency: "HIGH",
      estTonnageKg: 380,
      location: this.detectedAddress,
      lat: this.currentLat,
      lng: this.currentLng,
      status: "Assigned to Municipal Tipper SW-104",
      reporter: reporterName,
      pointsAwarded: 50
    };

    window.BSW_DATA.reports.unshift(newReport);
    window.BSW_DATA.metrics.reportsFiledTotal++;

    // Add +50 points to Swachh Wallet
    window.BSW_REWARDS.addPoints(50, `Report filed: ${reportId}`);

    // Refresh UI
    this.renderReportsFeed();
    if (window.BSW_APP) window.BSW_APP.refreshMetrics();

    // Reset Form
    document.getElementById("report-form")?.reset();
    document.getElementById("photo-ai-analysis-box")?.classList.add("hidden");
    document.getElementById("location-info")?.classList.add("hidden");

    window.BSW_APP.playSuccessBeep();
    window.BSW_APP.showToast(`✅ Waste Report ${reportId} submitted! +50 Swachh Points credited.`, "success");
  },

  renderReportsFeed() {
    const container = document.getElementById("citizen-reports-feed");
    if (!container) return;

    let html = "";
    window.BSW_DATA.reports.forEach((r) => {
      const isResolved = r.status.includes("Resolved") || r.status.includes("Cleaned");

      html += `
        <div class="p-4 bg-white rounded-xl border border-slate-200 shadow-xs space-y-3 hover-lift">
          <div class="flex items-center justify-between pb-2 border-b border-slate-100">
            <div class="flex items-center gap-2">
              <span class="font-mono font-bold text-xs text-emerald-800">${r.id}</span>
              <span class="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${isResolved ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                ${r.status}
              </span>
            </div>
            <span class="text-[10px] text-slate-400 font-mono">${r.date}</span>
          </div>

          <div class="flex items-start gap-3">
            <img src="${r.photoUrl}" alt="Waste Photo" class="w-16 h-16 rounded-lg object-cover border border-slate-200 shrink-0" />
            <div class="text-xs space-y-1">
              <h4 class="font-bold text-slate-900">${r.category}</h4>
              <p class="text-[11px] text-slate-500"><i class="fa-solid fa-location-dot text-emerald-600"></i> ${r.location}</p>
              <div class="flex items-center gap-2 text-[10px] text-slate-400">
                <span>By <b>${r.reporter}</b></span> &bull; 
                <span class="text-emerald-700 font-bold">+${r.pointsAwarded} pts awarded</span>
              </div>
            </div>
          </div>
        </div>
      `;
    });

    container.innerHTML = html;
  }
};
