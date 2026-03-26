import sandyBeach from "@/assets/plaster-sandy-beach.jpg";
import brightWhite from "@/assets/plaster-bright-white.jpg";
import capriBlue from "@/assets/plaster-capri-blue.jpg";
import poolBlue from "@/assets/plaster-pool-blue.jpg";
import blueLagoon from "@/assets/plaster-blue-lagoon.jpg";
import pacificBlue from "@/assets/plaster-pacific-blue.jpg";
import turquoise from "@/assets/plaster-turquoise.jpg";
import cosmicBlue from "@/assets/plaster-cosmic-blue.jpg";
import hawaiiBlue from "@/assets/plaster-hawaii-blue.jpg";
import tropicana from "@/assets/plaster-tropicana.jpg";
import blackPearl from "@/assets/plaster-black-pearl.jpg";
import midnightBlue from "@/assets/plaster-midnight-blue.jpg";

const colours = [
  { name: "Sandy Beach", image: sandyBeach },
  { name: "Bright White", image: brightWhite },
  { name: "Capri Blue", image: capriBlue },
  { name: "Pool Blue", image: poolBlue },
  { name: "Blue Lagoon", image: blueLagoon },
  { name: "Pacific Blue", image: pacificBlue },
  { name: "Turquoise", image: turquoise },
  { name: "Cosmic Blue", image: cosmicBlue },
  { name: "Hawaii Blue", image: hawaiiBlue },
  { name: "Tropicana", image: tropicana },
  { name: "Black Pearl", image: blackPearl },
  { name: "Midnight Blue", image: midnightBlue },
];

const ColourRange = () => {
  return (
    <section id="colours" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="lg:sticky lg:top-32">
            <p className="section-label mb-4">Colour Range</p>
            <h2 className="section-title mb-6">12 Colours to Suit Your Style</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Choose from our stunning selection of 12 unique pool plaster colours, each designed to complement a variety of outdoor spaces and style preferences. Whether you're seeking a timeless, classic look or something bold and eye-catching, our range offers the perfect finish to bring your pool vision to life.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-primary text-primary-foreground font-semibold text-sm tracking-[0.1em] rounded-sm hover:bg-gold-light transition-colors"
            >
              Order now – see full colour range
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {colours.map((colour) => (
              <div key={colour.name} className="group">
                <div className="aspect-square rounded-lg overflow-hidden mb-2">
                  <img
                    src={colour.image}
                    alt={colour.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    width={512}
                    height={512}
                  />
                </div>
                <p className="text-sm text-muted-foreground">{colour.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ColourRange;
