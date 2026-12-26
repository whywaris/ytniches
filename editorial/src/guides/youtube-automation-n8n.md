---
title: "YouTube Automation With n8n: Build a Video Review Workflow"
description: "Build an n8n workflow that checks a video’s review fields, routes incomplete records to Hold and shows a private preview. Includes sample JSON and failure cases."
category: "YouTube Automation"
draft: false
---

Imagine receiving five video exports on a Friday afternoon. Four have notes about music permission. One has a blank field. The safest place to catch that omission is before anyone opens an upload screen.

This exercise builds a small n8n workflow that checks a fictional episode record and returns either HOLD or REVIEW. Nothing goes to YouTube. You can inspect every result in the workflow editor without adding credentials, sending messages or publishing a video.

## What you are building

Create a new workflow in an n8n environment you control. Keep it in manual testing while you work. The workflow uses five nodes. Three form a straight line and the final two sit on different branches.

|Node name|Node type|Job|
|---|---|---|
|Run a test|Manual Trigger|Start one deliberate execution|
|Practice episode|Edit Fields|Supply a known input|
|Ready for human review?|If|Check the required values|
|Preview|Edit Fields|Show the review message|
|Hold|Edit Fields|Show an incomplete-record message|

This separation matters. A passed check means the supplied record meets a few simple rules. It says nothing about the actual quality of the footage or the validity of a music license.

## Step 1. Set up the manual trigger

Add a [Manual Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.manualworkflowtrigger/) to the canvas. Name it Run a test. A manual trigger is useful because you decide when the workflow runs and can inspect each execution before trying another input.

Add an [Edit Fields node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.set/) after the trigger and name it Practice episode. Depending on the version, the editor may label this node Set or Edit Fields. Use JSON mode for the following practice record or enter each field individually in manual mapping.

~~~json
{
  "episode": "Paper-014",
  "version": "v3",
  "reviewer": "Sam",
  "rights": "checked",
  "captions": "checked",
  "master": "Paper-014-v3.mp4"
}
~~~

Execute the step. Confirm the output shows one item with six separate strings. If you see a single string containing curly braces, the next node cannot address the fields individually. Switch to the JSON input mode or map them as separate string fields.

## Step 2. Configure the decision

Connect an [If node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.if/). Use the option that requires all conditions to pass. Select string comparisons for this record. Test each required field with the expression editor. The expressions below return an empty string for absent text, so a missing value cannot pass a presence test.

|Expression|Condition|Expected value|
|---|---|---|
|`{{ String($json.episode ?? "").trim() }}`|Is not empty|—|
|`{{ String($json.version ?? "").trim() }}`|Is not empty|—|
|`{{ String($json.reviewer ?? "").trim() }}`|Is not empty|—|
|`{{ $json.rights ?? "" }}`|Equals|checked|
|`{{ $json.captions ?? "" }}`|Equals|checked|
|`{{ $json.master ?? "" }}`|Equals|`{{ $json.episode + "-" + $json.version + ".mp4" }}`|

For the final comparison, set both sides to expression mode. If you type the braces into a fixed text field, the comparison may literally look for a filename containing braces. Inspect the preview. With the sample data, both sides should show Paper-014-v3.mp4.

Keep the values case-sensitive for the exercise. If you later permit multiple spellings, document the mapping and reject unknown ones. A free-form value such as “almost checked” should never pass a test intended for “checked.”

## Step 3. Make the two outcomes observable

Connect the true output to a second Edit Fields node named Preview. Add a result field with the fixed string REVIEW. Add a summary field using the following expression.

`{{ $json.master + " is waiting for " + $json.reviewer }}`

Connect the false output to a separate Edit Fields node named Hold. Set result to HOLD and add a message asking the operator to inspect the episode, version, reviewer, permissions, captions and filename. Include the original fields in the output if you want to diagnose the failed check without going back to the previous node.

Run the workflow manually. For the supplied record, expect the Preview branch with the file name and Sam. Verify the current execution rather than reading an output left over from a previous test.

## Step 4. Run a failure test matrix

Change only one field at a time. Restore the baseline before the next row. Keep each expected result beside the observed one in a small log.

|Change|Expected branch|Reason|
|---|---|---|
|Leave the original record intact|REVIEW|All required values match|
|Set reviewer to three spaces|HOLD|Trimming removes the apparent name|
|Remove captions entirely|HOLD|No verified caption state|
|Set rights to pending|HOLD|The value is different|
|Change version to v4 only|HOLD|The filename still identifies v3|
|Update the filename and version together|REVIEW with the original checks|Exposes the need for version-specific approval|

The last case is deliberately uncomfortable. The simple rule trusts the supplied check values. It has no memory of which version someone watched. Solve that problem before using a similar process on real records.

## Step 5. Bind the checks to an export

Add two new fields called rightsFor and captionsFor. For the practice record set each to Paper-014-v3.mp4. Add two equality conditions comparing each field to master. Now change the version and filename to v4 while leaving the two review references unchanged. The result should be HOLD.

In a production system, filenames alone can be overwritten. Use an immutable file version or a unique review record linked to an exact asset. Have the reviewer record the check, and prevent the draft generator from writing its own approval.

[n8n data pinning](https://docs.n8n.io/data/data-pinning/) can help you keep a test input consistent during development. Unpin it when testing changes to upstream records. Pinned data is a development feature and does not stand in for a production data source.

## What changes when you add a schedule?

The [Schedule Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/) uses workflow or instance time zone settings. Before scheduling anything, define where real records come from, how duplicates are handled and who checks failed runs. A timer that repeatedly reads the same practice record just creates copies of the same task.

The [YouTube node](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.youtube/) offers video and playlist operations. None is needed for this exercise. Keep the release decision separate from review routing, especially if a workflow can change a channel visible to the public.

## Perform a two-item acceptance test

Once the single practice record behaves as expected, create a second test record with a different episode ID. You can run the examples separately with the manual trigger. If you already have an upstream step supplying multiple items, examine the item count on each output.

Use Paper-015, version v1, with reviewer Jo. Set master to Paper-015-v1.mp4 and both status fields to checked. Set rightsFor to the correct file but leave captionsFor pointing to Paper-014-v3.mp4. That small inconsistency represents a real mistake someone can make when copying a spreadsheet row.

The original complete episode should reach Preview. The new episode should go to Hold because its caption reference belongs to a different file. If both go to Preview, inspect how the conditions refer to the current item. A fixed value copied from a sample preview can look correct during the first test and fail when the second item arrives.

### Keep a record of expected and actual behavior

Save the two sample records together with the version of the workflow you tested. Record which node first detected the mismatch and what the operator saw in the Hold output. If the message simply says “failed,” make it easier to diagnose. Include the episode ID and the names of the fields to inspect. Keep private file paths and sensitive details out of messages intended for a wider audience.

After correcting captionsFor, run the same two examples again. Both should now reach Preview. Then remove the reviewer's name from the second record and confirm that it returns to Hold. This sequence demonstrates recovery as well as rejection.

### Know what remains outside this test

The workflow does not authenticate the reviewer, inspect a video file, verify a license or preserve approval history. It also has no external record of previous runs. Repeating the test will produce another preview. If you later replace that preview with a task creation step, implement duplicate protection before using real records.

Keep the demonstration version separate from the connected one. This gives you a safe place to reproduce an unexpected condition without accidentally creating a new external task.

## Troubleshooting questions

### Why does everything go to Hold?

Inspect the item immediately before the If node. Check field spelling, types, leading spaces and whether expression mode is enabled. Rebuild one condition at a time until you identify the mismatch.

### Does REVIEW mean the file exists?

No. This workflow checks text. A separate authorized file lookup would be necessary to establish whether a file exists and can be opened. A person still needs to watch it.

### How should I test a renamed field?

Change reviewer to reviewerName in the practice record without updating the condition. Confirm that the item goes to Hold. Then update the mapping deliberately and repeat the original test matrix before accepting the new input format.

### Can I run this on several videos at once?

Test one first. Then supply multiple independent items and verify that each result references its own episode. Do not assume a correct first row proves the remainder are mapped properly.

Finish by saving the passing record, a failing record and the expected branch for each. When the workflow changes, you can rerun the same test before giving it a real job.
