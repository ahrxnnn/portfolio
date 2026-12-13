import Link from "next/link";

const variants = {
  // Outlined accent box, used for the hero call-to-action.
  outline:
    "border-2 border-purple-500 px-5 py-2 text-purple-500 hover:bg-purple-600 hover:text-white dark:text-purple-400 dark:hover:text-white",
  // Uppercase text with an accent underline bar, used on project rows and forms.
  underline:
    "border-b-4 border-purple-600 px-1 pb-1 text-sm font-bold uppercase tracking-[0.2em] text-zinc-900 hover:text-purple-500 dark:text-white dark:hover:text-purple-400",
};

// Renders a Next.js Link for internal routes, or a normal <a> for external links and files.
export default function Button({ href, children, variant = "outline", external = false, download = false }) {
  const className = `inline-flex items-center gap-2 font-medium transition ${variants[variant]}`;

  if (external || download) {
    return (
      <a
        href={href}
        className={className}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        download={download || undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
