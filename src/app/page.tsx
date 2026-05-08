import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Leadership from "@/components/Leadership";
import Products from "@/components/Products";
import ZaaraHighlight from "@/components/ZaaraHighlight";
import Quality from "@/components/Quality";
import Packaging from "@/components/Packaging";
import ExportNetwork from "@/components/ExportNetwork";
import WhyChooseUs from "@/components/WhyChooseUs";
import Certifications from "@/components/Certifications";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-white selection:bg-brand-gold selection:text-brand-green-dark overflow-hidden">
      <Header />
      <Hero />
      <About />
      <Leadership />
      <Products />
      <ZaaraHighlight />
      <Quality />
      <Packaging />
      <ExportNetwork />
      <WhyChooseUs />
      <Certifications />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
