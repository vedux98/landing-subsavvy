import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Pricing = () => {
  return (
    <section id="pricing" className="py-20 px-6 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground">Choose a plan that suits your needs.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Plan */}
          <Card className="p-8 hover:shadow-lg transition-shadow">
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Check className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">Free</h3>
              </div>
              <p className="text-muted-foreground text-sm mb-4">Perfect plan to get started</p>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <p className="text-sm text-muted-foreground">
                A free plan grants you access to some cool features of Subsavvy.
              </p>
            </div>

            <div className="space-y-3 mb-8">
              {[
                "Add accounts manually",
                "Add categories manually",
                "Get insight's Access to the type visual chart",
                "Connect to 4-6 Count",
                "Access to invoice visualizing insights"
              ].map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-accent" />
                  </div>
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>

            <Button variant="outline" className="w-full" size="lg">
              Get Your Free Plan
            </Button>
          </Card>

          {/* Pro Plan */}
          <Card className="p-8 border-2 border-primary hover:shadow-lg transition-shadow relative">
            <Badge className="absolute -top-3 right-8 bg-foreground text-background">
              POPULAR
            </Badge>
            
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <Check className="w-5 h-5 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold">Pro</h3>
              </div>
              <p className="text-muted-foreground text-sm mb-4">Perfect plan for professionals!</p>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-4xl font-bold">$13.99</span>
                <span className="text-muted-foreground">/One time purchase</span>
              </div>
              <p className="text-sm text-muted-foreground mb-6">
                For a (Subsavvy-ingly) Get (Subsavvy-ingly) your subscription, who love cool features.
              </p>
            </div>

            <div className="space-y-3 mb-8">
              {[
                "Everything in Free Plan",
                "Import csv",
                "Visualization options",
                "Connect bank accounts",
                "Access to feature updates"
              ].map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-accent-foreground" />
                  </div>
                  <span className="text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <Button className="w-full bg-primary hover:bg-primary/90" size="lg">
              Get Started
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
