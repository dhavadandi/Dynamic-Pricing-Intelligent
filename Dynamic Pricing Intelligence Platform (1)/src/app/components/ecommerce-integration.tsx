import { motion } from 'motion/react';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Switch } from '@/app/components/ui/switch';
import { TrendingUp, Package, Clock, ShoppingCart, Star } from 'lucide-react';
import { Button } from '@/app/components/ui/button';

export function EcommerceIntegration() {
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
            From Research to Marketplace: The OptiFresh Dashboard
          </h2>
          <p className="font-['Inter'] text-lg text-gray-600">
            Seamless integration of academic innovation into e-commerce platforms
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Vendor Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-6 bg-white shadow-xl border-none h-full">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-['Poppins'] font-semibold text-2xl text-gray-800">
                  Vendor Dashboard
                </h3>
                <Badge className="bg-[#4CAF50] text-white">Live</Badge>
              </div>

              {/* Real-time Price Recommendations */}
              <div className="mb-6 p-5 bg-gradient-to-br from-[#1B5E20] to-[#4CAF50] rounded-xl text-white">
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="h-5 w-5" />
                  <span className="font-['Inter'] font-medium">AI Price Recommendation</span>
                </div>
                <div className="text-4xl font-['Poppins'] font-bold mb-2">
                  IDR 38,500/kg
                </div>
                <div className="text-sm opacity-90 font-['Inter']">
                  +12% from yesterday's price
                </div>
              </div>

              {/* Inventory Aging */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <Package className="h-5 w-5 text-gray-600" />
                  <span className="font-['Inter'] font-medium text-gray-700">Inventory Aging</span>
                </div>
                
                <div className="space-y-3">
                  {[
                    { name: 'Cabai Merah - Batch A', qty: 45, days: 2, color: '#4CAF50' },
                    { name: 'Cabai Merah - Batch B', qty: 30, days: 5, color: '#FF9800' },
                    { name: 'Cabai Merah - Batch C', qty: 15, days: 6, color: '#F44336' }
                  ].map((batch, index) => (
                    <div key={index} className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-['Inter'] text-sm font-medium text-gray-700">
                          {batch.name}
                        </span>
                        <span className="font-['Inter'] text-xs text-gray-500">
                          {batch.qty} kg
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className="h-2 rounded-full"
                            style={{ 
                              backgroundColor: batch.color,
                              width: `${(7 - batch.days) / 7 * 100}%`
                            }}
                          />
                        </div>
                        <span className="font-['Inter'] text-xs font-medium" style={{ color: batch.color }}>
                          Day {batch.days}/7
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Smart Pricing Toggle */}
              <div className="flex items-center justify-between p-4 bg-[#F5F7FA] rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#FF6B35]/10 rounded-full flex items-center justify-center">
                    <Clock className="h-5 w-5 text-[#FF6B35]" />
                  </div>
                  <div>
                    <div className="font-['Inter'] font-medium text-gray-800">Smart Pricing</div>
                    <div className="font-['Inter'] text-xs text-gray-500">AI-powered dynamic pricing</div>
                  </div>
                </div>
                <Switch defaultChecked />
              </div>
            </Card>
          </motion.div>

          {/* E-commerce Product Page */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-6 bg-white shadow-xl border-none h-full">
              <div className="mb-6">
                <h3 className="font-['Poppins'] font-semibold text-2xl text-gray-800 mb-2">
                  Consumer View
                </h3>
                <p className="font-['Inter'] text-sm text-gray-500">
                  Simulated e-commerce product page
                </p>
              </div>

              {/* Product Image Placeholder */}
              <div className="mb-6 bg-gradient-to-br from-red-100 to-red-50 rounded-xl h-64 flex items-center justify-center">
                <div className="text-8xl">🌶️</div>
              </div>

              {/* Product Details */}
              <div className="mb-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-['Poppins'] font-semibold text-2xl text-gray-800 mb-1">
                      Cabai Merah Besar — Grade A
                    </h4>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <span className="font-['Inter'] text-sm text-gray-500">(127 reviews)</span>
                    </div>
                  </div>
                  <Badge className="bg-[#4CAF50] text-white">Fresh</Badge>
                </div>

                {/* Dynamic Price */}
                <div className="mb-4 p-5 bg-gradient-to-r from-[#FF6B35]/10 to-[#FF9800]/10 rounded-lg border-2 border-[#FF6B35]/20">
                  <div className="flex items-baseline gap-3 mb-3">
                    <span className="text-4xl font-['Poppins'] font-bold text-[#FF6B35]">
                      IDR 38,500
                    </span>
                    <span className="font-['Inter'] text-gray-500 line-through">
                      IDR 42,000
                    </span>
                    <Badge className="bg-[#4CAF50] text-white">-8%</Badge>
                  </div>
                  
                  <div className="text-sm font-['Inter'] text-gray-700 mb-2">
                    Price adjusted based on:
                  </div>
                  <div className="space-y-1 text-sm font-['Inter']">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span className="text-gray-600">High demand <span className="text-green-600 font-medium">(+15%)</span></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-red-500"></div>
                      <span className="text-gray-600">Low stock <span className="text-red-600 font-medium">(-10%)</span></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                      <span className="text-gray-600">Day 5/7 shelf-life <span className="text-orange-600 font-medium">(-5%)</span></span>
                    </div>
                  </div>
                </div>

                {/* Trust Badge */}
                <div className="flex items-center gap-2 mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-lg">✓</span>
                  </div>
                  <span className="font-['Inter'] text-sm font-medium text-blue-900">
                    Fair AI-Priced — Transparent Dynamic Pricing
                  </span>
                </div>

                <Button className="w-full bg-[#1B5E20] hover:bg-[#1B5E20]/90 text-white py-6 text-lg font-['Inter'] font-medium">
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Add to Cart
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
