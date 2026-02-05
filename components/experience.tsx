const experiences = [
  { role: "Product Management Intern", company: "PrimePathway", location: "Remote", period: "Dec 2025 – Present" },
  { role: "Product Management Intern", company: "Bosscoder Academy", location: "Noida", period: "Oct 2025 – Nov 2025" },
  {
    role: "Product Operations Intern",
    company: "Clear (formerly ClearTax)",
    location: "Bengaluru",
    period: "Aug 2025 – Sept 2025",
  },
]

export function Experience() {
  return (
    <section className="py-16 bg-white">
      <div className="w-full max-w-[1100px] mx-auto px-6">
        <h2 className="animate-on-scroll text-2xl md:text-3xl font-bold mb-6 text-[#1a1a1f]">Experience</h2>
        <div className="mb-4">
          {experiences.map((exp, index) => (
            <div
              key={exp.company}
              className={`animate-on-scroll animate-delay-${index + 1} py-2 text-[#1a1a1f]`}
            >
              <strong>{exp.role}</strong> @ {exp.company}, {exp.location} - {exp.period}
            </div>
          ))}
        </div>
        <p className="animate-on-scroll text-[0.95rem] text-[#6b6b7b]">
          Certifications: Product School (7x Micro-Certifications — Strategy, Discovery, Analytics, Launches, PLG,
          AI, Roadmapping); Deep Learning (Scaler)
        </p>
      </div>
    </section>
  )
}
