import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Technologies from "./sections/Technologies";
import Projects from "./sections/Projects";
import Design from "./sections/Design";
import Footer from "./components/Footer";
import PortfolioPdfModal from "./components/PortfolioPdfModal";

function App() {
  const [pdfModalOpen, setPdfModalOpen] = useState(false);

  return (
    <>
      <div className="no-print relative min-h-screen overflow-x-hidden bg-[#F4F8FD] text-[#07172B] antialiased">
        {/* Monochrome Blue Atmospheric Background */}
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-[#F4F8FD]" />
          <div className="absolute inset-0 bg-blue-grid opacity-70" />
          <div className="absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.13)_0%,rgba(244,248,253,0)_70%)]" />
          <div className="absolute bottom-0 -left-32 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.10)_0%,rgba(244,248,253,0)_70%)]" />
        </div>

        <Navbar onOpenPdf={() => setPdfModalOpen(true)} />

        <main className="container mx-auto px-5 sm:px-8 lg:px-12 pt-20">
          <Hero onOpenPdf={() => setPdfModalOpen(true)} />
          <About />
          <Skills />
          <Technologies />
          <Projects />
          <Design />
        </main>

        <Footer onOpenPdf={() => setPdfModalOpen(true)} />
      </div>

      <PortfolioPdfModal
        isOpen={pdfModalOpen}
        onClose={() => setPdfModalOpen(false)}
      />
    </>
  );
}

export default App;
