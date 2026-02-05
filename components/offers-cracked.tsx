"use client"

const companies = [
  { name: "Cars24", logo: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Cars24logo.png" },
  { name: "SuperAGI", logo: "https://superagi.com/wp-content/uploads/2025/05/Group-113593-1.png" },
  {
    name: "ClearTax",
    logo: "https://media.licdn.com/dms/image/v2/C4E0BAQGUVImB3RS7rA/company-logo_200_200/company-logo_200_200/0/1632822496044/cleartaxmiddleeast_logo?e=2147483647&v=beta&t=2JCcCSds-3Kz1w8zhc94buNpwttNysnGVnS_aMaza7g",
  },
  {
    name: "Weekday",
    logo: "https://cdn.prod.website-files.com/66c63d9b7dca41affc7eac1b/66c6421aca144df0cde02ed3_logo.png",
  },
  {
    name: "Bosscoder",
    logo: "https://media.licdn.com/dms/image/v2/D4D22AQGxvy6Jl9P-Tg/feedshare-shrink_800/feedshare-shrink_800/0/1683698152096?e=2147483647&v=beta&t=GFqicL4fay2WtFOZbDCFo0lgNbFVMxgWXUOO6fTJdfU",
  },
  { name: "GeeksforGeeks", logo: "https://media.geeksforgeeks.org/wp-content/cdn-uploads/gfg_200X200.png" },
  { name: "Joveo", logo: "https://www.joveo.com/wp-content/uploads/2023/01/joveo-logo-og.png" },
  {
    name: "Chefkart",
    logo: "https://play-lh.googleusercontent.com/Xh9sp06PpnHms8n1-DGQ0_OQPITzRgHa91x2rBdvGbQJju4OgLkhIAG3uTeTvl8bEptV",
  },
  {
    name: "PrimePathway",
    logo: "https://media.licdn.com/dms/image/v2/D4D0BAQGs518zu2QCFQ/company-logo_200_200/B4DZh6EObyH8AI-/0/1754394585267/primepathway_logo?e=2147483647&v=beta&t=HuLdGpGnnUVp9TdRRX3R75g-kUKwN5denl9h3_ESREA",
  },
  { name: "HeyCoach", logo: "https://website-api.heycoach.in/CoverImage.png" },
]

const offerNames = [
  "Cars24",
  "SuperAGI",
  "ClearTax",
  "Weekday",
  "Bosscoder Academy",
  "GeeksforGeeks",
  "Joveo",
  "Chefkart",
  "PrimePathway",
  "HeyCoach",
]

export function OffersCracked() {
  return (
    <section className="py-16 bg-white">
      <div className="w-full max-w-[1100px] mx-auto px-6">
        <h2 className="animate-on-scroll text-2xl md:text-3xl font-bold mb-3 text-[#1a1a1f]">Offers cracked</h2>
        <p className="animate-on-scroll text-[#6b6b7b] mb-6">I've cracked offers from these companies</p>
      </div>

      {/* Marquee */}
      <div className="w-full overflow-hidden mb-8 py-2">
        <div className="flex items-center gap-10 w-max animate-marquee hover:[animation-play-state:paused]">
          {[...companies, ...companies].map((company, index) => (
            <div
              key={`${company.name}-${index}`}
              className="shrink-0 flex items-center justify-center w-[120px] h-14 px-4 bg-[#f8f9fc] border border-[#e2e8f0] rounded-xl hover:shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:scale-105 transition-all"
            >
              <img
                src={company.logo}
                alt={company.name}
                className="max-w-full max-h-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="w-full max-w-[1100px] mx-auto px-6">
        <div className="animate-on-scroll flex flex-wrap gap-3">
          {offerNames.map((name) => (
            <span
              key={name}
              className="inline-block px-4 py-2 text-[0.95rem] font-medium text-blue-600 bg-blue-600/10 border border-blue-600/20 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
