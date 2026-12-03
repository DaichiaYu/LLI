# LLI v0.3｜現況盤點與重構邊界

狀態：設計草案，尚未實作。基準為 main 的 v0.2.5。
查核來源：[v2/index.html](../../v2/index.html)、[v2/app.js](../../v2/app.js)、[v2/core.js](../../v2/core.js)、[v2/github.js](../../v2/github.js)、[v2 guide](../../guides/lli-ai.md)、[v0.1 spec](../spec.md)。以下為原始碼盤點，不等於手機實機測試。

## 功能去向

| 功能 | 現況／依據 | 決策 | v0.3 責任 |
|---|---|---|---|
| YouTube URL、SRT/VTT/時間戳逐字稿 | core parse/idFrom；FileReader | 保留並抽模組 | Material |
| 範圍 | importLesson 沿用表單值；range guard | 新教材預設重新設定；保留歷史範圍 | Material revision |
| 規則及 AI 分段 | units/segmentedUnits/validateSegments | 保留原 cue/token；新 revision 不覆蓋舊證據 | Material revision |
| 字幕校對 | 尚無獨立層 | 新增疑誤與候選修正，不覆寫 | Material revision |
| 播放、段落 seek、循環、速度、跟隨 | playUnit、YouTube iframe、interval | 重用；實機驗收 | Player |
| 快速及分類標記 | wordButton/makeText/cueText | 保留；全活動一致；增加片語 span | Annotation |
| 逐段理解 | paintUnits/meanings | 整句為主 | Evidence editor |
| 選填詞／片語意思 | noteEditor/notes | 保留；不強迫輸入意思 | Annotation |
| 自由回憶 | recall | 選填；與逐段理解分離 | Evidence |
| 重聽／提示紀錄 | replays/hintViews | 保留且區分顯示、展開、回顧 | Evidence |
| 聆聽／閱讀／影音 | mode/newAttempt/setMode | 拆成工具能力與任務條件，不把模式當流程 | Task runner |
| 三種測驗 | paintQuizzes、quizIdsForAttempt | 重用；題組依 task 明確選取 | Assessment |
| 信心／策略 | answers | 保留為獨立選填維度 | Evidence |
| 提示 | cueText；legacyHints | 新增 source/quiz 共通定位；舊提示可讀 | Review/Hint |
| 檢討 | paintReview/reviewSnapshot | 重構：證據對照＋gap 索引；詳細分析按需展開 | Review |
| 下一階段 | nextStep/startReviewNext | 重構：有限計畫、可修訂、使用者開始 | Plan engine |
| GitHub 初始化／Token／讀寫驗證 | connectDevice/GitHub client | 重用；全域設定；不進學習主畫面 | Sync |
| 自動恢復 | checkPending 依 ghLast | 改成按 lesson/task/request 管理所有待回饋 | Sync queue |
| 匯入匯出 | replaceSession/download | 保留；多課程 archive 與顯式遷移 | Storage |
| 跨教材理解缺口 | 尚無獨立資料結構 | 預留可用的 evidence-linked gap；詳細複習排程延後 | Profile |

## 結構風險（從程式碼推得，非已重現缺陷）

1. 單一 session localStorage key；replaceSession 可切換整份紀錄。多課程管理尚不存在。
2. current、mode、reviewView、hints/reveal 與最近任務路徑分散；paint 同時修改資料、建立測驗空答案和保存。即使檢討遮住 workspace，paint 仍可能執行學習渲染。v3 renderer 必須純讀；只有明確事件才寫資料。
3. quizIdsForAttempt 以既有作答推斷舊批次；沒有明確題組時只能推測。新 task 必須持有精確 quizIds。
4. reviewSnapshot 新版有逐題資料；舊 response 只有診斷長文。不可從舊資料假裝有結構化評分。
5. startReviewNext 標記 reviewedAt 只證明按下開始，不等於完整閱讀或掌握；v3 分開記錄檢視和自述。
6. checkPending 只檢查最後一筆；同教材多筆或切換教材可能遺漏。舊 response 套用時未比對完整計畫 revision；需要 stale-response 防護。
7. v2 每次送出整份 session，包括完整匯入字幕；v3 預設只交接必要範圍與明確選入的歷史證據。
8. 現有 Token 預設記憶於 localStorage，GitHub Pages 同 origin 的其他腳本可讀；不稱為加密。隔離部署與更安全憑證方案列為後續安全工作；P0 使用限定私人倉庫 Contents 權限的細粒度 Token，顯示提醒、清除功能與授權錯誤狀態。
9. 實際 iOS 播放、seek、播放器與 sticky bar、檔案匯入、自動恢復尚未全量驗收。

## 非目標
不更改 v0.2.5；不立即新增自動抓字幕、音訊下載、AI API、OAuth 服務、通用帳號系統、AI 自動操作任意頁面、正式 CEFR 分級。先確保一課可以完整進入、暫停、檢討、結束與恢復。

