import Avatar from "@/components/Avatar";
import SkillGrid from "@/components/SkillGrid";

// Avatar and bio on the left, staggered skill tiles on the right.
export default function AboutIntro({ profile, skills }) {
  return (
    <div className="grid items-center gap-16 lg:grid-cols-2">
      <div className="flex flex-col items-center gap-10">
        <Avatar photo={profile.photo} name={profile.fullName} />
        <div className="space-y-4 text-lg leading-relaxed text-zinc-700 dark:text-zinc-100">
          {profile.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
      <SkillGrid skills={skills} />
    </div>
  );
}
