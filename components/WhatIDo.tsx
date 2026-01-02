const services = [
  {
    title: "Infrastructure & Systems Consulting",
    description: "Design, review, and troubleshooting for storage, compute, and network infrastructure. I bring enterprise-level perspective to architecture decisions and performance challenges."
  },
  {
    title: "Automation & Scripting",
    description: "Python and PowerShell automation for repetitive tasks, data processing, and workflow optimization. Practical scripts that integrate into existing environments."
  },
  {
    title: "AI-Assisted Workflows",
    description: "Document generation, data analysis, and workflow augmentation using AI tools. Hands-on implementation, not theoretical consulting."
  },
  {
    title: "Architecture Review & Second Opinion",
    description: "Independent technical review of proposed systems, vendor recommendations, or existing environments. Clear analysis without sales agenda."
  }
]

export default function WhatIDo() {
  return (
    <section id="services" className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-medium mb-16 text-center">
          What I Do
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {services.map((service, index) => (
            <div key={index} className="space-y-3">
              <h3 className="text-xl font-medium">
                {service.title}
              </h3>
              <p className="text-secondary-text leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
