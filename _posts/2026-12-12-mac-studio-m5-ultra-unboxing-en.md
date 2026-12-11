---
layout: post
title: "₩17.66 Million a Month in API Fees vs a ₩20 Million Mac Studio"
date: 2026-12-12 04:00:00 +0900
categories: [Development, AI]
section: ai
tags: [Mac Studio, M5 Ultra, Unboxing, Local LLM, API Costs, oMLX, Qwen, Gemma, gpt-oss, Image Generation]
author: "Kevin Park"
lang: en
slug: mac-studio-m5-ultra-unboxing
permalink: /en/:year/:month/:day/:title/
redirect_from:
  - /en/2026/12/11/mac-studio-m5-ultra-unboxing-en/
  - /2026/12/11/mac-studio-m5-ultra-unboxing-en/
excerpt: "A ₩20 million (about $14,800) M5 Ultra Mac Studio with 256GB arrived. Running the same workload through APIs would cost ₩17.66 million a month, so I bought it. This post covers the unboxing, size and weight against a Mac mini (3.70kg), specs against my MacBook, stats from running three AI models for two hours, and quick impressions of image and video generation."
image: "/assets/images/posts/mac-studio-m5-ultra-unboxing/hero.jpg"
---

![A Mac Studio and a Mac mini side by side on a desk](/assets/images/posts/mac-studio-m5-ultra-unboxing/hero.jpg)

The Mac Studio is here.

M5 Ultra with 256GB of memory.
It cost ₩20 million (about $14,800).

That's expensive.
But running the same workload through APIs comes to ₩17.66 million a month.

Today I'll walk through why I bought it, the unboxing, the spec comparison, and what happened when I loaded three AI models and ran them for two hours.

## Why I bought it

The work I want to hand off is light, repetitive stuff.
Email triage, summaries, translation, file cleanup.

I started out running it on an AI service subscription account.
Within a week or two, my usage pattern was detected and the account got blocked, sadly.
(That's my own experience.)

So what would it cost through APIs?
I worked it out.

| Same workload through APIs | Monthly cost | Time to pay off the ₩20 million Mac |
|---|---|---|
| Cheapest tier (Claude Haiku 5.5 · GPT-6 Luna) | about ₩0.88 million (about $654) | about 2 years |
| **Mid tier (Claude Sonnet 5.5 · GPT-6.2 Sol)** | **about ₩17.66 million (about $13,080)** | **under two months** |
| Upper tier (Claude Opus 5.5 · Gemini 4 Carbon) | about ₩35.32 million (about $26,160) | under a month |

There are conditions.

- The workload is what this Mac actually processed in the "Two hours of testing" section below (19,919 requests).
- I scaled that to what it could handle running all month, then assumed I'd use 80% of it. As customers grow, I'd end up near the maximum.
- Prices are each company's official standard rates (December 2026), at ₩1,350 per dollar. Running through Batch halves them.
- Token counts were measured with the models on the Mac Studio, so they may differ slightly from real token counts on the API side.
- Electricity is not included.

The more customers I have, the closer reality gets to these numbers.
At the mid tier, the Mac pays for itself in under two months.

It isn't only about money, either.
It bothers me that company data goes to servers across the ocean.
For work that needs real reasoning I'll still use APIs, but I want to send as little data as possible.

## The box is heavy

![A white box labeled Mac Studio](/assets/images/posts/mac-studio-m5-ultra-unboxing/01-box.jpg)

"Mac Studio" printed on the side of the box.
A carrying strap on top.

It's heavy when you pick it up.
I weighed it later, and there's a reason.

![Inside the box the unit is right there, with a power cable under the tray](/assets/images/posts/mac-studio-m5-ultra-unboxing/02-inside.jpg)

Open the lid and the unit is right there.
Take it out, lift the tray, and there's one power cable.

That's everything in the box.
Keyboard, mouse and monitor are on you.

## The back

![Connecting power and a cable to the back](/assets/images/posts/mac-studio-m5-ultra-unboxing/03-back.jpg)

I plugged in power and the monitor cable on the back first.
There are ports on the front too, so I'll use those for anything I plug in and out often.

## Next to the Mac mini, the size difference is obvious

![Mac Studio and Mac mini seen from above](/assets/images/posts/mac-studio-m5-ultra-unboxing/04-side-by-side-top.jpg)

I put it next to the Mac mini.

The size difference is huge.

By official dimensions, the Mac Studio is 19.7 × 19.7 × 9.5cm.
The Mac mini (the current 12.7cm model) is 12.7 × 12.7 × 5.0cm.

That's about 4.6 times the volume.

## On the scale

![The Mac Studio at 3.70kg and the Mac mini at 0.65kg on a scale](/assets/images/posts/mac-studio-m5-ultra-unboxing/05-scale.jpg)

It felt so heavy that I put both on a scale.

| | Measured on scale | Official spec |
|---|---|---|
| Mac Studio (M5 Ultra) | 3.70kg | 3.6kg |
| Mac mini | 0.65kg | 0.67kg |

About 5.7 times.
It's a household scale with 50g graduations, so treat the second decimal as a rough reading.

Volume is 4.6 times, but weight is 5.7 times.
It's packed solid inside.

## Specs, compared with my MacBook

![The About This Mac screen after first boot, showing Apple M5 Ultra and 256GB memory](/assets/images/posts/mac-studio-m5-ultra-unboxing/06-about-this-mac.jpg)

After powering on and finishing setup, the first thing I opened was About This Mac.
Chip: Apple M5 Ultra. Memory: 256GB.

Side by side with the MacBook Pro I use now (M3 Max, 48GB), it looks like this.
These values come from the system info on both machines.

| | Mac Studio | MacBook Pro |
|---|---|---|
| Chip | M5 Ultra | M3 Max |
| CPU | 36 cores (12 Super + 24 Performance) | 16 cores (12 Performance + 4 Efficiency) |
| GPU | 80 cores | 40 cores |
| Memory | 256GB | 48GB |
| Memory bandwidth (Apple official) | 1.2TB/s | 400GB/s |
| SSD | 2TB | 2TB |

For local AI, the things that matter most are memory and bandwidth.

Memory is the room where the model sits.
Bandwidth is how fast it can read that model.

When I gave both machines the same model, the same engine and one email to summarize at a time, the Mac Studio was 3.1 times faster.
That is almost exactly the bandwidth ratio (1.2TB/s ÷ 400GB/s = 3x).

For the record, 256GB was the top option when I ordered.
Right after I ordered, a 512GB option came out, sadly.

So it isn't "fully loaded". It was the top chip and memory option when I ordered.
SSD is 2TB.

## Headless, as a server

I didn't buy this Mac to work at a desk.

It sits in the office as an AI server.
I set it up so the AI server starts on its own as soon as it has power, with no login needed.

I give it work remotely from my MacBook.
The Mac Studio only does the computing.

## Three models, always loaded

With 256GB, loading just one model would be a waste.
I picked three to keep loaded all the time.

| Model | Size (total / actively used) | Download | Job |
|---|---|---|---|
| Qwen4 35B-A3B | 35B / 3B | about 30GB | Fast worker: email summaries and triage |
| Gemma4 26B-A4B | 26B / 4B | about 14GB | Cleaner Korean: polishing and rewriting |
| gpt-oss 120B | 120B / about 5B | about 61GB | The big brain: tasks that need a bit more thinking |

I had four criteria.

1. **A license that allows commercial use.** All three are Apache-2.0 (per their model cards).
2. **MoE architecture.** Even when the total size is large, only 3 to 5B parameters are active at a time, so it's fast.
3. **It handles Korean.** Everything I'll use it for is in Korean.
4. **All three fit in 256GB.** About 107GB combined.

gpt-oss 120B can't be loaded on my MacBook (48GB) at all.
That's one of the reasons I bought 256GB.

The engine is oMLX.
It's Mac-only and batches multiple requests to process them together.

I actually started with Ollama, but... I'll tell that story separately next time.
There was an incident where the Mac shut off in the middle of the night.

## Two hours of testing

I loaded all three models at once and fed them synthetic Korean email summaries nonstop for two hours.
Each model took 4 concurrent requests, so 12 were in flight at all times.

![Memory holding flat at about 120GB for two hours](/assets/images/posts/mac-studio-m5-ultra-unboxing/07-memory.png)

| Model | Requests handled | Failures | Response time (median) |
|---|---|---|---|
| Gemma4 26B | 8,321 | 0 | 3.45 s |
| Qwen4 35B | 6,507 | 0 | 4.16 s |
| gpt-oss 120B | 5,091 | 0 | 5.67 s |
| Total | **19,919** | **0** | |

19,919 requests in two hours.
Not a single failure.

Memory started at 107GB, climbed to around 119GB within a minute, and stayed there to the end.
Response speed in the first 20 minutes and the last 20 minutes was almost the same.

Here is the text generation speed (tokens per second) with one request at a time.

| Model | Tokens/s |
|---|---|
| Qwen4 35B | 235 |
| Gemma4 26B | 176 |
| gpt-oss 120B | 136 |

And pushing 1,000 emails through Qwen4 alone, 16 at a time, finishes in 7.6 minutes.
A day's worth of email takes about as long as a cup of coffee.

All the emails used in this test are synthetic data.

## I tried image and video generation too

With 256GB, you can load image and video models alongside the LLMs.
They use different engines from the LLMs but share the same memory.

I generated a few from the same sentence (a red desk lamp on a desk).

![Four lamp images made with Z-Image Turbo, FLUX.2 klein, Qwen-Image and Qwen-Image-Edit](/assets/images/posts/mac-studio-m5-ultra-unboxing/08-image-gen.jpg)

| Model | Task | Time |
|---|---|---|
| FLUX.2 klein 4B | 1024 × 1024 image | 3.3 s |
| Z-Image Turbo | 1024 × 1024 image | 8.3 s |
| Qwen-Image-2512 | 1024 × 1024 image (30 steps) | 81 s |
| Qwen-Image-Edit-2511 | "Make the red lamp blue, leave everything else" | 220 s |

FLUX.2 klein is simply fast.
Z-Image Turbo takes 8 seconds and looks photographic. For rough drafts, this was my favorite.

Qwen-Image-Edit is slow, but it changes exactly what you ask for.
Only the lamp turned blue. The desk, wall and lighting stayed the same.

Korean text is still a weak spot, though.

![A sign that was supposed to read 맥 스튜디오 but came out as 맥스튜디도](/assets/images/posts/mac-studio-m5-ultra-unboxing/09-korean-sign.jpg)

I asked for a sign reading "맥 스튜디오" (Mac Studio in Korean), and...
it came out as "맥스튜디도".

The space was dropped and the last syllable came out wrong.
Images containing Korean text still need a human touch-up.

I tried short video too.

![Scenes from short videos made with LTX-2.5 and FastMetal 5B](/assets/images/posts/mac-studio-m5-ultra-unboxing/10-video-gen.jpg)

| Model | Task | Time |
|---|---|---|
| LTX-2.5 | 704 × 448, 4-second video (with sound) | 20 s |
| FastMetal 5B | 832 × 448, 5-second video | 8.6 s |

The resolution is low, but short clips come out fast.

I've already used it for real.
When I made ["Hi, Milo: 2080"](/en/2026/12/09/hi-milo-2080/), I generated the storyboard and rough drafts on this Mac with Z-Image Turbo and Qwen-Image-Edit.
Zero credits spent.

Only the final visuals were regenerated in the cloud.
Iterating and picking locally, with only the final quality pass in the cloud.
That split worked well.

## The honest summary

It's slower than something like an NVIDIA Blackwell machine.
And I think its reasoning ability is still far from where it needs to be.

Qwen4 sometimes mixes Chinese characters into Korean answers.
The engine isn't fully mature yet either. The overnight shutdown was an engine problem too.

But for light, simple work repeated over and over, nothing beats it.
Email triage, summaries, translation, rough drafts.

Use it for what it's good at.

## Next up

In the next post I'll load several models and compare them on real work.
Speed, quality, Korean, and how often Chinese characters slip in.

I want to put numbers on which model suits which job.

## Video

I put this into a video too.
It covers everything from the unboxing to the two-hour run.
The narration is in Korean, with English dubbing and subtitles (plus five more languages).

<div style="position: relative; width: 100%; aspect-ratio: 16 / 9; margin: 1.5rem auto;">
  <iframe src="https://www.youtube.com/embed/8-LDCEVmzp8?cc_lang_pref=en&cc_load_policy=1" title="₩17.66M a Month in API Costs vs a ₩20M Mac Studio" style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
</div>

Or watch the short version.

<div style="position: relative; width: 100%; max-width: 360px; aspect-ratio: 9 / 16; margin: 1.5rem auto;">
  <iframe src="https://www.youtube.com/embed/HOZAX64ZK7k?cc_lang_pref=en&cc_load_policy=1" title="₩20M Mac Studio vs ₩17.66M a Month in API Costs" style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
</div>

- YouTube long-form: [₩17.66M a Month in API Costs vs a ₩20M Mac Studio](https://www.youtube.com/watch?v=8-LDCEVmzp8)
- YouTube Shorts: [₩20M Mac Studio vs ₩17.66M a Month in API Costs](https://www.youtube.com/shorts/HOZAX64ZK7k)
