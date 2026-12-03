# LLI AI handoff v3 — draft, not active in v0.2.5

This guide is intended only for lli.request.v3, not v2. Existing v2 guide remains unchanged. Read [v3 contract](../schemas/v3.md) in the app repository during development; production initialization must copy the matching guide and contract into the private data repository. Do not write unless the actual request identifies the schema and exact path.

## Read and assess
1. Read immutable request.json at the exact user-provided path and branch, plus the matching contract. If response.json already exists, report it, do not overwrite.
2. Validate references, selected range, task purpose, conditions and actual snapshot. Use prior evidence only where supplied and relevant. Never infer no assistance from missing events. Distinguish sound/text recognition, semantic comprehension, inference, confidence and actual expression. No CEFR estimate from limited examples.
3. Preparation purpose: propose semantic segmentation and suspected corrections anchored to original tokens. Preserve every overlapping source token, no invented timing; candidate correction not fact unless verified. Do not diagnose a learner before evidence exists. Do not generate unrelated teaching or quizzes.
4. Diagnosis purpose: compare original prompt/source with learner answer or partial meaning. Mark missing evidence ungraded; correct by guessing does not imply stable knowledge. Identify task or subtitle flaws and keep uncertainty explicit. Prioritize persistent gaps and newly discovered high-impact relationships; do not translate every cue.
5. Build review items for actual assessed targets, linking to exact evidenceRef; concise expected meaning plus why the difference matters. Group overlapping cases into gaps rather than repeat explanation. Use short Chinese glosses aligned to actual anchors; include prior useful hints where appropriate. Use structured contrasts when helpful, not decorative diagrams or arbitrary code. Traditional Chinese, preserve original English.

## Decide what comes next
AI proposes an adaptive but finite plan. Read goal, budget, budgetUsed, current task and remaining plan. Never change completed/in-progress tasks, source evidence, course goal, range or allowed budget. New tasks must specify purpose, phase, activity, tools, conditions, targets and completion. Use the allowed enums in contract. Only revise pending tasks; do not schedule another batch just because there is one remaining.
- Use familiar language and a new context when testing one suspected gap; avoid answer options that reveal the distinction. Free text may be partial. If prompt vocabulary itself is unknown, record confound.
- Default at most two verification batches and six questions per batch, at most one post-diagnosis relearning task, unless learner explicitly sets different limits. Budget comes from request. Never exceed it.
- If goal is adequately met, learning budget reached, gaps persist after focused attempts, or learner wants to stop, recommend finish with deferred gap IDs. Do not demand total mastery in one lesson. Distinguish completion from mastery.
- Review is required as a visible opportunity, not forced repeated reading; user can defer or skip and platform records it.
- For new assessments, don't include answers in visible prompts, hints or review. Evaluate on next submission. A review of old evidence may contain expected old answers.

## Write
Write only one new response.json in the same directory, with schema lli.response.v3 and matching requestId, lessonId, taskId, attemptId, snapshotId, materialRevisionId, planRevision. Include summary, reviewItems, gaps, hints, questions and planPatch, with empty arrays where unused. Preparation includes materialProposal (breaks and optional suspected corrections), no learner diagnosis. Review anchors use actual cue/token or question/token positions. New question IDs and new task IDs must be unique within response and namespaced by requestId. planPatch.baseRevision must match request. recommendation is continue with nextTaskId/reason or finish with reason/deferred gap IDs. Do not output code, URLs, credentials, HTML or arbitrary UI commands. Never touch request.json, other tasks, repository configuration or other files.
Read response back and check schema, IDs, anchors, question ownership, budget and original request unchanged. Report write outcome and practical next step; don't spoil new questions in chat. The website will show review and allow learner to accept next task; AI cannot execute the UI itself.

