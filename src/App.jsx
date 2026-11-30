import { useEffect, useRef, useState } from "react";
import {
  BENEFITS,
  CONTACT,
  CREDENTIALS,
  FAQS,
  NAV,
  SERVICES,
  STEPS,
  VALUES,
  WHY_US,
} from "./data.js";

/* ---------- small pieces ---------- */

function Logo() {
  return (
    <svg className="logo-mark" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M3 29V21h8V13h8V5h10v24z" fill="#E8A317" />
    </svg>
  );
}

function HeroArt() {
  // Two parties climb from opposite sides and meet on the same landing.
  const left = [0, 1, 2, 3].map((i) => ({
    x: i * 60,
    h: 52 * (i + 1),
    d: i,
  }));
  const right = [0, 1, 2, 3].map((i) => ({
    x: 640 - (i + 1) * 60,
    h: 52 * (i + 1),
    d: i,
  }));
  return (
    <svg
      className="hero-art"
      viewBox="0 0 640 401"
      role="img"
      aria-label="Two sets of steps rising from either side to a shared landing where two people stand together"
    >
      <g className="stair">
        {left.map((s) => (
          <rect key={`l${s.d}`} x={s.x} y={400 - s.h} width="60" height={s.h} fill="#5E9488" style={{ "--d": s.d }} />
        ))}
        {right.map((s) => (
          <rect key={`r${s.d}`} x={s.x} y={400 - s.h} width="60" height={s.h} fill="#C5D8D1" style={{ "--d": s.d }} />
        ))}
        <rect x="240" y="140" width="160" height="260" fill="#164B49" style={{ "--d": 4 }} />
        <rect x="240" y="140" width="160" height="14" fill="#E8A317" style={{ "--d": 5 }} />
      </g>
      <g className="people">
        <circle cx="284" cy="84" r="18" fill="#5E9488" />
        <path d="M265 140V125A19 19 0 0 1 303 125V140Z" fill="#5E9488" />
        <circle cx="356" cy="84" r="18" fill="#C5D8D1" />
        <path d="M337 140V125A19 19 0 0 1 375 125V140Z" fill="#C5D8D1" />
      </g>
      <line x1="0" y1="400.5" x2="640" y2="400.5" stroke="#C5D8D1" strokeOpacity=".35" />
    </svg>
  );
}

function SectionHead({ title, children }) {
  return (
    <header className="section-head">
      <h2>{title}</h2>
      {children && <p className="lede">{children}</p>}
    </header>
  );
}

/* ---------- header ---------- */

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href="#home" onClick={close}>
          <Logo />
          <span>Stepping Up Mediation Centre</span>
        </a>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="bars" aria-hidden="true" />
        </button>
        <nav id="primary-nav" className={open ? "nav is-open" : "nav"} aria-label="Primary">
          <ul>
            {NAV.map(([label, id], i) => (
              <li key={id}>
                <a href={`#${id}`} onClick={close} className={i === NAV.length - 1 ? "nav-cta" : undefined}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

/* ---------- sections ---------- */

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>Walking with you towards resolution</h1>
          <p className="hero-lede">
            We provide professional mediation and Alternative Dispute Resolution services designed to help
            individuals, families, businesses and organizations resolve disputes harmoniously, confidentially
            and efficiently.
          </p>
          <div className="btn-row">
            <a className="btn btn-amber" href="#contact">Contact us</a>
            <a className="btn btn-ghost" href={CONTACT.phoneHref}>Call {CONTACT.phone}</a>
          </div>
        </div>
        <HeroArt />
      </div>
    </section>
  );
}

function WhyMediation() {
  return (
    <section className="section">
      <div className="wrap split">
        <div>
          <SectionHead title="Why choose mediation?" />
          <p>
            Disputes are a normal part of life and business. How they are resolved can determine whether
            relationships are damaged or preserved, opportunities are lost or protected, and parties move
            forward or remain stuck in conflict.
          </p>
          <p>
            At Stepping Up Mediation Centre, we walk with parties through the process of identifying issues,
            understanding interests, exploring options and reaching mutually acceptable solutions.
          </p>
          <p>
            Mediation gives parties an opportunity to participate directly in resolving their dispute with the
            assistance of an impartial mediator. It can offer:
          </p>
        </div>
        <ul className="step-list benefits">
          {BENEFITS.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section className="section tint" id="approach">
      <div className="wrap">
        <SectionHead title="Our approach">
          Five steps, from the first conversation to a written agreement.
        </SectionHead>
        <ol className="steps">
          {STEPS.map(([title, text], i) => (
            <li key={title} className={i === STEPS.length - 1 ? "step step-last" : "step"} style={{ "--i": i }}>
              <span className="step-no">Step {i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHead title="Who we are" />
        <div className="split">
          <div>
            <p>
              <strong>Stepping Up Mediation Centre</strong> is a mediation and Alternative Dispute Resolution
              practice committed to helping individuals and organisations navigate conflict and pursue
              constructive resolution.
            </p>
            <p>
              We believe that many disputes can be addressed through dialogue, structured negotiation and
              informed decision-making.
            </p>
            <p>
              Our role is not to take sides or decide who is right or wrong. We provide a neutral environment
              and facilitate communication so that parties can explore their concerns and possible solutions.
            </p>
          </div>
          <div className="vm">
            <div>
              <h3>Our vision</h3>
              <p>To be a trusted centre for accessible, professional and effective mediation and alternative dispute resolution.</p>
            </div>
            <div>
              <h3>Our mission</h3>
              <p>To facilitate confidential and solution focused dispute resolution while empowering parties to participate meaningfully in resolving their conflicts.</p>
            </div>
          </div>
        </div>
        <h3 className="sub-h">Our values</h3>
        <dl className="values">
          {VALUES.map(([name, text]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Services() {
  const [active, setActive] = useState(0);
  const refs = useRef([]);

  const onKeyDown = (e) => {
    const n = SERVICES.length;
    let next = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (active + 1) % n;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (active - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      refs.current[next]?.focus();
    }
  };

  const current = SERVICES[active];

  return (
    <section id="services" className="section tint">
      <div className="wrap">
        <SectionHead title="Our mediation services">
          We offer mediation across a range of disputes, including:
        </SectionHead>
        <div className="tabs">
          <div className="tablist" role="tablist" aria-label="Types of dispute" onKeyDown={onKeyDown}>
            {SERVICES.map((s, i) => (
              <button
                key={s.id}
                ref={(el) => (refs.current[i] = el)}
                role="tab"
                id={`tab-${s.id}`}
                aria-selected={i === active}
                aria-controls={`panel-${s.id}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
              >
                {s.tab}
              </button>
            ))}
          </div>
          <div
            className="tabpanel"
            role="tabpanel"
            id={`panel-${current.id}`}
            aria-labelledby={`tab-${current.id}`}
            tabIndex={0}
          >
            <h3>{current.title}</h3>
            <ul className="step-list two-col">
              {current.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section id="why-us" className="section">
      <div className="wrap">
        <SectionHead title="Why choose us?" />
        <div className="why-grid">
          {WHY_US.map(([title, text]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faqs() {
  return (
    <section id="faqs" className="section tint">
      <div className="wrap">
        <SectionHead title="Frequently asked questions" />
        <div className="faq">
          {FAQS.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Mediator() {
  return (
    <section id="mediator" className="section">
      <div className="wrap">
        <SectionHead title="Meet our lead mediator" />
        <div className="mediator">
          <div className="portrait" role="img" aria-label="Portrait placeholder for Hannah Njoroge">
            <span>HN</span>
          </div>
          <div>
            <h3 className="name">Hannah W N</h3>
            <p className="titles">
              Advocate of the High Court of Kenya, Certified Mediator, AJS Accredited Practitioner, Company Secretary
            </p>
            <p>
              Hannah is a multidisciplinary legal and dispute resolution professional with expertise in
              Law, Mediation, Alternative Justice Systems, Corporate Governance, Leadership and Entrepreneurship.
            </p>
            <p>
              As the Lead Mediator at Stepping Up Mediation Centre, Hannah brings a balanced, professional and
              solution-focused approach to helping parties navigate conflict and work towards mutually
              acceptable resolutions.
            </p>
            <h4>Her professional credentials</h4>
            <ul className="step-list">
              {CREDENTIALS.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", type: "", message: "" });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const text = () =>
    [
      `Name: ${form.name}`,
      form.phone && `Phone: ${form.phone}`,
      form.type && `Type of dispute: ${form.type}`,
      "",
      form.message,
    ]
      .filter((l) => l !== "" && l !== false)
      .join("\n");

  const sendEmail = (e) => {
    e.preventDefault();
    const subject = `Mediation enquiry${form.type ? `: ${form.type}` : ""}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text())}`;
  };

  const sendWhatsApp = () => {
    if (!form.name.trim() || !form.message.trim()) {
      document.getElementById("f-name")?.reportValidity?.();
      document.getElementById("f-message")?.reportValidity?.();
      return;
    }
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text())}`, "_blank", "noopener");
  };

  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <SectionHead title="Contact us">
          Tell us briefly about the dispute and the parties involved. We will assess whether mediation is
          appropriate and explain the process.
        </SectionHead>
        <div className="contact-grid">
          <form onSubmit={sendEmail}>
            <label htmlFor="f-name">Your name</label>
            <input id="f-name" required value={form.name} onChange={set("name")} autoComplete="name" />

            <label htmlFor="f-phone">Phone number</label>
            <input id="f-phone" type="tel" value={form.phone} onChange={set("phone")} autoComplete="tel" />

            <label htmlFor="f-type">Type of dispute</label>
            <select id="f-type" value={form.type} onChange={set("type")}>
              <option value="">Select one</option>
              {SERVICES.map((s) => (
                <option key={s.id} value={s.title}>{s.title}</option>
              ))}
              <option value="Other">Other</option>
            </select>

            <label htmlFor="f-message">Brief outline</label>
            <textarea id="f-message" rows="5" required value={form.message} onChange={set("message")} />

            <div className="btn-row">
              <button type="submit" className="btn btn-amber">Send by email</button>
              <button type="button" className="btn btn-ghost" onClick={sendWhatsApp}>Send on WhatsApp</button>
            </div>
            <p className="form-note">
              Both options open your own email or WhatsApp with the message ready to send.
            </p>
          </form>

          <div className="details">
            <div>
              <h3>Call or write</h3>
              <p><a href={CONTACT.phoneHref}>{CONTACT.phone}</a></p>
              <p><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
            </div>
            <div>
              <h3>Offices</h3>
              {CONTACT.offices.map((o) => (
                <p key={o.city}>
                  <strong>{o.city}</strong><br />
                  <a href={o.href} target="_blank" rel="noopener noreferrer">{o.place}</a>
                </p>
              ))}
            </div>
            <div>
              <h3>Office hours</h3>
              {CONTACT.hours.map(([d, t]) => (
                <p key={d}><strong>{d}</strong><br />{t}</p>
              ))}
            </div>
          </div>
        </div>

        <figure className="verse">
          <blockquote>
            ... Has it come to this, that there is not one person among you who
            is wise enough to settle disagreements between brothers
          </blockquote>
          <figcaption>1 Corinthians 6:5 (ISV)</figcaption>
        </figure>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <p>&copy; {new Date().getFullYear()} Stepping Up Mediation Centre</p>
        <p>Walking with you towards resolution</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <WhyMediation />
        <Approach />
        <About />
        <Services />
        <WhyUs />
        <Faqs />
        <Mediator />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
