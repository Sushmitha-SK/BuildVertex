import About from "./components/about";
import Faq from "./components/faq";
import Footer from "./components/footer";
import Header from "./components/header";
import HowItWorks from "./components/howItWorks";
import MetricWithTestimonials from "./components/metriceswithTestimonials";
import Metrics from "./components/metrics";
import Projects from "./components/projects";
import ScrollImageRadius from "./components/scrollImageRadius";
import Services from "./components/services";
import WhyChooseUs from "./components/whyChoseUs";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Metrics />
      <About />
      <ScrollImageRadius />
      <Services />
      <WhyChooseUs />
      <Projects />
      <HowItWorks />
      <MetricWithTestimonials />
      <Faq />
      <Footer />
    </main>
  );
}
