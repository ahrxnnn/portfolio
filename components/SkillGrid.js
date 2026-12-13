import SkillBadge from "@/components/SkillBadge";

// Splits the skills into 3 columns; the middle column sits higher,
// giving the staggered tile arrangement.
export default function SkillGrid({ skills }) {
  const columns = [0, 1, 2].map((columnIndex) =>
    skills.filter((_, index) => index % 3 === columnIndex)
  );

  return (
    <div className="flex justify-center gap-4 sm:gap-6">
      {columns.map((column, columnIndex) => (
        <ul key={columnIndex} className={`flex flex-col gap-4 sm:gap-6 ${columnIndex === 1 ? "" : "mt-14"}`}>
          {column.map((skill) => (
            <SkillBadge key={skill.id} name={skill.name} icon={skill.icon} color={skill.color} />
          ))}
        </ul>
      ))}
    </div>
  );
}
