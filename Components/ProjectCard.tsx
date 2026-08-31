type ProjectCardProps = {
  title: string;
  description: string;
  tags: string[];
  link?: string;
};

export default function ProjectCard({
  title,
  description,
  tags,
  link,
}: ProjectCardProps) {
  return (
    <article className="group rounded-2xl border border-white/10 p-6 transition hover:border-white/30 hover:bg-white/5">
      <p className="text-sm text-white/50">Featured project</p>

      <h3 className="mt-4 text-2xl font-semibold">{title}</h3>

      <p className="mt-3 leading-7 text-white/70">{description}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60"
          >
            {tag}
          </span>
        ))}
      </div>

      {link && (
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-block text-sm font-medium text-white transition group-hover:text-white/60"
        >
          View project →
        </a>
      )}
    </article>
  );
}