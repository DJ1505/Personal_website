const education = [
  { degree: "B.Tech, Computer Science & Engineering", institution: "Chhatrapati Shahuji Maharaj University, Kanpur", year: "2025" },
  { degree: "AISSCE (Science)", institution: "Woodrow Public School, Bareilly", year: "2020" },
  { degree: "AISSE", institution: "Sacred Hearts Sr. Sec. Public School, Bareilly", year: "2017" },
]

export function Education() {
  return (
    <section className="py-16 bg-white">
      <div className="w-full max-w-[1100px] mx-auto px-6">
        <h2 className="animate-on-scroll text-2xl md:text-3xl font-bold mb-6 text-[#1a1a1f]">Education</h2>
        <div className="max-w-[640px]">
          {education.map((edu, index) => (
            <div
              key={edu.institution}
              className={`animate-on-scroll animate-delay-${index + 1} py-2 text-[#1a1a1f] text-[0.95rem]`}
            >
              <strong>{edu.degree}</strong> - {edu.institution} - {edu.year}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
