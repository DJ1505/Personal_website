const stats = [
  { number: "30K+", label: "Google APM applicants (1 shortlisted)" },
  { number: "12+", label: "PRDs & SOPs authored" },
  { number: "1,200+", label: "ITR documents verified at Clear" },
  { number: "20%", label: "TAT reduced at Clear" },
]

export function Stats() {
  return (
    <section className="py-16 bg-[#0f0f12] text-[#e8e8ed]">
      <div className="w-full max-w-[1100px] mx-auto px-6">
        <h2 className="animate-on-scroll text-2xl md:text-3xl font-bold mb-6 text-white">By the numbers</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={stat.label} className={`animate-scale-in animate-delay-${index + 1} text-left`}>
              <span className="block text-3xl font-bold text-white mb-1">{stat.number}</span>
              <span className="text-sm text-white/65">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
