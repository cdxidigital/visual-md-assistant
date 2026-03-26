import p1 from "@/assets/portfolio-1.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";
import p4 from "@/assets/portfolio-4.jpg";
import p5 from "@/assets/portfolio-5.jpg";
import p6 from "@/assets/portfolio-6.jpg";

const projects = [
  { image: p1, category: "Pool Tiling", title: "Cottesloe Infinity Edge" },
  { image: p2, category: "Luxury Mosaics", title: "Dalkeith Glass Mosaic Feature" },
  { image: p3, category: "Stone Surrounds", title: "Applecross Travertine Surround" },
  { image: p4, category: "Luxury Mosaics", title: "Nedlands Waterline Mosaic" },
  { image: p5, category: "Pool Renovation", title: "Claremont Pool Renovation" },
  { image: p6, category: "Pool Tiling", title: "Peppermint Grove Lap Pool" },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label mb-4">Our Work</p>
          <h2 className="section-title mb-4">Signature Projects</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A curated selection of Perth's most exceptional pool tiling projects. Each one a testament to precision, artistry, and enduring beauty.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <div key={project.title} className="group relative rounded-lg overflow-hidden cursor-pointer aspect-[4/3]">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
                width={800}
                height={600}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-70 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-xs text-primary tracking-wider uppercase mb-1">{project.category}</p>
                <h4 className="font-display text-lg font-semibold">{project.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
