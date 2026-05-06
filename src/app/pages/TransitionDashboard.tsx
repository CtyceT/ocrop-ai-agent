import { motion } from "motion/react";
import { Cloud, TrendingUp, Cpu, Sprout, Users, MessageSquare, ArrowRight, MapPin, Droplets, AlertTriangle, CalendarDays, Leaf, Award, Network } from "lucide-react";
import { Link } from "react-router";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from "recharts";

// 市場比價數據
const marketData = [
  { crop: "高麗菜 (kg)", direct: 45, middleman: 12 },
  { crop: "番茄 (kg)", direct: 60, middleman: 20 },
  { crop: "甜椒 (kg)", direct: 52, middleman: 18 },
];

export function TransitionDashboard() {
  const daysOnPlatform = 385; 
  const isOverYear = daysOnPlatform > 365;

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">農務智慧戰情室</h1>
        <p className="text-gray-600">整合 IoT 感測數據、AI 決策洞察與即時市場趨勢。</p>
      </motion.div>

      {/* 🚨 市場崩盤預警 */}
      <motion.div
        animate={{ scale: [1, 1.01, 1] }} 
        transition={{ duration: 3, repeat: Infinity }}
        className="bg-gradient-to-r from-rose-600 to-red-800 rounded-xl shadow-lg p-5 text-white border border-red-500 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-5">
          <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6 text-white" />
          </div>
          
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <span className="bg-white text-red-700 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider">
                高風險預警
              </span>
              <span className="text-red-100 text-xs flex items-center gap-1">
                <Network className="w-3 h-3" /> GraphRAG 關聯預測
              </span>
            </div>
            <h3 className="text-xl font-bold mb-1">高麗菜供過於求預警 (2026年12月)</h3>
            <div className="flex flex-wrap gap-4 text-red-50 text-xs">
              <span className="flex items-center gap-1">📈 幼苗銷量暴增 +40% (10月數據)</span>
              <span className="flex items-center gap-1">📉 預期跌價幅度：60%</span>
            </div>
          </div>

          <div className="bg-black/30 rounded-xl p-3 shrink-0 md:w-72 border border-red-400/50 backdrop-blur-sm">
            <p className="font-bold text-xs mb-2 text-red-100">AI 避險建議：</p>
            <ul className="space-y-2 text-xs">
              <li className="flex items-start gap-2">
                <span className="bg-green-500/20 text-green-300 p-1 rounded">✓</span> 
                <span>改種 <strong>青花菜</strong> (目前市場缺口達 15%，預期價格穩定)</span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 天數統計 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.15 }} 
          className={`rounded-xl shadow-sm p-4 border flex items-center gap-3 transition-all ${
            isOverYear 
              ? "bg-gradient-to-r from-amber-50 to-yellow-100 border-yellow-300 shadow-yellow-100/50" 
              : "bg-white border-slate-200"
          }`}
        >
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-inner ${
            isOverYear ? "bg-gradient-to-br from-yellow-400 to-amber-500" : "bg-sky-100"
          }`}>
            {isOverYear ? <Award className="w-6 h-6 text-white" /> : <CalendarDays className="w-6 h-6 text-sky-600" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className={`text-xs font-bold uppercase tracking-wider ${isOverYear ? "text-amber-800" : "text-slate-500"}`}>
                平台使用天數
              </p>
              {isOverYear && <span className="text-[10px] bg-yellow-400 text-yellow-900 px-1.5 py-0.5 rounded font-bold">資深用戶</span>}
            </div>
            <div className="flex items-baseline gap-1 mt-0.5">
              <h4 className={`text-2xl font-black ${isOverYear ? "text-amber-900" : "text-slate-800"}`}>
                {daysOnPlatform}
              </h4>
              <span className={`text-sm font-medium ${isOverYear ? "text-amber-700" : "text-slate-500"}`}>天</span>
            </div>
          </div>
        </motion.div>

        {/* 有機純度 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-xl shadow-sm p-4 border border-slate-200 flex items-center gap-3">
          <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center shrink-0">
            <Leaf className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-0.5">有機合規純度</p>
            <div className="flex items-baseline gap-1">
              <h4 className="text-2xl font-black text-slate-800">92</h4>
              <span className="text-sm font-medium text-slate-500">%</span>
            </div>
            <p className="text-[10px] text-emerald-600 font-bold mt-0.5">已達第二階段驗證標準</p>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* IoT 感測數據卡片 */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} className="bg-white rounded-xl shadow-md p-5 border-t-4 border-blue-500">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2"><Cpu className="text-blue-500 w-5 h-5" /> 田間感測器</h2>
            <span className="text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded-full font-bold">連線中</span>
          </div>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1"><span className="text-gray-600">土壤濕度</span><span className="font-bold text-blue-600">42% (極佳)</span></div>
              <div className="w-full bg-gray-100 rounded-full h-1.5"><div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '42%' }}></div></div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1"><span className="text-gray-600">氮肥濃度</span><span className="font-bold text-amber-600">偏低</span></div>
              <div className="w-full bg-gray-100 rounded-full h-1.5"><div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '25%' }}></div></div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1"><span className="text-gray-600">葉片濕度</span><span className="font-bold text-green-600">乾燥</span></div>
              <div className="w-full bg-gray-100 rounded-full h-1.5"><div className="bg-green-500 h-1.5 rounded-full" style={{ width: '10%' }}></div></div>
            </div>
          </div>
        </motion.div>

        {/* AI 助理 & 老農智慧 */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} className="lg:col-span-2 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl shadow-md p-5 border border-green-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10"><Sprout className="w-20 h-20" /></div>
          <h2 className="text-lg font-bold text-green-900 mb-3 flex items-center gap-2"><MessageSquare className="text-green-600 w-5 h-5" /> AI 行動建議</h2>
          
          <div className="space-y-3 relative z-10">
            <div className="bg-white/80 backdrop-blur rounded-lg p-3 border-l-4 border-green-500 shadow-sm">
              <p className="font-bold text-gray-800 text-sm mb-1">⚠️ 偵測到氮肥濃度下降</p>
              <p className="text-xs text-gray-700 mb-2">感測器顯示北區田地氮肥偏低。明日有 80% 降雨機率。</p>
              <p className="text-xs text-green-700 font-medium bg-green-100/50 inline-block px-2 py-1 rounded">建議行動：今日施加有機堆肥，明日降雨將有助於根部吸收。</p>
            </div>

            <div className="bg-amber-100/80 backdrop-blur rounded-lg p-3 border-l-4 border-amber-500 shadow-sm flex items-start justify-between">
              <div>
                <p className="font-bold text-amber-900 text-sm mb-1 flex items-center gap-1.5">👨‍🌾 老農經驗與 AI 預測吻合！</p>
                <p className="text-xs text-amber-800 italic">「東邊山頭烏雲密布，中午前必有雨。現在撒肥料，雨水剛好帶到根部！」</p>
              </div>
              <Link to="/tips" className="shrink-0 ml-3 px-3 py-1.5 bg-amber-500 text-white text-xs font-bold rounded shadow hover:bg-amber-600 transition flex items-center gap-1">
                社群分享 <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* 市場比價走勢 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-white rounded-xl shadow-md p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2"><TrendingUp className="text-purple-600 w-5 h-5" /> 市場價格趨勢</h2>
            <span className="text-[10px] bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-bold">即時更新</span>
          </div>
          
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={marketData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                <XAxis dataKey="crop" tick={{fontSize: 10}} />
                <YAxis tick={{fontSize: 10}} tickFormatter={(value: any) => `NT$${value}`} />
                <RechartsTooltip cursor={{fill: 'transparent'}} contentStyle={{fontSize: '12px', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Legend wrapperStyle={{fontSize: '10px'}} />
                <Bar dataKey="direct" name="平台直銷價" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="middleman" name="盤商收購價" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <div className="space-y-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl shadow-md p-5 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Cloud className="w-8 h-8 text-blue-200" />
                <div>
                  <h3 className="text-2xl font-bold">23°C</h3>
                  <p className="text-blue-100 text-xs mt-0.5">明日降雨機率：80%</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-sm">宜蘭縣</p>
                <p className="text-[10px] text-blue-200 mt-0.5">本地測站</p>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="bg-white rounded-xl shadow-md p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-gray-800 flex items-center gap-2"><MapPin className="text-orange-500 w-4 h-4" /> 在地社群雷達</h2>
              <span className="text-[10px] text-gray-500">範圍：方圓 5 公里</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-2.5 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="bg-orange-100 p-1.5 rounded-full"><Users className="w-4 h-4 text-orange-600" /></div>
                  <div>
                    <p className="font-bold text-gray-800 text-xs">12 座農場轉型中</p>
                  </div>
                </div>
              </div>
              
              <div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-[10px] font-bold rounded-full">🥬 高麗菜 (6)</span>
                  <span className="px-2 py-1 bg-red-100 text-red-800 text-[10px] font-bold rounded-full">🍅 番茄 (4)</span>
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-[10px] font-bold rounded-full">🌽 玉米 (2)</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}