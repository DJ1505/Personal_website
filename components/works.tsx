import Link from "next/link"

const works = [
  {
    title: "HR Analytics Dashboard",
    description:
      "Dashboard for HR analytics that enables HR staff to gather, observe, measure, and handle data for reporting in real time.",
  },
  {
    title: "IPL Analytics Dashboard",
    description:
      "Overview of IPL teams across seasons — games played, win %, run rate, wickets. Interactive charts for fans and analysts.",
  },
  {
    title: "Mobile Manufacture Data Analysis",
    description:
      "Data analysis using SQL Server (SSMS): cleaning, validation, clustering, segmentation, and visualizations for stakeholders.",
  },
  {
    title: "Retail & Sales Dashboard",
    description:
      "Retail and sales analytics with SQL — store performance, trends, and dashboards for product strategy and improvement areas.",
  },
  {
    title: "Cryptocurrency Market Analysis",
    description: "Python pipeline with Pandas and CoinGecko API — gainers/losers, weekly price–market-cap trend charts.",
  },
]

export function Works() {
  return (
    <section className="py-16 bg-[#f8f9fc]">
      <div className="w-full max-w-[1100px] mx-auto px-6">
        <h2 className="animate-on-scroll text-2xl md:text-3xl font-bold mb-6 text-[#1a1a1f]">My Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {works.map((work, index) => (
            <article
              key={work.title}
              className={`animate-scale-in animate-delay-${index + 1} bg-white p-7 rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-[#e2e8f0] hover:translate-y-[-2px] hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-all`}
            >
              <h3 className="text-lg font-semibold mb-2 text-[#1a1a1f]">{work.title}</h3>
              <p className="text-[0.95rem] text-[#6b6b7b] mb-4 leading-relaxed">{work.description}</p>
              <Link
                href="https://github.com/DJ1505"
                target="_blank"
                rel="noopener"
                className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
              >
                Learn More
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
