import Link from "next/link";
export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-black/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-medium tracking-tight">
  Vedant Vora
</Link>

        <div className="hidden items-center gap-8 text-sm text-white/70 md:flex">
          <a href="#about" className="transition hover:text-white">
            About
          </a>

          <a href="#projects" className="transition hover:text-white">
            Projects
          </a>

          <a href="#research" className="transition hover:text-white">
            Research
          </a>

          <a href="#writing" className="transition hover:text-white">
            Writing
          </a>
        </div>
      </div>
    </nav>
  );
}