import { motion } from 'motion/react';
import { Database, Cloud, BarChart } from 'lucide-react';
import { Card } from '@/app/components/ui/card';

export function DataSources() {
  const sources = [
    {
      name: 'BPS',
      fullName: 'Badan Pusat Statistik',
      icon: Database,
      data: 'Monthly price & production data (2019-2024)',
      color: '#1B5E20'
    },
    {
      name: 'Kementan',
      fullName: 'Kementerian Pertanian',
      icon: BarChart,
      data: 'Commodity quality standards & regional calendars',
      color: '#4CAF50'
    },
    {
      name: 'BMKG',
      fullName: 'Badan Meteorologi, Klimatologi, dan Geofisika',
      icon: Cloud,
      data: 'Weather impact modeling on shelf-life',
      color: '#2196F3'
    }
  ];

  return (
    <section className="py-20 px-6 bg-[#F5F7FA]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Poppins'] font-semibold text-4xl text-[#1B5E20] mb-4">
            Built on Trusted Indonesian Government Data
          </h2>
          <p className="font-['Inter'] text-lg text-gray-600">
            Powered by official statistical agencies for accuracy and reliability
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {sources.map((source, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <Card className="p-8 bg-white border-none shadow-lg text-center hover:shadow-2xl transition-all duration-300">
                <div 
                  className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `${source.color}15` }}
                >
                  <source.icon className="h-10 w-10" style={{ color: source.color }} />
                </div>
                <h3 
                  className="font-['Poppins'] font-semibold text-3xl mb-2"
                  style={{ color: source.color }}
                >
                  {source.name}
                </h3>
                <div className="font-['Inter'] text-sm text-gray-500 mb-4">
                  {source.fullName}
                </div>
                <p className="font-['Inter'] text-gray-700">
                  {source.data}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
