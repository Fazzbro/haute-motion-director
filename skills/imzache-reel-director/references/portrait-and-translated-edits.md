# Adapting the four reference edits

## Separate the gesture from the shot

Study each reference at normal speed with sound. Mark the speech, the moment the image changes, and the first clean frame for reading. Follow [the consecutive frame workflow](./connected-shots.md) across entrances, handoffs and readable holds. Match the source frame rate unless conversion is deliberate. Derive shot lengths from the new spoken clauses. The following observations are approximate seconds in the four reference reels.

| Reference | Observed timing | Editing decision |
| --- | --- | --- |
| 3fbc6e2941 | The opening horizontal smear settles around 0.2. Type builds at 0.3–0.5. A bright silhouette at 0.8 resolves into a collage at 0.9. At 4.7–5.2 a narrow window opens across the eyes. | Establish a readable portrait before the environment changes. Align a strip with the point of interest. Reserve the flash for the change in meaning. |
| 6f152578eb | At 2.6–3.2 the portrait shrinks to make room for role labels. Around 7.7–8.4 a panel expands into the next shot. At 19.7–20.4 a pixel streak resolves into a light search surface. | Use one persistent object to move between scales. When the speaker lists uses, build them progressively and let the selected one fill the frame. |
| 8814cc08d9 | At 11.6–12.0 the speaker changes to monochrome against a yellow numeral. At 18–19.6 the paper stage stays put as the fan contents change. At 37.1–37.4 a small type lockup cuts to the speaker. | Change one layer at a time. Reuse the stage for related examples. Return to the face for the request. |
| fc34f5d154 | At 0.8–1.5 a glitch becomes a paper title, which turns into the first photo. At 52.4–53.2 orbiting words clear to a single word. At 72.9–73.5 the comment keyword rises from a soft focus beat. | Save the largest type for a payoff. Hold the final word long enough to read. Keep the music tail clear of extra effects. |

## Portrait footage and translated speech

1. Join the supplied clips in order. Check stream start times, face position, loudness, incomplete syllables and frame continuity at every seam. Place cutaways over discontinuities while preserving dialogue. Normalize per take before placing a shared music bed.
2. Listen for names, verbs, lists and the exact requested action. Make a human-reviewed phrase map in the source timeline. Translate each complete thought before shortening it for display. Preserve brand names and the literal comment keyword. Spoken English loanwords can act as timing anchors. Never map unlike languages by word index.
3. Position the eyes and hands first. Use the headroom for a stacked two-line phrase. Bring each supporting word in over 3–6 frames at 24 fps, then settle. Keep key letters clear of hair and platform controls. Check matte edges against paper at full resolution, including where a desk cuts off the torso.
4. Use real product captures. For search, record the query stages, verify the correct result and move the cursor to that row. Show the destination. Avoid placing a second title across baked-in text. For a vertical list, reveal separate moving strips one at a time, then pull back to show their relationship.
5. Review the finished encode muted, audio-only and at phone size. Inspect transitions and six or more frames per shot. Verify peak level, pronunciation, dropped words, reading time, product spelling, end hold and output duration. Keep source references separate from production assets.

## Optional caption check

For translated work use a JSON sheet with zero-based frames and exclusive ends. The translation is for optional full subtitles. Each hit is a shorter piece of display copy keyed to a source speech event. Fractional rates such as "30000/1001" are accepted.

```json
{"fps":24,"frames":72,"cues":[
  {"start":3,"end":66,"translation":"Which tool did you use?",
   "hits":[[4,"Which"],[15,"tool?"]]}
]}
```

Run `python scripts/phrase_cues.py cues.json captions.srt` from this skill directory. Resolve timing errors and review speed warnings by listening again. Keep the SRT optional so it can be disabled alongside kinetic titles.
