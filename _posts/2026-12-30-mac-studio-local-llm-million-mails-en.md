---
layout: post
title: "Can You Trust AI With ERP Work That Can't Go Wrong? | Tested on 20,000 Real Company Emails"
date: 2026-12-30 09:10:00 +0900
categories: [Development, AI]
section: ai
tags: [Mac Studio, Local LLM, ERP, Workflow Automation, Email Classification, Muse Glimmer, Claude Sonnet]
author: "Kevin Park"
lang: en
slug: mac-studio-local-llm-million-mails
permalink: /en/2026/12/30/mac-studio-local-llm-million-mails/
redirect_from:
  - /en/2026/12/30/mac-studio-local-llm-million-mails-en/
  - /2026/12/30/mac-studio-local-llm-million-mails-en/
excerpt: "An AI that runs by itself behind a company's ERP. How do you set it up for work that can't afford mistakes, and why does it have to be a local LLM? Notes from testing on 20,000 real company emails."
image: "/assets/images/posts/mac-studio-local-llm-million-mails/hero-en.jpg"
---

A small trading company has an AI attached to its ERP.

When mail arrives, the AI sorts it. This one is an inquiry, this one is an order, this one is an ad.
The staff don't even know an AI is running.

It has exactly one job: sorting email. The model is Claude Sonnet.
The bill is about $400 a month.

But is it doing a good job?

I graded it on real mail.
It got the type of work right 66% of the time.

Is the model the problem?
I swapped in the latest version. 70%.
I swapped in five local models on a Mac Studio. 58% to 68%.
All about the same.

So this time I left the model alone and changed the **setup**.
The same model the company already uses: 87%. A local AI on the Mac Studio: also 87%.

(Measured on 200 emails I never looked at while tuning.)

This post is about that setup.

## The short version

- Putting AI on company work **does work.** But you have to separate the work you can hand over from the work a person must check
- What raised the score was the setup, not the model. Swapping only the model added 6 points; changing the prompt added 25. I changed the model last
- The AI that runs behind an ERP **should be a local LLM.** Not because of money, but because everything in the company goes into it
- Running it on a flat-rate subscription to save money is not the answer. I tried that once, and the account was suspended within three or four days

## What the work looks like

At this company, work starts with an email and ends with an email.

A customer sends an inquiry → we ask the manufacturer for a price → the answer comes back → we send our quote → the order arrives → the goods ship → now and then, a claim comes in.

All of it is email.

So all day long, staff open mail, delete ads, work out whose case it is, copy it into the ledger, and check whether a quote has gone out.

One in three incoming emails is an ad.
To find one new inquiry, you have to open **51** emails.

This is the job for the AI: read one email and fill in the ERP fields.

![A made-up email with the category, stage, company, item, ship, reference number, requested delivery and summary pulled out of it. The three-year-old quote pasted below is ignored](/assets/images/posts/mac-studio-local-llm-million-mails/07-mail-to-fields.png)

Is it an ad, what kind of work is it, which company, what item and how many, what reference number, and is it a new inquiry?

Easy enough to say.

## This is not the same job as chat AI

| | Chat, agents | AI behind an ERP |
|---|---|---|
| Who calls it | I do | It runs by itself when mail arrives |
| When it's wrong | I ask again | **Nobody notices, and it goes into the ledger** |
| Shape of the answer | Readable text is fine | Must fit fixed fields exactly |
| How often | Once, when I need it | Every email, always the same way |
| What goes in | Only what I show it | **Everything in the company** |

Chat can be wrong, because I'm watching.
I just say "no, not that one."

Nobody is watching the AI behind an ERP.
If it drops an inquiry into the ad folder, that inquiry simply never happened.

So before asking how smart it is, decide **what happens when it's wrong.**

## That's why it should be a local LLM

This is about the last row of that table.

A chat window gets only what I paste into it.
The AI behind an ERP gets everything in the company.

Who the customers are, what we pay and what we charge, what claims came in, what staff say to each other.
Every single day, all of it.

I'm not trying to scare anyone away from the cloud.
The [terms](https://www.anthropic.com/legal/commercial-terms) of the cloud AI this company uses say that content sent through the API is not used for training.

Still, shipping the whole company ledger to an AI company every day is a different matter.
It doesn't weigh the same as asking a question or two in chat.
The drawings and prices customers trust us with aren't only ours, and how long they are kept depends on the other side's rules.

### Wouldn't a subscription be cheaper?

If $400 hurts, this thought comes up.
There are flat-rate subscriptions. Why not run it on one of those?

I tried that, a while back.
A Claude subscription comes with Claude Code. It has an option called `-p` that returns an answer from a single command, with nobody sitting at the keyboard.
I used it to treat the subscription like an API and kept it running repetitive jobs.

Within three or four days the account was suspended. A violation of the terms, they said.
I appealed several times. It was never lifted.

`-p` itself isn't forbidden. It still works [within your subscription limits](https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-claude-plan).
My guess is that running it nonstop was the problem. A subscription is priced for a person sitting at a keyboard.
Claude's [consumer terms](https://www.anthropic.com/legal/consumer-terms) say they can cut off access without notice if they believe you broke the terms, and that there is no refund.

What about other services? Some allow it, some don't.

| | What the documents say (checked December 30, 2026) |
|---|---|
| [Claude Code](https://code.claude.com/docs/en/legal-and-compliance) | Subscription limits assume "ordinary, individual usage." For a product or service, use the API |
| [OpenAI Codex](https://developers.openai.com/codex/noninteractive) | API keys are the default for automation. Use a subscription login only when it has to run as that account |
| [GLM Coding Plan](https://docs.z.ai/devpack/usage-policy) | Only inside approved tools. More than three violations can get the account blocked |

The harder part is that you never know when it will change.
In February 2026 Google [blocked](https://www.theregister.com/2026/02/23/google_antigravity_compute_burden/) accounts that had connected other tools, unblocked them in March, and [rewrote its terms](https://www.infoworld.com/article/4255695) in December.

Training differs too. What you send through the API is not used for training. A personal subscription [is](https://code.claude.com/docs/en/data-usage), unless you turn it off in settings.

If chat gets cut off, only I'm stuck.
If the AI behind the ERP gets cut off, the company's work stops that day.

So there are two proper routes: a pay-as-you-go API, or a local model on your own machine.
And where everything in the company goes in, I think it **has to be local**.

| | Cloud API | Subscription | Local LLM |
|---|---|---|---|
| Bulk jobs | Yes | Some allow it, some don't | Yes |
| Cost | Pay for what you use | Flat monthly fee | The machine and electricity |
| Everything in the company | Goes to an AI company's servers | Goes to an AI company's servers | **Goes to our Mac Studio** |

(This company still runs on a cloud API. That's why I'm testing whether it can move to the Mac Studio.)

So there's one question left.
Can local do the job?

## I swapped only the model

I kept the company's current prompt word for word and changed only the model.
Three Claudes and five local models on the Mac Studio, all on the same mail.

![Share of 151 work emails where the type of work was right. With the prompt unchanged and only the model swapped, the three cloud models score 65% to 70% and the five local models 58% to 68%. The same Nano with only the prompt changed scores 87%](/assets/images/posts/mac-studio-local-llm-million-mails/11-models.png)

The three cloud models got 65 to 70%, the five local ones 58 to 68%.
Sonnet 5, the one the company uses now, got 66%. Muse, a file of just 17GB, got 68%.

Local wasn't failing because it was local.
Everyone was failing together.

The reason: the prompt didn't know this company.
Here, drawings and inspection dates exchanged after an order still count as "order." The prompt never said so, and cloud and local models tripped in much the same places.

In part 5, Mistral 5 Nano scored 98.8 on email sorting.
I had written that exam myself. On real mail, it got 62%.

## So what did I fix?

Three things: the prompt, the order of work, and the model. In that order.

![Five steps measured on 200 emails not used for tuning. Type of work: 62% with the company's prompt, 87% after writing down the company's rules, 82% after splitting the questions, 87% after asking again when unsure, 91% after switching to Muse. Work emails thrown away fell from 8 to 1](/assets/images/posts/mac-studio-local-llm-million-mails/14-ladder.png)

(The bottom two rows also went through rules written in code, so they differ by an email or two from the model table further down.)

### 1. The prompt: I wrote down the company's rules

I wrote things like "even if drawings are being exchanged, if it belongs to an order, it's an order."
Same model, and the type of work jumped from 62% to 87%.

I was thrilled. Then I noticed the field next to it.
On the 200 emails I was tuning with, type of work went from 129 right to 169, while quote stage fell from 192 to 185.

![Scores for the same 200 emails in each round. Company names dropped in round 4, items in round 8](/assets/images/posts/mac-studio-local-llm-million-mails/02-rounds.png)

The more rules I added, the more this happened. Fix one thing, break another.
The prompt grew from 2,387 characters to 9,076, and the items field sat near 80% the whole time.

I also fooled myself once.
The items field went from 79.8% to 82.4%, and I celebrated. On mail it had never seen, it was 79.0%.
It only looked good because I was grading on the emails I had tuned with.

### 2. The order of work: split it instead of asking all at once

At first I handed over the whole email and asked everything in one go.
Now it runs like this.

1. **Code** merges identical emails. Mail sent to several people is read only once
2. **Code** finds the company from the sender's address
3. The **AI** is asked only "what kind of email is this, and which words should we look up?"
4. **Code** uses those words to fetch about five similar items from the company's records
5. The **AI** copies the values over and picks one of the five. If none fit, "none"
6. **Code** checks the answer against the original email
7. Clear cases are written to the ERP. Doubtful ones go to a **person**

![Before: one email was handed to the AI whole and everything was asked at once. After: code finds the company, the AI says what kind of email it is, code fetches five similar items, the AI picks one, and code checks it against the original. Clear cases go to the ERP, doubtful ones to a person](/assets/images/posts/mac-studio-local-llm-million-mails/13-before-after.png)

Honestly, I expected the score to jump.
It didn't.

Emails with all eleven fields right went from 93 to 79. It got worse.
Reference numbers, items and ship names each rose 2 to 5 points, but the type of work fell from 87% to 82%.
The biggest loss was the "which deal does this belong to?" field. Before, I showed deal candidates for 74 emails; now I showed them for 164, so there was more to choose from and more to get wrong. Leave that field out and it's 96 versus 94. A tie.
Muse went the other way: 101 asking all at once, 113 when split.

So "splitting always helps" isn't true. It depended on the model.
(With 200 emails, neither difference is quite large enough to be sure of.)

What I got instead was **something it couldn't do before**:
linking an item described in an email to the company's own part number. It got 146 of 161 right.
An item written in human words became that exact item in the ERP. Without this, you can't write to the ledger.

I won the lost points back like this: ask again only about the confusing ones, and block in code any attempt to throw a known customer's mail away as an ad. 87%.
Work emails thrown away also fell from 6 to 2.

It wasn't free. Reading speed dropped from 22 emails a minute to 14.
(I got most of it back only after sending 32 at a time.)

### 3. The model: changed last

With the setup finished, I tried another model just in case.

Out of 200 emails, the ones with **all** eleven fields right: Mistral 5 Nano 79, Muse Glimmer 1.5 113.
One wrong field and the email is out. It's the strictest score I have.

The one with a quarter of the file size won.

![Emails read per minute: Nano on Mac-native software 18.6, Muse on llama.cpp 12.3, Muse on Mac-native software 22.7. Emails with all eleven fields right out of 200: Nano 79, Mac-native Muse 113](/assets/images/posts/mac-studio-local-llm-million-mails/12-engine.png)

I had rejected it at first for being slow. 12 emails a minute.
It turned out I was running Nano on Mac-native software and only Muse on something else.
On Mac-native software it reached 22.7. The model wasn't slow. I was running it slowly.

When I swapped only the model before fixing the setup, the type of work went from 62% to 68%. 6 points.
Changing the prompt took it from 62% to 87%. 25 points.

Setup first. Model later.

## Keeping mistakes from becoming accidents

This is the most important part.

AI makes mistakes. No setup removes them all.
So the goal isn't an AI that is never wrong. It's a system where **being wrong doesn't cause an accident.**

I added six safeguards.
Almost every one came after an accident.

### 1. Never give AI what code can do

In 14 emails, the AI swapped the customer and the manufacturer.

The sender's address already tells you who it is. Why was I asking the AI to guess?
I let code look it up and pass it along. 14 became 0.

### 2. Don't hand it a blank

Give it a blank and it fills it in. If it doesn't know, it makes something up.
The fastest model (Qwen4) invented 24 values that weren't in the emails.

So I give it choices. And I always include **"none."**

### 3. Check the answer against the original

If a reference number isn't in the email, code throws it out.
After 20,000 emails, the number of references not found in the original: 0.

This check also sent me down the wrong path once.
Numbers kept going missing, so I assumed the AI couldn't read them. When I looked, the AI had written them down correctly.
My own checking code was deleting good numbers.

### 4. Ask two of them separately

"New inquiry" is the one I can't get wrong. So I asked two models separately.

Of the 419 lines where both said "new inquiry," 97% were real. Trusting just one: 92%.
Only when they disagree does a person look.

In return, the lines a person has to check went from 133 to 180. Nothing is free.

Telling it "flag it if you're unsure" didn't help.
Of 126 wrong emails, it flagged only 38 as doubtful. AI doesn't know when it's wrong.

### 5. Pick the one thing that must never happen

This came before "what percentage is a pass."

**"Zero inquiries, quotes, orders, shipments or claims thrown away without any flag."**

I checked 1,927 deal emails I had never tuned on. Zero.

But protecting that rule caused an accident of its own. This was the one that made me sweat.

If the AI called something an ad, I asked once more, and if it then said "this is work, I'm sure," the mail stayed in the work inbox.
52 emails that would have been thrown away came back.

16 were real work.
And **19 were emails posing as clients, couriers and banks, asking you to open a compressed file.**

![A made-up copy of an impostor email: the name says courier but the address doesn't match, it urges you to hurry, and it carries a compressed file dressed up as a PDF](/assets/images/posts/mac-studio-local-llm-million-mails/08-fake-invoice.png)

The AI had filtered these out correctly the first time.
By insisting on asking again, I put the most dangerous mail in the most dangerous place.

I had counted "what did we miss?" but never "what got in instead?"
Now, if a risky attachment comes from an unknown sender, no amount of "I'm sure" gets it through.

### 6. If it goes down, it gets back up by itself

At 12:03 a.m., I sent the AI one scanned image as is.
Memory jumped by more than 4GB in three seconds, and a watchdog shut the AI down. The running job stopped with it.

![At 12:03:51 a.m., the memory used by the AI jumped from 71.9GB to 76.2GB, past the 75.2GB safety limit](/assets/images/posts/mac-studio-local-llm-million-mails/06-memory.png)

In chat, you'd just refresh.
When an AI in the background goes down at night, nobody knows until morning.

That morning I found a 1,000-email job stuck at 341. (The limit was too tight, which was my fault.)

So I made it restart and pick up where it left off.
A few hours later it went down again, and this time it was back in 35 seconds on its own. Emails lost: 0.

## Which model is good at what?

On the exam in [part 5](/en/2026/12/22/mac-studio-256gb-local-llm-benchmark/), it looked like this.

| Task | Best |
|---|---|
| Email sorting | Claude Sonnet 5.5 (100). Best local: Mistral 5 Nano (98.8) |
| Summaries and to-dos | DeepSeek V4.1 (100) |
| Translating drawings | Qwen3.8 Flash Next (100) |
| Quotes | Mistral 5 Flash (95.0) |
| Organizing documents | Mistral 5 Flash, Claude Sonnet 5.5 (100) |
| Replies | Mistral 5 Flash, DeepSeek V4.1, gpt-oss 120B, HyperCLOVA X (100) |

On 200 real company emails, it looks like this. None were used for tuning, and all eight models had exactly the same setup.

| | Type of work, before setup | Type of work, after setup | Copying items and quantities | Wrong summaries | Emails fully right |
|---|---|---|---|---|---|
| Claude Sonnet 5.6 | **70** | **90** | **94** | **4** | **131** |
| Muse Glimmer 1.5 (local) | 68 | 87 | 91 | 7 | 113 |
| Claude Sonnet 5 | 66 | 87 | 84 | 13 | 81 |
| Mistral 5 Nano (local) | 62 | 82 | 84 | 17 | 79 |
| Claude Haiku 5.5 | 65 | 70 | 63 | 28 | 44 |
| Qwen4 (local) | 68 | 62 | 56 | 25 | 37 |
| Gemma 4 (local) | 62 | 69 | 75 | 30 | 31 |
| gpt-oss 120B (local) | 58 | 58 | 64 | 41 | 24 |

(The percentages compare each model with answers Claude gave after reading the emails itself. Claude models took the exam too, so keep in mind that the grader is also Claude.)

First place goes to Sonnet 5.6. Right behind it is Muse, a local model.
The 17GB model on the Mac Studio did better than Sonnet 5, the one the company uses now.

On sorting work, the good models are only a few points apart: Sonnet 5.6 at 90%, Muse at 87%, Sonnet 5 at 87%.
What separates them is **copying values** and **summaries**.

And some models can't keep up even with the setup.
gpt-oss 120B: 58% before, 58% after. The rules were written down, and it still filed drawings exchanged after an order as general mail.
Qwen4 left out the summary field entirely in 42 of 200 emails. Even when told "this field is missing," it left it out again. (Counting only the emails it answered, it got 78% on type of work, so apart from this it's quite capable.)
Haiku 5.5, the cheapest, went from 65% to 70%. It got only 63% of items and quantities right.

So this doesn't mean any model will do.
You need a model that can follow the setup. But to find out which one can, you need the setup first.

(Gemma 4 was nearly disqualified unfairly. On its first run, 59 of 86 emails came back as "no answer." I looked at twelve of them and the answers were all fine. It had just drawn a `---` line before starting, and my checking code was rejecting every one as bad format. Me again.)

What about a bigger model? I asked a 192GB Mistral 5 Flash about 100 doubtful emails again.
Company names went from 90 right to 97, item names from 88 to 95. Bigger models really are better at copying.
But type of work only went from 83 to 85. Almost no change.

"Does this company count this as work?" is something even a big AI doesn't know.
It's faster for a person to write one line.

And none of the eight models got the mistake of throwing work emails away down to zero. Out of 176 work emails, each threw away 2 to 7.
Bring in the smartest one there is, and you still need the six safeguards.

## So, does it work?

It does. But you have to split the work in three, by how often the AI is right and how much a mistake hurts.
(These are Muse Glimmer 1.5 numbers measured after all the safeguards, so some are slightly higher than in the table above.)

| Hand it over | Hand it over, a person checks | Not yet |
|---|---|---|
| Filtering ads 96% | New inquiry list 97% | Entering amounts automatically |
| Tagging the company 98% | Whether a quote went out 94% | Linking mail to the right deal automatically |
| Quote stage 97% | Items and quantities 91% | |
| | Type of work 91% | |

With amounts, the problem isn't that the AI can't read them. Of 278 quote emails we sent, only 21 had the price in the message itself. The rest have it in an attached quote.
I've only had it read 15 of those quotes so far. It got the total right on 13. For money, that isn't enough.
Matching the right deal: 102 of 200. That's half, so it only shows candidates.

**And the money?**

| | Per month |
|---|---|
| Now (cloud API) | About $400 |
| Subscription | Tried it once, suspended in 3 to 4 days |
| Mac Studio | Less than ₩100 (about 7 cents) of electricity |

The company receives about 2,400 emails a month. The Mac Studio reads them all in 1 hour 45 minutes.

(Divide $400 by 2,400 and it looks far too expensive. When one email reaches several people, the current system reads it once per mailbox. Counting those copies, it's about 7,600 a month. On the Mac Studio I had it read each one once. You could save the same way in the cloud.)

Case closed, then? No.
The machine cost ₩20 million. If email sorting is all it does, it takes more than three years to break even.

To be even more honest, the new setup is cheap in the cloud too.
Haiku 5.5, the cheapest, would cost $2 to $4 a month, but it wasn't good enough for this job. It copied only 63% of items and quantities correctly.
Sonnet 5.6 would cost $40 to $99. That one did best of all eight.

After seeing these numbers, I can't say I'm going local for the money.

So it comes back to the same point.
It should be local not because of cost, and not because of scores, but **because everything in the company goes into it**.

(It doesn't have to be a machine this expensive either. Muse, which does this job, runs in 37GB of memory. I haven't measured it on a smaller Mac.)

## What changes at the company?

**New inquiries are at the top when you get in.**
Finding one new inquiry used to mean opening 51 emails. Now it's 1.2.

![Emails opened to find one new inquiry: 51 if you open everything, 7.8 if you open only what the AI marked as quotes, 2.7 for inquiries plus "needs checking," 1.2 for inquiries only](/assets/images/posts/mac-studio-local-llm-million-mails/04-open-mails.png)

(The catch: it shows 36 of 42. Open "needs checking" as well and it's 39, at 2.7 emails each.)

**"Did that quote go out?" gets an instant answer.**
It got 87 of 93 right.
Quotes don't only go out as replies, it turns out. Four in five went out as a new email, with a different subject line.

**It finds that quote from three years ago in one second.**
Out of 590,000 emails. On a MacBook, with no internet.

![Searching for impeller in the search screen. 450 emails in 327 conversations appear in 0.1 seconds. Every company and email on the screen is made up](/assets/images/posts/mac-studio-local-llm-million-mails/09-search-list.png)

If the attachment has been read, it also finds items written only inside a PDF.

![One email opened. The summary, company, items, numbers and ship are laid out, and the word found inside the attached PDF is highlighted in yellow. Every company and email on the screen is made up](/assets/images/posts/mac-studio-local-llm-million-mails/10-search-detail.png)

**It fills in the ledger for you.**
Staff had left "quote date" blank on 18 lines. The AI found 13 of them, and all 13 were quotes that really had gone out.
That was the day the ledger was wrong and the AI was right.

**It reads attachments too.**
"Please see the attachment and send us a quote."
From the text alone, you can't tell what they want or how many. After reading the attachments, it found the quantity in 22 of 25 emails. Before, it was 0.

![Thirty inquiries that the message text alone couldn't explain: what the item is went from 31% to 79%, how many from 0% to 88%, which ship from 45% to 95%](/assets/images/posts/mac-studio-local-llm-million-mails/05-attachments.png)

## What this post can't claim

- I can't say "not a single email left the building." All the reading and extracting ran on the Mac Studio, but the test answers were graded by Claude in the cloud
- The scores aren't accuracy against a perfect answer key. They're the share that matched the answers Claude gave after reading the emails. They may be a little generous to Claude
- On the other hand, I tuned the prompt while watching local models fail, so it may favor local a little
- Of the three Claudes, only Sonnet 5 ran through Claude Code; Sonnet 5.6 and Haiku ran through the API. I ran Haiku both ways, and the type-of-work score differed by less than 1 point
- Gemma 4 and Qwen4 were measured with thinking turned off. Turning it on might change things
- Emails a model couldn't answer were counted as wrong: 42 for Qwen4, 5 for Gemma 4
- The company's ERP still runs on cloud AI. I haven't moved it. I tested whether it can move
- Made-up summaries aren't at zero. Of 1,075 work emails, 2 were clearly invented. So the screen always has a button back to the original email
- I did the grading through Claude Code at first, too. I switched to the API while writing this

## Seven things to do before putting AI on company work

1. First decide the one thing that must not go wrong
2. Don't give AI what code can do
3. Write down your company's rules
4. Give it choices, including "none." If it's confusing, ask again separately
5. Pass doubtful cases to a person
6. Grade on data you didn't tune with
7. Choose the model last. If everything in the company goes in, choose a local one

Choosing the model is number seven.
Without the first six, the best of eight models got 70%.

## Next time

This year's mail is all read, about 37,000 emails including the ones we sent. Now it's working through last year's.

Once that's done, I plan to actually move the AI behind this company's ERP onto the Mac Studio.
I doubt that will go smoothly either.

## Video

<div style="position: relative; width: 100%; aspect-ratio: 16 / 9; margin: 1.5rem auto;">
  <iframe src="https://www.youtube.com/embed/yq1yb1mXkeo?cc_lang_pref=en&cc_load_policy=1" title="Can You Trust AI With ERP Work That Can&#x27;t Go Wrong? | Tested on 20,000 Real Company Emails" style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
</div>

For a quick version, here is the Short.

<div style="position: relative; width: 100%; max-width: 360px; aspect-ratio: 9 / 16; margin: 1.5rem auto;">
  <iframe src="https://www.youtube.com/embed/mwMlR05d1wk?cc_lang_pref=en&cc_load_policy=1" title="I Graded a $400-a-Month Company AI" style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
</div>

- YouTube long-form: [Can You Trust AI With ERP Work That Can't Go Wrong? | Tested on 20,000 Real Company Emails](https://www.youtube.com/watch?v=yq1yb1mXkeo)
- YouTube Short 1: [I Graded a $400-a-Month Company AI](https://www.youtube.com/shorts/mwMlR05d1wk)
- YouTube Short 2: [My Own Safeguard Let Impostor Emails In](https://www.youtube.com/shorts/VIu9Dco_W4Q)
