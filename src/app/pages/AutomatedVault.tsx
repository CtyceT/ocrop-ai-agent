import { motion } from "motion/react";
import { FileText, Heart, Download, Upload, Database, ArrowRight, CheckCircle } from "lucide-react";

export function AutomatedVault() {
  return (
    <div className="h-full p-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="inline-block mb-4 px-6 py-2 bg-purple-100 rounded-full">
          <span className="text-purple-800 font-bold text-sm">📝 AI Documentation Center</span>
        </div>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">The Automated Vault</h1>
        <p className="text-gray-600">AI-powered documentation and storytelling</p>
      </motion.div>

      {/* Data Flow Diagram */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600 to-indigo-700 rounded-2xl shadow-lg p-8 mb-8 text-white relative overflow-hidden"
      >
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 text-9xl opacity-10">📋</div>
        <div className="absolute bottom-0 left-0 text-7xl opacity-10">✍️</div>
        
        <h3 className="text-xl font-bold mb-6 relative z-10">Automated Data Integration</h3>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <p className="font-medium">Voice Logs</p>
              <p className="text-sm opacity-90">Daily records</p>
            </div>
          </div>

          <ArrowRight className="w-6 h-6" />

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-lg flex items-center justify-center">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <p className="font-medium">Equipment Logs</p>
              <p className="text-sm opacity-90">Rental history</p>
            </div>
          </div>

          <ArrowRight className="w-6 h-6" />

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-lg flex items-center justify-center">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <p className="font-medium">Weather Data</p>
              <p className="text-sm opacity-90">Environmental logs</p>
            </div>
          </div>

          <ArrowRight className="w-6 h-6" />

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="font-medium">Auto-Generated</p>
              <p className="text-sm opacity-90">Reports & Stories</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Split Screen View */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Government Compliance Preview */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <div className="bg-blue-600 text-white p-6">
            <div className="flex items-center gap-3">
              <FileText className="w-6 h-6" />
              <h2 className="text-xl font-bold">Government Certification Report</h2>
            </div>
          </div>

          <div className="p-6 space-y-4 max-h-[600px] overflow-y-auto">
            <div className="border-b border-gray-200 pb-4">
              <h3 className="font-bold text-gray-800 mb-2">Weekly Production Log</h3>
              <p className="text-sm text-gray-600">Period: Feb 28 - Mar 6, 2026</p>
            </div>

            <div className="space-y-3">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium text-gray-700 mb-2">Input Materials</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>✓ 3 bags organic fertilizer (Certified: USDA-NOP-2024-8472)</li>
                  <li>✓ Neem oil spray application (Non-toxic, Certified)</li>
                  <li>✓ Irrigation: Rainwater + Well water (pH tested: 6.8)</li>
                </ul>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium text-gray-700 mb-2">Field Activities</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>✓ Soil turning in North Field (3/1/2026)</li>
                  <li>✓ Pest monitoring: Cabbage aphids detected, neem oil applied</li>
                  <li>✓ Weather conditions logged: 80% rain probability on 3/7</li>
                </ul>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium text-gray-700 mb-2">Compliance Status</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>✓ No synthetic pesticides used</li>
                  <li>✓ Buffer zones maintained (5m from conventional farms)</li>
                  <li>✓ All equipment sanitized and documented</li>
                </ul>
              </div>

              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm font-medium text-green-800">
                  <CheckCircle className="w-4 h-4 inline mr-2" />
                  All requirements met. Ready for submission.
                </p>
              </div>
            </div>

            <button className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 flex items-center justify-center gap-2">
              <Download className="w-5 h-5" />
              Download Official Report (PDF)
            </button>
          </div>
        </motion.div>

        {/* Marketing Story Preview */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <div className="bg-gradient-to-r from-pink-500 to-rose-600 text-white p-6">
            <div className="flex items-center gap-3">
              <Heart className="w-6 h-6" />
              <h2 className="text-xl font-bold">Customer Story Preview</h2>
            </div>
          </div>

          <div className="p-6 space-y-4 max-h-[600px] overflow-y-auto">
            <div className="border-b border-gray-200 pb-4">
              <h3 className="font-bold text-gray-800 mb-2">Chen's Organic Cabbage Farm</h3>
              <p className="text-sm text-gray-600">Story generated from this week's voice logs</p>
            </div>

            <div className="prose prose-sm max-w-none">
              <h4 className="font-bold text-gray-800 mb-3">Rain or Shine: A Farmer's Dedication</h4>
              
              <p className="text-gray-700 leading-relaxed mb-4">
                Early morning on March 1st, despite the weather forecast predicting heavy rain, 
                Farmer Chen was already in the fields. "The crops don't wait for perfect weather," 
                he says with a gentle smile.
              </p>

              <div className="bg-amber-50 border-l-4 border-amber-500 p-4 my-4">
                <p className="text-sm italic text-amber-900">
                  "Today it rained heavily, but I still checked on the crops. They're like my children - 
                  I need to know they're doing well."
                </p>
                <p className="text-xs text-amber-700 mt-2">- Farmer Chen, Voice Log 3/1/2026</p>
              </div>

              <p className="text-gray-700 leading-relaxed mb-4">
                This week, Chen noticed some aphids on his cabbages. Instead of reaching for 
                chemical pesticides, he carefully applied certified organic neem oil. "It takes 
                more time and attention," he explains, "but I know every cabbage I grow is safe 
                for families to eat."
              </p>

              <div className="grid grid-cols-2 gap-3 my-4">
                <div className="text-center p-3 bg-gray-100 rounded-lg">
                  <p className="text-2xl font-bold text-green-600">8</p>
                  <p className="text-xs text-gray-600">Months into organic transition</p>
                </div>
                <div className="text-center p-3 bg-gray-100 rounded-lg">
                  <p className="text-2xl font-bold text-green-600">100%</p>
                  <p className="text-xs text-gray-600">Chemical-free farming</p>
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed mb-4">
                Chen's commitment to organic farming isn't just about certification - it's about 
                building trust with you, the consumer. Every vegetable has a story of care, 
                dedication, and love for the land.
              </p>

              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm font-medium text-green-800 mb-2">Why Buy Transition-Period Organic?</p>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>✓ Grown with organic methods (just awaiting final certification)</li>
                  <li>✓ Support small farmers during their hardest journey</li>
                  <li>✓ Every purchase helps sustainable agriculture thrive</li>
                </ul>
              </div>
            </div>

            <button className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg font-medium hover:from-pink-600 hover:to-rose-700 flex items-center justify-center gap-2">
              <Upload className="w-5 h-5" />
              Publish to Marketplace
            </button>
          </div>
        </motion.div>
      </div>

      {/* One-Click Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-8 bg-white rounded-2xl shadow-lg p-8"
      >
        <h3 className="text-2xl font-bold text-gray-800 mb-4">One-Click Submission</h3>
        <p className="text-gray-600 mb-6">
          The system has automatically generated both your government compliance report and customer story 
          from your daily activities. Review the documents above and submit with one click.
        </p>

        <div className="flex gap-4">
          <button className="flex-1 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-bold text-lg hover:from-green-700 hover:to-emerald-700 shadow-lg">
            ✓ Approve & Submit Both Documents
          </button>
          <button className="px-8 py-4 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50">
            Edit Before Submitting
          </button>
        </div>

        <p className="text-sm text-gray-500 mt-4 text-center">
          By submitting, you agree to share this data with certification authorities and marketplace buyers
        </p>
      </motion.div>
    </div>
  );
}