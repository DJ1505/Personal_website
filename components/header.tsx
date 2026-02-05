import Link from "next/link"

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[#0f0f12] text-[#e8e8ed] py-4 border-b border-white/5">
      <div className="w-full max-w-[1100px] mx-auto px-6 flex justify-between items-center">
        <Link href="/" className="font-bold text-xl tracking-tight">
          Dhananjay
        </Link>
        <nav className="flex gap-8">
          <Link
            href="/resume.pdf"
            target="_blank"
            rel="noopener"
            className="text-white/85 font-medium hover:text-white transition-colors"
          >
            Resume
          </Link>
          <Link
            href="https://www.linkedin.com/in/dhananjaytyagi/"
            target="_blank"
            rel="noopener"
            className="text-white/85 font-medium hover:text-white transition-colors"
          >
            LinkedIn
          </Link>
          <Link
            href="https://github.com/DJ1505"
            target="_blank"
            rel="noopener"
            className="text-white/85 font-medium hover:text-white transition-colors"
          >
            GitHub
          </Link>
          <Link href="#contact" className="text-white/85 font-medium hover:text-white transition-colors">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  )
}
