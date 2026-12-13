export default function EducationCard({ level, program, school, location, years }) {
  return (
    <article className="rounded-lg bg-gradient-to-br from-sky-400 via-purple-500 to-pink-500 p-[3px]">
      <div className="h-full rounded-md bg-white p-8 dark:bg-[#1b1b1d]">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple-600 dark:text-purple-400">
          {level}
        </p>
        <h3 className="mt-3 text-xl font-bold text-zinc-900 dark:text-white">{program}</h3>
        <p className="mt-2 text-zinc-700 dark:text-zinc-200">{school}</p>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{location}</p>
        <p className="mt-4 text-sm font-semibold text-zinc-500 dark:text-zinc-400">{years}</p>
      </div>
    </article>
  );
}
