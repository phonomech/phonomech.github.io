"use client";

import { useEffect, useState } from "react";
import { news, peopleGroups, research, type NewsItem } from "./content";

const navItems = [
  { id: "news", label: "News" },
  { id: "research", label: "Research" },
  { id: "people", label: "People" },
  { id: "contact", label: "Join us · Contact" },
] as const;

type SectionId = (typeof navItems)[number]["id"];

function WaveField() {
  return (
    <div className="wave-field" aria-hidden="true">
      <div className="wave-grid" />
      <div className="wave-line wave-line-a" />
      <div className="wave-line wave-line-b" />
      <div className="wave-line wave-line-c" />
      {["a", "b", "c", "d", "e", "f"].map((node) => (
        <span className={`wave-node node-${node}`} key={node} />
      ))}
      <span className="field-label field-label-a">LOSS</span>
      <span className="field-label field-label-b">GAIN</span>
      <span className="field-axis">x →</span>
    </div>
  );
}

function NewsVisual({ item }: { item: NewsItem }) {
  if (item.image) {
    return (
      <img
        className="news-image"
        src={item.image}
        alt="MechWave Lab launch artwork with asymmetric wave fields"
        width={1200}
        height={630}
      />
    );
  }

  return (
    <div
      className={`news-placeholder placeholder-${item.visual}`}
      role="img"
      aria-label={`Photo placeholder: ${item.caption}`}
    >
      <span className="placeholder-label">PHOTO PLACEHOLDER</span>
      <div className="placeholder-orbit" />
      <div className="placeholder-signal">
        {Array.from({ length: 11 }).map((_, index) => (
          <span key={index} />
        ))}
      </div>
      <span className="placeholder-number">MW—0{news.indexOf(item) + 1}</span>
    </div>
  );
}

function ResearchVisual({ slug }: { slug: string }) {
  return (
    <div
      className={`research-visual visual-${slug}`}
      role="img"
      aria-label={`Animated concept visual for ${slug} research`}
    >
      <span className="media-chip">ANIMATED CONCEPT VISUAL</span>
      {slug === "dynamics" && (
        <>
          <div className="dynamic-axis" />
          <div className="dynamic-wave wave-one" />
          <div className="dynamic-wave wave-two" />
          <span className="exceptional-point">EP</span>
        </>
      )}
      {slug === "topology" && (
        <div className="topology-lattice" aria-hidden="true">
          {Array.from({ length: 30 }).map((_, index) => (
            <span key={index} className={index % 7 === 0 ? "edge-node" : ""} />
          ))}
        </div>
      )}
      {slug === "programmable" && (
        <>
          <div className="control-bars" aria-hidden="true">
            {[34, 67, 45, 82, 58, 73, 39].map((height, index) => (
              <span key={index} style={{ "--bar-height": `${height}%` } as React.CSSProperties} />
            ))}
          </div>
          <div className="control-pulse" />
        </>
      )}
      <span className="media-hint">Replace with your experiment video, image, or GIF</span>
    </div>
  );
}

export default function Home() {
  const [activeSection, setActiveSection] = useState<SectionId>("news");
  const [showAllNews, setShowAllNews] = useState(false);
  const [selectedNews, setSelectedNews] = useState<number | null>(0);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible && navItems.some((item) => item.id === visible.target.id)) {
          setActiveSection(visible.target.id as SectionId);
        }
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0.08, 0.35] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const visibleNews = showAllNews ? news : news.slice(0, 4);
  const selectedItem = selectedNews === null ? null : news[selectedNews];

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="nav-shell">
          <a className="brand" href="#top" aria-label="MechWave Lab home">
            <span className="brand-mark" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>MECHWAVE LAB</span>
          </a>
          <nav className="primary-nav" aria-label="Primary navigation">
            {navItems.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? "page" : undefined}
                onClick={() => setActiveSection(item.id)}
              >
                <span>0{index + 1}</span>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">NON-HERMITIAN PHYSICS · MECHANICAL WAVES</p>
            <h1 id="hero-title">
              MECH<span>WAVE</span>
              <br />
              LAB
            </h1>
            <p className="hero-intro">
              Exploring how loss, gain, asymmetry, and topology reshape the
              behavior of waves—and how programmable experiments can turn those
              ideas into control.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#research">
                Explore our research <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-quiet" href="#contact">
                Join the lab
              </a>
            </div>
            <dl className="hero-facts">
              <div>
                <dt>03</dt>
                <dd>Research directions</dd>
              </div>
              <div>
                <dt>T + E</dt>
                <dd>Theory and experiment</dd>
              </div>
              <div>
                <dt>OPEN</dt>
                <dd>To collaboration</dd>
              </div>
            </dl>
          </div>
          <WaveField />
          <p className="hero-scroll" aria-hidden="true">
            SCROLL TO DISCOVER <span>↓</span>
          </p>
        </section>

        <section className="section news-section" id="news" aria-labelledby="news-title">
          <div className="section-heading">
            <p className="section-index">01 / NEWS</p>
            <div>
              <h2 id="news-title">Signals from the lab.</h2>
              <p>
                Short updates from our experiments, discussions, and group life.
                Select a headline to reveal its corresponding media.
              </p>
            </div>
          </div>

          <div className="news-board">
            <div className="news-list-wrap">
              <ol className="news-list">
                {visibleNews.map((item) => {
                  const originalIndex = news.indexOf(item);
                  const isSelected = selectedNews === originalIndex;
                  return (
                    <li key={item.isoDate} id={`news-${item.isoDate}`}>
                      <button
                        type="button"
                        aria-expanded={isSelected}
                        aria-controls="news-media"
                        onClick={() =>
                          setSelectedNews(isSelected ? null : originalIndex)
                        }
                      >
                        <time dateTime={item.isoDate}>{item.date}</time>
                        <span className="news-copy">{item.title}</span>
                        <span className="news-arrow" aria-hidden="true">
                          {isSelected ? "−" : "↗"}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
              <button
                type="button"
                className="expand-news"
                onClick={() => {
                  setShowAllNews((current) => !current);
                  if (showAllNews && selectedNews !== null && selectedNews > 3) {
                    setSelectedNews(null);
                  }
                }}
                aria-expanded={showAllNews}
              >
                <span>{showAllNews ? "Show recent news" : `View all ${news.length} news items`}</span>
                <span aria-hidden="true">{showAllNews ? "↑" : "↓"}</span>
              </button>
            </div>

            <figure className="news-media" id="news-media" aria-live="polite">
              {selectedItem ? (
                <>
                  <div className="news-media-frame">
                    <NewsVisual item={selectedItem} />
                  </div>
                  <figcaption>
                    <span>{selectedItem.date}</span>
                    {selectedItem.caption}
                    {!selectedItem.image && (
                      <small>
                        Demonstration placeholder — replace with your own lab photo.
                      </small>
                    )}
                  </figcaption>
                </>
              ) : (
                <div className="media-empty">
                  <span aria-hidden="true">↖</span>
                  <p>Select a headline to reveal its media.</p>
                </div>
              )}
            </figure>
          </div>
        </section>

        <section
          className="section research-section"
          id="research"
          aria-labelledby="research-title"
        >
          <div className="section-heading section-heading-light">
            <p className="section-index">02 / RESEARCH</p>
            <div>
              <h2 id="research-title">Where waves become design tools.</h2>
              <p>
                Our research connects fundamental wave physics with
                experimentally accessible mechanical systems.
              </p>
            </div>
          </div>

          <div className="research-list">
            {research.map((item) => (
              <article className="research-card" key={item.slug}>
                <div className="research-copy">
                  <span className="research-number">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <ul className="tag-list" aria-label={`${item.title} topics`}>
                    {item.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
                <ResearchVisual slug={item.slug} />
              </article>
            ))}
          </div>
        </section>

        <section className="section people-section" id="people" aria-labelledby="people-title">
          <div className="section-heading">
            <p className="section-index">03 / PEOPLE</p>
            <div>
              <h2 id="people-title">Different paths. Shared curiosity.</h2>
              <p>
                A group for researchers interested in mechanics, wave physics,
                topology, computation, and experimental design.
              </p>
            </div>
          </div>

          <aside className="prototype-note">
            <span>DEMO NOTICE</span>
            All names, affiliations, contact details, and news entries on this
            prototype are fictional and provided only to demonstrate the website
            design.
          </aside>

          <div className="people-groups">
            {peopleGroups.map((group) => (
              <section className="people-group" key={group.title}>
                <div className="group-title">
                  <h3>{group.title}</h3>
                  <span>{String(group.members.length).padStart(2, "0")}</span>
                </div>
                <div className="member-grid">
                  {group.members.map((member, memberIndex) => (
                    <article
                      className="member-card"
                      key={`${group.title}-${member.name}-${memberIndex}`}
                    >
                      <div
                        className="member-photo"
                        role="img"
                        aria-label={`Photo placeholder for ${member.name}`}
                      >
                        <span>{member.initials}</span>
                        <small>ADD PHOTO</small>
                      </div>
                      <div className="member-info">
                        <p className="member-role">{member.role}</p>
                        <h4>{member.name}</h4>
                        <p>{member.bio}</p>
                        {member.note && <span className="member-note">{member.note}</span>}
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </section>

        <section
          className="section contact-section"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="section-heading section-heading-contact">
            <p className="section-index">04 / JOIN US · CONTACT</p>
            <div>
              <h2 id="contact-title">Bring your questions.</h2>
              <p>
                We welcome inquiries from motivated students and researchers who
                are curious about waves, mechanics, and complex physical systems.
              </p>
            </div>
          </div>

          <div className="join-grid">
            <div className="join-copy">
              <p className="join-kicker">JOIN MECHWAVE LAB</p>
              <h3>Let’s explore what waves can do—together.</h3>
              <p>
                Possible opportunities may include postdoctoral research, PhD and
                master’s projects, undergraduate research, and short-term
                academic visits. Availability depends on current projects and
                funding.
              </p>
              <p>
                Applicants from physics, mechanics, engineering, applied
                mathematics, materials science, and related fields are encouraged
                to get in touch.
              </p>
            </div>
            <div className="application-card">
              <p>When you write, please include</p>
              <ol>
                <li>
                  <span>01</span>
                  A short introduction and your research interests
                </li>
                <li>
                  <span>02</span>
                  Your CV
                </li>
                <li>
                  <span>03</span>
                  Relevant publications, reports, or portfolio links
                </li>
                <li>
                  <span>04</span>
                  Preferred starting date and type of position
                </li>
              </ol>
            </div>
          </div>

          <div className="contact-card">
            <div>
              <p className="contact-label">PRINCIPAL INVESTIGATOR</p>
              <h3>Dr. Evelyn Hart</h3>
              <p>MechWave Laboratory for Non-Hermitian Dynamics</p>
            </div>
            <dl>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href="mailto:evelyn.hart@meridian.example">
                    evelyn.hart@meridian.example
                  </a>
                </dd>
              </div>
              <div>
                <dt>Office</dt>
                <dd>Maxwell Research Building · Room 512</dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>
                  Department of Applied Physics · Meridian Institute of Technology
                  · 88 Resonance Avenue · Northport 100084 · Exampleland
                </dd>
              </div>
            </dl>
            <span className="replace-badge">FICTIONAL CONTACT DETAILS</span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>MECHWAVE LAB</span>
        </a>
        <p>Non-Hermitian physics · Topological mechanics · Programmable waves</p>
        <p>© 2026 MechWave Lab · Fictional demonstration website</p>
      </footer>
    </>
  );
}
