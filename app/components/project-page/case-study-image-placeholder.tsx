import type { CaseStudyImagePlaceholderConfig } from "./project-page-types";

export function CaseStudyImagePlaceholder({
  number,
  title,
  description,
  caption,
  aspectRatio,
  layout = "full-width",
  references,
}: CaseStudyImagePlaceholderConfig) {
  const isDesktopMobile = layout === "desktop-mobile";

  return (
    <figure className="case-study-placeholder">
      <div className={`case-study-placeholder__panels${isDesktopMobile ? " case-study-placeholder__panels--devices" : ""}`}>
        {(isDesktopMobile ? references : [null]).map((reference) => (
          <div className="case-study-placeholder__panel" key={reference?.url ?? number}>
            <div
              className={`case-study-placeholder__visual${reference?.label === "Mobile" ? " case-study-placeholder__visual--mobile" : ""}`}
              style={{ aspectRatio: reference?.label === "Mobile" ? "4 / 5" : aspectRatio }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="4" width="18" height="16" rx="1" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="8" cy="9" r="1.5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M4 17l5-5 3 3 3-3 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
              <span className="case-study-placeholder__label">Image placeholder {number}</span>
              <span className="case-study-placeholder__title">{reference ? `${title} — ${reference.label}` : title}</span>
            </div>
            {reference ? (
              <a href={reference.url} target="_blank" rel="noopener noreferrer">
                View {reference.label.toLowerCase()} reference in Figma ↗
              </a>
            ) : null}
          </div>
        ))}
      </div>
      <p className="case-study-placeholder__description">{description}</p>
      {!isDesktopMobile ? (
        <div className="case-study-placeholder__references">
          {references.map((reference) => (
            <a key={reference.url} href={reference.url} target="_blank" rel="noopener noreferrer">
              {reference.label} ↗
            </a>
          ))}
        </div>
      ) : null}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
