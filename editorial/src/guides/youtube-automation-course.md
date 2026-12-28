---
title: "Free YouTube Automation Course: Build Your First Workflow"
description: "Complete seven practical lessons using a sample channel, a production board, a test script and a private rehearsal. Includes a final assessment and answer key."
category: "YouTube Automation"
draft: false
---

By the end of this free YouTube automation course, you'll have one complete practice episode, a reusable production board and a list of decisions you want to keep in human hands. You can finish the exercises with a phone or screen recorder, a spreadsheet and a video editor you already know.

The class project is a two-minute lesson called “Find the duplicate photo without deleting the original.” You'll work with copies of three pictures you own. The goal is to teach someone to compare files safely. No public upload, paid subscription or channel access for a contractor is required.

## Before class — build a practice folder

Choose three visibly different photographs you took. Copy them into an empty folder and duplicate one of those copies. Rename the four practice files Lake, Hill, Path and Bridge. Make Bridge the duplicate of Lake. Keep the originals outside the practice folder.

Open the folder in a thumbnail view and check that no personal path, location data or account name will be visible on camera. If necessary use simple drawings of three shapes instead. The exercise works the same way.

|Lesson|What you'll produce|Suggested time|
|---|---|---|
|1. Map the work|A five-stage board|15 minutes|
|2. Write a brief|One verifiable promise|15 minutes|
|3. Plan the recording|A two-minute script|25 minutes|
|4. Capture evidence|A clean screen recording|25 minutes|
|5. Automate one check|A working spreadsheet rule|20 minutes|
|6. Review the export|A corrected private master|20 minutes|
|7. Rehearse release|A release record and debrief|15 minutes|

These times are a planning exercise. Repeat the recording if a viewer cannot see the step that proves your point.

### A rehearsal with one file

<div class="process"><img class="steps" loading="lazy" width="720" height="168" src="/diagrams/youtube-automation-course.svg" alt="Record a take → Label the export → Ask for approval"><ol><li>Record a take</li><li>Label the export</li><li>Ask for approval</li></ol></div>

Send a reviewer only the project sheet. If they need to ask which export to watch, put the file link beside the version field and repeat the exercise.

## Lesson 1 — map the work before choosing software

Draw five columns on paper or create a Status field in your sheet. Use Idea, Brief ready, Recorded, Reviewed and Released. Create a row for Photo 01 and put it in Idea. Moving a row means something verifiable changed.

Write an entry rule for each stage. Brief ready requires an audience and an outcome. Recorded requires footage that opens and plays. Reviewed requires a second viewing of the exact export. Released requires a deliberate publication decision and confirmation. For this private class project, stop at Reviewed and keep a separate rehearsal note.

**Exercise.** Imagine you recorded the entire lesson but the cursor is missing. Where does the row belong? Keep the recording, add a note about the missing pointer and return to Brief ready if the next action is a retake. A file on disk alone doesn't make it usable.

## Lesson 2 — write a brief another person can check

Write the promise in one sentence. “A first-time computer user can identify which two practice pictures show the same scene while keeping all four files.” Now state the boundary. Matching pictures by eye cannot prove that two files are identical at the byte level.

That boundary changes your title. “Spot the repeated photo in a folder of four” is accurate. “Find every exact duplicate on your computer” promises a much larger task. Choose the first before recording.

Give the reviewer three checks. Can they see all four file names? Can they compare Lake and Bridge at a useful size? Can they confirm all four files remain at the end? The reviewer now knows what would count as a failure.

## Lesson 3 — turn the brief into a timed script

Read the following script against your screen. Fill the pauses by actually performing the task. If the demonstration takes less time, shorten the episode. The times give you room to work.

|Time|What the viewer sees|What you say|
|---|---|---|
|0–12 seconds|Four thumbnails|“Two pictures show the same lake. Their names are different.”|
|12–32 seconds|The practice folder|“These are copies. We’ll leave every file in place.”|
|32–52 seconds|Larger thumbnails|“Increase the preview size until you can see the shoreline.”|
|52–82 seconds|Lake and Bridge side by side|“Compare the bend in the shore and the tree at the edge.”|
|82–105 seconds|A similar but distinct photo|“A similar color alone would be a weak match.”|
|105–120 seconds|All four files|“Lake and Bridge show the same scene. All four pictures are still here.”|

Change the visual clues to match your own images. If you use shapes, compare the number of corners and the position of a small mark. Check the result without sound. A learner should still be able to locate both files.

## Lesson 4 — record evidence that survives a small screen

If you're using OBS, the [official Quick Start Guide](https://obsproject.com/kb/quick-start-guide) walks through configuration, sources and audio. Add the window you intend to record. Confirm the preview includes the names and no unrelated windows. Make a short local recording before attempting the full take.

Play the test at phone size. If the names disappear, enlarge the folder view or record a smaller region. Check whether opening a preview moves it outside the captured window. A single-window capture can miss a separate image viewer.

Record the full sequence once without narration. Then narrate against playback. This separates mistakes in the demonstration from mistakes in the wording. Save both tracks and keep the clean screen capture available for corrections.

## Lesson 5 — automate a check that cannot publish anything

Create a second tab named Review. Put Episode in A, Picture check in B, Sound check in C, Rights check in D and Result in E. In the first data row enter Photo 01. Set B through D to use the values Pass or Hold.

In E2 enter `=IF(AND(B2="Pass",C2="Pass",D2="Pass"),"Ready for review","Hold")`. Some spreadsheet locales use semicolons between arguments. Copy the rule only to rows with actual episodes.

Try these cases before using the rule on your work.

|Picture|Sound|Rights|Expected result|
|---|---|---|---|
|Pass|Pass|Blank cell|Hold|
|Pass|Hold|Pass|Hold|
|Pass|Pass|Pass|Ready for review|

Change a passing field back to Hold and confirm the result updates. You have built a small automation. Its job is to prevent a missing value from blending into a busy spreadsheet. It has no permission to upload or release anything.

## Lesson 6 — inspect the finished file

Export the lesson. Watch it through once without pausing, then repeat the comparison at normal speed. Check that the name you hear matches the file on screen. A wrongly labeled still can survive several rounds of script review.

Add a caption track or prepare a timed caption file. [YouTube’s caption instructions](https://support.google.com/youtube/answer/2734796?hl=en) describe upload and manual options. Correct file names by hand. “Break” in place of “Bridge” is especially confusing when the viewer is looking for a label.

Give the export a version name such as Photo-01-v2. Record the name beside the review result. If you change even one picture after approval, clear the affected check and review the new version. Keep the earlier file until the correction has been verified.

## Lesson 7 — rehearse release without going public

Write the intended title, description, visibility, owner and time zone into a release note. For this exercise, write “Private rehearsal only” across the top. Keep the file local if you prefer. You can practice the entire handoff without sending the video anywhere.

When you eventually publish a real episode, [YouTube’s scheduling instructions](https://support.google.com/youtube/answer/1270709?hl=en) explain the date, time and time zone controls. A scheduled upload can become public automatically. Avoid scheduling anything during this practice exercise.

Ask a friend to locate the reviewed file using your notes. If they select a draft, your folder or naming system needs work. That is precisely what the rehearsal is designed to reveal.

## Final assessment and answer key

**Question 1.** A reviewer approved version two. You corrected the opening in version three. Which version has approval?

Only version two. Version three deserves a fresh review covering the change and any affected timing, including captions.

**Question 2.** The sheet says Ready for review. Can a workflow mark the lesson public?

No. The sheet has checked three entries. A named person still needs to examine the export and authorize any release. That separation protects against accidental publication.

**Question 3.** A viewer says the photos look identical. Can the description claim that the files have identical contents?

No. The exercise establishes visual similarity. Different sizes, crops or metadata can remain. Keep the claim within what the lesson demonstrates.

## Completion standard

Put the folder, brief, export, captions and review log together. Ask a second person to open the folder and identify the approved version without sending you a message. Have them name one thing the lesson proves and one thing it leaves unknown. If they can do all three, you have successfully transferred both the file and its meaning. Save that folder as a reference example for the next trainee.

## Your second assignment

Repeat the workflow with a new problem. Try finding a missing image in a presentation or sorting mock event pictures into folders. Keep the same board and test rule. Replace the demonstration, script and checks with ones that match the new task.

Compare the time saved on organization with the time spent maintaining the board. If the board created extra work, remove a field before adding another tool. The [automation software comparison](/blog/youtube-automation-software/) can help you decide what to change. For a team project, see [how to run a YouTube automation business](/blog/youtube-automation-business/).
