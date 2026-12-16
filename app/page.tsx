"use client";

import { SiteHeader } from "./components/site-header";
import { SiteFooter } from "./components/site-footer";
import { OutlineButton } from "./components/outline-button";
import { SelectedWorkCard } from "./components/selected-work-card";
import { selectedWorkProjects } from "./data/selected-work";

export default function HomePage() {
  return (
    <main id="top" className="page-shell">
      <section className="hero-section" aria-labelledby="hero-heading">
        <SiteHeader />
        <div className="content-container hero-content">
          <div className="hero-copy">
            <p className="hero-eyebrow">Product - UX, UI &amp; design systems</p>
            <h1 id="hero-heading">Turning complexity into clear, consistent and accessible digital experiences.</h1>
            <p>I design across product, UX, UI and design systems, with a focus on government and higher education, to create digital services that are user-centred, inclusive and built to scale.</p>
          </div>
          <div className="hero-actions">
            <OutlineButton href="#selected-work" icon="/images/hero-cta-arrow.svg" iconAfter variant="primary">Case studies</OutlineButton>
            <OutlineButton href="#about-contact" icon="/images/hero-cta-arrow.svg" iconAfter>About &amp; contact</OutlineButton>
          </div>
          <div className="hero-focus" aria-label="Areas of focus">
            <span className="hero-focus__label">Areas of focus</span>
            <div className="hero-focus__items">
              <span>Design system architecture</span>
              <span>Complex digital experiences</span>
              <span>Scalable &amp; accessible UI</span>
            </div>
          </div>
        </div>
      </section>
      <section id="selected-work" className="work-section" aria-labelledby="work-heading">
        <div className="content-container">
          <div className="work-heading">
            <h2 id="work-heading">Case studies</h2>
            <p>2024 - Present</p>
          </div>
          <div className="project-grid">
            {selectedWorkProjects.map((project, index) => (
              <SelectedWorkCard
                key={project.title}
                project={project}
                ordinal={String(index + 1).padStart(2, "0")}
              />
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
