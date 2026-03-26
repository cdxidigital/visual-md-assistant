import logo from "@/assets/primo-logo.png";

const Footer = () => {
  return (
    <footer className="border-t border-border py-10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <img src={logo} alt="Primo Group" className="h-8" />
        <div className="text-center md:text-right">
          <p>© {new Date().getFullYear()} Primo Group. ABN: 46 684 104 934</p>
          <p className="mt-1">📞 <a href="tel:1300002723" className="hover:text-primary transition-colors">1300 002 723</a></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
