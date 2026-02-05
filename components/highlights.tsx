const highlights = [
  "Python+LLM job workflow at PrimePathway — 1,000+ jobs/run, 40–50% manual work reduced",
  "12+ PRDs/SOPs and Luma Tales app: Product QA, Play Store SEO, distribution plan",
  "SQL analysis of 5,000+ records and 6–8 product metrics for prioritization",
  "At Clear: 1,200+ ITR documents verified, TAT reduced by 20%, 140+ daily validations",
  "At Bosscoder: 10+ PRDs/BRDs/RCA, 3,000+ user events analyzed, SOPs cut support queries 30–40%",
  "Cryptocurrency Market Analysis (Python, CoinGecko API), Retail & Mobile Manufacturer data projects",
  "Google APM: only candidate shortlisted from 30,000+ applicants",
  "Techno Talks organizer (50+ participants), Community Welfare digital literacy drives",
]

export function Highlights() {
  return (
    <section className="py-16 bg-[#f8f9fc]">
      <div className="w-full max-w-[1100px] mx-auto px-6">
        <h2 className="animate-on-scroll text-2xl md:text-3xl font-bold mb-3 text-[#1a1a1f]">
          Worked on some interesting things
        </h2>
        <ul className="max-w-[680px]">
          {highlights.map((item, index) => (
            <li
              key={index}
              className={`animate-on-scroll animate-delay-${index + 1} relative pl-6 mb-3 text-[#1a1a1f] before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-1.5 before:h-1.5 before:bg-blue-600 before:rounded-full`}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
