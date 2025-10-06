import { Card } from "@/components/ui/card";
import { TrendingUp, FileText, Building2 } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: TrendingUp,
      title: "Automatic spending insights",
      description: "Help you to get insights in your spending and subscription renewals. Know exactly what, when and where your subscriptions are."
    },
    {
      icon: FileText,
      title: "Clear payment history",
      description: "Clear and easy payment history so you can see at glance what you paid for and when you paid expenses were made."
    },
    {
      icon: Building2,
      title: "Connected banks",
      description: "Instantly consolidate connects from banks! You won't worry need to worry we make it simple & fun!."
    }
  ];

  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <p className="text-sm text-primary font-medium mb-2">WHY USE SUBSAVVY</p>
          <h2 className="text-3xl md:text-4xl font-bold">Easy, Simple, Affordable</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Our platform helps to unify your financials entirely with ease. Here are some of the reasons why you should use our platform to manage your subscriptions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
