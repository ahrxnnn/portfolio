import ProjectList from "@/components/ProjectList";
import SectionTitle from "@/components/SectionTitle";

export const metadata = {
  title: "Projects",
  description: "Websites and apps I have built, with their tech stack and links.",
};

export default function ProjectsPage() {
  return (
    <div className="animate-fade-up mx-auto max-w-6xl px-6 py-20">
      <SectionTitle title="Projects" />
      <ProjectList />
    </div>
  );
}
