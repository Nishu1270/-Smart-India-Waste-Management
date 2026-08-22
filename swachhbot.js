// ============================================================================
// BHARAT SMART WASTE - SWACHHBOT AI MUNICIPAL ASSISTANT
// ============================================================================

window.BSW_SWACHHBOT = {
  isOpen: false,

  init() {
    this.bindEvents();
  },

  bindEvents() {
    const sendBtn = document.getElementById("swachhbot-send-btn");
    const inputEl = document.getElementById("swachhbot-input");

    if (sendBtn && inputEl) {
      sendBtn.addEventListener("click", () => this.handleUserMessage());
      inputEl.addEventListener("keypress", (e) => {
        if (e.key === "Enter") this.handleUserMessage();
      });
    }
  },

  toggleBot() {
    const drawer = document.getElementById("swachhbot-drawer");
    if (!drawer) return;
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      drawer.classList.remove("translate-y-full", "opacity-0", "pointer-events-none");
      document.getElementById("swachhbot-input")?.focus();
    } else {
      drawer.classList.add("translate-y-full", "opacity-0", "pointer-events-none");
    }
  },

  clearChat() {
    const container = document.getElementById("swachhbot-messages");
    if (!container) return;
    container.innerHTML = `
      <div class="flex gap-2 mb-3 justify-start">
        <div class="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
          🌱
        </div>
        <div class="bg-slate-100 text-slate-900 rounded-2xl rounded-tl-xs px-3.5 py-2.5 text-xs max-w-[85%] shadow-xs leading-relaxed">
          <b>Chat reset! Namaste.</b>
          <p class="mt-1">I am SwachhBot AI. Ask me about waste segregation, home composting, nearest recycling plants, or report illegal dumping.</p>
          <div class="mt-2 flex flex-wrap gap-1">
            <button onclick="window.BSW_SWACHHBOT.askPrompt('Is milk packet dry or wet?')" class="text-[10px] bg-slate-200 hover:bg-slate-300 text-slate-800 px-2 py-0.5 rounded">Milk Pouch Bin</button>
            <button onclick="window.BSW_SWACHHBOT.askPrompt('How to start home composting?')" class="text-[10px] bg-slate-200 hover:bg-slate-300 text-slate-800 px-2 py-0.5 rounded">Home Composting</button>
            <button onclick="window.BSW_SWACHHBOT.askPrompt('Nearest Waste-to-Energy plant')" class="text-[10px] bg-slate-200 hover:bg-slate-300 text-slate-800 px-2 py-0.5 rounded">WtE Facilities</button>
          </div>
        </div>
      </div>
    `;
    window.BSW_APP.showToast("SwachhBot chat reset", "info");
  },

  askPrompt(text) {
    const inputEl = document.getElementById("swachhbot-input");
    if (inputEl) {
      inputEl.value = text;
      this.handleUserMessage();
    }
  },

  handleUserMessage() {
    const inputEl = document.getElementById("swachhbot-input");
    const msg = inputEl?.value.trim();
    if (!msg) return;

    this.appendMessage(msg, "user");
    inputEl.value = "";

    const typingId = this.showTypingIndicator();

    setTimeout(() => {
      this.removeTypingIndicator(typingId);
      const response = this.generateResponse(msg);
      this.appendMessage(response, "bot");
      window.BSW_APP.playSuccessBeep();
    }, 450);
  },

  appendMessage(content, sender = "bot") {
    const container = document.getElementById("swachhbot-messages");
    if (!container) return;

    const div = document.createElement("div");
    div.className = `flex gap-2 mb-3 ${sender === "user" ? "justify-end" : "justify-start"}`;

    if (sender === "bot") {
      div.innerHTML = `
        <div class="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
          🌱
        </div>
        <div class="bg-slate-100 text-slate-900 rounded-2xl rounded-tl-xs px-3.5 py-2.5 text-xs max-w-[85%] shadow-xs leading-relaxed">
          ${content}
        </div>
      `;
    } else {
      div.innerHTML = `
        <div class="bg-emerald-800 text-white rounded-2xl rounded-tr-xs px-3.5 py-2.5 text-xs max-w-[85%] shadow-xs leading-relaxed">
          ${content}
        </div>
      `;
    }

    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
  },

  showTypingIndicator() {
    const container = document.getElementById("swachhbot-messages");
    if (!container) return null;

    const id = `typing-${Date.now()}`;
    const div = document.createElement("div");
    div.id = id;
    div.className = "flex gap-2 mb-3 justify-start";
    div.innerHTML = `
      <div class="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
        🌱
      </div>
      <div class="bg-slate-100 rounded-2xl rounded-tl-xs px-3 py-2 text-xs flex items-center gap-1">
        <span class="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
        <span class="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
        <span class="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
      </div>
    `;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
    return id;
  },

  removeTypingIndicator(id) {
    if (!id) return;
    const el = document.getElementById(id);
    if (el) el.remove();
  },

  generateResponse(query) {
    const q = query.toLowerCase();

    // Segregation query
    if (q.includes("milk") || q.includes("plastic") || q.includes("paper") || q.includes("glass") || q.includes("dry")) {
      return `
        <div>
          <b>Dry Waste Bin (Blue Bin):</b>
          <p class="mt-1">Milk packets, clean cardboard, plastic wrappers, and glass bottles belong in the <b>Blue Dry Waste Bin</b>.</p>
          <div class="text-[11px] text-slate-500 mt-1">Tip: Cut open milk pouches and rinse lightly to prevent odor and enable 100% recycling.</div>
        </div>
      `;
    }

    // Wet / Composting query
    if (q.includes("wet") || q.includes("food") || q.includes("vegetable") || q.includes("compost") || q.includes("banana")) {
      return `
        <div>
          <b>Wet Waste Bin (Green Bin) & Composting:</b>
          <p class="mt-1">Fruit peels, vegetable scraps, tea leaves, and garden trimmings go into the <b>Green Bin</b> or your home composting kit.</p>
          <div class="text-[11px] text-slate-500 mt-1">Keep 60% wet green scraps with 40% dry brown leaves for odorless compost.</div>
          <button onclick="window.BSW_APP.switchView('store'); window.BSW_SWACHHBOT.toggleBot();" class="mt-2 bg-emerald-700 text-white text-[11px] px-2.5 py-1 rounded font-bold hover:bg-emerald-800">
            View Home Compost Kits &rarr;
          </button>
        </div>
      `;
    }

    // Sanitary / Hazardous
    if (q.includes("sanitary") || q.includes("pad") || q.includes("battery") || q.includes("medicine") || q.includes("hazardous")) {
      return `
        <div>
          <b>Domestic Hazardous Waste (Red / Black Bin):</b>
          <p class="mt-1">Used sanitary napkins, baby diapers, expired medicines, batteries, and paints must be wrapped in paper marked with a red cross and kept in the <b>Red Bin</b>.</p>
          <div class="text-[11px] text-red-700 font-semibold mt-1">These are sent directly to high-temperature incinerators.</div>
        </div>
      `;
    }

    // Report waste
    if (q.includes("report") || q.includes("photo") || q.includes("dump") || q.includes("garbage") || q.includes("clean")) {
      return `
        <div>
          <b>"See Waste, Send Photo" Tool:</b>
          <p class="mt-1">You can upload a photo of any illegal garbage dump. Our AI classifier automatically determines the tonnage and dispatches the nearest municipal tipper truck.</p>
          <button onclick="window.BSW_APP.switchView('report'); window.BSW_SWACHHBOT.toggleBot();" class="mt-2 bg-emerald-700 text-white text-[11px] px-2.5 py-1 rounded font-bold hover:bg-emerald-800">
            Open Report Form (+50 Pts) &rarr;
          </button>
        </div>
      `;
    }

    // Facilities / Map
    if (q.includes("plant") || q.includes("facility") || q.includes("wte") || q.includes("biogas") || q.includes("map")) {
      return `
        <div>
          <b>Solid Waste Facilities Map:</b>
          <p class="mt-1">India currently operates <b>249 Waste-to-Energy (WtE)</b> plants, <b>819 Biomass power plants</b>, and over <b>50.8 Lakh small biogas plants</b>.</p>
          <button onclick="window.BSW_APP.switchView('map'); window.BSW_SWACHHBOT.toggleBot();" class="mt-2 bg-slate-900 text-white text-[11px] px-2.5 py-1 rounded font-bold hover:bg-slate-800">
            Locate Processing Facilities &rarr;
          </button>
        </div>
      `;
    }

    // Default response
    return `
      <div>
        <b>Namaste! I am SwachhBot AI.</b>
        <p class="mt-1">I can help with waste segregation rules, home composting guides, municipal vehicle ETAs, and Swachh reward points.</p>
        <div class="mt-2 flex flex-wrap gap-1.5">
          <button onclick="window.BSW_SWACHHBOT.askPrompt('Is milk packet dry or wet?')" class="text-[10px] bg-slate-200 text-slate-800 px-2 py-0.5 rounded">Milk Pouch Bin</button>
          <button onclick="window.BSW_SWACHHBOT.askPrompt('How to start home composting?')" class="text-[10px] bg-slate-200 text-slate-800 px-2 py-0.5 rounded">Home Composting</button>
          <button onclick="window.BSW_SWACHHBOT.askPrompt('Report illegal garbage dump')" class="text-[10px] bg-slate-200 text-slate-800 px-2 py-0.5 rounded">Report Dump</button>
        </div>
      </div>
    `;
  }
};
