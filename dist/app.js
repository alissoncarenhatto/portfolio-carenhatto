const en = document.documentElement.lang === "en";
const { jobs, skills } = profile[en ? "en" : "pt"];
const t = (pt, eng) => (en ? eng : pt);
const projects = [
  {
    title: "Candy Go",
    category: "personal",
    mark: "CG",
    url: "https://candygo.appoutz.com.br/",
    accent: "#f1a9db",
    glow: "#ac387d88",
    desc: "Plataforma de gestão de encomendas para confeitarias, conectando catálogo, pedidos e operação.",
    tags: ["NestJS", "PostgreSQL", "SaaS"],
    details: [
      "Catálogo de produtos e fluxo de encomendas.",
      "Organização de retirada, entrega e gestão dos pedidos.",
      "Estrutura para gestão financeira e operação de pequenos negócios.",
    ],
    status: "Projeto próprio",
  },
  {
    title: "AppOutz",
    category: "personal",
    mark: "AO",
    url: "https://www.appoutz.com/",
    accent: "#86baff",
    glow: "#3966bd77",
    desc: "SaaS para gestão de oficinas e serviços automotivos: agendamento, ordens de serviço e controle operacional.",
    tags: ["Angular", "NestJS", "Prisma", "MySQL"],
    details: [
      "Gestão de clientes, veículos e ordens de serviço.",
      "Agendamentos, pagamentos e caixa.",
      "Arquitetura multi-tenant e autenticação com perfis de acesso.",
    ],
    status: "Projeto próprio",
  },
  {
    title: "INOVA",
    category: "personal",
    mark: "IN",
    url: "https://play.google.com/store/apps/details?id=com.carenhatto.inovasync",
    accent: "#7df3cf",
    glow: "#287f6b88",
    desc: "Solução de checklists e gestão de equipes, com experiência mobile e relatórios operacionais.",
    tags: ["React Native", "Expo", "PostgreSQL"],
    details: [
      "Execução e acompanhamento de checklists.",
      "Integração mobile com serviços backend.",
      "Migração de banco e infraestrutura para ambiente VPS.",
    ],
    status: "Projeto",
  },
  {
    title: "Vowly",
    category: "personal",
    mark: "VW",
    url: "https://alissonemariana.appoutz.com.br/",
    accent: "#f4c2ae",
    glow: "#b6796b77",
    desc: "Website de casamento personalizado, pensado para centralizar a história do casal, informações do evento, confirmações de presença e lista de presentes.",
    tags: ["Next.js", "Tailwind CSS", "Responsive Design"],
    details: [
      "Apresentação da história do casal e informações sobre a cerimônia.",
      "Confirmação de presença (RSVP) e lista de presentes como funcionalidades previstas.",
      "Design responsivo com identidade visual personalizada.",
    ],
    status: "Projeto próprio — em desenvolvimento",
  },
];
const enProjects = [
  [
    "An order management platform for confectionery businesses, connecting product catalogs, orders and operations.",
    [
      "Product catalogs and order workflows.",
      "Pickup, delivery and order management.",
      "Financial and operational management for small businesses.",
    ],
    "Personal project",
  ],
  [
    "A SaaS platform for automotive workshops and services, covering scheduling, work orders and operations.",
    [
      "Customer, vehicle and work order management.",
      "Scheduling, payments and cash management.",
      "Multi-tenant architecture and role-based authentication.",
    ],
    "Personal project",
  ],
  [
    "A checklist and team management solution with a mobile experience and operational reporting.",
    [
      "Checklist execution and tracking.",
      "Mobile integration with backend services.",
      "Database and infrastructure migration to a VPS environment.",
    ],
    "Project",
  ],
  [
    "A personalized wedding website designed to bring together the couple’s story, event information, RSVPs and a gift registry.",
    [
      "The couple’s story and ceremony information.",
      "RSVP and gift registry as planned features.",
      "Responsive design with a custom visual identity.",
    ],
    "Personal project — in development",
  ],
];
if (en)
  projects.forEach((p, i) => {
    [p.desc, p.details, p.status] = enProjects[i];
  });
const tags = (items) =>
  '<div class="tags">' +
  items.map((t) => '<span class="tag">' + t + "</span>").join("") +
  "</div>";
const renderJob = (j) =>
  '<article class="job"><div class="date">' +
  j[0] +
  '</div><div class="job-body"><span class="company">' +
  j[2] +
  "</span><h3>" +
  j[1] +
  '</h3><ul class="job-points">' +
  j[3].map((x) => "<li>" + x + "</li>").join("") +
  "</ul>" +
  tags(j[4]) +
  "</div></article>";
let full = false;
const timeline = document.querySelector("#timeline"),
  more = document.querySelector("#more-experience");
function renderTimeline() {
  timeline.innerHTML = jobs
    .slice(0, full ? jobs.length : 3)
    .map(renderJob)
    .join("");
  more.textContent = full
    ? t("Mostrar trajetória resumida", "Show less experience")
    : t("Mostrar trajetória completa", "Show full experience");
  more.setAttribute("aria-expanded", full);
}
more.addEventListener("click", () => {
  full = !full;
  renderTimeline();
});
renderTimeline();
document.querySelector("#skills").innerHTML = skills
  .map(
    (s) =>
      '<article class="stack-card"><h3>' +
      s[1] +
      "</h3>" +
      tags(s[2]) +
      "</article>",
  )
  .join("");
const dialog = document.querySelector("#project-dialog");
const logoMarkup = (p) => {
  if (p.mark === "VW")
    return '<div class="vowly-brand" role="img" aria-label="Vowly"><span class="vowly-rings"><i></i><i></i></span><span class="vowly-word">Vowly<span>.</span></span></div>';
  const assets = {
    CG: "candy-go-logo.webp",
    AO: "appoutz-logo.webp",
    IN: "inova-logo.webp",
  };
  return (
    '<img class="product-logo" src="assets/' +
    assets[p.mark] +
    '" alt="' +
    p.title +
    '">'
  );
};
const projectLink = (p) =>
  '<a class="project-link" href="' +
  p.url +
  '" target="_blank" rel="noopener noreferrer" aria-label="' +
  (p.mark === "IN"
    ? t("Ver INOVA na Google Play", "View INOVA on Google Play")
    : t("Acessar ", "Visit ") + p.title) +
  '">' +
  (p.mark === "IN"
    ? t("Google Play", "Google Play")
    : t("Acessar site", "Visit website")) +
  "</a>";
const projectEmblem = (p) =>
  p.mark === "CG"
    ? '<img class="detail-emblem" src="assets/candy-go-icon.webp" alt="Candy Go">'
    : p.mark === "IN"
      ? '<img class="detail-emblem" src="assets/inova-icon.webp" alt="INOVA">'
      : "";
function renderProjects(filter) {
  const visible = projects.filter(
    (p) => filter === "all" || p.category === filter,
  );
  document.querySelector("#projects").innerHTML = visible.length
    ? visible
        .map(
          (p) =>
            '<article class="project project-' +
            p.mark.toLowerCase() +
            '" style="--accent:' +
            p.accent +
            ";--glow:" +
            p.glow +
            '"><div class="project-visual product-brand">' +
            logoMarkup(p) +
            '</div><div class="project-body"><span class="type">' +
            p.status +
            "</span><h3>" +
            p.title +
            "</h3><p>" +
            p.desc +
            "</p>" +
            tags(p.tags) +
            '<div class="project-actions">' +
            projectLink(p) +
            '<button class="detail" data-project="' +
            projects.indexOf(p) +
            '">' +
            t("Conhecer projeto", "View details") +
            "</button></div></div></article>",
        )
        .join("")
    : '<div class="empty">' +
      t(
        "Explore meus perfis do GitHub e GitLab abaixo. Projetos open source serão destacados aqui conforme forem adicionados.",
        "Explore my GitHub and GitLab profiles below. Open source projects will be featured here as they are added.",
      ) +
      "</div>";
  document.querySelectorAll("[data-project]").forEach(
    (b) =>
      (b.onclick = () => {
        const p = projects[Number(b.dataset.project)];
        document.querySelector("#project-detail").innerHTML =
          projectEmblem(p) +
          '<span class="eyebrow">' +
          p.status +
          "</span><h2>" +
          p.title +
          "</h2><p>" +
          p.desc +
          "</p><ul>" +
          p.details.map((i) => "<li>" + i + "</li>").join("") +
          "</ul>" +
          tags(p.tags) +
          '<div class="project-actions">' +
          projectLink(p) +
          "</div>";
        dialog.showModal();
      }),
  );
}
renderProjects("all");
document.querySelectorAll("[data-filter]").forEach((b) => {
  b.setAttribute("aria-pressed", b.classList.contains("active"));
  b.onclick = () => {
    document.querySelectorAll("[data-filter]").forEach((c) => {
      c.classList.toggle("active", c === b);
      c.setAttribute("aria-pressed", c === b);
    });
    renderProjects(b.dataset.filter);
  };
});
dialog.querySelector(".close").onclick = () => dialog.close();
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) dialog.close();
});
const menu = document.querySelector(".menu"),
  nav = document.querySelector("nav");
menu.onclick = () => {
  const state = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", state);
};
nav.querySelectorAll("a").forEach(
  (a) =>
    (a.onclick = () => {
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
    }),
);
const email = "alissoncarenhatto@gmail.com";
document.querySelector("#copy-email").onclick = async (e) => {
  try {
    await navigator.clipboard.writeText(email);
    e.target.textContent = t("E-mail copiado!", "Email copied!");
  } catch {
    e.target.textContent = email;
  }
};
const summary = t(
  "Desenvolvedor de Software Sênior com mais de 10 anos de experiência em aplicações web, mobile e backend, utilizando React, Angular, React Native, TypeScript, Node.js, PHP, C# e Java. Experiência em liderança técnica, arquitetura, code reviews, mentoria, bibliotecas compartilhadas, APIs, integração entre sistemas, CI/CD, Docker e AWS. Atuação com IA generativa, LLMs, agentes e automação de processos, colaborando com produto e desenvolvimento. Bacharel em Sistemas de Informação com MBA em Gestão de Projetos.",
  "Senior Software Engineer with over 10 years of experience building web, mobile and backend applications using React, Angular, React Native, TypeScript, Node.js, PHP, C# and Java. Experienced in technical leadership, architecture, code reviews, mentoring, shared libraries, APIs, system integration, CI/CD, Docker and AWS. Works with generative AI, LLMs, intelligent agents and process automation in collaboration with product and engineering teams. Holds a Bachelor’s degree in Information Systems and an MBA in Project Management.",
);
const education = t(
  [
    "MBA em Gestão de Projetos — Descomplica (2023)",
    "Bacharelado em Sistemas de Informação — Unipar (2017–2020)",
    "Técnico em Informática — Colégio Leonardo da Vinci (2012–2016)",
    "Curso de Inglês — FISK (2022–2024)",
    "Capacitação em Java e Angular — UniCISS (2014–2015)",
    "Aprender e Crescer — Sudotec (2013)",
  ],
  [
    "MBA in Project Management — Descomplica (2023)",
    "Bachelor’s Degree in Information Systems — Unipar (2017–2020)",
    "Technical Diploma in Information Technology — Colégio Leonardo da Vinci (2012–2016)",
    "English Language Course — FISK (2022–2024)",
    "Java and Angular Training — UniCISS (2014–2015)",
    "Aprender e Crescer Program — Sudotec (2013)",
  ],
);
document.querySelector("#print-cv").innerHTML =
  "<h1>Alisson Carenhatto</h1><p>" +
  t(
    "Desenvolvedor de Software Sênior | Liderança Técnica",
    "Senior Software Engineer | Technical Leadership",
  ) +
  "</p><p>" +
  t("Dois Vizinhos – PR, Brasil", "Dois Vizinhos – PR, Brazil") +
  " | " +
  email +
  " | linkedin.com/in/alissoncarenhatto</p><h2>" +
  t("Resumo profissional", "Professional summary") +
  "</h2><p>" +
  summary +
  "</p><h2>" +
  t("Experiência profissional", "Professional experience") +
  "</h2>" +
  jobs
    .map(
      (j) =>
        "<article><h3>" +
        j[2] +
        " — " +
        j[1] +
        "</h3><p>" +
        j[0] +
        "</p><ul>" +
        j[3].map((x) => "<li>" + x + "</li>").join("") +
        "</ul></article>",
    )
    .join("") +
  "<h2>" +
  t("Competências técnicas", "Technical skills") +
  "</h2>" +
  skills
    .map((s) => "<p><strong>" + s[1] + ":</strong> " + s[2].join(", ") + "</p>")
    .join("") +
  "<h2>" +
  t("Formação e cursos", "Education and training") +
  "</h2>" +
  education.map((x) => "<p>" + x + "</p>").join("") +
  "<h2>" +
  t("Idiomas", "Languages") +
  "</h2><p>" +
  t(
    "Português — Nativo | Inglês — Avançado",
    "Portuguese — Native | English — Advanced",
  ) +
  "</p>";

const rail = document.querySelector("#projects"),
  dots = document.querySelector("#slide-indicators"),
  prev = document.querySelector("#slide-prev"),
  next = document.querySelector("#slide-next");
function sliderPositions() {
  const max = Math.max(0, rail.scrollWidth - rail.clientWidth);
  return [
    ...new Set(
      [...rail.querySelectorAll(".project")].map((card) =>
        Math.round(Math.min(card.offsetLeft, max)),
      ),
    ),
  ];
}
function syncSlider() {
  const positions = sliderPositions(),
    max = Math.max(0, rail.scrollWidth - rail.clientWidth);
  prev.disabled = rail.scrollLeft < 5;
  next.disabled = rail.scrollLeft >= max - 5;
  dots.querySelectorAll("button").forEach((b, i) => {
    b.classList.toggle("active", Math.abs(positions[i] - rail.scrollLeft) < 35);
  });
}
function updateSlider(reset = true) {
  const positions = sliderPositions();
  dots.innerHTML = "";
  positions.forEach((pos, i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", t("Ir ao slide ", "Go to slide ") + (i + 1));
    b.onclick = () =>
      rail.scrollTo({
        left: pos,
        behavior: reduce.matches ? "instant" : "smooth",
      });
    dots.append(b);
  });
  if (reset) rail.scrollTo({ left: 0, behavior: "instant" });
  syncSlider();
}
function moveSlide(dir) {
  const card = rail.querySelector(".project");
  if (card)
    rail.scrollBy({
      left: dir * (card.getBoundingClientRect().width + 24),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
}
prev.onclick = () => moveSlide(-1);
next.onclick = () => moveSlide(1);
rail.addEventListener("scroll", syncSlider, { passive: true });
addEventListener("resize", () => updateSlider(false));
document
  .querySelectorAll("[data-filter]")
  .forEach((b) => b.addEventListener("click", updateSlider));
updateSlider();
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
if (!reduce.matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("revealed");
          observer.unobserve(e.target);
        }
      }),
    { threshold: 0.12 },
  );
  document
    .querySelectorAll(
      ".section-head,.about-main,.principles,.slider-shell,.repos,.job,.stack-card,.cv-card,.cv-download,.contact-panel",
    )
    .forEach((el, i) => {
      el.classList.add("reveal");
      el.style.setProperty("--delay", (i % 3) * 75 + "ms");
      observer.observe(el);
    });
}
const progress = document.querySelector(".scroll-progress");
const navLinks = [...nav.querySelectorAll("a")];
function onScroll() {
  const range = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform =
    "scaleX(" + (range > 0 ? scrollY / range : 0) + ")";
  let current = "";
  document.querySelectorAll("main section[id]").forEach((s) => {
    if (s.getBoundingClientRect().top <= innerHeight * 0.38) current = s.id;
  });
  navLinks.forEach((a) =>
    a.classList.toggle("current", a.hash === "#" + current),
  );
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

const waWidget = document.querySelector("#wa-widget");
if (waWidget) {
  const waSummary = waWidget.querySelector("summary");
  const closeWhatsApp = (focus = false) => {
    waWidget.open = false;
    if (focus) waSummary.focus();
  };
  waWidget
    .querySelector(".wa-close")
    .addEventListener("click", () => closeWhatsApp(true));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && waWidget.open) closeWhatsApp(true);
  });
  document.addEventListener("pointerdown", (e) => {
    if (waWidget.open && !waWidget.contains(e.target)) closeWhatsApp();
  });
}
