import AboutIntro from "@/components/AboutIntro";
import Button from "@/components/Button";
import ProjectCard from "@/components/ProjectCard";
import SectionTitle from "@/components/SectionTitle";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-6 text-center">
        <h1 className="animate-fade-up text-4xl font-normal leading-snug text-zinc-900 sm:text-5xl dark:text-white">
          Hello, I&apos;m <span className="text-purple-500 dark:text-purple-400">{profile.firstName}</span>.
          <br />
          I&apos;m {profile.heroLine}
        </h1>
        <p className="animate-fade-up mt-4 max-w-xl text-zinc-600 [animation-delay:150ms] dark:text-zinc-400">
          {profile.tagline}
        </p>
        <div className="animate-fade-up mt-8 flex flex-wrap justify-center gap-4 [animation-delay:300ms]">
          <a
            href="#about"
            className="inline-flex items-center gap-3 border-2 border-purple-500 px-5 py-2 font-medium text-purple-500 transition hover:bg-purple-600 hover:text-white dark:text-purple-400 dark:hover:text-white"
          >
            View my work <span aria-hidden="true">↓</span>
          </a>
          {profile.resume && (
            <Button href={profile.resume} external>
              Resume
            </Button>
          )}
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <SectionTitle title="About" />
        <AboutIntro profile={profile} skills={skills} />
        <div className="mt-16 text-center">
          <Button href="/about" variant="underline">
            More about me
          </Button>
        </div>
      </section>

      {/* Projects */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <SectionTitle title="Projects" />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} number={index + 1} />
          ))}
        </div>
        <div className="mt-20 text-center">
          <Button href="/projects" variant="underline">
            See all projects
          </Button>
        </div>
      </section>

      {/* Contact call-to-action */}
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <SectionTitle
          title="Contact"
          subtitle="Have a question or want to work together? Leave your details and I'll get back to you as soon as possible."
        />
        <Button href="/contact">Get in touch</Button>
      </section>
    </>
  );
}
