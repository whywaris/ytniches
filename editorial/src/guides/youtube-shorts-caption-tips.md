---
title: "How to Caption YouTube Shorts Without Hiding the Action"
description: "Create readable captions for YouTube Shorts with timed text examples, safe placement tests and fixes for overlapping subtitles, wrong numbers and rushed cues."
category: "YouTube Shorts"
draft: false
---

A perfect transcript can make a terrible caption track. Put “pull the blue thread under the loop” over the knot and the viewer has to choose between reading the sentence and seeing the movement.

Good captions let someone follow the lesson with the audio muted. They also leave the important part of the picture visible. Plan them alongside the edit and check them again after the Short enters the player.

## Choose between embedded text and selectable captions

Embedded text forms part of the picture. Use it for a short label, measurement or essential visual cue that belongs next to an object. A selectable caption track represents speech and meaningful sound. People can turn it on through the player.

A Short can use both. Avoid burning an entire transcript into the image and then placing a second identical track over it without checking the result. The interaction between the layers can be more distracting than either layer on its own.

Captions on a vertical clip compete with hands, faces and playback controls. Choose their position after you know where the action travels.

### Draw an action map

Scrub through the clip and mark the highest and lowest points reached by your hands. In a bracelet tutorial, the knot might move from the middle to the top. Reserve a clear strip and preview it with the app controls visible.

### Break text by meaning

Keep “Pull the blue thread” together. Place “under the loop” on the next line if needed. Check technical words manually and identify relevant sounds such as a clasp snapping shut.

### Review both caption layers

Burned-in text stays on the picture. A separate caption track can be switched on by viewers. Preview both together to catch collisions. Test with sound off and correct timings before export.

### Protect the key word

<div class="process"><img class="steps" loading="lazy" width="720" height="168" src="/diagrams/youtube-shorts-caption-tips.svg" alt="Read the phrase → Check the action → Split at a pause"><ol><li>Read the phrase</li><li>Check the action</li><li>Split at a pause</li></ol></div>

Return to your [shot plan](/blog/youtube-shorts-storyboard/) when a caption hides the crossing cord. For a [silent tutorial](/blog/youtube-videos-without-talking/), repeat the test without relying on a voice to supply the missing direction.

## Write captions around complete thoughts

Take the sentence “Before you tighten it, pull the striped cord beneath the loose loop and keep the short end visible.” The viewer needs to understand three decisions. Divide the instruction where the movement changes.

|Time in this example|Caption|Picture|
|---|---|---|
|0:00–0:02|Before you tighten it…|Open loop held still|
|0:02–0:05|Pull the striped cord under the loop.|End passes underneath|
|0:05–0:08|Keep the short end visible.|Thumb moves away|
|0:08–0:10|[Clasp clicks]|Clasp closes and stays shut|

These timings are a rehearsal example. Adjust them to the actual performance. A caption that gives away the next action too early can confuse someone following along. A caption that arrives after the movement can be equally unhelpful.

Keep quantities next to units. Break a long phrase at a natural pause instead of separating a person's name or a menu command. If a sentence is too fast to read accurately, consider revising the voiceover or extending the shot. Removing words that change the meaning is a poor shortcut.

## Build a small timed caption file

For a local rehearsal, copy this example into a plain UTF-8 text file with an .srt extension. Each block has an index, a start and end time, and the text to display. Blank lines separate the cues. Replace the sample timing with the timing of your own recording.

~~~
1
00:00:00,000 --> 00:00:02,000
Before you tighten it…

2
00:00:02,000 --> 00:00:05,000
Pull the striped cord under the loop.

3
00:00:05,000 --> 00:00:08,000
Keep the short end visible.

4
00:00:08,000 --> 00:00:10,000
[Clasp clicks]
~~~

The final sound cue belongs only if a meaningful click occurs. When a speaker changes off camera, make the identity clear where needed. Represent relevant sounds accurately. Keep decorative effects out of the way of essential speech.

### A caption that overruns the frame

We measured the second cue above in Chromium using Canvas text measurement with bold 20 px Arial. On a 360 px canvas, reserving 24 px on each side leaves 312 px for type.

|Caption line|Measured width|
|---|---:|
|Pull the striped cord under the loop.|343 px|
|Pull the striped cord|193 px|
|under the loop.|144 px|

The single line exceeded the available width by about 31 px. Breaking after “cord” keeps the object together and leaves space on both sides. Keep both lines inside the original three-second cue. This measures one font configuration for text you burn into a video. Selectable captions can wrap differently in YouTube’s player.

[Download the four-cue SRT example](/resources/cord.srt) and replace the times with those of your own demonstration.

## Add and review the track in Studio

Follow [YouTube’s captions and subtitles instructions](https://support.google.com/youtube/answer/2734796?hl=en). In Studio, open Subtitles, select the video and confirm the language. Add a subtitle track. For a timed file, choose the upload option with timing. You can also enter text manually or use supported synchronization options.

Watch the preview, correct the timing and confirm the intended track is published when you're ready. If automatic captions are available, review them in full. A number, proper name or technical term can be wrong even when the rest of a sentence looks natural.

Check the playback after a trim. Removing a two-second introduction from the picture while leaving an old SRT file unchanged shifts every later cue. If the problem begins halfway through the clip, look for an edit at that point instead of shifting the entire file.

## Test placement against the actual player

Open the finished Short on a phone. Check the title area, bottom controls and the controls on the side. Interfaces and display sizes vary. A fixed pixel margin copied from someone else's screenshot can't guarantee a clear view everywhere.

Pause on the frame with the longest line, the highest hand movement and the most detailed object. Check all three with selectable captions enabled. For an embedded label, move its position or shorten it if it collides with the other layer. For selectable text, adjust the composition of the underlying shot where needed.

[YouTube’s current Shorts format guidance](https://support.google.com/youtube/answer/15424877?hl=en) covers qualifying square and vertical videos. If you crop the same footage into both shapes, review the position of every embedded label in each export.

## Repair the errors that matter most

|Error|Why it matters|Fix|
|---|---|---|
|“Fifteen” becomes “fifty”|The instruction changes|Compare against the original recording and measurement|
|A speaker says “don't” but the caption omits it|The meaning reverses|Review negative instructions manually|
|Words cover a knot|The action disappears|Move the text or change the crop|
|A silent pause contains an old instruction|The viewer repeats a step|Shorten the cue|
|Every word appears separately|Reading competes with watching|Group a natural phrase|

## Troubleshoot a caption file that drifts out of sync

A common mistake is to correct every line separately when the whole track is offset by the same amount. Start with three moments that are easy to recognize. Listen for a distinct opening word, a sound near the middle and a final instruction. Compare the playback time of each event with the corresponding caption.

|Observation|What may have changed|First thing to inspect|
|---|---|---|
|Every cue appears two seconds late|The introduction was shortened|Compare the rough cut and final starting point|
|The first half matches and the rest is early|A new shot was inserted|Find the edit before the first incorrect cue|
|The delay increases gradually|The media duration changed|Compare the total duration of the source and export|
|Only one sentence is late|One caption has the wrong time|Review that cue and its neighbors|

For the sample cord lesson, imagine the opening pause is shortened by half a second. If the picture and narration were trimmed together, the rest of the old caption file may now be late by half a second. Correct a copy of the track and inspect its beginning carefully. A cue cannot begin before playback starts. A line that originally began at zero may need a shorter display time or new wording.

### Try the lesson with a viewer who uses captions regularly

Ask them to watch once naturally before asking about specific lines. A viewer who reports that they missed the final knot may have been reading the preceding caption. Watch the eye movement required between the cord, the instruction and the clasp. If the viewer must cross the entire frame three times in a second, separate the events or give the final action a longer hold.

Ask whether the sound cue makes sense without hearing the clip. A vague “[click]” could describe a tool, a camera shutter or the clasp. Where the source matters, write “[clasp clicks shut]” if it accurately describes the recording.

Save the corrected file alongside the exact export it matches. When you create a shorter variation later, duplicate both items together. The original pair provides a reliable starting point and a way to check where the new timing begins to differ.

## Frequently asked questions

### How many words should I put on a line?

Use the actual viewing width and the time available. A short technical term can need more attention than a familiar phrase. Ask someone unfamiliar with the subject to read and perform the action.

### Can I rely on music for a sound cue?

If a beat tells the viewer exactly when to move, add a visual marker as well. Music may be muted. The instructional meaning should still survive.

### Do sound effects need captions?

Include the sounds a viewer needs to understand the event. If a faint click confirms that a part engaged, describe the click and show the part staying in place. A decorative whoosh between two views rarely carries the same meaning.

### Should I translate embedded words?

Keep a clean source version with editable labels. For languages with different text lengths, test the translated layout instead of shrinking everything automatically. A separate track can handle speech in different languages more flexibly.

Finish by giving the muted clip to someone with two cords. Watch whether they can complete the step before you explain anything. That is the test the transcript alone cannot pass.
