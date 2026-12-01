# Manual acceptance checklist (not yet run on real devices)
- Paste timestamped transcript, import SRT and VTT; check times and text. Invalid import does not overwrite existing data.
- On iPhone Safari and desktop, verify embed loads; play/pause, speed, next/previous, replay stops, loop stays within cue, range end stops.
- Tap words during playback; no seek or popup, tap again unmarks. Flag a cue, mark missed interval.
- Scroll back; follow turns off; return restores follow. Marks persist after reload.
- Export JSON; verify cue IDs, times, marked words, free recall. Start round two, verify independent records and optional hints.
- Verify rejected mismatched video hint import and safe handling of pasted text.
- Confirm no personal records or copied third-party transcript in repository.
- Document actual seek offset and iOS limitations; adjust padding if necessary.
