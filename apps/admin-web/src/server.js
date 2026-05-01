import http from "http";

const html = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Abhinav Traders Admin</title>
    <style>
      :root {
        --purple-900: #4a05aa;
        --purple-800: #5f14c9;
        --purple-700: #6f22d8;
        --purple-600: #7c2df0;
        --purple-500: #8f4dff;
        --bg-soft: #e9e0ff;
        --bg-main: #f3f1f8;
        --text: #2f2640;
        --muted: #8b82a4;
        --line: #e3dff2;
        --white: #ffffff;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100vh;
        font-family: "Poppins", "Segoe UI", Arial, sans-serif;
        background: radial-gradient(circle at 0% 0%, #d8b5ff 0%, #a782ea 35%, #8d66dd 100%);
        color: var(--text);
      }
      h1, h2, h3, p { margin: 0; }
      .hidden { display: none !important; }
      .shell { max-width: 1280px; margin: 16px auto; padding: 16px; }
      .login-wrap {
        max-width: 420px;
        margin: 36px auto;
        padding: 28px;
        border-radius: 24px;
        background: linear-gradient(180deg, var(--purple-800), var(--purple-900));
        box-shadow: 0 26px 45px rgba(56, 6, 140, 0.35);
      }
      .logo {
        color: #fff;
        font-size: 48px;
        font-weight: 600;
        letter-spacing: 0.4px;
        margin-bottom: 28px;
      }
      .field { margin-bottom: 14px; }
      .label {
        display: block;
        margin-bottom: 8px;
        color: #efe6ff;
        font-size: 14px;
        font-weight: 500;
      }
      input, select, button {
        width: 100%;
        border-radius: 10px;
        border: 1px solid transparent;
        outline: none;
        padding: 11px 12px;
        font-size: 14px;
        font-family: inherit;
      }
      .login-wrap input {
        background: #f6f4ff;
        color: #311c5f;
      }
      .login-btn {
        margin-top: 88px;
        background: #f6f4ff;
        color: #4f1cb6;
        font-weight: 600;
        cursor: pointer;
      }
      .login-status {
        margin-top: 12px;
        color: #ede0ff;
        font-size: 13px;
      }
      .panel {
        background: #f7f5fd;
        border-radius: 18px;
        padding: 12px;
        display: grid;
        grid-template-columns: 210px 1fr;
        min-height: 700px;
      }
      .sidebar {
        background: linear-gradient(180deg, var(--purple-700), var(--purple-900));
        border-radius: 14px;
        color: #fff;
        padding: 24px 14px;
        display: flex;
        flex-direction: column;
      }
      .brand {
        font-size: 28px;
        font-weight: 600;
        margin-bottom: 28px;
        padding-left: 8px;
      }
      .menu { display: grid; gap: 8px; }
      .menu-item {
        border-radius: 10px;
        padding: 11px 12px;
        font-size: 14px;
        color: #f3e9ff;
        background: transparent;
      }
      .menu-item.active { background: rgba(33, 0, 85, 0.35); }
      .menu-foot { margin-top: auto; display: grid; gap: 10px; }
      .menu-btn {
        border: 1px solid rgba(232, 214, 255, 0.22);
        background: transparent;
        color: #f6edff;
        text-align: left;
        cursor: pointer;
      }
      .content {
        border-radius: 14px;
        background: var(--bg-main);
        border: 1px solid #ece9f7;
        padding: 20px 18px;
      }
      .topbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; }
      .page-title { font-size: 34px; font-weight: 600; color: #2b213d; margin-bottom: 4px; }
      .sub { color: #9d96b6; font-size: 13px; }
      .kpi-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
        margin-bottom: 12px;
      }
      .kpi-card {
        background: #fff;
        border: 1px solid var(--line);
        border-radius: 12px;
        padding: 10px 12px;
      }
      .kpi-label { color: #9d96b6; font-size: 12px; margin-bottom: 4px; }
      .kpi-value { color: #31284a; font-size: 22px; font-weight: 600; }
      .controls {
        display: grid;
        grid-template-columns: minmax(220px, 1fr) 160px 140px;
        gap: 10px;
        margin-bottom: 14px;
      }
      .bulk-controls {
        display: grid;
        grid-template-columns: 150px 150px 130px 150px 160px 140px;
        gap: 10px;
        margin-bottom: 12px;
      }
      .search-input-wrap { position: relative; }
      .search-input-wrap input { padding-left: 34px; }
      .search-icon {
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        color: #9f97b6;
        font-size: 14px;
      }
      .controls input, .controls select {
        background: #ffffff;
        border: 1px solid var(--line);
        color: #564d6f;
      }
      .btn-primary {
        border: none;
        background: linear-gradient(90deg, var(--purple-700), var(--purple-900));
        color: #fff;
        font-weight: 600;
        cursor: pointer;
      }
      .table-wrap {
        background: #fff;
        border-radius: 12px;
        border: 1px solid var(--line);
        overflow: auto;
        max-height: 500px;
      }
      table { width: 100%; border-collapse: collapse; font-size: 14px; }
      thead th {
        position: sticky;
        top: 0;
        z-index: 2;
        text-align: left;
        color: #9b95b2;
        background: #faf9fe;
        border-bottom: 1px solid var(--line);
        padding: 10px 12px;
        font-weight: 500;
      }
      tbody td {
        border-bottom: 1px solid #efecf8;
        padding: 12px;
        color: #443b5b;
        vertical-align: middle;
      }
      tbody tr:last-child td { border-bottom: none; }
      .product-cell { display: flex; align-items: center; gap: 10px; }
      .thumb {
        width: 38px;
        height: 38px;
        border-radius: 8px;
        border: 1px solid var(--line);
        object-fit: cover;
        background: #f3f0fc;
      }
      .pill {
        display: inline-block;
        padding: 6px 11px;
        border-radius: 14px;
        font-size: 12px;
        font-weight: 600;
        color: #fff;
      }
      .pill.active { background: linear-gradient(90deg, #9f70ff, #8f4dff); }
      .pill.low { background: linear-gradient(90deg, #8f4dff, #6a2de6); }
      .stock-cell { display: flex; align-items: center; gap: 8px; }
      .tiny-btn {
        width: 28px;
        height: 28px;
        padding: 0;
        border-radius: 8px;
        border: 1px solid #d7d0ed;
        background: #fff;
        color: #5f547c;
        cursor: pointer;
      }
      .tiny-btn:hover { border-color: #9875e2; color: #662fdf; }
      .action-btn {
        border: 1px solid #d8d2eb;
        background: #f8f6ff;
        color: #5c4e82;
        border-radius: 8px;
        padding: 6px 10px;
        cursor: pointer;
        width: auto;
      }
      .cell-input {
        border: 1px solid #ddd5ef;
        border-radius: 8px;
        padding: 6px 8px;
        font-size: 13px;
        width: 100%;
      }
      .toast {
        position: fixed;
        right: 18px;
        bottom: 18px;
        padding: 10px 13px;
        border-radius: 10px;
        color: #fff;
        background: #4d1eb4;
        opacity: 0;
        transform: translateY(8px);
        transition: all .2s ease;
      }
      .toast.show { opacity: 1; transform: translateY(0); }
      .toast.error { background: #b12f75; }
      .modal-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(24, 6, 54, 0.45);
        display: grid;
        place-items: center;
        z-index: 10;
      }
      .modal {
        width: min(460px, calc(100% - 24px));
        border-radius: 16px;
        padding: 16px;
        background: #fff;
        border: 1px solid var(--line);
      }
      .modal h3 { margin-bottom: 10px; }
      .modal-grid { display: grid; gap: 10px; }
      .modal-actions {
        display: flex;
        gap: 10px;
        margin-top: 14px;
      }
      .modal-actions button { margin: 0; }
      .btn-secondary {
        border: 1px solid var(--line);
        background: #f4f1fe;
        color: #5f547c;
        cursor: pointer;
      }
      .bulk-result {
        margin: -4px 0 10px;
        color: #7a7198;
        font-size: 13px;
      }
      .bulk-result.error { color: #b12f75; }
      .pagination {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 12px;
        gap: 10px;
      }
      .pager-actions {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .pager-btn {
        width: auto;
        padding: 7px 11px;
        border-radius: 8px;
        border: 1px solid var(--line);
        background: #fff;
        color: #5c4e82;
        cursor: pointer;
      }
      .pager-btn:disabled {
        opacity: 0.55;
        cursor: default;
      }
      @media (max-width: 980px) {
        .panel { grid-template-columns: 1fr; }
        .sidebar { min-height: auto; }
        .controls { grid-template-columns: 1fr; }
        .bulk-controls { grid-template-columns: 1fr; }
        .kpi-grid { grid-template-columns: 1fr; }
      }
    </style>
  </head>
  <body>
    <div class="shell">
      <section id="loginView" class="login-wrap">
        <h1 class="logo">Inventor.io</h1>
        <div class="field">
          <label class="label">Username</label>
          <input id="email" value="owner@shop.local" />
        </div>
        <div class="field">
          <label class="label">Password</label>
          <input id="password" type="password" value="owner123" />
        </div>
        <button id="loginBtn" class="login-btn">Log in</button>
        <p id="loginStatus" class="login-status">Use owner@shop.local / owner123</p>
      </section>

      <section id="adminView" class="hidden panel">
        <aside class="sidebar">
          <h2 class="brand">Inventor.io</h2>
          <nav class="menu">
            <div class="menu-item">Home</div>
            <div class="menu-item">Products</div>
            <div class="menu-item active">Categories</div>
            <div class="menu-item">Stores</div>
            <div class="menu-item">Finances</div>
            <div class="menu-item">Settings</div>
          </nav>
          <div class="menu-foot">
            <button class="menu-btn">Add product</button>
            <button class="menu-btn" onclick="logout()">Log out</button>
          </div>
        </aside>
        <main class="content">
          <div class="topbar">
            <div>
              <h3 class="page-title">Category - T-shirts</h3>
              <p class="sub">Stock management and catalog updates</p>
            </div>
          </div>
          <div class="kpi-grid">
            <article class="kpi-card">
              <p class="kpi-label">Total products</p>
              <p id="kpiTotalProducts" class="kpi-value">0</p>
            </article>
            <article class="kpi-card">
              <p class="kpi-label">Low stock items</p>
              <p id="kpiLowStock" class="kpi-value">0</p>
            </article>
            <article class="kpi-card">
              <p class="kpi-label">Total stock units</p>
              <p id="kpiTotalUnits" class="kpi-value">0</p>
            </article>
          </div>
          <div class="controls">
            <div class="search-input-wrap">
              <span class="search-icon">⌕</span>
              <input id="searchInput" placeholder="Search product..." />
            </div>
            <select id="stockFilter">
              <option value="all">Filter by</option>
              <option value="active">Active</option>
              <option value="low">Low stock</option>
            </select>
            <button class="btn-primary" onclick="openAddProduct()">+ Add Product</button>
          </div>
          <div class="bulk-controls">
            <input id="bulkDelta" type="number" value="1" placeholder="Bulk delta (+/-)" />
            <input id="bulkCategory" placeholder="Bulk category" />
            <button class="btn-secondary" onclick="window.clearSelection()">Clear selection</button>
            <button class="btn-primary" onclick="window.applyBulkStock()">Apply stock</button>
            <button class="btn-primary" onclick="window.applyBulkCategory()">Apply category</button>
            <button class="btn-secondary" onclick="window.exportCsv()">Export CSV</button>
          </div>
          <p id="bulkResult" class="bulk-result">Select products to start bulk actions.</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th><input id="selectAllProducts" type="checkbox" /></th>
                  <th>Name of product</th>
                  <th>Status</th>
                  <th>Stock info</th>
                  <th>Category</th>
                  <th>Location</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody id="productsTable"></tbody>
            </table>
          </div>
          <div class="pagination">
            <span id="paginationInfo" class="sub">Showing 0 of 0</span>
            <div class="pager-actions">
              <select id="pageSizeSelect">
                <option value="5">5 / page</option>
                <option value="10" selected>10 / page</option>
                <option value="20">20 / page</option>
              </select>
              <button id="prevPageBtn" class="pager-btn" onclick="window.changePage(-1)">Prev</button>
              <button id="nextPageBtn" class="pager-btn" onclick="window.changePage(1)">Next</button>
            </div>
          </div>
        </main>
      </section>
    </div>
    <section id="addProductModal" class="modal-backdrop hidden">
      <form id="addProductForm" class="modal" onsubmit="event.preventDefault(); window.submitAddProduct();">
        <h3>Add Product</h3>
        <div class="modal-grid">
          <input id="newTitle" placeholder="Product title" required />
          <input id="newStock" type="number" min="0" placeholder="Initial stock" required />
          <input id="newCategory" placeholder="Category (eg. T-shirt)" value="T-shirt" />
          <input id="newImageUrl" placeholder="Image URL (optional)" />
        </div>
        <div class="modal-actions">
          <button type="button" class="btn-secondary" onclick="window.closeAddProduct()">Cancel</button>
          <button id="submitProductBtn" type="submit" class="btn-primary">Add Product</button>
        </div>
      </form>
    </section>
    <div id="toast" class="toast"></div>
    <script src="/app.js?v=4"></script>
  </body>
</html>`;

const appJs = `(() => {
  const apiBase = "http://" + (window.location.hostname || "localhost") + ":4000";
  let adminUser = null;
  let productsCache = [];
  let selectedProductIds = new Set();
  let editingProductId = null;
  let editDraft = {};
  let currentPage = 1;
  let pageSize = 10;
  let toastTimer = null;
  function showToast(message, type = "success") {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.className = "toast show " + type;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.className = "toast";
    }, 2200);
  }
  function setLoading(button, loadingText, isLoading) {
    if (!button) return;
    if (isLoading) {
      button.dataset.originalText = button.textContent;
      button.textContent = loadingText;
      button.disabled = true;
      return;
    }
    button.textContent = button.dataset.originalText || button.textContent;
    button.disabled = false;
  }
  function switchView() {
    const loggedIn = Boolean(adminUser);
    const loginView = document.getElementById("loginView");
    const adminView = document.getElementById("adminView");
    if (loginView) loginView.classList.toggle("hidden", loggedIn);
    if (adminView) adminView.classList.toggle("hidden", !loggedIn);
  }
  function setLoginStatus(message, isError = false) {
    const el = document.getElementById("loginStatus");
    if (!el) return;
    el.textContent = message;
    el.style.color = isError ? "#ff9bb0" : "var(--muted)";
  }
  async function login() {
    const button = document.getElementById("loginBtn");
    const email = (document.getElementById("email")?.value || "").trim();
    const password = document.getElementById("password")?.value || "";
    if (!email || !password) {
      setLoginStatus("Email and password are required", true);
      showToast("Email and password are required", "error");
      return;
    }
    try {
      setLoading(button, "Signing in...", true);
      setLoginStatus("Signing in...");
      const response = await fetch(apiBase + "/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: "admin", email, password })
      });
      const result = await response.json();
      if (!response.ok || !result.user) {
        setLoginStatus(result.message || "Login failed", true);
        showToast(result.message || "Login failed", "error");
        return;
      }
      adminUser = result.user;
      switchView();
      await refreshProducts();
      showToast("Admin login successful");
    } catch (_err) {
      setLoginStatus("Cannot reach API at " + apiBase, true);
      showToast("Unable to login right now", "error");
    } finally {
      setLoading(button, "", false);
    }
  }
  async function checkApiConnection() {
    try {
      const health = await fetch(apiBase + "/health").then((r) => r.json());
      if (health && health.ok) {
        setLoginStatus("API connected at " + apiBase);
        return;
      }
      setLoginStatus("API responded unexpectedly", true);
    } catch (_err) {
      setLoginStatus("Cannot reach API at " + apiBase, true);
    }
  }
  function logout() {
    adminUser = null;
    switchView();
    setLoginStatus("Logged out");
  }
  function getStatus(stock) {
    return stock <= 3 ? "low" : "active";
  }
  function escapeHtml(value) {
    return String(value || "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll("\\"", "&quot;")
      .replaceAll("'", "&#39;");
  }
  function renderKpis() {
    const totalProducts = productsCache.length;
    const lowStock = productsCache.filter((p) => (p.stock || 0) <= 3).length;
    const totalUnits = productsCache.reduce((sum, p) => sum + (p.stock || 0), 0);
    const kpiTotalProducts = document.getElementById("kpiTotalProducts");
    const kpiLowStock = document.getElementById("kpiLowStock");
    const kpiTotalUnits = document.getElementById("kpiTotalUnits");
    if (kpiTotalProducts) kpiTotalProducts.textContent = String(totalProducts);
    if (kpiLowStock) kpiLowStock.textContent = String(lowStock);
    if (kpiTotalUnits) kpiTotalUnits.textContent = String(totalUnits);
  }
  function renderProducts() {
    const table = document.getElementById("productsTable");
    const selectAll = document.getElementById("selectAllProducts");
    const query = (document.getElementById("searchInput")?.value || "").toLowerCase().trim();
    const filter = document.getElementById("stockFilter")?.value || "all";
    if (!table) return;
    const filtered = productsCache.filter((p) => {
      const textOk = !query || [p.title, p.category, p.brand].join(" ").toLowerCase().includes(query);
      const status = getStatus(p.stock);
      const filterOk = filter === "all" || filter === status;
      return textOk && filterOk;
    });
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    if (currentPage > totalPages) currentPage = totalPages;
    const startIndex = (currentPage - 1) * pageSize;
    const pagedRows = filtered.slice(startIndex, startIndex + pageSize);
    if (selectAll) {
      const allVisibleSelected = pagedRows.length > 0 && pagedRows.every((p) => selectedProductIds.has(p.id));
      selectAll.checked = allVisibleSelected;
    }
    const paginationInfo = document.getElementById("paginationInfo");
    const prevPageBtn = document.getElementById("prevPageBtn");
    const nextPageBtn = document.getElementById("nextPageBtn");
    if (paginationInfo) {
      const shownFrom = filtered.length ? startIndex + 1 : 0;
      const shownTo = Math.min(startIndex + pageSize, filtered.length);
      paginationInfo.textContent = "Showing " + shownFrom + "-" + shownTo + " of " + filtered.length;
    }
    if (prevPageBtn) prevPageBtn.disabled = currentPage <= 1;
    if (nextPageBtn) nextPageBtn.disabled = currentPage >= totalPages;
    if (!pagedRows.length) {
      table.innerHTML = "<tr><td colspan='7'>No products found</td></tr>";
      return;
    }
    table.innerHTML = pagedRows.map((p) => {
      const status = getStatus(p.stock);
      const statusLabel = status === "low" ? "Low in stock" : "Active";
      const img = p.imageUrl || "https://via.placeholder.com/64x64/f0e9ff/6d4ac8?text=T";
      const isEditing = editingProductId === p.id;
      const draft = isEditing ? (editDraft[p.id] || { title: p.title, category: p.category || "", imageUrl: p.imageUrl || "" }) : null;
      const titleCell = isEditing
        ? "<div class='product-cell'><img class='thumb' src='" + escapeHtml(draft.imageUrl || img) + "' alt='' /><input class='cell-input' value='" + escapeHtml(draft.title) + "' oninput='window.updateEditDraft(" + p.id + ",\\"title\\",this.value)' /></div>"
        : "<div class='product-cell'><img class='thumb' src='" + escapeHtml(img) + "' alt='' /><span>" + escapeHtml(p.title) + "</span></div>";
      const categoryCell = isEditing
        ? "<input class='cell-input' value='" + escapeHtml(draft.category) + "' oninput='window.updateEditDraft(" + p.id + ",\\"category\\",this.value)' />"
        : escapeHtml(p.category || "General");
      const actionCell = isEditing
        ? "<div class='stock-cell'><button class='action-btn' onclick='window.saveInlineEdit(" + p.id + ")'>Save</button><button class='action-btn' onclick='window.cancelInlineEdit()'>Cancel</button></div>"
        : "<button class='action-btn' onclick='window.startInlineEdit(" + p.id + ")'>Edit</button>";
      return "<tr>" +
        "<td><input type='checkbox' aria-label='select product' " + (selectedProductIds.has(p.id) ? "checked" : "") + " onchange='window.toggleSelect(" + p.id + ",this.checked)' /></td>" +
        "<td>" + titleCell + "</td>" +
        "<td><span class='pill " + status + "'>" + statusLabel + "</span></td>" +
        "<td><div class='stock-cell'><button class='tiny-btn' onclick='window.changeStock(" + p.id + ",-1)'>-</button><span>" + p.stock + " in stock</span><button class='tiny-btn' onclick='window.changeStock(" + p.id + ",1)'>+</button></div></td>" +
        "<td>" + categoryCell + "</td>" +
        "<td>" + ((p.storesCount || (1 + (p.id % 4))) + " stores") + "</td>" +
        "<td>" + actionCell + "</td>" +
        "</tr>";
    }).join("");
  }
  async function refreshProducts() {
    try {
      const products = await fetch(apiBase + "/catalog/products").then((r) => r.json());
      productsCache = Array.isArray(products) ? products : [];
      selectedProductIds = new Set([...selectedProductIds].filter((id) => productsCache.some((p) => p.id === id)));
      renderKpis();
      renderProducts();
    } catch (_err) {
      showToast("Unable to load products", "error");
    }
  }
  function openAddProduct() {
    const modal = document.getElementById("addProductModal");
    if (modal) modal.classList.remove("hidden");
    const titleInput = document.getElementById("newTitle");
    if (titleInput) titleInput.focus();
  }
  function closeAddProduct() {
    const modal = document.getElementById("addProductModal");
    if (modal) modal.classList.add("hidden");
    const form = document.getElementById("addProductForm");
    if (form) form.reset();
    const newCategory = document.getElementById("newCategory");
    if (newCategory && !newCategory.value) newCategory.value = "T-shirt";
  }
  async function submitAddProduct() {
    const submitButton = document.getElementById("submitProductBtn");
    const title = (document.getElementById("newTitle")?.value || "").trim();
    const stockVal = Number(document.getElementById("newStock")?.value);
    const category = (document.getElementById("newCategory")?.value || "").trim() || "T-shirt";
    const imageUrl = (document.getElementById("newImageUrl")?.value || "").trim();
    if (!title) {
      showToast("Product title is required", "error");
      return;
    }
    if (Number.isNaN(stockVal) || stockVal < 0) {
      showToast("Invalid stock value", "error");
      return;
    }
    try {
      setLoading(submitButton, "Adding...", true);
      const created = await fetch(apiBase + "/catalog/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          sellingPrice: 0,
          stock: stockVal,
          category,
          imageUrl
        })
      }).then((r) => r.json());
      if (!created.id) {
        showToast(created.message || "Failed to add product", "error");
        return;
      }
      await refreshProducts();
      closeAddProduct();
      showToast("Product added");
    } catch (_err) {
      showToast("Unable to add product", "error");
    } finally {
      setLoading(submitButton, "", false);
    }
  }
  async function changeStock(productId, delta) {
    try {
      const response = await fetch(apiBase + "/inventory/" + productId, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ delta })
      });
      if (!response.ok) {
        const body = await response.json();
        showToast(body.message || "Stock update failed", "error");
        return;
      }
      await refreshProducts();
      showToast("Stock updated");
    } catch (_err) {
      showToast("Unable to update stock", "error");
    }
  }
  function toggleSelect(productId, checked) {
    if (checked) selectedProductIds.add(productId);
    else selectedProductIds.delete(productId);
    renderProducts();
  }
  function toggleSelectAll(checked) {
    const query = (document.getElementById("searchInput")?.value || "").toLowerCase().trim();
    const filter = document.getElementById("stockFilter")?.value || "all";
    const visible = productsCache.filter((p) => {
      const textOk = !query || [p.title, p.category, p.brand].join(" ").toLowerCase().includes(query);
      const status = getStatus(p.stock);
      const filterOk = filter === "all" || filter === status;
      return textOk && filterOk;
    });
    const startIndex = (currentPage - 1) * pageSize;
    const pagedVisible = visible.slice(startIndex, startIndex + pageSize);
    pagedVisible.forEach((p) => {
      if (checked) selectedProductIds.add(p.id);
      else selectedProductIds.delete(p.id);
    });
    renderProducts();
  }
  function setBulkResult(message, isError = false) {
    const bulkResult = document.getElementById("bulkResult");
    if (!bulkResult) return;
    bulkResult.textContent = message;
    bulkResult.classList.toggle("error", isError);
  }
  function clearSelection() {
    selectedProductIds.clear();
    setBulkResult("Selection cleared.");
    renderProducts();
  }
  async function applyBulkStock() {
    const delta = Number(document.getElementById("bulkDelta")?.value);
    const selected = [...selectedProductIds];
    if (!selected.length) {
      setBulkResult("Bulk stock skipped: no products selected.", true);
      showToast("Select at least one product", "error");
      return;
    }
    if (Number.isNaN(delta) || delta === 0) {
      setBulkResult("Bulk stock skipped: invalid delta.", true);
      showToast("Enter a valid bulk delta", "error");
      return;
    }
    try {
      const responses = await Promise.all(selected.map((id) => fetch(apiBase + "/inventory/" + id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ delta })
      })));
      const success = responses.filter((res) => res.ok).length;
      const failed = responses.length - success;
      await refreshProducts();
      setBulkResult("Bulk stock done: " + success + " succeeded, " + failed + " failed.", failed > 0);
      showToast("Bulk stock update applied");
    } catch (_err) {
      setBulkResult("Bulk stock failed due to network/API issue.", true);
      showToast("Bulk update failed", "error");
    }
  }
  async function applyBulkCategory() {
    const category = String(document.getElementById("bulkCategory")?.value || "").trim();
    const selected = [...selectedProductIds];
    if (!selected.length) {
      setBulkResult("Bulk category skipped: no products selected.", true);
      showToast("Select at least one product", "error");
      return;
    }
    if (!category) {
      setBulkResult("Bulk category skipped: category is empty.", true);
      showToast("Enter category for bulk update", "error");
      return;
    }
    try {
      const responses = await Promise.all(selected.map((id) => fetch(apiBase + "/catalog/products/" + id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category })
      })));
      const success = responses.filter((res) => res.ok).length;
      const failed = responses.length - success;
      await refreshProducts();
      setBulkResult("Bulk category done: " + success + " succeeded, " + failed + " failed.", failed > 0);
      showToast("Bulk category update applied");
    } catch (_err) {
      setBulkResult("Bulk category failed due to network/API issue.", true);
      showToast("Bulk category update failed", "error");
    }
  }
  function changePage(direction) {
    currentPage = Math.max(1, currentPage + direction);
    renderProducts();
  }
  function csvCell(value) {
    const text = String(value ?? "");
    return "\\"" + text.replaceAll("\\"", "\\"\\"") + "\\"";
  }
  function exportCsv() {
    const query = (document.getElementById("searchInput")?.value || "").toLowerCase().trim();
    const filter = document.getElementById("stockFilter")?.value || "all";
    const rows = productsCache.filter((p) => {
      const textOk = !query || [p.title, p.category, p.brand].join(" ").toLowerCase().includes(query);
      const status = getStatus(p.stock);
      const filterOk = filter === "all" || filter === status;
      return textOk && filterOk;
    });
    if (!rows.length) {
      showToast("No products to export", "error");
      return;
    }
    const header = ["id", "title", "status", "stock", "category", "location"];
    const lines = [header.join(",")];
    rows.forEach((p) => {
      lines.push([
        csvCell(p.id),
        csvCell(p.title),
        csvCell(getStatus(p.stock) === "low" ? "Low in stock" : "Active"),
        csvCell(p.stock),
        csvCell(p.category || "General"),
        csvCell((p.storesCount || (1 + (p.id % 4))) + " stores")
      ].join(","));
    });
    const blob = new Blob([lines.join("\\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "stock-management.csv";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    showToast("CSV exported");
  }
  function startInlineEdit(productId) {
    const product = productsCache.find((p) => p.id === productId);
    if (!product) return;
    editingProductId = productId;
    editDraft[productId] = {
      title: product.title || "",
      category: product.category || "",
      imageUrl: product.imageUrl || ""
    };
    renderProducts();
  }
  function updateEditDraft(productId, key, value) {
    if (!editDraft[productId]) editDraft[productId] = {};
    editDraft[productId][key] = value;
  }
  function cancelInlineEdit() {
    editingProductId = null;
    renderProducts();
  }
  async function saveInlineEdit(productId) {
    const draft = editDraft[productId] || {};
    const title = String(draft.title || "").trim();
    if (!title) {
      showToast("Product title is required", "error");
      return;
    }
    try {
      const response = await fetch(apiBase + "/catalog/products/" + productId, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          category: String(draft.category || "").trim(),
          imageUrl: String(draft.imageUrl || "").trim()
        })
      });
      const body = await response.json();
      if (!response.ok) {
        showToast(body.message || "Unable to save product", "error");
        return;
      }
      editingProductId = null;
      await refreshProducts();
      showToast("Product updated");
    } catch (_err) {
      showToast("Unable to update product", "error");
    }
  }
  function init() {
    setLoginStatus("App loaded, checking API...");
    const passwordInput = document.getElementById("password");
    if (passwordInput) {
      passwordInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") login();
      });
    }
    const loginBtn = document.getElementById("loginBtn");
    if (loginBtn) loginBtn.addEventListener("click", (e) => { e.preventDefault(); login(); });
    window.login = login;
    window.logout = logout;
    const searchInput = document.getElementById("searchInput");
    const stockFilter = document.getElementById("stockFilter");
    const addProductModal = document.getElementById("addProductModal");
    const selectAllProducts = document.getElementById("selectAllProducts");
    const pageSizeSelect = document.getElementById("pageSizeSelect");
    if (searchInput) searchInput.addEventListener("input", () => { currentPage = 1; renderProducts(); });
    if (stockFilter) stockFilter.addEventListener("change", () => { currentPage = 1; renderProducts(); });
    if (pageSizeSelect) {
      pageSizeSelect.addEventListener("change", (event) => {
        const next = Number(event.target.value);
        if (!Number.isNaN(next) && next > 0) {
          pageSize = next;
          currentPage = 1;
          renderProducts();
        }
      });
    }
    if (addProductModal) {
      addProductModal.addEventListener("click", (event) => {
        if (event.target === addProductModal) closeAddProduct();
      });
    }
    if (selectAllProducts) {
      selectAllProducts.addEventListener("change", (event) => {
        toggleSelectAll(Boolean(event.target.checked));
      });
    }
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeAddProduct();
    });
    window.openAddProduct = openAddProduct;
    window.closeAddProduct = closeAddProduct;
    window.submitAddProduct = submitAddProduct;
    window.changeStock = changeStock;
    window.toggleSelect = toggleSelect;
    window.clearSelection = clearSelection;
    window.applyBulkStock = applyBulkStock;
    window.applyBulkCategory = applyBulkCategory;
    window.exportCsv = exportCsv;
    window.changePage = changePage;
    window.startInlineEdit = startInlineEdit;
    window.updateEditDraft = updateEditDraft;
    window.cancelInlineEdit = cancelInlineEdit;
    window.saveInlineEdit = saveInlineEdit;
    switchView();
    checkApiConnection();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();`;

const server = http.createServer((req, res) => {
  if (req.url && req.url.startsWith("/app.js")) {
    res.writeHead(200, { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "no-store" });
    res.end(appJs);
    return;
  }
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
});

const port = process.env.PORT || 3001;
server.listen(port, () => {
  console.log(`Admin web running at http://localhost:${port}`);
});
