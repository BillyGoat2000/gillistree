"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import EstimateForm from "./estimate-form";
import {
  business,
  projects,
  questions,
  services,
  socialProfiles,
} from "./content";

type IconName =
  | "tree"
  | "branch"
  | "rings"
  | "storm"
  | "land"
  | "shield"
  | "pin"
  | "phone";
function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    tree: <path d="m12 3-5 7h3l-5 7h5v4h4v-4h5l-5-7h3Z" />,
    branch: <path d="M12 21V9m0 6L5 8m7 3 7-7M5 4v4H2m17-7v4h3M12 9l-3-5" />,
    rings: (
      <>
        <ellipse cx="12" cy="9" rx="9" ry="5" />
        <ellipse cx="12" cy="9" rx="4" ry="2" />
        <path d="M3 9v7c0 3 18 3 18 0V9m-14 4v5m10-5v5" />
      </>
    ),
    storm: (
      <path d="M8 14H6a4 4 0 0 1-1-8 6 6 0 0 1 11-1 4 4 0 0 1 2 8h-2m-5-3-4 7h5l-2 5 7-9h-5l2-3" />
    ),
    land: (
      <path d="M3 20h18M4 16l4-6 4 6m-4 0v4m5-9 4-7 4 7h-3l4 5h-4v4h-2v-4h-4l4-5Z" />
    ),
    shield: (
      <>
        <path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    pin: (
      <>
        <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2" />
      </>
    ),
    phone: (
      <path d="m5 3 4 1 1 5-3 2c2 3 3 4 6 6l2-3 5 1 1 4c-1 5-9 1-13-3S0 4 5 3Z" />
    ),
  };
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
function SocialIcon({ name }: { name: string }) {
  const marks: Record<string, React.ReactNode> = {
    TikTok: <path d="M16.7 2h-3.5v13.5a3 3 0 1 1-2.6-3V9a6.5 6.5 0 1 0 6.1 6.5V8.7A9 9 0 0 0 22 10V6.5A5.4 5.4 0 0 1 16.7 2Z" />,
    YouTube: <><path d="M23 7a3 3 0 0 0-2.1-2.1C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7a31 31 0 0 0-.5 5 31 31 0 0 0 .5 5 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5A3 3 0 0 0 23 17a31 31 0 0 0 .5-5 31 31 0 0 0-.5-5Z" /><path d="m9.6 8.4 6.2 3.6-6.2 3.6Z" fill="var(--social-cutout, #163e32)" /></>,
    Facebook: <path d="M14.2 24V13.1h3.7l.6-4.3h-4.3V6c0-1.3.4-2.1 2.2-2.1h2.3V.1A31 31 0 0 0 15.3 0c-3.4 0-5.7 2.1-5.7 5.9v2.9H6v4.3h3.6V24Z" />,
    Instagram: <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4.3" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.6" cy="6.5" r="1.25" /></>,
    Yelp: <><path d="M10 1 5 3l6 9 2-1-1-10Z M15 11l5-4 3 5-7 2Z M16 16l7 1-2 5-6-4Z M12 18l1 6-6-1 3-6Z M8 14l-6-3-1 6 7-1Z" /></>,
  };
  return <svg className="social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">{marks[name]}</svg>;
}
function Logo() {
  return (
    <a className="brand brand-vector" href="#home" aria-label="Gillis Tree Solutions home">
        <Image
          src="/images/gillis-logo-horizontal.svg"
          alt=""
          width={420}
          height={130}
          unoptimized
          priority
        />
    </a>
  );
}
export default function Home() {
  const [menu, setMenu] = useState(false);
  const [serviceIndex, setServiceIndex] = useState<number | null>(null);
  const [projectIndex, setProjectIndex] = useState<number | null>(null);
  const [filter, setFilter] = useState("All work");
  const [commercial, setCommercial] = useState(false);
  const serviceDialog = useRef<HTMLDialogElement>(null);
  const galleryDialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (serviceIndex !== null) serviceDialog.current?.showModal();
    else serviceDialog.current?.close();
  }, [serviceIndex]);
  useEffect(() => {
    if (projectIndex !== null) galleryDialog.current?.showModal();
    else galleryDialog.current?.close();
  }, [projectIndex]);
  useEffect(() => {
    if (serviceIndex === null && projectIndex === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [serviceIndex, projectIndex]);
  const activeService = serviceIndex !== null ? services[serviceIndex] : null;
  const activeProject = projectIndex !== null ? projects[projectIndex] : null;
  return (
    <>
      <div className="utility-bar">
        <span>
          <Icon name="pin" /> Belmont, Michigan · Serving West Michigan
        </span>
        <div>
          <a href={`sms:${business.tel}`}>Text the team</a>
          <a href={`tel:${business.tel}`}>Call {business.phone}</a>
        </div>
      </div>
      <header className="site-header">
        <Logo />
        <nav
          id="main-navigation"
          className={menu ? "open" : ""}
          aria-label="Main navigation"
        >
          {[
            ["Services", "services"],
            ["Our work", "work"],
            ["About", "about"],
            ["Commercial", "commercial"],
            ["Service area", "service-area"],
          ].map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a className="button header-cta" href="#estimate">
          Free estimate <span aria-hidden="true">↗</span>
        </a>
        <button
          className="menu-toggle"
          onClick={() => setMenu(!menu)}
          aria-controls="main-navigation"
          aria-expanded={menu}
          aria-label={menu ? "Close menu" : "Open menu"}
        >
          {menu ? "✕" : "☰"}
        </button>
      </header>
      <main id="main">
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="accent-dot" /> MICHIGAN ROOTS. EXPERT SOLUTIONS.
            </p>
            <h1>
              Tree removal.
              <br />
              Handled with
              <br />
              <em>care.</em>
            </h1>
            <p className="hero-description">
              From a difficult removal to a yard that needs a fresh start. Local
              tree care for your home or business, from Gillis Tree Solutions.
            </p>
            <div className="hero-actions">
              <a className="button" href="#estimate">
                Get a free estimate <span aria-hidden="true">↗</span>
              </a>
              <a className="phone-link" href={`tel:${business.tel}`}>
                <Icon name="phone" />
                <span>
                  <small>LET’S TALK TREES</small>
                  {business.phone}
                </span>
              </a>
            </div>
            <div className="hero-social">
              <p>FOLLOW GILLIS</p>
              <ul aria-label="Gillis social media profiles">
                {socialProfiles.map((profile) => (
                  <li key={profile.name}>
                    <a
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${profile.name} (opens in a new tab)`}
                      title={profile.name}
                    >
                      <SocialIcon name={profile.name} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="hero-foot">
              <span>BASED IN BELMONT, MI</span>
              <a href="#work">
                See the work <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <Image
              src="/images/recreated-1.webp"
              alt="Lift-assisted tree work beside a home"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 48vw"
            />
            <div className="photo-caption">
              <span className="photo-mark">G.</span>
              <div>
                THE RIGHT APPROACH.
                <br />
                <strong>Even in the tight spots.</strong>
              </div>
            </div>
          </div>
        </section>
        <div className="trust-strip">
          <span>
            <Icon name="shield" /> Fully insured
          </span>
          <span>
            <Icon name="pin" /> Locally owned & operated
          </span>
          <span>
            <Icon name="tree" /> Climber & lift-assisted
          </span>
          <span className="trust-estimate">
            Free estimates <span aria-hidden="true">↗</span>
          </span>
        </div>
        <section className="section services" id="services">
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / WHAT WE DO</p>
              <h2>
                Big trees. Small details.
                <br />
                <em>All taken into account.</em>
              </h2>
            </div>
            <p>
              Five ways to take care of your property.
              <br />
              One local team to talk it through.
            </p>
          </div>
          <div className="services-layout">
            <button
              className="featured-service"
              onClick={() => setServiceIndex(0)}
            >
              <div className="featured-photo">
                <Image
                  src="/images/recreated-1.webp"
                  alt="A lift positioned for tree work beside a house"
                  fill
                  sizes="(max-width: 760px) 100vw, 35vw"
                />
                <span className="image-tag">TREE REMOVAL</span>
              </div>
              <div className="featured-body">
                <span className="card-index">01 / TREE REMOVAL</span>
                <h3>
                  A big decision.
                  <br />A considered approach.
                </h3>
                <p>{services[0].description}</p>
                <span className="card-link">
                  Explore tree removal <span aria-hidden="true">↗</span>
                </span>
              </div>
            </button>
            <div className="secondary-services">
              {services.slice(1).map((service, index) => (
                <button
                  className="service-card"
                  key={service.name}
                  onClick={() => setServiceIndex(index + 1)}
                >
                  <div className="card-top">
                    <Icon name={service.icon} />
                    <span>0{index + 2}</span>
                  </div>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <span className="card-link">
                    Learn more <span aria-hidden="true">↗</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
        <section className="work section" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow">02 / SEE THE DIFFERENCE</p>
              <h2>
                A clearer view.
                <br />
                <em>Before & after.</em>
              </h2>
            </div>
            <div className="work-heading-side">
              <p>
                Tree removal and cleanup,
                <br />
                from the first cut to the final clear space.
              </p>
              <a
                className="underlined"
                href={socialProfiles[1].url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit our YouTube channel ↗
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
          <div
            className="gallery-filters"
            aria-label="Filter project images"
          >
            {["All work", "Tree removal"].map((item) => (
              <button
                key={item}
                aria-pressed={filter === item}
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="project-grid">
            {projects.map(
              (project, index) =>
                (filter === "All work" || project.category === filter) && (
                  <button
                    className="project-card"
                    key={project.image}
                    onClick={() => setProjectIndex(index)}
                  >
                    <div className="project-photo">
                      <Image
                        src={project.image}
                        alt={project.alt}
                        fill
                        sizes="(max-width: 600px) 85vw, (max-width: 1000px) 45vw, 30vw"
                      />
                      <span className="comparison-label before">Before</span>
                      <span className="comparison-label after">After</span>
                      <span className="expand-icon" aria-hidden="true">
                        ↗
                      </span>
                    </div>
                    <div className="project-caption">
                      <small>{project.category}</small>
                      <h3>{project.title}</h3>
                      <span>
                        View comparison <span aria-hidden="true">↗</span>
                      </span>
                    </div>
                  </button>
                ),
            )}
          </div>
          <div className="social-callout">
            <span className="play-symbol" aria-hidden="true">
              ▶
            </span>
            <div>
              <h3>There’s more to a tree job than the final photo.</h3>
              <p>Find Gillis on TikTok, YouTube and Instagram.</p>
            </div>
            <a
              href={socialProfiles[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="underlined"
            >
              Follow @gillistrees ↗
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </section>
        <section className="about section" id="about">
          <div className="about-statement">
            <p className="eyebrow">03 / YOUR LOCAL TREE TEAM</p>
            <h2>
              Michigan roots.
              <br />
              <em>Personal attention.</em>
            </h2>
            <p>
              Gillis Tree Solutions is locally owned and operated in Belmont. We
              work with homeowners and businesses across West Michigan, bringing
              climber- and lift-assisted techniques to the job.
            </p>
            <a className="underlined" href={`tel:${business.tel}`}>
              Talk with the team ↗
            </a>
            <div className="about-seal">
              <Icon name="tree" />
              <span>
                BELMONT
                <br />
                <strong>MICHIGAN</strong>
              </span>
            </div>
          </div>
          <div className="process">
            <p className="eyebrow">WHAT COMES NEXT</p>
            {[
              [
                "Tell us what you need.",
                "Call, text or email. Share your location and the tree or area you’d like us to look at.",
              ],
              [
                "Walk through the details.",
                "Discuss site access, the surrounding property, cleanup and the scope of your free estimate.",
              ],
              [
                "Make a plan for the work.",
                "Review the proposed work and arrange a schedule with the team.",
              ],
            ].map(([title, body], index) => (
              <article key={title}>
                <span>0{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="commercial" id="commercial">
          <div className="commercial-copy">
            <p className="eyebrow">FOR BUSINESSES & PROPERTY MANAGERS</p>
            <h2>
              Your property.
              <br />
              Your priorities.
              <br />
              <em>Our attention.</em>
            </h2>
            <p>
              Tree removal, pruning, storm cleanup and clearing for commercial
              properties. Tell us about the site, access requirements and the
              work you need assessed.
            </p>
            <a
              className="button"
              href="#estimate"
              onClick={() => setCommercial(true)}
            >
              Request a commercial estimate <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="commercial-photo">
            <Image
              src="/images/recreated-4.webp"
              alt="Before-and-after comparison of limb removal from an outbuilding"
              fill
              sizes="(max-width: 760px) 100vw, 45vw"
            />
            <span className="image-tag">BEFORE / AFTER</span>
          </div>
        </section>
        <section className="area section" id="service-area">
          <div>
            <p className="eyebrow">04 / CLOSE TO HOME</p>
            <h2>
              West Michigan.
              <br />
              <em>Right where we belong.</em>
            </h2>
            <p>
              Based in Belmont and serving surrounding communities in West
              Michigan and Kent County. Give us your property address and we’ll
              confirm availability.
            </p>
            <a className="underlined" href={`sms:${business.tel}`}>
              Text us your location ↗
            </a>
          </div>
          <div className="area-card">
            <Icon name="pin" />
            <span className="eyebrow">OUR HOME BASE</span>
            <h3>Belmont, Michigan</h3>
            <p>West Michigan · Kent County</p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Belmont%2C%20Michigan"
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore the area on Google Maps ↗
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <div className="area-lines" aria-hidden="true" />
          </div>
        </section>
        <section className="faq section" id="faq">
          <div>
            <p className="eyebrow">05 / BEFORE WE GET STARTED</p>
            <h2>
              Good questions.
              <br />
              <em>Straight answers.</em>
            </h2>
            <p>
              Have something else in mind?
              <br />
              <a href={`tel:${business.tel}`}>Call {business.phone}</a>
            </p>
          </div>
          <div className="faq-list">
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="estimate section" id="estimate">
          <div className="estimate-intro">
            <p className="eyebrow">LET’S TALK ABOUT YOUR PROPERTY</p>
            <h2>
              A good plan
              <br />
              starts with a<br />
              <em>conversation.</em>
            </h2>
            <p>
              Tell us what you have in mind. We’ll help you take the next step
              with a free estimate.
            </p>
            <a className="contact-phone" href={`tel:${business.tel}`}>
              <Icon name="phone" />
              {business.phone}
            </a>
            <div className="contact-options">
              <a href={`sms:${business.tel}`}>Send a text ↗</a>
              <a href={`mailto:${business.email}`}>Email the team ↗</a>
            </div>
            <div className="contact-note">
              <strong>Photos help tell the story.</strong>
              <p>
                Include them in your text or email, taken from a safe distance.
                No need to approach a hazardous tree.
              </p>
            </div>
          </div>
          <EstimateForm
            key={commercial ? "commercial" : "residential"}
            commercial={commercial}
          />
        </section>
      </main>
      <footer>
        <div className="footer-main">
          <div>
            <Logo />
            <p>
              Local roots. Thoughtful work.
              <br />
              Gillis Tree Solutions LLC.
            </p>
          </div>
          <div>
            <h2>Explore</h2>
            <a href="#services">Our services</a>
            <a href="#work">Our work</a>
            <a href="#commercial">Commercial inquiries</a>
            <a href="#faq">Common questions</a>
          </div>
          <div>
            <h2>Get in touch</h2>
            <a href={`tel:${business.tel}`}>{business.phone}</a>
            <a href={`mailto:${business.email}`}>{business.email}</a>
            <span>Belmont, Michigan</span>
            <a href="#estimate">Request a free estimate ↗</a>
          </div>
        </div>
        <section className="footer-social" aria-labelledby="social-heading">
          <h2 id="social-heading">Find Gillis online</h2>
          <ul>
            {socialProfiles.map((profile) => (
              <li key={profile.name}>
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${profile.name} (opens in a new tab)`}
                  title={profile.name}
                >
                  <SocialIcon name={profile.name} />
                </a>
              </li>
            ))}
          </ul>
        </section>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {business.name}
          </span>
          <span>Michigan roots. Expert solutions.</span>
        </div>
      </footer>
      <div className="mobile-contact">
        <a href={`tel:${business.tel}`}>
          <Icon name="phone" /> Call now
        </a>
        <a href="#estimate">
          Free estimate <span aria-hidden="true">↗</span>
        </a>
      </div>
      <dialog
        ref={serviceDialog}
        className="service-modal"
        aria-labelledby="service-title"
        onClose={() => setServiceIndex(null)}
      >
        {activeService && (
          <>
            <button
              className="close"
              autoFocus
              onClick={() => setServiceIndex(null)}
              aria-label="Close service details"
            >
              ✕
            </button>
            <Icon name={activeService.icon} />
            <p className="eyebrow">GILLIS TREE SOLUTIONS</p>
            <h2 id="service-title">{activeService.name}</h2>
            <h3>{activeService.lead}</h3>
            <p>{activeService.description}</p>
            <ul>
              {activeService.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
            <p>{activeService.preparation}</p>
            <a
              className="button"
              href="#estimate"
              onClick={() => setServiceIndex(null)}
            >
              Request a free estimate ↗
            </a>
          </>
        )}
      </dialog>
      <dialog
        ref={galleryDialog}
        className="gallery-modal"
        aria-labelledby="gallery-title"
        onClose={() => setProjectIndex(null)}
      >
        {activeProject && (
          <>
            <div className="gallery-toolbar">
              <h2 id="gallery-title">{activeProject.title}</h2>
              <button
                className="close"
                autoFocus
                onClick={() => setProjectIndex(null)}
                aria-label="Close project image"
              >
                ✕
              </button>
            </div>
            <div className="gallery-large">
              <Image
                src={activeProject.image}
                alt={activeProject.alt}
                fill
                sizes="90vw"
              />
            </div>
            <p className="gallery-disclosure">Before (left) / After (right)</p>
            <div className="gallery-controls">
              <button
                onClick={() =>
                  setProjectIndex(
                    ((projectIndex ?? 0) + projects.length - 1) %
                      projects.length,
                  )
                }
                aria-label="Previous project"
              >
                ← Previous
              </button>
              <span>
                {(projectIndex ?? 0) + 1} / {projects.length}
              </span>
              <button
                onClick={() =>
                  setProjectIndex(((projectIndex ?? 0) + 1) % projects.length)
                }
                aria-label="Next project"
              >
                Next →
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
