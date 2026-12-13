import AboutIntro from "@/components/AboutIntro";
import Button from "@/components/Button";
import EducationCard from "@/components/EducationCard";
import SectionTitle from "@/components/SectionTitle";
import SkillCard from "@/components/SkillCard";
import { education } from "@/data/education";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";

export const metadata = {
  title: "About",
  description: `Biography, education, skills and career goals of ${profile.fullName}.`,
};

export default function AboutPage() {
  return (
    <div className="animate-fade-up mx-auto max-w-6xl px-6 py-20">
      <section>
        <SectionTitle title="About" />
        <AboutIntro profile={profile} skills={skills} />
      </section>

      <section className="mt-32">
        <SectionTitle title="Skills" />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <SkillCard
              key={skill.id}
              name={skill.name}
              icon={skill.icon}
              color={skill.color}
              description={skill.description}
            />
          ))}
        </ul>
      </section>

      <section className="mt-32">
        <SectionTitle title="Education" />
        <div className="grid gap-8 md:grid-cols-2">
          {education.map((item) => (
            <EducationCard key={item.id} {...item} />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-32 max-w-3xl">
        <SectionTitle title="Goals" />
        <ul className="space-y-4 text-lg">
          {profile.careerGoals.map((goal) => (
            <li key={goal} className="flex gap-4 text-zinc-700 dark:text-zinc-100">
              <span className="mt-2.5 h-2 w-2 shrink-0 bg-purple-500" aria-hidden="true" />
              {goal}
            </li>
          ))}
        </ul>
      </section>

      {profile.resume && (
        <section className="mt-32 text-center">
          <SectionTitle title="Resume" subtitle="View or download a copy of my resume." />
          <div className="flex flex-wrap justify-center gap-10">
            <Button href={profile.resume} variant="underline" external>
              View resume
            </Button>
            <Button href={profile.resume} variant="underline" download>
              Download PDF
            </Button>
          </div>
        </section>
      )}
    </div>
  );
}
