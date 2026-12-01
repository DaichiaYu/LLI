# LLI v0.1 — Design specification

## Goal
Validate the comprehension-gap workflow using existing videos. Minimize interruption while listening; preserve evidence for external AI diagnosis.

## Workflow
1. Import YouTube URL and authorized timestamped English transcript (SRT, WebVTT or copied timed transcript).
2. Choose a short study range; listen with English text only. Tap tokens to toggle marks; flag a cue or press a fixed missed-content button. No dictionary popups.
3. Write free recall in Chinese, export original cues, marks, missed intervals and recall.
4. External AI explains targeted gaps and returns cue-linked hints.
5. Start next round; hints optional, prior marks retained separately. Export again for diagnosis and transfer exercises.

## Requirements
- Mobile-first, stable transcript scroll, independent word and playback controls.
- Cue replay stops at its end; loop optionally repeats. A cue is a subtitle interval, not guaranteed to be a complete sentence. Adjacent cues can be replayed separately.
- Manual browsing disables follow; explicit return restores it.
- Local persistence, explicit export, no personal learning records in repository.
- No API key, media downloads, automatic third-party caption scraping, account system, generated lessons or adaptive analytics in v0.1.

## Design decisions
- Existing videos first; generating material is a later experiment.
- YouTube IFrame API; playback timing and embed availability depend on YouTube and device.
- Use stable cue IDs plus token positions, not unique word strings. Replacing a lesson requires confirmation if records exist.
- Static website, no build step. SRT and VTT preserve supplied ends; copied transcripts infer ends from next start (last cue provisional).
- Initial TED-Ed URL is prefilled, but copyrighted transcript is not bundled. User supplies captions they may use.
