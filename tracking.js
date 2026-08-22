// ============================================================================
// BHARAT SMART WASTE - LIVE VEHICLE FLEET TELEMATICS & ROUTE ENGINE
// ============================================================================

window.BSW_TRACKING = {
  selectedVehicleId: "SW-104",
  miniMapInstance: null,
  truckMarker: null,

  init() {
    this.renderVehiclesList();
    this.renderSelectedVehicleDetails();
    this.startLiveMovement();
  },

  renderVehiclesList() {
    const container = document.getElementById("tracking-vehicles-list");
    if (!container) return;

    let html = "";
    window.BSW_DATA.vehicles.forEach((v) => {
      const isSelected = v.id === this.selectedVehicleId;

      html += `
        <div onclick="window.BSW_TRACKING.selectVehicle('${v.id}')" class="p-3.5 rounded-xl border cursor-pointer transition ${isSelected ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200' : 'bg-white border-slate-200 hover:border-slate-300'}">
          <div class="flex items-center justify-between pb-1.5 border-b border-slate-100">
            <span class="font-mono font-bold text-xs text-slate-900">${v.id} (${v.regNo})</span>
            <span class="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
              ${v.status}
            </span>
          </div>
          <div class="text-xs text-slate-700 mt-1.5 font-semibold">${v.type}</div>
          <div class="text-[11px] text-slate-500 mt-0.5">${v.ward}</div>
          
          <div class="grid grid-cols-3 gap-2 mt-2 pt-2 border-t border-slate-100 text-[10px] text-center">
            <div class="bg-slate-50 p-1 rounded">
              <span class="text-slate-400 block">BATTERY</span>
              <b class="text-emerald-700">${v.batteryPercent}%</b>
            </div>
            <div class="bg-slate-50 p-1 rounded">
              <span class="text-slate-400 block">BIN FILL</span>
              <b class="${v.binFillPercent > 80 ? 'text-red-600' : 'text-slate-800'}">${v.binFillPercent}%</b>
            </div>
            <div class="bg-slate-50 p-1 rounded">
              <span class="text-slate-400 block">ETA</span>
              <b class="text-blue-700">${v.etaMins} mins</b>
            </div>
          </div>
        </div>
      `;
    });

    container.innerHTML = html;
  },

  selectVehicle(id) {
    this.selectedVehicleId = id;
    this.renderVehiclesList();
    this.renderSelectedVehicleDetails();
    window.BSW_APP.playSuccessBeep();
  },

  renderSelectedVehicleDetails() {
    const v = window.BSW_DATA.vehicles.find(x => x.id === this.selectedVehicleId) || window.BSW_DATA.vehicles[0];

    const regEl = document.getElementById("track-veh-id");
    const driverEl = document.getElementById("track-veh-driver");
    const wardEl = document.getElementById("track-veh-ward");
    const speedEl = document.getElementById("track-veh-speed");
    const batteryEl = document.getElementById("track-veh-battery");
    const fillEl = document.getElementById("track-veh-fill");
    const etaEl = document.getElementById("track-veh-eta");

    if (regEl) regEl.innerText = `${v.id} (${v.regNo})`;
    if (driverEl) driverEl.innerText = `${v.driver} (${v.phone})`;
    if (wardEl) wardEl.innerText = v.ward;
    if (speedEl) speedEl.innerText = `${v.speedKmh} km/h`;
    if (batteryEl) batteryEl.innerText = `${v.batteryPercent}%`;
    if (fillEl) fillEl.innerText = `${v.binFillPercent}%`;
    if (etaEl) etaEl.innerText = `${v.etaMins} minutes`;
  },

  dispatchExtraTipper() {
    const v = window.BSW_DATA.vehicles.find(x => x.id === this.selectedVehicleId) || window.BSW_DATA.vehicles[0];
    v.binFillPercent = 10;
    v.status = "Assigned Rapid Response Clearing";
    v.etaMins = 4;
    this.renderVehiclesList();
    this.renderSelectedVehicleDetails();
    window.BSW_APP.playSuccessBeep();
    window.BSW_APP.showToast(`Emergency clearing tipper dispatched to ${v.ward}!`, "success");
  },

  startLiveMovement() {
    setInterval(() => {
      window.BSW_DATA.vehicles.forEach((v) => {
        v.etaMins = Math.max(2, v.etaMins + (Math.random() > 0.5 ? -1 : 1));
        v.speedKmh = Math.floor(15 + Math.random() * 15);
      });
      this.renderSelectedVehicleDetails();
    }, 4000);
  }
};
