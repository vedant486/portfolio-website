export default function Hero() {
  return (
    <section className="flex min-h-screen items-center px-6">
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-4xl">
          <p className="mb-6 text-sm uppercase tracking-[0.3em] text-white/50">
            Electronics Engineer · Builder · Research Enthusiast
          </p>

          <h1 className="text-5xl font-medium leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
            Exploring how
            <br />
            complex systems work.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/60 sm:text-xl">
            I am Vedant — an electronics engineering student fascinated by
            physics, artificial intelligence, robotics, and the systems that
            connect them.
          </p>

          <div className="mt-10 flex gap-4">
            <a
              href="#projects"
              className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/90"
            >
              Explore my work
            </a>

            <a
              href="#about"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium transition hover:bg-white/10"
            >
              About me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}