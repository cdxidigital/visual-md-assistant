const CTA = () => {
  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5" />
      <div className="container mx-auto px-6 relative z-10 text-center">
        <p className="section-label mb-4">Transform Your Pool</p>
        <h2 className="section-title mb-6 max-w-2xl mx-auto">
          Transform Your Pool Into a Masterpiece
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-10">
          Ready to elevate your outdoor living space? Our team is available for a free consultation and site assessment anywhere in Perth's metropolitan area.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-primary text-primary-foreground font-semibold text-sm tracking-[0.1em] rounded-sm hover:bg-gold-light transition-colors"
          >
            Get Free Consultation
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center px-8 py-3.5 border border-foreground/30 text-foreground font-semibold text-sm tracking-[0.1em] rounded-sm hover:border-primary hover:text-primary transition-colors"
          >
            Try Pool Visualiser
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
