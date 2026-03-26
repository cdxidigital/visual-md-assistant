import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/primo-logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { label: "WORK", href: "#portfolio" },
    { label: "MATERIALS", href: "#services" },
    { label: "PROCESS", href: "#process" },
    { label: "CONTACT", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto flex items-center justify-between h-16 px-6">
        <a href="#">
          <img src={logo} alt="Primo Pools" className="h-10" />
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-semibold tracking-[0.15em] text-muted-foreground hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="px-5 py-2 text-xs font-semibold tracking-[0.1em] bg-primary text-primary-foreground rounded-sm hover:bg-gold-light transition-colors"
          >
            REQUEST CONSULTATION
          </a>
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-foreground">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-background border-t border-border px-6 py-4 space-y-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-sm tracking-[0.1em] text-muted-foreground hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="block px-5 py-2 text-center text-xs font-semibold tracking-[0.1em] bg-primary text-primary-foreground rounded-sm"
          >
            REQUEST CONSULTATION
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
