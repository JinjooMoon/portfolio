import type { ProjectPageConfig } from "../../components/project-page/project-page-types";

const asset = (name: string) => `/images/sa-government-design-system/${name}`;

export const saGovernmentDesignSystem: ProjectPageConfig = {
  slug: "sa-government-design-system",
  title: "SA Government Design System",
  tags: [],
  status: "In development",
  year: "2026",
  heroTone: "#004b88",
  responsibilities: {
    contribution: [
      "High-fidelity designs",
    ],
    collaboration: [
      "Designer usage guidance",
      "Developer handover guidance",
    ],
    delivery: [
      "Figma variables",
      "Reusable components",
      "Responsive design examples",
      "Design system documentation",
    ],
  },
  sections: [
    {
      id: "overview",
      title: "Overview",
      content: [{ heading: "A shared foundation for government digital services", paragraphs: [
        "The SA Government Design System is a shared design foundation intended to support consistent, accessible and scalable digital experiences across South Australian government services.",
        "The goal was to establish a reusable system of design foundations, components and guidelines that could support common patterns across government websites while allowing flexibility for different agency requirements.",
        "As UI Designer / Design System Lead, I led much of the design system's UI architecture and design work, from establishing the token structure and responsive foundations to developing the component library and supporting documentation.",
      ] }],
      imageRows: [{ variation: "single", images: [{
        src: asset("overview.png"), width: 1738, height: 425,
        alt: "Design system foundations arranged in Figma, including colour primitives, brand themes, typography, responsive layouts, spacing, radius and shadows.",
        caption: "An overview of the SA Government Design System in Figma.",
      }] }],
    },
    {
      id: "challenge",
      title: "The challenge",
      content: [{ heading: "Balancing consistency with flexibility", paragraphs: [
        "Government websites have different identities, navigation structures and content requirements. The challenge was to establish shared patterns without losing the flexibility needed to support those differences.",
      ], items: [
        "Establish consistency across shared UI patterns.",
        "Support different agency identities and requirements.",
        "Create reusable and scalable design foundations.",
        "Provide clear documentation for design and development handover.",
      ] }],
    },
    {
      id: "foundations",
      title: "Building the foundations",
      content: [
        { heading: "Creating a structured design foundation", paragraphs: [
          "I established shared foundations for colour, typography, spacing, grid and layout, responsive behaviour, radius and other reusable design properties. Variables and styles provide a consistent starting point while allowing the system to evolve.",
        ] },
        { heading: "Base → Semantic → Context", paragraphs: [
          "The colour architecture separates raw palette values from brand roles and interface usage. This makes changes easier to manage and gives the system a flexible foundation for different requirements.",
          "Base colours contain the raw values. Semantic colours give those values roles such as primary, secondary, accent and status. Context colours describe how colours are used for text, surfaces, icons and borders.",
          "For example, primitives/gws/blue is referenced by brand-theme/brand/primary/default, which is referenced by brand-theme/context/surface/button. Other tokens can follow different relationships where appropriate.",
        ] },
      ],
      imageRows: [
        { variation: "two-equal", className: "sa-colour-theme-images", images: [{
          src: asset("brand-theme.png"), width: 720, height: 717,
          alt: "Figma brand-theme variables showing primary, secondary, accent and status colour roles with references to primitive colours.",
          caption: "Brand-theme variables connect colour roles to the foundational palette.",
        }, {
          src: asset("colour-primitives.png"), width: 721, height: 515,
          alt: "Figma primitive colour variables listing the government palette and their hexadecimal values.",
          caption: "Primitive colour values provide the base palette for the system.",
        }] },
        { variation: "single", images: [{
          src: asset("typography.png"), width: 1283, height: 743,
          alt: "Typography variables showing display and heading sizes across desktop, tablet and mobile breakpoints.",
          caption: "Responsive typography foundations support different screen sizes.",
        }] },
      ],
    },
    {
      id: "component-library",
      title: "Designing the component library",
      content: [{ heading: "Building reusable interface patterns", paragraphs: [
        "I translated the foundations into a reusable component library, bringing shared interface patterns together with the variants and responsive examples needed for different contexts.",
        "The library includes headers and navigation, buttons and calls to action, cards, banners, alerts and feedback, accordions, tabs, drawers, tables and footers. Interaction states and component variations help communicate how each pattern is intended to work.",
      ] }],
      imageRows: [
        { variation: "single", images: [{
          src: asset("components.png"), width: 1636, height: 675,
          alt: "Figma component library showing cards, headers, navigation, banners, alerts, accordions, tables, calls to action and footers.",
          caption: "A reusable library of shared government interface components.",
        }] },
        { variation: "single", images: [{
          src: asset("responsive-templates.png"), width: 1535, height: 718,
          alt: "Homepage, landing page and content page designs shown across desktop, tablet and mobile viewport widths.",
          caption: "Responsive page templates adapt shared components across different screen sizes.",
        }] },
      ],
    },
    {
      id: "documentation",
      title: "Documentation and handover",
      content: [{ heading: "Making the system easier to use", paragraphs: [
        "I created supporting documentation to help designers and developers understand and use the system. The guidance brings together variable structure and naming conventions, design foundations, component anatomy and variants, and responsive examples.",
        "A Figma variable cheatsheet provides a reference for the collections and helps make the foundations easier to navigate and maintain.",
      ] }],
      imageRows: [{ variation: "single", images: [{
        src: asset("cta-documentation.png"), width: 1792, height: 920,
        alt: "Call-to-action component documentation covering usage guidance, anatomy, image placement variants and responsive behaviour.",
        caption: "CTA documentation covers usage, anatomy, variants and responsive behaviour.",
      }] }],
    },
    {
      id: "applying-the-system",
      title: "Applying the system",
      content: [{ heading: "Bringing the foundations into a real page context", paragraphs: [
        "The SA.GOV.AU page designs demonstrate how shared foundations and components can work together in a government service context. These desktop and mobile examples show the design direction, rather than a confirmed live implementation.",
      ] }],
      imageRows: [{ variation: "single", images: [{
        src: asset("applying-the-system.png"), width: 1479, height: 872,
        alt: "SA.GOV.AU homepage designs at desktop, tablet and mobile viewport widths.",
        caption: "Applying the shared design foundations across desktop and mobile layouts.",
      }] }],
    },
    {
      id: "current-progress",
      title: "Current progress",
      content: [{ heading: "From design foundations to implementation", paragraphs: [
        "The core design system foundation has been established, including the token architecture, responsive foundations, component library and supporting design documentation.",
        "The project is moving into implementation and application, with the next focus on applying the established system to additional agency requirements.",
      ] }],
    },
  ],
  relatedProjects: [
    {
      title: "Outdoor Recreation Victoria", href: "/outdoor-recreation-victoria",
      image: "/images/outdoor-recreation-victoria-thumbnail.png", alt: "Outdoor Recreation Victoria website design",
      description: "Creating a scalable design system for a growing digital ecosystem.", tags: [],
    },
    {
      title: "Penrith City Council", href: "/penrith-city-council",
      image: "/images/penrith-city-council-thumbnail.png", alt: "Penrith City Council website design",
      description: "Building a connected digital ecosystem across five sites.", tags: [],
    },
  ],
};
