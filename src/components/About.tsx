const stats = [
  { value: "20+", label: "Years of Mastery" },
  { value: "500+", label: "Pools Completed" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "4.9★", label: "Google Rating" },
];

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="section-label mb-4">About Primo Pools</p>
          <h2 className="section-title mb-6">Where Precision Meets Water</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Primo Pools has been Perth's most trusted pool tiling and stone finishing specialist since 2004. We combine traditional European craftsmanship with the finest materials sourced globally — Turkish travertine, Italian glass mosaic, Spanish porcelain, and hand-cut marble — to create pools that are truly timeless.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed mt-4">
            Every project is personally overseen by our master tilers, ensuring millimetre-perfect alignment, flawless grout work, and surfaces built to withstand Perth's climate for decades.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center p-6 rounded-lg bg-secondary/50">
              <div className="text-3xl md:text-4xl font-display font-bold text-primary mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
