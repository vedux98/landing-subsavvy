import { Card } from "@/components/ui/card";

const DetailedFeatures = () => {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Automate your statement */}
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="mb-6 bg-muted rounded-lg h-48 flex items-center justify-center">
              <div className="text-center space-y-2">
                <div className="bg-accent/20 rounded-full w-16 h-16 mx-auto flex items-center justify-center mb-2">
                  <svg className="w-8 h-8 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                    <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"/>
                  </svg>
                </div>
                <div className="text-xs text-muted-foreground">
                  <div className="font-medium">Verified</div>
                  <div className="text-xs">Bank info & details</div>
                </div>
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-3">Automate your statement</h3>
            <p className="text-muted-foreground text-sm">
              No need to pay manually, we provide automatic invoice payment service! Set payment schedule and you're done, it's that easy!
            </p>
          </Card>

          {/* Clear payment insights */}
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="mb-6 bg-muted rounded-lg h-48 flex items-center justify-center">
              <div className="w-full px-4 space-y-2">
                <div className="text-xs text-muted-foreground text-center mb-4">Transaction History</div>
                {[
                  { name: "Bank Transfer", date: "Jan 10, 2022", amount: "$2,000", color: "accent" },
                  { name: "Paypal Account", date: "Jan 04, 2022", amount: "$4,000", color: "primary" },
                  { name: "Bank Transfer", date: "Jan 03, 2022", amount: "$2,000", color: "accent" }
                ].map((transaction, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs py-2 border-b border-border">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full bg-${transaction.color}`}></div>
                      <span className="font-medium">{transaction.name}</span>
                    </div>
                    <span className="text-muted-foreground">{transaction.date}</span>
                    <span className="font-semibold">{transaction.amount}</span>
                  </div>
                ))}
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-3">Clear payment insights</h3>
            <p className="text-muted-foreground text-sm">
              Still struggling with statement? Our platform breaks down every expense so you know exactly where your subscriptions are.
            </p>
          </Card>

          {/* Connect account hassle free */}
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="mb-6 bg-gradient-to-br from-primary via-primary/80 to-primary/60 rounded-lg h-48 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)]"></div>
              <div className="relative space-y-3">
                {["4756", "0967", "4666", "2223"].map((num, idx) => (
                  <div 
                    key={idx} 
                    className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-white text-sm font-mono"
                    style={{
                      transform: `translateX(${idx * 8}px) translateY(${idx * 8}px)`,
                      zIndex: 4 - idx
                    }}
                  >
                    •••• •••• •••• {num}
                  </div>
                ))}
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-3">Connect account hassle free</h3>
            <p className="text-muted-foreground text-sm">
              Have more than 3 bank account for credit card? Our platform uses integrations with many banks across the world, for faster payments!
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default DetailedFeatures;
