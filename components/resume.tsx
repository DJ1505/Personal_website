import Link from "next/link"

export function Resume() {
  return (
    <section className="py-16 bg-white" id="resume">
      <div className="w-full max-w-[1100px] mx-auto px-6">
        <h2 className="animate-on-scroll text-2xl md:text-3xl font-bold mb-4 text-[#1a1a1f]">Resume</h2>
        <Link
          href="/resume.pdf"
          target="_blank"
          rel="noopener"
          className="animate-scale-in inline-block px-6 py-3 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Download Resume (PDF)
        </Link>
      </div>
    </section>
  )
}
