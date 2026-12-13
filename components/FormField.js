// A filled input or textarea (the placeholder acts as the visible label)
// with an error message underneath.
export default function FormField({ id, label, type = "text", value, onChange, error, multiline = false }) {
  const inputClass = `w-full bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-500 focus:ring-2 dark:bg-[#2a2a2c] dark:text-white dark:placeholder:text-zinc-400 ${
    error ? "ring-2 ring-red-500" : "ring-purple-500"
  }`;

  const sharedProps = {
    id,
    name: id,
    value,
    onChange,
    placeholder: label,
    "aria-label": label,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
    className: inputClass,
  };

  return (
    <div>
      {multiline ? <textarea rows={5} {...sharedProps} /> : <input type={type} {...sharedProps} />}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
