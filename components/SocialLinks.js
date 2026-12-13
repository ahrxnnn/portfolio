import { FaEnvelope, FaGithub } from "react-icons/fa6";

export default function SocialLinks({ email, github }) {
  const iconClass =
    "flex h-11 w-11 items-center justify-center rounded-full bg-zinc-900 text-white transition hover:-translate-y-1 hover:bg-purple-600 dark:bg-white dark:text-zinc-900 dark:hover:bg-purple-500 dark:hover:text-white";

  return (
    <div className="flex gap-5">
      <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className={iconClass}>
        <FaGithub className="h-6 w-6" aria-hidden="true" />
      </a>
      <a href={`mailto:${email}`} aria-label="Send me an email" className={iconClass}>
        <FaEnvelope className="h-5 w-5" aria-hidden="true" />
      </a>
    </div>
  );
}
