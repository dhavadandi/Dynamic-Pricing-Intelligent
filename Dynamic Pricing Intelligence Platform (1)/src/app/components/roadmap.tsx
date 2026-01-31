import { motion } from 'motion/react';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { FlaskConical, Store, Smartphone, Zap } from 'lucide-react';

export function Roadmap() {
  const phases = [
    {
      phase: 'Phase 1',
      title: 'Research & Prototype',
      status: 'Current',
      icon: FlaskConical,
      color: '#4CAF50',
      items: [
        'SARIMAX model development',
        'Elasticity analysis framework',
        'Multi-objective optimization engine',
        'Academic validation & publication'
      ]
    },
    {
      phase: 'Phase 2',
      title: 'Pilot with Local E-commerce',
      status: 'Q2 2026',
      icon: Store,
      color: '#FF9800',
      items: [
        'Partnership with 3 e-commerce platforms',
        'Real-world testing (500+ vendors)',
        'User feedback integration',
        'Performance benchmarking'
      ]
    },
    {
      phase: 'Phase 3',
      title: 'National API Integration',
      status: 'Q4 2026',
      icon: Zap,
      color: '#2196F3',
      items: [
        'Public API for agri-tech startups',
        'Integration with government systems',
        'Scalability testing',
        'Regional expansion (Java, Sumatra)'
      ]
    },
    {
      phase: 'Phase 4',
      title: 'Mobile App for Farmers',
      status: 'Q2 2027',
      icon: Smartphone,
      color: '#9C27B0',
      items: [
        'Direct pricing insights for smallholders',
        'Market trend notifications',
        'Harvest timing recommendations',
        'Multi-language support'
      ]
    }
  ];

  return (
    <section className="py-20 px-6 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Poppins'] font-semibold text-4xl text-[#1B5E20] mb-4">
            Beyond Simulation: Scalable Implementation
          </h2>
          <p className="font-['Inter'] text-lg text-gray-600">
            Our vision for transforming Indonesian agriculture through data-driven pricing
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-[#4CAF50] via-[#FF9800] via-[#2196F3] to-[#9C27B0] h-full" />

          <div className="space-y-12">
            {phases.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col md:flex-row gap-8 items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content Card */}
                <div className="w-full md:w-[calc(50%-2rem)]">
                  <Card className="p-6 bg-white shadow-xl border-none hover:shadow-2xl transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="font-['Inter'] text-sm text-gray-500 mb-1">
                          {phase.phase}
                        </div>
                        <h3 className="font-['Poppins'] font-semibold text-2xl text-gray-800">
                          {phase.title}
                        </h3>
                      </div>
                      <Badge 
                        style={{ 
                          backgroundColor: `${phase.color}15`,
                          color: phase.color,
                          border: `1px solid ${phase.color}40`
                        }}
                      >
                        {phase.status}
                      </Badge>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {phase.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 font-['Inter'] text-gray-600">
                          <span className="text-[#4CAF50] mt-1">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </div>

                {/* Icon Circle */}
                <div className="relative z-10 flex items-center justify-center">
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: phase.color }}
                  >
                    <phase.icon className="h-8 w-8 text-white" />
                  </div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block w-[calc(50%-2rem)]" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <Card className="p-8 bg-gradient-to-br from-[#1B5E20] to-[#4CAF50] text-white shadow-2xl border-none text-center">
            <h3 className="font-['Poppins'] font-semibold text-3xl mb-4">
              Interested in Collaboration?
            </h3>
            <p className="font-['Inter'] text-lg mb-6 opacity-90">
              We're seeking partnerships with e-commerce platforms, agri-tech startups, and research institutions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-[#1B5E20] px-8 py-3 rounded-lg font-['Inter'] font-medium hover:bg-gray-100 transition-colors">
                Contact Us
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-['Inter'] font-medium hover:bg-white/10 transition-colors">
                View Full Proposal
              </button>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
