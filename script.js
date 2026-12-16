/* ==========================================================
   DHYAN KRISHNA PORTFOLIO - script.js
   Part 1 is the only part you need to edit to update content.
   ========================================================== */

/* ---------- 1. YOUR CONTENT (edit here) ---------- */

// Contact links. Replace the placeholders with your real details.
const CONFIG = {
  email: "your.email@example.com",              // TODO: add your email
  github: "https://github.com/your-username",   // TODO: add your GitHub
  linkedin: "https://www.linkedin.com/in/your-profile" // TODO: add your LinkedIn
};

// Skills grouped by how far along you are. Move items between lists as you grow.
const SKILLS = [
  { title: "Practising", cls: "practising", items: ["HTML5", "CSS3", "JavaScript", "Programming fundamentals"] },
  { title: "Exploring next", cls: "exploring", items: ["Backend development", "Databases", "Git and GitHub", "Building with AI"] }
];

// Projects. Copy one block to add another. Leave "link" empty if there is none yet.
const PROJECTS = [
  {
    title: "This portfolio",
    status: "Live",
    text: "A personal site written in plain HTML, CSS and JavaScript, built to practise layout, responsive design and clean code.",
    tags: "HTML, CSS, JavaScript",
    link: ""
  },
  {
    title: "Your next project",
    status: "Placeholder",
    text: "Replace this with something you have built or are building. Describe the problem it solves and what you learned.",
    tags: "Add your tools here",
    link: ""
  }
];

/* ---------- 2. HELPERS ---------- */

// Create an element with optional class and text (keeps the code below short)
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

/* ---------- 3. RENDER CONTENT ---------- */

function renderSkills() {
  const box = document.getElementById("skill-list");
  SKILLS.forEach(group => {
    const col = el("div", group.cls);
    col.appendChild(el("h3", "", group.title));
    const list = el("ul");
    group.items.forEach(name => list.appendChild(el("li", "", name)));
    col.appendChild(list);
    box.appendChild(col);
  });
}

function renderProjects() {
  const box = document.getElementById("project-list");
  PROJECTS.forEach(p => {
    const card = el("article", "project");
    card.appendChild(el("span", "status", p.status));
    card.appendChild(el("h3", "", p.title));
    card.appendChild(el("p", "", p.text));
    card.appendChild(el("p", "tags", p.tags));
    if (p.link) {
      const a = el("a", "", "View project");
      a.href = p.link; a.target = "_blank"; a.rel = "noopener";
      card.appendChild(a);
    }
    box.appendChild(card);
  });
}

function setContactLinks() {
  document.getElementById("link-email").href = "mailto:" + CONFIG.email;
  document.getElementById("link-github").href = CONFIG.github;
  document.getElementById("link-linkedin").href = CONFIG.linkedin;
  document.getElementById("year").textContent = new Date().getFullYear();
}

/* ---------- 4. MOBILE MENU ---------- */

function setupMenu() {
  const menu = document.getElementById("menu");
  const burger = document.getElementById("burger");
  function closeMenu() {
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  }
  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  // Close after a link is chosen, and when Escape is pressed.
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      closeMenu();
      burger.focus();
    }
  });
}

/* ---------- 5. ACTIVE NAV LINK WHILE SCROLLING ---------- */

function setupActiveLink() {
  const links = document.querySelectorAll(".links a");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(a => {
          const on = a.getAttribute("href") === "#" + entry.target.id;
          a.classList.toggle("active", on);
          if (on) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      }
    });
  }, { rootMargin: "-12% 0px -78% 0px" });
  document.querySelectorAll("main .section").forEach(s => observer.observe(s));
}

/* ---------- 6. HERO CROSSHAIR ---------- */

function setupCrosshair() {
  const hero = document.getElementById("hero");
  const lineX = hero.querySelector(".cross-x");
  const lineY = hero.querySelector(".cross-y");
  const label = document.getElementById("coords");

  hero.addEventListener("mousemove", e => {
    const box = hero.getBoundingClientRect();
    const x = Math.round(e.clientX - box.left);
    const y = Math.round(e.clientY - box.top);
    lineX.style.top = y + "px";
    lineY.style.left = x + "px";
    label.style.left = x + 8 + "px";
    label.style.top = y + 8 + "px";
    label.textContent = "x " + x + ", y " + y;
    hero.classList.add("live");
  });
  hero.addEventListener("mouseleave", () => hero.classList.remove("live"));
}

/* ---------- 7. START ---------- */

renderSkills();
renderProjects();
setContactLinks();
setupMenu();
setupActiveLink();
setupCrosshair();
