const Footer = () => {
  return (
    <footer className="py-8 px-6 border-t border-border">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-sm text-muted-foreground">
          <a href="#" className="hover:text-foreground transition-colors">
            Privacy Policy
          </a>
          <span className="hidden md:inline">|</span>
          <a href="#" className="hover:text-foreground transition-colors">
            Terms & Conditions
          </a>
          <span className="hidden md:inline">|</span>
          <a href="#" className="hover:text-foreground transition-colors">
            Cookie Policy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
