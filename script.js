/*
  ALansaryPro — JavaScript
  - Language switch (EN/AR): updates text via data-i18n keys, swaps dir + Bootstrap RTL/LTR CSS.
  - Dark/Light mode: toggles html[data-theme], persists in localStorage.
  - Scroll animations: IntersectionObserver adds .is-visible to [data-reveal].
  - Smooth UX: active nav highlighting and close mobile menu on click.
*/

const STORAGE_KEYS = {
  lang: "ALansarypro_lang",
  theme: "ALansarypro_theme",
};

// Bootstrap 5.3 CDN (LTR + RTL builds)
const BOOTSTRAP_CSS = {
  ltr: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css",
  rtl: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css",
};

// Translation dictionary (keep keys stable and update text via data-i18n in HTML)
const i18n = {
  en: {
    "nav.home": "Home",
    "nav.company": "Company",
    "nav.about": "About",
    "nav.overview": "Overview",
    "nav.history": "History",
    "nav.team": "Team",
    "nav.services": "Services",
    "nav.allServices": "All Services",
    "nav.projects": "Projects",
    "nav.caseStudies": "Case Studies",
    "nav.news": "News",
    "nav.careers": "Careers",
    "nav.contact": "Contact",
    "nav.media": "Media",
    "nav.videos": "Videos",
    "nav.gallery": "Gallery",
    "nav.products": "Products",
    "nav.theme": "Theme",
    "nav.quote": "Get a Quote",

    "page.backHome": "Back to Home",
    "breadcrumb.home": "Home",

    "home.videos.kicker": "ALansary Media",
    "home.videos.title": "ALansary videos",
    "home.videos.subtitle": "Safety, operations, and execution highlights.",
    "home.videos.cta": "View all videos",

    "home.gallery.kicker": "Gallery",
    "home.gallery.title": "Photo showcase",
    "home.gallery.subtitle": "Sites, equipment, and delivery moments.",
    "home.gallery.cta": "Open gallery",

    "home.products.kicker": "Products",
    "home.products.title": "ALansary products",
    "home.products.subtitle": "Catalog-ready cards with detail pages.",
    "home.products.cta": "Browse products",

    "hero.eyebrow": "Trusted ALansary Partner",
    "hero.title": "Engineering the Future of Industry",
    "hero.subtitle":
      "High-performance solutions for manufacturing, energy, and construction—delivered with safety, precision, and speed.",
    "hero.ctaPrimary": "Explore Projects",
    "hero.ctaSecondary": "Our Services",
    "hero.stat1": "Years Experience",
    "hero.stat2": "Projects Delivered",
    "hero.stat3": "Operational Support",
    "hero.panelTitle": "Operations Snapshot",
    "hero.kpi1.title": "Quality Assurance",
    "hero.kpi1.sub": "ISO-driven processes & inspections",
    "hero.kpi2.title": "Efficiency at Scale",
    "hero.kpi2.sub": "Lean delivery with measurable KPIs",
    "hero.kpi3.title": "Safety First",
    "hero.kpi3.sub": "Compliance, training, and audits",
    "hero.badgeTitle": "Need a custom ALansary plan?",
    "hero.badgeSub": "We respond within one business day.",
    "hero.badgeCta": "Contact Sales",
    "hero.scroll": "Scroll",

    "about.kicker": "About Us",
    "about.title": "ALansary expertise with a modern edge",
    "about.body":
      "We help organizations modernize ALansary operations—engineering, maintenance, and execution with strict safety and performance standards.",
    "about.f1.title": "Certified Quality",
    "about.f1.body": "Documented processes and compliance-ready deliverables.",
    "about.f2.title": "Expert Team",
    "about.f2.body": "Engineers, site managers, and safety specialists.",
    "about.p1": "Risk-managed delivery",
    "about.p2": "Transparent reporting",
    "about.p3": "On-time milestones",
    "about.badge.title": "Multi-site operations",
    "about.badge.sub": "Serving clients across the region",

    "vm.visionTitle": "Vision",
    "vm.visionBody": "To be the most reliable ALansary partner—driving safe, efficient, and sustainable operations.",
    "vm.missionTitle": "Mission",
    "vm.missionBody":
      "Deliver engineering and execution excellence with measurable outcomes, strong governance, and client trust.",

    "team.kicker": "Leadership",
    "team.title": "Meet the team",
    "team.cta": "Work with us",
    "team.m1.name": "Omar Hassan",
    "team.m1.role": "Chief Executive Officer",
    "team.m2.name": "Sara Khaled",
    "team.m2.role": "Operations Director",
    "team.m3.name": "Youssef Adel",
    "team.m3.role": "Head of Engineering",

    "services.kicker": "Services",
    "services.title": "Solutions built for real-world operations",
    "services.subtitle": "From engineering to execution, we deliver ALansary services with premium quality, safety, and governance.",
    "services.s1.title": "ALansary Engineering",
    "services.s1.body": "Design, optimization, and technical documentation for complex systems.",
    "services.s2.title": "Maintenance & Reliability",
    "services.s2.body": "Preventive programs, inspections, and rapid-response troubleshooting.",
    "services.s3.title": "Energy & Utilities",
    "services.s3.body": "Power systems, efficiency upgrades, and compliance-focused execution.",
    "services.s4.title": "Construction Support",
    "services.s4.body": "Site supervision, planning, HSE systems, and quality control.",
    "services.s5.title": "Safety & Compliance",
    "services.s5.body": "Audits, training, and governance aligned with international standards.",
    "services.s6.title": "Performance Analytics",
    "services.s6.body": "Dashboards, KPIs, and insights to reduce downtime and cost.",

    "projects.kicker": "Projects",
    "projects.title": "Selected work",
    "projects.subtitle": "A portfolio of ALansary delivery across sectors.",
    "projects.cta": "Request case study",
    "projects.p1.tag": "Manufacturing",
    "projects.p1.title": "Plant reliability upgrade",
    "projects.p2.tag": "Energy",
    "projects.p2.title": "Substation modernization",
    "projects.p3.tag": "Construction",
    "projects.p3.title": "ALansary facility build-out",
    "projects.p4.tag": "Logistics",
    "projects.p4.title": "Warehouse automation support",
    "projects.p5.tag": "Oil & Gas",
    "projects.p5.title": "Turnaround planning",
    "projects.p6.tag": "Utilities",
    "projects.p6.title": "Asset integrity program",

    "testimonials.kicker": "Testimonials",
    "testimonials.title": "Trusted by operations leaders",
    "testimonials.subtitle": "Premium delivery is measured by outcomes, not promises.",
    "testimonials.t1.body":
      "“Clear planning, strong safety culture, and excellent coordination. They delivered on time with zero surprises.”",
    "testimonials.t1.name": "Maintenance Manager",
    "testimonials.t1.company": "Regional Manufacturing",
    "testimonials.t2.body":
      "“Professional reporting and measurable KPIs. Our downtime dropped significantly after their reliability program.”",
    "testimonials.t2.name": "Operations Director",
    "testimonials.t2.company": "Energy & Utilities",
    "testimonials.t3.body": "“Strong site supervision with a premium finish. Communication was fast and decisions were documented.”",
    "testimonials.t3.name": "Project Lead",
    "testimonials.t3.company": "ALansary Construction",

    "contact.kicker": "Contact",
    "contact.title": "Let’s build something reliable",
    "contact.subtitle": "Send us a message. We’ll reply within one business day with next steps.",
    "contact.form.name": "Name",
    "contact.form.email": "Email",
    "contact.form.message": "Message",
    "contact.form.send": "Send Message",
    "contact.form.privacy": "We respect your privacy.",
    "contact.form.nameErr": "Please enter your name.",
    "contact.form.emailErr": "Please enter a valid email.",
    "contact.form.msgErr": "Please write a short message.",
    "contact.info.phoneTitle": "Phone",
    "contact.info.emailTitle": "Email",
    "contact.info.addressTitle": "Address",
    "contact.info.addressBody": "New Cairo, Cairo Governorate, Egypt",

    "footer.blurb": "Premium ALansary services with modern execution, transparent reporting, and safety-first governance.",
    "footer.links": "Links",
    "footer.services": "Services",
    "footer.newsletter": "Newsletter",
    "footer.newsletterBody": "Monthly insights—no spam.",
    "footer.subscribe": "Subscribe",
    "footer.rights": "All rights reserved to alansary.",
    "footer.made": "Designed by alansary.",

    "toast.sent": "Message sent! We’ll contact you soon.",
  },

  ar: {
    "nav.home": "الرئيسية",
    "nav.company": "الشركة",
    "nav.about": "من نحن",
    "nav.overview": "نظرة عامة",
    "nav.history": "تاريخنا",
    "nav.team": "فريق العمل",
    "nav.services": "الخدمات",
    "nav.allServices": "كل الخدمات",
    "nav.projects": "المشاريع",
    "nav.caseStudies": "دراسات حالة",
    "nav.news": "الأخبار",
    "nav.careers": "الوظائف",
    "nav.contact": "تواصل معنا",
    "nav.media": "الوسائط",
    "nav.videos": "فيديوهات",
    "nav.gallery": "معرض الصور",
    "nav.products": "المنتجات",
    "nav.theme": "المظهر",
    "nav.quote": "اطلب عرض سعر",

    "page.backHome": "العودة للرئيسية",
    "breadcrumb.home": "الرئيسية",

    "home.videos.kicker": "وسائط صناعية",
    "home.videos.title": "فيديوهات صناعية",
    "home.videos.subtitle": "السلامة والتشغيل ولمحات من التنفيذ.",
    "home.videos.cta": "عرض كل الفيديوهات",

    "home.gallery.kicker": "المعرض",
    "home.gallery.title": "عرض الصور",
    "home.gallery.subtitle": "المواقع والمعدات ولحظات التسليم.",
    "home.gallery.cta": "فتح المعرض",

    "home.products.kicker": "المنتجات",
    "home.products.title": "منتجات صناعية",
    "home.products.subtitle": "كتالوج احترافي بصفحات تفاصيل لكل منتج.",
    "home.products.cta": "تصفح المنتجات",

    "hero.eyebrow": "شريك صناعي موثوق",
    "hero.title": "نُهندِس مستقبل الصناعة",
    "hero.subtitle": "حلول عالية الأداء للتصنيع والطاقة والإنشاءات—بأمان ودقة وسرعة تنفيذ.",
    "hero.ctaPrimary": "استعرض المشاريع",
    "hero.ctaSecondary": "خدماتنا",
    "hero.stat1": "سنوات خبرة",
    "hero.stat2": "مشروع تم تسليمه",
    "hero.stat3": "دعم على مدار الساعة",
    "hero.panelTitle": "ملخص العمليات",
    "hero.kpi1.title": "ضمان الجودة",
    "hero.kpi1.sub": "عمليات وفحوصات وفق معايير ISO",
    "hero.kpi2.title": "كفاءة على نطاق واسع",
    "hero.kpi2.sub": "تنفيذ رشيق مع مؤشرات أداء واضحة",
    "hero.kpi3.title": "السلامة أولاً",
    "hero.kpi3.sub": "التزام، تدريب، وتدقيقات",
    "hero.badgeTitle": "هل تحتاج خطة صناعية مخصصة؟",
    "hero.badgeSub": "نرد خلال يوم عمل واحد.",
    "hero.badgeCta": "تواصل مع المبيعات",
    "hero.scroll": "مرّر للأسفل",

    "about.kicker": "من نحن",
    "about.title": "خبرة صناعية بروح عصرية",
    "about.body": "نساعد المؤسسات على تطوير عملياتها الصناعية—هندسة وصيانة وتنفيذ وفق أعلى معايير السلامة والأداء.",
    "about.f1.title": "جودة معتمدة",
    "about.f1.body": "إجراءات موثقة وتسليمات جاهزة للامتثال.",
    "about.f2.title": "فريق متخصص",
    "about.f2.body": "مهندسون ومديرو مواقع ومتخصصو سلامة.",
    "about.p1": "تنفيذ بإدارة مخاطر",
    "about.p2": "تقارير شفافة",
    "about.p3": "التزام بالمواعيد",
    "about.badge.title": "عمليات متعددة المواقع",
    "about.badge.sub": "خدمة العملاء في أنحاء المنطقة",

    "vm.visionTitle": "الرؤية",
    "vm.visionBody": "أن نكون الشريك الصناعي الأكثر موثوقية—لتحسين السلامة والكفاءة والاستدامة.",
    "vm.missionTitle": "الرسالة",
    "vm.missionBody": "تقديم تميز هندسي وتنفيذي بنتائج قابلة للقياس وحوكمة قوية وثقة العميل.",

    "team.kicker": "الإدارة",
    "team.title": "تعرف على الفريق",
    "team.cta": "اعمل معنا",
    "team.m1.name": "عمر حسن",
    "team.m1.role": "المدير التنفيذي",
    "team.m2.name": "سارة خالد",
    "team.m2.role": "مديرة العمليات",
    "team.m3.name": "يوسف عادل",
    "team.m3.role": "رئيس الهندسة",

    "services.kicker": "الخدمات",
    "services.title": "حلول تناسب واقع التشغيل",
    "services.subtitle": "من الهندسة إلى التنفيذ، نقدم خدمات صناعية بجودة ممتازة وسلامة وحوكمة.",
    "services.s1.title": "الهندسة الصناعية",
    "services.s1.body": "تصميم وتحسين وتوثيق فني للأنظمة المعقدة.",
    "services.s2.title": "الصيانة والاعتمادية",
    "services.s2.body": "برامج وقائية وفحوصات واستجابة سريعة للأعطال.",
    "services.s3.title": "الطاقة والمرافق",
    "services.s3.body": "أنظمة كهرباء وتحسين كفاءة وتنفيذ يركز على الامتثال.",
    "services.s4.title": "دعم الإنشاءات",
    "services.s4.body": "إشراف مواقع وتخطيط وأنظمة سلامة وجودة.",
    "services.s5.title": "السلامة والامتثال",
    "services.s5.body": "تدقيقات وتدريب وحوكمة وفق معايير دولية.",
    "services.s6.title": "تحليلات الأداء",
    "services.s6.body": "لوحات مؤشرات وKPIs ورؤى لتقليل التوقف والتكلفة.",

    "projects.kicker": "المشاريع",
    "projects.title": "أعمال مختارة",
    "projects.subtitle": "نماذج من تنفيذ صناعي عبر قطاعات متعددة.",
    "projects.cta": "اطلب دراسة حالة",
    "projects.p1.tag": "التصنيع",
    "projects.p1.title": "ترقية اعتمادية المصنع",
    "projects.p2.tag": "الطاقة",
    "projects.p2.title": "تحديث محطة محولات",
    "projects.p3.tag": "الإنشاءات",
    "projects.p3.title": "تجهيز منشأة صناعية",
    "projects.p4.tag": "اللوجستيات",
    "projects.p4.title": "دعم أتمتة المخازن",
    "projects.p5.tag": "النفط والغاز",
    "projects.p5.title": "تخطيط الصيانة الشاملة",
    "projects.p6.tag": "المرافق",
    "projects.p6.title": "برنامج سلامة الأصول",

    "testimonials.kicker": "آراء العملاء",
    "testimonials.title": "ثقة قادة التشغيل",
    "testimonials.subtitle": "الجودة الممتازة تُقاس بالنتائج.",
    "testimonials.t1.body": "“تخطيط واضح وثقافة سلامة قوية وتنسيق ممتاز. تم التسليم في الوقت بدون مفاجآت.”",
    "testimonials.t1.name": "مدير الصيانة",
    "testimonials.t1.company": "شركة تصنيع إقليمية",
    "testimonials.t2.body": "“تقارير احترافية ومؤشرات أداء قابلة للقياس. انخفضت فترات التوقف بعد برنامج الاعتمادية.”",
    "testimonials.t2.name": "مدير العمليات",
    "testimonials.t2.company": "قطاع الطاقة والمرافق",
    "testimonials.t3.body": "“إشراف قوي على الموقع مع جودة نهائية ممتازة. تواصل سريع وتوثيق للقرارات.”",
    "testimonials.t3.name": "قائد المشروع",
    "testimonials.t3.company": "إنشاءات صناعية",

    "contact.kicker": "تواصل معنا",
    "contact.title": "لنُنفّذ مشروعاً يعتمد عليه",
    "contact.subtitle": "أرسل رسالة وسنرد خلال يوم عمل واحد بخطوات واضحة.",
    "contact.form.name": "الاسم",
    "contact.form.email": "البريد الإلكتروني",
    "contact.form.message": "الرسالة",
    "contact.form.send": "إرسال الرسالة",
    "contact.form.privacy": "نحترم خصوصيتك.",
    "contact.form.nameErr": "من فضلك أدخل اسمك.",
    "contact.form.emailErr": "من فضلك أدخل بريدًا صحيحًا.",
    "contact.form.msgErr": "من فضلك اكتب رسالة قصيرة.",
    "contact.info.phoneTitle": "الهاتف",
    "contact.info.emailTitle": "البريد",
    "contact.info.addressTitle": "العنوان",
    "contact.info.addressBody": "القاهرة الجديدة، محافظة القاهرة، مصر",

    "footer.blurb": "خدمات صناعية ممتازة بتنفيذ عصري وتقارير شفافة وحوكمة تضع السلامة أولاً.",
    "footer.links": "روابط",
    "footer.services": "خدمات",
    "footer.newsletter": "النشرة البريدية",
    "footer.newsletterBody": "رؤى شهرية—بدون إزعاج.",
    "footer.subscribe": "اشترك",
    "footer.rights": "جميع الحقوق محفوظة لنورهان عبدالحليم.",
    "footer.made": "تصميم نورهان عبدالحليم.",

    "toast.sent": "تم إرسال الرسالة! سنتواصل معك قريبًا.",
  },
};

function getStored(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ?? fallback;
  } catch {
    return fallback;
  }
}

function setStored(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // ignore (e.g., privacy mode)
  }
}

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function setBootstrapDirection(dir) {
  const link = document.getElementById("bootstrapCss");
  if (!link) return;
  link.href = dir === "rtl" ? BOOTSTRAP_CSS.rtl : BOOTSTRAP_CSS.ltr;
}

function applyLanguage(lang) {
  const isArabic = lang === "ar";
  const dir = isArabic ? "rtl" : "ltr";

  // Important: set <html lang/dir> so Bootstrap & browser layout behave correctly
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;

  // Swap Bootstrap RTL/LTR build to ensure proper component alignment
  setBootstrapDirection(dir);

  // Update all translatable elements
  const dict = i18n[lang] || i18n.en;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = dict[key];
    if (typeof value === "string") el.textContent = value;
  });

  // Language button shows what you can switch to (EN/AR)
  const langBtnText = document.getElementById("langBtnText");
  if (langBtnText) langBtnText.textContent = isArabic ? "EN" : "AR";

  // Adjust document title (optional polish)
  document.title = isArabic ? "ALansaryPro | حلول صناعية" : "ALansaryPro | ALansary Solutions";

  setStored(STORAGE_KEYS.lang, lang);
}

function applyTheme(theme) {
  const t = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", t);

  // Toggle icon to match target state
  const icon = document.getElementById("themeIcon");
  if (icon) {
    icon.className = t === "dark" ? "bi bi-sun" : "bi bi-moon-stars";
  }

  setStored(STORAGE_KEYS.theme, t);
}

function setupRevealAnimations() {
  const els = Array.from(document.querySelectorAll("[data-reveal]"));
  if (!("IntersectionObserver" in window) || els.length === 0) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  els.forEach((el) => io.observe(el));
}

function setupTilt3D() {
  // Lightweight 3D tilt for premium feel (disabled for reduced-motion users and touch devices)
  if (prefersReducedMotion()) return;
  const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
  if (isTouch) return;

  const cards = Array.from(document.querySelectorAll("[data-tilt]"));
  if (cards.length === 0) return;

  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

  cards.forEach((card) => {
    const strength = Number(card.getAttribute("data-tilt")) || 10;

    const onMove = (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = clamp((0.5 - py) * strength, -strength, strength);
      const ry = clamp((px - 0.5) * strength, -strength, strength);
      card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
    };

    const onLeave = () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0px)";
    };

    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseleave", onLeave);
  });
}

function setupGalleryLightbox() {
  // Uses Bootstrap modal. Any element with data-gallery-src opens the modal.
  const modalEl = document.getElementById("galleryModal");
  const imgEl = document.getElementById("galleryModalImg");
  if (!modalEl || !imgEl) return;
  if (!window.bootstrap?.Modal) return;

  const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
  document.addEventListener("click", (e) => {
    const tile = e.target.closest("[data-gallery-src]");
    if (!tile) return;
    const src = tile.getAttribute("data-gallery-src");
    const alt = tile.getAttribute("data-gallery-alt") || "Gallery image";
    imgEl.src = src;
    imgEl.alt = alt;
    modal.show();
  });
}

function setupActiveNav() {
  const allNavLinks = Array.from(document.querySelectorAll(".navbar a.nav-link"));
  if (allNavLinks.length === 0) return;

  const isIndexLike =
    location.pathname.endsWith("/") ||
    location.pathname.toLowerCase().endsWith("/index.html") ||
    location.pathname.toLowerCase().endsWith("\\index.html") ||
    location.pathname.toLowerCase().endsWith("index.html");

  // 1) Single-page behavior (hash sections)
  const hashLinks = allNavLinks.filter((a) => (a.getAttribute("href") || "").startsWith("#"));
  const sections = hashLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  const setActiveHash = () => {
    if (!isIndexLike || sections.length === 0) return;
    const y = window.scrollY + 110;
    let activeId = sections[0]?.id;
    for (const s of sections) if (s.offsetTop <= y) activeId = s.id;
    hashLinks.forEach((a) => {
      const id = (a.getAttribute("href") || "").slice(1);
      a.classList.toggle("active", id === activeId);
    });
  };

  // 2) Multi-page behavior (match by pathname, supports file://)
  const setActivePath = () => {
    const current = decodeURIComponent(location.pathname).toLowerCase();
    allNavLinks.forEach((a) => {
      const href = (a.getAttribute("href") || "").trim();
      if (!href || href.startsWith("#") || href.startsWith("http")) return;

      // Normalize relative href into a comparable pathname
      const url = new URL(href, location.href);
      const target = decodeURIComponent(url.pathname).toLowerCase();
      a.classList.toggle("active", current.endsWith(target));
    });
  };

  window.addEventListener("scroll", setActiveHash, { passive: true });
  setActiveHash();
  setActivePath();
}

function setupMobileNavClose() {
  const nav = document.getElementById("mainNav");
  if (!nav) return;
  nav.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;

    // Collapse on small screens after click for clean UX
    if (window.bootstrap?.Collapse) {
      const bsCollapse = bootstrap.Collapse.getInstance(nav) || new bootstrap.Collapse(nav, { toggle: false });
      if (window.innerWidth < 992) bsCollapse.hide();
    }
  });
}

function setupContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    e.stopPropagation();

    // Basic HTML validation without backend
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    form.classList.add("was-validated");
    form.reset();

    const toastEl = document.getElementById("liveToast");
    if (toastEl && window.bootstrap?.Toast) {
      const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 3000 });
      toast.show();
    }
  });
}

function setupImageFallback() {
  // If remote images fail (offline/blocked/404), replace with an embedded SVG placeholder.
  const makePlaceholder = (label = "ALansaryPro") => {
    const safe = String(label).replace(/[<>]/g, "");
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="720">
        <defs>
          <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stop-color="#0a1530"/>
            <stop offset="1" stop-color="#0b1220"/>
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#g)"/>
        <circle cx="260" cy="220" r="180" fill="rgba(255,138,31,0.18)"/>
        <circle cx="920" cy="480" r="240" fill="rgba(29,78,216,0.18)"/>
        <text x="60" y="640" fill="rgba(255,255,255,0.86)" font-size="44" font-family="Arial, sans-serif">${safe}</text>
        <text x="60" y="690" fill="rgba(255,255,255,0.55)" font-size="22" font-family="Arial, sans-serif">Image unavailable</text>
      </svg>
    `.trim();
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  };

  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener(
      "error",
      () => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = "1";
        img.src = makePlaceholder(img.alt || "alansary");
      },
      { once: true }
    );
  });
}

function setupVideoModal() {
  // Opens a YouTube embed in a modal when online; otherwise alerts gracefully.
  const modalEl = document.getElementById("videoModal");
  const frame = document.getElementById("videoModalFrame");
  if (!modalEl || !frame) return;
  if (!window.bootstrap?.Modal) return;

  const modal = bootstrap.Modal.getOrCreateInstance(modalEl);

  const open = (url, title) => {
    if (!navigator.onLine) {
      alert("You appear to be offline. Please connect to the internet to play videos.");
      return;
    }
    frame.src = url;
    frame.title = title || "Video";
    modal.show();
  };

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-video-url]");
    if (!btn) return;
    open(btn.getAttribute("data-video-url"), btn.getAttribute("data-video-title"));
  });

  modalEl.addEventListener("hidden.bs.modal", () => {
    // Stop playback when closing
    frame.src = "";
  });
}

// Init
document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Apply persisted preferences
  const storedLang = getStored(STORAGE_KEYS.lang, "en");
  const storedTheme = getStored(STORAGE_KEYS.theme, "light");
  applyTheme(storedTheme);
  applyLanguage(storedLang === "ar" ? "ar" : "en");

  // Bind toggles
  const langBtn = document.getElementById("langBtn");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      const current = getStored(STORAGE_KEYS.lang, "en");
      applyLanguage(current === "ar" ? "en" : "ar");
    });
  }

  const themeBtn = document.getElementById("themeBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = getStored(STORAGE_KEYS.theme, "light");
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  // UX features
  setupRevealAnimations();
  setupActiveNav();
  setupMobileNavClose();
  setupContactForm();
  setupTilt3D();
  setupGalleryLightbox();
  setupImageFallback();
  setupVideoModal();
});

