import Image from "next/image";
import Link from "next/link";
import { ExternalLinkArrow } from "./external-link-arrow";

export type SelectedWorkCardProject = {
  title: string;
  image: string;
  alt: string;
  tags: string[];
  href?: string;
  description?: string;
};

export function Pill({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <span className={`pill${dark ? " pill-dark" : ""}`}>{children}</span>;
}

export function SelectedWorkCard({
  project,
  ordinal,
  staticImage = false,
}: {
  project: SelectedWorkCardProject;
  ordinal?: string;
  staticImage?: boolean;
}) {
  const cardContent = (
    <>
      <div className="project-media">
        <Image className="project-image" src={project.image} alt={project.alt} width={397} height={298} />
        {project.href && !staticImage ? (
          <span className="project-card__overlay" aria-hidden="true">
            <span>View this project</span>
            <ExternalLinkArrow />
          </span>
        ) : null}
      </div>
      <div className="project-details">
        {ordinal ? <span className="project-card__number">{ordinal}</span> : null}
        <h3>{staticImage && project.href ? <Link href={project.href}>{project.title}</Link> : project.title}</h3>
        {project.description && (
          <p className="selected-work-card__description">
            {project.description}
          </p>
        )}
        {project.tags.length > 0 ? (
          <div className="tag-list">
            {project.tags.map((tag) => <Pill key={tag}>{tag}</Pill>)}
          </div>
        ) : null}
      </div>
    </>
  );

  const className = "project-card project-card--homepage";

  return project.href && !staticImage ? (
    <Link className={className} href={project.href}>{cardContent}</Link>
  ) : (
    <article className={className}>{cardContent}</article>
  );
}
