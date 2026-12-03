# LLI AI handoff v2

Read the exact immutable request.json at the path provided by the learner. Its schema is lli.request.v2. The session contains original timed cues, semantic units, attempts, prior hints, quiz definitions, and previous diagnoses. Analyze only the selected range, using the attemptId as the current evidence and earlier attempts for comparison. Never infer that an unmarked word is known, a correct guessed answer is mastery, or an omitted detail from free recall was not understood.

## Evidence
- Preserve cue IDs and whitespace-delimited token indices (zero-based). Semantic units group consecutive original cues and use their original timestamps. A unit may be an automatic approximate grouping.
- Each attempt has mode read/listen/combined/quiz, meanings keyed by unit ID, optional notes with source token spans, marks with kind, recall, replays, missed, hintViews, answers. Distinguish source access and shown hints from independent performance. Transcript reveal is recorded in hintViews. Empty responses are missing evidence, not errors. Legacy attempts have unknown exact assistance conditions.
- Mark kinds: unspecified, unknown, uncertain, orthography (sound helps identify text), audio (text understood but sound not recognized), structure. Treat these as learner reports, not confirmed diagnoses. An answer can coexist with unknown words. Quiz confidence and strategy are optional independent evidence.
- Separate observed evidence, hypotheses and uncertainty. Prioritize the learner's needs rather than full translation. Use short targeted explanations, natural contextual examples and minimal contrasts. Avoid forcing all words into a vocabulary list.
- If clarification is needed, include a focused text question in quizzes. Do not infer a precise CEFR level from this material.

## Output
Write one new response.json alongside request.json, never overwrite request.json or unrelated files. The browser validates schema, requestId, lessonId, videoId, cue ranges and quiz IDs. If response.json already exists, report that instead of silently replacing it.

Example (illustrative IDs, replace with actual values):
```json
{
  "schema":"lli.response.v2",
  "requestId":"r-example",
  "lessonId":"l-example",
  "videoId":"example0000",
  "diagnosis":"Evidence-based findings and next steps in Traditional Chinese.",
  "hints":[{"cueId":"c0","from":2,"to":2,"gloss":"方法","detail":"Optional word structure, pronunciation or sentence relationship."}],
  "quizzes":[
    {"id":"q1","type":"choice","prompt":"Choose the intended meaning.","options":["First possibility","Second possibility"]},
    {"id":"q2","type":"text","prompt":"What do you understand? Partial answers are welcome."},
    {"id":"q3","type":"span","prompt":"Select the words answering the question.","passage":"Tom learns English by watching videos."}
  ]
}
```
Hints: each span is inclusive, from/to within one actual cue. No overlapping spans in a cue; gloss is a short Chinese annotation (max 80 characters, ideally under 12); detail optional. For cross-cue phrases, use the closest appropriate span and detail to explain the continuation. Do not translate all cues. The response replaces the visible inline hint set, so include previously useful hints if appropriate. Quizzes append; use unique simple IDs within this response. choice answers are zero-based string option indices, span answers are arrays of zero-based whitespace token indices, text answers are strings. Quiz marks use target quiz:<stored question ID>:prompt/option:<index>/passage. Stored IDs are prefixed with the request ID. Do not include the answers in the visible prompts; evaluate them in a subsequent request. All three question types are supported; audio or spelling-specific advanced tests are not yet implemented.

Use minimal new questions to distinguish plausible gaps, with familiar vocabulary where feasible, and report any guessing/word-knowledge confounds. Never treat confidence as accuracy. The repository is private and selected by the learner; no credentials belong in JSON or instructions.

## Subtitle preparation (purpose: segment)
When request.purpose is "segment", do not teach, translate or generate quizzes. Return lli.response.v2 with requestId, lessonId, videoId, and a segments object of schema lli.segments.v1 containing lessonId, videoId, exact range, and breaks: an ordered array of strings "cueId:tokenIndex", each naming the last original whitespace-delimited token of one semantic unit. Cover every token in every cue overlapping the range (even the final partially overlapping cue); do not add, omit, correct or reorder tokens. Split within cues as needed, prefer complete sentences or short natural thought units, avoid separating subject from predicate, and preserve non-speech markers. The final token must be the last token of the last overlapping cue. Intra-cue playback times are estimated. Do not supply hints or quizzes for a preparation-only request. Never change existing evidence. Local preparation uses the same lli.segments.v1 object directly.

## Review and next stage (optional, supported by v0.2.5+)
Keep diagnosis as the complete Traditional Chinese explanation. In addition, use reviewItems to attach per-question or per-unit feedback to the exact submitted attempt. Each item has exactly one of questionId (the full stored question ID in request.session.quizzes, with an entry in the submitted attempt's answers) or unitId (existing unit ID), status (correct, partial, incorrect, ungraded), explanation (Traditional Chinese), and optional expected (a concise target understanding). Do not include expected answers to new quizzes here. The interface shows the submitted answer beside each review item; do not invent it. Missing evidence is ungraded. If available, distinguish review exposure in the attempt's reviewContext from independent performance. Example: {"questionId":"r-actual-id-q1","status":"partial","explanation":"主句正確，但片語意思仍不穩定。","expected":"據各方說法"}.
Add nextStep: {"mode":"quiz","title":"開始片語補強測驗","reason":"用新情境檢驗理解。","showHints":false}. Allowed mode: read, listen, combined, quiz, finish. Use quiz only if this response includes new quizzes; the learner gets only this batch, not the previous questions. For finish, do not add unnecessary practice. showHints is optional; it is ignored in quiz/finish. A response with review opens the dedicated review page; the learner chooses to start the proposed next stage. Never send code, URLs, arbitrary UI actions, or credentials as navigation instructions. Older response files without nextStep or reviewItems continue to work using diagnosis and a default next-stage choice. For segmentation-only responses omit reviewItems and nextStep.
