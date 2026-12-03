# v0.3｜理解小卡與圖書館（確認方向）

小卡是理解缺口、學習證據與教學內容的可閱讀投影，不是另一套獨立背卡資料。單字、片語、句型、語意比較、字幕疑誤（未確認）可分型呈現。標記不等於理解錯誤，卡片須區分 learner-reported、AI observation、verified transfer；專名或字幕誤辨識不應直接當普通生字。

## 資料與流程
- Card {cardId, conceptKey, type, title, gloss, explanation, examples, contrasts?, gapIds[], evidenceRefs[], sources[], createdAt, updatedAt, state}. source 至少含 lessonId、materialRevisionId、videoId/URL、unit 或 question ID，時間若有則保存；日期來自實際學習事件，不能臆造。
- 同概念同詞義可建議合併，但不同詞義或不同句型不強制合併。合併可追溯、可撤回；新增來源而非重複卡。卡片內容可修訂，原始作答不可覆寫。沒有 gap 的標記也能成卡，保留證據與未確認狀態。
- 每次有效診斷更新候選小卡；使用者可在檢討中收錄，也可在課程成果頁批次選擇收錄或匯出。未檢討、未確認的候選明示，不用等課程完成。
- 圖書館支援全文搜尋、依教材網址/日期/類型/狀態索引；同張卡可出現在多個索引；保留回原教材與原題的位置。完整 UI 的卡片與檢討共用 evidence/gap 資料。
- 匯出以可攜 HTML（瀏覽器可列印 PDF）、Markdown、JSON 為初期方案；預設不輸出整份字幕或未選擇的私人內容。
- 不做每日強制背卡、間隔排程或單次答對即掌握。先驗證收錄、去重、瀏覽、匯出及跨課程來源管理。

## Prototype scope
獨立 v3-prototype 路徑；合成教材與腳本式回饋，不連線 GitHub、不讀寫 v2 學習資料、不要求 Token。實際作答與模擬回饋明確分開。示範從教材準備、閱讀/影音、送出、檢討、驗證到完成；圖書館可操作，匯出真實的原型資料。正式 v3 仍需實作真實播放器、AI 交接、資料驗證、遷移與安全測試。
