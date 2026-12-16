import { ProjectPageTemplate } from "../components/project-page/project-page-template";
import { projects } from "../data/projects";

export default function SaGovernmentDesignSystemPage() {
  return <ProjectPageTemplate project={projects["sa-government-design-system"]} />;
}
