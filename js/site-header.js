document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const page = window.location.pathname.split("/").pop() || "index.html";
  const nav = document.createElement("nav");
  nav.className = "site-nav";
  nav.setAttribute("aria-label", "Primary navigation");

  const links = [
    { label: "Home", href: "index.html" },
  ];

  links.forEach(({ label, href }) => {
    const link = document.createElement("a");
    link.textContent = label;
    link.href = href;
    if (page === href) link.setAttribute("aria-current", "page");
    nav.append(link);
  });

  header.prepend(nav);
});
