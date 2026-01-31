import { useState } from 'react';
import { motion } from 'motion/react';
import { LineChart, Line, AreaChart, Area, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Slider } from '@/app/components/ui/slider';

export function StatisticalFramework() {
  const [selectedCommodity, setSelectedCommodity] = useState('chili');
  const [priceInput, setPriceInput] = useState([35000]);
  const [stockInput, setStockInput] = useState([100]);
  const [shelfLifeInput, setShelfLifeInput] = useState([7]);

  // SARIMAX Forecast Data
  const forecastData = {
    chili: [
      { month: 'Jan', actual: 32000, predicted: 31500, upper: 35000, lower: 28000 },
      { month: 'Feb', actual: 35000, predicted: 34800, upper: 38000, lower: 31000 },
      { month: 'Mar', actual: 38000, predicted: 38200, upper: 42000, lower: 34000 },
      { month: 'Apr', actual: 42000, predicted: 41800, upper: 46000, lower: 37000 },
      { month: 'May', actual: 40000, predicted: 40500, upper: 44000, lower: 36000 },
      { month: 'Jun', actual: null, predicted: 39000, upper: 43000, lower: 35000 },
    ],
    tomato: [
      { month: 'Jan', actual: 12000, predicted: 11800, upper: 13500, lower: 10000 },
      { month: 'Feb', actual: 13000, predicted: 13200, upper: 15000, lower: 11000 },
      { month: 'Mar', actual: 14500, predicted: 14300, upper: 16500, lower: 12000 },
      { month: 'Apr', actual: 15000, predicted: 15100, upper: 17500, lower: 12500 },
      { month: 'May', actual: 14000, predicted: 14200, upper: 16500, lower: 11500 },
      { month: 'Jun', actual: null, predicted: 13500, upper: 15500, lower: 11000 },
    ],
    shallot: [
      { month: 'Jan', actual: 28000, predicted: 27500, upper: 31000, lower: 24000 },
      { month: 'Feb', actual: 30000, predicted: 30200, upper: 34000, lower: 26000 },
      { month: 'Mar', actual: 32000, predicted: 31800, upper: 36000, lower: 27000 },
      { month: 'Apr', actual: 33000, predicted: 33200, upper: 37500, lower: 28500 },
      { month: 'May', actual: 31000, predicted: 31500, upper: 35500, lower: 27000 },
      { month: 'Jun', actual: null, predicted: 30000, upper: 34000, lower: 26000 },
    ]
  };

  // Elasticity Data
  const elasticityData = [
    { price: 25000, quantity: 180 },
    { price: 28000, quantity: 165 },
    { price: 30000, quantity: 155 },
    { price: 32000, quantity: 145 },
    { price: 35000, quantity: 130 },
    { price: 38000, quantity: 115 },
    { price: 40000, quantity: 105 },
    { price: 42000, quantity: 95 },
    { price: 45000, quantity: 80 },
  ];

  // Calculate optimal price based on inputs
  const calculateOptimalPrice = () => {
    const basePrice = 35000;
    const stockFactor = (100 - stockInput[0]) / 100 * 5000; // Low stock increases price
    const shelfLifeFactor = (7 - shelfLifeInput[0]) / 7 * 8000; // Low shelf life decreases price
    return Math.round(basePrice + stockFactor - shelfLifeFactor);
  };

  const optimalPrice = calculateOptimalPrice();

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
            The Three-Pillar Analytical Framework
          </h2>
          <p className="font-['Inter'] text-lg text-gray-600">
            Advanced statistical methods for intelligent pricing decisions
          </p>
        </motion.div>

        <div className="space-y-12">
          {/* A) SARIMAX Forecasting */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-8 bg-gradient-to-br from-[#F9F9F9] to-white shadow-xl border-none">
              <div className="mb-6">
                <h3 className="font-['Poppins'] font-semibold text-3xl text-gray-800 mb-2">
                  A) SARIMAX Forecasting Module
                </h3>
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-['Inter'] text-lg text-gray-600">Forecasting Accuracy:</span>
                  <span className="font-['Poppins'] font-semibold text-2xl text-[#4CAF50]">94.2% (MAPE)</span>
                </div>
                
                {/* Commodity Toggle */}
                <div className="flex gap-3">
                  {['chili', 'tomato', 'shallot'].map((commodity) => (
                    <Button
                      key={commodity}
                      onClick={() => setSelectedCommodity(commodity)}
                      variant={selectedCommodity === commodity ? "default" : "outline"}
                      className={selectedCommodity === commodity 
                        ? "bg-[#1B5E20] text-white" 
                        : "border-[#1B5E20] text-[#1B5E20] hover:bg-[#1B5E20] hover:text-white"}
                    >
                      {commodity.charAt(0).toUpperCase() + commodity.slice(1)}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Chart */}
              <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={forecastData[selectedCommodity]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis 
                    dataKey="month" 
                    style={{ fontFamily: 'Inter', fontSize: 12 }}
                  />
                  <YAxis 
                    style={{ fontFamily: 'Inter', fontSize: 12 }}
                    tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      fontFamily: 'Inter', 
                      borderRadius: '8px', 
                      border: 'none', 
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
                    }}
                    formatter={(value) => `IDR ${value.toLocaleString()}`}
                  />
                  <Legend 
                    wrapperStyle={{ fontFamily: 'Inter', fontSize: 14 }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="upper" 
                    stroke="none" 
                    fill="#4CAF50" 
                    fillOpacity={0.1} 
                    name="Upper Bound"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="lower" 
                    stroke="none" 
                    fill="#4CAF50" 
                    fillOpacity={0.1} 
                    name="Lower Bound"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="actual" 
                    stroke="#1B5E20" 
                    strokeWidth={3} 
                    dot={{ r: 5 }}
                    name="Actual Price"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="predicted" 
                    stroke="#FF6B35" 
                    strokeWidth={3} 
                    strokeDasharray="5 5"
                    dot={{ r: 5 }}
                    name="Predicted Price"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>

          {/* B) Demand Elasticity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-8 bg-gradient-to-br from-[#F9F9F9] to-white shadow-xl border-none">
              <div className="mb-6">
                <h3 className="font-['Poppins'] font-semibold text-3xl text-gray-800 mb-2">
                  B) Demand Elasticity Analysis
                </h3>
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-['Inter'] text-lg text-gray-600">Price Elasticity:</span>
                  <span className="font-['Poppins'] font-semibold text-2xl text-[#FF6B35]">-1.4 (Elastic)</span>
                  <span className="font-['Inter'] text-sm text-gray-500">— consumers are price-sensitive</span>
                </div>

                {/* Price Slider */}
                <div className="mb-6 bg-white p-6 rounded-lg border border-gray-200">
                  <label className="font-['Inter'] font-medium text-gray-700 block mb-3">
                    Adjust Price: IDR {priceInput[0].toLocaleString()}/kg
                  </label>
                  <Slider
                    value={priceInput}
                    onValueChange={setPriceInput}
                    min={25000}
                    max={45000}
                    step={1000}
                    className="mb-2"
                  />
                  <div className="flex justify-between text-xs text-gray-500 font-['Inter']">
                    <span>IDR 25,000</span>
                    <span>IDR 45,000</span>
                  </div>
                  <div className="mt-4 p-4 bg-[#4CAF50]/10 rounded-lg">
                    <span className="font-['Inter'] text-sm text-gray-700">Predicted Demand: </span>
                    <span className="font-['Poppins'] font-semibold text-lg text-[#4CAF50]">
                      {Math.round(200 - (priceInput[0] - 25000) / 1000 * 5)} kg/day
                    </span>
                  </div>
                </div>
              </div>

              {/* Chart */}
              <ResponsiveContainer width="100%" height={350}>
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis 
                    dataKey="price" 
                    name="Price"
                    style={{ fontFamily: 'Inter', fontSize: 12 }}
                    tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                  />
                  <YAxis 
                    dataKey="quantity" 
                    name="Quantity"
                    style={{ fontFamily: 'Inter', fontSize: 12 }}
                  />
                  <Tooltip 
                    cursor={{ strokeDasharray: '3 3' }}
                    contentStyle={{ 
                      fontFamily: 'Inter', 
                      borderRadius: '8px', 
                      border: 'none', 
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
                    }}
                    formatter={(value, name) => {
                      if (name === 'Price') return `IDR ${value.toLocaleString()}`;
                      if (name === 'Quantity') return `${value} kg`;
                      return value;
                    }}
                  />
                  <Scatter 
                    name="Price-Demand Relationship" 
                    data={elasticityData} 
                    fill="#FF6B35"
                    line={{ stroke: '#1B5E20', strokeWidth: 2 }}
                  />
                </ScatterChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>

          {/* C) Multi-Objective Optimization */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-8 bg-gradient-to-br from-[#F9F9F9] to-white shadow-xl border-none">
              <div className="mb-6">
                <h3 className="font-['Poppins'] font-semibold text-3xl text-gray-800 mb-4">
                  C) Multi-Objective Optimization Engine
                </h3>
                <p className="font-['Inter'] text-gray-600 mb-6">
                  Real-time calculator balancing revenue maximization and waste minimization
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Inputs */}
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <label className="font-['Inter'] font-medium text-gray-700 block mb-3">
                      Current Stock: {stockInput[0]} kg
                    </label>
                    <Slider
                      value={stockInput}
                      onValueChange={setStockInput}
                      min={10}
                      max={200}
                      step={10}
                      className="mb-2"
                    />
                    <div className="flex justify-between text-xs text-gray-500 font-['Inter']">
                      <span>10 kg</span>
                      <span>200 kg</span>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <label className="font-['Inter'] font-medium text-gray-700 block mb-3">
                      Remaining Shelf-Life: {shelfLifeInput[0]} days
                    </label>
                    <Slider
                      value={shelfLifeInput}
                      onValueChange={setShelfLifeInput}
                      min={1}
                      max={10}
                      step={1}
                      className="mb-2"
                    />
                    <div className="flex justify-between text-xs text-gray-500 font-['Inter']">
                      <span>1 day</span>
                      <span>10 days</span>
                    </div>
                    
                    {/* Countdown Timer Visual */}
                    <div className="mt-4 flex items-center gap-2">
                      {[...Array(10)].map((_, i) => (
                        <div
                          key={i}
                          className="h-3 flex-1 rounded"
                          style={{
                            backgroundColor: i < shelfLifeInput[0] 
                              ? (shelfLifeInput[0] > 5 ? '#4CAF50' : shelfLifeInput[0] > 2 ? '#FF9800' : '#F44336')
                              : '#E5E7EB'
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Output */}
                <div className="bg-gradient-to-br from-[#1B5E20] to-[#4CAF50] text-white p-8 rounded-xl shadow-lg">
                  <div className="text-center">
                    <div className="text-sm font-['Inter'] opacity-90 mb-2">OPTIMAL PRICE</div>
                    <div className="text-6xl font-['Poppins'] font-bold mb-6">
                      IDR {optimalPrice.toLocaleString()}
                    </div>
                    <div className="text-lg font-['Inter'] opacity-90 mb-8">/kg</div>

                    <div className="space-y-3 bg-white/10 p-6 rounded-lg backdrop-blur">
                      <div className="flex justify-between items-center">
                        <span className="font-['Inter']">Expected Revenue:</span>
                        <span className="font-['Poppins'] font-semibold">
                          IDR {(optimalPrice * stockInput[0] * 0.8).toLocaleString('id-ID', { maximumFractionDigits: 0 })}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-['Inter']">Estimated Waste:</span>
                        <span className="font-['Poppins'] font-semibold">
                          {Math.max(5, Math.round((10 - shelfLifeInput[0]) * 2))}%
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-['Inter']">Sell-Through Rate:</span>
                        <span className="font-['Poppins'] font-semibold">
                          {Math.min(95, 70 + shelfLifeInput[0] * 2)}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
