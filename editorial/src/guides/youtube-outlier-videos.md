---
title: "YouTube Outlier Videos: Calculate a Baseline and Test the Idea"
description: "Identify a YouTube outlier video using a median baseline, spreadsheet formulas and equal-age views. Investigate traffic sources before planning a follow-up."
category: "Niche Research"
draft: false
---

A tutorial with 1,500 views might be the strongest episode on a small channel and a disappointment on a larger one. An outlier is unusual relative to a comparison group you define. The quality of that group matters more than the multiplier in a dashboard.

This guide uses a simple ratio to flag videos worth investigating. It is a descriptive editorial tool. It does not estimate the probability of another hit or claim statistical significance.

## Define a fair baseline

Choose a format, age and audience before opening the top-performing video. For instance, use the first seven days of each of your last five regular long-form drawing lessons. Exclude a live workshop and a product trailer if they have different purposes. Write the exclusion rule before seeing the result.

Use [YouTube Studio’s Advanced Mode](https://support.google.com/youtube/answer/9717005?hl=en) to examine groups, individual videos and time ranges. Record the observation window explicitly. If an episode went live yesterday, keep its seven-day cell blank. A zero means you actually observed a full window with no views.

An outlier video performs unusually well against a chosen baseline. The comparison becomes meaningful when the videos had similar time to collect views.

### Calculate a typical result

Suppose five previous tutorials received 400, 450, 500, 550 and 6,000 views in their first seven days. The middle value is 500. A new tutorial with 1,500 views in seven days reached three times that median. The mean of 1,580 would tell a very different story.

### Check what drove it

Look at traffic sources. A newsletter mention might explain the jump. Compare the opening, topic and title with the typical episodes before crediting the thumbnail. Use your own analytics for equal-age counts. Public lifetime totals rarely provide that precision.

### Test one explanation

If the unusual upload compared two methods directly, repeat that structure on another familiar task. Choose the observation window before publishing and record the result even if it disappoints.

### An unusually popular lesson

<div class="process"><img class="steps" loading="lazy" width="720" height="168" src="/diagrams/youtube-outlier-videos.svg" alt="Typical 300 → Candidate 1,500 → Ratio 5×"><ol><li>Typical 300</li><li>Candidate 1,500</li><li>Ratio 5×</li></ol></div>

Check [similar channels](/blog/how-to-find-similar-youtube-channels/) for the same jump. If it appears across several creators in one week, [inspect the seasonal trend](/blog/how-to-use-google-trends-for-youtube/) before repeating the title.

## Build a sheet that can catch its own mistakes

Put titles in column A and first-week views in column B. Use rows 2–6 for the five historical videos. Put the candidate in row 7. In C7 use the formula below.

`=IF(COUNT(B2:B7)<6,"Incomplete",IF(MEDIAN(B2:B6)=0,"Check baseline",B7/MEDIAN(B2:B6)))`

The count checks that all six values are numeric. The second condition prevents a division by zero. Format a numeric result with one decimal place and read 3.0 as three times the baseline. Keep the cell numeric for sorting.

|Candidate views|Baseline median|Ratio|Interpretation|
|---|---|---|---|
|250|500|0.5|Half the usual first-week views|
|500|500|1.0|Matches the median|
|1,500|500|3.0|Three times the median|
|1,500|1,200|1.25|A much smaller difference with a newer baseline|

A ratio of three means the result is 200% above the baseline. Calling it a 300% increase would add the baseline twice. In a report, “three times typical views” is often clearer.

## See how sensitive the result is

Take the candidate with 1,500 views. Suppose your five most recent comparable lessons earned 850, 950, 1,200, 1,250 and 1,300. The new median becomes 1,200. The same candidate now looks like a modest improvement.

What changed? The channel may have grown, the audience may have shifted or the original sample may have reached too far back. Keep the date and matching rule beside every ratio. A screenshot of a multiplier without a baseline is difficult for another person to interpret.

For a brand-new channel with two videos, report the actual numbers and differences. A ratio can still be calculated, but a single weak upload can make the next one look extraordinary. Wait for more comparable observations before treating a pattern as stable.

## Investigate four explanations

### More people encountered the video

Check your own traffic sources and impressions. A link from a large newsletter can change the audience overnight. The [YouTube Content report](https://support.google.com/youtube/answer/12942217?hl=en) helps separate how people encounter the work from what they do afterward. Recorded impressions do not cover every possible view source.

### The title made the result easier to understand

Compare two titles side by side. “Drawing practice, week eight” expects someone to know the series. “Why both eyes look different in a portrait” describes a recognizable problem. A better response could reflect the subject as much as the wording. Save both explanations.

### The demonstration kept viewers through the hard part

Inspect [audience retention](https://support.google.com/youtube/answer/9314415?hl=en) around the correction. A spike could reflect a viewer replaying a helpful step or trying to understand a confusing one. Read the questions beneath the video. A cluster of requests for a slower shot suggests a different response from a request for another example.

### Timing brought an unusual group

An illustration challenge can drive a burst of interest in October. Compare past event periods where possible. If the subject depends on an annual challenge, add a reminder to revisit it before next year rather than immediately rebuilding your channel around it.

## Design a follow-up that can teach you something

Suppose the unusual portrait video compared a failed sketch with a corrected one. Keep the original drawing format and choose another familiar problem, such as a mouth drifting away from the centerline. Use the same failed-versus-corrected structure. Record the intended evaluation window before release.

Write down what would change your mind. If the new lesson attracts typical views but viewers repeatedly mention the comparison, keep the teaching technique while treating the previous reach as uncertain. If the second video also performs unusually well, try it on a third subject. The evidence accumulates gradually.

## Read an outlier when the traffic mix changes

Imagine two lessons that normally attract 500 views during their first week. One receives 300 from search, 150 from browsing features and 50 from external links. The unusual lesson receives 320 from search, 180 from browsing features and 1,000 from external links. Its total is 1,500, three times the earlier total.

The extra 1,000 views relative to the earlier tutorial can be broken down into 20 additional search views, 30 additional browsing views and 950 additional external views. In this invented example, external traffic accounts for 95% of the difference. An entirely new thumbnail strategy would be a premature explanation.

Look at the external sources available in your own analytics. A teacher might have shared the lesson or a blog might have linked directly to a specific step. Check the publication date of any reference you can verify. If the site embedded your tutorial as an answer to a particular question, the lesson may have value beyond the temporary spike.

### Choose the follow-up based on the evidence

Suppose the linked article teaches how to draw faces at an angle. Your portrait lesson demonstrates a way to keep the eyes aligned. A pitch for another general drawing challenge may miss the reason for the link. A companion lesson on placing the ears along the same angle may give the same learners the next useful step.

Document what you will evaluate. You might want to know whether the follow-up attracts searches from learners with the same problem, even if nobody links to it externally. A smaller total can still support that hypothesis. Record the search contribution and the relevant questions separately from the overall views.

When reporting the result, keep the baseline and the traffic comparison together. “Three times the usual views, with almost all additional traffic arriving from outside YouTube” communicates the result much more accurately than “the new thumbnail tripled views.”

Finally, check the denominator used in any percentage. External sources contributed 1,000 of the candidate's 1,500 total views, about two thirds. They contributed 950 of the 1,000 additional views, or 95%. Those are different statements about the same example. Label the comparison clearly so the next person reading your report knows which one you meant.

## Frequently asked questions

### Can I use this method on a competitor?

Only if you have comparable observations. Public lifetime totals collected today cannot reconstruct the first week of an upload from last year. You can record public counts at two future dates and study growth over that interval. Label it accurately.

### Is the median always better than the mean?

The median limits the influence of one extreme result. The mean is useful when estimating total output across a portfolio. Choose the statistic that answers your question and show the underlying values for small samples.

### What if I only have Shorts data?

Build a separate baseline using engaged views for comparable Shorts over the same period. Check whether the reporting definition changed during that period. A jump in the way starts are counted can otherwise look like a change in audience behavior.

### Should a weak outlier be removed?

First check whether the video serves a narrow but important purpose. A short setup lesson might receive few searches while helping everyone who starts a larger series. Judge it against that job before changing its visibility.

For the next editorial meeting, bring one ratio, the six numbers behind it, two plausible explanations and the smallest follow-up that could distinguish them.
