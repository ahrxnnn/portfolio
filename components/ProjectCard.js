import Button from "@/components/Button";

// A project shown as a code-editor window: a title bar with the file name,
// a big outlined project number, the language icon, details and links.
export default function ProjectCard({ project, number }) {
  const { title, category, fileName, icon: Icon, iconColor, description, tech, github, live } = project;
  const label = String(number).padStart(2, "0");

  return (
    <article className="group h-full rounded-xl bg-gradient-to-br from-sky-400 via-purple-500 to-pink-500 p-[2px] transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/30">
      <div className="flex h-full flex-col overflow-hidden rounded-[10px] bg-white dark:bg-[#1b1b1d]">
        {/* Window title bar */}
        <div className="flex items-center gap-3 border-b border-zinc-200 bg-zinc-100 px-4 py-3 dark:border-zinc-800 dark:bg-[#232325]">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-yellow-400" />
            <span className="h-3 w-3 rounded-full bg-green-400" />
          </div>
          <p className="flex-1 truncate font-mono text-xs text-zinc-500 dark:text-zinc-400">{fileName}</p>
          <span className="text-[10px] font-bold uppercase tracking-widest text-purple-600 dark:text-purple-400">
            {category}
          </span>
        </div>

        <div className="relative flex flex-1 flex-col p-7">
          {/* Big outlined number in the corner */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-5 top-2 select-none text-7xl font-extrabold text-transparent opacity-60 transition group-hover:opacity-100 [-webkit-text-stroke:1.5px_rgb(168_85_247)]"
          >
            {label}
          </span>

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-100 ring-1 ring-zinc-200 transition duration-300 group-hover:rotate-6 group-hover:scale-110 dark:bg-white/5 dark:ring-white/10">
            <Icon className={`h-9 w-9 ${iconColor}`} aria-hidden="true" />
          </div>

          <h3 className="mt-6 text-2xl font-bold leading-tight text-zinc-900 dark:text-white">{title}</h3>
          <p className="mt-3 flex-1 leading-relaxed text-zinc-600 dark:text-zinc-300">{description}</p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {tech.map((item) => (
              <li
                key={item}
                className="rounded-md bg-purple-100 px-2.5 py-1 font-mono text-xs text-purple-700 dark:bg-purple-500/10 dark:text-purple-300"
              >
                {`<${item} />`}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-6 border-t border-zinc-200 pt-5 dark:border-zinc-800">
            {github && (
              <Button href={github} variant="underline" external>
                Learn more →
              </Button>
            )}
            {live && (
              <Button href={live} variant="underline" external>
                Live app ↗
              </Button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
