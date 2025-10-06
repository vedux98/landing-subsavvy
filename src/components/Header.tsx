import { Button } from "@/components/ui/button";
import { CheckSquare } from "lucide-react";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <CheckSquare className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-semibold">Subsavvy</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">
            Pricing
          </a>
          <a href="#faq" className="text-sm font-medium hover:text-primary transition-colors">
            FAQ's
          </a>
        </nav>

        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          Join waiting list
        </Button>
      </div>
    </header>
  );
};

export default Header;
