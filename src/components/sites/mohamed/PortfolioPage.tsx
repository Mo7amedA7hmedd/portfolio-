"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Code2,
  Database,
  Cpu,
  GraduationCap,
  Mail,
  Phone,
  CheckCircle2,
  Sun,
  Moon,
  Languages,
  Maximize2,
  X,
} from "lucide-react";
import { SignalRainCanvas } from "./SignalRainCanvas";
import { LiveClock } from "./LiveClock";
import { AnimatedCounter } from "./AnimatedCounter";
import { CapabilityVisual } from "./CapabilityVisuals";
import { ScrollReveal } from "./ScrollReveal";
import { Preloader } from "./Preloader";

type Lang = "en" | "ar";
type Theme = "light" | "dark";
type NavSection = "home" | "about" | "work" | "journey" | "contact";

const PROJECT_MEDIA = [
  {
    src: "/portfolio-/images/projects/smart-spot.jpg",
    url: "smartspot.app / student-marketplace",
    liveUrl: null as string | null,
  },
  {
    src: "/portfolio-/images/projects/eduvera.png",
    url: "eduvera.io / unified-academy-portal",
    liveUrl: null as string | null,
  },
  {
    src: "/portfolio-/images/projects/studenthub.png",
    url: "mo7ameda7hmedd.github.io/Student-Hup",
    liveUrl: "https://mo7ameda7hmedd.github.io/Student-Hup/" as string | null,
  },
  {
    src: "/portfolio-/images/projects/routery.jpg",
    url: "localhost:5173 / routery-dashboard",
    liveUrl: null as string | null,
  },
] as const;

const CERTIFICATES = [
  {
    title: "iSchool — Certificate of Completion",
    issuer: "iSchool · 14 Nov 2026",
    src: "/portfolio-/images/certificates/ischool-completion.jpg",
  },
  {
    title: "iSchool — Sense & Automate",
    issuer: "iSchool · 14 Sep 2026",
    src: "/portfolio-/images/certificates/ischool-sense-automate.jpg",
  },
  {
    title: "Build with AI: Masr Edition",
    issuer: "Google for Developers & ITI · 2026",
    src: "/portfolio-/images/certificates/build-with-ai-masr.jpg",
  },
  {
    title: "Build with AI — GDG OnCampus",
    issuer: "Google Developer Groups AOU · 2026",
    src: "/portfolio-/images/certificates/build-with-ai-gdg.jpg",
  },
] as const;

const CONTENT = {
  en: {
    brand: "MOHAMED AHMED SHAWKY",
    letsTalk: "Let's Talk",
    roles: [
      "Computer Science Junior",
      "Aspiring Software Engineer",
      "STEM & Coding Instructor",
    ],
    firstName: "MOHAMED",
    lastName: "AHMED SHAWKY",
    heroSub:
      "Building practical backend systems with C#, .NET, and Python — and teaching coding fundamentals at iSchool.",
    exploreWork: "Explore Work",
    contactMe: "Contact Me",
    aboutLabel: "[ 01 — ABOUT ]",
    profileLabel: "Profile",
    aboutTitle: "CS Junior. .NET & Python Builder. STEM Instructor.",
    aboutBio:
      "I'm a Computer Science Junior at the Arab Open University (AOU) with a strong foundation in Software Engineering and backend development. Alongside my studies, I work as an Offline STEM & Programming Instructor at iSchool, helping students master algorithmic thinking and real-world coding.",
    stats: [
      { value: 4, suffix: "", label: "Shipped Projects" },
      { value: 10, suffix: "+", label: "Core Techs" },
      { value: 2026, suffix: "", label: "Portfolio" },
    ],
    expLabel: "[ 02 — EXPERTISE ]",
    capLabel: "Capabilities",
    capTitle: "Core capabilities.",
    capabilities: [
      {
        id: "01",
        title: "Backend & .NET",
        desc: "Building structured APIs and business logic with C#, OOP, LINQ, EF Core, and ASP.NET Core.",
      },
      {
        id: "02",
        title: "Databases & Cloud",
        desc: "Designing relational schemas in Microsoft SQL Server and real-time apps with Firebase.",
      },
      {
        id: "03",
        title: "Python & Data",
        desc: "Applying Python OOP for data preparation, analytics, and TF-IDF recommendation engines.",
      },
      {
        id: "04",
        title: "Teaching & Mentorship",
        desc: "Simplifying STEM and programming fundamentals for students through hands-on workshops at iSchool.",
      },
    ],
    rainTag: "SOFTWARE ENGINEERING × EDUCATION",
    rainTitle: "From Logic to Real Systems",
    rainSub:
      "Applying foundational software engineering, clean architecture, and practical problem-solving to build reliable applications.",
    workLabel: "[ 03 — SELECTED WORK ]",
    workTitle: "Real problems. Practical systems.",
    workSub:
      "Full-stack platforms, academy management systems, and interactive web applications built with .NET, React, Angular, and Python.",
    problemLabel: "The Problem",
    solutionLabel: "The Solution",
    zoomHint: "Click to expand preview",
    projects: [
      {
        num: "01",
        name: "Smart Spot",
        badge: "GRADUATION PROJECT · COMPLETED",
        category: "Student Housing & Academic Marketplace",
        problem:
          "University students struggle to find verified housing and affordable academic tools in one trusted place.",
        solution:
          "Built a full-stack marketplace with Angular 19, ASP.NET Core 9, SQL Server, and a Python TF-IDF AI recommendation engine with C# fallback.",
        stack: ["Angular 19", "ASP.NET Core 9", "SQL Server", "Python TF-IDF", "EF Core 9"],
      },
      {
        num: "02",
        name: "Eduvera",
        badge: "Full-Stack Platform",
        category: "Unified Academy Management System",
        problem:
          "Educational centers often rely on fragmented tools for administration, student tracking, and public enrollment.",
        solution:
          "Developed the backend of a unified 3-portal system (Admin/Teachers, Student Portal, and Public Site) using .NET 9 Onion Architecture, SignalR, and SQL Server.",
        stack: [".NET 9", "Onion Architecture", "React 19", "SignalR", "SQL Server"],
      },
      {
        num: "03",
        name: "StudentHub",
        badge: "Static Web App",
        category: "Interactive Student Guide",
        problem:
          "University students need fast, organized access to academic guides, GPA tools, and study resources in one place.",
        solution:
          "Created a responsive bilingual web app featuring dark/light themes, instant live search, and one-click PDF export.",
        stack: ["HTML5", "CSS3", "JavaScript", "html2canvas", "jsPDF"],
      },
      {
        num: "04",
        name: "Routery",
        badge: "Network Security System",
        category: "Local Smart Wi-Fi Management & Protection",
        problem:
          "Home routers lack per-device data tracking, mobile speed limits (QoS), daily/monthly quotas, flexible site blocking, and show modern phones as random MAC addresses with no names.",
        solution:
          "Built a 4-layer local Windows system: a bilingual React dashboard with privacy masking, a Node.js + SQLite + Socket.IO server with rules engine and parental timers, an isolated Windows Service secured with JWT, and a Python Scapy agent enforcing blocking, Token Bucket throttling, and DNS / TLS SNI filtering.",
        stack: ["React + TS", "Node.js", "SQLite", "Socket.IO", "Python Scapy", "Windows Service"],
      },
    ],
    stackLabel: "[ 04 — STACK & FLOW ]",
    multiLabel: "Multidisciplinary",
    disciplines: [
      {
        step: "01 / 04",
        title: "C# & .NET Ecosystem",
        summary: "Structuring maintainable backends with Onion Architecture and clean APIs.",
        tags: ["C#", "OOP", "LINQ", "EF Core", "ASP.NET Core Web API"],
      },
      {
        step: "02 / 04",
        title: "Web & Frontend",
        summary: "Connecting responsive interfaces to live servers with SignalR and REST.",
        tags: ["HTML5", "CSS3", "JavaScript", "React 19", "Angular 19"],
      },
      {
        step: "03 / 04",
        title: "Databases & Cloud",
        summary: "Modeling relational data, optimizing queries, and securing auth flows.",
        tags: ["SQL Server", "Firebase Firestore", "Firebase Auth", "RESTful APIs"],
      },
      {
        step: "04 / 04",
        title: "Tools & Foundations",
        summary: "Applying core CS theory, Git workflows, and data analysis in practice.",
        tags: ["Git", "GitHub", "Software Engineering", "Data Analysis", "Python"],
      },
    ],
    journeyLabel: "[ 05 — JOURNEY ]",
    journeySub: "Experience & Education",
    journeyTitle: "A path across code & teaching.",
    journey: [
      {
        tag: "2026",
        role: "Offline STEM & Programming Instructor",
        org: "iSchool · Cairo, Egypt (May – November 2026)",
        detail:
          "Taught coding fundamentals, algorithmic problem-solving, and logic building through interactive offline workshops.",
      },
      {
        tag: "2026",
        role: "B.Sc. in Computer Science (Junior)",
        org: "Arab Open University (AOU)",
        detail:
          "Completed OOP, Software Engineering, Data Analysis, Computer Architecture, and Computer Graphics.",
      },
      {
        tag: "2025",
        role: "Cashier",
        org: "Jan – Apr 2025 (4 Months)",
        detail:
          "Handled daily customer transactions, point-of-sale operations, and cash reconciliation with accuracy.",
      },
      {
        tag: "TRAIN",
        role: "Comprehensive .NET Web Development Track",
        org: "Route IT Training Center · Cairo (Feb – Oct 2025 · 8 Months)",
        detail:
          "Hands-on training in C# Fundamentals, Advanced C#, SQL Server, LINQ, EF Core, and ASP.NET Core Web APIs.",
      },
    ],
    milestonesTitle: "Selected Milestones",
    milestones: [
      {
        num: "01",
        title: "InnovateX Student Club (AOU)",
        period: "2025 – PRESENT",
        desc: "Student Community Member — engaging in peer-support events and computer science activities.",
      },
      {
        num: "02",
        title: "Microsoft Student Club",
        period: "2025 – PRESENT",
        desc: "Student Member — participating in technical sessions, Microsoft ecosystem workshops, and developer community events.",
      },
      {
        num: "03",
        title: "Build with AI: Masr Edition",
        period: "2026",
        desc: "Workshop Participant — exploring emerging AI technologies and practical configurations.",
      },
    ],
    contactLabel: "[ 06 — CONTACT ]",
    getInTouch: "Get In Touch",
    contactTitle: "Have a system in mind?",
    contactSub:
      "Send a brief or reach out directly for software engineering opportunities, .NET/web projects, or STEM instruction.",
    formName: "Your Name",
    formEmail: "Email Address",
    formType: "Project Type",
    formMsg: "Tell Me About It",
    formSend: "Send The Brief",
    formSuccess:
      "Thanks! Your brief has been recorded. You can also reach me directly via email or phone.",
    directContact: "Direct Contact",
    backToTop: "BACK TO TOP ↑",
    nav: { home: "Home", about: "About", work: "Work", journey: "Journey", contact: "Contact" },
  },
  ar: {
    brand: "محمد أحمد شوقي",
    letsTalk: "تواصل معي",
    roles: [
      "طالب علوم حاسب (Junior)",
      "مهندس برمجيات طموح",
      "مدرب برمجة و STEM",
    ],
    firstName: "محمد",
    lastName: "أحمد شوقي",
    heroSub:
      "أبني أنظمة باك إند عملية باستخدام C# و .NET و Python — وأدرّس أساسيات البرمجة في iSchool.",
    exploreWork: "تصفح الأعمال",
    contactMe: "تواصل معي",
    aboutLabel: "[ 01 — نبذة عني ]",
    profileLabel: "الملف الشخصي",
    aboutTitle: "طالب علوم حاسب. مطور .NET و Python. مدرب STEM.",
    aboutBio:
      "طالب في كلية علوم الحاسب بالجامعة العربية المفتوحة (AOU) ولدي أساس قوي في هندسة البرمجيات وتطوير الباك إند. أعمل كمدرب برمجة و STEM في iSchool لمساعدة الطلاب على إتقان التفكير الخوارزمي والبرمجة العملية.",
    stats: [
      { value: 4, suffix: "", label: "مشاريع مكتملة" },
      { value: 10, suffix: "+", label: "تقنيات أساسية" },
      { value: 2026, suffix: "", label: "بورتفوليو" },
    ],
    expLabel: "[ 02 — الخبرات ]",
    capLabel: "القدرات",
    capTitle: "المهارات الأساسية.",
    capabilities: [
      {
        id: "01",
        title: "الباك إند و .NET",
        desc: "بناء واجهات برمجية ومنطق أعمال منظم باستخدام C# و OOP و LINQ و EF Core و ASP.NET Core.",
      },
      {
        id: "02",
        title: "قواعد البيانات والسحابة",
        desc: "تصميم قواعد البيانات العلائقية في SQL Server وبناء تطبيقات لحظية باستخدام Firebase.",
      },
      {
        id: "03",
        title: "Python والبيانات",
        desc: "تطبيق Python OOP لتحضير البيانات والتحليلات وبناء محركات التوصية (TF-IDF).",
      },
      {
        id: "04",
        title: "التدريس والإرشاد",
        desc: "تبسيط مفاهيم الـ STEM والبرمجة للطلاب من خلال ورش عمل تطبيقية في iSchool.",
      },
    ],
    rainTag: "هندسة البرمجيات × التعليم",
    rainTitle: "من المنطق إلى أنظمة حقيقية",
    rainSub:
      "تطبيق أساسيات هندسة البرمجيات والمعمارية النظيفة وحل المشكلات لبناء تطبيقات موثوقة.",
    workLabel: "[ 03 — مختارات الأعمال ]",
    workTitle: "مشاكل حقيقية. أنظمة عملية.",
    workSub:
      "منصات متكاملة، أنظمة إدارة أكاديميات، وتطبيقات ويب تفاعلية مبنية بـ .NET و React و Angular و Python.",
    problemLabel: "المشكلة",
    solutionLabel: "الحل",
    zoomHint: "اضغط لتكبير المعاينة",
    projects: [
      {
        num: "01",
        name: "Smart Spot",
        badge: "مشروع التخرج · مكتمل",
        category: "منصة سكن الطلاب والأدوات الأكاديمية",
        problem:
          "يواجه طلاب الجامعات صعوبة في إيجاد سكن موثوق وأدوات أكاديمية بأسعار مناسبة في مكان واحد.",
        solution:
          "بناء منصة متكاملة بـ Angular 19 و ASP.NET Core 9 و SQL Server مع محرك توصيات ذكي بـ Python TF-IDF.",
        stack: ["Angular 19", "ASP.NET Core 9", "SQL Server", "Python TF-IDF", "EF Core 9"],
      },
      {
        num: "02",
        name: "Eduvera",
        badge: "منصة متكاملة",
        category: "نظام موحّد لإدارة الأكاديميات",
        problem:
          "تعتمد المراكز التعليمية غالباً على أدوات متفرقة للإدارة ومتابعة الطلاب والتسجيل.",
        solution:
          "تطوير الباك إند لنظام موحّد من 3 بوابات (الإدارة والمعلمين، بوابة الطالب، والموقع العام) بـ .NET 9 Onion Architecture و SignalR و SQL Server.",
        stack: [".NET 9", "Onion Architecture", "React 19", "SignalR", "SQL Server"],
      },
      {
        num: "03",
        name: "StudentHub",
        badge: "تطبيق ويب تفاعلي",
        category: "دليل الطلاب الأكاديمي",
        problem:
          "يحتاج طلاب الجامعات إلى وصول سريع ومنظم للأدلة الأكاديمية، أدوات حساب المعدل، ومصادر الدراسة في مكان واحد.",
        solution:
          "تطوير تطبيق ويب متجاوب يدعم الوضع الليلي والنهاري، والبحث الفوري، وتصدير ملفات PDF.",
        stack: ["HTML5", "CSS3", "JavaScript", "html2canvas", "jsPDF"],
      },
      {
        num: "04",
        name: "Routery (راوتري)",
        badge: "نظام حماية شبكات",
        category: "إدارة وحماية شبكات الواي فاي المنزلية محلياً",
        problem:
          "الراوترات المنزلية لا توفر تتبع استهلاك الباقة لكل جهاز، ولا تحديد سرعة (QoS)، ولا حصص جيجات يومية/شهرية، ولا حجب مرن للمواقع، وتظهر الموبايلات بعناوين MAC عشوائية بدون أسماء.",
        solution:
          "بناء منظومة محلية على Windows من 4 طبقات: واجهة React ثنائية اللغة بدرع خصوصية، خادم Node.js + SQLite + Socket.IO بمحرك قواعد ورقابة أبوية، خدمة Windows معزولة بمصادقة JWT، ووكيل Python Scapy لقطع الإنترنت وتبطيء السرعة وفلترة DNS و TLS SNI.",
        stack: ["React + TS", "Node.js", "SQLite", "Socket.IO", "Python Scapy", "Windows Service"],
      },
    ],
    stackLabel: "[ 04 — التقنيات ]",
    multiLabel: "تخصصات متعددة",
    disciplines: [
      {
        step: "01 / 04",
        title: "بيئة C# و .NET",
        summary: "معمارية كائنية نظيفة وخدمات باك إند قابلة للتوسع.",
        tags: ["C#", "OOP", "LINQ", "EF Core", "ASP.NET Core Web API"],
      },
      {
        step: "02 / 04",
        title: "تطوير الويب والواجهات",
        summary: "واجهات متجاوبة وتواصل لحظي بين العميل والخادم.",
        tags: ["HTML5", "CSS3", "JavaScript", "React 19", "Angular 19"],
      },
      {
        step: "03 / 04",
        title: "قواعد البيانات والسحابة",
        summary: "تصميم الجداول، تحسين الاستعلامات، والمصادقة السحابية.",
        tags: ["SQL Server", "Firebase Firestore", "Firebase Auth", "RESTful APIs"],
      },
      {
        step: "04 / 04",
        title: "الأدوات والأساسيات",
        summary: "أساسيات علوم الحاسب والعمل الجماعي.",
        tags: ["Git", "GitHub", "Software Engineering", "Data Analysis", "Python"],
      },
    ],
    journeyLabel: "[ 05 — الرحلة المهنية ]",
    journeySub: "الخبرة والتعليم",
    journeyTitle: "مسار بين البرمجة والتعليم.",
    journey: [
      {
        tag: "2026",
        role: "مدرب برمجة و STEM",
        org: "iSchool · القاهرة، مصر (مايو – نوفمبر 2026)",
        detail:
          "تدريس أساسيات البرمجة وحل المشكلات الخوارزمية وبناء المنطق من خلال ورش عمل تفاعلية.",
      },
      {
        tag: "2026",
        role: "بكالوريوس علوم الحاسب (Junior)",
        org: "الجامعة العربية المفتوحة (AOU)",
        detail:
          "إتمام مواد البرمجة كائنية التوجه، هندسة البرمجيات، تحليل البيانات، ومعمارية الحاسب.",
      },
      {
        tag: "2025",
        role: "كاشير (Cashier)",
        org: "يناير – أبريل 2025 (4 شهور)",
        detail:
          "إدارة المعاملات اليومية للعملاء، تشغيل نقاط البيع، ومراجعة الحسابات بدقة.",
      },
      {
        tag: "تدريب",
        role: "مسار تطوير الويب الشامل بـ .NET",
        org: "Route IT Training Center · القاهرة (فبراير – أكتوبر 2025 · 8 شهور)",
        detail:
          "تدريب عملي على C# و SQL Server و LINQ و EF Core و ASP.NET Core Web APIs.",
      },
    ],
    milestonesTitle: "إنجازات مختارة",
    milestones: [
      {
        num: "01",
        title: "نادي InnovateX الطلابي (AOU)",
        period: "2025 – الآن",
        desc: "عضو مجتمع طلابي — المشاركة في الفعاليات والأنشطة التقنية لعلوم الحاسب.",
      },
      {
        num: "02",
        title: "Microsoft Student Club",
        period: "2025 – الآن",
        desc: "عضو في النادي الطلابي — المشاركة في الورش التقنية وفعاليات مجتمع مطوري مايكروسوفت.",
      },
      {
        num: "03",
        title: "Build with AI: Masr Edition",
        period: "2026",
        desc: "مشارك في ورشة العمل — استكشاف تقنيات الذكاء الاصطناعي الحديثة.",
      },
    ],
    contactLabel: "[ 06 — تواصل معي ]",
    getInTouch: "ابقَ على تواصل",
    contactTitle: "هل لديك مشروع في ذهنك؟",
    contactSub:
      "أرسل تفاصيل مشروعك أو تواصل معي مباشرة لفرص هندسة البرمجيات أو مشاريع .NET والويب.",
    formName: "الاسم",
    formEmail: "البريد الإلكتروني",
    formType: "نوع المشروع",
    formMsg: "تفاصيل المشروع",
    formSend: "إرسال الطلب",
    formSuccess:
      "شكراً لك! تم تسجيل رسالتك. يمكنك أيضاً التواصل معي مباشرة عبر الإيميل أو الهاتف.",
    directContact: "التواصل المباشر",
    backToTop: "العودة للأعلى ↑",
    nav: { home: "الرئيسية", about: "عني", work: "أعمالي", journey: "مسيرتي", contact: "تواصل" },
  },
} as const;

const CAP_ICONS = [Code2, Database, Cpu, GraduationCap];

export function PortfolioPage() {
  const [lang, setLang] = useState<Lang>("en");
  const [theme, setTheme] = useState<Theme>("dark");
  const [activeProject, setActiveProject] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [certLightbox, setCertLightbox] = useState<{ title: string; src: string } | null>(null);
  const [activeSection, setActiveSection] = useState<NavSection>("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [portraitTilt, setPortraitTilt] = useState({ x: 0, y: 0 });
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    projectType: ".NET Backend / API",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const t = CONTENT[lang];

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.documentElement.setAttribute("lang", lang);
  }, [lang]);

  // Scroll progress bar & active section tracking
  useEffect(() => {
    const updateScroll = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0;
      setScrollProgress(pct);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    const ids: NavSection[] = ["home", "about", "work", "journey", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as NavSection;
            setActiveSection(id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) return;
    try {
      const formData = new FormData();
      formData.append("access_key", "9d7d2ed5-fea8-42b7-a01b-b49a05115c50");
      formData.append("name", formState.name);
      formData.append("email", formState.email);
      formData.append("subject", formState.projectType);
      formData.append("message", formState.message || formState.projectType);

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);
        setFormState({
          name: "",
          email: "",
          projectType: ".NET Backend / API",
          message: "",
        });
      } else {
        alert(data.message || "Failed to send. Please try again.");
      }
    } catch {
      const subject = encodeURIComponent(formState.projectType);
      const body = encodeURIComponent(
        `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
      );
      window.location.href = `mailto:mohammed.ahmed.sh004@gmail.com?subject=${subject}&body=${body}`;
    }
  };

  const currentMedia = PROJECT_MEDIA[activeProject] ?? PROJECT_MEDIA[0];
  const currentProject = t.projects[activeProject] ?? t.projects[0];

  return (
    <div
      id="top"
      className={`relative min-h-screen bg-[var(--bg)] text-[var(--ink)] transition-colors duration-300 ${
        lang === "ar" ? "font-[var(--font-arabic)]" : ""
      }`}
    >
      {/* Welcome Preloader Splash */}
      <Preloader />

      {/* Top Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
      >
        <div
          style={{ width: `${scrollProgress}%` }}
          className="h-full bg-gradient-to-r from-[#df3328] via-[#ff594f] to-[#df3328] shadow-[0_0_10px_#df3328] transition-[width] duration-100 ease-out"
        />
      </div>

      {/* 1. TOP BAR */}
      <header className="sticky top-0 z-40 border-b border-[var(--line-soft)] bg-[var(--bg)]/85 backdrop-blur-md">
        <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between px-4 sm:px-8 lg:h-[92px]">
          <a href="#top" className="group flex items-center gap-3">
            <svg
              width="34"
              height="34"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="transition-transform duration-300 group-hover:scale-105"
              aria-hidden="true"
            >
              <rect
                x="1"
                y="1"
                width="34"
                height="34"
                rx="8"
                className="fill-[#0a0a0b] stroke-[#df3328]"
                strokeWidth="1.5"
              />
              <text
                x="18"
                y="22"
                textAnchor="middle"
                className="fill-white font-mono text-[11px] font-semibold tracking-wider"
              >
                MAS
              </text>
            </svg>
            <span className="font-display text-xs font-bold tracking-[0.16em] sm:text-sm">
              {t.brand}
            </span>
          </a>

          <div className="hidden items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[var(--muted)] lg:flex">
            <span>CAIRO, EGYPT</span>
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <span>OPEN TO COLLABORATIONS</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === "en" ? "ar" : "en"))}
              aria-label="Toggle language"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--paper)] px-3 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[var(--ink)] transition hover:border-[#df3328]"
            >
              <Languages className="h-3.5 w-3.5 text-[#df3328]" />
              <span>{lang === "en" ? "AR" : "EN"}</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
              aria-label="Toggle theme"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--paper)] text-[var(--ink)] transition hover:border-[#df3328]"
            >
              {theme === "light" ? (
                <Moon className="h-3.5 w-3.5" />
              ) : (
                <Sun className="h-3.5 w-3.5 text-[#df3328]" />
              )}
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0a0a0b] px-4 py-2 font-mono text-xs font-medium tracking-wider text-white transition hover:bg-[#df3328]"
            >
              {t.letsTalk} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* 2. HERO SECTION (Blueprint Grid + Ambient Glow + Giant 2-line Name) */}
        <section
          id="home"
          className="bg-blueprint-grid relative overflow-hidden pt-6 pb-28 lg:pt-10 lg:pb-24"
        >
          {/* Ambient Crimson Radial Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#df3328]/10 blur-[110px]"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-6 flex items-center justify-between font-mono text-[11px] tracking-[0.18em] text-[var(--muted)]">
              <span>{t.roles[0]}</span>
              <span className="hidden sm:inline">
                {t.roles[1]} · {t.roles[2]}
              </span>
            </div>

            <div className="relative flex min-h-[420px] flex-col justify-between py-4 sm:min-h-[520px] lg:min-h-[600px]">
              <h1 className="pointer-events-none select-none font-display text-[15vw] font-bold leading-[0.86] tracking-tighter text-[var(--ink)] sm:text-[13vw] lg:text-[148px]">
                <span className="block">{t.firstName}</span>
              </h1>

              {/* Centered Arch Portrait with float + mouse-reactive tilt */}
              <div
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const nx = (e.clientX - rect.left) / rect.width - 0.5;
                  const ny = (e.clientY - rect.top) / rect.height - 0.5;
                  setPortraitTilt({ x: nx * 24, y: ny * 18 });
                }}
                onMouseLeave={() => setPortraitTilt({ x: 0, y: 0 })}
                className="animate-float relative z-20 mx-auto my-4 flex h-[320px] w-[250px] cursor-grab items-center justify-center sm:h-[390px] sm:w-[300px] lg:absolute lg:left-1/2 lg:top-1/2 lg:my-0 lg:-translate-x-1/2 lg:-translate-y-[54%]"
              >
                <div
                  className="animate-orbit pointer-events-none absolute -inset-4 rounded-full border border-dashed border-[#df3328]/45"
                  aria-hidden="true"
                />
                <div
                  className="animate-orbit-reverse pointer-events-none absolute -inset-9 rounded-full border border-[var(--line)]"
                  aria-hidden="true"
                />
                <div
                  style={{
                    transform: `translate3d(${portraitTilt.x}px, ${portraitTilt.y}px, 0)`,
                  }}
                  className="relative h-full w-full overflow-hidden rounded-t-full rounded-b-2xl border border-[var(--line)] bg-[var(--paper)] shadow-[0_24px_70px_rgba(0,0,0,0.45)] transition-transform duration-150 ease-out"
                >
                  <Image
                    src="/portfolio-/images/portrait.jpg"
                    alt="Mohamed Ahmed Shawky"
                    fill
                    priority
                    sizes="(max-width: 640px) 250px, 300px"
                    className="object-cover object-top"
                  />
                  <div
                    className="animate-scan pointer-events-none absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#df3328] to-transparent shadow-[0_0_12px_rgba(223,51,40,0.9)]"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 py-3 font-mono text-[10px] tracking-wider text-white/90">
                    <span>01</span>
                    <span>SOFTWARE × EDUCATION</span>
                  </div>
                </div>
              </div>

              <div className="pointer-events-none select-none text-right font-display text-[13vw] font-bold leading-[0.86] tracking-tighter text-[var(--ink)] sm:text-[11vw] lg:text-[132px]">
                {t.lastName}
              </div>
            </div>

            {/* Bottom-left subtitle + CTA, Bottom-right Live Clock */}
            <div className="mt-8 flex flex-col items-start justify-between gap-6 border-t border-[var(--line)] pt-6 sm:flex-row sm:items-end">
              <div className="max-w-md space-y-4">
                <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                  {t.heroSub}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 rounded-full bg-[#df3328] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-white shadow-[0_0_24px_rgba(223,51,40,0.3)] transition hover:bg-[#981d18]"
                  >
                    {t.exploreWork} <span className="animate-bounce">↓</span>
                  </a>
                  <a
                    href="/portfolio-/Mohamed-Ahmed-Shawky-CV.pdf"
                    download="Mohamed-Ahmed-Shawky-CV.pdf"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--paper)] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[var(--ink)] transition hover:border-[#df3328] hover:text-[#df3328]"
                  >
                    Download CV ↓
                  </a>
                  <a
                    href="#contact"
                    className="font-mono text-xs font-semibold tracking-wider underline underline-offset-4 transition hover:text-[#df3328]"
                  >
                    {t.contactMe} ↗
                  </a>
                </div>
              </div>

              <LiveClock />
            </div>

            {/* Certificates 4-Column Row */}
            <div className="mt-14">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs tracking-[0.2em] text-[var(--muted)]">
                  {lang === "ar" ? "الشهادات" : "Certificates"}
                </h3>
                <span className="font-mono text-[11px] text-[var(--muted)]">
                  {lang === "ar" ? "اضغط للتكبير" : "Click to view"}
                </span>
              </div>
              <div className="mt-5 overflow-hidden">
                <div className="animate-marquee flex w-max gap-5 hover:[animation-play-state:paused]">
                  {[...CERTIFICATES, ...CERTIFICATES].map((cert, idx) => (
                    <button
                      key={`${cert.src}-${idx}`}
                      type="button"
                      onClick={() => setCertLightbox({ title: cert.title, src: cert.src })}
                      className="group w-[260px] shrink-0 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--paper)] text-left transition hover:-translate-y-1 hover:border-[#df3328] sm:w-[300px]"
                    >
                      <div className="aspect-[16/11] w-full overflow-hidden bg-black/10">
                        <img
                          src={cert.src}
                          alt={cert.title}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        <h4 className="font-display text-sm font-bold line-clamp-1">
                          {cert.title}
                        </h4>
                        <p className="mt-1 font-mono text-[10px] text-[var(--muted)]">
                          {cert.issuer}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. ABOUT SECTION */}
        <section
          id="about"
          className="relative overflow-hidden bg-[var(--dark-section)] py-28 text-white lg:py-36"
        >
          {/* Subtle Watermark Rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full border border-white/[0.04]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full border border-white/[0.04]"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
            <ScrollReveal>
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-3">
                  <div className="font-mono text-xs tracking-[0.2em] text-zinc-400">
                    {t.aboutLabel}
                  </div>
                  <div className="mt-6 font-mono text-[10px] tracking-[0.2em] text-[#df3328]">
                    {t.profileLabel}
                  </div>
                  <p className="mt-2 text-sm text-zinc-400">
                    CS Junior. .NET &amp; Python Builder. STEM Instructor.
                  </p>
                </div>

                <div className="lg:col-span-9">
                  <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                    {t.aboutTitle}
                  </h2>
                </div>
              </div>

              <div className="mt-14 grid grid-cols-1 gap-10 border-t border-white/10 pt-10 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                    {t.aboutBio}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-6 lg:col-span-7">
                  {t.stats.map((st) => (
                    <div
                      key={st.label}
                      className="border-l border-white/10 pl-5"
                    >
                      <div className="font-display text-4xl font-bold text-white sm:text-5xl">
                        <AnimatedCounter target={st.value} suffix={st.suffix} />
                      </div>
                      <div className="mt-2 font-mono text-[10px] tracking-[0.15em] text-zinc-500">
                        {st.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 4. CAPABILITIES SECTION (Bento Cards with Engineering Graphics) */}
        <section id="capabilities" className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <ScrollReveal>
              <div className="mb-10 flex items-center justify-between font-mono text-xs tracking-[0.2em] text-[#df3328]">
                <span>{t.expLabel}</span>
                <span className="text-[var(--muted)]">{t.capLabel}</span>
              </div>

              <h2 className="font-display text-3xl font-bold sm:text-5xl">
                {t.capTitle}
              </h2>
            </ScrollReveal>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {t.capabilities.map((cap, idx) => {
                const Icon = CAP_ICONS[idx];
                const isDark = idx === 0;
                const isRed = idx === 1;
                return (
                  <ScrollReveal key={cap.id} delayMs={idx * 80}>
                    <div
                      className={`group relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-[24px] border p-8 transition duration-300 hover:-translate-y-1 ${
                        isDark
                          ? "border-white/10 bg-[#0a0a0b] text-white hover:border-[#df3328]/50"
                          : isRed
                          ? "border-[#df3328] bg-[#df3328] text-white shadow-[0_20px_60px_rgba(223,51,40,0.22)]"
                          : "border-[var(--line)] bg-[var(--paper)] hover:border-[#df3328]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono text-xs font-semibold ${
                            isRed ? "text-white/80" : "text-[#df3328]"
                          }`}
                        >
                          {cap.id}
                        </span>
                        <div
                          className={`relative flex h-12 w-12 items-center justify-center rounded-2xl border ${
                            isRed
                              ? "border-white/30 bg-white/15"
                              : "border-[#df3328]/30 bg-[#df3328]/10"
                          }`}
                        >
                          <div
                            className={`animate-breathe absolute inset-0 rounded-2xl border ${
                              isRed ? "border-white/40" : "border-[#df3328]/30"
                            }`}
                          />
                          <Icon
                            className={`h-6 w-6 ${
                              isRed ? "text-white" : "text-[#df3328]"
                            }`}
                          />
                        </div>
                      </div>

                      <CapabilityVisual index={idx} />

                      <div>
                        <h3 className="font-display text-2xl font-bold">
                          {cap.title}
                        </h3>
                        <p
                          className={`mt-3 text-sm leading-relaxed ${
                            isDark
                              ? "text-zinc-400"
                              : isRed
                              ? "text-white/85"
                              : "text-[var(--muted)]"
                          }`}
                        >
                          {cap.desc}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            {/* Certificates 4-Column Row */}
            <div className="mt-14">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs tracking-[0.2em] text-[var(--muted)]">
                  {lang === "ar" ? "الشهادات" : "Certificates"}
                </h3>
                <span className="font-mono text-[11px] text-[var(--muted)]">
                  {lang === "ar" ? "اضغط للتكبير" : "Click to view"}
                </span>
              </div>
              <div className="mt-5 overflow-hidden">
                <div className="animate-marquee flex w-max gap-5 hover:[animation-play-state:paused]">
                  {[...CERTIFICATES, ...CERTIFICATES].map((cert, idx) => (
                    <button
                      key={`${cert.src}-${idx}`}
                      type="button"
                      onClick={() => setCertLightbox({ title: cert.title, src: cert.src })}
                      className="group w-[260px] shrink-0 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--paper)] text-left transition hover:-translate-y-1 hover:border-[#df3328] sm:w-[300px]"
                    >
                      <div className="aspect-[16/11] w-full overflow-hidden bg-black/10">
                        <img
                          src={cert.src}
                          alt={cert.title}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        <h4 className="font-display text-sm font-bold line-clamp-1">
                          {cert.title}
                        </h4>
                        <p className="mt-1 font-mono text-[10px] text-[var(--muted)]">
                          {cert.issuer}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. SIGNAL RAIN BANNER */}
        <section
          id="signalRain"
          className="relative overflow-hidden bg-[#0a0a0b] py-32 text-white lg:py-44"
        >
          <SignalRainCanvas density={45} />
          <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-8">
            <span className="font-mono text-xs tracking-[0.25em] text-[#df3328]">
              {t.rainTag}
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
              {t.rainTitle}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base text-zinc-400 sm:text-lg">
              {t.rainSub}
            </p>
          </div>
          <div className="relative z-10 mx-auto mt-16 flex max-w-7xl items-center justify-between px-4 font-mono text-[10px] tracking-[0.2em] text-zinc-500 sm:px-8">
            <span>SOFTWARE / .NET / PYTHON</span>
            <span>CAIRO · EGYPT</span>
          </div>
        </section>

        {/* 6. SELECTED WORK SECTION */}
        <section
          id="work"
          className="bg-[var(--dark-work)] py-24 text-white lg:py-32"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <ScrollReveal>
              <div className="mb-10 flex items-center justify-between font-mono text-xs tracking-[0.2em] text-[#df3328]">
                <span>{t.workLabel}</span>
                <span className="text-zinc-500">PORTFOLIO 2026</span>
              </div>

              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">
                  {t.workTitle}
                </h2>
                <p className="max-w-md text-sm text-zinc-400">{t.workSub}</p>
              </div>

              <div className="my-16 text-center">
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#df3328]">
                  — SYSTEMS BUILT AROUND REAL NEEDS
                </span>
                <p className="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
                  From insight to implementation.{" "}
                  <span className="text-zinc-500">
                    Built for the real world.
                  </span>
                </p>
              </div>
            </ScrollReveal>

            {/* Interactive Tablet System Map with Animated SVG Data Lines */}
            <div className="bg-tablet-grid mb-14 overflow-hidden rounded-[28px] border border-white/15 bg-[#060709] p-5 shadow-[0_30px_90px_rgba(0,0,0,0.65)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4 font-mono text-[11px] text-zinc-400">
                <div className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-[#df3328]" />
                  <span>MOHAMED / SYSTEMS PORTFOLIO</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  <span>SELECTED WORK / 2026</span>
                </div>
                <span className="hidden sm:inline">PORTFOLIO 2026</span>
              </div>

              <div className="relative mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[56px_1fr] lg:items-center">
                {/* Left 01-03 Sidebar */}
                <div className="flex flex-row justify-center gap-3 lg:flex-col">
                  {t.projects.map((p, idx) => (
                    <button
                      key={p.num}
                      type="button"
                      onClick={() => setActiveProject(idx)}
                      className={`flex h-9 w-9 items-center justify-center rounded-full border font-mono text-xs transition ${
                        idx === activeProject
                          ? "border-[#df3328] bg-[#df3328]/25 text-white shadow-[0_0_14px_rgba(223,51,40,0.45)]"
                          : "border-white/10 text-zinc-500 hover:border-white/30"
                      }`}
                    >
                      {p.num}
                    </button>
                  ))}
                </div>

                {/* Center Hub + SVG Connection Lines + 4 Corner Nodes */}
                <div className="relative grid grid-cols-1 gap-6 py-8 sm:grid-cols-2 lg:gap-x-56 lg:gap-y-28">
                  {/* SVG Dashed Connector Lines (Desktop) */}
                  <svg
                    viewBox="0 0 800 380"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
                  >
                    {/* Top-Left: Smart Spot */}
                    <line
                      x1="400"
                      y1="190"
                      x2="270"
                      y2="110"
                      stroke={
                        activeProject === 0
                          ? "#df3328"
                          : "rgba(223,51,40,0.3)"
                      }
                      strokeWidth={activeProject === 0 ? "1.6" : "1.1"}
                      strokeDasharray="6 6"
                      className="animate-dash-flow"
                    />
                    {/* Top-Right: Eduvera */}
                    <line
                      x1="400"
                      y1="190"
                      x2="530"
                      y2="110"
                      stroke={
                        activeProject === 1
                          ? "#df3328"
                          : "rgba(223,51,40,0.3)"
                      }
                      strokeWidth={activeProject === 1 ? "1.6" : "1.1"}
                      strokeDasharray="6 6"
                      className="animate-dash-flow"
                    />
                    {/* Bottom-Left: StudentHub */}
                    <line
                      x1="400"
                      y1="190"
                      x2="270"
                      y2="270"
                      stroke={
                        activeProject === 2
                          ? "#df3328"
                          : "rgba(223,51,40,0.3)"
                      }
                      strokeWidth={activeProject === 2 ? "1.6" : "1.1"}
                      strokeDasharray="6 6"
                      className="animate-dash-flow"
                    />
                    {/* Bottom-Right: Core Stack */}
                    <line
                      x1="400"
                      y1="190"
                      x2="530"
                      y2="270"
                      stroke="rgba(223,51,40,0.22)"
                      strokeWidth="1.1"
                      strokeDasharray="6 6"
                      className="animate-dash-flow"
                    />
                  </svg>

                  {/* Central Animated Orb + 2 Orbiting Red Dots */}
                  <div className="pointer-events-none hidden lg:absolute lg:left-1/2 lg:top-1/2 lg:flex lg:-translate-x-1/2 lg:-translate-y-1/2 lg:items-center lg:justify-center">
                    <div className="relative flex h-72 w-72 items-center justify-center">
                      <div className="animate-orbit absolute inset-0 rounded-full border border-dashed border-[#df3328]/25">
                        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#df3328] shadow-[0_0_10px_#df3328]" />
                      </div>
                      <div className="animate-orbit-reverse absolute inset-8 rounded-full border border-[#df3328]/20">
                        <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#df3328] shadow-[0_0_10px_#df3328]" />
                      </div>
                      <div className="absolute inset-16 rounded-full border border-white/10" />
                      <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full border border-[#df3328]/40 bg-[#0e1015]/90 backdrop-blur-sm shadow-[0_0_50px_rgba(223,51,40,0.3)]">
                        <span className="font-mono text-xs font-bold tracking-widest text-white">
                          MAS
                        </span>
                        <span className="mt-1 font-mono text-[9px] tracking-[0.2em] text-zinc-400">
                          SYSTEMS
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Node 01: Smart Spot */}
                  <button
                    type="button"
                    onClick={() => setActiveProject(0)}
                    className={`relative z-10 w-full rounded-2xl border p-4 text-left transition lg:w-56 lg:justify-self-start ${
                      activeProject === 0
                        ? "border-[#df3328] bg-[#160b0d] shadow-[0_0_30px_rgba(223,51,40,0.18)]"
                        : "border-white/10 bg-[#0b0d12] hover:border-[#df3328]/50"
                    }`}
                  >
                    <span className="hidden lg:block absolute -bottom-3 -right-3 h-2 w-2 rounded-full bg-[#df3328] shadow-[0_0_8px_#df3328]" />
                    <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400">
                      <span>GRADUATION</span>
                      <span className="flex items-center gap-1.5 text-[#df3328]">
                        {activeProject === 0 && (
                          <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#df3328]" />
                        )}
                        01
                      </span>
                    </div>
                    <div className="mt-1.5 font-display text-lg font-bold text-white">
                      SMART SPOT
                    </div>
                  </button>

                  {/* Node 02: Eduvera */}
                  <button
                    type="button"
                    onClick={() => setActiveProject(1)}
                    className={`relative z-10 w-full rounded-2xl border p-4 text-left transition lg:w-56 lg:justify-self-end ${
                      activeProject === 1
                        ? "border-[#df3328] bg-[#160b0d] shadow-[0_0_30px_rgba(223,51,40,0.18)]"
                        : "border-white/10 bg-[#0b0d12] hover:border-[#df3328]/50"
                    }`}
                  >
                    <span className="hidden lg:block absolute -bottom-3 -left-3 h-2 w-2 rounded-full bg-[#df3328] shadow-[0_0_8px_#df3328]" />
                    <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400">
                      <span>ACADEMY</span>
                      <span className="flex items-center gap-1.5 text-[#df3328]">
                        {activeProject === 1 && (
                          <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#df3328]" />
                        )}
                        02
                      </span>
                    </div>
                    <div className="mt-1.5 font-display text-lg font-bold text-white">
                      EDUVERA
                    </div>
                  </button>

                  {/* Node 03: StudentHub */}
                  <button
                    type="button"
                    onClick={() => setActiveProject(2)}
                    className={`relative z-10 w-full rounded-2xl border p-4 text-left transition lg:w-56 lg:justify-self-start ${
                      activeProject === 2
                        ? "border-[#df3328] bg-[#160b0d] shadow-[0_0_30px_rgba(223,51,40,0.18)]"
                        : "border-white/10 bg-[#0b0d12] hover:border-[#df3328]/50"
                    }`}
                  >
                    <span className="hidden lg:block absolute -top-3 -right-3 h-2 w-2 rounded-full bg-[#df3328] shadow-[0_0_8px_#df3328]" />
                    <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400">
                      <span>WEB APP</span>
                      <span className="flex items-center gap-1.5 text-[#df3328]">
                        {activeProject === 2 && (
                          <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#df3328]" />
                        )}
                        03
                      </span>
                    </div>
                    <div className="mt-1.5 font-display text-lg font-bold text-white">
                      STUDENTHUB
                    </div>
                  </button>

                  {/* Node 04: Core Stack */}
                  <div className="relative z-10 w-full rounded-2xl border border-white/10 bg-[#0b0d12] p-4 lg:w-56 lg:justify-self-end">
                    <span className="hidden lg:block absolute -top-3 -left-3 h-2 w-2 rounded-full bg-[#df3328] shadow-[0_0_8px_#df3328]" />
                    <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
                      <span>CORE STACK</span>
                      <span className="text-[#df3328]">SYS</span>
                    </div>
                    <div className="mt-1.5 font-display text-lg font-bold text-white">
                      .NET &amp; PYTHON
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Telemetry Strip */}
              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-white/10 pt-4 font-mono text-[10px] text-zinc-500 sm:grid-cols-3">
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5">
                  <span>ARCHITECTURE</span>
                  <span className="font-semibold text-zinc-200">ONION / API</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5">
                  <span>REAL-TIME &amp; DATA</span>
                  <span className="font-semibold text-zinc-200">
                    SIGNALR · MSSQL
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5">
                  <span>INTELLIGENCE</span>
                  <span className="font-semibold text-[#df3328]">
                    PYTHON TF-IDF
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Project Carousel with Sleek Browser Window Frame & Lightbox */}
            <div className="mt-12">
              {(() => {
                const project = currentProject;
                const total = t.projects.length;
                return (
                  <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6 sm:p-10">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                      <div className="flex items-center gap-3 font-mono text-xs">
                        <span className="font-bold text-[#df3328]">
                          {project.num}
                        </span>
                        <span className="rounded-full border border-[#df3328]/40 bg-[#df3328]/10 px-3 py-0.5 text-[10px] text-[#df3328]">
                          {project.badge}
                        </span>
                        <span className="hidden text-[11px] tracking-wider text-zinc-500 sm:inline">
                          {project.category}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 font-mono text-xs">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveProject((prev) => (prev - 1 + total) % total)
                          }
                          aria-label="Previous project"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition hover:border-[#df3328] hover:text-[#df3328]"
                        >
                          ←
                        </button>
                        <span className="tabular-nums text-zinc-400">
                          {String(activeProject + 1).padStart(2, "0")} /{" "}
                          {String(total).padStart(2, "0")}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveProject((prev) => (prev + 1) % total)
                          }
                          aria-label="Next project"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition hover:border-[#df3328] hover:text-[#df3328]"
                        >
                          →
                        </button>
                      </div>
                    </div>

                    <div className="mt-8">
                      {/* Browser Window Mockup Frame */}
                      <div className="mx-auto mb-8 max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0b0d12] shadow-[0_24px_70px_rgba(0,0,0,0.55)]">
                        {/* Browser Chrome Top Bar */}
                        <div className="flex items-center justify-between border-b border-white/10 bg-[#12151c] px-4 py-2.5">
                          <div className="flex items-center gap-1.5">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                          </div>
                          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-1 font-mono text-[10px] text-zinc-400 sm:flex">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            <span>{currentMedia.url}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setLightboxOpen(true)}
                            aria-label="Expand project screenshot"
                            className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-zinc-300 transition hover:border-[#df3328] hover:text-white"
                          >
                            <Maximize2 className="h-3 w-3 text-[#df3328]" />
                            <span className="hidden sm:inline">ZOOM</span>
                          </button>
                        </div>

                        {/* Screenshot Viewport */}
                        <button
                          type="button"
                          onClick={() => setLightboxOpen(true)}
                          className="group relative block w-full cursor-zoom-in overflow-hidden bg-[#07090d]"
                        >
                          <img
                            key={currentMedia.src}
                            src={currentMedia.src}
                            alt={project.name}
                            className="mx-auto block max-h-[420px] w-full object-cover object-top transition duration-500 group-hover:scale-[1.015]"
                          />
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-end bg-gradient-to-t from-black/75 via-black/20 to-transparent p-3 opacity-0 transition group-hover:opacity-100">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3 py-1 font-mono text-[10px] text-white backdrop-blur-sm">
                              <Maximize2 className="h-3 w-3 text-[#df3328]" />
                              {t.zoomHint}
                            </span>
                          </div>
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <h3 className="font-display text-3xl font-bold text-white sm:text-5xl">
                            {project.name}
                          </h3>
                          <p className="mt-2 font-mono text-xs tracking-wider text-zinc-500 sm:hidden">
                            {project.category}
                          </p>
                        </div>
                        {currentMedia.liveUrl && (
                          <a
                            href={currentMedia.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-[#df3328] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-white transition hover:bg-[#981d18]"
                          >
                            Live Demo <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                      </div>

                      <div className="mt-8 grid grid-cols-1 gap-6 text-sm leading-relaxed md:grid-cols-2">
                        <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                          <span className="font-mono text-[10px] tracking-wider text-zinc-500">
                            {t.problemLabel}
                          </span>
                          <p className="mt-2 text-zinc-300">{project.problem}</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                          <span className="font-mono text-[10px] tracking-wider text-[#df3328]">
                            {t.solutionLabel}
                          </span>
                          <p className="mt-2 text-zinc-300">{project.solution}</p>
                        </div>
                      </div>

                      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                        <div className="flex flex-wrap gap-2">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-white/10 bg-black/50 px-3 py-1 font-mono text-[11px] text-zinc-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-2">
                          {t.projects.map((p, idx) => (
                            <button
                              key={p.num}
                              type="button"
                              onClick={() => setActiveProject(idx)}
                              aria-label={`Show ${p.name}`}
                              className={`h-2 rounded-full transition-all ${
                                idx === activeProject
                                  ? "w-6 bg-[#df3328]"
                                  : "w-2 bg-white/20 hover:bg-white/40"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Certificates 4-Column Row */}
            <div className="mt-14">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs tracking-[0.2em] text-[var(--muted)]">
                  {lang === "ar" ? "الشهادات" : "Certificates"}
                </h3>
                <span className="font-mono text-[11px] text-[var(--muted)]">
                  {lang === "ar" ? "اضغط للتكبير" : "Click to view"}
                </span>
              </div>
              <div className="mt-5 overflow-hidden">
                <div className="animate-marquee flex w-max gap-5 hover:[animation-play-state:paused]">
                  {[...CERTIFICATES, ...CERTIFICATES].map((cert, idx) => (
                    <button
                      key={`${cert.src}-${idx}`}
                      type="button"
                      onClick={() => setCertLightbox({ title: cert.title, src: cert.src })}
                      className="group w-[260px] shrink-0 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--paper)] text-left transition hover:-translate-y-1 hover:border-[#df3328] sm:w-[300px]"
                    >
                      <div className="aspect-[16/11] w-full overflow-hidden bg-black/10">
                        <img
                          src={cert.src}
                          alt={cert.title}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        <h4 className="font-display text-sm font-bold line-clamp-1">
                          {cert.title}
                        </h4>
                        <p className="mt-1 font-mono text-[10px] text-[var(--muted)]">
                          {cert.issuer}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. MULTIDISCIPLINARY SECTION */}
        <section id="multidisciplinary" className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-10 flex items-center justify-between font-mono text-xs tracking-[0.2em] text-[#df3328]">
              <span>{t.stackLabel}</span>
              <span className="text-[var(--muted)]">{t.multiLabel}</span>
            </div>

            <div className="space-y-8">
              {t.disciplines.map((item, idx) => {
                const isDark = idx % 2 === 1;
                return (
                  <div
                    key={item.step}
                    className={`sticky top-24 rounded-[32px] border p-8 shadow-2xl transition-transform duration-300 sm:p-12 ${
                      isDark
                        ? "border-white/10 bg-[#141c26] text-white"
                        : "border-[var(--line)] bg-[var(--paper)] text-[var(--ink)]"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="font-semibold text-[#df3328]">
                        {item.step}
                      </span>
                      <span
                        className={
                          isDark ? "text-zinc-400" : "text-[var(--muted)]"
                        }
                      >
                        {item.title}
                      </span>
                    </div>

                    <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                      <div className="lg:col-span-7">
                        <h3 className="font-display text-3xl font-bold leading-tight sm:text-5xl">
                          {item.title}
                        </h3>
                        <p
                          className={`mt-4 max-w-xl text-base leading-relaxed ${
                            isDark ? "text-zinc-300" : "text-[var(--muted)]"
                          }`}
                        >
                          {item.summary}
                        </p>
                        <div className="mt-6 flex flex-wrap gap-2">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`rounded-full border px-3.5 py-1 font-mono text-[11px] ${
                                isDark
                                  ? "border-white/15 bg-white/5 text-zinc-200"
                                  : "border-[var(--line)] bg-[var(--paper-2)]"
                              }`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-center lg:col-span-5">
                        <div className="relative flex h-48 w-48 items-center justify-center">
                          <div
                            className={`animate-orbit absolute inset-0 rounded-full border border-dashed ${
                              isDark ? "border-white/20" : "border-[var(--line)]"
                            }`}
                          >
                            <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#df3328] shadow-[0_0_10px_#df3328]" />
                          </div>
                          <div
                            className={`animate-orbit-reverse absolute inset-6 rounded-full border ${
                              isDark ? "border-white/15" : "border-[var(--line)]"
                            }`}
                          >
                            <span className="absolute -bottom-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#df3328] shadow-[0_0_10px_#df3328]" />
                          </div>
                          <div className="animate-breathe flex h-16 w-16 items-center justify-center rounded-full bg-[#df3328] font-mono text-[10px] font-bold tracking-wider text-white shadow-[0_0_24px_rgba(223,51,40,0.6)]">
                            {item.step.split(" ")[0]}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Certificates 4-Column Row */}
            <div className="mt-14">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs tracking-[0.2em] text-[var(--muted)]">
                  {lang === "ar" ? "الشهادات" : "Certificates"}
                </h3>
                <span className="font-mono text-[11px] text-[var(--muted)]">
                  {lang === "ar" ? "اضغط للتكبير" : "Click to view"}
                </span>
              </div>
              <div className="mt-5 overflow-hidden">
                <div className="animate-marquee flex w-max gap-5 hover:[animation-play-state:paused]">
                  {[...CERTIFICATES, ...CERTIFICATES].map((cert, idx) => (
                    <button
                      key={`${cert.src}-${idx}`}
                      type="button"
                      onClick={() => setCertLightbox({ title: cert.title, src: cert.src })}
                      className="group w-[260px] shrink-0 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--paper)] text-left transition hover:-translate-y-1 hover:border-[#df3328] sm:w-[300px]"
                    >
                      <div className="aspect-[16/11] w-full overflow-hidden bg-black/10">
                        <img
                          src={cert.src}
                          alt={cert.title}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        <h4 className="font-display text-sm font-bold line-clamp-1">
                          {cert.title}
                        </h4>
                        <p className="mt-1 font-mono text-[10px] text-[var(--muted)]">
                          {cert.issuer}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. JOURNEY & MILESTONES SECTION */}
        <section
          id="journey"
          className="border-t border-[var(--line)] py-20 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <ScrollReveal>
              <div className="mb-10 flex items-center justify-between font-mono text-xs tracking-[0.2em] text-[#df3328]">
                <span>{t.journeyLabel}</span>
                <span className="text-[var(--muted)]">{t.journeySub}</span>
              </div>

              <h2 className="font-display text-3xl font-bold sm:text-5xl">
                {t.journeyTitle}
              </h2>
            </ScrollReveal>

            <div className="mt-12 divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {t.journey.map((entry, idx) => (
                <ScrollReveal key={entry.role} delayMs={idx * 60}>
                  <div className="grid grid-cols-1 gap-4 py-8 transition-colors hover:bg-[var(--paper)]/40 md:grid-cols-[120px_1fr_auto] md:items-center md:px-4">
                    <span className="font-mono text-sm font-bold tracking-wider text-[#df3328]">
                      {entry.tag}
                    </span>
                    <div>
                      <p className="font-mono text-[11px] tracking-wider text-[var(--muted)]">
                        {entry.org}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold">
                        {entry.role}
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
                        {entry.detail}
                      </p>
                    </div>
                    <span className="inline-flex w-fit rounded-full border border-[var(--line)] bg-[var(--paper)] px-4 py-1.5 font-mono text-[11px] tracking-wider">
                      {entry.tag}
                    </span>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <div className="mt-16">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <h3 className="font-mono text-xs tracking-[0.2em] text-[var(--muted)]">
                  {t.milestonesTitle}
                </h3>
                <p className="font-display text-2xl font-bold sm:text-4xl">
                  Credentials backed by applied work.
                </p>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
                {t.milestones.map((m, idx) => {
                  const isLast = idx === t.milestones.length - 1;
                  return (
                    <div
                      key={m.num}
                      className={`flex min-h-[180px] flex-col justify-between rounded-2xl border p-7 transition duration-300 hover:-translate-y-1 ${
                        isLast
                          ? "border-white/10 bg-[#0a0a0b] text-white hover:border-[#df3328]/50"
                          : "border-[var(--line)] bg-[var(--paper)] hover:border-[#df3328]"
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="font-semibold text-[#df3328]">
                          {m.num}
                        </span>
                        <span
                          className={
                            isLast ? "text-zinc-500" : "text-[var(--muted)]"
                          }
                        >
                          {m.period}
                        </span>
                      </div>
                      <div className="mt-8">
                        <h4 className="font-display text-2xl font-bold uppercase">
                          {m.title}
                        </h4>
                        <p
                          className={`mt-2 text-sm ${
                            isLast ? "text-zinc-400" : "text-[var(--muted)]"
                          }`}
                        >
                          {m.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Certificates 4-Column Row */}
            <div className="mt-14">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs tracking-[0.2em] text-[var(--muted)]">
                  {lang === "ar" ? "الشهادات" : "Certificates"}
                </h3>
                <span className="font-mono text-[11px] text-[var(--muted)]">
                  {lang === "ar" ? "اضغط للتكبير" : "Click to view"}
                </span>
              </div>
              <div className="mt-5 overflow-hidden">
                <div className="animate-marquee flex w-max gap-5 hover:[animation-play-state:paused]">
                  {[...CERTIFICATES, ...CERTIFICATES].map((cert, idx) => (
                    <button
                      key={`${cert.src}-${idx}`}
                      type="button"
                      onClick={() => setCertLightbox({ title: cert.title, src: cert.src })}
                      className="group w-[260px] shrink-0 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--paper)] text-left transition hover:-translate-y-1 hover:border-[#df3328] sm:w-[300px]"
                    >
                      <div className="aspect-[16/11] w-full overflow-hidden bg-black/10">
                        <img
                          src={cert.src}
                          alt={cert.title}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        <h4 className="font-display text-sm font-bold line-clamp-1">
                          {cert.title}
                        </h4>
                        <p className="mt-1 font-mono text-[10px] text-[var(--muted)]">
                          {cert.issuer}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9. CONTACT SECTION */}
        <section
          id="contact"
          className="relative overflow-hidden bg-[#0a0a0b] py-24 text-white lg:py-32"
        >
          <SignalRainCanvas density={28} className="opacity-35" />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-10 flex items-center justify-between font-mono text-xs tracking-[0.2em] text-[#df3328]">
              <span>{t.contactLabel}</span>
              <span className="text-zinc-500">{t.getInTouch}</span>
            </div>

            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <h2 className="font-display text-4xl font-bold leading-none text-white sm:text-6xl">
                {t.contactTitle}
              </h2>
              <p className="max-w-sm text-sm text-zinc-400">{t.contactSub}</p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleSubmit}
                  className="space-y-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
                >
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block font-mono text-[10px] tracking-wider text-zinc-500">
                        {t.formName}
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState({ ...formState, name: e.target.value })
                        }
                        placeholder="How should I address you?"
                        className="w-full border-b border-white/15 bg-transparent py-3 text-sm text-white placeholder:text-zinc-600 focus:border-[#df3328] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block font-mono text-[10px] tracking-wider text-zinc-500">
                        {t.formEmail}
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        placeholder="you@company.com"
                        className="w-full border-b border-white/15 bg-transparent py-3 text-sm text-white placeholder:text-zinc-600 focus:border-[#df3328] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block font-mono text-[10px] tracking-wider text-zinc-500">
                      {t.formType}
                    </label>
                    <select
                      value={formState.projectType}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          projectType: e.target.value,
                        })
                      }
                      className="w-full border-b border-white/15 bg-[#0a0a0b] py-3 text-sm text-white focus:border-[#df3328] focus:outline-none"
                    >
                      <option value=".NET Backend / API">
                        .NET Backend / API
                      </option>
                      <option value="Full-Stack Web App">
                        Full-Stack Web App
                      </option>
                      <option value="Database Design (SQL Server)">
                        Database Design (SQL Server)
                      </option>
                      <option value="STEM / Coding Workshop">
                        STEM / Coding Workshop
                      </option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block font-mono text-[10px] tracking-wider text-zinc-500">
                      {t.formMsg}
                    </label>
                    <textarea
                      rows={3}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      className="w-full border-b border-white/15 bg-transparent py-3 text-sm text-white focus:border-[#df3328] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#df3328] px-6 py-4 font-mono text-xs font-semibold tracking-wider text-white transition hover:bg-[#981d18]"
                  >
                    {t.formSend} <ArrowUpRight className="h-4 w-4" />
                  </button>

                  {submitted && (
                    <div
                      role="status"
                      className="flex items-center gap-2 rounded-xl border border-[#df3328]/40 bg-[#df3328]/10 px-4 py-3 text-sm text-[#df3328]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>{t.formSuccess}</span>
                    </div>
                  )}
                </form>
              </div>

              <div className="flex flex-col gap-6 lg:col-span-5">
                <div className="relative h-[380px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#111] sm:h-[420px]">
                  <Image
                    src="/portfolio-/images/portrait.jpg"
                    alt="Mohamed Ahmed Shawky"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-500">
                    {t.directContact}
                  </span>

                  <div className="mt-5 space-y-3">
                    <a
                      href="mailto:mohammed.ahmed.sh004@gmail.com"
                      className="flex items-center gap-3 text-base font-medium text-white transition hover:text-[#df3328]"
                    >
                      <Mail className="h-4 w-4 text-[#df3328]" />
                      <span>mohammed.ahmed.sh004@gmail.com</span>
                    </a>
                    <a
                      href="tel:+201145929213"
                      className="flex items-center gap-3 text-base font-medium text-white transition hover:text-[#df3328]"
                    >
                      <Phone className="h-4 w-4 text-[#df3328]" />
                      <span>+20 114 592 9213</span>
                    </a>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                    <a
                      href="https://github.com/Mo7amedA7hmedd"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition hover:border-[#df3328] hover:text-[#df3328]"
                    >
                      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>
                    </a>
                    <a
                      href="https://www.linkedin.com/in/mohamed-ahmed-02b02625a?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition hover:border-[#df3328] hover:text-[#df3328]"
                    >
                      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
                    </a>
                    <a
                      href="https://www.instagram.com/medo_shawky_?knvt=Zjdtb2hlaTJjbHE5"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition hover:border-[#df3328] hover:text-[#df3328]"
                    >
                      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>
                    </a>
                    <a
                      href="https://www.facebook.com/share/1FeBZxqhFx/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition hover:border-[#df3328] hover:text-[#df3328]"
                    >
                      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z"/></svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Certificates 4-Column Row */}
            <div className="mt-14">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs tracking-[0.2em] text-[var(--muted)]">
                  {lang === "ar" ? "الشهادات" : "Certificates"}
                </h3>
                <span className="font-mono text-[11px] text-[var(--muted)]">
                  {lang === "ar" ? "اضغط للتكبير" : "Click to view"}
                </span>
              </div>
              <div className="mt-5 overflow-hidden">
                <div className="animate-marquee flex w-max gap-5 hover:[animation-play-state:paused]">
                  {[...CERTIFICATES, ...CERTIFICATES].map((cert, idx) => (
                    <button
                      key={`${cert.src}-${idx}`}
                      type="button"
                      onClick={() => setCertLightbox({ title: cert.title, src: cert.src })}
                      className="group w-[260px] shrink-0 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--paper)] text-left transition hover:-translate-y-1 hover:border-[#df3328] sm:w-[300px]"
                    >
                      <div className="aspect-[16/11] w-full overflow-hidden bg-black/10">
                        <img
                          src={cert.src}
                          alt={cert.title}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        <h4 className="font-display text-sm font-bold line-clamp-1">
                          {cert.title}
                        </h4>
                        <p className="mt-1 font-mono text-[10px] text-[var(--muted)]">
                          {cert.issuer}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 10. FOOTER WITH MARQUEE */}
      <footer className="pb-24 pt-10">
        <div className="overflow-hidden border-y border-[var(--line)] py-3">
          <div className="animate-marquee flex w-max gap-8 whitespace-nowrap font-mono text-xs tracking-[0.25em] text-[var(--muted)]">
            <span>MOHAMED AHMED SHAWKY</span>
            <span className="text-[#df3328]">·</span>
            <span>COMPUTER SCIENCE JUNIOR</span>
            <span className="text-[#df3328]">·</span>
            <span>.NET &amp; PYTHON DEVELOPER</span>
            <span className="text-[#df3328]">·</span>
            <span>STEM &amp; CODING INSTRUCTOR</span>
            <span className="text-[#df3328]">·</span>
            <span>MOHAMED AHMED SHAWKY</span>
            <span className="text-[#df3328]">·</span>
            <span>COMPUTER SCIENCE JUNIOR</span>
          </div>
        </div>

        <div className="mx-auto mt-8 flex max-w-7xl flex-col items-center justify-between gap-4 px-4 font-mono text-xs text-[var(--muted)] sm:flex-row sm:px-8">
          <span>{t.brand} · © 2026</span>
          <a href="#top" className="transition hover:text-[#df3328]">
            {t.backToTop}
          </a>
        </div>
      </footer>

      {/* 11. FLOATING BOTTOM NAVIGATION WITH ACTIVE SECTION INDICATOR */}
      <nav
        aria-label="Quick navigation"
        className="fixed bottom-3 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/15 bg-[#080809]/95 px-2.5 py-2 text-white shadow-2xl backdrop-blur-md sm:bottom-5 sm:px-4"
      >
        <ul className="flex items-center gap-1 font-mono text-[11px] tracking-wider sm:gap-2">
          {(
            [
              { id: "home", label: t.nav.home },
              { id: "about", label: t.nav.about },
              { id: "work", label: t.nav.work },
              { id: "journey", label: t.nav.journey },
            ] as const
          ).map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition ${
                    isActive
                      ? "bg-white/10 font-semibold text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition ${
                      isActive ? "bg-[#df3328] shadow-[0_0_6px_#df3328]" : "bg-white/25"
                    }`}
                  />
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
          <li>
            <a
              href="#contact"
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1 font-semibold text-white transition ${
                activeSection === "contact"
                  ? "bg-[#df3328] ring-2 ring-[#df3328]/50"
                  : "bg-[#df3328] hover:bg-[#981d18]"
              }`}
            >
              {t.nav.contact} <ArrowUpRight className="h-3 w-3" />
            </a>
          </li>
        </ul>
      </nav>

      {/* FULLSCREEN LIGHTBOX MODAL FOR CERTIFICATES */}
      {certLightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={certLightbox.title}
          onClick={() => setCertLightbox(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#0b0d12] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#12151c] px-5 py-3">
              <span className="font-mono text-xs text-zinc-200">
                {certLightbox.title}
              </span>
              <button
                type="button"
                onClick={() => setCertLightbox(null)}
                aria-label="Close certificate"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition hover:border-[#df3328] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[82vh] overflow-auto bg-[#050608] p-2 sm:p-4">
              <img
                src={certLightbox.src}
                alt={certLightbox.title}
                className="mx-auto block h-auto max-h-[76vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* FULLSCREEN LIGHTBOX MODAL FOR PROJECT SCREENSHOTS */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentProject.name}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-2xl border border-white/15 bg-[#0b0d12] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#12151c] px-5 py-3">
              <div className="flex items-center gap-3 font-mono text-xs text-zinc-200">
                <span className="font-bold text-[#df3328]">
                  {currentProject.num}
                </span>
                <span>{currentProject.name}</span>
                <span className="hidden text-zinc-500 sm:inline">
                  — {currentMedia.url}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition hover:border-[#df3328] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[82vh] overflow-auto bg-[#050608] p-2 sm:p-4">
              <img
                src={currentMedia.src}
                alt={currentProject.name}
                className="mx-auto block h-auto max-h-[76vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
