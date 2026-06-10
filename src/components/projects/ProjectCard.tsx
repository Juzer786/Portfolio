interface ProjectCardProps {
  title: string;
  description: string;
  tech: string[];
}

const ProjectCard = ({
  title,
  description,
  tech,
}: ProjectCardProps) => {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 transition-all duration-300 hover:border-indigo-500 hover:-translate-y-2">
      
      <div className="h-52 bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500" />

      <div className="p-8">
        <h3 className="mb-4 text-2xl font-bold">
          {title}
        </h3>

        <p className="mb-6 text-slate-400">
          {description}
        </p>

        <div className="mb-6 flex flex-wrap gap-2">
          {tech.map((item) => (
            <span
              key={item}
              className="rounded-full bg-slate-800 px-3 py-1 text-sm"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="flex gap-4">
          <button className="rounded-lg bg-indigo-600 px-5 py-2 hover:bg-indigo-500">
            Live Demo
          </button>

          <button className="rounded-lg border border-slate-700 px-5 py-2 hover:border-cyan-400">
            GitHub
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;