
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
    title: "Business Websites",
    text: "A polished online home for your business, services and story.",
    tag: "Build your presence"
  },
  {
    icon: "bi-bag-check",
    title: "E-commerce Websites",
    text: "A convenient shopping experience that helps customers browse and buy.",
    tag: "Sell online"
  },
  {
    icon: "bi-arrow-repeat",
    title: "Website Redesign",
    text: "Refresh an outdated website with a cleaner look and easier experience.",
    tag: "Make a better first impression"
  },
  {
    icon: "bi-phone",
    title: "Responsive Development",
    text: "A website experience designed to work across mobile, tablet and desktop.",
    tag: "Every screen matters"
  },
  {
    icon: "bi-tools",
    title: "Website Maintenance",
    text: "Ongoing updates and support to help keep your website in good shape.",
    tag: "Stay up to date"
  },
  {
    icon: "bi-speedometer2",
    title: "Landing Pages",
    text: "Focused pages for campaigns, services, product launches and enquiries.",
    tag: "Turn visits into enquiries"
  }
];

const serviceImages = [
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1559028006-448665bd7c7f?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=82",
  "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=900&q=82"
];

// PORTFOLIO CONCEPTS
const projects = [
  {
    number: "01",
    type: "BEAUTY & WELLNESS",
    title: "The Modern Salon",
    desc: "A sample salon website concept with service highlights, a visual gallery and clear booking calls-to-action.",
    tone: "salon",
    label: "Salon website concept",
    icon: "bi-stars"
  },
  {
    number: "02",
    type: "HEALTHCARE",
    title: "Northstar Dental",
    desc: "A sample clinic website concept that makes treatments, doctor information and appointment enquiries easy to find.",
    tone: "clinic",
    label: "Clinic website concept",
    icon: "bi-heart-pulse"
  },
  {
    number: "03",
    type: "EDUCATION",
    title: "The Learning Studio",
    desc: "A sample education website concept for presenting courses, faculty information and admission enquiries.",
    tone: "learning",
    label: "Institute website concept",
    icon: "bi-mortarboard"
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

// HEADER
function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Services", "#services"],
    ["Our work", "#work"],
    ["Why us", "#why-us"],
    ["Process", "#process"],
    ["About", "#about"],
    ["Contact", "#contact"]
  ];

  return (
    <header className="site-header">
      <nav className="navbar navbar-expand-lg container py-3">
        <Logo />

        <button
          className="navbar-toggler custom-toggler"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <i className={`bi ${open ? "bi-x-lg" : "bi-list"}`} />
        </button>

        <div className={`collapse navbar-collapse ${open ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-4">
            {links.map(([label, href]) => (
              <li className="nav-item" key={label}>
                <a
                  className="nav-link"
                  href={href}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}

            <li className="nav-item ms-lg-2">
              <a
                className="btn btn-nav"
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
  return (
    <div
      className="hero-visual"
      aria-label="Illustration of a website displayed on desktop and mobile screens"
    >
      <div className="visual-glow" />
      <div className="hero-photo-slider" aria-label="Website design and business photography">
        <div className="hero-photo hero-photo-one" />
        <div className="hero-photo hero-photo-two" />
        <div className="hero-photo hero-photo-three" />
        <div className="hero-photo-caption"><span className="hero-photo-live" /> DESIGN THAT MOVES BUSINESS FORWARD</div>
      </div>

      <div className="floating-chip chip-top">
        <span className="chip-dot" />
        Thoughtful design
      </div>

      <div className="browser-window">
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

      <div className="mobile-window">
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

      <div className="floating-chip chip-bottom">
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

// MAIN WEBSITE
export default function App() {
  useGSAP(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    gsap.to(".hero-photo-slider", {
      yPercent: 10, rotate: 0,
      ease: "none",
      scrollTrigger: { trigger: ".hero-section", start: "top top", end: "bottom top", scrub: 1 }
    });
    gsap.to(".promise-image", {
      y: -35, rotate: 0,
      ease: "none",
      scrollTrigger: { trigger: ".promise-section", start: "top bottom", end: "bottom top", scrub: 1 }
    });
    gsap.utils.toArray(".impact-watermark").forEach((item, index) => {
      gsap.fromTo(item, { y: 18 }, {
        y: -18, ease: "none",
        scrollTrigger: { trigger: item, start: "top bottom", end: "bottom top", scrub: 1 }
      });
    });
  });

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

    let animationFrameId;

    const raf = (time) => {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    };

    lenis.on("scroll", ScrollTrigger.update);
    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Header />

      <main>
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

                    <h1>
                      Make your business <span>stand out</span> online.
                    </h1>

                    <p className="hero-lead">
                      We create modern, professional websites that help
                      businesses build trust, showcase what they do and
                      make it easier for customers to get in touch.
                    </p>

                    <div className="d-flex flex-wrap gap-3 hero-actions">
                      <a href="#contact" className="btn btn-orange btn-lg">
                        Discuss your project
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

        {/* INTRO SECTION */}
        <section className="intro-strip">
          <div className="container">
            <div className="row align-items-center g-3">
              <div className="col-lg-4">
                <span className="eyebrow">
                  A BETTER FIRST IMPRESSION
                </span>
              </div>

              <div className="col-lg-8">
                <p>
                  Your website should do more than look good. It should
                  make your business easier to understand, trust and contact.
                </p>
              </div>
            </div>
          </div>
        </section>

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

        {/* PORTFOLIO SECTION */}
        <section
          className="work-section section-space"
          id="work"
        >
          <div className="container">
            <Reveal>
              <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-end gap-3 mb-4">
                <SectionHeading
                  eyebrow="SELECTED CONCEPTS"
                  title={
                    <>
                      Good ideas deserve
                      <br />
                      <span>great execution.</span>
                    </>
                  }
                  text="A preview of the kind of digital experiences we can create for your business."
                />

                <span className="concept-note">
                  <i className="bi bi-info-circle me-2" />
                  Demo concepts — not client projects
                </span>
              </div>
            </Reveal>

            <div className="row g-4">
              {projects.map((project, i) => (
                <div className="col-lg-4" key={project.number}>
                  <Reveal delay={i * 90}>
                    <article className="project-card h-100">
                      <div className={`project-preview ${project.tone}`}>
                        <div className={`project-photo project-photo-${project.tone}`} />
                        <div className="preview-browser">
                          <span />
                          <span />
                          <span />
                        </div>

                        <div className="preview-content">
                          <div className="preview-brand">
                            {project.title.split(" ")[0]}
                            <b>.</b>
                          </div>

                          <div className="preview-kicker">
                            {project.type}
                          </div>

                          <div className="preview-title">
                            {project.tone === "salon"
                              ? <>Feel good.<br />Look your best.</>
                              : project.tone === "clinic"
                              ? <>Care that puts<br />you first.</>
                              : <>Learn today.<br />Lead tomorrow.</>}
                          </div>

                          <div className="preview-cta">
                            EXPLORE MORE
                            <i className="bi bi-arrow-up-right" />
                          </div>

                          <div className="preview-shape">
                            <i className={`bi ${project.icon}`} />
                          </div>

                          <div className="preview-footer">
                            <i />
                            <i />
                            <i />
                          </div>
                        </div>
                      </div>

                      <div className="project-info">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <span className="project-type">
                            {project.type}
                          </span>
                          <span className="project-number">
                            {project.number}
                          </span>
                        </div>

                        <h3>{project.title}</h3>
                        <p>{project.desc}</p>

                        <span className="project-label">
                          <i className="bi bi-lightbulb me-1" />
                          {project.label}
                        </span>
                      </div>
                    </article>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section
          className="about-section section-space"
          id="about"
        >
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <Reveal>
                  <div className="about-visual">
                    <div className="about-orbit orbit-one" />
                    <div className="about-orbit orbit-two" />

                    <div className="about-center">
                      <i className="bi bi-brightness-high-fill" />
                      <span>
                        BRIGHT
                        <br />
                        BUSINESS
                      </span>
                    </div>

                    <div className="about-float float-a">
                      <i className="bi bi-layout-text-window-reverse" />
                      Thoughtful layouts
                    </div>

                    <div className="about-float float-b">
                      <i className="bi bi-phone" />
                      Responsive builds
                    </div>

                    <div className="about-star">✳</div>
                  </div>
                </Reveal>
              </div>

              <div className="col-lg-6">
                <Reveal delay={100}>
                  <div className="about-copy">
                    <SectionHeading
                      eyebrow="A LITTLE ABOUT US"
                      title={
                        <>
                          Small details.
                          <br />
                          <span>Big difference.</span>
                        </>
                      }
                    />

                    <p>
                      Bright Business Agency is a website design and
                      development studio helping businesses create a
                      confident, professional presence online.
                    </p>

                    <p>
                      We believe a useful website starts with understanding
                      the people behind the business. That's why we focus
                      on clear communication, thoughtful design and
                      practical functionality — not just appearances.
                    </p>

                    <div className="about-points">
                      <div>
                        <i className="bi bi-check2-circle" />
                        Personal, straightforward communication
                      </div>
                      <div>
                        <i className="bi bi-check2-circle" />
                        Designs shaped around your business
                      </div>
                      <div>
                        <i className="bi bi-check2-circle" />
                        Clear scope and project expectations
                      </div>
                    </div>

                    <a
                      href="#contact"
                      className="text-link mt-4 d-inline-flex"
                    >
                      Let's get to know your project
                      <i className="bi bi-arrow-up-right" />
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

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
              <a href="#services">Business websites</a>
              <a href="#services">E-commerce stores</a>
              <a href="#services">Website redesign</a>
              <a href="#services">Landing pages</a>
              <a href="#services">Website care</a>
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
    </>
  );
}