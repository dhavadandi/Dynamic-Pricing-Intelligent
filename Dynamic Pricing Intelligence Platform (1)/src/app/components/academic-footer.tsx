import { motion } from 'motion/react';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Mail, ExternalLink, Award, GraduationCap, QrCode } from 'lucide-react';

export function AcademicFooter() {
  return (
    <section className="py-20 px-6 bg-white border-t border-gray-200">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-['Poppins'] font-semibold text-4xl text-[#1B5E20] mb-4">
            Research & Development
          </h2>
          <p className="font-['Inter'] text-lg text-gray-600">
            Academic excellence meets practical innovation
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Primary Researcher */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2"
          >
            <Card className="p-8 bg-gradient-to-br from-[#F9F9F9] to-white shadow-lg border-none h-full">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-[#1B5E20] rounded-full flex items-center justify-center text-white text-2xl font-['Poppins'] font-bold">
                  DP
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-['Poppins'] font-semibold text-2xl text-gray-800">
                      Dhava Putra Dandi
                    </h3>
                    <GraduationCap className="h-5 w-5 text-[#1B5E20]" />
                  </div>
                  <p className="font-['Inter'] text-gray-600 mb-4">
                    Statistics Undergraduate, Universitas Diponegoro
                  </p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm font-['Inter'] text-gray-600">
                      <Mail className="h-4 w-4" />
                      <a href="mailto:research@optifresh.id" className="hover:text-[#1B5E20]">
                        research@optifresh.id
                      </a>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-['Inter'] text-gray-600">
                      <ExternalLink className="h-4 w-4" />
                      <a href="#" className="hover:text-[#1B5E20]">
                        optifresh.research.id
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-[#4CAF50] text-white">
                      <Award className="h-3 w-3 mr-1" />
                      PILMAPRES 2024 Finalist
                    </Badge>
                    <Badge className="bg-[#FF6B35] text-white">
                      <Award className="h-3 w-3 mr-1" />
                      PKM-KC Awardee
                    </Badge>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* QR Code */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="p-6 bg-gradient-to-br from-[#F9F9F9] to-white shadow-lg border-none h-full flex flex-col items-center justify-center">
              <div className="w-32 h-32 bg-gray-200 rounded-lg flex items-center justify-center mb-3">
                <QrCode className="h-20 w-20 text-gray-400" />
              </div>
              <p className="font-['Inter'] text-sm text-gray-600 text-center">
                Scan for full research paper
              </p>
            </Card>
          </motion.div>
        </div>

        {/* Advisors */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="p-6 bg-[#F5F7FA] border-none">
            <h4 className="font-['Poppins'] font-semibold text-lg text-gray-800 mb-4">
              Academic Advisors
            </h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-['Poppins'] font-semibold">
                  DS
                </div>
                <div>
                  <div className="font-['Inter'] font-medium text-gray-800">
                    Dr. [Advisor Name]
                  </div>
                  <div className="font-['Inter'] text-sm text-gray-600">
                    Department of Statistics
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-['Poppins'] font-semibold">
                  AE
                </div>
                <div>
                  <div className="font-['Inter'] font-medium text-gray-800">
                    Prof. [Advisor Name]
                  </div>
                  <div className="font-['Inter'] text-sm text-gray-600">
                    Agricultural Economics
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Data Citation */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-blue-50 rounded-full border border-blue-200">
            <span className="text-2xl">📊</span>
            <span className="font-['Inter'] text-sm text-blue-900">
              Data sourced from BPS 2024, Kementan 2024, BMKG 2024
            </span>
          </div>
        </motion.div>

        {/* Award Space */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12"
        >
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
            <Award className="h-12 w-12 mx-auto text-gray-400 mb-3" />
            <p className="font-['Inter'] text-gray-500">
              Competition Award Space
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
