# v0.3 acceptance plan — not yet executed

Synthetic fixtures first; real learning records only in authorized private environment. Preserve v0.2.5. Tests are proposed, not passed.

## State/data (automated unit tests)
- [ ] State transitions reject illegal starts/finishes, duplicate active tasks, stale plan revisions, completed-task edits.
- [ ] Rendering review/study/history repeatedly does not mutate attempts, fabricate answers or mark hints viewed.
- [ ] Same task resume does not create duplicate attempts; same submit retry uses same request/snapshot; same response applied twice is no-op.
- [ ] Partial answers and skipped targets persist; empty is not graded incorrect.
- [ ] Quiz task loads exact question IDs; old batches remain available only via history; new questions do not expose expected answers.
- [ ] Plan patch rejects invalid refs, pending task removal with evidence, duplicate IDs, unknown actions, exceeding budget, orphan questions, stale source.
- [ ] Budget reached → explicit finish/defer; no infinite cycle. Learner may stop earlier and reopen intentionally.
- [ ] Source corrections and new semantic boundaries leave previous anchors valid against previous revision; cross-cue phrase annotations work; timing uncertainty visible.
- [ ] Migration from v1/v2 preserves every original attempt/mark/answer/diagnosis and original storage bytes; ambiguous mapping flagged. Legacy diagnosis text accessible without invented grading.
- [ ] Multi-lesson switching and restore retain current task and pending requests; archive/import validates references, corrupted import does not replace data.

## Sync/security (mock REST and private test repo)
- [ ] Initialize empty private repository; reject public repo; v3 guide/contract path separate from v2.
- [ ] Remembered limited Token resumes; forget/401 clears; token never appears in backup, request, prompt, URL, error or committed files. Opt-out persists.
- [ ] Manual submit explicit authorization; local save vs verified remote vs pending response states independent.
- [ ] Write/read-back exact bytes + SHA; identical retry works, conflicting existing files not overwritten; network errors recover.
- [ ] Multiple pending requests checked when reopening/returning; late result for other lesson doesn't change current page; stale response not applied.
- [ ] Invalid review/plan response shows recoverable error and retains raw reference; atomic apply, no half-created quizzes.
- [ ] Closed tab does not claim background monitoring; manual refresh/sync remains available.
- [ ] Cross-device import requires explicit confirmation; no silent remote overwrite of local work.

## UI prototype tests (before production integration)
- [ ] Home → resume draft → submit → pending → review → next task → finish is understandable without choosing mode or digging into settings.
- [ ] Review defaults to gaps with original-question toggle; each view can find matching original answer and target; repeated gap taught once.
- [ ] Long explanation collapsed; short bilingual inline gloss below relevant token; no answer spoilers for new quiz; view old history without changing active task.
- [ ] Mark seen / still unsure / defer distinct from mastery; review skip does not block course completion.
- [ ] Compact mobile and tablet density, visible sticky marking while scrolling, keyboard does not hide answer or main action.
- [ ] GitHub settings off main workflow; only relevant status and contextual submit/copy/check action shown.

## Real-device end-to-end (after implementation)
- [ ] iPhone/iPad Safari + desktop: SRT/VTT/clipboard file import, punctuation-free captions, source revisions; video embed and actual seek/stop/loop behavior.
- [ ] A short new lesson: read baseline → combined → AI response → review → new transfer batch → finish with deferred gap; preserve all evidence and explicit conditions.
- [ ] Listen-first alternative; user stops after incomplete range; resume after refresh and reconnect without losing evidence.
- [ ] Verify existing v2 page remains functional and data untouched.

