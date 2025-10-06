import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductPreview from "@/components/ProductPreview";
import Features from "@/components/Features";
import StatsCards from "@/components/StatsCards";
import DetailedFeatures from "@/components/DetailedFeatures";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <ProductPreview />
        <Features />
        <StatsCards />
        <DetailedFeatures />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
