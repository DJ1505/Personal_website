const companies = [
  {
    name: "PrimePathway",
    logo: "https://media.licdn.com/dms/image/v2/D4D0BAQGs518zu2QCFQ/company-logo_200_200/B4DZh6EObyH8AI-/0/1754394585267/primepathway_logo?e=2147483647&v=beta&t=HuLdGpGnnUVp9TdRRX3R75g-kUKwN5denl9h3_ESREA",
    role: "Product Management Intern - Dec 2025 – Present - Remote",
  },
  {
    name: "Bosscoder Academy",
    logo: "https://media.licdn.com/dms/image/v2/D4D22AQGxvy6Jl9P-Tg/feedshare-shrink_800/feedshare-shrink_800/0/1683698152096?e=2147483647&v=beta&t=GFqicL4fay2WtFOZbDCFo0lgNbFVMxgWXUOO6fTJdfU",
    role: "Product Management Intern - Oct – Nov 2025 - Noida",
  },
  {
    name: "Clear (formerly ClearTax)",
    logo: "https://media.licdn.com/dms/image/v2/C4E0BAQGUVImB3RS7rA/company-logo_200_200/company-logo_200_200/0/1632822496044/cleartaxmiddleeast_logo?e=2147483647&v=beta&t=2JCcCSds-3Kz1w8zhc94buNpwttNysnGVnS_aMaza7g",
    role: "Product Operations Intern - Aug – Sept 2025 - Bengaluru",
  },
]

export function WorkedWith() {
  return (
    <section className="py-16 bg-white">
      <div className="w-full max-w-[1100px] mx-auto px-6">
        <h2 className="animate-on-scroll text-2xl md:text-3xl font-bold mb-3 text-[#1a1a1f]">
          Companies I worked with
        </h2>
        <p className="animate-on-scroll text-[#6b6b7b] mb-8">
          Where I've contributed as a Product Management / Operations intern
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {companies.map((company, index) => (
            <div
              key={company.name}
              className={`animate-scale-in animate-delay-${index + 1} flex flex-col items-center text-center p-8 bg-white border border-[#e2e8f0] rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:translate-y-[-4px] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] transition-all`}
            >
              <div className="w-[100px] h-14 flex items-center justify-center mb-5 p-2 bg-[#f8f9fc] rounded-xl">
                <img
                  src={company.logo}
                  alt={company.name}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <h3 className="text-lg font-semibold mb-1 text-[#1a1a1f]">{company.name}</h3>
              <p className="text-sm text-[#6b6b7b] leading-relaxed">{company.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
