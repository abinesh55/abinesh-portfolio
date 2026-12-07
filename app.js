/* GitHub Pages portfolio interactions: theme, mobile navigation, project filters, contact mailto. */
(function () {
  "use strict";
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggleBtn");
  const label = toggle && toggle.querySelector(".theme-label");
  const key = "portfolio-theme";
  function setTheme(value) {
    const theme = value === "light" ? "light" : "dark";
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem(key, theme); } catch (_) {}
    if (toggle) {
      const light = theme === "light";
      toggle.setAttribute("aria-pressed", String(light));
      toggle.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
      if (label) label.textContent = light ? "Dark" : "Light";
    }
  }
  let saved = "dark";
  try { const v = localStorage.getItem(key); if (v === "light" || v === "dark") saved = v; } catch (_) {}
  setTheme(saved);
  toggle && toggle.addEventListener("click", function () {
    setTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light");
  });

  const menu = document.getElementById("sidemenu");
  const open = document.getElementById("openMenuBtn");
  const close = document.getElementById("closeMenuBtn");
  if (open) open.addEventListener("click", () => menu && menu.classList.add("open"));
  if (close) close.addEventListener("click", () => menu && menu.classList.remove("open"));
  if (menu) menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));

  const filters = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  filters.forEach(btn => btn.addEventListener("click", function () {
    filters.forEach(item => item.classList.toggle("active", item === btn));
    const category = btn.dataset.category || "All";
    cards.forEach(card => {
      card.hidden = category !== "All" && (card.querySelector(".project-badge")?.textContent.trim().toLowerCase() !== category.toLowerCase());
    });
  }));

  const form = document.getElementById("contactForm");
  if (form) form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();
    const status = document.getElementById("msg");
    if (!name || !email || !message) { status.textContent = "Please complete all fields."; status.classList.add("error"); return; }
    const subject = encodeURIComponent("Portfolio message from " + name);
    const body = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message);
    status.classList.remove("error");
    status.textContent = "Opening your email app to send this message…";
    window.location.href = "mailto:abinesh.dev@example.com?subject=" + subject + "&body=" + body;
  });
})();
