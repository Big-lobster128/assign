/* ===========================================================
   Shared layout (header, sidebar, footer) + UI helpers
   Each page has <body data-page="..."> and a <main class="content">.
   =========================================================== */

const ICONS = {
    overview: '<svg class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/></svg>',
    manage: '<svg class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3h-4.18A3 3 0 0 0 12 1a3 3 0 0 0-2.82 2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-2 14-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/></svg>',
    records: '<svg class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/></svg>',
    report: '<svg class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z"/></svg>',
    profile: '<svg class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zm0 14a8 8 0 0 1-6.2-2.9c.9-1.8 3.6-3.1 6.2-3.1s5.3 1.3 6.2 3.1A8 8 0 0 1 12 20z"/></svg>',
    logout: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M10 8l4 4-4 4M14 12H7"/></svg>'
};

const NAV = [
    { key: "overview", label: "Overview", href: "index.html" },
    { key: "manage", label: "Manage Attendance", href: "manage-attendance.html" },
    { key: "records", label: "Attendance Records", href: "attendance-records.html" },
    { key: "report", label: "Attendance Report", href: "attendance-report.html" }
];

function renderLayout() {
    const page = document.body.dataset.page;
    const main = document.querySelector("main.content");

    const header = document.createElement("header");
    header.className = "header";
    header.innerHTML = `
        <div class="logo">SD</div>
        <div class="name">Self Defence Academy</div>
        <div class="role-tag">Attendance Officer</div>`;

    const sidebar = document.createElement("nav");
    sidebar.className = "sidebar";
    sidebar.innerHTML =
        NAV.map(n => `<a href="${n.href}" class="${n.key === page ? "active" : ""}">${ICONS[n.key]}<span>${n.label}</span></a>`).join("") +
        `<div class="bottom">
            <a href="#" id="profileLink">${ICONS.profile}<span>Profile</span></a>
            <a href="#" id="logoutLink">${ICONS.logout}<span>Logout</span></a>
         </div>`;

    const layout = document.createElement("div");
    layout.className = "layout";
    main.parentNode.insertBefore(layout, main);
    layout.appendChild(sidebar);
    layout.appendChild(main);
    document.body.insertBefore(header, layout);

    const footer = document.createElement("footer");
    footer.className = "footer";
    footer.innerHTML = `
        <div><a href="#">About Us</a> | <a href="#">Help &amp; Support</a> | <a href="#">Privacy Policy</a> | <a href="#">Terms &amp; Conditions</a></div>
        <small>&copy; 2026 Self Defence Academy. All Rights Reserved</small>`;
    document.body.appendChild(footer);

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.id = "toast";
    document.body.appendChild(toast);

    document.getElementById("profileLink").onclick = e => { e.preventDefault(); showToast("Profile page belongs to the shared user module."); };
    document.getElementById("logoutLink").onclick = e => {
        e.preventDefault();
        if (confirm("Are you sure you want to log out?")) window.location.href = "index.html"; // change to your login page
    };
}

/* ---------- helpers ---------- */
function badge(status) {
    return `<span class="badge ${status}">${status}</span>`;
}

function formatDate(iso) {
    if (!iso) return "-";
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function todayISO() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function escapeHTML(s) {
    return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function fillSelect(select, items, allLabel) {
    select.innerHTML = (allLabel ? `<option value="">${allLabel}</option>` : "") +
        items.map(i => `<option value="${i.value}">${escapeHTML(i.label)}</option>`).join("");
}

function openModal(id) { document.getElementById(id).classList.add("open"); }
function closeModal(id) { document.getElementById(id).classList.remove("open"); }

function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2200);
}

/* close modals with the × button, background click or Esc */
document.addEventListener("click", e => {
    if (e.target.matches("[data-close]")) closeModal(e.target.dataset.close);
    if (e.target.classList.contains("modal-bg")) e.target.classList.remove("open");
});
document.addEventListener("keydown", e => {
    if (e.key === "Escape") document.querySelectorAll(".modal-bg.open").forEach(m => m.classList.remove("open"));
});

document.addEventListener("DOMContentLoaded", renderLayout);
