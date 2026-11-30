import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import PhotoCarousel from "@/components/PhotoCarousel";
import NewsletterSignup from "@/components/NewsletterSignup";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#faf7f0]">
      <Nav />
      <Hero />
      <Services />
      <About />
      <Testimonials />
      <section className="pb-24 px-6 bg-[#f0e8d8]">
        <div className="max-w-5xl mx-auto">
          <NewsletterSignup source="home" />
        </div>
      </section>
      <Contact />
      <PhotoCarousel />
      <Footer />
    </div>
  );
}
