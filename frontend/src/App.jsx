import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import UploadSection from './components/UploadSection';
import AnalysisDashboard from './components/AnalysisDashboard';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';


function App() {
  const [analysisData, setAnalysisData] = useState(null);

  const handleAnalysisComplete = (data) => {
    setAnalysisData(data);
    // Smooth scroll to dashboard
    setTimeout(() => {
      document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-primary-100 selection:text-primary-900">
      <Navbar />

      {!analysisData && <Hero />}

      <main className="relative z-10 pb-20">
        <section id="upload" className={`transition-all duration-500 ${analysisData ? 'pt-32' : '-mt-24'}`}>
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <UploadSection onAnalysisComplete={handleAnalysisComplete} />
          </div>
        </section>

        {analysisData && (
          <AnalysisDashboard data={analysisData} />
        )}

        {/* Informational Sections */}
        <div className="relative z-0 mt-32 space-y-32">
          <Features />
          <HowItWorks />
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-16 mt-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="mb-6 flex items-center justify-center gap-2">
            <div className="h-8 w-8 bg-primary-600 rounded-lg"></div>
            <span className="text-xl font-bold text-slate-900">ResumeAI</span>
          </div>
          <p className="text-slate-500">© 2026 ResumeAI System. Enterprise Grade Resume Analysis.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
