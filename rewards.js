// ============================================================================
// BHARAT SMART WASTE - SWACHH REWARD INCENTIVES & POINTS WALLET
// ============================================================================

window.BSW_REWARDS = {
  currentPoints: 850,
  history: [
    { title: "Source Segregation Monthly Reward", points: +150, date: "20 Aug 2026" },
    { title: "Waste Report SWM-REP-9041 Verified", points: +50, date: "21 Aug 2026" },
    { title: "Home Composting Video Drill", points: +50, date: "22 Aug 2026" }
  ],

  init() {
    this.updatePointsDisplay();
  },

  updatePointsDisplay() {
    const ptsEl = document.getElementById("reward-points-val");
    const headerPtsEl = document.getElementById("header-reward-points");
    const dashPtsEl = document.getElementById("dashboard-community-points");

    if (ptsEl) ptsEl.innerText = this.currentPoints.toLocaleString("en-IN");
    if (headerPtsEl) headerPtsEl.innerText = this.currentPoints.toLocaleString("en-IN");
    if (dashPtsEl) dashPtsEl.innerText = this.currentPoints.toLocaleString("en-IN");
  },

  addPoints(pts, reason = "Responsible Waste Action") {
    this.currentPoints += pts;
    this.history.unshift({ title: reason, points: +pts, date: "Just now" });
    this.updatePointsDisplay();
  },

  earnManualPoints() {
    this.addPoints(50, "Daily Waste Segregation Checkpoint");
    window.BSW_APP.playSuccessBeep();
    window.BSW_APP.showToast("⭐ +50 Swachh Points earned for source segregation!", "success");
  },

  openRedeemModal() {
    const modal = document.getElementById("printable-certificate-modal");
    const container = document.getElementById("certificate-content-container");
    if (!modal || !container) return;

    container.innerHTML = `
      <div class="p-6 bg-white text-slate-900 font-sans max-w-lg mx-auto rounded-2xl shadow-2xl space-y-4">
        <div class="flex items-center justify-between pb-3 border-b border-slate-200">
          <div>
            <span class="text-[10px] text-emerald-800 font-bold uppercase">SWACHH BHARAT INCENTIVE REWARDS</span>
            <h3 class="font-black text-slate-900 text-base">Redeem Swachh Points</h3>
          </div>
          <button onclick="document.getElementById('printable-certificate-modal').classList.add('hidden')" class="text-slate-400 hover:text-slate-600"><i class="fa-solid fa-xmark text-lg"></i></button>
        </div>

        <div class="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between">
          <div>
            <span class="text-xs text-emerald-800 font-bold block">Available Swachh Balance</span>
            <span class="text-[10px] text-emerald-600">Civic Points earned via responsible waste management</span>
          </div>
          <span class="text-2xl font-black text-emerald-900 font-mono">${this.currentPoints} pts</span>
        </div>

        <div class="space-y-2.5 max-h-64 overflow-y-auto pr-1">
          ${window.BSW_DATA.rewards.map(r => `
            <div class="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between hover:border-emerald-300 transition">
              <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center text-sm shrink-0">
                  <i class="fa-solid ${r.icon}"></i>
                </div>
                <div>
                  <h4 class="font-bold text-xs text-slate-900">${r.title}</h4>
                  <p class="text-[10px] text-slate-500">${r.desc}</p>
                </div>
              </div>
              <button onclick="window.BSW_REWARDS.redeemReward('${r.id}', ${r.pointsCost})" class="px-3 py-1.5 rounded-lg text-xs font-bold transition shrink-0 ${this.currentPoints >= r.pointsCost ? 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-xs' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}">
                ${r.pointsCost} pts
              </button>
            </div>
          `).join("")}
        </div>

        <div class="pt-2 text-right">
          <button onclick="document.getElementById('printable-certificate-modal').classList.add('hidden')" class="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold">
            Close
          </button>
        </div>
      </div>
    `;

    modal.classList.remove("hidden");
  },

  redeemReward(rewardId, cost) {
    if (this.currentPoints < cost) {
      window.BSW_APP.showToast(`Need at least ${cost} points. You have ${this.currentPoints}.`, "error");
      return;
    }

    this.currentPoints -= cost;
    const rew = window.BSW_DATA.rewards.find(x => x.id === rewardId);
    this.history.unshift({ title: `Redeemed: ${rew?.title || 'Reward Voucher'}`, points: -cost, date: "Just now" });
    this.updatePointsDisplay();

    document.getElementById("printable-certificate-modal")?.classList.add("hidden");
    window.BSW_APP.playSuccessBeep();
    window.BSW_APP.showToast(`🎁 Successfully redeemed "${rew?.title}"! Coupon code generated.`, "success");
  }
};
