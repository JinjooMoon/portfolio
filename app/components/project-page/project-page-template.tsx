import Image from "next/image";
import { Fragment } from "react";
import { SiteHeader } from "../site-header";
import { SiteFooter } from "../site-footer";
import { SelectedWorkCard } from "../selected-work-card";
import { ExternalLinkArrow, ExternalLinkIcon } from "../external-link-arrow";
import { ProjectComparison } from "./project-comparison";
import { InsightCallout } from "./insight-callout";
import { ProjectGallery } from "./project-gallery";
import { ProjectImageProtection } from "./project-image-protection";
import { ProjectScrollReveal } from "./project-scroll-reveal";
import { ProjectSectionNavigation } from "./project-section-navigation";
import { CaseStudyImagePlaceholder } from "./case-study-image-placeholder";
import { ProjectImageRow } from "../project-image-row";
import { getProjectGallery } from "../../data/projects/get-project-gallery";
import { selectedWorkProjects } from "../../data/selected-work";
import type { ProjectPageConfig, ProjectSection, ProjectTextBlock } from "./project-page-types";
import "./project-page.css";

const projectSectionIds = ["project-top"];

function ProjectHeroContent({ project }: { project: ProjectPageConfig }) {
  const homepageCard = selectedWorkProjects.find((item) => item.href === `/${project.slug}`);
  const description = homepageCard ? homepageCard.description : project.description;
  const metadata = project.metadata ?? [
    { label: "Status", value: project.status },
    ...(project.year ? [{ label: "Year", value: project.year }] : []),
  ];
  return (
    <div className="project-hero__copy">
      {description ? <p className="project-hero__eyebrow">{description}</p> : null}
      <h1>{project.title}</h1>
      <div className={`project-hero__meta${project.metadata ? " project-hero__meta--detailed" : ""}`}>
        {metadata.map((item) => <div key={item.label}><p>{item.label}</p>{item.value}</div>)}
      </div>
      {project.liveUrl && project.gallery?.length ? (
        <div className="project-hero__links project-hero__links--stack-mobile">
          <a className="project-hero__live-link project-hero__live-link--external" href={project.liveUrl} target="_blank" rel="noreferrer">
            Click to view the live site <ExternalLinkIcon className="project-hero__external-icon" />
          </a>
          <a className="project-hero__live-link project-hero__live-link--gallery" href="#project-gallery">
            View project gallery <Image src="/images/back-to-top-arrow.svg" alt="" width={24} height={24} />
          </a>
        </div>
      ) : (
        <>
          {project.liveUrl ? (
            <a className="project-hero__live-link project-hero__live-link--external" href={project.liveUrl} target="_blank" rel="noreferrer">
              Click to view the live site <ExternalLinkIcon className="project-hero__external-icon" />
            </a>
          ) : null}
          {project.gallery?.length ? (
            <a className="project-hero__live-link project-hero__live-link--gallery" href="#project-gallery">
              View project gallery <Image src="/images/back-to-top-arrow.svg" alt="" width={24} height={24} />
            </a>
          ) : null}
        </>
      )}
    </div>
  );
}

function ProjectHero({ project }: { project: ProjectPageConfig }) {
  return (
    <section className="project-hero">
      <div className="project-container project-hero__inner">
        <ProjectHeroContent project={project} />
      </div>
    </section>
  );
}

function SectionDivider() {
  return <div className="project-section-divider" aria-hidden="true" />;
}

function RenderTextBlocks({ blocks = [] }: { blocks?: ProjectTextBlock[] }) {
  return blocks.map((block, index) => (
    <div className="project-copy-block" key={`${block.heading ?? block.subheading ?? "block"}-${index}`}>
      {block.heading ? block.headingLevel === "h4" ? <h4>{block.heading}</h4> : <h3>{block.heading}</h3> : null}
      {block.subheading ? <h3>{block.subheading}</h3> : null}
      {block.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {block.items?.length ? <ul className="project-copy-block__list">{block.items.map((item) => <li key={item}>{item}</li>)}</ul> : null}
    </div>
  ));
}

function BusinessVictoriaUxDeepDive({ section }: { section: ProjectSection }) {
  return (
    <section id={section.id} className="project-content-section project-content-section--split business-ux-deep-dive">
      <h2>{section.title}</h2>
      <div className="project-section-content">
      <RenderTextBlocks blocks={section.content} />
      {section.linkLabel && section.linkUrl && (
        <a
          href={section.linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="project-section__link"
        >
          {section.linkLabel}
          <span aria-hidden="true"> ↗</span>
        </a>
      )}
      <InsightCallout>How might we help time-poor business owners quickly understand whether an opportunity is relevant and worth their time?</InsightCallout>
      </div>
    </section>
  );
}

function BusinessVictoriaVisualRefresh({ section }: { section: ProjectSection }) {
  const focusAreas = [
    "Explored CTA combinations using the new colour palette, checking text and background combinations to maintain sufficient colour contrast and accessibility.",
    "To create a more modern visual feel, I explored larger image treatments with reduced spacing between images, creating a more connected and immersive experience.",
    "Headings and supporting copy were kept aligned to the left to create a consistent reading line and improve readability across content-heavy layouts.",
  ];

  return (
    <section id={section.id} className="project-content-section project-content-section--split business-visual-refresh">
      <h2>{section.title}</h2>
      <div className="project-section-content">
      <RenderTextBlocks blocks={section.content} />
      {section.linkLabel && section.linkUrl ? (
        <a
          className="project-section__link"
          href={section.linkUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {section.linkLabel}
          <ExternalLinkArrow />
        </a>
      ) : null}
      <div className="business-focus-group">
        <h3>Key focus areas</h3>
        <div className="business-focus-list">
          {focusAreas.map((item) => <p key={item}><Image src="/images/business-victoria/marker.svg" alt="" width={6} height={24} />{item}</p>)}
        </div>
      </div>
      <div className="business-refresh-grid">
        <figure className="business-refresh-stack">
          {["colour-combination-1.png", "colour-combination-2.png", "colour-combination-3.png", "colour-combination-4.png"].map((src) => (
            <Image key={src} src={`/images/business-victoria/${src}`} alt="Business Victoria accessible colour combination exploration" width={1440} height={500} />
          ))}
          <figcaption>Accessible colour combinations</figcaption>
        </figure>
        <div className="business-refresh-stack business-refresh-stack--right">
          <figure>
            <Image src="/images/business-victoria/immersive-imagery.png" alt="Business Victoria immersive imagery example" width={1440} height={958} />
            <figcaption>Larger, more immersive imagery</figcaption>
          </figure>
          <figure>
            <Image src="/images/business-victoria/content-hierarchy.png" alt="Business Victoria clearer content hierarchy example" width={1440} height={722} />
            <figcaption>Clearer content hierarchy</figcaption>
          </figure>
        </div>
        </div>
      </div>
    </section>
  );
}

function BusinessVictoriaFinalDesigns({ section }: { section: ProjectSection }) {
  return (
    <section id={section.id} className="project-content-section project-content-section--split business-final-designs">
      <h2>{section.title}</h2>
      <div className="project-section-content">
      <RenderTextBlocks blocks={section.intro} />
      <h3>Homepage</h3>
      {section.comparisons?.map((comparison, index) => <ProjectComparison key={`${section.id}-comparison-${index}`} {...comparison} />)}
      <h3>Learning &amp; Advice</h3>
      {section.imageRows?.map((row, index) => <ProjectImageRow key={`${section.id}-row-${index}`} {...row} />)}
      </div>
    </section>
  );
}

function LocalCouncilsSADynamicExperience({ section }: { section: ProjectSection }) {
  const groups = section.dynamicExperience
    ? [section.dynamicExperience.colour, section.dynamicExperience.layout, section.dynamicExperience.visualDetails]
    : [];

  return (
    <section id={section.id} className="project-content-section project-content-section--split lcsa-dynamic-experience">
      <h2>{section.title}</h2>
      <div className="project-section-content">
      <RenderTextBlocks blocks={section.content} />
      {groups.map((group) => (
        <div className="lcsa-dynamic-group" key={group.heading}>
          <h3>{group.heading}</h3>
          <p>{group.text}</p>
          <ProjectImageRow {...group.imageRow} />
        </div>
      ))}
      </div>
    </section>
  );
}

function OutdoorRecreationVictoriaApproach({ section }: { section: ProjectSection }) {
  return (
    <section id={section.id} className="project-content-section project-content-section--split orv-approach-section">
      <h2>{section.displayTitle ?? section.title}</h2>
      <div className="project-section-content">
      <RenderTextBlocks blocks={section.content} />
      <div className="orv-approach-grid">
        <figure>
          <div className="orv-approach-crop"><Image src="/images/outdoor-recreation-victoria/gallery/orv-gallery-01.png" alt="Existing outdoor recreation website review" width={844} height={790} /></div>
          <figcaption>Reviewing the existing experiences helped surface what stakeholders valued and what could be improved or left behind.</figcaption>
        </figure>
        <figure>
          <div className="orv-approach-crop"><Image src="/images/outdoor-recreation-victoria/gallery/orv-gallery-02.png" alt="Outdoor recreation reference examples" width={833} height={460} /></div>
          <figcaption>Examples from other organisations helped provide a shared reference point for discussing different approaches to content, navigation and visual design.</figcaption>
        </figure>
      </div>
      {section.imageRows?.map((row, index) => <ProjectImageRow key={`${section.id}-row-${index}`} {...row} />)}
      </div>
    </section>
  );
}

function RenderSection({ section, projectSlug }: { section: ProjectSection; projectSlug: string }) {
  if (projectSlug === "local-councils-sa" && section.id === "creating-dynamic-experience") return <LocalCouncilsSADynamicExperience section={section} />;
  if (projectSlug === "outdoor-recreation-victoria" && section.id === "the-approach") return <OutdoorRecreationVictoriaApproach section={section} />;
  if (projectSlug === "business-victoria" && section.id === "ux-deep-dive") return <BusinessVictoriaUxDeepDive section={section} />;
  if (projectSlug === "business-victoria" && section.id === "visual-refresh") return <BusinessVictoriaVisualRefresh section={section} />;
  if (projectSlug === "business-victoria" && section.id === "final-designs") return <BusinessVictoriaFinalDesigns section={section} />;

  const hasDecisionGrid = section.id === "key-design-decisions" && section.comparisons?.length;

  if (hasDecisionGrid) {
    return (
      <section id={section.id} className={`project-content-section project-content-section--split project-decision-section ${projectSlug === "penrith-city-council" ? "penrith-key-design-decisions" : ""}`.trim()}>
        <h2>{section.displayTitle ?? section.title}</h2>
        <div className="project-section-content">
        <RenderTextBlocks blocks={section.intro} />
        <div className="project-decisions">
          {section.content?.map((block, index) => (
            <article className="project-decision" key={`${block.heading ?? block.subheading ?? "decision"}-${index}`}>
              {block.heading ? block.headingLevel === "h4" ? <h4>{block.heading}</h4> : <h3>{block.heading}</h3> : null}
              {block.subheading ? <h3>{block.subheading}</h3> : null}
              {block.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.comparisons?.[index] ? <ProjectComparison {...section.comparisons[index]} layout="weighted" /> : null}
            </article>
          ))}
        </div>
        </div>
      </section>
    );
  }

  return (
    <section id={section.id} className="project-content-section project-content-section--split">
      <h2>{section.displayTitle ?? section.title}</h2>
      <div className="project-section-content">
      <RenderTextBlocks blocks={section.intro} />
      <RenderTextBlocks blocks={section.content} />
      {section.linkLabel && section.linkUrl ? (
        <a
          className="project-outcome__link"
          href={section.linkUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {section.linkLabel}
          <ExternalLinkArrow />
        </a>
      ) : null}
      {section.processGroups?.length ? (
        <div className="project-process-groups">
          {section.processGroups.map((group) => (
            <div className={`project-process-group ${group.className ?? ""}`.trim()} key={group.label}>
              <h3>{group.label}</h3>
              <div className="project-process-steps">
                {group.steps.map((step, index) => (
                  <Fragment key={step}>
                    <span>{step}</span>
                    {index < group.steps.length - 1 ? <b aria-hidden="true">→</b> : null}
                  </Fragment>
                ))}
              </div>
              {group.imageRows?.map((row, index) => <ProjectImageRow key={`${group.label}-row-${index}`} {...row} />)}
            </div>
          ))}
        </div>
      ) : null}
      {section.imageRows?.map((row, index) => row.heading ? (
        <div className="project-image-group" key={`${section.id}-row-${index}`}>
          <h3>{row.heading}</h3>
          <ProjectImageRow {...row} />
        </div>
      ) : <ProjectImageRow key={`${section.id}-row-${index}`} {...row} />)}
      {section.comparisons?.map((comparison, index) => <ProjectComparison key={`${section.id}-comparison-${index}`} {...comparison} />)}
      {section.imagePlaceholders?.map((placeholder) => <CaseStudyImagePlaceholder key={placeholder.number} {...placeholder} />)}
      {section.subsections?.map((subsection) => <RenderSection key={subsection.id} section={subsection} projectSlug={projectSlug} />)}
      </div>
    </section>
  );
}

export async function ProjectPageTemplate({ project: projectConfig }: { project: ProjectPageConfig }) {
  const project = { ...projectConfig, gallery: await getProjectGallery(projectConfig.slug) };
  const tocItems = [
    ...(project.tocItems ?? [
      ...project.sections.map((section) => ({ label: section.tocTitle ?? section.title, targetId: section.id })),
      ...(project.outcome ? [{ label: "Outcome", targetId: "outcome" }] : []),
    ]),
    ...(project.gallery?.length ? [{ label: "Project gallery", targetId: "project-gallery" }] : []),
  ];

  return (
    <main id="project-top" className="project-page">
      <ProjectImageProtection />
      <ProjectScrollReveal />
      <SiteHeader sectionIds={projectSectionIds} variant="project" />
      <div className="project-body">
      <ProjectSectionNavigation items={tocItems} />
      <ProjectHero project={project} />
      <div className="project-container project-overview">
        <div className="project-toc">
          <h2>Table of content</h2>
          <nav aria-label="Project sections">
            {tocItems.map((item) => <a key={`${item.label}-${item.targetId}`} href={`#${item.targetId}`}>{item.label}</a>)}
          </nav>
        </div>
        <section className="project-role" aria-labelledby="project-role-heading">
          <h2 id="project-role-heading">My role &amp; responsibilities</h2>
          <dl>
            {([
              ["Contribution", project.responsibilities.contribution],
              ["Collaboration", project.responsibilities.collaboration],
              ["Delivery", project.responsibilities.delivery],
            ] as const).map(([label, items]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
      <div className="project-main-content">
        {project.sections.map((section) => (
          <div key={section.id}><SectionDivider /><div className="project-container"><RenderSection section={section} projectSlug={project.slug} /></div></div>
        ))}
        {project.outcome ? (
          <>
            <SectionDivider />
            <section id="outcome" className="project-container project-content-section project-content-section--split project-outcome-section">
              <h2>{project.outcome.title}</h2>
              <div className="project-section-content">
              {project.outcome.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {project.outcome.linkUrl ? (
                <a className="project-outcome__link" href={project.outcome.linkUrl} target="_blank" rel="noreferrer">
                  {project.outcome.linkLabel ?? "Click to view the live site"} <ExternalLinkArrow />
                </a>
              ) : null}
              </div>
            </section>
          </>
        ) : null}
      </div>
      {project.gallery?.length ? <><SectionDivider /><ProjectGallery items={project.gallery} /></> : null}
      </div>
      <SectionDivider />
      <section className="project-related-section">
        <div className="project-shell">
          <h2>Would you like to see more of my case studies?</h2>
          <div className="project-related-grid">{project.relatedProjects.slice(0, 2).map((related) => (
            <SelectedWorkCard key={related.title} project={{ ...related, tags: [] }} staticImage />
          ))}</div>
        </div>
      </section>
      <SiteFooter topId="project-top" />
    </main>
  );
}
