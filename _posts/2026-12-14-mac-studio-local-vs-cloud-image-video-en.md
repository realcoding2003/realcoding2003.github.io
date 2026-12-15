---
layout: post
title: "My ₩20 Million Mac Studio Still Misspells Its Own Name"
date: 2026-12-14 10:33:00 +0900
categories: [Development, AI]
section: ai
tags: [Mac Studio, Image Generation, Video Generation, Local AI, Z-Image, Qwen-Image, LTX, LongCat, Seedance, Benchmark]
author: "Kevin Park"
lang: en
slug: mac-studio-local-vs-cloud-image-video
permalink: /en/2026/12/14/mac-studio-local-vs-cloud-image-video/
redirect_from:
  - /en/2026/12/14/mac-studio-local-vs-cloud-image-video-en/
  - /2026/12/14/mac-studio-local-vs-cloud-image-video-en/
excerpt: "Drafts for free on the Mac, only the final cut in the cloud. I tried making a film that way, and at 4 a.m. I gave up on local. So I gave the same problems to 3 local models and 3 cloud models. Images: 495 an hour, for ₩0. But on Korean signs, the best local model got 3 out of 5."
image: "/assets/images/posts/mac-studio-local-vs-cloud-image-video/hero.jpg"
---

![I asked for the same sign — the local Mac Studio wrote "맥스튜디도", the cloud wrote "맥 스튜디오"](/assets/images/posts/mac-studio-local-vs-cloud-image-video/hero.jpg)

At the end of [part 3](/en/2026/12/14/mac-studio-llm-engine-switch/), I wrote this:
"Drafts for free on the Mac, only the final cut in the cloud."

I also said in [part 1](/en/2026/12/11/mac-studio-m5-ultra-unboxing/) that splitting the work this way felt good.

But to be honest, that night I gave up on local.
This was while I was making [Hi, Milo: 2080](/en/2026/12/09/hi-milo-2080/).

I wanted to know whether that was the right call.
So I gave the same problems to local models and cloud models and measured.

## The short version

- For a single photo, local is faster. FLUX.2 klein takes 4 seconds, Z-Image 10 seconds. The cloud takes 15 to 45 seconds (waiting included) at 0.5 to 1.5 credits per image (about $0.04 to $0.13).
- You get about 495 images an hour, for ₩0. Meanwhile, the AI server running on the same Mac slowed from 0.32 seconds to a peak of 1.7 seconds per response, but it never dropped out.
- For Korean text, it's still the cloud. Out of 5 phrases, the best local model got 3. The cloud's GPT Image and Nano Banana got all 5. Z-Image wrote "맥스튜디도" again.
- Video splits on resolution. Local is 448p and 480p. Cloud Seedance is 1080p with sound. The price is 80 credits for 5 seconds (about $6.80).
- 92% of the credits for "Hi, Milo: 2080" went to video. Images were 7%.
- My 9-minute film "Hi, Milo," made with no local models, actually cost about $730. The 90-second "Hi, Milo: 2080" cost about $125. Per minute, though, both come to about $80.

## 4 a.m. that night

"Hi, Milo: 2080" is a 90-second AI short I made for a 48-hour hackathon.
The storyboard had 31 shots.

All night I made drafts of each shot on the Mac Studio.
Shots without characters went to Z-Image. Shots with characters used the character sheet as a reference in Qwen-Image-Edit.

The record of the last batch is still there.
41 images in 31 minutes.
I counted everything the Mac made from 5 p.m. that evening until 3 a.m.: 483 images.
Credits spent: 0.

But around 4 a.m. I looked at them and gave up.
That quality wasn't going to get me to the end.
I remade the final frames in the cloud.

![Two shots that should show the same robot — the local drafts gave a different robot in each shot, while the final shows the same model](/assets/images/posts/mac-studio-local-vs-cloud-image-video/01-milo-local-vs-final.jpg)

Looking at them side by side now, the compositions in the drafts are pretty solid.
But one thing stands out.

The two shots above show the same robot.
It's the scene where a robot that woke up washing dishes in a kitchen gets stopped at a checkpoint.
In the local drafts, it came out once as a black body with a white ring, and once in red armor.
In the final, both are the same model.

Each image is fine on its own, but stitch them together and you get different robots.

## Same problems, same way

| Category | Local (Mac Studio) | Cloud (Higgsfield) |
|---|---|---|
| Image | FLUX.2 klein 4B, Z-Image Turbo, Qwen-Image | GPT Image 2.6, Nano Banana 3, Seedream 5.5 |
| Photo editing | Qwen-Image-Edit | The 3 image models above |
| Video | FastMetal 5B, LTX-2.5, LongCat-Video | Seedance 2.5 |

- The problems: 7 images (a person, a product, a city, a robot, food, hands, a group), 5 Korean phrases, 1 photo edit, 3 video scenes
- I used the same English sentences as they were. Local runs used a fixed seed.
- Images were 1024 × 1024. Only Seedream came out at its default of 2048 × 2048.
- I ran each local image problem 3 times and used the median.
- Cloud times are everything from the request to the download. Waiting time is included.
- I measured with the Mac set up as usual, with the AI server (oMLX, 3 models always loaded, about 110GB) running.

## Speed

![Time per image — FLUX.2 klein 4.0 s, Z-Image 10.2 s, Nano Banana 15.3 s, Seedream 35.4 s, GPT Image 45.4 s, Qwen-Image 82.6 s](/assets/images/posts/mac-studio-local-vs-cloud-image-video/02-speed.png)

| Model | Where | Per image | Cost |
|---|---|---|---|
| FLUX.2 klein 4B | Local | 4.0 s | ₩0 |
| Z-Image Turbo | Local | 10.2 s | ₩0 |
| Nano Banana 3 | Cloud | 15.3 s | 0.5 credits (about $0.04) |
| Seedream 5.5 | Cloud | 35.4 s | 1.5 credits (about $0.13) |
| GPT Image 2.6 (high) | Cloud | 45.4 s | 1.25 credits (about $0.11) |
| Qwen-Image | Local | 82.6 s | ₩0 |

For local, the first image (which includes loading the model) and the next one differed by less than 0.4 seconds.
The numbers are slightly slower than in part 1 (3.3 s, 8.3 s, 81 s). I think that's because this time the AI server was on and a model download was running at the same time.

The cloud is uneven.
One GPT Image run took 26 seconds, another took 93 seconds.

On ordinary photos, the differences are hard to see at thumbnail size.
The portrait, the food, the friends laughing in a park all look plausible.
The one slip: Qwen-Image drew a mechanical keyboard like a typewriter.

## Korean text

This is where they split.

![The result of asking six models for a "맥 스튜디오" sign](/assets/images/posts/mac-studio-local-vs-cloud-image-video/03-korean.jpg)

The five target phrases were "맥 스튜디오" (Mac Studio), "아메리카노 4,500원" (Americano ₩4,500), "실전코딩" (Realcoding, my channel name), "오늘의 AI" (Today's AI) and "새벽 5시 40분" (5:40 a.m.). Each cell shows what the model actually wrote, in Korean as it came out. ○ means correct.

| Model | 맥 스튜디오 (Mac Studio) | 아메리카노 4,500원 (Americano ₩4,500) | 실전코딩 (Realcoding) | 오늘의 AI (Today's AI) | 새벽 5시 40분 (5:40 a.m.) | Correct |
|---|---|---|---|---|---|---|
| Z-Image (local) | 맥스튜디도 | ○ | 설전코정 | ○ | 새력 5시 40분 | 2/5 |
| FLUX.2 klein (local) | 때 스뜨머코 | ✗ | 첸른 그미넘 | 오탈어 AI | 자잠 5ㅆ쇠 40잽 | 0/5 |
| Qwen-Image (local) | 맥 스투디오 | ○ | ○ | ○ | 새멱 5시 40분 | 3/5 |
| GPT Image 2.6 | ○ | ○ | ○ | ○ | ○ | **5/5** |
| Nano Banana 3 | ○ | ○ | ○ | ○ | ○ | **5/5** |
| Seedream 5.5 | 맥 스투디오 | ○ | ○ | 오늘눌의 AI | ○ | 3/5 |

(A cell only counts as ○ if every character is exactly right. Each result is a single image from the same seed.)

Z-Image wrote "맥스튜디도" again, just like in part 1. Only the last syllable is wrong: it should end in 오, not 도. A typo in the name of the machine itself, lol.

Qwen-Image and Seedream wrote "스튜" as "스투" (so "맥 스투디오").
At a glance it looks right, which is what makes it scary.
Put it on a sign as is, and you'd notice a long time later.

If a picture has Korean text in it, it's still the cloud.
Or leave a blank where the text goes and add it afterward.

## Photo editing

![Only the desk in dark walnut — the original and the results from four models](/assets/images/posts/mac-studio-local-vs-cloud-image-video/04-edit.jpg)

I took one product photo made by local Z-Image and gave it to all four.
"Make only the desk dark walnut, and leave the computer and everything else as is."

All four did it.
The difference is time.

| Model | Time | Cost |
|---|---|---|
| Qwen-Image-Edit (local) | 226.2 s | ₩0 |
| Nano Banana 3 | 25.7 s | 0.5 credits (about $0.04) |
| GPT Image 2.6 | 32.3 s | 1.25 credits (about $0.11) |
| Seedream 5.5 | 38.6 s | 1.5 credits (about $0.13) |

Local took 3 minutes 46 seconds per image.
For one or two, you can just wait. If you have dozens to fix, it's a different story.

## Video

![The same scene, four videos — middle frames from FastMetal, LTX-2.5, LongCat and Seedance](/assets/images/posts/mac-studio-local-vs-cloud-image-video/05-video.jpg)

I used 3 scenes like "a small white robot running down a neon alley."

| Model | Where | Frame size | Length | Sound | Time per clip | Cost |
|---|---|---|---|---|---|---|
| FastMetal 5B | Local | 832 × 448 | 5 s | No | 9 to 28 s | ₩0 |
| LTX-2.5 | Local | 704 × 448 | 4 s | Yes | 22 to 27 s | ₩0 |
| LongCat-Video | Local | 832 × 480 | 6.2 s | No | 5 min 15 s to 5 min 56 s | ₩0 |
| Seedance 2.5 | Cloud | 1920 × 1080 | 5 s | Yes | 2 min 50 s to 5 min 11 s | 80 credits (about $6.80) |

(For local, the range covers 3 scenes run 2 times each. The very first run includes the time to load the model.)

LongCat is a model I downloaded just for this test.
To my eye, its robot scene was the closest to the cloud one of the four.
The catch is that it takes almost 6 minutes per clip.

FastMetal and LTX come out quickly, but the frame is small.
That's enough for a preview of how the motion looks.

For 1080p final footage, it's still the cloud.

One funny thing.
I gave the cloud "a person walking a dog by a riverside at sunset," and the first try was rejected by intellectual property detection (ip_detected).
I entered the same sentence again and it went through. Go figure.
The rejected one was refunded.
Local has nothing like that.

## How many images in an hour?

This is local's real advantage.
You can keep it running without worrying about money.

I generated 100 images with Z-Image without stopping.
It took 12 minutes. That's 7.3 seconds per image.
In an hour, about 495 images.

But this Mac normally works as an AI server.
So while it generated images, I sent a short question to the AI server every 20 seconds to see how much its responses slowed down.

![LLM response while generating 100 images — normally 0.32 s, up to 1.7 s during generation, back to 0.32 s afterward](/assets/images/posts/mac-studio-local-vs-cloud-image-video/06-throughput.png)

| Period | Response time |
|---|---|
| Normal (20 requests) | 0.32 s |
| While generating images (37 requests) | 1.2 s on average, 1.7 s at most |
| After it finished (10 requests) | 0.32 s |

It slowed about 4 times on average and about 5 times at the peak.
There were 0 errors, and it went right back to normal as soon as it finished.
Free memory only dropped from 56% to 49%.

Generating the same 495 images in the cloud would take about 248 credits (about $21) with Nano Banana or about 619 credits (about $53) with GPT Image.

## So where did the money go?

Back to "Hi, Milo: 2080."

![Credits shown for "Hi, Milo: 2080" — images 184, video 2,473, sound 31](/assets/images/posts/mac-studio-local-vs-cloud-image-video/07-milo-credits.png)

| Group | Credits shown | In dollars | Share |
|---|---|---|---|
| Images (character sheets and voice tests, setting art, shot stills) | 184 | about $16 | 7% |
| Video (first pass + regenerations) | 2,473 | about $210 | 92% |
| Sound (narration and music) | 31 | about $2.60 | 1% |

(The total shown is about 2,690, or about $229. I paid for the video with cashback, so what actually left my balance was about 1,470, or about $125. This groups the table from the [making-of](/en/2026/12/09/hi-milo-2080/).)

The final image cost, including the voice tests, was 184 credits, about $16.
The money went to video.
Specifically, the action shots I regenerated at 1080p after getting feedback. Those alone took 1,017 credits, about $86.

So were the local drafts useless?
Take the 483 images the Mac made that night and price them at the cloud image rate (2 credits each), and you get 966 credits, about $82.
That's more than 5 times the 184 credits.
The Mac took on the stage where you make a lot and throw a lot away, for free.

## Compared with my 9-minute film

Before "Hi, Milo: 2080," I made a 9 minute 19 second film, ["Hi, Milo"](/en/2026/12/08/hi-milo/).
That one was made entirely in the cloud, with no local models.

Both films were paid for partly with cashback, so I compared the credits that actually left my balance.

| | "Hi, Milo" | "Hi, Milo: 2080" |
|---|---|---|
| Length | 9 min 19 s | 89 s |
| Local | None | 483 drafts + an animatic |
| Credits actually charged | about 8,620 (about $730) | about 1,470 (about $125) |
| Per minute | about 925 (about $79) | about 985 (about $84) |
| Preview stage | full 480p pass, about 2,720 (about $230) | $0 on the Mac |

("Hi, Milo" comes to about 11,000 credits, about $935, if you count the stories I threw away. The 480p stage also includes stills, music, and voices.)

On the total, the 90-second film is far cheaper.
Per minute, though, both are around $80.
The total differs because the lengths differ by more than 6 times. The money goes to 1080p video either way.

What differed was the preview stage.
For "Hi, Milo," I shot the whole film at 480p first, fixed it, then shot it again at 1080p.
For "2080," that preview happened on the Mac.
483 drafts plus a motion preview (an animatic), for $0.

## An honest line

Images and video made on a Mac Studio are still only good up to the draft.

The Mac takes the make-a-lot, throw-a-lot work for free.
Anything with Korean text, or a final you'll export at 1080p, goes to the cloud.
So giving up at 4 a.m. that night wasn't the wrong call.

## Next up

The English and Japanese dubs for this channel's videos have been made on the Mac since the last post.
The next post is about that.

How it differs from cloud voices, and where it gets things wrong.

## Sources

- Measurements: Mac Studio M5 Ultra 256GB, December 14, 2026. Local runs used the same sentences and the same seed, changing only the model. Cloud runs used the same sentences on Higgsfield.
- Cloud credits are based on what Higgsfield displays. Rejected requests that were refunded are left out of the count.
- "Hi, Milo: 2080" credits: the credit table in the [making-of](/en/2026/12/09/hi-milo-2080/)
- "Hi, Milo" credits: the credit table in the [making-of](/en/2026/12/08/hi-milo/)
- Dollar amounts use Higgsfield's top-up list price ($85 per 1,000 credits, December 15, 2026), so 1 credit is about $0.085. I actually paid with subscription credits, so what I spent may differ a little.
- Every image and video in this post was made with AI models. LTX-2.5 is under the LTX-2 Community License, and LongCat-Video is under the MIT license.
