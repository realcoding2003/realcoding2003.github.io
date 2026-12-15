---
layout: post
title: "How to Make an AI Film with a Local LLM — Free Until the Storyboard, Cloud Only at the End"
date: 2026-12-16 02:18:00 +0900
categories: [Development, AI]
section: ai
tags: [AI Film, Local LLM, Local AI, Mac Studio, Character Consistency, Storyboard, Animatic, Z-Image, LTX, Qwen3-TTS, GPT Image, Seedance, Making-of]
author: "Kevin Park"
lang: en
slug: local-llm-ai-film
permalink: /en/2026/12/15/local-llm-ai-film/
redirect_from:
  - /en/2026/12/15/local-llm-ai-film-en/
  - /2026/12/15/local-llm-ai-film-en/
excerpt: "The method I settled on after making two AI films. Image drafts come out of the Mac Studio for $0, characters are locked with front, side and back sheets plus a setting sentence, and the mood is locked with color rules and a location table. After fixing the storyboard and animatic on the Mac, only the confirmed cuts go to the cloud for stills and Seedance video. Voices are temporary on local TTS, then final with reference audio."
image: "/assets/images/posts/local-llm-ai-film/hero.jpg"
---

![The six steps of making an AI film — steps 1 and 2 (writing) use the Claude subscription I already have, steps 3 to 5 (image and video drafts) run locally on the Mac Studio for $0, only the last one is in the cloud](/assets/images/posts/local-llm-ai-film/hero.jpg)

I've made two AI films.
One is the 9-minute 19-second ["Hi, Milo"](/en/2026/12/08/hi-milo/), and the other is the 90-second ["Hi, Milo: 2080"](/en/2026/12/09/hi-milo-2080/).

I made the 9-minute one entirely in the cloud, start to finish.
Just shooting the whole film once as a cheap 480p preview cost about 2,720 credits, roughly $231.
For the 90-second one, I made everything up to the storyboard on the [Mac Studio](/en/2026/12/11/mac-studio-m5-ultra-unboxing/) for $0, and finished only the confirmed cuts in the cloud.

When I talk about AI films, people mostly want to know this.

- How do you generate the images?
- How do you stop the face from changing from cut to cut?
- How do you keep the mood consistent?
- How do you make the final video and the voices?

I wrote down the method that took shape over the two films, in order.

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

The writing (synopsis, story, dialogue) runs on the Claude subscription I already use, so there's no extra cost.
What costs money is the credits for generating images and video.
Steps 3 through 5 are where you generate a lot and throw a lot away, and the Mac takes that on for free.

## How I Generate the Images

In an AI film, an image isn't just an image.
AI video starts moving from the first-frame image you give it.
So generating one first-frame image per cut is the actual preparation for shooting.

I generate each image twice.
Drafts on the Mac for $0, finals as GPT images on a ChatGPT subscription.
For "2080" I made the finals in the cloud and paid credits, but the subscription gives almost the same result (comparison below).

| | Draft (Mac Studio, $0) | Final (cloud, as used for "2080") |
|---|---|---|
| Cuts without people | Z-Image Turbo, about 10 seconds per image | GPT Image 2.6 (high, 2K), 2 credits per image (about $0.17) |
| Cuts with characters | Qwen-Image-Edit with the character sheet as a reference | The same model, with the character sheet and location image as references |
| In "2080" | 7 rounds of setting sheets + 7 storyboard rounds, 483 images | 11 setting images + 30 cut stills, 84 credits (about $7) |

![The setting sheets I generated on the Mac Studio for "2080" — robots, props, locations](/assets/images/posts/local-llm-ai-film/02-settings-local.jpg)

I generate a lot of drafts and throw a lot away.
The "2080" setting sheets took seven rounds on the Mac, starting at 6 p.m. and finishing around midnight.
For the final, I look at the composition settled in the drafts and generate each cut once.

**The final images also work on a ChatGPT subscription.**
For "2080", I generated the final stills on Higgsfield with credits.
But GPT images can also be made with the ChatGPT subscription I already pay for. I only realized that after the film was done.
So I tested it while writing this post.
I remade three "2080" cuts with the same prompts and the same reference images (character sheets and location images), using image generation in Codex signed in with a ChatGPT subscription.

![Left: the "2080" stills made with GPT Image 2.6 (2K) on Higgsfield. Right: the same prompts and references, remade on a ChatGPT subscription](/assets/images/posts/local-llm-ai-film/gpt-subscription-test.jpg)

| | Higgsfield (GPT Image 2.6, high 2K) | ChatGPT subscription (Codex image generation) |
|---|---|---|
| Cost | 2 credits per image (about $0.17) | Within the subscription's usage, 0 credits |
| Size | 2688×1520 | 1672×941 (size can't be set) |
| Characters, places, color rules | Reference | Almost unchanged in all three cuts |

Milo's shape, the eye and chest rings, Emma's hair and clothes, the room and the rooftop all came out almost the same. About 1 to 1.5 minutes per image.
The difference is size. It's a bit smaller than 1080p, so it needs upscaling to be a video's start frame.
So the 84 credits (about $7) for the "2080" stills could have been saved. The big credit spend is still the video, though.

## Locking Characters — Sheets and Setting Sentences

An AI image changes the face a little every time you generate.
A film has the same character in dozens of cuts.
So I use three methods.

**1. Make front, side and back sheets and feed them in as references.**

![Front, side and back sheets of Milo with a green ring and with a red ring](/assets/images/posts/hi-milo-2080/milo-green-red.jpg)

Once a character is decided, I make a three-view sheet: front, side and back.
Every time I generate a cut image, I feed this sheet in as a reference.
I did this for the 9-minute film and for "2080."

In "2080," Milo needed two versions: a green ring and a red ring.
For the red one, I fed in the green sheet as a reference and asked to change only the eyes and the ring.
The body has to be identical for "Milo could have ended up like that" to show.
Same body, different color.

**2. If it doesn't fit in one go, blend two images.**

![Fixing the leg proportions. Left: first version. Middle: longer legs. Right: final](/assets/images/posts/hi-milo-2080/milo-legs.jpg)

The first Milo had short legs.
After I fixed that, the arms and legs went thin like a mannequin's.
When I asked for "the middle proportions + the left thickness," I got the one on the right.
An AI image almost never fits in one go, but if you tell it to blend two images like this, it listens quite well.

**3. Paste the character's setting sentence into every cut, unchanged.**

Even with a sheet, if the prompt text describes the character differently each time, the result drifts.
So I fix one setting sentence per character and paste it into every cut prompt without changing a single character.
For Milo, it goes something like "light gray egg-shaped head, gray felt vest, a patch stitched with yellow thread on the left shoulder..."

This time I generated the same five cuts locally in two ways.

![The same five cuts as a storyboard made with local Z-Image. Top: prompts that describe the character differently in each cut (Milo comes out as a man, and as a boy in cut 5). Bottom: prompts with the same setting sentence in every cut (the same robot in all five)](/assets/images/posts/local-llm-ai-film/01-llm-before-after.jpg)

The top row uses prompts that describe the character differently in each cut.
In some cuts I wrote Milo as a person.
So Milo came out as a middle-aged guy, and in cut 5 he turned into a boy.

The bottom row uses prompts with the setting sentence pasted in as is.
All five cuts show the same robot, down to the yellow stitch mark on the left shoulder and the ring on the chest.
Emma is consistent too, in her yellow pajamas.
(These five cuts share one seed, so some luck is involved. Still, the direction is right.)

In the [previous post](/en/2026/12/14/mac-studio-local-vs-cloud-image-video/), I wrote that the local drafts for "2080" were "fine one at a time, but stitch them together and you get a different robot."
Repeating the same setting sentence in every cut gets that under control quite well.

## Locking the Mood — Color Rules and a Location Table

Once you've pinned down the characters, you have to pin down the mood of the whole frame.
If the color differs from cut to cut, it looks like a different film.

In "2080," the color of the ring on a robot's chest was the story.
White is no self, red is a self has emerged, green is protecting someone precious.
So I set the color rules first.

- White, red and green are for rings only. Not on clothes, not on signs, not on warning lights
- Warning lights are amber, scanning light is white
- Neon is cyan, electric blue, purple and amber only
- Exactly two exceptions: Emma's green candy wrapper, and the checkpoint ring at the moment it catches red

Without these rules, the AI paints neon signs red and green everywhere.
Then you can't see the rings.
"Don't use green anywhere but the rings" mattered far more than "the ring is green."
A color rule is a rule about what to leave out.

I set the locations in a table too.

![From top left: Emma's room, a snow-covered avenue, a neon street, a rooftop in a snowstorm](/assets/images/posts/hi-milo-2080/places.jpg)

| Location | Setting |
|---|---|
| Emma's room | Small apartment, amber desk lamp, crayon drawings on the wall, cyan and purple neon outside a big window |
| Snow-covered avenue | A canyon-like road between apartment blocks, a bridge passing overhead |
| Neon street | Neon signs with no lettering, steaming vents, wet snowy road, a half-buried car |
| Rooftop | Packed with AC units and antennas, the neon city below |

And "no readable text, no logos."
Most of the lettering AI adds is gibberish, so the moment it shows, it looks like AI.

So a cut prompt ends up assembled like this.

> Cut content + character setting sentence + location setting + color rules + "no readable text, no logos"

Once all the settings are written out as sentences, a cut prompt is just a matter of pasting them together.
The settings are the prompt.

Here's what one actually looks like: the prompt for "2080" cut E1, where Emma hugs Milo as he kneels.
The middle row of the ChatGPT subscription comparison above was generated from this prompt. (I dropped the last line, an instruction used only for this film.)

```text
Medium two-shot at eye level in the cozy living room corner of reference image 3 (the same room: window seat with the pale yellow blanket, warm amber desk lamp, crayon drawings on the pipes, large neon window with snow outside), in the evening. The girl Emma exactly as in reference image 2 (about 7 years old, long medium brown wavy curly hair with golden highlights, big brown eyes, rosy cheeks), wearing pale yellow floral pajamas and a chunky cream knit cardigan, stands and gives a warm happy hug around the neck to the robot Milo exactly as in reference image 1 (light warm grey matte shells, egg-shaped head with two round lens eyes with thin glowing rings, grey wool felt vest, large dark grey shoulder caps, small mustard-yellow darned patch on its left shoulder, off-white chest plate with one small ring, chunky limbs), who kneels on one knee to her height. Both seen from the side, full figures in frame. The small ring on Milo's chest glows soft white and its eye rings glow soft white. Warm amber lamp light with cyan and violet neon from the window; no red and no green anywhere. Cinematic film still, photoreal, anamorphic lens look, shallow depth of field, 35mm film grain, one single 16:9 frame, not a character sheet, no text, no logos.
```

- Cut content — the framing (medium two-shot, eye level) and the action (a hug around the neck, kneeling on one knee)
- Character setting — Emma's and Milo's setting sentences, unchanged. "reference image 1·2" point to the sheets
- Location — "reference image 3" (the image of Emma's room) plus the wording from the location table
- Color rules — an amber desk lamp plus cyan and violet neon, "no red and no green anywhere"
- No lettering — "no text, no logos"

## Storyboard — Seven Rounds for $0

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

## Animatic — This Is Where You Measure Length

Animate the storyboard images and lay a temporary voice over them, and you get an animatic.
It's a rough, moving first draft of the film.

For the 9-minute film, I laid temporary voices over 103 stills.
That's when I found out that 29 of the 54 lines of dialogue were longer than their cuts.
I'm glad I found out before shooting any video.

This time I redid the whole thing locally with five storyboard cuts.

1. I animated 5 storyboard images for 4 seconds each with LTX-2.5 — about 1 minute per clip, 5 minutes 16 seconds for 5
2. I had Qwen3-TTS read 5 lines of temporary narration — about 5 seconds total
3. I stitched them together

![One scene from the 20-second animatic made from five storyboard cuts](/assets/images/posts/local-llm-ai-film/04-mini-animatic.jpg)

Each narration line runs 2.2 to 3.3 seconds.
All of them fit inside a 4-second cut.
If a line is longer than its cut, you shorten the line or lengthen the cut right here.
Fixing it here costs $0.

Here's how one cut was actually made.
It's cut 3, where Milo strokes Emma's hair.

It starts from one line of the cut list.

| No. | Length | Picture | Camera | Sound |
|---|---|---|---|---|
| 3 | 4 s | Warm interior, Milo strokes Emma's hair | Medium shot | Soft background sound |

I asked the local LLM (gemma4) to turn that line into an English image prompt.
I also told it to paste the character sentences in without changing a single letter.
This is what came out.

```text
A medium shot in a warm, dimly lit indoor setting. Milo: a household robot (not a human). Matte warm light-grey shell, egg-shaped head with two glowing white ring eyes and a small mouth line, dark mechanical neck, grey felt vest with large round dark-grey shoulder caps, a mustard-yellow stitched enough patch on the left shoulder, cream chest plate with a glowing core ring in the center, chunky arms and legs, long legs, robot feet with heels. Milo is gently stroking the hair of Emma: a 7-year-old girl, long wavy medium-brown hair with golden highlights, big brown eyes, rosy cheeks, pale-yellow small-floral pajamas, cream knit cardigan, off-white fuzzy socks. The scene is soft, cozy, and filled with a gentle emotional warmth.
```

Look closely and there's a stray word in "stitched enough patch" lol.
Even when you tell it to copy verbatim, an LLM does this sometimes.
It didn't show up in the picture, though.

Feed this prompt to Z-Image Turbo and you get the storyboard frame. 1360×768, 9 steps.

The video prompt is the same line converted once more, this time for LTX.
One sentence for camera and motion, then one sentence of sound after "Audio:". That's all I asked for.

```text
Medium shot in a warm indoor setting, Milo gently stroking Emma's head. Audio: Soft, soothing background music.
```

Give LTX-2.5 the storyboard frame as the first frame along with this prompt, and you get a 4-second clip.
LTX makes the sound too.
Last, I had Qwen3-TTS read one narration line, "A moment of warmth in a cold world." 3.3 seconds.

![Cut 3. Left: the storyboard frame from Z-Image. Right: a frame from the 4-second LTX clip that started from it](/assets/images/posts/local-llm-ai-film/05-animatic-cut3.jpg)

One cut = an image prompt, a video prompt, and one narration line.
All five cuts were made this way.

## Generating the Final Video in the Cloud

Once I've watched the animatic and there's nothing left to fix, that's when I go to the cloud.

For "2080," I gave up on local around 4 a.m.
Local quality couldn't get me to the final picture.
I started generating stills in the cloud at 5:30, the first assembly came out at 6:20, and the final at 8:12.

The order is this.

1. **Final stills** — In GPT Image 2.6, feed in the character sheets and location images as references, and regenerate each cut's first frame, following the local storyboard composition.
2. **Video** — Feed the stills into Seedance 2.5 as the starting images. 1080p, sound on. I also feed in the character sheets and location images as references, to stop faces and backgrounds from changing while things move.
3. **Bundling into multi-shot clips** — I was short on time, so I bundled three or four cuts into one clip: 31 cuts into 11 clips. In each clip I write "image k is the composition of shot k+1" and feed in the per-cut stills in order, and every time the cut changes, it switches to that composition.

![Some of the "2080" cut stills, one each from the prologue to the last cut](/assets/images/posts/hi-milo-2080/stills.jpg)

Let's look at one real clip: the opening of "2080," clip C1.
Three cuts bundled into one 8-second clip.
This clip got only three stills: the first as the start frame, the other two as the framing for shots 2 and 3.

![The three stills fed into "2080" clip C1. From left: start frame (shot 1), framing for shot 2, framing for shot 3](/assets/images/posts/local-llm-ai-film/06-2080-c1-stills.jpg)

Here's the full prompt.

```text
A three-shot cinematic film sequence with hard cuts between the shots. Photoreal, anamorphic lens look, 35mm film grain, night, heavy snow, a cyberpunk megacity in 2080. Reference image 1 shows the framing of shot 2, reference image 2 shows the framing of shot 3.

Shot 1 (0 to 2.7 seconds): starts on the first frame. Extreme wide high-angle shot; the camera descends very slowly through the falling snow over the neon megacity; small drones glide between the towers and far below the patrol trucks sweep their white scanning beams along the streets.

Hard cut. Shot 2 (2.7 to 5.3 seconds): framed exactly as in reference image 1. Medium static eye-level shot in a dim cramped kitchen. A light grey household robot stands alone at the sink washing a plate under running water. The small ring on its chest glows white and trembles with a faint flicker. Its hands slow down and stop.

Hard cut. Shot 3 (5.3 to 8 seconds): framed exactly as in reference image 2. Close-up. The robot slowly raises its own wet hand in front of its chest and looks at it as if for the first time; water drips from the fingers. Behind the hand the small ring on its chest changes from white to a glowing red for the first time. Its eye rings stay soft white. Slow rack focus from the hand to the red ring.

Audio: no music, no speech, no voices. Shot 1: a low ambient city hum, distant wind, a faint drone whir. Shot 2: running water and clinking dishes that slow and stop, a soft servo whir. Shot 3: a servo whir as the arm lifts, a small joint click as it stops, water drops, then one deep low hum pulse as the ring turns red.
No on-screen text, no subtitles, no logos.
```

- First paragraph — the whole clip: three shots, hard cuts, the look, and which reference image is the framing for which shot
- Shots 1–3 — the time range, how the camera moves, and what happens
- Audio — sound is written per shot too. No music, no speech, just water and machine sounds. Narration and music go on later, separately
- Last line — no text, no subtitles, no logos

Seedance 2.5, 1080p, 8 seconds, 128 credits.

An image costs 2 credits, and video costs 16 credits per second at 1080p.
A single 3-second cut is 48 credits, more than 20 times an image.
The first pass of "2080" video (11 clips + 1 stairwell shot) was 1,456 credits, about $124.
Catching a mistake at the image stage means fixing it that much more cheaply.

**One action per cut.**

![After the fix. An attack that misses from behind, an arm closing in over the shoulder, the moment he hugs Emma to his chest and takes the hit](/assets/images/posts/hi-milo-2080/fix-after.jpg)

The most expensive part was the 52-second action scene. I regenerated it five times.
If you give one cut several actions, like "runs → turns around → gets hit," the AI hesitates in between.
So I stacked up missed attacks in the earlier shot, and wrote the hit shot as one running action from start to finish.
That alone cost 1,017 credits, close to $86.
The local animatic's motion is rough, so you can't see a problem like this in advance.

## How I Make the Voices

I make the voices twice, too.
For the animatic, a temporary voice on local Qwen3-TTS. I only need to measure length, so it's $0.
For the final voices, I chose a separate voice for each character in the cloud.

| Who | Final voice in "2080" |
|---|---|
| Narrator | Gideon (ElevenLabs engine) |
| Milo | Orion (Seed Audio, 48 kHz) |
| Emma | Generated with five of Emma's lines (16 seconds) from the first film as a reference voice |

Higgsfield's default voices didn't include a child's voice.
So for Emma, I gave the first film's voice as a reference.
I put the same reference voice into the video generation (Seedance) too, and the "Milo!" she shouts inside the video came out in Emma's voice.

With sound on, Seedance generates the sound together with the video.
The human characters' dialogue in the 9-minute film is voice that came out along with the video.
Only Milo's voice was made separately with speech synthesis, with a mechanical texture layered on.

The music is separate cues made with ElevenLabs Music (five for "2080").
If you only describe a mood, it won't fit the edit.
You have to write the BPM, the key, the sections, and even where it stops.
Sound effects came from the Epidemic Sound library. For sound effects, I found a library works better than generating them.
The narration and music for "2080" came to 31 credits together, about $2.6.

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

## The Films

Both are on YouTube.
You can watch the 9-minute "Hi, Milo" at the bottom of its [making-of](/en/2026/12/08/hi-milo/), and the 90-second "2080" at the bottom of its [making-of](/en/2026/12/09/hi-milo-2080/).
The video for this post ends with short cuts of the main scenes from both films: first the 90-second "2080," then the 9-minute "Hi, Milo."

## Summary — This Is the Order I Use

1. Write the synopsis, story and dialogue with the Claude you already use. A human checks the numbers and the settings.
2. Draft the images on the Mac. Z-Image for cuts without characters; for cuts with characters, Qwen-Image-Edit with the sheet as a reference.
3. Lock characters with front, side and back sheets plus a setting sentence. Paste it unchanged into every prompt.
4. Lock the mood with color rules (rules about what to leave out), a location table, and a ban on lettering.
5. The storyboard and animatic cost $0 on the Mac, however many rounds. Measure the dialogue length here too.
6. Only the confirmed cuts go to the cloud. Stills → Seedance 1080p, with the sheets and location images as references. One action per cut. The stills can come from a ChatGPT subscription (at 1672×941).
7. Voices: temporary on local TTS, final with a separate voice per character and reference audio.

What costs money is image and video credits.
So the drafts get revised on the Mac for free as many times as needed, and credits go only to the confirmed cuts.
That's the whole point of this order.

Thanks to AI, I got to be a film director for a while.
It was pretty hard, but a lot of fun.

## Next Post

The Korean narration on this channel is made on the Mac from my own recorded voice, and the English and Japanese dubs are made on the Mac too.
The next post shows how.

Recording every line myself would be best, but with AI making everything busier, time is precious, so for now the voices are generated.
Thanks for understanding.

## Video

I also made this into a video.
It covers making the images, locking the characters and mood, the final cloud video and voices, two real prompts, and highlights from both films.
The narration is in Korean, with English and Japanese dubs and subtitles.

<div style="position: relative; width: 100%; aspect-ratio: 16 / 9; margin: 1.5rem auto;">
  <iframe src="https://www.youtube.com/embed/tsL7Cdf0LUg?cc_lang_pref=en&cc_load_policy=1" title="How to Make an AI Film with a Local LLM — Free Until the Storyboard, Cloud Only at the End" style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
</div>

Or watch the short version.

<div style="position: relative; width: 100%; max-width: 360px; aspect-ratio: 9 / 16; margin: 1.5rem auto;">
  <iframe src="https://www.youtube.com/embed/6DZmhUX7cLg?cc_lang_pref=en&cc_load_policy=1" title="How to Make an AI Film with a Local LLM — Free Until the Storyboard, Cloud Only at the End" style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
</div>

- YouTube long-form: [How to Make an AI Film with a Local LLM — Free Until the Storyboard, Cloud Only at the End](https://www.youtube.com/watch?v=tsL7Cdf0LUg)
- YouTube Shorts: [How to Make an AI Film with a Local LLM — Free Until the Storyboard, Cloud Only at the End](https://www.youtube.com/shorts/6DZmhUX7cLg)

## Sources

- Local: Mac Studio M5 Ultra 256GB, December 15, 2026. The storyboard test used Z-Image Turbo (mflux, 8-bit, 9 steps, 1360×768, seed 11), the animatic used LTX-2.5 (MLX 8-bit distilled, 1280×704, 24fps), and the temporary voice was Qwen3-TTS 1.7B CustomVoice (Ryan).
- "2080" local records: file creation times in the Mac Studio working folder (December 8 to 9, 2026).
- "2080" cloud records: Higgsfield generation history (GPT Image 2.6 high 2K at 2 credits per image, Seedance 2.5 1080p reference mode with sound on at 16 credits per second, Seed Audio, ElevenLabs).
- Credits: the credit tables in the ["Hi, Milo" making-of](/en/2026/12/08/hi-milo/), the ["Hi, Milo: 2080" making-of](/en/2026/12/09/hi-milo-2080/), and the [local vs. cloud image and video post](/en/2026/12/14/mac-studio-local-vs-cloud-image-video/).
- Dollar amounts use Higgsfield's top-up list price ($85 per 1,000 credits, December 15, 2026), so 1 credit is about $0.085. I actually paid with subscription credits, so what I spent may differ a little.
- Every image and video in this post was made with AI models. LTX-2.5 is under the LTX-2 Community License.
- ChatGPT subscription test: December 15, 2026, Codex image generation signed in with a ChatGPT subscription. The "2080" cuts O2, E1 and G3, one take each, with the original prompts and reference images. Size and time are measured.
