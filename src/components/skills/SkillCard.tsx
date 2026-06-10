interface SkillCardProps {
  title: string;
  skills: string[];
}

const SkillCard = ({ title, skills }: SkillCardProps) => {
  return (
    <div className="group rounded-3xl border border-slate-800 bg-slate-900 p-8 transition-all duration-300 hover:border-indigo-500 hover:-translate-y-2">
      <h3 className="mb-6 text-2xl font-bold text-white">
        {title}
      </h3>

      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-slate-700 px-4 py-2 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SkillCard;