const testimonials = [
  {
    quote:
      "Dhananjay brings strong dedication to product and user journey mapping. His analytical approach and willingness to own PRDs and SOPs have been valuable to the team.",
    author: "Team, PrimePathway",
  },
  {
    quote:
      "Combines product documentation, data analysis, and AI-assisted workflows effectively. Quick to understand requirements and deliver structured insights.",
    author: "Team, Bosscoder Academy",
  },
  {
    quote:
      "Delivered on high-volume document validation and SLA accuracy. Brought user and CA feedback into product requirements and UAT cycles.",
    author: "Team, Clear (ClearTax)",
  },
]

export function Testimonials() {
  return (
    <section className="py-16 bg-[#f8f9fc]">
      <div className="w-full max-w-[1100px] mx-auto px-6">
        <h2 className="animate-on-scroll text-2xl md:text-3xl font-bold mb-6 text-[#1a1a1f]">
          Let's hear from the people I have worked with
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <blockquote
              key={testimonial.author}
              className={`animate-scale-in animate-delay-${index + 1} p-7 bg-white border border-[#e2e8f0] rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.06)]`}
            >
              <p className="text-[0.95rem] text-[#1a1a1f] leading-relaxed mb-4 italic">"{testimonial.quote}"</p>
              <footer className="text-[0.85rem] text-[#6b6b7b]">— {testimonial.author}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
