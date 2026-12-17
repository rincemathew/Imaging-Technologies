import Link from "next/link";

const services = [
  {
    icon: "radiology",
    title: "X-Ray Equipment Service",
    points: [
      "Installation and commissioning of new X-ray systems",
      "Preventive and corrective maintenance",
      "Digital X-ray system troubleshooting",
      "High-frequency X-ray generator servicing",
      "X-ray tube and component replacement",
      "Performance inspection and technical support",
    ],
  },
  {
    icon: "monitor_heart",
    title: "Digital Radiography (DR) Solutions",
    points: [
      "CR to DR system upgrades",
      "Digital flat panel detector installation",
      "AeroDR system support",
      "Detector calibration and troubleshooting",
      "Image quality optimization",
      "Digital imaging workflow solutions",
    ],
  },
  {
    icon: "medical_services",
    title: "C-Arm Service & Support",
    points: [
      "Mobile C-Arm installation",
      "Flat panel detector C-Arm support",
      "Technical inspection and troubleshooting",
      "Preventive maintenance",
      "Image quality and system performance checks",
    ],
  },
  {
    icon: "vital_signs",
    title: "Ultrasound Equipment Support",
    points: [
      "Ultrasound equipment installation",
      "System inspection and troubleshooting",
      "Probe-related technical support",
      "Preventive maintenance",
      "Technical consultation and assistance",
    ],
  },
  {
    icon: "build",
    title: "AMC & Preventive Maintenance",
    description:
      "Customized Annual Maintenance Contract (AMC) solutions to help healthcare institutions maintain equipment reliability and reduce unexpected breakdowns.",
    points: [
      "Scheduled preventive maintenance",
      "Equipment performance inspection",
      "Technical troubleshooting",
      "Service history documentation",
      "Priority technical assistance",
    ],
  },
  {
    icon: "inventory_2",
    title: "Medical Imaging Equipment Installation",
    description:
      "Professional installation and commissioning support for:",
    points: [
      "Fixed X-ray systems",
      "Mobile X-ray machines",
      "Digital Radiography systems",
      "C-Arm systems",
      "Ultrasound equipment",
      "Digital imaging accessories",
    ],
  },
];

const reasons = [
  { icon: "badge", text: "Experienced medical imaging professionals" },
  { icon: "support_agent", text: "Reliable technical support" },
  { icon: "verified", text: "Quality equipment and genuine accessories" },
  { icon: "construction", text: "Professional installation and commissioning" },
  { icon: "handshake", text: "Customer-focused service approach" },
  { icon: "update", text: "Long-term service and maintenance support" },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="flex justify-center w-full py-20 bg-[var(--background-light)]">
        <div className="w-full md:w-5/6 px-4 text-center">
          <div className="inline-block px-4 py-2 rounded-full bg-[var(--main-color-light)] text-[var(--main-color)] font-medium mb-6">
            Your Trusted Partner in Medical Imaging Technology
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Imaging Technology
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold text-[var(--main-color)] mb-6">
            Complete Medical Imaging Solutions &amp; Technical Support
          </h2>

          <p className="max-w-3xl mx-auto text-lg text-gray-600 mb-4">
            We are committed to delivering reliable medical imaging equipment,
            professional installation, expert technical support and dependable
            after-sales service.
          </p>

          <p className="max-w-3xl mx-auto text-lg text-gray-600 mb-10">
            Every minute matters in healthcare. Our mission is to ensure that
            hospitals, diagnostic centres and healthcare institutions receive
            uninterrupted imaging services through quality equipment and
            responsive technical support.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact-us#contact-form"
              className="bg-[var(--main-color)] text-white px-8 py-4 rounded-xl font-bold hover:opacity-90 transition"
            >
              Contact our service team
            </Link>
            <a
              href="#services"
              className="border border-[var(--main-color)] text-[var(--main-color)] px-8 py-4 rounded-xl font-bold hover:bg-[var(--main-color-light)] transition"
            >
              View our services
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="flex justify-center w-full py-16">
        <div className="w-full md:w-5/6 px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Services</h2>
            <p className="max-w-2xl mx-auto text-gray-600">
              Sales, installation, service and maintenance for X-ray, DR, C-Arm
              and ultrasound equipment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s) => (
              <div
                key={s.title}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col"
              >
                <div className="bg-[var(--main-color-light)] p-3 rounded-xl w-fit mb-4">
                  <span className="material-symbols-outlined text-[var(--main-color)]">
                    {s.icon}
                  </span>
                </div>

                <h3 className="font-bold text-xl mb-3">{s.title}</h3>

                {s.description && (
                  <p className="text-gray-600 mb-3">{s.description}</p>
                )}

                <ul className="space-y-2 text-gray-700">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-2 items-start">
                      <span className="material-symbols-outlined text-[var(--main-color)] text-xl">
                        check_circle
                      </span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="flex justify-center w-full py-16 bg-[var(--background-light)]">
        <div className="w-full md:w-5/6 px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            Why Choose Imaging Technology?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map((r) => (
              <div
                key={r.text}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex gap-4 items-center"
              >
                <div className="bg-[var(--main-color-light)] p-3 rounded-xl">
                  <span className="material-symbols-outlined text-[var(--main-color)]">
                    {r.icon}
                  </span>
                </div>
                <p className="font-semibold">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="flex justify-center w-full py-16">
        <div className="w-full md:w-5/6 px-4">
          <div className="bg-[var(--main-color)] text-white p-10 md:p-14 rounded-3xl shadow-lg text-center">
            <h2 className="text-4xl font-bold mb-6">Our Commitment</h2>

            <p className="max-w-3xl mx-auto text-lg text-white/90 mb-4">
              Selling medical equipment is only the beginning of a long-term
              relationship.
            </p>

            <p className="max-w-3xl mx-auto text-lg text-white/90 mb-8">
              We build lasting partnerships with hospitals, doctors,
              radiologists and diagnostic centres by providing dependable
              products and professional technical support.
            </p>

            <p className="text-xl font-semibold italic">
              Your Equipment. Our Responsibility. Better Healthcare Together.
            </p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="flex justify-center w-full py-16 bg-[var(--background-light)]">
        <div className="w-full md:w-5/6 px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Contact Our Service Team</h2>

          <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-8">
            Need installation, technical assistance, equipment maintenance or an
            AMC proposal? Contact us for professional medical imaging solutions
            and technical assistance.
          </p>

          <Link
            href="/contact"
            className="inline-block bg-[var(--main-color)] text-white px-8 py-4 rounded-xl font-bold hover:opacity-90 transition"
          >
            Request a service call
          </Link>

          <p className="mt-10 font-bold text-xl">IMAGING TECHNOLOGY</p>
          <p className="text-gray-600">
            Medical Imaging Equipment | Sales | Installation | Service | AMC
          </p>
          <p className="mt-4 text-[var(--main-color)] font-semibold italic">
            Let&apos;s Keep Your Imaging Systems Running.
          </p>
        </div>
      </section>
    </div>
  );
}