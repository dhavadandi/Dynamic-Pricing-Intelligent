import { motion } from 'motion/react';
import { BarChart3, FileDown } from 'lucide-react';
import { Button } from '@/app/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#1B5E20]/5 to-white py-20 px-6">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 text-6xl">🌾</div>
        <div className="absolute top-32 right-20 text-6xl">🌶️</div>
        <div className="absolute bottom-20 left-1/4 text-6xl">🍅</div>
        <div className="absolute top-1/2 right-1/3 text-6xl">🌾</div>
        <div className="absolute bottom-32 right-10 text-6xl">🌶️</div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="font-['Poppins'] font-semibold text-5xl md:text-6xl text-[#1B5E20] mb-6 leading-tight">
            DYNAMIC PRICE & DEMAND<br />INTELLIGENCE FOR PERISHABLE<br />AGRI-COMMODITIES
          </h1>
          
          <p className="font-['Inter'] text-xl text-gray-700 max-w-4xl mx-auto mb-10 leading-relaxed">
            A data-driven pricing model integrating SARIMAX forecasting, elasticity analysis, 
            and shelf-life optimization to reduce food waste by 30%+
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button className="bg-[#FF6B35] hover:bg-[#FF6B35]/90 text-white px-8 py-6 text-lg font-['Inter'] font-medium">
              <BarChart3 className="mr-2 h-5 w-5" />
              View Live Simulation
            </Button>
            <Button variant="outline" className="border-2 border-[#1B5E20] text-[#1B5E20] px-8 py-6 text-lg font-['Inter'] font-medium hover:bg-[#1B5E20] hover:text-white">
              <FileDown className="mr-2 h-5 w-5" />
              Download Research Paper
            </Button>
          </div>

          {/* Animated Chart Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-16 bg-white rounded-2xl shadow-2xl p-8 max-w-3xl mx-auto"
          >
            <div className="flex items-center justify-center gap-8">
              <div className="text-center">
                <div className="text-4xl font-['Poppins'] font-semibold text-[#4CAF50]">94.2%</div>
                <div className="text-sm font-['Inter'] text-gray-600 mt-1">Forecasting Accuracy</div>
              </div>
              <div className="h-16 w-px bg-gray-300"></div>
              <div className="text-center">
                <div className="text-4xl font-['Poppins'] font-semibold text-[#FF6B35]">-32.7%</div>
                <div className="text-sm font-['Inter'] text-gray-600 mt-1">Waste Reduction</div>
              </div>
              <div className="h-16 w-px bg-gray-300"></div>
              <div className="text-center">
                <div className="text-4xl font-['Poppins'] font-semibold text-[#1B5E20]">+28.5%</div>
                <div className="text-sm font-['Inter'] text-gray-600 mt-1">Revenue Increase</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
