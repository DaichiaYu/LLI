# AI handoff v1
Export JSON: schema ("lli.session.v1"), videoId, range {start,end}, cues [{id,start,end,text}], rounds [{marks,flags,missed,recall}], hints.
Marks map cueId:tokenIndex to {cueId,tokenIndex,text}; flags map cueId to true; missed entries contain start/end seconds. Token positions count whitespace-delimited tokens from zero.

Ask AI to compare recall against cues within range, identify evidence and uncertainty, diagnose rather than translate the entire lesson, and provide optional targeted hints. Do not equate marks with confirmed vocabulary deficits.

Hint import JSON:
```json
{"schema":"lli.hints.v1","videoId":"0yCJMt9Mx9c","hints":{"c0":"Explain the specific phrase here."}}
```
Use the actual cue IDs from the exported session. Hints are hidden during round one. Only include user-authorized material when sharing externally.
