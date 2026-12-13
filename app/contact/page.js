import ContactForm from "@/components/ContactForm";
import SectionTitle from "@/components/SectionTitle";
import { profile } from "@/data/profile";

export const metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.fullName}.`,
};

export default function ContactPage() {
  return (
    <div className="animate-fade-up mx-auto max-w-2xl px-6 py-20">
      <SectionTitle title="Contact" />
      <p className="mb-4 text-zinc-700 dark:text-zinc-100">
        Have a question or want to work together? Leave your details and I&apos;ll get back to you as soon as
        possible.
      </p>
      <p className="mb-10 text-sm text-zinc-500 dark:text-zinc-400">
        Or email me at{" "}
        <a href={`mailto:${profile.email}`} className="text-purple-600 hover:underline dark:text-purple-400">
          {profile.email}
        </a>{" "}
        · {profile.location}
      </p>
      <ContactForm recipient={profile.email} />
    </div>
  );
}
