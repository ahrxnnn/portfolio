"use client";

import { useMemo, useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import ProjectFilter from "@/components/ProjectFilter";
// Imported here (not passed as a prop) because project icons are components,
// and functions cannot be sent from a Server Component to a Client Component.
import { projects } from "@/data/projects";

export default function ProjectList() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // Build the filter buttons from the categories that exist in the data.
  const categories = useMemo(
    () => ["All", ...new Set(projects.map((project) => project.category))],
    []
  );

  // Recompute the visible projects only when the filter, search or data changes.
  const visibleProjects = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = activeCategory === "All" || project.category === activeCategory;
      const matchesSearch =
        query === "" ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.tech.some((item) => item.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  return (
    <div>
      <ProjectFilter
        categories={categories}
        activeCategory={activeCategory}
        onSelect={setActiveCategory}
        searchTerm={searchTerm}
        onSearch={setSearchTerm}
      />

      {visibleProjects.length > 0 ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} number={projects.indexOf(project) + 1} />
          ))}
        </div>
      ) : (
        <p className="border border-dashed border-zinc-400 p-10 text-center text-zinc-500 dark:border-zinc-600">
          No projects match your search.
        </p>
      )}
    </div>
  );
}
