import type { ProjectImageItem } from "../project-image-row";

export type ProjectTextBlock = {
  heading?: string;
  headingLevel?: "h3" | "h4";
  subheading?: string;
  paragraphs: string[];
  items?: string[];
};

export type CaseStudyImagePlaceholderConfig = {
  number: string;
  title: string;
  description: string;
  caption: string;
  aspectRatio: "16 / 9" | "4 / 3";
  layout?: "full-width" | "desktop-mobile";
  references: Array<{ label: string; url: string }>;
};

export type ProjectImageRowConfig = {
  variation: import("../project-image-row").ProjectImageRowVariation;
  images: ProjectImageItem[];
  className?: string;
  heading?: string;
};

export type ProjectComparison = {
  before: ProjectImageItem;
  after: ProjectImageItem;
  layout?: "equal" | "weighted";
};

export type ProjectGalleryItem = ProjectImageItem & {
  title: string;
  description?: string;
};

export type ProjectProcessGroup = {
  label: string;
  className?: string;
  steps: string[];
  imageRows?: ProjectImageRowConfig[];
};


export type DynamicExperienceGroup = {
  heading: string;
  text: string;
  imageRow: ProjectImageRowConfig;
};

export type ProjectSection = {
  id: string;
  title: string;
  tocTitle?: string;
  displayTitle?: string;
  intro?: ProjectTextBlock[];
  content?: ProjectTextBlock[];
  imageRows?: ProjectImageRowConfig[];
  comparisons?: ProjectComparison[];
  processGroups?: ProjectProcessGroup[];
  subsections?: ProjectSection[];
  dynamicExperience?: {
    colour: DynamicExperienceGroup;
    layout: DynamicExperienceGroup;
    visualDetails: DynamicExperienceGroup;
  };
  imagePlaceholders?: CaseStudyImagePlaceholderConfig[];
  linkLabel?: string;
  linkUrl?: string;
};

export type ProjectPageConfig = {
  slug: string;
  title: string;
  description?: string;
  contribution?: string;
  tags: string[];
  status: string;
  year?: string;
  metadata?: Array<{ label: string; value: string }>;
  responsibilities: {
    contribution: string[];
    collaboration: string[];
    delivery: string[];
  };
  heroTone: string;
  liveUrl?: string;
  heroGraphic?: string;
  tocItems?: Array<{ label: string; targetId: string }>;
  sections: ProjectSection[];
  outcome?: { title: string; paragraphs: string[]; linkLabel?: string; linkUrl?: string };
  gallery?: ProjectGalleryItem[];
  relatedProjects: Array<{
      title: string;
      image: string;
      alt: string;
      description?: string;
      tags: string[];
      href: string;
  }>;
};
