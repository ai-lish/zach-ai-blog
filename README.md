# Zach's Blog

用 Astro 架設的公開教學實驗檔案，分享 AI 與數學學習的心得、教材設計決定和反覆試用後的修訂脈絡。部落格保存「為甚麼這樣設計」；可派發的題目、產生器和學生模板則由 Assessment repo 負責。

🌐 **線上版本**: https://ai-lish.github.io/zach-ai-blog/

## 主題

- AI 學習工具與應用
- HKDSE 數學考試技巧
- 教育科技與個人化學習
- 教材設計記錄：學習目標、活動設計、試用觀察與修訂

## 技術架構

- **Framework**: Astro
- **樣式**: Tailwind CSS 4.x
- **字體**: Playfair Display (標題) + Noto Sans HK (內文)
- **部署**: GitHub Pages
- **瀏覽次數**: GoatCounter（可選；未設定時顯示本機瀏覽數）

## 設計

See [DESIGN.md](./DESIGN.md) for complete design specification.

### 主要特色

- 🌙 深色模式（支援系統偏好）
- 📱 響應式設計
- 🎨 暖色系簡約風格
- ✨ 滑動動畫與閱讀進度條
- 🤝 社群分享按鈕

## 開發

```bash
npm install
npm run dev     # 本地開發
npm run build   # 構建生產版本
npm run preview # 預覽構建結果
```

## 內容

文章存放於 `src/content/posts/`，使用 Markdown 格式撰寫。

### 教材設計記錄

專頁路徑為 `/zach-ai-blog/material-design/`，首頁及導覽列均設有入口。
新增記錄時，在文章 frontmatter 加上 `category: material-design`，便會自動按日期列入專頁。
未填寫分類的既有文章仍歸入一般筆記。

```yaml
---
title: "教材名稱與設計重點"
pubDate: 2026-09-12
description: "這份教材想解決的學習問題。"
category: material-design
---
```

內文可參考 `src/content/posts/material-design-record-guide.md` 的大綱，依序記下背景、目標、設計取捨、資源連結、試用觀察與修訂。

教材製作採用「Gemini 初稿 → Claude 逐題審閱 → Codex 整理／發佈」的交接流程。多個回合後若上下文或檔案變得過於複雜，保留題目清單、review 意見、版本和 Assessment 發佈包，再交給 Codex；PR 建立後改由 Claude 線上檢視 GitHub diff，Codex 按 review 修改。最終成果分拆為 `question-bank.json` 的題目資料、`templates/student.html` 的共用學生模板，以及 `exercises/` 下的正式練習。

流程使用的 Assessment 參考檔案：[`exam/mimic/auto_templates_exam.json`](https://github.com/ai-lish/Assessments/blob/main/exam/mimic/auto_templates_exam.json)（變式模板）、[`exam/mimic/generate.js`](https://github.com/ai-lish/Assessments/blob/main/exam/mimic/generate.js)（變數替換）、[`templates/student.html`](https://github.com/ai-lish/Assessments/blob/main/templates/student.html)（學生版外殼）、[`question-bank.json`](https://github.com/ai-lish/Assessments/blob/main/question-bank.json)（正式題目資料）、[`exercises/README.md`](https://github.com/ai-lish/Assessments/blob/main/exercises/README.md)（輸出規則）和 [`scripts/publish_exercise.cjs`](https://github.com/ai-lish/Assessments/blob/main/scripts/publish_exercise.cjs)（發佈交接）。記錄頁內附有可交給任一 agent 的完整提示語。

### 經濟學數學實作體驗

專頁路徑為 `/zach-ai-blog/econ-math/`。新增文章時，在 frontmatter 加上 `category: econ-math`，便會按日期列入專欄。文章記錄把經濟學、金融數學概念用在影片製作和模擬交易實驗時的過程與心得。

涉及模擬交易時，內文須註明該實驗只屬模擬、不構成投資建議。沒有核實紀錄的報酬、回測或成交數字不要寫入文章。

首頁「專欄」區會列出此專欄。

```yaml
---
title: "文章標題"
pubDate: 2026-11-10
description: "這篇文章記錄的實作過程。"
category: econ-math
---
```

### 專欄入口

四個專欄的名稱、簡介、對象和路徑集中在 `src/data/columns.ts`；首頁卡片、導覽列「專欄」和文章頁的返回連結都由此讀取。新增專欄時在這裏加一項，並在 `src/content.config.ts` 的 `category` 加入相同 id。

### 歷史數學小說《敢問其術》

專欄頁路徑為 `/zach-ai-blog/math-story/`。每集文章用 `category: math-story` 及 `seriesPart`，各節以 `##` 作標題，會自動成為本集目錄。集數及狀態在 `src/data/math-story.ts`，只列已出版和正在準備的集數。插圖放 `public/images/math-story/ep<兩位數集數>/`，場面圖用 WebP（每張約 100 KB）。文末須註明哪些內容屬虛構，以及圖片由 AI 生成。

### 瀏覽次數設定

GitHub Pages 只提供靜態檔案，不能在 repo 內直接累積全站數字。網站已預留 GoatCounter 整合：在 GoatCounter 建立網站後，於 GitHub repo 的 **Settings → Secrets and variables → Actions → Variables** 新增 `PUBLIC_GOATCOUNTER_CODE`（填入 site code），下一次 Pages build 便會在每篇文章及頁尾顯示全站瀏覽次數。未設定或統計服務暫時不可用時，介面會退回顯示該瀏覽器的本機次數，並標示「本機瀏覽」。

---

Built with ❤️ by Zach Li
