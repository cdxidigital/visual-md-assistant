const stats = [
  { value: "25+", label: "Years Experience" },
  { value: "500+", label: "Pools Completed" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "4.9★", label: "Google Rating" },
];

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="section-label mb-4">About Primo Group</p>
          <h2 className="section-title mb-6">Where Precision Meets Water</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            At Primo Group, we specialise in transforming backyards into beautiful outdoor retreats. With over 25 years of industry experience, our team has built a reputation for delivering high-quality pool renovations that combine craftsmanship, style, and long-lasting durability.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed mt-4">
            Whether your pool needs a modern upgrade, a full restoration, or a fresh new aesthetic, we work closely with you to bring your vision to life. From resurfacing and tiling to complete pool transformations, every project is handled with precision, attention to detail, and a commitment to excellence.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed mt-4 italic text-foreground/70">
            Our mission is simple: create stunning pools that enhance the way you relax, entertain, and enjoy your home.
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
