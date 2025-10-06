import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";

const ProductPreview = () => {
  return (
    <section className="px-6 pb-20">
      <div className="container mx-auto max-w-5xl">
        <Card className="p-8 border-2 border-primary/20 shadow-xl">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left side - Add subscriptions */}
            <div>
              <h3 className="font-semibold mb-6">Add subscriptions</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3">
                  <Checkbox id="category" />
                  <label htmlFor="category" className="text-sm font-medium">Select category</label>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2">
                    <Checkbox id="entertainment" />
                    <label htmlFor="entertainment" className="text-sm">Entertainment</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox id="productivity" />
                    <label htmlFor="productivity" className="text-sm">Productivity</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox id="finance" />
                    <label htmlFor="finance" className="text-sm">Finance</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox id="web" />
                    <label htmlFor="web" className="text-sm">Web services</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox id="ai" />
                    <label htmlFor="ai" className="text-sm">AI Tools</label>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Checkbox id="utilities" />
                  <label htmlFor="utilities" className="text-sm">Utilities</label>
                  <Checkbox id="finance2" />
                  <label htmlFor="finance2" className="text-sm">Finance</label>
                  <Badge className="bg-primary text-primary-foreground">+14 categories</Badge>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm">⚡ Tool or service name</span>
                </div>
                
                <div className="flex gap-2 flex-wrap">
                  <Badge variant="secondary">Netflix</Badge>
                  <Badge variant="outline">Hulu</Badge>
                  <Badge variant="outline">Prime videos</Badge>
                  <Badge className="bg-primary text-primary-foreground">+14 in catalog</Badge>
                </div>

                <div className="flex gap-2">
                  <Badge className="bg-primary text-primary-foreground">$ ~ 30</Badge>
                  <Badge variant="secondary">Monthly</Badge>
                  <div className="flex gap-1">
                    <Badge className="bg-warning text-warning-foreground">Budget</Badge>
                    <Badge className="bg-warning/20 text-warning-foreground">~$249</Badge>
                    <Badge className="bg-accent/20 text-accent">$20.94/month</Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side - Budget breakdown */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold">Set Budget</h3>
                <Badge className="bg-primary text-primary-foreground">$ ~ 250</Badge>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Spending breakdown</span>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Entertainment</span>
                        <span className="font-medium">$67</span>
                      </div>
                      <div className="h-2 bg-warning rounded-full"></div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Productivity</span>
                        <span className="font-medium">$35</span>
                      </div>
                      <div className="h-2 bg-accent rounded-full"></div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Utilities</span>
                        <span className="font-medium">$120</span>
                      </div>
                      <div className="h-2 bg-destructive rounded-full"></div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-2">Comparison Analytics</h4>
                  <div className="text-xs space-y-1 text-muted-foreground">
                    <p>Current Monthly Spend: $202</p>
                    <p>Optimized Monthly Spend: $157</p>
                    <p className="text-accent font-medium">Potential Savings: $45/month</p>
                    <p className="text-xs mt-2">Recommendations:</p>
                    <p>• Switch Netflix from Premium ($19.99) to Standard ($15.49)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default ProductPreview;
