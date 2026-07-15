import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import Categories from "@/components/home/Categories";
import Statistics from "@/components/home/Statistics";
import HowItWorks from "@/components/home/HowItWorks";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import Newsletter from "@/components/home/Newsletter";
import FeaturedServices from "@/components/home/FeaturedServices";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <FeaturedServices />
      <Categories />
      <Statistics />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <Newsletter />
    </>
  );
}
