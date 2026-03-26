import poolTiling from "@/assets/pool-tiling.jpg";
import poolReno from "@/assets/pool-renovation.jpg";
import poolMosaic from "@/assets/pool-mosaic.jpg";

const services = [
  {
    image: poolTiling,
    price: "FREE QUOTE",
    subtitle: "Resurfacing & Tiling",
    title: "Pool Tiling",
    description: "Premium tile installations for new pool builds — from classic porcelain to hand-cut Italian mosaics. Every tile placed with millimetre precision.",
  },
  {
    image: poolReno,
    price: "FROM $65/m²",
    subtitle: "Retiling & Resurfacing",
    title: "Pool Renovation",
    description: "Breathe new life into tired pools. We remove, resurface, and retile existing pools — transforming dated surfaces into modern masterpieces.",
  },
  {
    image: poolMosaic,
    price: "BESPOKE PRICING",
    subtitle: "Feature Art & Waterline",
    title: "Luxury Mosaics",
    description: "Custom mosaic art, feature walls, and precision waterline tile bands that transform pools into works of art. Bespoke designs for discerning clients.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label mb-4">What We Do</p>
          <h2 className="section-title mb-4">Our Specialties</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Two decades of mastery in pool tiling and stone finishing. Every project delivered with uncompromising craftsmanship.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service.title} className="group rounded-lg overflow-hidden bg-card border border-border hover:border-primary/30 transition-colors">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  width={960}
                  height={640}
                />
                <div className="absolute top-4 left-4 px-3 py-1 bg-background/80 backdrop-blur-sm text-primary text-xs font-semibold tracking-wider rounded-sm">
                  {service.price}
                </div>
              </div>
              <div className="p-6">
                <p className="text-xs text-muted-foreground tracking-wider uppercase mb-1">{service.subtitle}</p>
                <h3 className="font-display text-2xl font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
