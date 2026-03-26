import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "Primo Pools transformed our 20-year-old pool completely. The Italian glass mosaic they recommended is absolutely stunning — our neighbours stop and stare every time they walk past.",
    name: "James & Sarah K.",
    location: "Cottesloe, Perth",
  },
  {
    quote: "The attention to detail in their stone work is second to none. They sourced travertine from Turkey and the result is simply breathtaking. Worth every dollar of the investment.",
    name: "Marcus T.",
    location: "Applecross, Perth",
  },
  {
    quote: "Our waterline tile feature was designed by their team and it's made our whole backyard feel like a luxury resort. Professional, clean, and delivered on time. Couldn't be happier.",
    name: "Lisa M.",
    location: "Dalkeith, Perth",
  },
];

const Stars = () => (
  <div className="flex gap-1 justify-center mb-4">
    {[...Array(5)].map((_, i) => (
      <Star key={i} size={16} className="fill-primary text-primary" />
    ))}
  </div>
);

const Testimonials = () => {
  return (
    <section className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label mb-4">Client Stories</p>
          <h2 className="section-title">What Perth Homeowners Say</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t) => (
            <div key={t.name} className="text-center p-6 rounded-lg border border-border bg-secondary/30">
              <Stars />
              <blockquote className="text-sm text-foreground/80 leading-relaxed italic mb-6">
                "{t.quote}"
              </blockquote>
              <div className="font-semibold text-sm">{t.name}</div>
              <div className="text-xs text-muted-foreground">{t.location}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
