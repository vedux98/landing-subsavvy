import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="pt-32 pb-16 px-6">
      <div className="container mx-auto max-w-4xl text-center">
        <p className="text-sm text-muted-foreground mb-4">
          How it can help? <a href="#" className="text-primary hover:underline">Read more.</a>
        </p>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          AI is getting smarter, when will you be with your subscriptions?
        </h1>

        <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
          Join the waitlist
        </Button>
      </div>
    </section>
  );
};

export default Hero;
