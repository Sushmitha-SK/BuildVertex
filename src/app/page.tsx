import CTA from "./components/cta";
import Footer from "./components/footer";
import Header from "./components/header";
import HowItWorks from "./components/howItWorks";
import Integration from "./components/integration";
import MetricWithTestimonials from "./components/metriceswithTestimonials";
import Metrics from "./components/metrics";
import Projects from "./components/projects";
import WhyChooseUs from "./components/whyChoseUs";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Metrics />
      <Integration />
      <HowItWorks />
      <WhyChooseUs />
      <Projects />
      <MetricWithTestimonials />
      <CTA />

      <Footer />
    </main>
  );
}
