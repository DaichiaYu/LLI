# LLI — Listening Lab

LLI 是以理解缺口為核心的英文學習播放器。第一階段使用既有 YouTube 影片與使用者匯入的英文字幕，驗證聆聽、標記、自由描述、AI 解惑、重聽與驗證的循環。

- [設計與需求](design/spec.md)
- [驗收清單](tests/acceptance.md)
- [AI 交接格式](schemas/handoff.md)

## 使用
GitHub Pages 設為 Deploy from a branch → main → / (root)。開啟網站，貼上影片網址與帶時間戳記的逐字稿（或匯入 SRT/VTT），設定學習範圍。點字標記，點時間重播，完成後匯出紀錄交給 AI。

不下載影片、不自動擷取第三方字幕、不使用 AI API。個人學習紀錄保留於瀏覽器，請自行備份；不提交至本公開倉庫。

目前為 v0.1 原型，真實裝置播放與時間定位待驗收。

## v0.2 預覽版
[開啟 v0.2](https://daichiayu.github.io/LLI/v2/) · [AI 交接規範](guides/lli-ai.md)

整段理解優先，個別單字或片語紀錄選填；閱讀、聆聽、影音＋文字與測驗分開保存。原始字幕與自動語意分段分離。可讀取 v1 本機紀錄，保留舊版不覆寫。以 AT 的 GitHub Contents client 為基礎，使用自行初始化的私人倉庫交接 request/response；不需 AI API。v0.2 為預覽，實機及遠端往返待驗收。

## v0.3 重構設計（未實作）

- [整體架構與學習流程](design/v0.3/architecture.md)
- [v0.2.5 功能盤點](design/v0.3/audit.md)
- [v3 資料契約](schemas/v3.md)
- [v3 AI 交接草案](guides/lli-ai-v3.md)
- [v3 驗收計畫](tests/v3-acceptance.md)

設計階段，不影響既有 v0.2.5 預覽版及資料。先驗證工作流與介面原型，再實作。

## v0.3 互動原型

[開啟獨立原型](https://daichiayu.github.io/LLI/v3-prototype/) · [小卡圖書館設計](design/v0.3/cards.md)

合成教材、腳本式回饋、可操作的課程流程、檢討與小卡匯出。獨立本機資料，不連接真實 AI、GitHub 或播放器；不修改 v0.2 學習資料。此版本供操作驗收，不是正式 v3。
