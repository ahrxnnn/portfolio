// A skill with its icon, name and a short description of what I can do with it.
export default function SkillCard({ name, icon: Icon, color, description }) {
  return (
    <li className="rounded-lg bg-gradient-to-br from-sky-400 via-purple-500 to-pink-500 p-[3px] transition hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-500/30">
      <div className="flex h-full flex-col gap-3 rounded-md bg-white p-6 dark:bg-[#1b1b1d]">
        <Icon className={`h-10 w-10 ${color}`} aria-hidden="true" />
        <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-zinc-900 dark:text-white">{name}</h3>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{description}</p>
      </div>
    </li>
  );
}
