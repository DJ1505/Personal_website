import Image from "next/image"

const companies = [
  {
    name: "PrimePathway",
    logo: "https://media.licdn.com/dms/image/v2/D4D0BAQGs518zu2QCFQ/company-logo_200_200/B4DZh6EObyH8AI-/0/1754394585267/primepathway_logo?e=2147483647&v=beta&t=HuLdGpGnnUVp9TdRRX3R75g-kUKwN5denl9h3_ESREA",
  },
  {
    name: "Bosscoder",
    logo: "https://media.licdn.com/dms/image/v2/D4D22AQGxvy6Jl9P-Tg/feedshare-shrink_800/feedshare-shrink_800/0/1683698152096?e=2147483647&v=beta&t=GFqicL4fay2WtFOZbDCFo0lgNbFVMxgWXUOO6fTJdfU",
  },
  {
    name: "Clear",
    logo: "https://media.licdn.com/dms/image/v2/C4E0BAQGUVImB3RS7rA/company-logo_200_200/company-logo_200_200/0/1632822496044/cleartaxmiddleeast_logo?e=2147483647&v=beta&t=2JCcCSds-3Kz1w8zhc94buNpwttNysnGVnS_aMaza7g",
  },
]

const badges = [
  {
    text: "Google APM Shortlisted",
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2sSeQqjaUTuZ3gRgkKjidpaipF_l6s72lBw&s",
  },
  {
    text: "McKinsey Forward Learner '25",
    icon: "https://www.mckinsey.com/~/media/mckinsey/careers%20redesign/forward/overview/thumbnail%20image.png",
  },
]

export function Hero() {
  return (
    <section className="bg-[#0f0f12] text-[#e8e8ed] py-16 md:py-20">
      <div className="w-full max-w-[1100px] mx-auto px-6">
        <div className="hero-profile-wrap mb-6">
          <Image
            src="/profile.png"
            alt="Dhananjay Tyagi"
            width={160}
            height={160}
            className="rounded-full object-cover border-2 border-white/20 shadow-[0_8px_24px_rgba(0,0,0,0.3)]"
          />
        </div>

        <p className="text-2xl md:text-4xl font-semibold leading-tight mb-6 max-w-[700px]">
          I help build products at the intersection of AI, data, and user experience
        </p>

        <div className="flex flex-wrap gap-3 mb-6">
          {["Product Management", "Data & Analytics", "AI & Automation"].map((pillar) => (
            <span
              key={pillar}
              className="font-mono text-sm text-white/70 px-3 py-1.5 bg-white/10 rounded-md"
            >
              {pillar}
            </span>
          ))}
        </div>

        <p className="text-[0.95rem] text-white/60 mb-3">Based in Bengaluru, India - Open to product & AI roles</p>

        <p className="text-sm text-white/65 mb-3">I have worked with companies across India</p>

        <div className="flex items-center gap-6 flex-wrap mb-4">
          {companies.map((company) => (
            <div
              key={company.name}
              className="w-20 h-11 flex items-center justify-center p-2 bg-white/10 rounded-lg"
            >
              <img
                src={company.logo}
                alt={company.name}
                className="max-w-full max-h-full object-contain"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {badges.map((badge) => (
            <span
              key={badge.text}
              className="inline-flex items-center gap-2 text-xs font-semibold text-white/90 px-3 py-1.5 bg-blue-600/35 rounded-md"
            >
              <img
                src={badge.icon}
                alt=""
                className="w-6 h-6 rounded object-contain shrink-0"
              />
              {badge.text}
            </span>
          ))}
        </div>

        <p className="hero-year animate-on-scroll text-white/50 text-sm mb-2">Present - 2026</p>

        <h1 className="animate-on-scroll text-4xl md:text-5xl font-bold tracking-tight mb-5">Dhananjay Tyagi</h1>

        <p className="animate-on-scroll max-w-[640px] text-white/85 mb-4 leading-relaxed">
          I'm passionate about turning insights into solutions that scale. At PrimePathway I built a Python+LLM
          workflow processing 1,000+ jobs/run and authored 12+ PRDs/SOPs; at Clear I verified 1,200+ ITR documents
          and cut TAT by 20%. I've shipped Product QA and Play Store SEO for Luma Tales, and built hands-on
          projects from Cryptocurrency Analytics (CoinGecko API) to Fraud Detection and Retail dashboards. SQL
          YouTube creator - Organizer, Techno Talks (50+ participants) - Community Welfare digital literacy
          drives.
        </p>

        <p className="animate-on-scroll text-[0.95rem] text-white/70">
          <strong className="text-blue-500">Career goal:</strong> Transition into an AI-focused Product role (APM
          / Product Analyst / AI PM).
        </p>
      </div>
    </section>
  )
}
