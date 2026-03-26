import heroImg from "@/assets/hero-pool.jpg";
import { ArrowRight, Phone } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img
        src={heroImg}
        alt="Luxury swimming pool renovation by Primo Group"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background/80" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p className="section-label mb-6">PERTH'S POOL RENOVATION SPECIALISTS</p>

        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold leading-[0.95] mb-6">
          Crafted Water.
          <br />
          <em className="font-normal italic text-primary">Perfected Stone.</em>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-10">
          Transforming backyards into beautiful outdoor retreats with over 25 years of industry experience.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <a
            href="tel:1300002723"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground font-semibold text-sm tracking-[0.1em] rounded-sm hover:bg-gold-light transition-colors"
          >
            <Phone size={16} /> CALL 1300 002 723
          </a>
          <a
            href="#portfolio"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-foreground/30 text-foreground font-semibold text-sm tracking-[0.1em] rounded-sm hover:border-primary hover:text-primary transition-colors"
          >
            VIEW OUR WORK <ArrowRight size={16} />
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" /> 25+ Years Experience
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" /> 500+ Projects Completed
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" /> Free Quotes Available
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
