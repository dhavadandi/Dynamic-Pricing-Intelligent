import { motion } from 'motion/react';
import { TrendingUp, Clock, Trash2 } from 'lucide-react';
import { Card } from '@/app/components/ui/card';

export function ProblemStatement() {
  const problems = [
    {
      icon: TrendingUp,
      emoji: '📈',
      title: 'Price Volatility',
      stat: 'Price fluctuations up to 300% in 7 days',
      description: 'Unpredictable market dynamics hurt both farmers and consumers',
      color: '#FF6B35'
    },
    {
      icon: Clock,
      emoji: '⏰',
      title: 'Perishability Pressure',
      stat: '40-50% quality loss within 5 days',
      description: 'Limited shelf-life creates urgent selling windows',
      color: '#FF9800'
    },
    {
      icon: Trash2,
      emoji: '🗑️',
      title: 'Food Waste Crisis',
      stat: '23-48 million tons wasted annually in Indonesia',
      description: 'Market inefficiencies contribute to national food loss',
      color: '#F44336'
    }
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Poppins'] font-semibold text-4xl text-[#1B5E20] mb-4">
            The Triple Challenge of Perishable Agri-Commodities
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
            >
              <Card className="p-8 bg-[#F9F9F9] border-none shadow-lg h-full hover:shadow-2xl transition-all duration-300">
                <div className="text-6xl mb-4">{problem.emoji}</div>
                <h3 className="font-['Poppins'] font-semibold text-2xl text-gray-800 mb-3">
                  {problem.title}
                </h3>
                <div 
                  className="font-['Inter'] font-semibold text-xl mb-4"
                  style={{ color: problem.color }}
                >
                  {problem.stat}
                </div>
                <p className="font-['Inter'] text-gray-600 leading-relaxed">
                  {problem.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
