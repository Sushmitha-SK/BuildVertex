import About from "./components/about";
import Footer from "./components/footer";
import Header from "./components/header";
import HowItWorks from "./components/howItWorks";
import Integration from "./components/integration";
import MetricWithTestimonials from "./components/metriceswithTestimonials";
import Metrics from "./components/metrics";
import Projects from "./components/projects";
import ServicesPage from "./components/services";
import WhyChooseUs from "./components/whyChoseUs";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Metrics />
      <About />
      <ServicesPage />
      <WhyChooseUs />
      <Projects />
      <HowItWorks />
      <MetricWithTestimonials />
      <Footer />
    </main>
  );
}
