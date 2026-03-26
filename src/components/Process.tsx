const steps = [
  {
    number: "01",
    title: "Consultation",
    description: "Free on-site visit where we assess your pool, understand your vision, and discuss tile options suited to your space.",
  },
  {
    number: "02",
    title: "Design & Quote",
    description: "Detailed proposal with tile samples, 3D visualisations, and a transparent fixed-price quote — no surprises.",
  },
  {
    number: "03",
    title: "Installation",
    description: "Our master tilers work with precision and care, protecting your property and completing work on schedule.",
  },
  {
    number: "04",
    title: "Completion",
    description: "Final inspection, professional grout finishing, and a comprehensive warranty on all materials and workmanship.",
  },
];

const Process = () => {
  return (
    <section id="process" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label mb-4">How It Works</p>
          <h2 className="section-title">The Primo Process</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="text-5xl font-display font-bold text-primary/20 mb-4">{step.number}</div>
              <h3 className="font-display text-xl font-semibold mb-3">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
