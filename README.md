# 生活紀錄app｜習慣打卡・閱讀書架・影視收藏・Podcast・英語學習・美感觀察 Web App

專為個人日常成長與生活紀錄打造的手機優先（Mobile-First）Web App，整合 **每週習慣打卡追蹤**、**閱讀書架、專注計時與閱讀獎賞**、**電影／影集觀影紀錄**、**Podcast 每日收聽紀錄**、**英語外電朗讀與生詞庫**、**美感作品與視覺觀察** 以及 **Google Sheets 雲端跨裝置同步**，並完整支援 **PWA 加入手機主畫面**。

---

## 📱 手機體驗與 PWA 特色

- **全新 App 名稱與圖示**：統一命名為 **「生活紀錄app」**，採用清透湖水藍漸層搭配記事本與雙色嫩芽的新版圖示（完整提供 `icon.svg`、`apple-touch-icon.png`、`icon-192.png`、`icon-512.png`）。
- **防手機操作意外放大優化**：
  - 針對 iPhone Safari 與「加入主畫面」PWA 情境，手機／平板所有可輸入欄位（文字、搜尋、數字、日期、`textarea`、`select`）實際計算字級皆確保 **≥ 16px**，輸入時與鍵盤收起後不自動放大。
  - 全站互動元件啟用 `touch-action: manipulation` 與 `overflow-x: clip` 保護，消除快速點按雙擊放大與小螢幕水平溢出，同時完整保留單指捲動、書架橫滑、長按選字與雙指手動縮放。
  - 所有表單彈窗皆支援 `100dvh` 動態高度捲動，鍵盤彈出時仍可順利捲動與點按儲存／取消。
- **iPhone 更新主畫面圖示提示**：若手機桌面已有舊版捷徑，部署新版後請先刪除舊捷徑，再以 Safari 開啟網站並重新「加入主畫面」，即可顯示新版 Logo 與「生活紀錄app」名稱。

---

## 🔒 資安與隱私保護確認（上傳 GitHub 絕不外洩個人金鑰）

- **原始碼與打包檔 100% 不含個人私密金鑰**：本專案內的所有原始碼（`src/`）、後端腳本（`apps-script/Code.gs`）與打包檔案（`dist/` 及 `github-pages-直接上傳版`）**皆沒有寫死任何個人的 API Key、Token、通行碼或真實的 `Apps Script Web App URL`**，可安心上傳至公開的 GitHub Repository。
- **金鑰儲存位置**：您在 App 畫面「⚙️ 設定」中填入的網址與 API Key **只會保存在您個人手機／電腦瀏覽器的本機儲存空間 (`localStorage`)**，或由您自行保存在私人的 **Google Apps Script 指令碼屬性 (Script Properties)** 中，外人無法從 GitHub 看到您的任何金鑰或試算表網址。

---

## ✨ 核心功能模組

1. **S01 首頁（生活紀錄）**
   - 顯示今日日期、當日習慣完成進度條與快速今日打卡，直接進入五大模組（`英語學習`、`閱讀紀錄`、`影視紀錄`、`Podcast`、`美感學習`）並快速回顧最近閱讀／收聽紀錄與雲端同步狀態。
2. **S02 當週打卡**
   - 支援週次切換（`◀` / `▶` / `回到本週`）與即時統計卡片（`本週總達成率`、`完成次數 / 目標`、`本週閱讀專注時長`）。
   - 手機版以兩欄卡片呈現，點擊即可彈出專屬打卡視窗（支援週一～週日打卡、本週休息切換、編輯與刪除），並內建雲端同步設定中心。
3. **S04 ～ S09 閱讀紀錄、實體書架、專注計時與閱讀獎賞**
   - **創建書籍**：輸入書名、作者或 ISBN 自動透過 Google Books API 搜尋書籍封面與簡介，支援設定閱讀狀態（`閱讀中` / `待看` / `已看完`）。
   - **書單一覽與實體書架**：支援「狀態／年份」雙層分組畫廊與擬真橫滑木質書架（含書籤進度與拖曳排序），並可在書籍詳情編輯摘要與歷次閱讀紀錄。
   - **閱讀碼表計時與閱讀獎賞**：專注計時自動累積閱讀時長，並可在「閱讀獎賞」自訂閱讀門檻與兌換紀錄，強化長期閱讀動力。
4. **M01 ～ M05 影視紀錄（電影／影集／動漫）**
   - 串接 TMDB API 搜尋電影與影集海報、年份與中文簡介；支援年份分組、星級評分、觀看平台、觀影心得以及作品編修與刪除。
5. **P01 ～ P05 Podcast 每日收聽紀錄**
   - 支援搜尋中英文 Podcast 節目與單集（Spotify Web API / Apple Podcasts 公開目錄雙引擎）、手動新增單集、記錄每日實際收聽分鐘數與心得收穫、查看今日／本週／本月統計，以及在收聽歷史依月份或指定日期篩選檢視。
6. **E01 ～ E05 英語學習（外電貼網址抓取・逐句自然朗讀・生詞批次翻譯庫）**
   - **貼網址一鍵抓取與智慧排版**：支援貼上外電網頁網址一鍵提取標題與全文，內建「修復排版與斷句」、自動統計字數與主題標籤。
   - **逐句朗讀與雙模式自然語音**：內建縮寫保護的智慧分句引擎，支援免費自然語音與選用 OpenAI TTS 真人朗讀，點擊任一句即跳轉播放並高亮跟隨，提供 0.75x ~ 2.0x 語速調節。
   - **生詞句子批次查詢與生詞庫**：支援整批貼上單字或句子自動查詢繁體中文翻譯、原音發音與「學習中／已掌握」狀態追蹤。
7. **V01 ～ V06 美感學習（視覺觀察・三題札記・收藏庫・每週回顧・AI 視覺導師）**
   - **作品收藏與三題觀察**：支援相簿／相機上傳作品圖片、分類與標籤整理，透過三題結構化觀察札記培養日常美感敏銳度。
   - **收藏庫與每週回顧**：提供多維度篩選、大圖燈箱檢視，以及週一至週日的每週學習目標達成率與歷週縮圖回顧。
   - **AI 視覺導師與方法小百科**：可選接 Gemini API 協助拆解構圖、光影、色彩與空間脈絡，並內建視覺分析詞彙百科。

---

## 🔑 如何申請、找回與設定雲端網址及 API Key

（完整步驟亦收錄於 [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md)）

### 1️⃣ Google Sheets 雲端網址 (`Apps Script Web App URL`)
- **首次建立**：
  1. 在 Google Drive 新增空白試算表 ➔ 點選上方 **「擴充功能」＞「Apps Script」**。
  2. 將 [`apps-script/Code.gs`](./apps-script/Code.gs) 完整貼上並儲存 ➔ 上方選單選擇 `setupSheets` 點擊 **「執行」** 完成授權與工作表建立。
  3. 點擊右上角 **「部署」＞「新增部署作業」** ➔ 類型選 **「網頁應用程式 (Web app)」**、執行身分選 **「我 (Me)」**、誰可以存取選 **「所有人 (Anyone)」** ➔ 部署後複製 `https://script.google.com/macros/s/.../exec` 網址。
- **找回已建立的網址**：
  - 打開試算表 ➔ **「擴充功能」＞「Apps Script」** ➔ 右上角 **「部署」＞「管理部署作業」** 即可複製。

### 2️⃣ Google Books API Key（選填，解決匿名配額限制）
- **首次申請**：前往 **[Google Cloud Console](https://console.cloud.google.com/)** ➔ 建立專案 ➔ 在「API 和服務 ＞ 程式庫」搜尋並啟用 **`Books API`** ➔ 在「憑證 (Credentials)」點擊 **「＋ 建立憑證 ＞ API 金鑰」** 取得 `AIzaSy...` 金鑰。
- **找回已建立的金鑰**：直接開啟 **[https://console.cloud.google.com/apis/credentials](https://console.cloud.google.com/apis/credentials)** 點擊「顯示金鑰 (Show key)」即可複製。

### 3️⃣ TMDB API Key / Read Access Token（影視紀錄搜尋電影／影集海報）
- **首次申請**：前往 **[TMDB 官網](https://www.themoviedb.org/)** 註冊登入 ➔ 點擊右上角頭像 **「設定 (Settings)」＞「API」** ➔ 選擇 **「Developer」** 填寫基本個人用途表單，即可立即取得免費 **API Key** 或 **API Read Access Token**。
- **找回已建立的金鑰**：登入後直接開啟 **[https://www.themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)** 即可直接複製。

### 4️⃣ Spotify Client ID & Secret（選填，Podcast 搜尋）
- Podcast 預設支援免金鑰搜尋；若欲使用 Spotify 官方 API，可至 **[Spotify Developer Dashboard](https://developer.spotify.com/dashboard)** 點擊「Create app」（勾選 `Web API`，Redirect URI 填 `http://localhost`），進入 App 的 **Settings** 即可查看 **Client ID** 與 **Client Secret**。

### 5️⃣ Gemini API Key（選填，美感學習 AI 視覺導師／英語 AI 改寫）
- 可前往 **[Google AI Studio](https://aistudio.google.com/apikey)** 建立免費 API Key，並填入 App 設定或 Apps Script 的 `GEMINI_API_KEY` 指令碼屬性。

### 💡 設定方式（二擇一）
- **方式 A（在 App 內設定）**：打開 App ➔ 進入「當週打卡」點擊右上角 **「⚙️ 設定」** ➔ 貼上上述網址與 API Key 並點擊「儲存設定」。
- **方式 B（推薦！設定於 Apps Script 後台，電腦與手機免重填）**：在 Apps Script 左側點擊齒輪 **「專案設定 ⚙️」** ➔ 滑到最下方 **「指令碼屬性 (Script Properties)」**，新增屬性 `GOOGLE_BOOKS_API_KEY`、`TMDB_API_KEY`、`SPOTIFY_CLIENT_ID`、`SPOTIFY_CLIENT_SECRET`、`GEMINI_API_KEY`（以及選用的 `API_PASSCODE`）。設定後，電腦和手機只要填第一格 `Apps Script Web App URL` 就能同步所有資料並共享後端 API 金鑰！

---

## 📂 專案重要文件

- [部署與 API 金鑰設定完整指南 (`docs/DEPLOYMENT.md`)](./docs/DEPLOYMENT.md)
- [畫面跳轉與操作流程 (`docs/USER_FLOW.md`)](./docs/USER_FLOW.md)
- [功能規格說明書 (`docs/FEATURES.md`)](./docs/FEATURES.md)
- [Google Sheets 資料模型 (`docs/DATA_MODEL.md`)](./docs/DATA_MODEL.md)
- [測試報告 (`docs/TEST_REPORT.md`)](./docs/TEST_REPORT.md)
- [Google Apps Script 後端原始碼 (`apps-script/Code.gs`)](./apps-script/Code.gs)
