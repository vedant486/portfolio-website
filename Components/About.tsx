export default function About() {
  return (
    <section id="about" className="border-t border-white/10 px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-white/50">
            About me
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Building with curiosity.
          </h2>
        </div>

        <div className="space-y-6 text-lg leading-8 text-white/70">
          <p>
            I’m Vedant, a student and developer interested in creating
            thoughtful digital experiences.
          </p>

          <p>
            I enjoy learning how things work, turning ideas into useful
            projects, and exploring technology through code, research, and
            design.
          </p>

          <a
            href="#projects"
            className="inline-block border-b border-white pb-1 text-sm font-medium text-white transition hover:text-white/60"
          >
            See my work →
          </a>
        </div>
      </div>
    </section>
  );
}