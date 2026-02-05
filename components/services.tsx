const services = [
  {
    title: "Product Management",
    description:
      "BRDs, PRDs, roadmaps, and stakeholder alignment. I help translate user feedback into actionable product insights and prioritize what to build next.",
  },
  {
    title: "Data & Analytics",
    description:
      "SQL, product analytics, and dashboards. I extract and analyze data to drive decisions — from onboarding funnels to engagement metrics.",
  },
  {
    title: "AI & Automation",
    description:
      "Building with AI Agents, RAGs, and n8n. I focus on practical applications that improve workflows and user experience.",
  },
  {
    title: "User Research & RCA",
    description:
      "Root cause analysis, user journey mapping, and turning qualitative insights into product improvements and process playbooks.",
  },
]

export function Services() {
  return (
    <section className="py-16 bg-white">
      <div className="w-full max-w-[1100px] mx-auto px-6">
        <h2 className="animate-on-scroll text-2xl md:text-3xl font-bold mb-3 text-[#1a1a1f]">What I Do</h2>
        <p className="animate-on-scroll max-w-[600px] text-[#6b6b7b] mb-8">
          I believe in data-driven product decisions and first-principles thinking. My goal is to help products
          scale with clarity and impact.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`animate-scale-in animate-delay-${index + 1} bg-white p-7 rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-[#e2e8f0] hover:translate-y-[-2px] hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-all`}
            >
              <h3 className="text-lg font-semibold mb-2 text-[#1a1a1f]">{service.title}</h3>
              <p className="text-[0.95rem] text-[#6b6b7b] leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
