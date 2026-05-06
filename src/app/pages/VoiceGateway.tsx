import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mic, Send, Bot, User, Network, FileSearch, Camera, Image as ImageIcon, History, ScanSearch, CheckCircle2, MessageSquare } from "lucide-react";

export function VoiceGateway() {
  const [activeTab, setActiveTab] = useState<"chat" | "memory">("chat");
  const [isProcessing, setIsProcessing] = useState(false);
  const [inputText, setInputText] = useState("");
  const [chatHistory, setChatHistory] = useState([
    {
      id: "1",
      role: "ai",
      type: "text",
      text: "您好！我是 OCrop 農業決策助理。您可以用語音發問、輸入文字，或點擊「相機」上傳作物異常照片，我會為您進行病蟲害初步辨識。",
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  // Demo 情境 1：模擬上傳植物照片 (影像辨識)
  const handleSimulateImageUpload = () => {
    if (isProcessing) return;
    setIsProcessing(true);
    
    // 1. 使用者上傳照片
    setChatHistory(prev => [...prev, {
      id: Date.now().toString(),
      role: "user",
      type: "image",
      text: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=500&q=80", // 假裝是一張黃葉子的番茄照片
    }]);

    // 2. 模擬 AI 處理中
    setTimeout(() => {
      setChatHistory(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: "ai",
        type: "processing_image",
        text: ""
      }]);

      // 3. 回傳辨識結果
      setTimeout(() => {
        setChatHistory(prev => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            id: (Date.now() + 2).toString(),
            role: "ai",
            type: "text",
            text: "🔍 **影像辨識完成 (信心分數：92%)**\n\n發現番茄葉片呈現邊緣發黃、捲曲的症狀。根據防檢署資料庫，這極可能是 **「番茄黃化捲葉病毒病 (TYLCV)」** 或 **「缺鎂」** 所引起。\n\n💡 **建議處置方式：**\n1. 檢查葉背是否有銀葉粉蝨（此為主要傳染媒介）。\n2. 若發現粉蝨，請立即使用苦楝油或合規藥劑噴灑葉背。\n3. 若無害蟲，建議補充含鎂水溶性肥料。\n\n*※ 此為初步影像輔助判斷，若大面積發生請通報地區農會進一步確認。*"
          };
          return updated;
        });
        setIsProcessing(false);
      }, 3000);
    }, 500);
  };

  // Demo 情境 2：農業問答與風險預測
  const handleSimulateTextChat = () => {
    if (isProcessing) return;
    setIsProcessing(true);
    
    setChatHistory(prev => [...prev, {
      id: Date.now().toString(),
      role: "user",
      type: "text",
      text: "阿呆，那如果我這批番茄趕緊採收完，下個月初改種高麗菜好嗎？"
    }]);

    setTimeout(() => {
      setChatHistory(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: "ai",
        type: "processing_text",
        text: ""
      }]);

      setTimeout(() => {
        setChatHistory(prev => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            id: (Date.now() + 2).toString(),
            role: "ai",
            type: "text",
            text: "⚠️ **【高風險警告：產銷失衡預測】**\n\n陳大哥，經過 GraphRAG 關聯分析，**強烈建議您下個月先不要種植高麗菜**。\n\n📊 **分析依據：**\n根據農業部最新數據，本月全台高麗菜苗銷售量已暴增 40%。若以生長週期 65 天推算，您採收時將碰上市場嚴重供過於求，預期批發價將下跌 50% 以上。\n\n💡 **替代方案建議：**\n為降低風險，根據目前宜蘭的微氣候與市場缺口，建議您可以改種「青花菜」，預期兩個月後的市場收購價較為穩定。"
          };
          return updated;
        });
        setIsProcessing(false);
      }, 2500);
    }, 500);
  };

  return (
    <div className="h-full max-w-5xl mx-auto flex flex-col bg-slate-50">
      
      {/* Header & Tabs */}
      <div className="bg-white px-8 py-4 border-b border-slate-200 shrink-0">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Bot className="w-6 h-6 text-emerald-600" /> OCrop 農業決策大腦
          </h1>
          <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
            <Network className="w-3 h-3 text-blue-500" /> Hybrid RAG Ready
          </p>
        </div>
        
        {/* 頁籤切換 */}
        <div className="flex gap-4 border-b border-slate-100">
          <button 
            onClick={() => setActiveTab("chat")}
            className={`pb-2 text-sm font-bold flex items-center gap-2 transition-colors ${activeTab === "chat" ? "border-b-2 border-emerald-500 text-emerald-600" : "text-slate-400 hover:text-slate-600"}`}
          >
            <MessageSquare className="w-4 h-4" /> 智慧問答與辨識
          </button>
          <button 
            onClick={() => setActiveTab("memory")}
            className={`pb-2 text-sm font-bold flex items-center gap-2 transition-colors ${activeTab === "memory" ? "border-b-2 border-emerald-500 text-emerald-600" : "text-slate-400 hover:text-slate-600"}`}
          >
            <History className="w-4 h-4" /> 專屬作物記憶
          </button>
        </div>
      </div>

      {/* 內容區塊 */}
      {activeTab === "chat" ? (
        <>
          {/* Chat Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <AnimatePresence>
              {chatHistory.map((msg) => (
                <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`flex gap-3 max-w-[85%] ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                    
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm ${msg.role === "user" ? "bg-slate-800 text-white" : "bg-emerald-100 text-emerald-600"}`}>
                      {msg.role === "user" ? <User className="w-5 h-5" /> : <Bot className="w-6 h-6" />}
                    </div>

                    <div className={`p-4 rounded-2xl shadow-sm ${msg.role === "user" ? "bg-slate-800 text-white rounded-tr-none" : "bg-white border border-slate-200 text-slate-700 rounded-tl-none"}`}>
                      
                      {/* 渲染圖片 */}
                      {msg.type === "image" && (
                        <div className="rounded-xl overflow-hidden mb-2 border border-slate-600">
                          <img src={msg.text} alt="Uploaded crop" className="w-48 h-48 object-cover" />
                        </div>
                      )}

                      {/* 渲染 AI 影像處理中動畫 */}
                      {msg.type === "processing_image" && (
                        <div className="space-y-3 w-64">
                          <div className="flex items-center gap-2 text-sm text-emerald-600 font-medium animate-pulse">
                            <ScanSearch className="w-4 h-4" /> 電腦視覺：特徵萃取中...
                          </div>
                          <div className="flex items-center gap-2 text-sm text-blue-600 font-medium animate-pulse delay-100">
                            <FileSearch className="w-4 h-4" /> VectorRAG：比對防檢署圖鑑...
                          </div>
                        </div>
                      )}

                      {/* 渲染 AI 文字處理中動畫 */}
                      {msg.type === "processing_text" && (
                        <div className="space-y-3 w-64">
                          <div className="flex items-center gap-2 text-sm text-blue-600 font-medium animate-pulse">
                            <Database className="w-4 h-4" /> 取得農業部即時農情統計...
                          </div>
                          <div className="flex items-center gap-2 text-sm text-orange-600 font-medium animate-pulse delay-100">
                            <Network className="w-4 h-4" /> GraphRAG：推算產銷因果關聯...
                          </div>
                        </div>
                      )}

                      {/* 渲染一般文字 */}
                      {msg.type === "text" && (
                        <div className="whitespace-pre-wrap leading-relaxed text-[15px]">
                          {msg.text.includes("【高風險警告") ? (
                            <>
                              <div className="bg-red-50 text-red-700 border border-red-200 p-3 rounded-xl mb-3 flex items-start gap-2 shadow-sm">
                                <span className="text-xl">🚨</span>
                                <span className="font-bold text-sm">系統偵測到潛在的財務損失風險！</span>
                              </div>
                              {msg.text.replace("⚠️ **【高風險警告：產銷失衡預測】**\n\n", "")}
                            </>
                          ) : (
                            msg.text
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-6 bg-white border-t border-slate-200 shrink-0">
            <div className="max-w-4xl mx-auto flex items-end gap-3">
              
              {/* 隱藏的檔案上傳 Input */}
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" />
              
              {/* 上傳照片按鈕 */}
              <motion.button 
                onClick={handleSimulateImageUpload}
                disabled={isProcessing}
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }} 
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-500 transition-colors"
              >
                <Camera className="w-5 h-5" />
              </motion.button>

              {/* 語音按鈕 */}
              <motion.button
                onClick={handleSimulateTextChat}
                disabled={isProcessing}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-md transition-colors ${
                  isProcessing ? "bg-slate-400" : "bg-emerald-600 hover:bg-emerald-500"
                }`}
              >
                <Mic className="w-5 h-5 text-white" />
              </motion.button>

              {/* 文字輸入框 */}
              <div className="flex-1 relative">
                <textarea
                  readOnly
                  placeholder="點擊 📷 上傳病蟲害照片，或點擊 🎤 詢問種植建議..."
                  className="w-full bg-slate-100 border border-slate-200 rounded-xl py-3.5 pl-4 pr-12 resize-none h-12 outline-none text-sm text-slate-700"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-600 transition-colors">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </>
      ) : (
        /* 個人化記憶頁籤 (Demo 情境 3) */
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <History className="text-emerald-600" /> 個人化農業記憶
            </h2>
            
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">基本設定</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-xs text-slate-500 mb-1">農場位置</p>
                  <p className="font-bold text-slate-800">宜蘭縣 (氣候區：東北部)</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-xs text-slate-500 mb-1">主要種植偏好</p>
                  <p className="font-bold text-slate-800">短期葉菜類、茄果類</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">系統記憶摘要</h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <div>
                    <p className="font-bold text-slate-700 text-sm">當前作物狀態</p>
                    <p className="text-slate-500 text-xs mt-1">目前種植「牛番茄」，處於結果期。系統已將宜蘭地區未來一週的降雨機率納入水損風險監控。</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <div>
                    <p className="font-bold text-slate-700 text-sm">歷史病蟲害紀錄</p>
                    <p className="text-slate-500 text-xs mt-1">2026/04 曾發生「銀葉粉蝨」危害。系統已調高未來氣候乾燥時的粉蝨預警權重。</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
// 為了避免缺少 Icon 報錯，我們在最下面補一個假的 Database icon component (因為 lucide 可能沒匯入)
function Database(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>
}