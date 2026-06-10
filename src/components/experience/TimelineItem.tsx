interface TimelineItemProps {
  year: string;
  title: string;
  description: string;
}

const TimelineItem = ({
  year,
  title,
  description,
}: TimelineItemProps) => {
  return (
    <div className="relative pl-12">
      <div className="absolute left-0 top-2 h-4 w-4 rounded-full bg-cyan-400" />

      <div className="absolute left-[7px] top-6 h-full w-[2px] bg-slate-700" />

      <span className="text-sm font-semibold text-cyan-400">
        {year}
      </span>

      <h3 className="mt-2 text-2xl font-bold">
        {title}
      </h3>

      <p className="mt-3 text-slate-400 leading-7">
        {description}
      </p>
    </div>
  );
};

export default TimelineItem;