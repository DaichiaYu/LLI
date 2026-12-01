# LLI — Listening Lab

LLI 是以理解缺口為核心的英文學習播放器。第一階段使用既有 YouTube 影片與使用者匯入的英文字幕，驗證聆聽、標記、自由描述、AI 解惑、重聽與驗證的循環。

- [設計與需求](design/spec.md)
- [驗收清單](tests/acceptance.md)
- [AI 交接格式](schemas/handoff.md)

## 使用
GitHub Pages 設為 Deploy from a branch → main → / (root)。開啟網站，貼上影片網址與帶時間戳記的逐字稿（或匯入 SRT/VTT），設定學習範圍。點字標記，點時間重播，完成後匯出紀錄交給 AI。

不下載影片、不自動擷取第三方字幕、不使用 AI API。個人學習紀錄保留於瀏覽器，請自行備份；不提交至本公開倉庫。

目前為 v0.1 原型，真實裝置播放與時間定位待驗收。
