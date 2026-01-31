import { HeroSection } from '@/app/components/hero-section';
import { ProblemStatement } from '@/app/components/problem-statement';
import { DataSources } from '@/app/components/data-sources';
import { StatisticalFramework } from '@/app/components/statistical-framework';
import { EcommerceIntegration } from '@/app/components/ecommerce-integration';
import { SimulationResults } from '@/app/components/simulation-results';
import { Roadmap } from '@/app/components/roadmap';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar (Optional) */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-3xl">🌾</div>
            <h1 className="font-['Poppins'] font-bold text-2xl text-[#1B5E20]">
              OptiFresh
            </h1>
          </div>
          <div className="hidden md:flex items-center gap-6 font-['Inter'] text-sm">
            <a href="#problem" className="text-gray-600 hover:text-[#1B5E20] transition-colors">
              Problem
            </a>
            <a href="#framework" className="text-gray-600 hover:text-[#1B5E20] transition-colors">
              Framework
            </a>
            <a href="#results" className="text-gray-600 hover:text-[#1B5E20] transition-colors">
              Results
            </a>
            <a href="#roadmap" className="text-gray-600 hover:text-[#1B5E20] transition-colors">
              Roadmap
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <HeroSection />
        <div id="problem">
          <ProblemStatement />
        </div>
        <DataSources />
        <div id="framework">
          <StatisticalFramework />
        </div>
        <EcommerceIntegration />
        <div id="results">
          <SimulationResults />
        </div>
        <div id="roadmap">
          <Roadmap />
        </div>
      </main>

      {/* Footer Bar */}
      <footer className="bg-[#F5F7FA] border-t border-[#E5E7EB] py-4 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="font-['Inter'] text-sm text-gray-600 text-center">
            © 2026 OptiFresh Research Project — Dhava Putra Dandi | Statistics, Universitas Diponegoro
          </p>
        </div>
      </footer>
    </div>
  );
}