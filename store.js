// ============================================================================
// BHARAT SMART WASTE - WASTE UTILITIES & COMPOSTING STORE ENGINE
// ============================================================================

window.BSW_STORE = {
  cart: {},
  activeCategory: "all",

  init() {
    this.renderProducts();
    this.renderCartSummary();
  },

  renderProducts() {
    const container = document.getElementById("store-products-grid");
    if (!container) return;

    let items = window.BSW_DATA.products;
    if (this.activeCategory !== "all") {
      items = items.filter(p => p.category.toLowerCase() === this.activeCategory.toLowerCase());
    }

    let html = "";
    items.forEach((p) => {
      const inCartQty = this.cart[p.id]?.qty || 0;

      html += `
        <div class="product-card bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-emerald-400 transition space-y-3 hover-lift flex flex-col justify-between">
          <div>
            <div class="text-5xl text-center mb-3">${p.image}</div>
            <div class="flex items-center justify-between text-[10px] uppercase font-bold text-slate-400 mb-1">
              <span>${p.category}</span>
              <span class="text-emerald-700 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded">In Stock</span>
            </div>
            <h3 class="font-bold text-slate-900 text-sm leading-snug">${p.name}</h3>
            <p class="text-xs text-slate-500 mt-1 leading-relaxed">${p.description}</p>
          </div>

          <div class="pt-3 border-t border-slate-100 mt-2">
            <div class="flex items-center justify-between mb-3">
              <span class="text-lg font-black text-emerald-800">₹${p.priceINR.toLocaleString("en-IN")}</span>
              <span class="text-[10px] text-slate-400">GST Included</span>
            </div>

            ${inCartQty > 0 ? `
              <div class="flex items-center justify-between bg-emerald-50 rounded-xl p-1 border border-emerald-300">
                <button onclick="window.BSW_STORE.updateQty('${p.id}', -1)" class="w-8 h-8 rounded-lg bg-white text-emerald-800 font-black shadow-xs hover:bg-emerald-100 text-sm">-</button>
                <span class="font-bold text-xs text-emerald-900">${inCartQty} in cart</span>
                <button onclick="window.BSW_STORE.updateQty('${p.id}', 1)" class="w-8 h-8 rounded-lg bg-white text-emerald-800 font-black shadow-xs hover:bg-emerald-100 text-sm">+</button>
              </div>
            ` : `
              <button onclick="window.BSW_STORE.addToCart('${p.id}')" class="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-sm">
                <i class="fa-solid fa-cart-plus"></i> Add to Cart
              </button>
            `}
          </div>
        </div>
      `;
    });

    container.innerHTML = html;
  },

  addToCart(productId) {
    const p = window.BSW_DATA.products.find(x => x.id === productId);
    if (!p) return;

    if (!this.cart[productId]) {
      this.cart[productId] = { product: p, qty: 1 };
    } else {
      this.cart[productId].qty++;
    }

    this.renderProducts();
    this.renderCartSummary();
    window.BSW_APP.playSuccessBeep();
    window.BSW_APP.showToast(`${p.name} added to cart!`, "success");
  },

  updateQty(productId, delta) {
    if (!this.cart[productId]) return;
    this.cart[productId].qty += delta;
    if (this.cart[productId].qty <= 0) {
      delete this.cart[productId];
    }
    this.renderProducts();
    this.renderCartSummary();
    window.BSW_APP.playSuccessBeep();
  },

  renderCartSummary() {
    let totalItems = 0;
    let totalPrice = 0;

    Object.values(this.cart).forEach(item => {
      totalItems += item.qty;
      totalPrice += item.qty * item.product.priceINR;
    });

    const itemsEl = document.getElementById("store-cart-items-count");
    const totalEl = document.getElementById("store-cart-total-price");
    const checkoutBtn = document.getElementById("store-checkout-btn");

    if (itemsEl) itemsEl.innerText = `${totalItems} ${totalItems === 1 ? 'item' : 'items'}`;
    if (totalEl) totalEl.innerText = `₹${totalPrice.toLocaleString("en-IN")}`;
    if (checkoutBtn) {
      checkoutBtn.disabled = totalItems === 0;
    }
  },

  openCheckoutModal() {
    let totalItems = 0;
    let totalPrice = 0;
    Object.values(this.cart).forEach(item => {
      totalItems += item.qty;
      totalPrice += item.qty * item.product.priceINR;
    });

    if (totalItems === 0) {
      window.BSW_APP.showToast("Your shopping cart is empty!", "info");
      return;
    }

    const modal = document.getElementById("printable-certificate-modal");
    const container = document.getElementById("certificate-content-container");
    if (!modal || !container) return;

    const orderId = `SWM-ORD-${Math.floor(100000 + Math.random() * 900000)}`;

    container.innerHTML = `
      <div class="p-6 bg-white text-slate-900 font-sans max-w-md mx-auto rounded-2xl shadow-2xl space-y-4">
        <div class="flex items-center justify-between pb-3 border-b border-slate-200">
          <div>
            <span class="text-[10px] text-emerald-800 font-bold uppercase">SWACTH UTILITY CHECKOUT</span>
            <h3 class="font-black text-slate-900 text-base">Confirm Order & Delivery</h3>
          </div>
          <button onclick="document.getElementById('printable-certificate-modal').classList.add('hidden')" class="text-slate-400 hover:text-slate-600"><i class="fa-solid fa-xmark text-lg"></i></button>
        </div>

        <div class="space-y-2 max-h-48 overflow-y-auto pr-1">
          ${Object.values(this.cart).map(item => `
            <div class="flex justify-between items-center text-xs p-2 bg-slate-50 rounded-lg border border-slate-100">
              <div>
                <b>${item.product.name}</b>
                <div class="text-[10px] text-slate-400">${item.qty} x ₹${item.product.priceINR}</div>
              </div>
              <span class="font-bold text-slate-900 font-mono">₹${(item.qty * item.product.priceINR).toLocaleString("en-IN")}</span>
            </div>
          `).join("")}
        </div>

        <div class="bg-emerald-50 p-3 rounded-xl border border-emerald-200 text-xs flex justify-between items-center">
          <div>
            <span class="text-emerald-800 font-bold block">Subtotal Payable</span>
            <span class="text-[10px] text-emerald-600">Free Home Delivery via Municipal Ward Depot</span>
          </div>
          <span class="text-xl font-black text-emerald-900 font-mono">₹${totalPrice.toLocaleString("en-IN")}</span>
        </div>

        <div class="space-y-2 text-xs">
          <label class="block font-bold text-slate-700 uppercase text-[10px]">Delivery Address / Ward</label>
          <input type="text" value="Flat 402, Green Valley Apartments, Ward 42, Rohini" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-medium" />
        </div>

        <div class="pt-2 flex gap-2">
          <button onclick="document.getElementById('printable-certificate-modal').classList.add('hidden')" class="w-1/3 py-2.5 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700">Cancel</button>
          <button onclick="window.BSW_STORE.completeOrder('${orderId}', ${totalPrice})" class="w-2/3 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-black shadow-md flex items-center justify-center gap-1.5">
            <i class="fa-solid fa-bolt"></i> Pay with UPI / NetBanking
          </button>
        </div>
      </div>
    `;

    modal.classList.remove("hidden");
  },

  completeOrder(orderId, total) {
    this.cart = {};
    this.renderProducts();
    this.renderCartSummary();
    document.getElementById("printable-certificate-modal").classList.add("hidden");

    // Award +25 swachh points for buying eco products
    window.BSW_REWARDS.addPoints(25, `Eco Store Purchase: ${orderId}`);

    window.BSW_APP.playSuccessBeep();
    window.BSW_APP.showToast(`Order ${orderId} confirmed! ₹${total} paid via UPI. Delivery scheduled.`, "success");
  }
};
