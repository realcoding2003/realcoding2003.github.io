---
layout: post
title: "My ₩20 Million Mac Studio Shut Itself Down at Dawn"
date: 2026-12-14 01:22:00 +0900
categories: [Development, AI]
section: ai
tags: [Mac Studio, Local LLM, Ollama, oMLX, Inference Engine, Memory Leak, Qwen, Benchmark]
author: "Kevin Park"
lang: en
slug: mac-studio-llm-engine-switch
permalink: /en/2026/12/14/mac-studio-llm-engine-switch/
redirect_from:
  - /en/2026/12/14/mac-studio-llm-engine-switch-en/
  - /2026/12/14/mac-studio-llm-engine-switch-en/
excerpt: "At 5:40 a.m. on December 11, my ₩20 million Mac Studio rebooted on its own. The culprit was the engine. I put six engines through the same test, and with the same model, the time to process 1,000 emails ranged from 7.6 minutes to 30.8 minutes."
image: "/assets/images/posts/mac-studio-llm-engine-switch/hero.jpg"
---

![Memory climbing to 255GB right before the 5:40 a.m. reboot, and 7.6 minutes for 1,000 emails after switching engines](/assets/images/posts/mac-studio-llm-engine-switch/hero.jpg)

In [part 1](/en/2026/12/11/mac-studio-m5-ultra-unboxing/), I said I started with Ollama.
I also mentioned an incident where the Mac shut off in the middle of the night.

Almost all the tests in [part 2](/en/2026/12/13/mac-studio-local-llm-work-comparison/) ran on an engine called oMLX.
Today is about what happened in between.

## The short version

- At 5:40 a.m. on December 11, the Mac Studio rebooted on its own.
- The culprit was the engine. It failed to give back about 160MB of memory for every request. In 25 minutes it went from 25GB to 255GB.
- I put six engines through the same test. To process 1,000 emails with the same model, oMLX took 7.6 minutes and Ollama took 22.6 minutes (16 concurrent requests).
- I switched to oMLX. Since then, the engine hasn't stopped on its own even once.

## That morning

I had set up a test to run overnight to compare engines.
Ollama was first in line.

- Engine: Ollama 0.40.21 (on Mac, it runs on the MLX runner)
- Model: Qwen4 35B-A3B (nvfp4)
- Test: summarizing synthetic Korean emails, ramping up from 1 to 16 concurrent requests

![Ollama memory on the morning of December 11 — from 25GB at 5:13 to 255GB at 5:38, then a reboot at 5:40](/assets/images/posts/mac-studio-llm-engine-switch/01-memory-climb.png)

This is how the memory climbed.

| Time | Memory used by the engine | What was happening |
|---|---|---|
| 05:13 | 25GB | Test starts (short Korean tasks → email summaries) |
| 05:22 | 73GB | The test is just running |
| 05:31 | 135GB | Moves on to the multi-turn conversation test |
| 05:35 | 205GB | Growing by about 18GB per minute |
| 05:38 | 255GB | The log cuts off here |
| 05:40 | — | Reboot |

255GB on a 256GB Mac.
Nothing was left.

If you open the system log from just before the reboot, there are 1,370 GPU driver errors starting at 05:37.
The log cuts off at 05:37:57, and the machine comes back on at 05:40:34.

There was no kernel panic report either, the kind you usually see.
The reboot reason log showed watchdog.
It looks like the system froze and the watchdog restarted it.

## Finding the culprit

First I wanted to know whether it was the model or the engine.
I ran it again under the same conditions and recorded the request count and memory together.

![Memory vs. requests handled — 57.6GB after 203 requests at 4 concurrent, 33.9GB after 56 requests at 1 concurrent, 0.02GB once the model was unloaded](/assets/images/posts/mac-studio-llm-engine-switch/02-leak-repro.png)

| Test | Requests | Memory at the end | Growth per request |
|---|---|---|---|
| 4 concurrent requests | 203 | 57.6GB | about 160MB |
| 1 concurrent request | 56 | 33.9GB | about 180MB |
| After unloading the model | — | 0.02GB | All of it came back |

Even sending one request at a time, memory piled up the same way.
When I unloaded the model, all of it came back.

So the model isn't what's heavy. The engine stores something for every request and never clears it.

Do the math, and 1,000 emails piles up 160GB.
After about 1,400 requests sent nonstop, all 256GB would be full.
I bought this Mac to run 1,000 emails a day in one go.
That's right where my workload sits.

When I looked it up, the same symptom was posted as a public issue in the Ollama repository ([#19891](https://github.com/ollama/ollama/issues/19891)).
It says that for each request, the results of the computation on the beginning of the prompt are saved as a cache, and that cache is never cleared and keeps piling up.
There is also a comment from someone who hit the exact same thing with 0.40.21 and the same Qwen4 model.
The PR that fixes it ([#20251](https://github.com/ollama/ollama/pull/20251)) has not been merged yet (as of December 14).

That said, I did not confirm the cause myself from my own logs.
"It appears to be the same kind of issue" is as far as I can go.

And I'm not saying don't use Ollama.
This happened with this version, the MLX runner on Mac, and nonstop requests.
If there are no requests for 10 minutes, the model is unloaded and the memory is freed, so occasional use might not trigger it.
I plan to run it all day without a break, so for me it was fatal.

## Six engines, one test

So that same day, I put six engines through the same test.

- Model: Qwen4 35B-A3B, all at about 4-bit (each engine uses a different file format)
- Emails: about 500 tokens of instructions plus about 800 tokens of email, with answers capped at 300 tokens
- 1, 8 and 16 concurrent requests, 120 emails per step
- Answers at temperature 0, thinking mode off

![Time to process 1,000 emails by engine (16 concurrent) — oMLX 7.6 min, Strata 11.2, TensorFold 12.7, Magnitude 14.6, Ollama 22.6, DwarfStar 30.8](/assets/images/posts/mac-studio-llm-engine-switch/03-engines.png)

Time to process 1,000 emails (in minutes).

| Engine | File format | 1 concurrent | 8 concurrent | 16 concurrent | Memory in a long conversation | Failures |
|---|---|---|---|---|---|---|
| **oMLX** 0.8.5 | MLX 4bit | **22.8** | **8.9** | **7.6** | Flat for the full 30 minutes | 0 |
| Strata (engine 0.1.77) | GGUF | 36.2 | 11.2 | 11.2 | 38→42GB in 10 minutes | 0 |
| TensorFold 1.4.2 | MLX 4bit | 31.7 | 22.3 | 12.7 | Flat for 10 minutes | 0 |
| Magnitude 0.3.25 | GGUF | 42.7 | 20.4 | 14.6 | Flat for 10 minutes | 0 |
| Ollama 0.40.21 | nvfp4 | 39.7 | 21.9 | 22.6 | **Up 18.7GB per minute** | 0 |
| DwarfStar (ds4) | GGUF | 58.7 | 30.8 | 30.8 | Flat for 10 minutes | 4 |

(Failures are out of 360 requests. The long conversation ran 30 minutes for Ollama and oMLX and 10 minutes for the rest, so I can't vouch for the 10-minute ones over a longer run.)

On the same Mac with the same model, the time ranges from 7.6 to 30.8 minutes depending on the engine.

oMLX is the fastest.
It comes first even when sending one request at a time, and the gap widens as you send more at once.
Batching several requests together and processing them in one pass worked best on the Mac.

The time to first token (8 concurrent requests) also differs a lot.
0.28 s for oMLX, 5.38 s for Ollama.
Generation speed for a single request was 235 tokens per second for oMLX and 141 for Ollama.

A few more notes.

- Strata has the same numbers for 8 and 16 concurrent requests. It looks like it handles requests one at a time. At 16 concurrent requests, I waited 4.67 s for the first token.
- TensorFold at 8 concurrent requests scored 9.2 minutes in an earlier, separate test (48 requests). I couldn't find out why this run's 22.3 minutes is different.
- DwarfStar's repository name is ds4. Four answers were cut off partway through being sent.

## Memory in a long conversation

Since I'm going to run it all day, this is what I watched most closely.
I kept four long conversations going back and forth and watched the memory.

![Memory in the long-conversation test — Ollama reached 80GB in 183 seconds and the safety guard stopped it; oMLX stayed flat at 43–45GB for 30 minutes](/assets/images/posts/mac-studio-llm-engine-switch/04-longchat-memory.png)

- Ollama: 80GB in 183 seconds. A safeguard I had set up stopped the test there. That works out to 18.7GB per minute.
- oMLX: 0.019GB per minute for 30 minutes. Effectively unchanged.

The Mac shutting off at dawn was exactly this graph.

## Do other models do the same?

To see whether it was only Qwen4, I ran the same test on Gemma4 and gpt-oss with Ollama and oMLX.

| Model | 1,000 emails (16 concurrent) | Time to first token (8 concurrent) |
|---|---|---|
| Qwen4 35B | 22.6 min → **7.6 min** | 5.38 s → **0.28 s** |
| Gemma4 26B | 11.9 min → **9.4 min** | 3.04 s → **0.47 s** |
| gpt-oss 120B | 21.0 min → **13.8 min** | 6.86 s → **2.50 s** |

(Left is Ollama, right is oMLX.)

oMLX was faster on all three.
On the Ollama long-conversation test, Gemma4 grew by about 1GB per second and reached 250GB.
So it wasn't only a Qwen4 problem.

## So I switched

- oMLX is the only always-on engine. Three models (Qwen4, Gemma4, gpt-oss) stay loaded permanently. Usually about 110GB.
- Concurrent requests are capped at 16. The cache that builds up per request (KV cache) is limited to 8GB in memory, and the feature that offloads it to the SSD is turned off.
- I set up a monitor so the engine restarts itself if memory goes over 170GB. It hasn't triggered once yet.
- Ollama and the other engines are out of the always-on service.

## The price of the new engine: Chinese characters

After the switch, one problem showed up.
The answers are in Korean, but Chinese characters (hanja) get mixed in.

> 오전 9시 제주**现场检查**를 실시하고
>
> 1. **各地区 참여 인원·목표 수치 확인**

(This is the actual output from summarizing synthetic emails. Simplified Chinese words got mixed into the Korean: 现场检查 means "on-site inspection" and 各地区 means "each region".)

This is what I meant in [part 1](/en/2026/12/11/mac-studio-m5-ultra-unboxing/) when I said "Qwen4 sometimes mixes Chinese characters into Korean answers."

I had it summarize 120 emails, and 27 of them had Chinese characters.
One answer had 542 Chinese characters, repeated over and over.

Running the same Qwen4 on six short Korean tasks, Ollama produced 2 Chinese characters and oMLX produced 16.
It's more accurate to say this depends on the engine and weight-file combination rather than being a defect of the model alone.

So I tried to catch them.

![Answers still containing Chinese characters — 27 as is, 21 with a stronger prompt, 4 after regenerating, 0 after Gemma4 rewrote them](/assets/images/posts/mac-studio-llm-engine-switch/05-hanja-steps.png)

| Step | Answers still containing Chinese characters (out of 120) | Extra time |
|---|---|---|
| Run as is | 27 | 64.6 s (the original time taken) |
| Strongly telling it "don't use Chinese characters" in the instructions | 21 | Almost the same |
| Regenerate only the answers that had Chinese characters | 4 | +39.1 s |
| Gemma4 rewrites only the Chinese characters in the remaining 4 | **0** | +3.6 s |

I also tried an option that blocks specific characters from being used at all (logit_bias), but oMLX accepted it and ignored it.

In the end, regenerating and then having another model rewrite whatever remained worked best.

But there was a catch.
In 1 of the 4 rewritten answers, "13 people" became "3 people."
The Chinese characters were gone, but the number was wrong.

If you have a model rewrite answers, you need to check by machine that the numbers stayed the same.

One more thing.
I swapped the same Qwen4 for a 4-bit file made by someone else (Unsloth), and answers with Chinese characters dropped from 21% to 11-13%.
In exchange, it got about 18% slower.

## Right now

The oMLX I started on the evening of December 11 ran for 45 h 50 min without stopping once.
On the afternoon of December 13, I shut it down and restarted it myself to install one more add-on, and it has kept running since.
The monitor hasn't had to restart it even once.

The Qwen4, Gemma4 and gpt-oss tests in part 2 also ran on this engine.
Memory is at 124GB now, and the most it has used is 131GB.
There's still room before the 170GB restart line.

## An honest line

AI engines on Mac are still not fully mature.
With the same model, one engine can make the Mac shut off, and another can make it 3 times faster.

The answer is to measure them yourself with the same test before you choose an engine.
Especially if you plan to run it all day, you have to look at what happens to memory in a long conversation before you pick.

## Next up

In part 1, I briefly showed image and video generation too.
The next post does that properly.

Drafts for free on the Mac, only the final cut in the cloud.
It's the story of actually making a film that way.

## Video

I also made this into a video.
It covers the dawn record, all six engines' results and how I caught the Chinese characters.
The narration is in Korean, with English, Japanese and Indonesian dubs and subtitles.

<div style="position: relative; width: 100%; aspect-ratio: 16 / 9; margin: 1.5rem auto;">
  <iframe src="https://www.youtube.com/embed/77YbhYYCu54?cc_lang_pref=en&cc_load_policy=1" title="My ₩20M Mac Studio Crashed at Dawn. It Was the Engine." style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
</div>

Or watch the short version.

<div style="position: relative; width: 100%; max-width: 360px; aspect-ratio: 9 / 16; margin: 1.5rem auto;">
  <iframe src="https://www.youtube.com/embed/xIrMSwJAJpg?cc_lang_pref=en&cc_load_policy=1" title="My ₩20M Mac Studio Crashed at Dawn" style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
</div>

- YouTube long-form: [My ₩20M Mac Studio Crashed at Dawn. It Was the Engine.](https://www.youtube.com/watch?v=77YbhYYCu54)
- YouTube Shorts: [My ₩20M Mac Studio Crashed at Dawn](https://www.youtube.com/shorts/xIrMSwJAJpg)

## Sources

- Measurements: Mac Studio M5 Ultra 256GB, December 11, 2026. Same measurement tool and same synthetic emails, changing only the engine.
- Ollama public issue [#19891](https://github.com/ollama/ollama/issues/19891), fix PR [#20251](https://github.com/ollama/ollama/pull/20251) (status as of December 14, 2026)
