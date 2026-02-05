import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-[#0f0f12] text-[#e8e8ed] py-12">
      <div className="w-full max-w-[1100px] mx-auto px-6">
        <p className="text-lg italic text-white/80 mb-4 max-w-[560px]">
          "The best products sit at the intersection of data, design, and user empathy."
        </p>
        <p className="font-semibold mb-4">Connect with me today</p>
        <div className="flex gap-6">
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
          <Link
            href="mailto:dhananjaykumartyagi@gmail.com"
            className="text-white/85 font-medium hover:text-white transition-colors"
          >
            Email
          </Link>
        </div>
      </div>
    </footer>
  )
}
