// Big centred heading with an accent bar behind the lower-right of the word.
export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-16 text-center">
      <h2 className="relative inline-block text-4xl font-bold text-zinc-900 sm:text-5xl dark:text-white">
        <span aria-hidden="true" className="absolute -right-5 bottom-0.5 h-3 w-3/5 bg-purple-600 sm:h-4" />
        <span className="relative">{title}</span>
      </h2>
      {subtitle && (
        <p className="mx-auto mt-6 max-w-2xl text-zinc-600 dark:text-zinc-300">{subtitle}</p>
      )}
    </div>
  );
}
