import Link from "next/link";
import { FaAnglesUp } from "react-icons/fa6";
import SocialLinks from "@/components/SocialLinks";

export default function Footer({ name, email, github, year }) {
  return (
    <footer className="relative mt-24 bg-zinc-200 dark:bg-[#2a2a2c]">
      {/* Accent "back to top" square sitting on the footer's top edge */}
      <Link
        href="/"
        aria-label="Back to home"
        className="absolute left-1/2 top-0 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-purple-600 text-white transition hover:bg-purple-500"
      >
        <FaAnglesUp className="h-5 w-5" aria-hidden="true" />
      </Link>
      <div className="flex flex-col items-center gap-5 px-6 pb-8 pt-14">
        <SocialLinks email={email} github={github} />
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
          {name} ©{year}
        </p>
      </div>
    </footer>
  );
}
