import { motion } from 'motion/react';
import { Card } from '@/app/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Target } from 'lucide-react';

export function SimulationResults() {
  const comparisonData = [
    {
      category: 'Revenue',
      static: 100,
      dynamic: 128.5,
      unit: '%'
    },
    {
      category: 'Food Waste',
      static: 100,
      dynamic: 67.3,
      unit: '%'
    },
    {
      category: 'Sell-Through',
      static: 100,
      dynamic: 118.2,
      unit: '%'
    }
  ];

  const metrics = [
    {
      title: 'Average Revenue Increase',
      value: '+28.5%',
      icon: TrendingUp,
      color: '#4CAF50',
      description: 'Compared to static pricing model'
    },
    {
      title: 'Food Waste Reduction',
      value: '-32.7%',
      icon: TrendingDown,
      color: '#FF6B35',
      description: 'Optimized shelf-life management'
    },
    {
      title: 'Higher Sell-Through Rate',
      value: '18.2%',
      icon: Target,
      color: '#1B5E20',
      description: 'Improved inventory turnover'
    }
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Poppins'] font-semibold text-4xl text-[#1B5E20] mb-4">
            Quantifiable Impact: Model Simulation Results
          </h2>
          <p className="font-['Inter'] text-lg text-gray-600">
            Real data from 6-month simulation using BPS historical data
          </p>
        </motion.div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <Card className="p-8 text-center bg-gradient-to-br from-[#F9F9F9] to-white shadow-xl border-none hover:shadow-2xl transition-all duration-300">
                <div 
                  className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `${metric.color}15` }}
                >
                  <metric.icon className="h-8 w-8" style={{ color: metric.color }} />
                </div>
                <div 
                  className="text-6xl font-['Poppins'] font-bold mb-2"
                  style={{ color: metric.color }}
                >
                  {metric.value}
                </div>
                <h3 className="font-['Poppins'] font-semibold text-xl text-gray-800 mb-2">
                  {metric.title}
                </h3>
                <p className="font-['Inter'] text-sm text-gray-600">
                  {metric.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Comparison Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="p-8 bg-gradient-to-br from-[#F9F9F9] to-white shadow-xl border-none">
            <h3 className="font-['Poppins'] font-semibold text-2xl text-gray-800 mb-6 text-center">
              Static Pricing vs. Dynamic Pricing Performance
            </h3>
            
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={comparisonData} barGap={8}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis 
                  dataKey="category" 
                  style={{ fontFamily: 'Inter', fontSize: 14 }}
                />
                <YAxis 
                  style={{ fontFamily: 'Inter', fontSize: 12 }}
                  label={{ 
                    value: 'Performance Index (Base = 100)', 
                    angle: -90, 
                    position: 'insideLeft',
                    style: { fontFamily: 'Inter' }
                  }}
                />
                <Tooltip 
                  contentStyle={{ 
                    fontFamily: 'Inter', 
                    borderRadius: '8px', 
                    border: 'none', 
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
                  }}
                  formatter={(value) => `${value}%`}
                />
                <Legend 
                  wrapperStyle={{ fontFamily: 'Inter', fontSize: 14 }}
                />
                <Bar 
                  dataKey="static" 
                  fill="#9E9E9E" 
                  name="Static Pricing (Baseline)"
                  radius={[8, 8, 0, 0]}
                />
                <Bar 
                  dataKey="dynamic" 
                  fill="#1B5E20" 
                  name="Dynamic Pricing (OptiFresh)"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="font-['Inter'] text-sm text-blue-900 text-center">
                📊 Simulation based on 10,000+ transactions across 3 commodity types (chili, tomato, shallot) over 6 months
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
