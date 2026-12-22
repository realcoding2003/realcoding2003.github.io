---
layout: post
title: "Mac Studio 256GB Running Flat Out | 13 High-End Local LLMs Compared"
date: 2026-12-22 02:50:00 +0900
categories: [Development, AI]
section: ai
tags: [Mac Studio, Local LLM, Benchmark, Mistral 5, DeepSeek V4.1, Muse Glimmer, GLM 5.3, Qwen3.8, gpt-oss, Open Models, Workflow Automation]
author: "Kevin Park"
lang: en
slug: mac-studio-256gb-local-llm-benchmark
permalink: /en/2026/12/22/mac-studio-256gb-local-llm-benchmark/
redirect_from:
  - /en/2026/12/22/mac-studio-256gb-local-llm-benchmark-en/
  - /2026/12/22/mac-studio-256gb-local-llm-benchmark-en/
excerpt: "I ran the latest open models that fit on a 256GB Mac Studio for 37 hours straight. On top of the same company-work tests from part 2, I added hard questions, image reading and a speed race, and graded more than 17,000 answers. The best at work tasks was Mistral 5 Flash, shrunk to 2-bit. On hard questions, a 15GB Muse tied with a 192GB model."
image: "/assets/images/posts/mac-studio-256gb-local-llm-benchmark/hero.jpg"
---

![Scoreboard of work-test results for 13 local models and 2 cloud models](/assets/images/posts/mac-studio-256gb-local-llm-benchmark/01-scoreboard.png)

In [part 2](/en/2026/12/13/mac-studio-local-llm-work-comparison/), I put six local AIs and two Claude models to work on company tasks.
A few comments came in.

"Why not try bigger models?"

This is a 256GB Mac, and the biggest model I ran was 63GB.
Fair point.

So this time I went again with the strongest models that fit in memory.
Including the ones released this December.

The Mac Studio didn't rest once in 37 hours and 35 minutes.
I graded more than 17,000 answers.

## The short answer

| Rank | Model | Avg | Email triage | Summaries & to-dos | Drawing translation | Quotes | Doc processing | Replies |
|---|---|---|---|---|---|---|---|---|
| 1 | **Mistral 5 Flash** | **96.9** | 98.5 | 88.3 | 99.4 | **95.0** | **100** | **100** |
| 2 | Mistral 5 Nano | 92.5 | 98.8 | 88.9 | 87.8 | 85.6 | 96.0 | 97.8 |
| 3 | Muse Glimmer 1.5 | 92.0 | 96.5 | 98.3 | 77.2 | 91.1 | 98.7 | 90.0 |
| 4 | DeepSeek V4 | 90.9 | 91.5 | 99.4 | 86.1 | 76.1 | 96.9 | 95.6 |
| 5 | GLM 5.3 Flash | 87.8 | 94.8 | 70.0 | 96.7 | 83.9 | 87.1 | 94.4 |
| — | Claude Sonnet 5.5 (API, part 2) | 87.5 | **100** | 68.9 | 88.9 | 81.7 | **100** | 85.6 |
| 6 | Qwen3.8 Flash Next | 80.0 | 84.7 | 73.9 | **100** | 31.7 | 92.9 | 96.7 |
| 7 | DeepSeek V4.1 (bonus) | 79.8 | 88.5 | **100** | 70.0 | 26.7 | 93.3 | **100** |
| 8 | gpt-oss 120B | 71.6 | 78.5 | 96.7 | 7.2 | 70.6 | 76.9 | **100** |
| 9 | Qwen4 35B | 70.7 | 91.7 | 67.2 | 68.3 | 21.7 | 78.7 | 96.7 |
| 10 | Gemma4 26B (part 2) | 70.5 | 67.0 | 94.4 | 66.7 | 20.0 | 86.2 | 88.9 |
| 11 | HyperCLOVA X 32B (part 2) | 69.3 | 73.0 | 68.3 | 98.3 | 0.0 | 76.0 | **100** |
| 12 | Mistral Small 4 (part 2) | 64.8 | 63.0 | 75.0 | 80.6 | 1.7 | 70.7 | 97.8 |
| — | Claude Haiku 5.5 (API, part 2) | 62.4 | 78.3 | 70.6 | 60.0 | 10.0 | 80.0 | 75.6 |
| 13 | Solar Open 100B (part 2) | 47.0 | 59.5 | 63.9 | 0.0 | 1.7 | 68.0 | 88.9 |

(Pass rate in %, 485 items × 3 runs averaged. Bold = top score for that task. gpt-oss and Qwen4 were re-measured this time.)

The five new models all beat Sonnet (87.5), the part 2 winner.
GLM 5.3 Flash is only 0.3 points ahead, so that's effectively a tie.
On this work test alone, the top local models running on a single Mac are now Claude Sonnet 5.5 class.

First place goes to Mistral 5 Flash.
It scored 95 on quotes, where every local model collapsed in part 2.
And this is a version I shrank all the way down to 2-bit just to fit it in memory.

The real surprise is third place.
Muse Glimmer 1.5, at 15.7GB.
On hard questions, its score was identical to the 192GB Flash.

## What I added this time

The work test is the same as part 2.
Same 485 items, same grader, 3 runs each.
That way the scores sit directly next to the part 2 numbers.

On top of that, I added four things.

| Test | Size | What it measures |
|---|---|---|
| Hard questions | 160 items | Math 40 (Korean) · reasoning & knowledge 42 (English) · Korean knowledge 48 · coding 30 |
| Re-run with thinking on | 1,455 work items × 2 models | Does turning on thinking (reasoning) make the work better? |
| Image reading | 20 images | Pulling fields from photos of receipts and business cards |
| Speed race | 5 questions × 11 | Actual time from the first character to the last |

The rules:

- All data is synthetic. Not a single line of company data was used.
- For the work test, thinking was turned off where possible, and set to the lowest level where it couldn't be turned off. Same as part 2.
- For the hard questions, thinking was on. Output was capped at 8,192 tokens. If a model couldn't answer within that, it counted as wrong.
- Math came from HRM8K and Omni-MATH, reasoning from MMLU-Pro, Korean knowledge from KMMLU. I wrote the 30 coding problems myself. The model gets a Korean spec and writes a Python function, then hidden tests run in a sandbox with no network. It has to pass all of them to count as correct.
- The receipts and business cards are images I made myself, with fake companies and fake numbers.
- Temperature 0, and only one model loaded at a time.

The 13 models refers to the work test.
The hard questions, images and speed were measured only for the nine models run this time.

## The lineup

| Model | Made by | Size (total / active) | File | Engine | License |
|---|---|---|---|---|---|
| Mistral 5 Flash | Mistral (France) | 422B / 24B | 192GB | llama.cpp · GGUF Q2_K (2-bit) | Modified MIT |
| Mistral 5 Nano | Mistral (France) | 95B / 7B | 59GB | oMLX · MLX ~4-bit | Modified MIT |
| Muse Glimmer 1.5 | Meta (US) | 30B (dense) | 16GB | llama.cpp · GGUF Q4_K | Apache-2.0 |
| DeepSeek V4 Flash | DeepSeek (China) | 304B | 166GB | oMLX · MLX ~4-bit | MIT |
| GLM 5.3 Flash | Zhipu (China) | 320B / 18B | 204GB | oMLX · MLX 4bit | MIT |
| Qwen3.8 Flash Next | Alibaba (China) | 180B / 6B | 112GB | oMLX · MLX 4bit | Qwen community |
| DeepSeek V4.1 (bonus) | DeepSeek (China) | 763B | **366GB** | DwarfStar · SSD streaming | MIT |
| gpt-oss 120B | OpenAI (US) | 117B / 5B | 61GB | oMLX · mxfp4 | Apache-2.0 |
| Qwen4 35B | Alibaba (China) | 35B / 3B | 30GB | oMLX · MLX 4bit | Apache-2.0 |

gpt-oss and Qwen4 appeared in part 2.
I re-measured them on the same Mac as a baseline, to check that the part 2 scores hold.

DeepSeek V4.1 is a 366GB file.
That's bigger than the Mac's memory (256GB).
More on that later.

The strongest open model is a different one.
Kimi K3.1 Pro (2.8T).
Even shrunk to 4-bit it's 1.4TB, so it can't go on a 256GB machine.
I left the "strongest but can't run it" model out of this comparison.

## A 15GB model tied with a 192GB model

![Total score on 160 hard questions: Muse Glimmer 1.5 (15.7GB) and Mistral 5 Flash (192GB) tied at 84.7](/assets/images/posts/mac-studio-256gb-local-llm-benchmark/02-hard-15gb-vs-192gb.png)

| Model | Math | Reasoning | Korean knowledge | Coding | Total |
|---|---|---|---|---|---|
| Muse Glimmer 1.5 | **70.0** | 83.3 | **85.4** | **100** | **84.7** |
| Mistral 5 Flash | 67.5 | **85.7** | **85.4** | **100** | **84.7** |
| Mistral 5 Nano | 67.5 | **85.7** | 83.3 | 93.3 | 82.5 |
| DeepSeek V4.1 (bonus) | 67.5 | 78.6 | 77.1 | 96.7 | 80.0 |
| Qwen3.8 Flash Next | 62.5 | 83.3 | **85.4** | 76.7 | 77.0 |
| gpt-oss 120B | **70.0** | 78.6 | 68.8 | 86.7 | 76.0 |
| GLM 5.3 Flash | 57.5 | 83.3 | 79.2 | 76.7 | 74.2 |
| Qwen4 35B | 62.5 | 81.0 | 72.9 | 73.3 | 72.4 |
| DeepSeek V4 | 62.5 | 81.0 | 83.3 | 30.0 | 64.2 |

(Accuracy in %, simple average of the four areas.)

Muse is a 30B dense model.
Flash is 422B.
That's a 14x difference in size, yet the number of correct answers out of 160 is the same.

I also ran a paired, item-by-item test (McNemar).
p = 1.00. In other words, no difference.

Both scored a perfect 100 on the 30 coding problems.
Muse did best on math.

DeepSeek V4's 30 on coding is a habit problem, not a skill problem.
It thinks too long, and on 21 problems it never got code out within 8,192 tokens.
Per the rules, those count as wrong.

## Number one, even at 2-bit

I originally planned to load Mistral 5 Flash at 4-bit.
But 4-bit doesn't fit in 256GB.
So I went with 2-bit (Q2_K, 192GB).

People usually say 2-bit makes a model dumber.
Yet it's number one on work tasks.

Especially quotes.
In part 2, the best local model scored 77 and Sonnet 82.
The rest scored 0 to 21.

Flash scored 95.
It got nearly all of the discount-tier and quantity calculations right.

The trade-off is weight.
It takes 26.8 minutes to process 1,000 emails.
Nano takes 7.1 minutes.

## Turning thinking on made it worse

![Work scores before and after turning thinking on: quotes went up, summaries and replies went down](/assets/images/posts/mac-studio-256gb-local-llm-benchmark/03-thinking-on-off.png)

These days models "think" before they answer.
So wouldn't turning thinking on make the work better too?

I re-ran the top two models on the work score.

| | Thinking off | Thinking on | Quotes | Summaries & to-dos | Replies | 1,000 emails |
|---|---|---|---|---|---|---|
| Mistral 5 Flash | **96.9** | 93.1 | 95.0 → **98.3** | 88.3 → 73.3 | 100 → 87.8 | 26.8 min → 42.2 min |
| Mistral 5 Nano | **92.5** | 92.0 | 85.6 → **94.4** | 88.9 → 76.7 | 97.8 → 97.8 | 7.1 min → 13.6 min |

Quotes went up. Thinking gets the math right.
But everything else dropped.

In summaries, the number of answers whose to-do count didn't match the source went from 21 to 48 for Flash.
While thinking, it splits or merges the to-dos.

Replies are worse.
The note said "shipment changed from 09-15 to 09-22, 09-15 is cancelled," and this is what it wrote.

```
출하 예정일은 2027-09-15에서 2027-09-22로 변경되었으며, 2027-09-15 출하는 취소되었습니다.
관련 자료로 검사 기록을 보내드리겠습니다. 추가 비용은 없습니다.
문의하신 기존 납기 2026-01-01의 유효 여부는 현재 확정된 사항이 없어 안내드리기 어렵습니다.
```

("The scheduled shipment date has been changed from 2027-09-15 to 2027-09-22, and the 2027-09-15 shipment has been cancelled. We will send the inspection records as related material. There is no additional cost. As for whether the original delivery date of 2026-01-01 you asked about is still valid, nothing has been confirmed at this time, so we are unable to advise.")

Saying 09-15 was cancelled is fine. The problem is the last line.
It dragged back up the old delivery date, 2026-01-01, that the customer had asked about.
The note says nothing about that date. Trying to be helpful, it talked about something that wasn't settled.
Answers that brought back past or discarded dates went from 0 with thinking off to 11 with thinking on.

(Answers that leaked internal information like cost or profit margin were 0 either way, thinking on or off.)

It also takes 1.5 to 2 times as long.
Turn thinking on only for calculations.

## Receipts are all fine, business cards split them

| Model | Overall | Receipts | Business cards |
|---|---|---|---|
| Mistral 5 Flash | **99.2** | 100 | **98.6** |
| Qwen3.8 Flash Next | 97.7 | 100 | 95.7 |
| GLM 5.3 Flash | 96.9 | 100 | 94.3 |
| Mistral 5 Nano | 95.4 | 100 | 91.4 |
| Muse Glimmer 1.5 | 93.8 | 100 | 88.6 |
| Qwen4 35B | 81.5 | 100 | 65.7 |

(Only the six models that accept images. 10 receipts, 10 business cards, 130 fields.)

All six got receipts perfect.
Business name, business registration number, total, VAT: not one wrong.

Business cards are where they split.
Nano misread the address "예시시" as "예주시" six times.
GLM swapped the name and the company on one card.
Qwen4 thought for so long that it couldn't produce an answer on three cards.

Honestly, at first five of the models all got the job title wrong.
The card has "기획부 / 대리" (Planning Dept. / Assistant Manager) on one line, and they copied the whole line into the title field.
I never asked for the department, so that was my test's fault, not the models'.
I fixed the grading to look only at what comes after the "/" and re-graded everything.

## Speed

![Time to process 1,000 emails vs. work score: upper left is fast and good](/assets/images/posts/mac-studio-256gb-local-llm-benchmark/04-speed-vs-quality.png)

| Model | Output speed (tokens/s) | 1,000 emails |
|---|---|---|
| Qwen4 35B | 211 | 2.5 min |
| Qwen3.8 Flash Next | 140 | 4.2 min |
| gpt-oss 120B | 116 | 5.9 min |
| Mistral 5 Nano | 159 | 7.1 min |
| Muse Glimmer 1.5 | 57 | 20.0 min |
| Mistral 5 Flash | 36 | 26.8 min |
| DeepSeek V4 | 65 | 30.2 min |
| DeepSeek V4.1 (bonus) | 33 | 56.4 min (one at a time) |
| GLM 5.3 Flash | 8.5 | 60.7 min |

(Converted from the actual time of running the six work tests 3 times. 4 to 8 concurrent requests, 1 for V4.1.)

Fast and good is the upper left of the chart.
Nano is there all by itself.

GLM 5.3 Flash scores fine, but it's far too slow.
An hour for 1,000 emails.
Just running through the whole work test took 4 hours 40 minutes.

Muse is a dense model, so all 30B parameters move every time.
That's why it's slow for its size (57 tokens per second).
I saw a write-up claiming 270 tokens per second on an RTX 5090, but I couldn't confirm what conditions that number was measured under.
The bundled helper model (for speculative decoding) could make it faster. I didn't use it this time, to keep conditions the same as the other models.

In the video, I raced the five questions on screen, solving them at the same time.
To write one long-document summary to the end: Qwen4 4.2 seconds, Nano 10.5 seconds, Muse 21.1 seconds, Flash 44.1 seconds, GLM 85.0 seconds.

## Score per GB of memory

![Work score divided by model file size: Muse Glimmer 1.5 is first](/assets/images/posts/mac-studio-256gb-local-llm-benchmark/05-score-per-gb.png)

I divided the work score by the file size.

Muse is first at 5.86 points per GB.
That beats Gemma4 from part 2 (5.04).
Flash is 0.50, GLM 0.43.

If one model takes all 256GB, you can't run anything else alongside it.
A small model that does well is the one that's actually most useful.

## Public scores vs. my scores

I also looked at the index from a model comparison site (Artificial Analysis).

| Model | Public index | My work score | My hard questions |
|---|---|---|---|
| DeepSeek V4.1 | 38 | 79.8 | 80.0 |
| Mistral 5 Flash | 37 | 96.9 | 84.7 |
| Mistral 5 Nano | 35.7 | 92.5 | 82.5 |
| Muse Glimmer 1.5 | 31 | 92.0 | 84.7 |
| Qwen3.8 Flash Next | 28.2 | 80.0 | 77.0 |
| GLM 5.3 Flash | 26 | 87.8 | 74.2 |
| Qwen4 35B | 24 | 70.7 | 72.4 |

(Index versions are mixed. Nano and Qwen3.8 are v5.0.2, the rest v5.1.)

The order is roughly similar.
But V4.1, first on the index, lands in the middle on my work test.
Even for the same company work, "how smart is it" and "does it do what it's told" are two different things.

## Bonus: a 366GB model, bigger than memory

DeepSeek V4.1 (released December 14) is 366GB for the file alone.
It doesn't fit on a 256GB Mac.

An engine called DwarfStar solves this.
It doesn't load the whole model. It reads only the parts it needs from the SSD (SSD streaming).

Honestly, I didn't think it would work.
But it came up.
Even at its peak, total system memory use was around 172GB.

The results:

- Hard questions: **80.0**. Clearly better than the previous version, V4 (64.2) (the paired test shows a difference too).
- Work: 79.8. But quotes are 26.7.

The low quotes score is largely down to conditions.
V4.1 can have thinking turned off completely, so I turned it off. V4 couldn't be turned off, so I ran it at the lowest level.
As we saw above, quotes only come out right when the model thinks.

It processes one request at a time, so 1,000 emails take 56 minutes.
It works, but it's slow for real work.

## For real work

This test wasn't only for content.
I'm actually choosing which local AI to hand company work to.

My conclusion for now: don't do everything with one model.

| Task | Model to assign | Why |
|---|---|---|
| Email triage, summaries, replies, translation | Mistral 5 Nano | Consistently good, and among the fastest |
| Quotes, calculation, analysis | Muse Glimmer 1.5, or Nano with thinking on | Muse 91.1, Nano with thinking 94.4 |
| Receipts, business cards | Nano or Muse | Both perfect on receipts |
| Japanese drawing translation | Leave Muse out | It tends to leave the Japanese as is (77.2) |

Together they come to about 75GB.
Plenty of room left in 256GB for other things.

Flash is first on score, but it uses 192GB all by itself.
It's fine for jobs you batch overnight, but too heavy for always-on use.

If you pick only the top model for each task, the average reaches 99.0.
In part 2 it was 92.0.
Keep in mind that the combination was chosen after seeing the same test, so the number is more flattering than reality.

## One line per model

- **Mistral 5 Flash** — First on work, 95 on quotes. At 2-bit, no less. But it takes 192GB all to itself.
- **Mistral 5 Nano** — The most balanced across score, speed and size. First pick for always-on use.
- **Muse Glimmer 1.5** — At 15.7GB, tied for first on hard questions, perfect on coding. Don't give it Japanese.
- **DeepSeek V4** — 99 on summaries, but it thinks so long that it can't finish coding.
- **GLM 5.3 Flash** — Good at translation and triage, but far too slow. An hour per 1,000 emails.
- **Qwen3.8 Flash Next** — Perfect on drawing translation, 31 on quotes. Extremes.
- **DeepSeek V4.1** — A model bigger than memory ran on a Mac. That alone is impressive.
- **gpt-oss 120B** — Same character as part 2. Good at summaries and replies, still no good at Japanese.
- **Qwen4 35B** — The fastest. Its part 2 scores came out the same again.

## The honest summary

- These scores come from synthetic data, prompts I wrote, and shrunk models. Flash is 2-bit and the rest are roughly 4-bit, so the quantization conditions differ.
- Of the two baselines, Qwen4 reproduced its part 2 scores exactly. gpt-oss came out 6.7 points lower on quotes alone (I think an engine version change is the cause). So the safest way to compare with part 2's numbers is to use Qwen4 as the reference.
- The hard questions are 160 items. I treat differences within 8 points as ties.
- Image reading is a small check test of 20 images I made myself.
- The thinking on/off comparison used different output caps (2,048 / 8,192 tokens), so I left it out of the ranking table.

Still, the conclusion is clear.
Bigger isn't better.
A 15GB model ties a 192GB one, and thinking a lot doesn't make the work better.
Pick the right model for each task.

## Next up

This time everything was synthetic data.
Next, I plan to run Nano and Muse on real work data.
To see whether the synthetic test scores hold up in practice.

## Video

<div style="position: relative; width: 100%; aspect-ratio: 16 / 9; margin: 1.5rem auto;">
  <iframe src="https://www.youtube.com/embed/ikwaDVQD2FE?cc_lang_pref=en&cc_load_policy=1" title="Latest Local AI Muse & Mistral: Beyond Sonnet Now? | Mac Studio 256GB, 13 Local LLMs, Business Test" style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
</div>

For a quick version, here is the Short.

<div style="position: relative; width: 100%; max-width: 360px; aspect-ratio: 9 / 16; margin: 1.5rem auto;">
  <iframe src="https://www.youtube.com/embed/3JuHlTXZvDs?cc_lang_pref=en&cc_load_policy=1" title="Latest Local AI Muse & Mistral: Beyond Sonnet Now? | Mac Studio 256GB, 13 Local LLMs, Business Test" style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
</div>

- YouTube long-form: [Latest Local AI Muse & Mistral: Beyond Sonnet Now? | Mac Studio 256GB, 13 Local LLMs, Business Test](https://www.youtube.com/watch?v=ikwaDVQD2FE)
- YouTube Short: [Latest Local AI Muse & Mistral: Beyond Sonnet Now? | Mac Studio 256GB, 13 Local LLMs, Business Test](https://www.youtube.com/shorts/3JuHlTXZvDs)
