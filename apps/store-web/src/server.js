import http from "http";

const html = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Abhinav Traders</title>
    <style>
      :root {
        --bg: #050816;
        --bg-soft: #10162b;
        --card: rgba(15, 24, 46, 0.85);
        --text: #e6edff;
        --muted: #9ba6c7;
        --line: rgba(121, 145, 207, 0.25);
        --accent: #4de2ff;
        --accent2: #7d7cff;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: "Segoe UI", Arial, sans-serif;
        background: radial-gradient(circle at 10% 10%, #1a2750 0, var(--bg) 45%), var(--bg);
        color: var(--text);
      }
      .hidden { display: none !important; }
      .shell { max-width: 1200px; margin: 0 auto; padding: 22px; }
      .card {
        background: var(--card);
        border: 1px solid var(--line);
        border-radius: 16px;
        box-shadow: 0 18px 36px rgba(4, 8, 20, 0.45);
      }
      .loginCard { margin: 60px auto 0; max-width: 460px; padding: 24px; }
      .topbar { padding: 16px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center; gap: 10px; }
      h1, h2, h3, p { margin: 0; }
      h1 { font-size: 24px; }
      .subtle { color: var(--muted); margin-top: 6px; }
      input, select, button {
        width: 100%;
        padding: 11px 12px;
        border-radius: 10px;
        border: 1px solid var(--line);
        background: rgba(7, 14, 30, 0.85);
        color: var(--text);
        margin-top: 10px;
      }
      button {
        background: linear-gradient(90deg, var(--accent), var(--accent2));
        color: #0a1024;
        border: none;
        font-weight: 700;
        cursor: pointer;
      }
      .danger { background: linear-gradient(90deg, #ff5a7a, #ff8d69); color: #fff; }
      .secondary { background: rgba(97, 125, 194, 0.25); color: var(--text); border: 1px solid var(--line); }
      .layout { display: grid; gap: 16px; grid-template-columns: 320px 1fr; }
      .pane { padding: 16px; }
      .toolbar { display: flex; gap: 8px; }
      .toolbar input, .toolbar select, .toolbar button { margin-top: 0; width: auto; }
      .toolbar input { flex: 1; min-width: 200px; }
      .grid { margin-top: 12px; display: grid; gap: 14px; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); }
      .product { padding: 12px; border: 1px solid var(--line); border-radius: 14px; background: rgba(8, 14, 30, 0.8); }
      .thumb { width: 100%; height: 140px; border-radius: 10px; object-fit: cover; background: #0c1734; border: 1px solid var(--line); }
      .meta { color: var(--muted); font-size: 13px; margin-top: 6px; }
      .price { margin-top: 8px; font-weight: 700; font-size: 20px; color: #b9f8ff; }
      .small { color: var(--muted); font-size: 12px; }
      .toast {
        position: fixed;
        right: 20px;
        bottom: 20px;
        padding: 10px 14px;
        border-radius: 10px;
        border: 1px solid var(--line);
        background: rgba(8, 16, 33, 0.95);
        color: var(--text);
        opacity: 0;
        transform: translateY(8px);
        pointer-events: none;
        transition: opacity .2s ease, transform .2s ease;
      }
      .toast.show { opacity: 1; transform: translateY(0); }
      .toast.success { border-color: rgba(88, 230, 255, .6); }
      .toast.error { border-color: rgba(255, 110, 135, .7); }
      @media (max-width: 980px) {
        .layout { grid-template-columns: 1fr; }
      }
    </style>
  </head>
  <body>
    <div class="shell">
      <section id="loginView" class="card loginCard">
        <h1>Abhinav Traders Portal</h1>
        <p class="subtle">Login as admin or customer to unlock role-specific actions.</p>
        <select id="role">
          <option value="admin">Admin</option>
          <option value="customer">Customer</option>
        </select>
        <input id="email" placeholder="Email" />
        <input id="password" placeholder="Password" type="password" />
        <button onclick="login()">Login</button>
        <p id="loginHint" class="small">Admin: owner@shop.local / owner123 | Customer: customer@shop.local / customer123</p>
      </section>

      <section id="appView" class="hidden">
        <div class="card topbar">
          <div>
            <h2 id="welcome"></h2>
            <p class="subtle">Live inventory and customer catalog sync</p>
          </div>
          <button class="secondary" onclick="logout()">Logout</button>
        </div>
        <div class="layout">
          <aside id="adminPanel" class="card pane hidden">
            <h3>Add Product (photo optional)</h3>
            <input id="title" placeholder="Product title" />
            <input id="price" placeholder="Selling price" type="number" />
            <input id="stock" placeholder="Initial stock" type="number" />
            <input id="categoryAdmin" placeholder="Category (General/Electronics/etc)" />
            <input id="imageUrl" placeholder="Photo URL (optional)" />
            <button onclick="createProduct()">Add to Inventory</button>
            <p class="small">Products appear instantly in customer catalog below.</p>
          </aside>
          <main class="card pane">
            <div class="toolbar">
              <input id="search" placeholder="Search products..." />
              <select id="sort">
                <option value="newest">Newest</option>
                <option value="price_asc">Price Low-High</option>
                <option value="price_desc">Price High-Low</option>
                <option value="rating_desc">Top Rated</option>
              </select>
              <button class="secondary" onclick="loadProducts()">Apply</button>
            </div>
            <div id="products" class="grid"></div>
          </main>
        </div>
      </section>
    </div>
    <div id="toast" class="toast"></div>
    <script>
      const apiBase = "http://localhost:4000";
      let activeUser = null;
      let toastTimer = null;
      function showToast(message, type = "success") {
        const toast = document.getElementById("toast");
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
      function fallbackImage(title = "Product") {
        return "https://placehold.co/600x400/0e1b3d/8cefff?text=" + encodeURIComponent(title);
      }
      function renderProductCard(p) {
        return \`
          <article class="product">
            <img class="thumb" src="\${p.imageUrl || fallbackImage(p.title)}" alt="\${p.title}" onerror="this.src=fallbackImage('\${(p.title || "").replace(/'/g, "")}')"/>
            <div class="meta">\${p.category || "General"} | \${p.brand || "Abhinav Traders"}</div>
            <h3>\${p.title}</h3>
            <p class="price">₹\${p.sellingPrice || 0}</p>
            <div class="small">Rating: \${p.rating || 0} | Stock: \${p.stock || 0}</div>
          </article>
        \`;
      }
      function switchView() {
        const isLoggedIn = Boolean(activeUser);
        document.getElementById("loginView").classList.toggle("hidden", isLoggedIn);
        document.getElementById("appView").classList.toggle("hidden", !isLoggedIn);
        if (!isLoggedIn) return;
        document.getElementById("adminPanel").classList.toggle("hidden", activeUser.role !== "admin");
        document.getElementById("welcome").textContent = activeUser.role === "admin"
          ? "Admin Console"
          : "Customer Storefront";
      }
      async function login() {
        const button = document.querySelector("#loginView button");
        const role = document.getElementById("role").value;
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        if (!email || !password) {
          showToast("Email and password are required", "error");
          return;
        }
        try {
          setLoading(button, "Signing in...", true);
          const result = await fetch(apiBase + "/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ role, email, password })
          }).then((r) => r.json());
          if (!result.user) {
            showToast(result.message || "Login failed", "error");
            return;
          }
          activeUser = result.user;
          switchView();
          await loadProducts();
          showToast("Login successful");
        } catch (_err) {
          showToast("Unable to login right now", "error");
        } finally {
          setLoading(button, "", false);
        }
      }
      function logout() {
        activeUser = null;
        switchView();
      }
      async function loadProducts() {
        try {
          const q = document.getElementById("search").value || "";
          const sort = document.getElementById("sort").value || "newest";
          const params = new URLSearchParams({ q, sort });
          const products = await fetch(apiBase + "/catalog/products?" + params.toString()).then(r => r.json());
          document.getElementById("products").innerHTML = products.length
            ? products.map((item) => renderProductCard(item)).join("")
            : "<div class='small'>No products found.</div>";
        } catch (_err) {
          document.getElementById("products").innerHTML = "<div class='small'>Could not load products.</div>";
          showToast("Product list failed to load", "error");
        }
      }
      async function createProduct() {
        if (!activeUser || activeUser.role !== "admin") return;
        const button = document.querySelector("#adminPanel button");
        const title = document.getElementById("title").value.trim();
        const price = Number(document.getElementById("price").value);
        const stock = Number(document.getElementById("stock").value);
        if (!title) {
          showToast("Product title is required", "error");
          return;
        }
        if (price < 0 || stock < 0 || Number.isNaN(price) || Number.isNaN(stock)) {
          showToast("Price and stock must be valid numbers", "error");
          return;
        }
        const payload = {
          title,
          sellingPrice: price,
          stock,
          category: document.getElementById("categoryAdmin").value || "General",
          imageUrl: document.getElementById("imageUrl").value || ""
        };
        try {
          setLoading(button, "Adding...", true);
          const created = await fetch(apiBase + "/catalog/products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          }).then((r) => r.json());
          if (created.id) {
            ["title", "price", "stock", "categoryAdmin", "imageUrl"].forEach((id) => {
              document.getElementById(id).value = "";
            });
            await loadProducts();
            showToast("Product added to inventory");
          } else {
            showToast(created.message || "Could not create product", "error");
          }
        } catch (_err) {
          showToast("Could not create product", "error");
        } finally {
          setLoading(button, "", false);
        }
      }
      switchView();
      setInterval(() => {
        if (activeUser) loadProducts();
      }, 8000);
    </script>
  </body>
</html>`;

const server = http.createServer((_req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
});

const port = process.env.PORT || 3002;
server.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Store web running at http://localhost:${port}`);
});
