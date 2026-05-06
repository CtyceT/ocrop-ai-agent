import { useState, useEffect } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { 
  Mic, 
  LayoutDashboard, 
  Wrench, 
  FileText, 
  Lightbulb,
  Headset,
  Bot,
  X,
  Send,
  MessageSquare,
  Network
} from "lucide-react";

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<{role: string, text: string}[]>([]);

  useEffect(() => {
    setMessages([
      { 
        role: "ai", 
        text: "您好！我是您的 OCrop 農業決策大腦 (Powered by 精誠 EAP)。遇到氣候異常或想評估種植風險嗎？隨時問我！" 
      }
    ]);
  }, []);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    setMessages(prev => [...prev, { role: "user", text: inputValue }]);
    setInputValue("");
    
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: "ai", 
        text: "了解。我正在透過 Hybrid RAG 檢索最新的氣象 API 與農情統計數據，請稍候..." 
      }]);
    }, 1000);
  };

  // 全中文專業選單
  const navItems = [
    { path: "/dashboard", icon: LayoutDashboard, label: "風險決策儀表板" },
    { path: "/farmer", icon: Mic, label: "AI 智慧助理" },
    { path: "/equipment", icon: Wrench, label: "感測器與設備" },
    { path: "/vault", icon: FileText, label: "農業數據金庫" },
    { path: "/tips", icon: Lightbulb, label: "在地農務社群" },
  ];

  const sidebarBg = "from-slate-900 to-slate-800";
  const activeBg = "bg-emerald-500/20 text-emerald-400 border-emerald-500/50";
  const hoverBg = "hover:bg-slate-700/50 hover:text-emerald-300";
  const mainBg = "from-slate-50 via-slate-100 to-slate-50";

  return (
    <div className={`flex flex-col md:flex-row h-screen bg-gradient-to-br ${mainBg} relative overflow-hidden`}>
      
      {/* 📱 手機版上方導覽列 */}
      <div className={`md:hidden flex items-center justify-between p-4 bg-gradient-to-r ${sidebarBg} text-white shadow-md z-30 shrink-0`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/10 rounded-lg p-1 flex items-center justify-center border border-white/20">
             {/* 🚨 換成真的 Logo */}
             <img src="/logo.png" alt="OCrop Logo" className="w-full h-full object-contain" />
          </div>
          <h1 className="font-bold text-xl tracking-wide text-emerald-500">OCrop AI</h1>
        </div>
      </div>

      {/* 懸浮 AI 助理 Widget */}
      <div className="fixed bottom-24 md:bottom-6 right-4 md:right-6 z-50 flex flex-col items-end">
        <AnimatePresence>
          {isChatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="mb-4 w-[calc(100vw-2rem)] sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[400px] max-w-[400px]"
            >
              <div className="p-4 text-white flex justify-between items-center bg-gradient-to-r from-slate-800 to-slate-900 border-b border-emerald-500/30">
                <div className="flex items-center gap-2">
                  <Bot className="w-5 h-5 text-emerald-400" />
                  <span className="font-bold text-emerald-50">快速協助</span>
                </div>
                <button onClick={() => setIsChatOpen(false)} className="hover:bg-white/20 p-1 rounded-md transition text-slate-300">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
                {messages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] p-3 rounded-2xl text-sm shadow-sm ${
                      msg.role === 'user' 
                        ? "bg-emerald-600 text-white rounded-tr-sm"
                        : "bg-white text-slate-700 border border-slate-200 rounded-tl-sm"
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="輸入問題或快速指令..."
                  className="flex-1 bg-slate-100 text-sm rounded-full px-4 py-2 outline-none focus:ring-2 focus:ring-emerald-500 transition"
                />
                <button 
                  onClick={handleSendMessage}
                  className="p-2 rounded-full text-white shadow-md transition bg-emerald-600 hover:bg-emerald-700"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-white border-2 border-slate-700 bg-gradient-to-br from-emerald-500 to-teal-600 shadow-emerald-500/30"
        >
          {isChatOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        </motion.button>
      </div>

      {/* 💻 電腦版左側導覽列 */}
      <nav className={`hidden md:flex w-64 bg-gradient-to-b ${sidebarBg} shadow-2xl flex-col relative overflow-hidden shrink-0 z-30`}>
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-500 rounded-full blur-3xl -translate-x-10 -translate-y-10"></div>
        </div>
        
        <div className="relative z-10 p-6 border-b border-white/10">
          <div className="flex items-center gap-3 mb-2 cursor-pointer" onClick={() => navigate("/")}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-slate-800 border border-emerald-500/30 shadow-inner p-1.5">
              {/* 🚨 換成真的 Logo */}
              <img src="/logo.png" alt="OCrop Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="font-black text-xl text-white tracking-wide">
                OCrop <span className="text-emerald-500">AI</span>
              </h1>
            </div>
          </div>
          <p className="text-xs text-slate-400 font-medium ml-1">
            企業級農業決策平台
          </p>
        </div>
        
        <div className="relative z-10 flex-1 py-6 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-6 py-4 transition-all border-l-4 ${
                  isActive
                    ? `${activeBg}`
                    : `border-transparent text-slate-400 ${hoverBg}`
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-emerald-400' : ''}`} />
                <span className="font-bold text-sm tracking-wide">{item.label}</span>
              </Link>
            );
          })}
        </div>

        <div className="relative z-10 p-5 border-t border-white/10 bg-slate-900/50">
          <button className="w-full flex items-center justify-center gap-2 py-2.5 mb-4 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors text-sm font-bold border border-slate-700 shadow-sm cursor-pointer">
            <Headset className="w-4 h-4 text-emerald-500" />
            精誠 EAP 技術支援
          </button>

          <div className="text-sm p-3 bg-slate-800/50 rounded-xl border border-slate-700/50">
            <p className="font-black text-emerald-400 flex items-center gap-2 mb-1">
              <Bot className="w-4 h-4" /> 系統管理員
            </p>
            <p className="text-xs text-slate-400 mt-1">ID: #SYS-8891</p>
            <p className="text-[10px] text-slate-500 mt-1 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              GraphRAG 節點：連線中
            </p>
          </div>
        </div>
      </nav>

      {/* 📄 主要內容區 */}
      <main className="flex-1 overflow-y-auto pb-24 md:pb-0 h-full w-full relative">
        <Outlet />
      </main>

      {/* 📱 手機版下方導覽列 */}
      <nav className={`md:hidden fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 flex items-center justify-around pb-4 pt-2 px-2 shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.3)] z-40 text-slate-400`}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link key={item.path} to={item.path} className={`flex flex-col items-center p-2 min-w-[60px] transition-all ${isActive ? 'text-emerald-400' : 'text-slate-500'}`}>
              <div className={`p-1.5 rounded-xl mb-1 ${isActive ? 'bg-emerald-500/20 border border-emerald-500/30' : 'bg-transparent'}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold">{item.label}</span>
            </Link> 
          );
        })}
      </nav>
    </div>
  );
}