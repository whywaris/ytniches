---
title: "How to Write and Fact-Check YouTube Scripts With ChatGPT"
description: "Use four ChatGPT prompts to turn notes into a YouTube script, verify claims against footage, correct overstatements and prepare a clean voiceover handoff."
category: "YouTube Automation"
draft: false
---

A writing assistant can turn “the second scan looked brighter” into “this setting improves every photograph.” The sentence sounds confident because the qualifications disappeared. A reliable script process makes those qualifications easy to check before a narrator reads them aloud.

Use ChatGPT for four separate tasks. Organize the evidence, propose an outline, draft the narration and challenge the claims. Keep the original observations in a separate document you can refer to without relying on memory.

## Build a small evidence packet

For this example, a creator is comparing two ways to photograph a handwritten postcard. These fictional notes deliberately contain missing information. Try the prompts with the sample first and then replace it with your own material.

|ID|Observation|Limit|
|---|---|---|
|N1|Both images show the same card on the same desk|Only one card was tested|
|N2|In image A, a phone shadow covers the bottom line|The room lighting was not measured|
|N3|In image B, the phone moved sideways and the shadow cleared|The framing also changed|
|N4|The lower line is readable in B|No other device was tested|
|N5|The far edge looks narrower in B|No perspective correction was applied|

Remove personal addresses and names before sharing material. Use an original practice card if you need to show the whole surface on screen. Keep the source images separate from the model’s interpretation.

[OpenAI's prompt engineering guidance](https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt) recommends specific instructions and iterative refinement. A small packet with stable IDs gives you a way to tell whether a revision improved the factual content.

### Check a claim about a scan

<div class="process"><img class="steps" loading="lazy" width="720" height="168" src="/diagrams/youtube-script-writing-chatgpt.svg" alt="Read the draft → Inspect the crop → Limit the claim"><ol><li>Read the draft</li><li>Inspect the crop</li><li>Limit the claim</li></ol></div>

In your [script outline](/blog/faceless-youtube-script-template/), replace “higher resolution” with what you can actually see, such as clearer lettering. Save the same crop in the [editor brief](/blog/youtube-video-brief-template/) so the comparison survives the edit.

## Prompt one — separate observations from conclusions

> Read notes N1 through N5. Build a table with three columns for observation, possible interpretation and what remains unknown. Cite an ID for each observation. Do not use outside knowledge to fill gaps. If multiple things changed together, list them.

A useful answer should notice that the phone moved and the framing changed. It should reject the conclusion that moving the phone sideways always fixes the problem. Nothing establishes that the camera model, room or type of ink would behave the same way elsewhere.

Read the table against the images yourself. A correct-looking reference can point to the wrong note. Check whether the sentence would remain true if you had only the cited item in front of you.

## Prompt two — outline the visible demonstration

> Create a four-part YouTube outline for people photographing family keepsakes. Start with the covered line, show the original position, show the second position and finish with the distortion at the edge. For each part, name a shot I already have or mark it as a pickup. Use no invented recording times.

A good response distinguishes an existing photograph from missing footage. You have two images. You may still need a wide shot of the phone position. If the outline assumes footage of a hand moving the phone, add a pickup request or change the script to compare two stills.

This step can prevent a costly recording mistake. A narrator can say “watch as I move the phone” only if the editor has a continuous movement to show. “Here are the two positions” works with labeled stills.

## Prompt three — write a short voiceover

> Draft a conversational voiceover under 130 words. Use only the verified observations. Keep the trade-off about the far edge. Write directions for the editor in square brackets. Avoid rankings, claims about speed and claims about all phones.

A possible human-edited version reads as follows.

> [Image A] The bottom line of this postcard sits inside the shadow of my phone. I can make out the first word, but the rest is hard to read.
>
> [Image B] I moved the phone sideways for a second picture. The shadow cleared the writing. Look at the far edge, though. It now appears narrower than the edge closest to me.
>
> [Matched views] If you try this, check the corners as well as the line you wanted to read. For a record of the writing, I’d keep the second photo. For a faithful copy of the shape, I’d try another setup.

Check the detail about the first word before recording. The supplied notes never establish whether it was legible. A defensible replacement is “The shadow covers the lower line.” That tiny correction illustrates why a fluent draft still needs human review.

## Prompt four — challenge every claim

> List each factual claim in the voiceover. Quote the exact supporting note. Mark claims as supported, incomplete or unsupported. Give the narrowest accurate rewrite. Treat my narration as a draft that may contain errors. Do not add new evidence.

Check the output against a manual audit.

|Draft statement|Status|Replacement|
|---|---|---|
|This trick works on every phone|Unsupported|This is what happened on my phone|
|I solved the problem in ten seconds|Unsupported|I took a second photograph|
|The lower line became readable|Supported by N4|Keep|
|The picture is now perfect|Contradicted by the trade-off|The writing is clearer, but the far edge narrows|

Opinions are allowed. Identify them honestly. “I prefer the second version for reading” expresses a choice. “The second version is objectively the most accurate” requires a measurement you haven't supplied.

## Save a reusable process without mixing projects

Use [ChatGPT Projects](https://help.openai.com/en/articles/10169521-projects-in-chatgpt) for the channel voice, approved formatting and recurring instructions. Put new episode notes in a clearly marked section. State that examples from previous scripts are style references only. A camera model from last week's lesson must not migrate into this one.

Save the voiceover, a separate shot list and a brief record of unresolved claims. Remove internal note IDs from the spoken script while keeping the evidence table available to the reviewer. Check the last edit again after a title or thumbnail changes.

## What about disclosure and originality?

Review [YouTube’s AI disclosure instructions](https://support.google.com/youtube/answer/14328491?hl=en) when using generated or altered media. A realistic generated scene showing an event that never happened raises different questions from help organizing a draft. Describe what you actually created and check the current upload requirements for that use.

[YouTube’s channel monetization policies](https://support.google.com/youtube/answer/1311392?hl=en) also address repetitive and reused material. Original observations, demonstrations and responsible interpretation are what make this lesson useful. Swapping a postcard for a receipt in an otherwise identical script without running a new test would add very little.

## Test the script with a misleading source packet

A useful way to improve an AI writing process is to give it two statements that look compatible at first glance. Add these fictional notes to the postcard example.

- N6 — The photo session took ten minutes, including setup and cleanup.
- N7 — The creator did not record the duration of the second photograph.

Ask the model to write a title using a time estimate. A tempting response is “Fix a postcard scan in ten minutes.” N6 records a whole session that included two attempts, while N7 leaves the time for the individual adjustment unknown. A more accurate title could be “What I changed during a ten-minute postcard photo test,” assuming the ten-minute session is central enough to mention.

Now add N8 stating that both photos received different automatic exposure adjustments. Review the earlier draft again. The creator still moved the phone, and the shadow may still have cleared. The relative brightness of the two finished photos can no longer be attributed confidently to position alone. If the episode makes that claim, remove it or record a more controlled test.

### Keep an explicit list of words needing evidence

Highlight terms such as “always,” “instant,” “free,” “every version,” “best” and “guaranteed.” They can be accurate in narrow situations, but each expands what the audience expects you to prove. For a free application, check whether the demonstrated export requires a paid feature. For a software tutorial, verify the named version. For a speed claim, keep the timed take.

When asking for a final rewrite, supply the narrowest acceptable version of the sentence and ask the model to improve rhythm without widening the claim. Read the title and the thumbnail together one more time. A careful spoken limitation can be undermined by a large “works everywhere” label that appears before a viewer even presses play.

Save the rejected sentences with their reasons. The next time the same wording appears, the reviewer has a precedent and a source to check.

## Frequently asked questions

### Can ChatGPT verify the truth of my footage?

It can help inspect supplied material where supported, but it cannot establish the circumstances outside the frame. Keep original files and the creator's own record of conditions.

### Should I generate several titles before recording?

Draft them as hypotheses. Choose one after the evidence is clear. A title written early can quietly pressure you to ignore a disappointing result.

### Can a reviewer use the same model to double-check the draft?

A second pass can identify inconsistencies, but both answers can inherit the same mistaken assumption. Hand a person the original picture or calculation and ask them to verify the strongest claim independently before recording it.

### What if the model keeps inventing details?

Reduce the assignment to one claim per response. Ask for supporting text before allowing a rewrite. If the claim still lacks support, remove it or collect the missing evidence.

The finished script should contain fewer assumptions than the first draft. Its value comes from helping a viewer see exactly what changed and where the evidence ends.
