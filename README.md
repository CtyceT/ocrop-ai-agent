# OCrop AI - 智慧農業決策大腦

> 2026 精誠資訊 AI Ready Data 圖數據創意競賽 —— 初賽提案展示專案

OCrop AI 是一個專為「農作物種植者」打造的 B2B AI 決策支援平台 (AI SaaS)。
我們將傳統分散的氣象觀測、農產品交易行情與防檢署病蟲害手冊，透過精誠資訊的 Gemini Data EAP (Enterprise AI Platform) 進行深度整合。利用 Hybrid RAG (VectorRAG + GraphRAG) 技術，將冰冷的數據轉化為具備「預測能力」與「個人化記憶」的專屬農業特助，協助農夫大幅降低農損、避開價格崩盤風險。

---

## 核心痛點與解決方案

台灣農業長期面臨「看天吃飯」與「產銷失衡」的困境，OCrop AI 致力於解決以下三大痛點：

1. 資訊破碎化與決策延遲： 農民需跨越多個平台查詢天氣與市場行情。本系統提供「一站式戰情儀表板」，整合跨域數據。
2. 缺乏產銷風險預警： 菜金菜土頻傳。我們利用 GraphRAG 關聯推理，從當前苗種銷量推算未來 65 天後的市場供需，主動發出高風險警告並給予替代種植建議。
3. 病蟲害誤判率高： 傳統依賴經驗傳承。系統內建 VectorRAG 影像輔助辨識，串接防檢署圖鑑，提供精準的無毒/合規用藥建議。

---

## 系統核心功能 (Demo Features)

本 Repository 為初賽階段之 前端 UI/UX 互動原型 (Mockup)，重點展示使用者將如何與未來的 AI Agent 進行互動：

* Risk Dashboard (風險決策儀表板)：
  整合即時 IoT 田間感測數據、農產品批發市場比價走勢，並模擬突發的極端氣候與市場崩盤警告。
* AI Chat Agent (智慧語音助理)：
  結合自然語言對話與影像辨識。使用者可透過語音詢問種植建議，或上傳異常葉片照片，AI 將模擬 Hybrid RAG 的檢索過程並給出專業處置。
* Personalized Memory (專屬作物記憶)：
  系統會記錄使用者的農場位置、主要作物與歷史病患紀錄，使 AI 的回答隨時間推進越來越精準且個人化。

---

## 技術架構 (System Architecture)

* 前端介面 (Frontend): React, Vite, Tailwind CSS, Framer Motion, Recharts, Lucide React.
* 後端與 AI 引擎 (Backend & AI Engine - 決賽階段實作): 
  * 預計全面部署於 Systex Gemini Data EAP。
  * VectorRAG： 處理非結構化之《有機農業病蟲害防治手冊》PDF。
  * GraphRAG： 處理結構化之「氣象署 API」、「農產品交易行情 CSV」與「模擬 IoT 數據」。

---

## 如何在本地端運行 (Local Setup)

請依照以下步驟在本地啟動開發伺服器：

步驟 1. 複製專案
git clone https://github.com/你的帳號/ocrop-ai-agent.git
cd ocrop-ai-agent

步驟 2. 安裝依賴套件
npm install

步驟 3. 啟動本地開發伺服器
npm run dev

步驟 4. 打開瀏覽器並前往 http://localhost:5173 即可檢視畫面。

---
Disclaimer: The data shown in this frontend mockup (including sensor readings and market prices) are simulated for demonstration purposes during the preliminary round of the competition.