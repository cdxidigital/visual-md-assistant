import logo from "@/assets/primo-logo.png";

const Footer = () => {
  return (
    <footer className="border-t border-border py-10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <img src={logo} alt="Primo Pools" className="h-8" />
        <p>© {new Date().getFullYear()} Primo Pools. Perth's Premier Pool Tiling Specialists.</p>
      </div>
    </footer>
  );
};

export default Footer;
