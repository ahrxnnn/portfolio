// A square tile with a gradient border, the skill's icon and its name.
export default function SkillBadge({ name, icon: Icon, color }) {
  return (
    <li className="w-32 rounded-lg bg-gradient-to-br from-sky-400 via-purple-500 to-pink-500 p-[3px] transition hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-500/30 sm:w-36">
      <div className="flex h-24 flex-col items-center justify-center gap-2 rounded-md bg-white sm:h-28 dark:bg-[#1b1b1d]">
        <Icon className={`h-10 w-10 sm:h-12 sm:w-12 ${color}`} aria-hidden="true" />
        <span className="text-xs font-bold uppercase tracking-widest text-zinc-800 dark:text-white">
          {name}
        </span>
      </div>
    </li>
  );
}
