
import React, { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, useGSAP);
import {
  BUSINESS,
  whatsappUrl,
  phoneUrl,
  emailUrl
} from "./config";

// SERVICES
const services = [
  {
    icon: "bi-window",
    title: "Website Design",
    text: "Brand-aligned pages built to make your offer clear and easy to explore.",
    tag: "Design with purpose"
  },
  {
    icon: "bi-code-slash",
    title: "Website Development",
    text: "Responsive, maintainable websites built around your business needs.",
    tag: "Build for the web"
  },
  {
    icon: "bi-braces",
    title: "React Development",
    text: "Component-based web experiences for interactive and growing projects.",
    tag: "Flexible foundations"
  },
  {
    icon: "bi-wordpress",
    title: "WordPress Development",
    text: "Manageable WordPress websites with a structure suited to your content.",
    tag: "Manage with confidence"
  },
  {
    icon: "bi-bag-check",
    title: "E-commerce Websites",
    text: "Online stores planned for clear product discovery and smoother checkout.",
    tag: "Bring your store online"
  },
  {
    icon: "bi-cart-check",
    title: "WooCommerce",
    text: "Flexible product, cart and checkout experiences powered by WooCommerce.",
    tag: "A store that fits"
  },
  {
    icon: "bi-window-stack",
    title: "Landing Pages",
    text: "Focused campaign pages with a clear message and next step.",
    tag: "Focus the journey"
  },
  {
    icon: "bi-search",
    title: "Search Engine Optimization",
    text: "On-page SEO foundations that help search engines understand your site.",
    tag: "Improve discoverability"
  },
  {
    icon: "bi-geo-alt",
    title: "Local SEO",
    text: "Useful local search improvements for businesses serving nearby customers.",
    tag: "Reach your local area"
  },
  {
    icon: "bi-megaphone",
    title: "Social Media Marketing",
    text: "Thoughtful social content and campaign support for a consistent presence.",
    tag: "Show up consistently"
  },
  {
    icon: "bi-palette",
    title: "Digital Branding",
    text: "A cohesive visual identity across your website and digital touchpoints.",
    tag: "Make it recognisable"
  },
  {
    icon: "bi-tools",
    title: "Maintenance & Support",
    text: "Practical updates and ongoing assistance to keep your site in good shape.",
    tag: "Support beyond launch"
  }
];

const serviceImages = [
  "/stitch/image_2.jpg",
  "/stitch/image_3.jpg",
  "/stitch/image_4.jpg",
  "/stitch/image_5.jpg",
  "/stitch/image_3.jpg",
  "/stitch/image_6.jpg",
  "/stitch/image_2.jpg",
  "/stitch/image_1.jpg",
  "/stitch/image_7.jpg",
  "/stitch/image_5.jpg",
  "/stitch/image_8.jpg",
  "/stitch/image_9.jpg"
];

// PORTFOLIO CONCEPTS
const projects = [
  {
    number: "01",
    type: "BUSINESS WEBSITE",
    title: "Professional services",
    desc: "A considered business website concept with clear service information and enquiry paths.",
    image: "/stitch/image_2.jpg"
  },
  {
    number: "02",
    type: "E-COMMERCE",
    title: "Boutique storefront",
    desc: "A sample store concept for presenting products and guiding customers through a purchase.",
    image: "/stitch/image_3.jpg"
  },
  {
    number: "03",
    type: "HOME DECOR",
    title: "Interiors & living",
    desc: "A visual catalog concept for showcasing spaces, products and design services.",
    image: "/stitch/image_4.jpg"
  },
  {
    number: "04",
    type: "RESTAURANT",
    title: "Restaurant experience",
    desc: "A welcoming restaurant website concept with useful menu and visit information.",
    image: "/stitch/image_5.jpg"
  },
  {
    number: "05",
    type: "HEALTHCARE",
    title: "Care & wellness",
    desc: "A clinic website concept that helps visitors find care information and contact details.",
    image: "/stitch/image_7.jpg"
  },
  {
    number: "06",
    type: "REAL ESTATE",
    title: "Property showcase",
    desc: "A property website concept for exploring listings, locations and enquiry options.",
    image: "/stitch/image_6.jpg"
  }
];

// WORK PROCESS
const process = [
  ["01", "Discover", "We learn about your business, audience, goals and what the website needs to achieve."],
  ["02", "Plan & design", "We map the pages and shape a visual direction around your brand."],
  ["03", "Build", "We develop the website and make sure it works across common screen sizes."],
  ["04", "Review & launch", "We test the key pages, collect your feedback and prepare the site for launch."]
];

// GSAP SCROLL REVEAL
function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const node = ref.current;
      if (!node) return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) {
        gsap.set(node, { clearProps: "all" });
        return;
      }

      gsap.fromTo(
        node,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          delay: delay / 1000,
          ease: "power3.out",
          scrollTrigger: {
            trigger: node,
            start: "top 88%",
            once: true
          }
        }
      );
    },
    { scope: ref, dependencies: [delay], revertOnUpdate: true }
  );

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

// ORIGINAL BUSINESS LOGO
function Logo({ light = false }) {
  return (
    <a
      className={`brand-lockup ${light ? "brand-light" : ""}`}
      href="#home"
      aria-label="Bright Business Agency home"
    >
      <img
        src="/bright-business-logo.webp"
        alt="Bright Business - Bringing Your Business to Light"
        className="brand-logo-img"
      />
    </a>
  );
}

function SplitText({ children }) {
  return (
    <span aria-hidden="true" className="split-text">
      {Array.from(children).map((character, index) => (
        <span className="split-char" key={`${character}-${index}`}>
          {character === " " ? "\u00a0" : character}
        </span>
      ))}
    </span>
  );
}

// HEADER
function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");
  const menuButtonRef = useRef(null);

  const links = [
    ["Home", "#home"],
    ["Services", "#services"],
    ["Our work", "#work"],
    ["Expertise", "#our-approach"],
    ["Process", "#process"],
    ["Industries", "#industries"],
    ["Contact", "#contact"]
  ];

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    const sections = links
      .map(([, href]) => document.querySelector(href))
      .filter(Boolean);
    if (!("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries.find((entry) => entry.isIntersecting);
        if (visibleSection) setActiveLink(`#${visibleSection.target.id}`);
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="navbar navbar-expand-lg container py-3" aria-label="Main navigation">
        <Logo />

        <button
          className="navbar-toggler custom-toggler"
          type="button"
          aria-label="Toggle navigation"
          aria-controls="primary-navigation"
          aria-expanded={open}
          ref={menuButtonRef}
          onClick={() => setOpen(!open)}
          onKeyDown={(event) => {
            if (event.key === "Escape" && open) setOpen(false);
          }}
        >
          <i className={`bi ${open ? "bi-x-lg" : "bi-list"}`} />
        </button>

        <div
          className={`collapse navbar-collapse ${open ? "show" : ""}`}
          id="primary-navigation"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setOpen(false);
              menuButtonRef.current?.focus();
            }
          }}
        >
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-4">
            {links.map(([label, href]) => (
              <li className="nav-item" key={label}>
                <a
                  className={`nav-link ${activeLink === href ? "is-active" : ""}`}
                  href={href}
                  aria-current={activeLink === href ? "location" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}

            <li className="nav-item ms-lg-2">
              <a
                className="btn btn-nav magnetic-button"
                href="#contact"
                onClick={() => setOpen(false)}
              >
                Let's talk
                <i className="bi bi-arrow-up-right ms-1" />
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

// HERO VISUAL
function HeroVisual() {
  const slides = [
    "/stitch/image_1.jpg",
    "/stitch/image_2.jpg",
    "/stitch/image_8.jpg"
  ];
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const moveSlide = (direction) => {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length);
  };

  const handleParallax = (event) => {
    if (event.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    gsap.to(event.currentTarget.querySelector(".browser-window"), {
      x: x * 14,
      rotateY: -8 + x * 5,
      rotateX: 3 - y * 4,
      duration: 0.7,
      overwrite: "auto",
      ease: "power3.out"
    });
    gsap.to(event.currentTarget.querySelector(".mobile-window"), {
      x: -x * 20,
      y: -y * 12,
      duration: 0.7,
      overwrite: "auto",
      ease: "power3.out"
    });
  };

  const resetParallax = (event) => {
    gsap.to(event.currentTarget.querySelector(".browser-window"), {
      x: 0,
      rotateY: -8,
      rotateX: 3,
      duration: 0.9,
      ease: "power3.out"
    });
    gsap.to(event.currentTarget.querySelector(".mobile-window"), {
      x: 0,
      y: 0,
      duration: 0.9,
      ease: "power3.out"
    });
  };

  return (
    <div
      className="hero-visual"
      role="region"
      aria-label="Website design showcase"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerMove={handleParallax}
      onPointerLeave={(event) => {
        setPaused(false);
        resetParallax(event);
      }}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") moveSlide(-1);
        if (event.key === "ArrowRight") moveSlide(1);
      }}
    >
      <div className="visual-glow" />
      <div className="hero-photo-slider" aria-label="Website design and business photography">
        {slides.map((slide, index) => (
          <div
            key={slide}
            className={`hero-photo ${index === activeSlide ? "is-active" : ""}`}
            style={{ backgroundImage: `url('${slide}')` }}
            aria-hidden={index !== activeSlide}
          />
        ))}
        <div className="hero-photo-caption"><span className="hero-photo-live" /> DESIGN THAT MOVES BUSINESS FORWARD</div>
      </div>
      <div className="hero-slider-controls" aria-label="Hero image controls">
        <button type="button" onClick={() => moveSlide(-1)} aria-label="Previous hero image">
          <i className="bi bi-arrow-left" />
        </button>
        <div className="hero-slider-dots" aria-label="Choose hero image">
          {slides.map((slide, index) => (
            <button
              type="button"
              key={slide}
              className={index === activeSlide ? "is-active" : ""}
              onClick={() => setActiveSlide(index)}
              aria-label={`Show hero image ${index + 1}`}
              aria-current={index === activeSlide ? "true" : undefined}
            />
          ))}
        </div>
        <button type="button" onClick={() => moveSlide(1)} aria-label="Next hero image">
          <i className="bi bi-arrow-right" />
        </button>
      </div>

      <div className="floating-chip chip-top" aria-hidden="true">
        <span className="chip-dot" />
        Thoughtful design
      </div>

      <div className="browser-window" aria-hidden="true">
        <div className="browser-bar">
          <span />
          <span />
          <span />
          <div className="browser-address">yourbusiness.com</div>
        </div>

        <div className="browser-content">
          <div className="mock-nav">
            <b>YOUR BRAND</b>
            <div>
              <i />
              <i />
              <i />
            </div>
          </div>

          <div className="mock-hero">
            <div className="mock-copy">
              <small>MADE FOR WHAT'S NEXT</small>
              <b>
                Make your
                <br />
                next move.
              </b>
              <span />
              <em />
            </div>

            <div className="mock-art">
              <div className="art-circle" />
              <div className="art-block" />
              <div className="art-line" />
            </div>
          </div>

          <div className="mock-cards">
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>

      <div className="mobile-window" aria-hidden="true">
        <div className="mobile-speaker" />
        <div className="mobile-brand" />
        <div className="mobile-image">
          <span />
        </div>
        <div className="mobile-lines">
          <i />
          <i />
          <i />
        </div>
        <div className="mobile-button" />
      </div>

      <div className="floating-chip chip-bottom" aria-hidden="true">
        <i className="bi bi-phone" />
        Responsive by design
      </div>

      <div className="visual-spark spark-one">✳</div>
      <div className="visual-spark spark-two">✦</div>
    </div>
  );
}

// SECTION HEADING
function SectionHeading({
  eyebrow,
  title,
  text,
  centered = false
}) {
  return (
    <div
      className={`section-heading ${
        centered ? "text-center mx-auto" : ""
      }`}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

// CONTACT FORM
function ContactForm() {
  return (
    <form
      name="project-enquiry"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      action="/success.html"
      className="contact-form"
    >
      <input
        type="hidden"
        name="form-name"
        value="project-enquiry"
      />

      <p className="d-none">
        <label>
          Don't fill this out:
          <input name="bot-field" />
        </label>
      </p>

      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label" htmlFor="name">
            Your name
          </label>
          <input
            className="form-control"
            id="name"
            name="name"
            placeholder="e.g. Rahul Sharma"
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label" htmlFor="business">
            Business name
          </label>
          <input
            className="form-control"
            id="business"
            name="business"
            placeholder="Your business name"
          />
        </div>

        <div className="col-md-6">
          <label className="form-label" htmlFor="email">
            Email address
          </label>
          <input
            className="form-control"
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label" htmlFor="phone">
            Phone / WhatsApp
          </label>
          <input
            className="form-control"
            id="phone"
            name="phone"
            type="tel"
            placeholder="+91"
          />
        </div>

        <div className="col-12">
          <label className="form-label" htmlFor="service">
            What do you need?
          </label>

          <select
            className="form-select"
            id="service"
            name="service"
            defaultValue=""
            required
          >
            <option value="" disabled>
              Select a service
            </option>
            <option>New business website</option>
            <option>E-commerce website</option>
            <option>Website redesign</option>
            <option>Landing page</option>
            <option>Website maintenance</option>
            <option>React website development</option>
            <option>WordPress development</option>
            <option>WooCommerce development</option>
            <option>Search engine optimization</option>
            <option>Local SEO</option>
            <option>Social media marketing</option>
            <option>Digital branding</option>
            <option>Not sure yet</option>
          </select>
        </div>

        <div className="col-12">
          <label className="form-label" htmlFor="message">
            Tell us a little about your project
          </label>
          <textarea
            className="form-control"
            id="message"
            name="message"
            rows="4"
            placeholder="What does your business do, and what would you like your website to achieve?"
          />
        </div>

        <div className="col-12">
          <button
            className="btn btn-orange btn-lg w-100"
            type="submit"
          >
            Send project enquiry
            <i className="bi bi-arrow-up-right ms-2" />
          </button>

          <small className="form-note">
            Your details will only be used to respond to your enquiry.
          </small>
        </div>
      </div>
    </form>
  );
}

function PortfolioSection() {
  const railRef = useRef(null);

  const moveRail = (direction) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({
      left: direction * Math.min(rail.clientWidth * 0.82, 520),
      behavior: "smooth"
    });
  };

  return (
    <section className="work-section section-space" id="work">
      <div className="container">
        <Reveal>
          <div className="portfolio-heading">
            <SectionHeading
              eyebrow="SELECTED DESIGN CONCEPTS"
              title={<>Good ideas deserve<br /><span>great execution.</span></>}
              text="Explore the kinds of digital experiences we can create for different business needs."
            />
            <div className="portfolio-heading-actions">
              <span className="concept-note"><i className="bi bi-info-circle" /> Design concepts, not client work</span>
              <div className="portfolio-controls">
                <button type="button" onClick={() => moveRail(-1)} aria-label="Scroll portfolio left">
                  <i className="bi bi-arrow-left" />
                </button>
                <button type="button" onClick={() => moveRail(1)} aria-label="Scroll portfolio right">
                  <i className="bi bi-arrow-right" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
        <div className="portfolio-rail" ref={railRef} aria-label="Website design concepts" tabIndex="0">
          {projects.map((project, index) => (
            <Reveal className="portfolio-item" delay={index * 55} key={project.number}>
              <article className="project-card">
                <div className="project-image">
                  <img
                    src={project.image}
                    alt={`${project.type.toLowerCase()} website design concept`}
                    loading="lazy"
                    decoding="async"
                    width="720"
                    height="500"
                  />
                  <span className="project-concept-label">DESIGN CONCEPT</span>
                  <span className="project-image-arrow" aria-hidden="true"><i className="bi bi-arrow-up-right" /></span>
                </div>
                <div className="project-info">
                  <div className="project-meta">
                    <span className="project-type">{project.type}</span>
                    <span className="project-number">{project.number}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="portfolio-scroll-note"><i className="bi bi-arrow-left-right" /> DRAG OR SCROLL TO EXPLORE</div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="about-section section-space" id="about">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <Reveal>
              <div className="about-visual" role="img" aria-label="Bright Business Agency team collaborating on a digital project">
                <div className="about-orbit orbit-one" />
                <div className="about-orbit orbit-two" />
                <div className="about-center">
                  <i className="bi bi-brightness-high-fill" />
                  <span>BRIGHT<br />BUSINESS</span>
                </div>
                <div className="about-float float-a">
                  <i className="bi bi-layout-text-window-reverse" />
                  Thoughtful layouts
                </div>
                <div className="about-float float-b">
                  <i className="bi bi-phone" />
                  Responsive builds
                </div>
                <div className="about-star" aria-hidden="true">✳</div>
              </div>
            </Reveal>
          </div>
          <div className="col-lg-6">
            <Reveal delay={100}>
              <div className="about-copy">
                <SectionHeading
                  eyebrow="ABOUT BRIGHT BUSINESS AGENCY"
                  title={<>More than websites.<br /><span>We build digital experiences.</span></>}
                />
                <p>
                  Based in Panchkula and serving businesses across Chandigarh,
                  Mohali and Zirakpur, we help brands build a clear, confident
                  presence online through thoughtful design and practical
                  digital solutions.
                </p>
                <p>
                  Every business has a distinct story. We take time to
                  understand yours, then shape a useful website around your
                  customers, services and goals.
                </p>
                <div className="about-points">
                  <div><i className="bi bi-check2-circle" /> Personal, straightforward communication</div>
                  <div><i className="bi bi-check2-circle" /> Designs shaped around your business</div>
                  <div><i className="bi bi-check2-circle" /> Clear scope and project expectations</div>
                </div>
                <a href="#our-approach" className="text-link mt-4 d-inline-flex">
                  See how we work <i className="bi bi-arrow-up-right" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// INTERACTIVE BUILD STORY — pinned desktop scroll sequence
function BuildStory() {
  const stages = [
    { n: "01", title: "Discover", kicker: "START WITH THE WHY", copy: "We get to know your business, your customers and what a successful website needs to do.", visual: "discover", icon: "bi-compass" },
    { n: "02", title: "Shape the experience", kicker: "MAKE IT MAKE SENSE", copy: "We organise the content, page structure and visual direction before development begins.", visual: "shape", icon: "bi-bezier2" },
    { n: "03", title: "Bring it to life", kicker: "DESIGN MEETS DEVELOPMENT", copy: "Your website takes shape with responsive layouts, purposeful interactions and considered details.", visual: "build", icon: "bi-code-slash" },
    { n: "04", title: "Ready for what’s next", kicker: "REFINE, TEST, LAUNCH", copy: "We review the experience across screens, refine the details and help you prepare for launch.", visual: "launch", icon: "bi-rocket-takeoff" }
  ];
  return (
    <section className="build-flow-section" id="our-approach">
      <div className="build-flow-top container">
        <span className="eyebrow"><i className="bi bi-stars" /> THE BRIGHT BUILD METHOD</span>
        <h2>From first thought<br/><em>to fully formed.</em></h2>
        <p>A clear, collaborative process. One thoughtful step at a time.</p>
      </div>
      <div className="build-flow-viewport">
        <div className="build-flow-track">
          {stages.map((stage) => (
            <article className={`build-stage stage-${stage.visual}`} key={stage.n}>
              <div className="build-stage-copy">
                <span className="build-stage-kicker">{stage.n} / {stage.kicker}</span>
                <h3>{stage.title}</h3>
                <p>{stage.copy}</p>
                <a href="#contact">Talk about your project <i className="bi bi-arrow-up-right"/></a>
              </div>
              <div className={`build-stage-art art-${stage.visual}`} aria-hidden="true">
                <div className="art-orbit art-orbit-a"/><div className="art-orbit art-orbit-b"/>
                <div className="art-window">
                  <div className="art-window-bar"><i/><i/><i/><span>brightbusiness.studio</span></div>
                  <div className="art-window-body">
                    <div className="art-skeleton-line short"/><div className="art-skeleton-title"/><div className="art-skeleton-line"/><div className="art-skeleton-line medium"/>
                    <div className="art-skeleton-button"/><div className="art-skeleton-image"><i className={`bi ${stage.icon}`}/></div>
                  </div>
                </div>
                <span className="art-floating-label">{stage.visual === "discover" ? "THE BIG IDEA" : stage.visual === "shape" ? "STRUCTURE + STYLE" : stage.visual === "build" ? "BUILT WITH CARE" : "READY TO GO"}</span>
                <span className="art-big-number">{stage.n}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="build-flow-footer container"><span>SCROLL TO MOVE THROUGH THE PROCESS</span><div className="build-progress"><i/></div><span>01 — 04</span></div>
    </section>
  );
}

function CapabilityShowcase() {
  const items = [
    ["bi-phone", "Responsive by default", "A considered experience on phones, tablets and desktops."],
    ["bi-lightning-charge", "Performance minded", "Lean assets and thoughtful implementation for a smoother experience."],
    ["bi-universal-access", "Usability first", "Clear navigation, readable content and accessible interaction patterns."],
    ["bi-search", "Search-ready foundations", "Semantic structure and on-page essentials to support discoverability."]
  ];
  return (
    <section className="capability-section section-space" id="capabilities">
      <div className="container">
        <div className="capability-heading"><div><span className="eyebrow">THE DETAILS MATTER</span><h2>Beautiful is good.<br/><em>Useful is better.</em></h2></div><p>Every interaction has a job. Every section has a reason to be there. We bring the visual and practical sides of your website together.</p></div>
        <div className="capability-grid">{items.map(([icon,title,copy],i)=><article className="capability-card" key={title}><span className="capability-index">0{i+1}</span><div className="capability-icon"><i className={`bi ${icon}`}/></div><h3>{title}</h3><p>{copy}</p><span className="capability-arrow"><i className="bi bi-arrow-up-right"/></span></article>)}</div>
      </div>
    </section>
  );
}

// MAIN WEBSITE
export default function App() {
  const pageRef = useRef(null);

  useGSAP(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = pageRef.current;
    if (!root || reduceMotion) return;

    const heroChars = root.querySelectorAll(".hero-title .split-char");
    gsap.from(heroChars, {
      yPercent: 115,
      rotateX: -65,
      autoAlpha: 0,
      duration: 0.9,
      stagger: 0.018,
      ease: "power4.out",
      delay: 0.15
    });
    gsap.from(".hero-kicker", { y: 16, autoAlpha: 0, duration: 0.7, ease: "power3.out" });
    gsap.from(".hero-lead, .hero-actions, .hero-proof", {
      y: 20,
      autoAlpha: 0,
      duration: 0.75,
      stagger: 0.13,
      delay: 0.45,
      ease: "power3.out"
    });
    gsap.from(".hero-visual", {
      x: 55,
      rotateY: -8,
      autoAlpha: 0,
      duration: 1.15,
      delay: 0.25,
      ease: "power3.out"
    });

    const progressBar = root.querySelector(".scroll-progress span");
    if (progressBar) {
      gsap.fromTo(
        progressBar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: document.documentElement, start: "top top", end: "max", scrub: 0.2 }
        }
      );
    }

    const flowTrack = root.querySelector(".build-flow-track");
    const flowViewport = root.querySelector(".build-flow-viewport");
    if (flowTrack && flowViewport && window.matchMedia("(min-width: 1100px)").matches) {
      const panels = gsap.utils.toArray(".build-stage", root);
      const horizontalTween = gsap.to(flowTrack, {
        x: () => -(flowTrack.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: flowViewport,
          pin: true,
          scrub: 0.8,
          start: "top top+=80",
          end: () => `+=${flowTrack.scrollWidth - window.innerWidth}`,
          invalidateOnRefresh: true
        }
      });
      panels.forEach((panel) => {
        gsap.from(panel.querySelector(".build-stage-copy"), {
          y: 35,
          autoAlpha: 0,
          duration: 0.7,
          scrollTrigger: {
            trigger: panel,
            containerAnimation: horizontalTween,
            start: "left 75%",
            toggleActions: "play none none reverse"
          }
        });
      });
    }

    gsap.utils.toArray(".service-card, .capability-card", root).forEach((card) => {
      const moveCard = (event) => {
        if (event.pointerType === "touch") return;
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        gsap.to(card, {
          rotationY: x * 5,
          rotationX: -y * 4,
          transformPerspective: 900,
          duration: 0.35,
          overwrite: "auto",
          ease: "power2.out"
        });
      };
      const resetCard = () => gsap.to(card, { rotationY: 0, rotationX: 0, duration: 0.6, ease: "power3.out" });
      card.addEventListener("pointermove", moveCard);
      card.addEventListener("pointerleave", resetCard);
      card.addEventListener("pointercancel", resetCard);
    });

    gsap.utils.toArray(".portfolio-item", root).forEach((card, index) => {
      gsap.from(card, {
        y: 44,
        autoAlpha: 0,
        duration: 0.75,
        delay: (index % 3) * 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: card, start: "top 88%", once: true }
      });
    });
    gsap.utils.toArray(".process-card", root).forEach((card, index) => {
      gsap.from(card, {
        y: 35,
        autoAlpha: 0,
        duration: 0.65,
        delay: index * 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: card, start: "top 88%", once: true }
      });
    });
    gsap.utils.toArray(".project-image, .approach-image", root).forEach((image) => {
      gsap.fromTo(
        image,
        { clipPath: "inset(0 0 100% 0 round 20px)" },
        {
          clipPath: "inset(0 0 0% 0 round 20px)",
          duration: 1.15,
          ease: "power3.inOut",
          scrollTrigger: { trigger: image, start: "top 82%", once: true }
        }
      );
    });
    gsap.to(".hero-photo-slider", {
      yPercent: 8,
      scale: 0.97,
      ease: "none",
      scrollTrigger: { trigger: ".hero-section", start: "top top", end: "bottom top", scrub: 0.8 }
    });
    gsap.to(".promise-image", {
      yPercent: -5,
      ease: "none",
      scrollTrigger: { trigger: ".promise-section", start: "top bottom", end: "bottom top", scrub: 1 }
    });
    gsap.to(".approach-image", {
      yPercent: -5,
      ease: "none",
      scrollTrigger: { trigger: ".approach-section", start: "top bottom", end: "bottom top", scrub: 1 }
    });

    const magneticCleanups = [];
    root.querySelectorAll(".magnetic-button").forEach((button) => {
      const onMove = (event) => {
        if (event.pointerType === "touch") return;
        const bounds = button.getBoundingClientRect();
        gsap.to(button, {
          x: (event.clientX - bounds.left - bounds.width / 2) * 0.12,
          y: (event.clientY - bounds.top - bounds.height / 2) * 0.12,
          duration: 0.35,
          overwrite: "auto",
          ease: "power3.out"
        });
      };
      const onLeave = () => gsap.to(button, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.45)" });
      button.addEventListener("pointermove", onMove);
      button.addEventListener("pointerleave", onLeave);
      magneticCleanups.push(() => {
        button.removeEventListener("pointermove", onMove);
        button.removeEventListener("pointerleave", onLeave);
      });
    });
    return () => magneticCleanups.forEach((cleanup) => cleanup());
  }, { scope: pageRef, dependencies: [], revertOnUpdate: true });

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1,
      anchors: true
    });

    const raf = (time) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="app-shell" ref={pageRef}>
      <Header />

      <main>
        <div className="scroll-progress" aria-hidden="true"><span /></div>

        {/* HERO SECTION */}
        <section className="hero-section" id="home">
          <div className="hero-grid" />

          <div className="container hero-container">
            <div className="row align-items-center gy-5">
              <div className="col-lg-6">
                <Reveal>
                  <div className="hero-copy">
                    <div className="hero-kicker">
                      <span />
                      WEBSITE DESIGN & DEVELOPMENT
                      <span className="kicker-line" />
                    </div>

                    <h1
                      className="hero-title"
                      aria-label="Your business deserves a brilliant digital presence."
                    >
                      <span className="hero-title-row"><SplitText>Your business</SplitText></span>
                      <span className="hero-title-row"><SplitText>deserves a</SplitText></span>
                      <span className="hero-title-row hero-title-accent"><SplitText>brilliant digital</SplitText></span>
                      <span className="hero-title-row hero-title-accent"><SplitText>presence.</SplitText></span>
                    </h1>

                    <p className="hero-lead">
                      We create modern, professional websites that help
                      businesses build trust, showcase what they do and
                      make it easier for customers to get in touch.
                    </p>

                    <div className="d-flex flex-wrap gap-3 hero-actions">
                      <a href="#contact" className="btn btn-orange btn-lg magnetic-button">
                        Start your project
                        <i className="bi bi-arrow-up-right ms-2" />
                      </a>

                      <a
                        href="#work"
                        className="btn btn-outline-light btn-lg"
                      >
                        Explore our work
                      </a>
                    </div>

                    <div className="hero-proof">
                      <div className="proof-icon">
                        <i className="bi bi-geo-alt" />
                      </div>
                      <span>
                        Working with businesses across
                        <br />
                        <strong>
                          Panchkula · Chandigarh · Mohali · Zirakpur
                        </strong>
                      </span>
                    </div>
                  </div>
                </Reveal>
              </div>

              <div className="col-lg-6">
                <Reveal delay={140}>
                  <HeroVisual />
                </Reveal>
              </div>
            </div>
          </div>

          <div className="hero-bottom">
            <div className="container d-flex justify-content-between align-items-center">
              <span>BUILT AROUND YOUR BUSINESS</span>
              <a href="#services">
                Scroll to explore
                <i className="bi bi-arrow-down ms-2" />
              </a>
            </div>
          </div>
        </section>

        {/* TRUST MARQUEE */}
        <section className="intro-strip">
          <div className="container">
            <div className="marquee-label">A BRIGHTER DIGITAL PRESENCE STARTS HERE</div>
            <div className="marquee-viewport" aria-label="Our digital services">
              <div className="marquee-track">
                {[0, 1].map((copy) => (
                  <div className="marquee-group" key={copy} aria-hidden={copy === 1}>
                    {["Website design", "Web development", "E-commerce", "SEO foundations", "Digital branding", "Social media"].map((item) => (
                      <span className="marquee-item" key={`${copy}-${item}`}>
                        {item}<i className="bi bi-asterisk" />
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <AboutSection />

        {/* SERVICES SECTION */}
        <section
          className="section-space services-section"
          id="services"
        >
          <div className="container">
            <Reveal>
              <SectionHeading
                eyebrow="WHAT WE DO"
                title={
                  <>
                    Digital foundations for
                    <br />
                    <span>growing businesses.</span>
                  </>
                }
                text="From your first website to a complete refresh, we bring your business online with clarity and care."
              />
            </Reveal>

            <div className="row g-4 mt-2">
              {services.map((service, i) => (
                <div className="col-md-6 col-lg-4" key={service.title}>
                  <Reveal delay={i * 65}>
                    <article className="service-card h-100">
                      <div className="service-photo-wrap"><img src={serviceImages[i]} alt={`${service.title} visual`} loading="lazy"/><span className="service-photo-glow"/></div>
                      <div className="service-card-top">
                        <span className="service-icon">
                          <i className={`bi ${service.icon}`} />
                        </span>
                        <span className="service-number">
                          0{i + 1}
                        </span>
                      </div>

                      <div className="service-tag">{service.tag}</div>
                      <h3>{service.title}</h3>
                      <p>{service.text}</p>

                      <a href="#contact" className="text-link">
                        Discuss this service
                        <i className="bi bi-arrow-up-right" />
                      </a>
                    </article>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>

        <BuildStory />

        <PortfolioSection />

        {/* PROCESS SECTION */}
        <section className="process-section section-space" id="process">
          <div className="container">
            <Reveal>
              <SectionHeading
                eyebrow="HOW WE WORK"
                title={
                  <>
                    Clear steps. No
                    <br />
                    <span>unnecessary complexity.</span>
                  </>
                }
                text="You'll know what happens next, from the first conversation to launch."
              />
            </Reveal>

            <div className="row g-4 mt-2">
              {process.map(([number, title, text], i) => (
                <div className="col-sm-6 col-lg-3" key={number}>
                  <Reveal delay={i * 75}>
                    <div className="process-card">
                      <span className="process-number">{number}</span>
                      <div className="process-line" />
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* IMPACT / STATS SECTION */}
        <section className="impact-section section-space" id="why-us">
          <div className="container">
            <div className="row align-items-end g-4 mb-5">
              <div className="col-lg-7"><Reveal><SectionHeading eyebrow="THE BRIGHT DIFFERENCE" title={<>Small business deserves <span>big digital energy.</span></>} text="A good website should look sharp, feel effortless and make the next step obvious." /></Reveal></div>
              <div className="col-lg-5"><Reveal delay={100}><p className="impact-side-copy">We combine thoughtful design, practical development and clear communication to create websites that work hard for your business.</p></Reveal></div>
            </div>
            <div className="impact-grid">
              <Reveal><div className="impact-card impact-card-feature"><span className="impact-icon"><i className="bi bi-lightning-charge-fill" /></span><strong>Made to make<br/>you stand out.</strong><p>Distinctive design with a clear purpose behind every section.</p><span className="impact-watermark">01</span></div></Reveal>
              <Reveal delay={80}><div className="impact-card"><span className="impact-icon"><i className="bi bi-phone" /></span><strong>Every screen,<br/>beautifully handled.</strong><p>Responsive experiences for mobile, tablet and desktop.</p><span className="impact-watermark">02</span></div></Reveal>
              <Reveal delay={160}><div className="impact-card"><span className="impact-icon"><i className="bi bi-chat-heart" /></span><strong>Clear from<br/>start to launch.</strong><p>Friendly collaboration, practical advice and no unnecessary jargon.</p><span className="impact-watermark">03</span></div></Reveal>
              <Reveal delay={240}><div className="impact-card"><span className="impact-icon"><i className="bi bi-rocket-takeoff" /></span><strong>Built for your<br/>next chapter.</strong><p>A flexible foundation you can grow with as your business evolves.</p><span className="impact-watermark">04</span></div></Reveal>
            </div>
          </div>
        </section>

        <CapabilityShowcase />

        {/* WEBSITE QUALITY */}
        <section className="quality-section section-space" id="quality">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-5">
                <Reveal>
                  <SectionHeading
                    eyebrow="TECHNICAL STANDARDS"
                    title={<>Beautiful design.<br/><span>Thoughtful development.</span></>}
                    text="Clean structure, considered interactions and responsive layouts give your website a reliable foundation."
                  />
                </Reveal>
              </div>
              <div className="col-lg-7">
                <div className="quality-grid">
                  {[
                    ["bi-phone", "Responsive layouts", "Designed to adapt across mobile, tablet and desktop screens."],
                    ["bi-diagram-3", "Search-ready structure", "Semantic headings, descriptive image text and crawlable markup."],
                    ["bi-universal-access", "Accessibility considerations", "Readable typography, clear focus states and practical navigation."],
                    ["bi-shield-check", "Hosting and SSL guidance", "Domain, hosting and secure launch guidance for your website."]
                  ].map(([icon, title, text], i) => (
                    <Reveal key={title} delay={i * 70}>
                      <article className="quality-card">
                        <i className={`bi ${icon}`} />
                        <div><h3>{title}</h3><p>{text}</p></div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INDUSTRIES WE HELP */}
        <section className="industries-section section-space" id="industries">
          <div className="container">
            <Reveal><SectionHeading eyebrow="WHO WE WORK WITH" title={<>Your industry. Your story. <span>Your website.</span></>} text="From neighbourhood businesses to growing brands, we shape the experience around the people you want to reach." /></Reveal>
            <div className="industry-list">
              {[["bi-shop","Retail & boutiques"],["bi-cup-hot","Restaurants & cafés"],["bi-scissors","Salons & wellness"],["bi-hospital","Healthcare"],["bi-building","Real estate"],["bi-mortarboard","Education"],["bi-house-gear","Home services"],["bi-briefcase","Consultants & professionals"]].map(([icon,label],i)=><Reveal key={label} delay={i*45}><div className="industry-pill"><i className={`bi ${icon}`} /><span>{label}</span><i className="bi bi-arrow-up-right industry-arrow" /></div></Reveal>)}
            </div>
          </div>
        </section>

        {/* TESTIMONIAL / PROMISE SECTION */}
        <section className="promise-section section-space">
          <div className="container">
            <div className="promise-panel">
              <div className="promise-orb promise-orb-one"/><div className="promise-orb promise-orb-two"/>
              <Reveal><div className="promise-content"><span className="eyebrow eyebrow-light">A PARTNER, NOT JUST A PROVIDER</span><h2>Good work starts with<br/><em>understanding your business.</em></h2><p>We listen first, bring ideas to the table and keep the process collaborative. Your website should feel like your brand — only clearer, sharper and ready for what's next.</p><a href="#contact" className="btn btn-orange">Let's build something meaningful <i className="bi bi-arrow-up-right ms-2"/></a></div></Reveal>
              <div className="promise-visual"><div className="promise-image"/><div className="promise-sticker"><i className="bi bi-brightness-high-fill"/><span>BRIGHT<br/>IDEAS<br/>BUILT WELL</span></div></div>
            </div>
          </div>
        </section>

        {/* WORKING APPROACH */}
        <section className="approach-section section-space" id="approach">
          <div className="container">
            <div className="approach-grid">
              <Reveal>
                <div className="approach-copy">
                  <SectionHeading
                    eyebrow="HUMAN COLLABORATION"
                    title={<>Good work starts with <span>a good conversation.</span></>}
                    text="We listen closely before we design. By understanding your customers, services and goals, we build a website that fits how your business actually operates."
                  />
                  <div className="approach-facts">
                    <div className="approach-fact"><strong>Direct access</strong><span>Speak with the people shaping and building your website.</span></div>
                    <div className="approach-fact"><strong>Transparent scope</strong><span>Clear milestones and practical recommendations at every stage.</span></div>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={100}>
                <div className="approach-image" role="img" aria-label="Creative team collaborating on a digital project" />
              </Reveal>
            </div>
          </div>
        </section>

        {/* TESTIMONIAL PREVIEW */}
        <section className="testimonial-section section-space" id="testimonials">
          <div className="container">
            <Reveal>
              <SectionHeading
                eyebrow="PARTNER STORIES · PREVIEW"
                title={<>Words from future <span>partners.</span></>}
                text="Verified client feedback will appear here once it is available."
              />
            </Reveal>
            <Reveal delay={100}>
              <div className="testimonial-note">
                <span className="testimonial-note-icon"><i className="bi bi-chat-square-heart" /></span>
                <div>
                  <span className="testimonial-note-label">REAL WORDS, SHARED WITH PERMISSION</span>
                  <h3>Client stories belong to our clients.</h3>
                  <p>We’ll feature verified feedback here when clients choose to share it. Until then, we’d rather leave this space honest.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="faq-section section-space" id="faq">
          <div className="container"><div className="row g-5"><div className="col-lg-5"><Reveal><SectionHeading eyebrow="GOOD TO KNOW" title={<>A few things, <span>answered.</span></>} text="Have a question before getting started? Here are a few helpful details."/><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="faq-contact-link">Still curious? Chat with us <i className="bi bi-arrow-up-right"/></a></Reveal></div><div className="col-lg-7"><div className="faq-list">{[["How much does a website cost?","Every project is different. Share your goals, pages and required features and we'll suggest a practical scope and estimate."],["Will my website work on mobile?","Absolutely. We build responsive layouts so your website adapts to mobile, tablet and desktop screens."],["Can I update the website myself?","Yes, where the project uses a content management system. We can walk you through the basic editing process."],["Do you help with domain and hosting?","We can guide you in choosing and connecting domain and hosting services. Third-party subscription charges are separate."],["How do we get started?","Send us a message with a little about your business. We'll discuss your goals, timeline and next steps before work begins."]].map(([q,a],i)=><details className="faq-item" key={q} open={i===0}><summary><span>{String(i+1).padStart(2,"0")}</span>{q}<i className="bi bi-plus-lg"/></summary><p>{a}</p></details>)}</div></div></div></div>
        </section>

        {/* CALL TO ACTION */}
        <section className="cta-band">
          <div className="container">
            <Reveal>
              <div className="cta-inner">
                <div>
                  <span className="eyebrow eyebrow-light">
                    HAVE A PROJECT IN MIND?
                  </span>

                  <h2>
                    Let's make your next
                    <br />
                    website your best one.
                  </h2>

                  <p>
                    Tell us what you're building. We'll help you figure
                    out a practical next step.
                  </p>
                </div>

                <a href="#contact" className="btn btn-orange btn-lg">
                  Start a conversation
                  <i className="bi bi-arrow-up-right ms-2" />
                </a>

                <div className="cta-decoration">✳</div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section
          className="contact-section section-space"
          id="contact"
        >
          <div className="container">
            <div className="row g-5">
              <div className="col-lg-5">
                <Reveal>
                  <SectionHeading
                    eyebrow="LET'S TALK"
                    title={
                      <>
                        Tell us what
                        <br />
                        <span>you have in mind.</span>
                      </>
                    }
                    text="Whether you have a detailed brief or just the start of an idea, we'd love to hear about it."
                  />

                  <div className="contact-details">

                    <a
                      href={whatsappUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="contact-icon">
                        <i className="bi bi-whatsapp" />
                      </span>
                      <span>
                        <small>WHATSAPP</small>
                        <strong>Start a conversation</strong>
                      </span>
                      <i className="bi bi-arrow-up-right ms-auto" />
                    </a>

                    <a href={phoneUrl()}>
                      <span className="contact-icon">
                        <i className="bi bi-telephone" />
                      </span>
                      <span>
                        <small>PHONE</small>
                        <strong>{BUSINESS.phoneDisplay}</strong>
                      </span>
                      <i className="bi bi-arrow-up-right ms-auto" />
                    </a>

                    <a href={emailUrl()}>
                      <span className="contact-icon">
                        <i className="bi bi-envelope" />
                      </span>
                      <span>
                        <small>EMAIL</small>
                        <strong>{BUSINESS.email}</strong>
                      </span>
                      <i className="bi bi-arrow-up-right ms-auto" />
                    </a>

                    <a
                      href={BUSINESS.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="contact-icon">
                        <i className="bi bi-geo-alt" />
                      </span>
                      <span>
                        <small>BUSINESS ADDRESS</small>
                        <strong>{BUSINESS.address}</strong>
                      </span>
                      <i className="bi bi-arrow-up-right ms-auto" />
                    </a>

                    <div className="contact-location">
                      <span className="contact-icon">
                        <i className="bi bi-geo-alt-fill" />
                      </span>
                      <span>
                        <small>SERVICE AREA</small>
                        <strong>{BUSINESS.location}</strong>
                      </span>
                    </div>

                  </div>
                </Reveal>
              </div>

              <div className="col-lg-7">
                <Reveal delay={100}>
                  <div className="form-panel">
                    <div className="form-heading">
                      <h3>Start your project enquiry</h3>
                      <p>
                        Share a few details and we'll get back to you.
                      </p>
                    </div>

                    <ContactForm />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">

            <div>
              <Logo light />
              <p className="footer-about">
                Thoughtful websites for businesses ready to make
                a stronger impression online.
              </p>
            </div>

            <div className="footer-links">
              <span>EXPLORE</span>
              <a href="#services">Services</a>
              <a href="#work">Our work</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
            </div>

            <div className="footer-links">
              <span>OUR SERVICES</span>
              <a href="#services">Website design & development</a>
              <a href="#services">React & WordPress websites</a>
              <a href="#services">E-commerce & WooCommerce</a>
              <a href="#services">SEO & local SEO</a>
              <a href="#services">Digital branding & support</a>
            </div>

            <div className="footer-links">
              <span>GET IN TOUCH</span>

              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="bi bi-whatsapp me-2" />
                WhatsApp
              </a>

              <a href={phoneUrl()}>
                <i className="bi bi-telephone me-2" />
                {BUSINESS.phoneDisplay}
              </a>

              <a href={emailUrl()}>
                <i className="bi bi-envelope me-2" />
                {BUSINESS.email}
              </a>

              <a
                href={BUSINESS.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="bi bi-geo-alt me-2" />
                {BUSINESS.address}
              </a>
            </div>

          </div>

          <div className="footer-social-row">
            <span>LET'S MAKE YOUR BUSINESS MORE VISIBLE.</span>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i className="bi bi-whatsapp"/></a>
            <a href={emailUrl()} aria-label="Email"><i className="bi bi-envelope"/></a>
            <a href="#home" aria-label="Back to top"><i className="bi bi-arrow-up"/></a>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {BUSINESS.name}.
              All rights reserved.
            </span>

            <span>Designed with clarity. Built with care.</span>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        className="floating-whatsapp"
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <i className="bi bi-whatsapp" />
      </a>
    </div>
  );
}