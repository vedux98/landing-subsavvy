import { Card } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight, TrendingUp } from "lucide-react";

const StatsCards = () => {
  const stats = [
    {
      title: "Remaining",
      date: "Aug 28 - Sep 28, 2025",
      amount: "$6,899.31",
      subtitle: "% more than average",
      icon: TrendingUp,
      color: "primary"
    },
    {
      title: "Income",
      date: "Aug 28 - Sep 28, 2025",
      amount: "$11,933.00",
      subtitle: "+12% than last week",
      icon: ArrowUpRight,
      color: "accent"
    },
    {
      title: "Expenses",
      date: "Aug 28 - Sep 28, 2025",
      amount: "-$5,033.69",
      subtitle: "+12% than average",
      icon: ArrowDownRight,
      color: "destructive"
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-sm text-muted-foreground mb-1">
                    {stat.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">{stat.date}</p>
                </div>
                <div className={`w-10 h-10 bg-${stat.color}/10 rounded-lg flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 text-${stat.color}`} />
                </div>
              </div>
              
              <div className="text-3xl font-bold mb-2">{stat.amount}</div>
              <p className="text-sm text-muted-foreground">{stat.subtitle}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCards;
