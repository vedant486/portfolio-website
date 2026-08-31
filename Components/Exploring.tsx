const interests = [
  {
    title: "Physics",
    description: "Currently pursuing a minor degree in Physics along with my major in Electronics and Communications",
  },
  {
    title: "",
    description: "",
  },
  {
    title: "Harware Acceleration and Security",
    description: "Currently exploring the field in search of a Capstone Project. ",
  },
];

export default function Exploring() {
  return (
    <section id="exploring" className="border-t border-white/10 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.2em] text-white/50">
          Currently exploring
        </p>

        <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
          Things I’m learning and thinking about.
        </h2>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3">
          {interests.map((interest) => (
            <article key={interest.title} className="bg-black p-6">
              <h3 className="text-xl font-semibold">{interest.title}</h3>
              <p className="mt-3 leading-7 text-white/65">
                {interest.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
