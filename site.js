/* =====================================================
   TOP MENU AND FOOTER FOR EVERY PAGE. Edit here once.
   ===================================================== */

// PASTE YOUR PAGE LINKS BETWEEN THE QUOTES
const LINKEDIN = "https://www.linkedin.com/company/ibepc-solutions/";
const REDDIT   = "https://www.reddit.com/user/IBEPCSolutionsPvtLtd/";

const LINKEDIN_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3.3 9h3.4v11.5H3.3zM9 9h3.2v1.6c.6-1 1.9-1.9 3.7-1.9 3.4 0 4.1 2.2 4.1 5.1v6.7h-3.4v-6c0-1.4 0-3-1.9-3s-2.2 1.4-2.2 2.9v6.1H9z"/></svg>`;
const REDDIT_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="14.5" rx="8" ry="5.8"/><path d="m12 8.7 1-5 4.5 1"/><circle cx="19" cy="5" r="1.5"/><circle cx="3.8" cy="11.5" r="1.7"/><circle cx="20.2" cy="11.5" r="1.7"/><path d="M9 17c2 1.3 4 1.3 6 0"/><path d="M9 13.5h.01M15 13.5h.01" stroke-width="2.8"/></svg>`;

const socials = (named) => [["LinkedIn", LINKEDIN, LINKEDIN_ICON], ["Reddit", REDDIT, REDDIT_ICON]]
  .map(([n, url, icon]) => `<a class="social${named ? " named" : ""}" ${url ? `href="${url}" target="_blank" rel="noopener"` : ""} aria-label="${n}">${icon}${named ? `<span>${n}</span>` : ""}</a>`).join("");

const brand = `<a class="brand" href="index.html"><!-- IMAGE: logo, images/logo.png --><img src="images/logo.png" alt="IB EPC logo">
<span><b>IB EPC Solutions</b><small>ENGINEERING · PROCUREMENT · CONSTRUCTION</small></span></a>`;

const page = location.pathname.split("/").pop() || "index.html";
const menu = [["services.html","Products & Services"],["projects.html","Our Projects"],["about.html","About Us"],["resources.html","Resources"],["careers.html","Careers"]]
  .map(([h, t]) => `<a href="${h}"${h === page ? ' class="on"' : ""}>${t}</a>`).join("");

document.getElementById("header").outerHTML = `<header><div class="wrap">${brand}
<button class="menu" aria-label="Menu" onclick="document.querySelector('nav').classList.toggle('open')">&#9776;</button>
<nav>${menu}<a class="btn orange" href="contact.html">Get in Touch</a></nav></div></header>`;

document.getElementById("footer").outerHTML = `<footer><div class="wrap"><div class="fgrid">
<div>${brand}<p>From engineering concepts to commissioned systems, delivering dependable solutions that create lasting value.</p>${socials(false)}</div>
<div><h4>PRODUCTS &amp; SERVICES</h4><a href="services.html#products">Products</a><a href="services.html#services">Services</a><a href="resources.html">Downloads &amp; Resources</a></div>
<div><h4>COMPANY</h4><a href="about.html">About Us</a><a href="projects.html">Our Projects</a><a href="careers.html">Careers</a><a href="contact.html">Contact Us</a></div>
<div><h4>CONTACT US</h4><a href="mailto:prabhakar.ghuge@ibepcs.com"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>prabhakar.ghuge@ibepcs.com</a><a href="tel:+919423005123"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>+91 9423005123</a><a href="https://myibgroup.com"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>myibgroup.com</a></div>
</div><div class="base"><span>© 2026 IB EPC Solutions. All rights reserved.</span><span>Engineering · Procurement · Construction</span></div></div></footer>`;

const s = document.getElementById("socials");
if (s) s.innerHTML = socials(true);
