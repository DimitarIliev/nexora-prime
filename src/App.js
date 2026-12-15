import { useState, useEffect, useRef } from "react";

const FORMSPREE_ID = "xdavnoeo";

const COLORS = {
  primary: "#217274",
  dark: "#153f40",
  darker: "#0d2829",
  mid: "#2d9395",
  light: "#4db8ba",
  pale: "#a8dfe0",
  ghost: "#e8f7f7",
  white: "#ffffff",
  text: "#1a1a2e",
  muted: "#5a7a7b",
};

const NAV_LINKS = ["About", "Services", "Why Us", "Contact"];

/* ---------- Icons (line-style, palette-matched — replaces emoji) ---------- */

const IconCloud = ({ size = 28, color = COLORS.primary }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 18h10a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7.14 8.1 4 4 0 0 0 7 18Z" />
  </svg>
);
const IconChip = ({ size = 28, color = COLORS.primary }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="6" width="12" height="12" rx="2" />
    <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
  </svg>
);
const IconShield = ({ size = 28, color = COLORS.primary }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" />
  </svg>
);
const IconShieldCheck = ({ size = 28, color = COLORS.primary }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);
const IconBolt = ({ size = 28, color = COLORS.primary }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
  </svg>
);
const IconChart = ({ size = 28, color = COLORS.primary }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 20V10M12 20V4M20 20v-7" />
  </svg>
);
const IconTarget = ({ size = 26, color = COLORS.pale }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="0.6" fill={color} />
  </svg>
);
const IconLayers = ({ size = 26, color = COLORS.pale }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3 3 8l9 5 9-5-9-5Z" /><path d="M3 13l9 5 9-5" />
  </svg>
);
const IconFlask = ({ size = 26, color = COLORS.pale }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 2h6M10 2v6l-5.5 9A2 2 0 0 0 6.2 20h11.6a2 2 0 0 0 1.7-3L14 8V2" />
  </svg>
);

const SERVICES = [
  {
    icon: <IconCloud />,
    title: "Azure Cloud Architecture",
    desc: "Design and implement scalable, resilient cloud infrastructure tailored to your business. From lift-and-shift migrations to cloud-native greenfield builds.",
    tags: ["Azure Landing Zones", "Hybrid Cloud", "Cost Optimization"],
  },
  {
    icon: <IconChip />,
    title: "AI & Machine Learning",
    desc: "Unlock the power of intelligent automation. We integrate Microsoft Foundry, Cognitive Services, and custom ML pipelines into your existing workflows.",
    tags: ["Microsoft Foundry", "MLOps", "Copilot Studio"],
  },
  {
    icon: <IconShield />,
    title: "Security & Compliance",
    desc: "Zero-trust architecture, identity governance, and compliance frameworks. Build on Azure with confidence — from Entra ID to Microsoft Defender.",
    tags: ["Zero Trust", "Entra ID", "Compliance"],
  },
  {
    icon: <IconBolt />,
    title: "DevOps & Automation",
    desc: "Streamline delivery with Azure DevOps, GitHub Actions, and Infrastructure as Code. Faster releases, fewer incidents, full auditability.",
    tags: ["CI/CD", "Terraform", "Azure DevOps"],
  },
  {
    icon: <IconChart />,
    title: "Data & Analytics",
    desc: "Transform raw data into business intelligence with Azure Synapse, Fabric, and Power BI. Real-time dashboards and data lakehouse architectures.",
    tags: ["Azure Fabric", "Power BI", "Synapse"],
  },
  {
    icon: <IconShieldCheck />,
    title: "Managed Services",
    desc: "Ongoing platform management, monitoring, and incident response. We become your extended cloud operations team — 24/7 peace of mind.",
    tags: ["Monitoring", "SLA Management", "FinOps"],
  },
];

// Honest, verifiable-feeling differentiators rather than vague/inflated stats —
// swap the label copy for whatever is actually true of your practice.
const WHY_US = [
  { num: "1:1", label: "Direct access to the person designing your system" },
  { num: "Fixed", label: "Scope and price agreed upfront, before work begins" },
  { num: "Fast", label: "From discovery call to first deployment" },
  { num: "Azure", label: "Certified architecture, grounded in Microsoft's own frameworks" },
];

function useScrollSpy() {
  const [active, setActive] = useState("About");
  useEffect(() => {
    const handler = () => {
      const sections = ["about", "services", "why-us", "contact"];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(sections[i].replace("-", " ").replace(/\b\w/g, (c) => c.toUpperCase()));
          break;
        }
      }
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return active;
}

function useInView(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref]);
  return visible;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = () => setReduced(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

function FadeIn({ children, delay = 0, style = {} }) {
  const ref = useRef(null);
  const visible = useInView(ref);
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// Signature element: a small animated request-flow diagram standing in for the
// "what we actually build" moment, instead of a generic feature-icon list.
function ArchitectureDiagram({ reducedMotion }) {
  const nodes = [
    { x: 24, label: "Client" },
    { x: 128, label: "Service" },
    { x: 232, label: "Microsoft Foundry" },
    { x: 336, label: "Data" },
  ];
  return (
    <svg viewBox="0 0 360 130" width="100%" height="130" style={{ overflow: "visible" }} role="img" aria-label="Diagram of a client request flowing through Service, Microsoft Foundry, and a data store">
      <line x1="24" y1="60" x2="336" y2="60" stroke={COLORS.light} strokeOpacity="0.35" strokeWidth="1.5" />
      {!reducedMotion && (
        <circle r="3.5" fill={COLORS.pale}>
          <animateMotion dur="3.2s" repeatCount="indefinite" path="M24,60 L336,60" />
        </circle>
      )}
      {nodes.map((n) => (
        <g key={n.label}>
          <circle cx={n.x} cy="60" r="9" fill={COLORS.dark} stroke={COLORS.light} strokeWidth="1.5" />
          <text x={n.x} y="92" textAnchor="middle" fontSize="10.5" fill="rgba(255,255,255,0.62)" fontFamily="'Sora', sans-serif">
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}


function SEO() {
  useEffect(() => {
    const title = "Azure AI, Cloud & GxP Solutions | Nexora Prime";
    const description =
      "Nexora Prime delivers Azure AI consulting, cloud architecture, intelligent applications, and GxP-aware AI engineering, validation and quality solutions for regulated industries.";
    const canonicalUrl = "https://nexoraprime.cloud/";
    const imageUrl = "https://nexoraprime.cloud/favicon.ico";

    document.title = title;

    const setMeta = (selector, attributes) => {
      let element = document.head.querySelector(selector);
      if (!element) {
        element = document.createElement("meta");
        document.head.appendChild(element);
      }
      Object.entries(attributes).forEach(([key, value]) => {
        element.setAttribute(key, value);
      });
    };

    const setLink = (selector, attributes) => {
      let element = document.head.querySelector(selector);
      if (!element) {
        element = document.createElement("link");
        document.head.appendChild(element);
      }
      Object.entries(attributes).forEach(([key, value]) => {
        element.setAttribute(key, value);
      });
    };

    setMeta('meta[name="description"]', {
      name: "description",
      content: description,
    });

    setMeta('meta[name="robots"]', {
      name: "robots",
      content: "index, follow",
    });

    setMeta('meta[name="author"]', {
      name: "author",
      content: "Nexora Prime",
    });

    setMeta('meta[name="theme-color"]', {
      name: "theme-color",
      content: "#153f40",
    });

    // Open Graph
    setMeta('meta[property="og:type"]', {
      property: "og:type",
      content: "website",
    });

    setMeta('meta[property="og:title"]', {
      property: "og:title",
      content: title,
    });

    setMeta('meta[property="og:description"]', {
      property: "og:description",
      content: description,
    });

    setMeta('meta[property="og:url"]', {
      property: "og:url",
      content: canonicalUrl,
    });

    setMeta('meta[property="og:site_name"]', {
      property: "og:site_name",
      content: "Nexora Prime",
    });

    setMeta('meta[property="og:image"]', {
      property: "og:image",
      content: imageUrl,
    });

    // Twitter / social sharing
    setMeta('meta[name="twitter:card"]', {
      name: "twitter:card",
      content: "summary",
    });

    setMeta('meta[name="twitter:title"]', {
      name: "twitter:title",
      content: title,
    });

    setMeta('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: description,
    });

    setMeta('meta[name="twitter:image"]', {
      name: "twitter:image",
      content: imageUrl,
    });

    setLink('link[rel="canonical"]', {
      rel: "canonical",
      href: canonicalUrl,
    });

    // Organization structured data helps search engines understand the business.
    const structuredDataId = "nexora-prime-organization-schema";
    let structuredData = document.getElementById(structuredDataId);

    if (!structuredData) {
      structuredData = document.createElement("script");
      structuredData.id = structuredDataId;
      structuredData.type = "application/ld+json";
      document.head.appendChild(structuredData);
    }

    structuredData.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Nexora Prime",
      url: canonicalUrl,
      logo: imageUrl,
      description:
        "Azure and AI consulting practice providing cloud architecture, applied AI, Microsoft Foundry, DevOps, security, and data solutions.",
      founder: {
        "@type": "Person",
        name: "Dimitar Iliev",
      },
      knowsAbout: [
        "Microsoft Azure",
        "Azure AI",
        "Azure Cloud Architecture",
        "Azure OpenAI",
        "Microsoft Foundry",
        "AI Agents",
        "Azure DevOps",
        "Cloud Security",
        "Data Analytics",
        "AI Quality Assurance",
        "GxP Software Validation",
        "Regulated AI Systems",
        "Computerized System Validation",
        "Pharmaceutical AI Solutions",
        "AI Governance",
        "Data Integrity",
      ],
    });

    return () => {
      // Keep the metadata in place for SPA navigation and search/social crawlers.
    };
  }, []);

  return null;
}

export default function NexoraPrime() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useScrollSpy();
  const reducedMotion = usePrefersReducedMotion();
  const navRef = useRef(null);
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" });
  const [formStatus, setFormStatus] = useState("idle"); // idle | sending | success | error

  const handleSubmit = async () => {
    if (!formData.email) return;
    setFormStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setFormStatus("success");
        setFormData({ name: "", email: "", company: "", message: "" });
      } else {
        setFormStatus("error");
      }
    } catch {
      setFormStatus("error");
    }
  };

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close the mobile menu on outside click or Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const handleClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setMenuOpen(false);
    };
    const handleKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <SEO />
      <div style={{ fontFamily: "'Sora', sans-serif", background: COLORS.white, color: COLORS.text, overflowX: "hidden" }}>
        <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=DM+Serif+Display:ital@0;1&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; }
        ::selection { background: ${COLORS.pale}; color: ${COLORS.darker}; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${COLORS.ghost}; }
        ::-webkit-scrollbar-thumb { background: ${COLORS.mid}; border-radius: 3px; }

        /* Accessibility: visible keyboard focus everywhere */
        button:focus-visible, a:focus-visible, input:focus-visible, textarea:focus-visible {
          outline: 2px solid ${COLORS.mid};
          outline-offset: 3px;
          border-radius: 4px;
        }

        /* Respect reduced-motion preference */
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
          }
        }

        .mobile-menu-btn {
          display: none;
        }

        .nav-desktop {
          display: flex;
          gap: 2.5rem;
          align-items: center;
        }

        .nav-mobile {
          display: none;
        }

        .logo-mark {
          width: 50px;
          height: 100px;
        }

        .hero-side-card {
          width: 380px;
          max-width: 100%;
        }

        @media (max-width: 768px) {
          nav {
            padding: 0 1rem !important;
          }

          .nav-desktop {
            display: none !important;
          }

          .mobile-menu-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            background: none;
            border: none;
            color: white;
            font-size: 1.8rem;
            cursor: pointer;
          }

          .nav-mobile {
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
            position: absolute;
            top: 68px;
            left: 0;
            right: 0;
            background: ${COLORS.darker};
            padding: 1rem;
            box-shadow: 0 10px 30px rgba(0,0,0,0.25);
          }

          .nav-mobile .nav-link {
            width: 100%;
            text-align: left;
            padding: 0.75rem 0;
          }

          .nav-mobile .cta-btn {
            width: 100%;
            justify-content: center;
            margin-top: 0.5rem;
          }

          .logo-mark {
            width: 40px;
            height: 40px;
          }

          section {
            padding-left: 1.25rem !important;
            padding-right: 1.25rem !important;
          }

          #about, #services, #why-us, #contact {
            padding-top: 4rem !important;
            padding-bottom: 4rem !important;
          }

          .hero-grid {
            gap: 2.5rem !important;
          }

          .hero-side-card {
            width: 100% !important;
            padding: 1.75rem !important;
          }

          .about-card {
            padding: 2rem !important;
            min-height: unset !important;
          }

          .contact-info-card,
          .contact-form-card {
            padding: 2rem !important;
          }

          .contact-person-row {
            flex-wrap: wrap;
          }

          .person-photo {
            width: 72px !important;
            height: 72px !important;
          }

          .footer-grid {
            text-align: center;
            justify-content: center !important;
          }

          .footer-links {
            justify-content: center;
            flex-wrap: wrap;
            gap: 1.25rem !important;
          }
        }

        @media (max-width: 480px) {
          .stats-grid {
            grid-template-columns: 1fr !important;
          }

          .stat-card {
            padding: 1.75rem 1.25rem !important;
          }

          h1, h2, h3 {
            word-break: break-word;
          }
        }

        .nav-link {
          position: relative;
          cursor: pointer;
          color: ${COLORS.white};
          font-size: 0.88rem;
          font-weight: 500;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          padding: 6px 0;
          transition: color 0.2s;
          background: none;
          border: none;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 2px;
          background: ${COLORS.light};
          transition: width 0.3s;
        }
        .nav-link:hover::after, .nav-link.active::after { width: 100%; }
        .nav-link.active { color: ${COLORS.pale}; }

        .service-card {
          background: ${COLORS.white};
          border: 1px solid ${COLORS.ghost};
          border-radius: 16px;
          padding: 2rem;
          transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s;
        }
        .service-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 60px rgba(33,114,116,0.12);
          border-color: ${COLORS.pale};
        }

.gxp-section {
  background: linear-gradient(135deg, #0d2829 0%, #153f40 55%, #217274 100%);
  position: relative;
  overflow: hidden;
}

.gxp-feature {
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.13);
  border-radius: 14px;
  padding: 1.5rem;
  transition: transform 0.3s, background 0.3s;
}

.gxp-feature:hover {
  transform: translateY(-5px);
  background: rgba(255,255,255,0.1);
}

.gxp-section .gxp-feature h3 {
  color: #fff;
  font-size: 0.95rem;
  margin-bottom: 0.5rem;
}

.gxp-section .gxp-feature p {
  color: rgba(255,255,255,0.65);
  font-size: 0.82rem;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .gxp-grid {
    grid-template-columns: 1fr !important;
  }
}


        .stat-card {
          text-align: center;
          padding: 2.5rem 1.5rem;
          border-radius: 16px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.15);
          backdrop-filter: blur(8px);
          transition: transform 0.3s;
        }
        .stat-card:hover { transform: scale(1.04); }

        .cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 0.85rem 2rem;
          border-radius: 50px;
          font-family: 'Sora', sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          cursor: pointer;
          transition: all 0.25s;
          border: 2px solid transparent;
        }
        .cta-primary {
          background: ${COLORS.white};
          color: ${COLORS.dark};
          border-color: ${COLORS.white};
        }
        .cta-primary:hover {
          background: transparent;
          color: ${COLORS.white};
        }
        .cta-outline {
          background: transparent;
          color: ${COLORS.white};
          border-color: rgba(255,255,255,0.5);
        }
        .cta-outline:hover {
          background: rgba(255,255,255,0.1);
          border-color: ${COLORS.white};
        }
        .cta-teal {
          background: ${COLORS.primary};
          color: ${COLORS.white};
          border-color: ${COLORS.primary};
        }
        .cta-teal:hover {
          background: ${COLORS.dark};
          border-color: ${COLORS.dark};
        }
        .cta-teal:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .tag {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          padding: 3px 10px;
          border-radius: 20px;
          background: ${COLORS.ghost};
          color: ${COLORS.primary};
          margin: 3px 3px 3px 0;
        }

        @media (max-width: 768px) {
          .hero-grid { flex-direction: column !important; }
          .services-grid { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
          .footer-grid { flex-direction: column !important; gap: 2rem !important; }
          .about-grid { grid-template-columns: 1fr !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

        {/* NAV */}
        <nav
          ref={navRef}
          style={{
            position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
            background: scrolled ? COLORS.darker : "transparent",
            backdropFilter: scrolled ? "blur(12px)" : "none",
            transition: "background 0.4s, box-shadow 0.4s",
            boxShadow: scrolled ? "0 2px 30px rgba(0,0,0,0.25)" : "none",
            padding: "0 2rem",
          }}
        >
          <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
            <button aria-label="Go to the Nexora Prime homepage" style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer", background: "none", border: "none", padding: 0 }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              <img src="/favicon.ico" alt="Nexora Prime" className="logo-mark" style={{ borderRadius: "10px", objectFit: "contain" }} />
              <span
                style={{
                  color: COLORS.white,
                  fontFamily: "'Michroma', sans-serif",
                  fontWeight: 400,
                  fontSize: "0.95rem",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                }}
              >
                Nexora Prime
              </span>
            </button>
            <>
              <div className="nav-desktop">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link}
                    className={`nav-link${active === link ? " active" : ""}`}
                    onClick={() => scrollTo(link.toLowerCase().replace(" ", "-"))}
                  >
                    {link}
                  </button>
                ))}

                <button
                  className="cta-btn cta-primary"
                  style={{ padding: "0.55rem 1.3rem", fontSize: "0.82rem" }}
                  onClick={() => scrollTo("contact")}
                >
                  Get in Touch →
                </button>
              </div>

              <button
                className="mobile-menu-btn"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? "✕" : "☰"}
              </button>

              {menuOpen && (
                <div className="nav-mobile">
                  {NAV_LINKS.map((link) => (
                    <button
                      key={link}
                      className={`nav-link${active === link ? " active" : ""}`}
                      onClick={() => scrollTo(link.toLowerCase().replace(" ", "-"))}
                    >
                      {link}
                    </button>
                  ))}

                  <button
                    className="cta-btn cta-primary"
                    onClick={() => scrollTo("contact")}
                  >
                    Get in Touch →
                  </button>
                </div>
              )}
            </>
          </div>
        </nav>

        {/* HERO */}
        <section style={{
          minHeight: "100vh",
          background: `linear-gradient(150deg, ${COLORS.darker} 0%, ${COLORS.dark} 40%, ${COLORS.primary} 100%)`,
          position: "relative",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          padding: "0 2rem",
        }}>
          <div style={{ position: "absolute", inset: 0, opacity: 0.06 }}>
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
          <div style={{ position: "absolute", top: "10%", right: "5%", width: 500, height: 500, borderRadius: "50%", background: `radial-gradient(circle, ${COLORS.mid}44 0%, transparent 70%)`, pointerEvents: "none" }} />
          <div style={{ position: "absolute", bottom: "-10%", left: "-5%", width: 400, height: 400, borderRadius: "50%", background: `radial-gradient(circle, ${COLORS.dark}88 0%, transparent 70%)`, pointerEvents: "none" }} />

          <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", paddingTop: "6rem", paddingBottom: "4rem" }}>
            <div className="hero-grid" style={{ display: "flex", alignItems: "center", gap: "4rem" }}>
              <div style={{ flex: 1 }}>
                <div style={{
                  display: "inline-block",
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: 50, padding: "6px 16px",
                  color: COLORS.pale, fontSize: "0.78rem",
                  fontWeight: 600, letterSpacing: "0.08em",
                  textTransform: "uppercase", marginBottom: "1.5rem",
                  animation: "fadeUp 0.8s ease both",
                }}>
                  ✦ Azure & AI Consulting
                </div>
                <h1 style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: "clamp(2.4rem, 5.5vw, 4.5rem)",
                  lineHeight: 1.1,
                  color: COLORS.white,
                  marginBottom: "1.5rem",
                  animation: "fadeUp 0.9s ease 0.1s both",
                }}>
                  Azure Architecture,<br />
                  <span style={{ color: COLORS.pale, fontStyle: "italic" }}>Built to Ship</span>
                </h1>
                <p style={{
                  color: "rgba(255,255,255,0.72)",
                  fontSize: "1.1rem", lineHeight: 1.7, maxWidth: 520,
                  marginBottom: "2.5rem",
                  animation: "fadeUp 0.9s ease 0.2s both",
                }}>
                  We design and deploy Azure infrastructure and applied AI systems for teams who need a working system in production — not another slide deck. From landing zone to Microsoft Foundry integration, one team sees it through.
                </p>
                <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", animation: "fadeUp 0.9s ease 0.3s both" }}>
                  <button className="cta-btn cta-primary" onClick={() => scrollTo("services")}>Explore Services →</button>
                  <button className="cta-btn cta-outline" onClick={() => scrollTo("contact")}>Talk to Us</button>
                </div>

              </div>

              <div style={{ flex: "0 0 400px", display: "flex", justifyContent: "center", maxWidth: "100%", animation: "fadeUp 0.9s ease 0.35s both" }}>
                <div className="hero-side-card" style={{
                  borderRadius: "30px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  backdropFilter: "blur(16px)",
                  padding: "2.5rem",
                  display: "flex", flexDirection: "column", gap: "1rem",
                  position: "relative", overflow: "hidden",
                }}>
                  <div style={{ position: "absolute", top: -60, right: -60, width: 200, height: 200, borderRadius: "50%", background: `radial-gradient(circle, ${COLORS.light}22 0%, transparent 70%)` }} />
                  <div style={{ fontSize: "0.7rem", color: COLORS.pale, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                    A typical Nexora Prime deployment
                  </div>
                  <ArchitectureDiagram reducedMotion={reducedMotion} />
                  <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.82rem", lineHeight: 1.6 }}>
                    A client request flows through your app tier into Microsoft Foundry and back to storage — the same pattern we design, secure, and operate for clients.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: 0.5, animation: "bounce 2s infinite" }}>
            <div style={{ width: 1, height: 40, background: "white" }} />
            <span style={{ color: "white", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>Scroll</span>
          </div>
          <style>{`
          @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:none; } }
          @keyframes bounce { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(-8px)} }
        `}</style>
        </section>

        {/* ABOUT */}
        <section id="about" style={{ padding: "7rem 2rem", background: COLORS.white }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
              <FadeIn>
                <div className="about-card" style={{
                  borderRadius: 24, overflow: "hidden", position: "relative",
                  background: `linear-gradient(135deg, ${COLORS.darker} 0%, ${COLORS.primary} 100%)`,
                  padding: "3rem", minHeight: 380,
                  display: "flex", flexDirection: "column", justifyContent: "flex-end",
                }}>
                  <div style={{ position: "absolute", top: 30, right: 30 }}>
                    {[80, 56, 32].map((s, i) => (
                      <div key={i} style={{
                        position: "absolute", width: s, height: s, borderRadius: "50%",
                        border: `1px solid rgba(255,255,255,${0.08 + i * 0.06})`,
                        top: -s / 2, right: -s / 2,
                      }} />
                    ))}
                  </div>
                  <div style={{ marginBottom: "1rem" }}>
                    <IconCloud size={44} color={COLORS.pale} />
                  </div>
                  <h3 style={{ color: COLORS.white, fontFamily: "'DM Serif Display', serif", fontSize: "1.8rem", lineHeight: 1.2, marginBottom: "0.75rem" }}>
                    Your trusted partner<br /><em>in the cloud era</em>
                  </h3>
                  <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.9rem", lineHeight: 1.6 }}>
                    Founded on the belief that technology should accelerate your vision, not complicate it.
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.15}>
                <div>
                  <div style={{ color: COLORS.primary, fontWeight: 700, fontSize: "0.78rem", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "1rem" }}>About Nexora Prime</div>
                  <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(2rem, 3.5vw, 2.8rem)", lineHeight: 1.15, marginBottom: "1.5rem", color: COLORS.text }}>
                    Built for<br /><span style={{ color: COLORS.primary }}>production, not proposals</span>
                  </h2>
                  <p style={{ color: COLORS.muted, lineHeight: 1.8, marginBottom: "1.2rem", fontSize: "0.97rem" }}>
                    Nexora Prime is a specialist Azure and AI consulting practice. We help organizations design, build, and operate cloud solutions that are secure, intelligent, and built to grow with you.
                  </p>
                  <p style={{ color: COLORS.muted, lineHeight: 1.8, marginBottom: "2rem", fontSize: "0.97rem" }}>
                    Every engagement is grounded in deep Microsoft expertise and real-world engineering practice — architecture decisions are made with your business goals in view, not just the technical spec sheet.
                  </p>
                  <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
                    {["Azure Certified", "AI-First Approach", "Agile Delivery"].map((item) => (
                      <div key={item} style={{ display: "flex", alignItems: "center", gap: 8, color: COLORS.text, fontSize: "0.88rem", fontWeight: 500 }}>
                        <span style={{ width: 22, height: 22, borderRadius: "50%", background: COLORS.ghost, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.primary, fontSize: "0.7rem", fontWeight: 700 }}>✓</span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" style={{ padding: "7rem 2rem", background: COLORS.ghost }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <FadeIn>
              <div style={{ textAlign: "center", marginBottom: "4rem" }}>
                <div style={{ color: COLORS.primary, fontWeight: 700, fontSize: "0.78rem", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "1rem" }}>What We Do</div>
                <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(2rem, 3.5vw, 2.8rem)", color: COLORS.text, lineHeight: 1.2, marginBottom: "1rem" }}>
                  Azure & AI consulting<br /><span style={{ color: COLORS.primary }}>for every layer of your stack</span>
                </h2>
                <p style={{ color: COLORS.muted, maxWidth: 540, margin: "0 auto", lineHeight: 1.7, fontSize: "0.97rem" }}>
                  From initial strategy to production operations, we cover every layer of your cloud journey.
                </p>
              </div>
            </FadeIn>
            <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
              {SERVICES.map((s, i) => (
                <FadeIn key={s.title} delay={i * 0.08}>
                  <div className="service-card">
                    <div style={{ marginBottom: "1rem" }}>{s.icon}</div>
                    <h3 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.75rem", color: COLORS.text }}>{s.title}</h3>
                    <p style={{ color: COLORS.muted, fontSize: "0.88rem", lineHeight: 1.7, marginBottom: "1.25rem" }}>{s.desc}</p>
                    <div aria-label={`${s.title} specialties`}>
                      {s.tags.map((tag) => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>


        {/* AI & GxP SOLUTIONS */}
        <section id="gxp" className="gxp-section"
          style={{ padding: "7rem 2rem" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>

            <FadeIn>
              <div style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "4rem",
                alignItems: "center",
                marginBottom: "3.5rem"
              }} className="gxp-grid">

                <div>
                  <div style={{
                    color: COLORS.pale,
                    fontWeight: 700,
                    fontSize: "0.78rem",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    marginBottom: "1rem"
                  }}>
                    Specialized Expertise
                  </div>

                  <h2 style={{
                    fontFamily: "'DM Serif Display', serif",
                    fontSize: "clamp(2rem, 3.5vw, 3rem)",
                    color: COLORS.white,
                    lineHeight: 1.2,
                    marginBottom: "1.5rem"
                  }}>
                    AI & GxP Engineering<br />
                    <em style={{ color: COLORS.pale }}>
                      Built for regulated environments
                    </em>
                  </h2>

                  <p style={{
                    color: "rgba(255,255,255,0.72)",
                    fontSize: "0.97rem",
                    lineHeight: 1.8,
                    maxWidth: 540,
                    marginBottom: "1.5rem"
                  }}>
                    Bringing together enterprise AI, cloud architecture,
                    software validation and quality engineering to help
                    organizations adopt intelligent solutions in regulated
                    environments.
                  </p>

                  <button
                    className="cta-btn cta-primary"
                    onClick={() => scrollTo("contact")}
                  >
                    Discuss a GxP Project →
                  </button>
                </div>

                <div style={{
                  border: "1px solid rgba(168,223,224,0.2)",
                  background: "rgba(255,255,255,0.05)",
                  borderRadius: 24,
                  padding: "2rem"
                }}>
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    marginBottom: "1.5rem"
                  }}>
                    <IconShieldCheck size={36} color={COLORS.pale} />
                    <h3 style={{
                      color: COLORS.white,
                      fontSize: "1.15rem",
                      fontWeight: 700
                    }}>
                      Trustworthy AI Systems
                    </h3>
                  </div>

                  <p style={{
                    color: "rgba(255,255,255,0.65)",
                    fontSize: "0.9rem",
                    lineHeight: 1.8
                  }}>
                    AI adoption in regulated industries requires more than
                    intelligent models. It requires documented testing,
                    risk-based validation, traceability, data integrity
                    and appropriate human oversight.
                  </p>
                </div>
              </div>
            </FadeIn>

            <div className="gxp-grid" style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "1.25rem"
            }}>
              {[
                {
                  title: "AI Quality & Evaluation",
                  desc: "Semantic evaluation, factual accuracy, consistency and systematic testing of AI-powered applications."
                },
                {
                  title: "Validation Engineering",
                  desc: "Support for IQ/OQ/PQ activities, documented testing, validation evidence and risk assessments."
                },
                {
                  title: "Data Integrity & Traceability",
                  desc: "Audit trails, access controls, traceability and reliable data handling across application workflows."
                },
                {
                  title: "GxP Document Intelligence",
                  desc: "Intelligent document processing, information extraction and AI-powered knowledge retrieval."
                }
              ].map((item, i) => (
                <FadeIn key={item.title} delay={i * 0.08}>
                  <div className="gxp-feature">
                    <div style={{ marginBottom: "1rem" }}>
                      <IconShieldCheck size={26} color={COLORS.pale} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>

            <div style={{
              marginTop: "3rem",
              paddingTop: "1.5rem",
              borderTop: "1px solid rgba(255,255,255,0.15)",
              color: "rgba(255,255,255,0.6)",
              fontSize: "0.82rem",
              lineHeight: 1.7
            }}>
              Secure architecture. Risk-based validation.
              Documented testing. Reliable AI systems.
            </div>

          </div>
        </section>


        {/* WHY US */}
        <section id="why-us" style={{
          padding: "7rem 2rem",
          background: `linear-gradient(135deg, ${COLORS.darker} 0%, ${COLORS.primary} 100%)`,
          position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", inset: 0, opacity: 0.04 }}>
            <svg width="100%" height="100%"><defs><pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="white" /></pattern></defs><rect width="100%" height="100%" fill="url(#dots)" /></svg>
          </div>
          <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
            <FadeIn>
              <div style={{ textAlign: "center", marginBottom: "4rem" }}>
                <div style={{ color: COLORS.pale, fontWeight: 700, fontSize: "0.78rem", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "1rem" }}>Why Nexora Prime</div>
                <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(2rem, 3.5vw, 2.8rem)", color: COLORS.white, lineHeight: 1.2 }}>
                  What working with us<br /><em style={{ color: COLORS.pale }}>looks like</em>
                </h2>
              </div>
            </FadeIn>
            <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.5rem", marginBottom: "5rem" }}>
              {WHY_US.map((s, i) => (
                <FadeIn key={s.num} delay={i * 0.1}>
                  <div className="stat-card">
                    <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: "2.6rem", color: COLORS.pale, lineHeight: 1, marginBottom: "0.75rem" }}>{s.num}</div>
                    <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.88rem", lineHeight: 1.4 }}>{s.label}</div>
                  </div>
                </FadeIn>
              ))}
            </div>
            <FadeIn>
              <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
                {[
                  { icon: <IconTarget />, title: "Outcome-Driven", desc: "We measure success by your business results — not compute hours or ticket counts." },
                  { icon: <IconLayers />, title: "Long-Term Partnership", desc: "We stay with you post-launch. Our engagement model is designed for continuity, not handoffs." },
                  { icon: <IconFlask />, title: "Continuous Innovation", desc: "We stay at the frontier of Azure and AI so you benefit from what's new — without the risk." },
                ].map((p, i) => (
                  <FadeIn key={p.title} delay={0.1 + i * 0.1}>
                    <div style={{ padding: "2rem", borderRadius: 16, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)" }}>
                      <div style={{ marginBottom: "0.75rem" }}>{p.icon}</div>
                      <h4 style={{ color: COLORS.white, fontWeight: 700, marginBottom: "0.5rem", fontSize: "1rem" }}>{p.title}</h4>
                      <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.87rem", lineHeight: 1.6 }}>{p.desc}</p>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{ padding: "7rem 2rem", background: COLORS.white }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <FadeIn>
              <div style={{ textAlign: "center", marginBottom: "4rem" }}>
                <div style={{ color: COLORS.primary, fontWeight: 700, fontSize: "0.78rem", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "1rem" }}>Contact</div>
                <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(2rem, 3.5vw, 2.8rem)", color: COLORS.text, lineHeight: 1.2, marginBottom: "1rem" }}>
                  Let's start a<br /><span style={{ color: COLORS.primary }}>conversation</span>
                </h2>
                <p style={{ color: COLORS.muted, maxWidth: 480, margin: "0 auto", lineHeight: 1.7 }}>
                  Whether you're planning a cloud migration, an AI initiative, or just exploring options — we're happy to talk.
                </p>
              </div>
            </FadeIn>

            <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "start" }}>
              {/* Left — contact info */}
              <FadeIn>
                <div className="contact-info-card" style={{
                  borderRadius: 24,
                  background: `linear-gradient(135deg, ${COLORS.darker}, ${COLORS.primary})`,
                  padding: "3rem", color: COLORS.white,
                }}>
                  <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "1.7rem", marginBottom: "1.5rem" }}>Get in touch</h3>
                  <p style={{ color: "rgba(255,255,255,0.7)", lineHeight: 1.7, marginBottom: "2.5rem", fontSize: "0.92rem" }}>
                    Reach us directly by email. We typically respond within one business day and are happy to schedule a free discovery call.
                  </p>
                  <div
                    className="contact-person-row"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "1.25rem",
                      marginBottom: "2rem",
                    }}
                  >
                    <img
                      src="/LI PP.png"
                      alt="Dimitar Iliev"
                      className="person-photo"
                      style={{
                        width: 100,
                        height: 100,
                        borderRadius: "50%",
                        objectFit: "cover",
                        border: "3px solid rgba(255,255,255,0.15)",
                      }}
                    />

                    <div>
                      <div
                        style={{
                          color: COLORS.white,
                          fontSize: "1.15rem",
                          fontWeight: 700,
                          marginBottom: 4,
                        }}
                      >
                        Dimitar Iliev
                      </div>

                      <div
                        style={{
                          color: COLORS.pale,
                          fontSize: "0.9rem",
                          fontWeight: 600,
                        }}
                      >
                        Founder & CEO
                      </div>
                    </div>
                  </div>
                  <div style={{ marginTop: "2.5rem", paddingTop: "2rem", borderTop: "1px solid rgba(255,255,255,0.12)" }}>
                    <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.72rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.75rem" }}>Response time</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#4ade80", display: "block", boxShadow: "0 0 6px #4ade8088" }} />
                      <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.88rem" }}>Usually within 24 hours</span>
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* Right — Formspree form */}
              <FadeIn delay={0.15}>
                <div className="contact-form-card" style={{ background: COLORS.ghost, borderRadius: 24, padding: "3rem" }}>
                  <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "1.4rem", color: COLORS.text, marginBottom: "0.5rem" }}>Start a project</h3>
                  <p style={{ color: COLORS.muted, fontSize: "0.88rem", marginBottom: "2rem" }}>Tell us about your project and we'll get back to you.</p>

                  {formStatus === "success" ? (
                    <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
                      <div style={{ marginBottom: "1rem", display: "flex", justifyContent: "center" }}>
                        <IconShieldCheck size={44} color={COLORS.primary} />
                      </div>
                      <h4 style={{ color: COLORS.text, marginBottom: "0.5rem", fontSize: "1.1rem" }}>Message sent!</h4>
                      <p style={{ color: COLORS.muted, fontSize: "0.88rem" }}>We'll get back to you within 24 hours.</p>
                      <button
                        onClick={() => setFormStatus("idle")}
                        style={{ marginTop: "1.5rem", background: "none", border: "none", color: COLORS.primary, fontWeight: 600, cursor: "pointer", fontSize: "0.88rem" }}
                      >Send another message</button>
                    </div>
                  ) : (
                    <>
                      {[
                        { label: "Your name", name: "name", type: "text", placeholder: "Jane Smith" },
                        { label: "Your email", name: "email", type: "email", placeholder: "jane@company.com" },
                        { label: "Company", name: "company", type: "text", placeholder: "Company name" },
                      ].map(({ label, name, type, placeholder }) => (
                        <div key={name} style={{ marginBottom: "1.25rem" }}>
                          <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: COLORS.text, marginBottom: 6, letterSpacing: "0.02em" }}>{label}</label>
                          <input
                            type={type}
                            name={name}
                            placeholder={placeholder}
                            value={formData[name]}
                            onChange={(e) => setFormData({ ...formData, [name]: e.target.value })}
                            style={{
                              width: "100%", padding: "0.75rem 1rem",
                              border: `1.5px solid ${COLORS.pale}`, borderRadius: 10,
                              fontFamily: "'Sora', sans-serif", fontSize: "0.9rem",
                              background: COLORS.white, color: COLORS.text, outline: "none",
                              transition: "border-color 0.2s",
                            }}
                            onFocus={(e) => e.target.style.borderColor = COLORS.primary}
                            onBlur={(e) => e.target.style.borderColor = COLORS.pale}
                          />
                        </div>
                      ))}
                      <div style={{ marginBottom: "2rem" }}>
                        <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: COLORS.text, marginBottom: 6 }}>Message</label>
                        <textarea
                          name="message"
                          rows={4}
                          placeholder="Tell us about your project, goals, or questions..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          style={{
                            width: "100%", padding: "0.75rem 1rem",
                            border: `1.5px solid ${COLORS.pale}`, borderRadius: 10,
                            fontFamily: "'Sora', sans-serif", fontSize: "0.9rem",
                            background: COLORS.white, color: COLORS.text,
                            outline: "none", resize: "vertical",
                            transition: "border-color 0.2s",
                          }}
                          onFocus={(e) => e.target.style.borderColor = COLORS.primary}
                          onBlur={(e) => e.target.style.borderColor = COLORS.pale}
                        />
                      </div>
                      <button
                        onClick={handleSubmit}
                        disabled={formStatus === "sending" || !formData.email}
                        className="cta-btn cta-teal"
                        style={{ width: "100%", justifyContent: "center" }}
                      >
                        {formStatus === "sending" ? "Sending..." : "Send Message →"}
                      </button>
                      {formStatus === "error" && (
                        <p style={{ color: "#e05252", fontSize: "0.8rem", textAlign: "center", marginTop: "1rem" }}>
                          Something went wrong. Please email us directly.
                        </p>
                      )}
                    </>
                  )}
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{ background: COLORS.darker, padding: "3rem 2rem", color: "rgba(255,255,255,0.5)", fontSize: "0.85rem" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div className="footer-grid" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <img src="/favicon.ico" alt="Nexora Prime" className="logo-mark" style={{ borderRadius: "10px", objectFit: "contain" }} />
                <span
                  style={{
                    color: COLORS.white,
                    fontFamily: "'Michroma', sans-serif",
                    fontWeight: 400,
                    fontSize: "0.95rem",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                  }}
                >
                  Nexora Prime
                </span>
              </div>
              <div>© {new Date().getFullYear()} Nexora Prime. Azure AI, Cloud &amp; GxP Engineering.</div>
              <div className="footer-links" style={{ display: "flex", gap: "2rem" }}>
                {NAV_LINKS.map((l) => (
                  <button key={l} onClick={() => scrollTo(l.toLowerCase().replace(" ", "-"))}
                    style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.45)", fontSize: "0.82rem", transition: "color 0.2s" }}
                    onMouseOver={(e) => e.target.style.color = COLORS.pale}
                    onMouseOut={(e) => e.target.style.color = "rgba(255,255,255,0.45)"}
                  >{l}</button>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}