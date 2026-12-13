# Directing connected shots

Start with the spoken idea. For each sequence, identify the object the viewer should follow and the moment its meaning changes. Keep that object recognizable until the next image has taken over. A hard cut is useful when the speaker changes subject or the audience needs a reset.

## Study the source at its own cadence

Listen once without stopping. Mark the narrative turns and the stressed syllables. Use a dedicated working folder for each reference. With FFmpeg, ffprobe and Pillow available, run these commands from the skill directory.

```sh
python scripts/inspect_reference.py reference.mp4 work/ref-a --top 12 --radius 8
python scripts/inspect_reference.py reference.mp4 work/detail --at 21 42 56 --top 0 --radius 10
python scripts/inspect_reference.py reference.mp4 work/full --all
```

The CSV records every decoded frame in order. The sheet labels use zero-based frame indices and presentation timestamps. A bright flash can yield two peaks, while an intricate camera move may yield none. Check the surrounding frames, the soundtrack and the original at full resolution before describing the motion. For clips carrying rotation metadata the sheets preserve encoded orientation. Use fresh output folders to avoid mixing sheets. Keep references out of the production asset pool.

## Four observed examples

The index ranges below refer to the four specific cuts studied. Recheck them for another encode. They are examples of timing, not universal presets.

| Source | Decoded frames | What changes on screen | How to apply the observation |
| --- | --- | --- | --- |
| 3fbc6e2941 | 19–28, 39–48, 55–64 | The presenter holds, a negative frame gives way to a white silhouette, then a collage appears around the cutout. A brief color change clears the scene. The returning portrait becomes one tile as the view pulls back. | Track the same head position across the first switch. Establish the matching tile at full size before moving the camera. Delay secondary decoration until the figure reads. |
| 6f152578eb | 24–33, 76–97, 244–253 | A high-contrast pass moves sideways into a silhouette. Later the portrait contracts and curved pointers fill the space around it. A panel expands through a distorted intermediate image. | Animate scale to create space for a list. Attach the line ends to the moving panel. Use the selected example as the entrance into the next shot. |
| 8814cc08d9 | 346–355, 532–541, 575–584 | A large numeral separates from a monochrome speaker. Later a small light tile grows to cover the image. The paper field holds as the fan changes contents. | Let a detail become the next background. Keep the camera still when the content is already changing rapidly. |
| fc34f5d154 | 19–37, 42–51, 1234–1270, 1750–1759 | A type selection turns into a picture, which grows into the shot. Later words orbit a person. A soft portrait sharpens as a dimensional comment keyword rises into view. | Keep the selection corners attached during a swap. Orbit words around an actual focal point. Reserve the strongest type depth for the action the audience should remember. |

For constant-rate clips convert durations by multiplying by output fps and dividing by source fps. For variable-rate clips subtract presentation timestamps. Preserve one-frame accents when rounding. Check the first readable frame after each transition.

## Write the scene before animating

Record these fields in the storyboard for each important passage.

- **Speech cue** — the source phrase or action that triggers the change.
- **Anchor** — a face, letter, image, cursor or prop, plus its screen position before and after.
- **Depth** — what moves with the camera, what stays attached to the subject, what briefly passes in front.
- **Timing** — last clear outgoing frame, fastest movement, first readable incoming frame, last frame of the hold.
- **Sound** — the point of contact or the intentional gap that gives the next word space.

At 24 fps, try a 3–5 frame entrance, a slower 8–16 frame reveal and a clean reading hold. Change these lengths after watching at normal speed. Use a short settle on the object that lands. Offset the supporting action. If the viewer misses the noun, simplify the movement or extend the hold.

## Applied techniques from the second edit

These are production adaptations. The four references illustrate the underlying motion principles.

- **Portrait into a wall.** Use a clean cutout, a background plate and independent panels. Make one panel match the outgoing shot. Put distinct moving footage in surrounding panels. Animate the camera back, drift laterally, then push toward a chosen panel. Keep radial marks underneath titles. Test fast moves for reflected edges or exposed canvas.
- **Graphic into product.** Keep a real mark centered through the first scale change. Move it into its final lockup before revealing adjacent lettering. Cut to the matching position on the genuine page. Follow a real interaction through to the result. Avoid doubling text already in the capture.
- **Three examples.** Give each spoken example a distinct visual action. A window can rise from a stack, letters can turn around a shared axis and film can travel through a gate. Pull the three resulting images back into a single arrangement. Check that each label stays readable through the overlap.
- **Show how it was made.** Start with the complete shot, separate background, subject and type in depth, then reassemble them. If showing an illustrative timeline, populate it with frames from the actual edit. Describe the real workflow truthfully. An animated timeline does not establish which application or skill was used.
- **Payoff.** Return to the speaker for the request. Let the key word arrive on the spoken cue. Keep the mouth, keyword and brand clear of each other. A short held expression can cover a music tail once speech ends.

## Finishing checks

Use directional or sampled motion blur on moving layers. Keep stationary labels sharp. Never sample across a hard cut. For a post-render velocity pass, check fine hair, high-contrast lettering and object edges for ghosting. Restrict color separation to brief motion accents. Watch at phone size, then inspect every frame around collisions, matte changes and product reveals.

Listen for speech first. Place the peak of a movement sound at the visual arrival, including its recorded lead-in. Let the music or dialogue carry some cuts alone. Check that the final voice syllable survives the end hold. Compare the references and export side by side for the direction of movement, reading time and where the eye lands.
