---
layout: post
title: "How to Make an AI Film with a Local LLM — Free Until the Storyboard, Cloud Only at the End"
date: 2026-12-15 19:20:00 +0900
categories: [Development, AI]
section: ai
tags: [AI Film, Local LLM, Mac Studio, Storyboard, Animatic, gemma, Z-Image, LTX, Qwen3-TTS, Seedance, Making-of]
author: "Kevin Park"
lang: en
slug: local-llm-ai-film
permalink: /en/2026/12/15/local-llm-ai-film/
redirect_from:
  - /en/2026/12/15/local-llm-ai-film-en/
  - /2026/12/15/local-llm-ai-film-en/
excerpt: "An AI film goes in the same order as a real one: synopsis, story, locking characters and settings, 3-to-4-second storyboard, dialogue, assembly. I write with the Claude subscription I already use; the images and video, which cost credits, I revise on a local Mac Studio as often as I like, all the way to an animatic with dialogue, for $0, and only the confirmed cuts go to the cloud for the final. My 9-minute film, shot in the cloud from the start, cost about $231 for the previews alone."
image: "/assets/images/posts/local-llm-ai-film/hero.jpg"
---

![The six steps of making an AI film — steps 1 and 2 (writing) use the Claude subscription I already have, steps 3 to 5 (image and video drafts) run locally on the Mac Studio for $0, only the last one is in the cloud](/assets/images/posts/local-llm-ai-film/hero.jpg)

I've made two AI films.
One is the 9-minute 19-second ["Hi, Milo"](/en/2026/12/08/hi-milo/), and the other is the 90-second ["Hi, Milo: 2080"](/en/2026/12/09/hi-milo-2080/).

I made the 9-minute one entirely in the cloud, start to finish.
Just shooting the whole film once as a cheap 480p preview cost about 2,720 credits, roughly $231.
Add the stories I threw away and the first attempts, and the discarded work alone came to about 2,360 credits, around $201.

For the 90-second one, I made everything up to the storyboard on the [Mac Studio](/en/2026/12/11/mac-studio-m5-ultra-unboxing/) for $0, and sent only the confirmed cuts to the cloud for the final.

After making both, a workflow took shape.
The writing (synopsis and dialogue) I do with Claude, which I already subscribe to, so it costs nothing extra.
What costs money is the credits for generating images and video.
So those drafts run on the Mac for $0, all the way to the animatic.
This time, as a bonus, I also checked whether a local LLM can handle the writing stage.

## An AI Film Follows the Same Order as a Real One

You'd think that since AI does the work, you can just start making things... but no.
The order is almost exactly the same as for a real film.
The difference is that AI handles much of each step, so it gets cheaper and faster.

| Step | What happens | Where | Actual record from "2080" |
|---|---|---|---|
| 1. Synopsis | The story in a few sentences | Claude (subscription) | 3 drafts |
| 2. Story | Acts, scenes, rough seconds | Claude (subscription) | 1 story meeting |
| 3. Locking the settings | Sheets for characters, locations, key props | Local image | 7 rounds of setting sheets |
| 4. Storyboard | 3 to 4 seconds per cut, a first-frame image | Local image | 7 storyboard rounds, 483 images |
| 5. Dialogue and animatic | Animate the storyboard and time it with a temporary voice | Local video, local TTS | 30 cuts |
| 6. Final and assembly | Only the confirmed cuts, in high quality | Cloud | 30 stills + 11 setting images → 12 clips of 1080p video |

Steps 1 and 2, the writing, run on my existing Claude subscription, so there's no extra cost.
What costs money is image and video credits.
Steps 3 through 5 are where you generate a lot of images and video and throw a lot away, and the Mac takes that on for free.

## 1 and 2. Synopsis and Story — I Let a Local LLM Try

I normally write with the Claude I already use.
For "2080," too, Claude wrote the synopsis, story, and dialogue, and the local side only did the images and the animatic.

Still, I was curious, so this time I gave the writing stage to the local LLM running on the Mac Studio, too.
The seed was a few lines of "2080" world rules.

- Year 2080, a cyberpunk city where it snows
- The ring on a home robot's chest: white = no self, red = a self has emerged (to be recalled), green = protecting someone precious
- Main characters: Milo, a home robot, and Emma, a girl
- 90-second trailer, dialogue in English

I gave it this and ran four requests in a row.
Synopsis → story → a list of 3-to-4-second cuts → dialogue and image prompts.
Each step's output is passed straight to the next.

| Model | Time for all four steps | Cut list | Problem |
|---|---|---|---|
| gemma4 26B | 19.5 seconds | 16 cuts, 63 seconds | Wrote the total as "90 seconds"; wrote the image prompt for Milo as a "man in his 30s" |
| gpt-oss 120B | 69 seconds | 23 cuts, 76 seconds | Cut off at the length limit (4,000 tokens) while writing the cut list |
| qwen4 35B | 43 seconds | Empty | Used up the whole limit and still produced no table; the synopsis mixed in English and Chinese |

All three cost $0.
gemma4 finished in under 20 seconds and produced everything: a title, a synopsis, a three-act story, 16 cuts, and English dialogue.
It even gave the film a title, "The Color of Soul." Not bad.

But there were mistakes.

The cut lengths add up to 63 seconds, yet the bottom of the table says 90 seconds.
Every line of dialogue is listed as "4 seconds." It never measured any of them.
The biggest one was Milo.
I wrote "home robot" in the seed, but in the image prompt he became a "rugged man in his 30s." Seriously.

What would have happened if I'd put that straight into the cloud?
I'd have paid for a guy in his 30s.

## Fixing It Is Free Too

So I asked it to fix two things.

- It adds up to 63 seconds. Redo it to fit 85 to 90 seconds.
- Milo is the robot in this setting. (I pasted in the setting sentence I had locked for "2080" as is.)

It came back in 18 seconds.
Interestingly, the model rewrote the table three times on its own: 70 seconds, 72 seconds, and finally 22 cuts at 88 seconds.
This time the total was right.
The character-setting sentence went into every image prompt unchanged.
Only in one place did the word "enough" slip into the middle of a sentence. I'd told it not to change a single character.

I generated storyboards locally with the prompts from before and after the fix.
Z-Image Turbo, 8 to 10 seconds per image.

![Storyboards from the local LLM's image prompts. Top: before the fix (Milo comes out as a man, and as a boy in cut 5). Bottom: after pinning the setting sentence (the same robot in all five cuts)](/assets/images/posts/local-llm-ai-film/01-llm-before-after.jpg)

The top row is before the fix.
Milo shows up as a middle-aged guy, and in cut 5 he's a boy.
The cuts don't even match each other.

The bottom row is after I pinned the setting sentence.
All five cuts show the same robot, down to the mustard-yellow stitch mark on the left shoulder and the ring on the chest.
Emma is consistent too, in her yellow pajamas.

In the [previous post](/en/2026/12/14/mac-studio-local-vs-cloud-image-video/), I wrote that the local drafts for "2080" were "fine one at a time, but stitch them together and you get a different robot."
Repeating the same setting sentence in every cut gets that under control quite well.
(These five cuts share one seed, so some luck is involved. Still, the direction is right.)

## 3. Lock Down Characters, Locations, and Props First

This matters because an AI image changes the face a little every time you generate.
A film has the same character in dozens of cuts.
So you decide the characters, locations, and recurring props first (in "2080," the recall truck, the checkpoint, the robot types) and turn them into sheets.

![The setting sheets I generated on the Mac Studio for "2080" — robots, props, locations](/assets/images/posts/local-llm-ai-film/02-settings-local.jpg)

For "2080," I generated these setting sheets locally in seven rounds.
I started at 6 p.m. and finished around midnight.

To be honest, I regenerated the final character sheets in the cloud.
I fed in the local sheets as references, and including the voice tests it came to about 100 credits (about $8.5).
The heavy deliberating happened locally, and only the confirmed versions went to the cloud.

## 4. Storyboard — Seven Rounds for $0

3 to 4 seconds per cut.
For each cut, I generate one first-frame image.
AI video starts from this first image, so the storyboard is the skeleton of the film.

I reopened the "2080" storyboard records.

| Round | When |
|---|---|
| Storyboard rounds 1 to 4 | December 8, 5:00 p.m. to 5:50 p.m. |
| Storyboard rounds 5 and 6 | 11 p.m. to 1 a.m. |
| Storyboard round 7 | 2 a.m. to 3:48 a.m. |

Seven rounds, 483 images, $0.
At the cloud's image price (2 credits each), that would be 966 credits, about $82.

![The same two cuts evolving (kitchen robot, checkpoint) — local storyboard rounds 6 and 7, then the final cloud still](/assets/images/posts/local-llm-ai-film/03-storyboard-to-final.jpg)

The local storyboard isn't final quality.
But the composition, camera height, and light direction are all settled here.
The final stills were regenerated with the same composition, using these as the guide.

## 5. Dialogue and Animatic — This Is Where You Measure Length

Animate the storyboard images and lay a temporary voice over them, and you get an animatic.
It's a rough, moving first draft of the film.

For the 9-minute film, I did this with cloud images.
That's when the animatic showed me that 29 of the 54 lines of dialogue were longer than their cuts.
I'm glad I found out before shooting any video.

This time I did the whole thing locally, using the first five cuts the local LLM wrote above.

1. I asked the local LLM to turn the cut list into motion sentences for video — 1 second
2. I animated 5 storyboard images for 4 seconds each with LTX-2.5 — about 1 minute per clip, 5 minutes 16 seconds for 5
3. I had Qwen3-TTS read the 5 lines of narration the local LLM produced — about 5 seconds total
4. I stitched them together

![One scene from the 20-second animatic made from the local LLM's cuts](/assets/images/posts/local-llm-ai-film/04-mini-animatic.jpg)

Each narration line runs 2.2 to 3.3 seconds.
All of them fit inside a 4-second cut.
This is the "measuring length" step.
If a line is longer than its cut, you shorten the line or lengthen the cut right here.
Fixing it here costs $0.

From a few lines of seed to a 20-second animatic with dialogue: 0 credits.

## 6. Only the Confirmed Cuts Go to the Cloud

Once I've watched the animatic and there's nothing left to fix, that's when I go to the cloud.

For "2080," I gave up on local around 4 a.m.
Local quality couldn't get me to the final picture.
I started generating stills in the cloud at 5:30, the first assembly came out at 6:20, and the final at 8:12.

I measured the local-versus-cloud difference in detail in the [previous post](/en/2026/12/14/mac-studio-local-vs-cloud-image-video/).
Here's the short version.

| | Local (Mac Studio) | Cloud |
|---|---|---|
| One image | Z-Image 10 seconds, $0 | 15 to 45 seconds, 0.5 to 1.5 credits (about $0.04 to $0.13) |
| 5 Korean signs | Got 3 at best | Got all 5 |
| Video | LTX-2.5 704×448, 22 to 27 seconds for 4 seconds, $0 | Seedance 2.5 1920×1080, 3 to 5 minutes for 5 seconds, 80 credits (about $6.80) |

An image costs 2 credits, but video costs 16 credits per second at 1080p.
A single 3-second cut is 48 credits (about $4.1), more than 20 times an image.
Catching a mistake at the image stage means fixing it that much more cheaply.

That said, local doesn't catch everything.
In "2080," I regenerated the 52-second action scene five times in the cloud.
I'd packed several actions into one cut, and the AI hesitated partway through.
That alone cost 1,017 credits, close to $86.
The local animatic's motion is rough, so you can't see a problem like that in advance.

## If You Shoot in the Cloud from the Start

Back to the 9-minute film.
"Hi, Milo" was made entirely in the cloud, with no local step.

| | "Hi, Milo" (all cloud) | "Hi, Milo: 2080" (local up to the storyboard) |
|---|---|---|
| Length | 9 min 19 sec | 89 sec |
| Preview | Whole film at 480p, about 2,720 credits (about $231) | Storyboard and animatic, $0 |
| Revisions | 14 rounds of the 480p assembly | 7 storyboard rounds |
| Thrown away | Several stories and the first attempts, about 2,360 credits (about $201) | 483 local drafts, $0 |
| Credits actually spent | About 8,620 (about $730) | About 1,470 (about $125) |

Divided per minute, both come to about $80.
The price of the finished 1080p version gets paid either way. You can't cut that.

What you can cut is the price of revising.
Tearing up the story, fitting cut lengths, correcting characters.
For the 9-minute film, I paid credits for every bit of that.
If you shoot everything in the cloud from the start and the middle feels awkward or the story needs a rewrite, every fix costs credits again.
For "2080," I did all of it on the Mac for $0.

## Summary — This Is the Order I Use

1. From a few lines of seed, write the synopsis, story, cut list, and dialogue with the Claude you already use. A human checks the numbers and the settings.
2. Lock down the characters, locations, and props with setting sentences and sheets. Repeat them as is in every image prompt.
3. A storyboard with local images, 3 to 4 seconds per cut.
4. An animatic with local video and local TTS. Measure the dialogue length.
5. Fix everything here. It's $0 no matter how many rounds.
6. Only the confirmed cuts go to the cloud in high quality. One action per cut.

The writing runs on my Claude subscription, so it costs nothing extra.
A local LLM can write it in 20 seconds too, but it gets numbers and settings wrong.
What costs money is image and video credits.
So the drafts get revised on the Mac for free as many times as needed, and credits go only to the confirmed cuts.
That's the whole point of this order.

## Next Post

The English and Japanese dubbing for this channel's videos has been made on the Mac since the last episode.
The next post is about that.

## Sources

- Measurements: Mac Studio M5 Ultra 256GB, December 15, 2026. The local LLMs were gemma4-26b-a4b, gpt-oss-120b, and qwen4-35b-a3b, kept running on oMLX 0.8.5. Same seed, same instructions, and an output limit of 4,000 tokens per step.
- Storyboard: Z-Image Turbo (mflux, 8-bit, 9 steps, 1360×768, seed 11). Animatic: LTX-2.5 (MLX 8-bit distilled, 1280×704, 24fps). Voice: Qwen3-TTS 1.7B CustomVoice (Ryan).
- "2080" local records: file creation times in the Mac Studio working folder (December 8 to 9, 2026).
- Credits: the credit tables in the ["Hi, Milo" making-of](/en/2026/12/08/hi-milo/), the ["Hi, Milo: 2080" making-of](/en/2026/12/09/hi-milo-2080/), and the [local vs. cloud image and video post](/en/2026/12/14/mac-studio-local-vs-cloud-image-video/).
- Dollar amounts use Higgsfield's top-up list price ($85 per 1,000 credits, December 15, 2026), so 1 credit is about $0.085. I actually paid with subscription credits, so what I spent may differ a little.
- Every image and video in this post was made with AI models. LTX-2.5 is under the LTX-2 Community License.
