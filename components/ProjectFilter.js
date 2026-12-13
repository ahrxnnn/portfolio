export default function ProjectFilter({ categories, activeCategory, onSelect, searchTerm, onSearch }) {
  return (
    <div className="mb-20 flex flex-col items-center gap-6">
      <div className="flex flex-wrap justify-center gap-6" role="group" aria-label="Filter projects by category">
        {categories.map((category) => {
          const isActive = category === activeCategory;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelect(category)}
              aria-pressed={isActive}
              className={`border-b-4 pb-1 text-sm font-bold uppercase tracking-[0.2em] transition ${
                isActive
                  ? "border-purple-600 text-zinc-900 dark:text-white"
                  : "border-transparent text-zinc-500 hover:text-purple-500 dark:text-zinc-400"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <label className="w-full max-w-sm">
        <span className="sr-only">Search projects</span>
        <input
          type="search"
          value={searchTerm}
          onChange={(event) => onSearch(event.target.value)}
          placeholder="Search projects..."
          className="w-full bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none ring-purple-500 transition focus:ring-2 dark:bg-[#2a2a2c] dark:text-white"
        />
      </label>
    </div>
  );
}
