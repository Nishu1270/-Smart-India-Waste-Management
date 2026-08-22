// ============================================================================
// BHARAT SMART WASTE - CITIZEN & WORKER DIGITAL TRAINING ACADEMY
// ============================================================================

window.BSW_TRAINING = {
  citizenStep: 0,
  workerStep: 0,
  userName: "Aarav Sharma",

  init() {
    this.renderCitizenStep();
    this.renderWorkerStep();
  },

  // Citizen Training Engine
  renderCitizenStep() {
    const steps = window.BSW_DATA.trainingCitizen;
    const contentEl = document.getElementById("citizen-training-content");
    const progressEl = document.getElementById("citizen-training-progress");
    const percentEl = document.getElementById("citizen-training-percent");
    const btnEl = document.getElementById("citizen-train-btn");

    if (!contentEl) return;

    if (this.citizenStep < steps.length) {
      const s = steps[this.citizenStep];
      const pct = Math.round(((this.citizenStep + 1) / steps.length) * 100);

      contentEl.innerHTML = `
        <div class="space-y-3">
          <div class="flex items-center gap-2">
            <span class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
              ${s.step}
            </span>
            <h4 class="font-bold text-slate-900 text-sm">${s.title}</h4>
          </div>
          <p class="text-xs text-slate-600 leading-relaxed">${s.content}</p>
          <div class="p-2.5 bg-emerald-50/70 border border-emerald-200 rounded-lg text-xs text-emerald-900 font-semibold">
            <i class="fa-solid fa-lightbulb text-amber-500 mr-1"></i> <b>Golden Rule:</b> ${s.keyRule}
          </div>

          <!-- Interactive Quiz -->
          <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
            <div class="font-bold text-slate-800">Quick Check: ${s.quiz.question}</div>
            <div class="space-y-1">
              ${s.quiz.options.map((opt, i) => `
                <label class="flex items-center gap-2 p-1.5 rounded hover:bg-white cursor-pointer transition">
                  <input type="radio" name="citizen-quiz-${s.step}" value="${i}" class="text-emerald-600" onchange="window.BSW_TRAINING.onCitizenQuizAnswer(${s.step}, ${i}, ${s.quiz.answer})" />
                  <span class="text-slate-700">${opt}</span>
                </label>
              `).join("")}
            </div>
            <div id="citizen-quiz-feedback-${s.step}" class="text-[11px] font-bold hidden"></div>
          </div>
        </div>
      `;

      if (progressEl) progressEl.style.width = `${pct}%`;
      if (percentEl) percentEl.innerText = `${pct}%`;
      if (btnEl) btnEl.innerText = this.citizenStep === steps.length - 1 ? "Complete & Generate Certificate 🎓" : "Next Module →";
    } else {
      // Completed State
      contentEl.innerHTML = `
        <div class="p-4 bg-emerald-50 border border-emerald-300 rounded-xl text-center space-y-2">
          <div class="text-3xl">🎉</div>
          <h4 class="font-black text-emerald-900 text-sm">Citizen Training Successfully Completed!</h4>
          <p class="text-xs text-emerald-700">You are certified as a Responsible Swachh Waste Generator. 100 Reward Points credited to your Swachh Wallet!</p>
          <button onclick="window.BSW_TRAINING.openCertificateModal('Citizen', 'Aarav Sharma')" class="mt-2 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-bold transition inline-flex items-center gap-1.5 shadow-sm">
            <i class="fa-solid fa-file-invoice"></i> View Official Swachh Certificate
          </button>
        </div>
      `;
      if (progressEl) progressEl.style.width = `100%`;
      if (percentEl) percentEl.innerText = `100%`;
      if (btnEl) {
        btnEl.innerText = "Training Completed ✓";
        btnEl.disabled = true;
      }
    }
  },

  onCitizenQuizAnswer(step, selected, correct) {
    const feedback = document.getElementById(`citizen-quiz-feedback-${step}`);
    if (!feedback) return;
    feedback.classList.remove("hidden");
    if (selected === correct) {
      feedback.className = "text-[11px] font-bold text-emerald-700 flex items-center gap-1";
      feedback.innerHTML = `<i class="fa-solid fa-circle-check"></i> Correct answer! Ready for next module.`;
      window.BSW_APP.playSuccessBeep();
    } else {
      feedback.className = "text-[11px] font-bold text-red-600 flex items-center gap-1";
      feedback.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> Incorrect. Review the golden rule above!`;
    }
  },

  nextCitizenStep() {
    const steps = window.BSW_DATA.trainingCitizen;
    if (this.citizenStep < steps.length) {
      this.citizenStep++;
      if (this.citizenStep === steps.length) {
        // Award 100 points
        window.BSW_REWARDS.addPoints(100, "Citizen Swachh Academy Certification");
      }
      this.renderCitizenStep();
      window.BSW_APP.playSuccessBeep();
    }
  },

  // Sanitation Worker Training Engine
  renderWorkerStep() {
    const steps = window.BSW_DATA.trainingWorker;
    const contentEl = document.getElementById("worker-training-content");
    const progressEl = document.getElementById("worker-training-progress");
    const percentEl = document.getElementById("worker-training-percent");
    const btnEl = document.getElementById("worker-train-btn");

    if (!contentEl) return;

    if (this.workerStep < steps.length) {
      const s = steps[this.workerStep];
      const pct = Math.round(((this.workerStep + 1) / steps.length) * 100);

      contentEl.innerHTML = `
        <div class="space-y-3">
          <div class="flex items-center gap-2">
            <span class="w-6 h-6 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-xs">
              ${s.step}
            </span>
            <h4 class="font-bold text-slate-900 text-sm">${s.title}</h4>
          </div>
          <p class="text-xs text-slate-600 leading-relaxed">${s.content}</p>
          <div class="p-2.5 bg-blue-50/70 border border-blue-200 rounded-lg text-xs text-blue-900 font-semibold">
            <i class="fa-solid fa-shield-halved text-blue-600 mr-1"></i> <b>Safety Protocol:</b> ${s.keyRule}
          </div>

          <!-- Interactive Quiz -->
          <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
            <div class="font-bold text-slate-800">Safety Check: ${s.quiz.question}</div>
            <div class="space-y-1">
              ${s.quiz.options.map((opt, i) => `
                <label class="flex items-center gap-2 p-1.5 rounded hover:bg-white cursor-pointer transition">
                  <input type="radio" name="worker-quiz-${s.step}" value="${i}" class="text-blue-600" onchange="window.BSW_TRAINING.onWorkerQuizAnswer(${s.step}, ${i}, ${s.quiz.answer})" />
                  <span class="text-slate-700">${opt}</span>
                </label>
              `).join("")}
            </div>
            <div id="worker-quiz-feedback-${s.step}" class="text-[11px] font-bold hidden"></div>
          </div>
        </div>
      `;

      if (progressEl) progressEl.style.width = `${pct}%`;
      if (percentEl) percentEl.innerText = `${pct}%`;
      if (btnEl) btnEl.innerText = this.workerStep === steps.length - 1 ? "Complete & Generate Worker Certificate 🦺" : "Next Module →";
    } else {
      // Completed State
      contentEl.innerHTML = `
        <div class="p-4 bg-blue-50 border border-blue-300 rounded-xl text-center space-y-2">
          <div class="text-3xl">🦺</div>
          <h4 class="font-black text-blue-900 text-sm">Sanitation Worker Training Completed!</h4>
          <p class="text-xs text-blue-700">Certified in PPE Occupational Safety & Hydraulic Equipment Operation. 150 Reward Points credited!</p>
          <button onclick="window.BSW_TRAINING.openCertificateModal('Worker', 'Rameshwar Singh')" class="mt-2 px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-bold transition inline-flex items-center gap-1.5 shadow-sm">
            <i class="fa-solid fa-file-invoice"></i> View Worker Safety Certificate
          </button>
        </div>
      `;
      if (progressEl) progressEl.style.width = `100%`;
      if (percentEl) percentEl.innerText = `100%`;
      if (btnEl) {
        btnEl.innerText = "Training Completed ✓";
        btnEl.disabled = true;
      }
    }
  },

  onWorkerQuizAnswer(step, selected, correct) {
    const feedback = document.getElementById(`worker-quiz-feedback-${step}`);
    if (!feedback) return;
    feedback.classList.remove("hidden");
    if (selected === correct) {
      feedback.className = "text-[11px] font-bold text-emerald-700 flex items-center gap-1";
      feedback.innerHTML = `<i class="fa-solid fa-circle-check"></i> Verified compliant with safety standards.`;
      window.BSW_APP.playSuccessBeep();
    } else {
      feedback.className = "text-[11px] font-bold text-red-600 flex items-center gap-1";
      feedback.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> Safety violation risk. Follow the protocol above!`;
    }
  },

  nextWorkerStep() {
    const steps = window.BSW_DATA.trainingWorker;
    if (this.workerStep < steps.length) {
      this.workerStep++;
      if (this.workerStep === steps.length) {
        window.BSW_REWARDS.addPoints(150, "Sanitation Worker Safety Certification");
      }
      this.renderWorkerStep();
      window.BSW_APP.playSuccessBeep();
    }
  },

  // Printable Swachh Certification Modal
  openCertificateModal(type = "Citizen", name = "Aarav Sharma") {
    const modal = document.getElementById("printable-certificate-modal");
    const container = document.getElementById("certificate-content-container");
    if (!modal || !container) return;

    const certNo = `SWACHH-IN-${Math.floor(100000 + Math.random() * 900000)}`;
    const dateStr = new Date().toLocaleDateString("en-IN", { day: 'numeric', month: 'long', year: 'numeric' });

    container.innerHTML = `
      <div class="border-4 border-emerald-800 p-8 bg-white text-slate-900 font-sans max-w-2xl mx-auto rounded-xl shadow-2xl relative">
        <div class="border-2 border-emerald-200 p-6 text-center space-y-4">
          
          <div class="flex justify-between items-center border-b border-emerald-200 pb-3">
            <div class="text-left">
              <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-800">MINISTRY OF HOUSING & URBAN AFFAIRS</span>
              <div class="text-xs font-black text-slate-900">SWACHH BHARAT MISSION URBAN 2.0</div>
            </div>
            <div class="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xl">
              🌱
            </div>
          </div>

          <div class="pt-2">
            <span class="text-xs font-bold text-emerald-700 uppercase tracking-widest block mb-1">CERTIFICATE OF RECOGNITION</span>
            <h2 class="text-2xl font-black text-slate-900 font-serif">Certified Waste Management Champion</h2>
          </div>

          <p class="text-xs text-slate-600 italic">This is proudly presented to</p>

          <div class="text-2xl font-black text-emerald-800 border-b-2 border-emerald-300 inline-block px-6 pb-1 font-serif">
            ${name}
          </div>

          <p class="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
            In recognition of successfully completing the ${type === 'Citizen' ? '3-Way Source Segregation & Home Composting Digital Academy' : 'Sanitation Worker Occupational PPE Safety & Hydraulic Operations Course'} and pledging 100% landfill diversion.
          </p>

          <div class="grid grid-cols-3 gap-2 pt-4 border-t border-emerald-200 text-left text-[11px] items-center">
            <div>
              <span class="text-slate-400 block text-[9px] uppercase">CERTIFICATE NO</span>
              <span class="font-mono font-bold text-slate-800">${certNo}</span>
            </div>
            <div class="text-center">
              <span class="text-slate-400 block text-[9px] uppercase">DATE ISSUED</span>
              <span class="font-bold text-slate-800">${dateStr}</span>
            </div>
            <div class="text-right">
              <span class="text-slate-400 block text-[9px] uppercase">OFFICIAL SEAL</span>
              <span class="font-serif italic font-bold text-emerald-800">Swachh Cell verified</span>
            </div>
          </div>

        </div>

        <div class="flex justify-between items-center pt-4 no-print">
          <button onclick="window.print()" class="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold text-xs flex items-center gap-1.5 shadow-sm">
            <i class="fa-solid fa-print"></i> Print / Save PDF
          </button>
          <button onclick="document.getElementById('printable-certificate-modal').classList.add('hidden')" class="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-bold text-xs">
            Close
          </button>
        </div>
      </div>
    `;

    modal.classList.remove("hidden");
  }
};
