const posts = [
  {
    date: "Coming soon",
    title: "What I’m Learning While Building My Portfolio",
    description:
      "Notes on learning React, Next.js, components, and building a website from scratch.",
  },
  {
    date: "Coming soon",
    title: "How I Approach a New Project",
    description:
      "A simple look at how I turn an idea into small, manageable steps.",
  },
  {
    date: "Coming soon",
    title: "Thoughts on AI and Technology",
    description:
      "Ideas and questions I am exploring around technology and its impact.",
  },
];

export default function Writing() {
  return (
    <section id="writing" className="border-t border-white/10 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-white/50">
              Writing
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              Notes from the journey.
            </h2>
          </div>

          <p className="max-w-md leading-7 text-white/60">
            Short reflections on what I’m learning, building, and exploring.
          </p>
        </div>

        <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {posts.map((post) => (
            <article
              key={post.title}
              className="py-7 transition hover:pl-3"
            >
              <p className="text-sm text-white/45">{post.date}</p>

              <h3 className="mt-2 text-2xl font-semibold">{post.title}</h3>

              <p className="mt-3 max-w-2xl leading-7 text-white/65">
                {post.description}
              </p>

              <p className="mt-4 text-sm font-medium text-white/80">
                Read when published →
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}