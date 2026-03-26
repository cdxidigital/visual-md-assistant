import { Phone } from "lucide-react";

const CTA = () => {
  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5" />
      <div className="container mx-auto px-6 relative z-10 text-center">
        <p className="section-label mb-4">Get Started</p>
        <h2 className="section-title mb-6 max-w-2xl mx-auto">
          Ready to Revitalise Your Pool?
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-10">
          If you're ready to turn your backyard into a private paradise, our team is here to help. Call Andrea for a free quote today.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:1300002723"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground font-semibold text-sm tracking-[0.1em] rounded-sm hover:bg-gold-light transition-colors"
          >
            <Phone size={16} /> CALL 1300 002 723
          </a>
          <a
            href="#colours"
            className="inline-flex items-center justify-center px-8 py-3.5 border border-foreground/30 text-foreground font-semibold text-sm tracking-[0.1em] rounded-sm hover:border-primary hover:text-primary transition-colors"
          >
            View Colour Range
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
