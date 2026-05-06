import { motion } from "motion/react";
import { Lightbulb, Users, Heart, MessageSquare, Quote } from "lucide-react";

export function LocalTips() {
  return (
    <div className="p-8 max-w-7xl mx-auto h-full overflow-y-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
        <div className="inline-block mb-4 px-6 py-2 bg-orange-100 rounded-full">
          <span className="text-orange-800 font-bold text-sm">💡 Community Wisdom</span>
        </div>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Local Farming Tips & Stories</h1>
        <p className="text-gray-600">Preserving elder knowledge and sharing our organic journeys.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Elder Wisdom Cards */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-4">
            <Lightbulb className="text-amber-500" /> Traditional Wisdom meets Tech
          </h2>

          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="bg-amber-50 rounded-2xl p-6 border border-amber-200 shadow-sm relative overflow-hidden">
            <Quote className="absolute top-4 right-4 text-amber-200 w-16 h-16" />
            <h3 className="text-xl font-bold text-amber-900 mb-2">Uncle Lin's Natural Pest Repellent</h3>
            <p className="text-amber-800/80 text-sm mb-4">Posted by: Lin Family Farm • 2 days ago</p>
            <p className="text-gray-700 leading-relaxed relative z-10">
              "Before we had these fancy AI cameras, my grandfather taught me to plant marigolds (萬壽菊) around the borders of the cabbage fields. The scent naturally repels nematodes and whiteflies. Now, I use the drone camera to monitor the field, but the marigolds are still my first line of defense!"
            </p>
            <div className="mt-4 flex gap-4 text-sm text-amber-700 font-medium">
              <span className="flex items-center gap-1 cursor-pointer hover:text-amber-900"><Heart className="w-4 h-4" /> 128 Likes</span>
              <span className="flex items-center gap-1 cursor-pointer hover:text-amber-900"><MessageSquare className="w-4 h-4" /> 14 Comments</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="bg-emerald-50 rounded-2xl p-6 border border-emerald-200 shadow-sm relative overflow-hidden">
            <Quote className="absolute top-4 right-4 text-emerald-200 w-16 h-16" />
            <h3 className="text-xl font-bold text-emerald-900 mb-2">Timing the Rain for Fertilizer</h3>
            <p className="text-emerald-800/80 text-sm mb-4">Posted by: Elder Chen • 1 week ago</p>
            <p className="text-gray-700 leading-relaxed relative z-10">
              "Don't just look at the app's rain probability. Look at the clouds over the eastern mountains. If they are dark before noon, apply your organic compost immediately. The afternoon shower will wash the nutrients right to the roots without washing them away. The soil moisture sensor proves this old trick actually works!"
            </p>
            <div className="mt-4 flex gap-4 text-sm text-emerald-700 font-medium">
              <span className="flex items-center gap-1 cursor-pointer hover:text-emerald-900"><Heart className="w-4 h-4" /> 95 Likes</span>
              <span className="flex items-center gap-1 cursor-pointer hover:text-emerald-900"><MessageSquare className="w-4 h-4" /> 8 Comments</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Community & Share */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Users className="text-blue-500" /> Share Your Story
            </h3>
            <p className="text-sm text-gray-600 mb-4">Your experiences help other farmers survive the organic transition period.</p>
            <textarea 
              className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-green-500 outline-none resize-none h-32 mb-3"
              placeholder="Record a voice memo or type your farming tip here..."
            ></textarea>
            <button className="w-full bg-green-600 text-white rounded-lg py-2 font-medium hover:bg-green-700 transition-colors">
              Publish to Community
            </button>
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 shadow-lg text-white">
            <h3 className="text-lg font-bold mb-2">Weekly Spotlight</h3>
            <p className="text-sm text-slate-300 mb-4">How the 'Sifan Natural Farm' uses IoT to empower disabled farmers.</p>
            <div className="h-32 bg-slate-700 rounded-lg flex items-center justify-center mb-4 overflow-hidden relative group cursor-pointer">
              <img src="https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?w=800&q=80" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" alt="Sifan Farm" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 bg-white/30 backdrop-blur rounded-full flex items-center justify-center">▶</div>
              </div>
            </div>
            <button className="text-sm text-green-400 font-medium hover:text-green-300">Watch Documentary →</button>
          </div>
        </div>
      </div>
    </div>
  );
}