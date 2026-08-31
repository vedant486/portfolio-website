import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio built to share my work, interests, and experiments.",
    tags: ["Next.js", "React", "Tailwind CSS"],
    link: "https://github.com/vedant486/portfolio-website",
  },
  {
    title: "Family Tree Visualizer",
    description:
      "A web application to visualize and explore family relationships.",
    tags: ["Technology", "HTML"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="border-t border-white/10 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.2em] text-white/50">
          Selected work
        </p>

        <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Featured projects.
          </h2>

          <p className="max-w-md leading-7 text-white/60">
            A few things I’ve built while learning, exploring, and solving
            interesting problems.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}