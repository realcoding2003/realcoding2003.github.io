---
layout: post
title: "How Far Can CMYKW Printing Go on the H3C? I Printed a Kingfisher to Find Out"
date: 2026-12-29 03:20:00 +0900
categories: [Life, 3D Printing]
section: maker
tags: [3D Printing, Bambu Lab, H3C, CMYKW, PLA Palette, Multicolor Printing, Dual-Material Supports, Prime Tower, Kingfisher]
author: "Kevin Park"
lang: en
slug: cmykw-kingfisher-h3c
permalink: /en/2026/12/29/cmykw-kingfisher-h3c/
redirect_from:
  - /en/2026/12/30/cmykw-kingfisher-h3c/
  - /en/2026/12/29/cmykw-kingfisher-h3c-en/
  - /2026/12/29/cmykw-kingfisher-h3c-en/
excerpt: "How many colors can you get out of five filaments? I printed a kingfisher on the H3C to find out. Twenty-nine mixed colors, no purge waste, and supports that came off without a mark. The catch is a prime tower 7 times heavier than the bird. Here's how much filament it took and my numbers on how to cut it down."
image: "/assets/images/posts/cmykw-kingfisher-h3c/hero.jpg"
---

![A kingfisher print held in a hand](/assets/images/posts/cmykw-kingfisher-h3c/hero.jpg)

Not a single drop of paint.
This is straight off the printer.

Blue feathers, orange belly, white throat, brown branch.
All those colors, and only five PLA filaments went into it, haha

## All these colors from just five

![Front, side and back of the kingfisher on a turntable](/assets/images/posts/cmykw-kingfisher-h3c/01-front-back.jpg)

I used Bambu Lab PLA Palette CMYKW filament.
Cyan, magenta, yellow, black, white.
It's the ink set of a paper printer, plus white.

The idea is simple.
Each 0.1 mm layer is split into even thinner slices of two or three colors.
From a distance they blend and look like one color.

I opened the file I downloaded, and the mix ratios were written like this.

| Color you see | Mix ratio |
|---|---|
| Orange | Yellow 65 + Magenta 20 + White 15 |
| Feather blue | Cyan 65 + White 20 + Black 15 |
| Branch brown | Yellow 50 + Magenta 30 + Black 20 |

There are twenty-nine colors mixed this way.
I didn't know five filaments could go this far.

## Up close

![The kingfisher's back and feathers](/assets/images/posts/cmykw-kingfisher-h3c/04-feathers.jpg)

The surface isn't smooth. It's pretty rough.
But maybe because they're feathers, it actually suits it better.
Even the white dots on the tips survived.

![Close-up of the branch showing yellow, magenta, and cyan dots](/assets/images/posts/cmykw-kingfisher-h3c/05-branch-dots.jpg)

Get close to the branch and its secret is out, haha
I thought it was brown, but you can see all the yellow, magenta, and cyan dots.
Step back a little and it's wood again.

![The kingfisher standing next to a mouse](/assets/images/posts/cmykw-kingfisher-h3c/07-size-mouse.jpg)

It's about 9.8 cm tall.
This is how it looks next to a mouse.

## Supports slide right off, no marks

![The kingfisher in the chamber, with white supports and the black prime tower behind](/assets/images/posts/cmykw-kingfisher-h3c/02-chamber.jpg)

This is right after the print finished.
The thing shaped like a white hand is the support. The bird is PLA, the support is PETG.

At the end of [my last dual-material support post](/en/2026/11/22/h3c-petg-pla-support-interface/)
I wrote that I hadn't tried PETG under a PLA body yet.
So this is me trying it.
Last time I changed the material only on the contact surface, but this time the whole support is PETG.

![Holding the bird and pulling it out of the support, and the support left behind after the bird is out](/assets/images/posts/cmykw-kingfisher-h3c/03-pull-out.jpg)

I held the bird, wiggled it a few times, and it popped right out.
The support stayed standing on the plate and only the bird came out.
No marks where they touched. This is really clean.

## No purge waste, but there's a tower

Up to here I like everything.

The H3C has a separate nozzle for each filament,
so there's no purge waste dumped at color changes.
All this color mixing and not a single bit came out. Perfect.

But...

![Top of the prime tower with colored stripes, and the removed support](/assets/images/posts/cmykw-kingfisher-h3c/06-prime-tower.jpg)

This guy was left behind.

It's the prime tower, where the nozzle draws a line after every swap to get itself ready.
Look at the top and every filament used is there, line by line.
It seemed to eat more than the print itself, and when I picked it up it was pretty hefty, haha

So I sliced the file again and checked.

| Where it went | Filament (slicer est.) | Share |
|---|---|---|
| Kingfisher | 35 g | 12 % |
| Supports | 7 g | 2 % |
| Prime tower | 244 g | 85 % |
| Total | 286 g | |

The tower is about 7 times heavier than the bird. Huh???

The nozzle gets swapped over 5,000 times.
It changes colors the whole way through 978 layers, and visits the tower at every change, so this is what you get.
Did I print a bird or a tower, haha

## Shrinking the tower

I sliced it again, changing one condition at a time.
These are only calculations. I haven't printed any of them yet.

| Condition | Bird | Tower | Time |
|---|---|---|---|
| This setup (0.1 mm layers, 1 bird) | 35 g | 244 g | 29h 57m |
| 0.2 mm layer height | 34 g | 131 g | 15h 22m |
| Prime volume 30 → 15 mm³ | 35 g | 127 g | 28h 0m |
| 4 birds on one plate | 141 g | 244 g | 74h 33m |

The last row is the fun one.
Print four birds and the tower stays the same.
That's because the tower is set by how many times the nozzle gets swapped, not by how many birds you print.

- **Several birds on one plate.** With four, it works out to 61 g per bird. If the tower has to stand anyway, you're better off sharing it.
- **Thicker layers.** Both the tower and the time drop to nearly half. But I'd have to print it to know how the feather texture and colors change.
- **Less prime volume.** On paper it's half, but the colors might get muddy, so I'm careful with this one.

## Summary

- Twenty-nine colors mixed from five filaments. The colors beat my expectations.
- It's an H3C, so there's no purge waste. There's a prime tower instead.
- PETG supports on a PLA body come off without a mark.
- Print just one and it's a 35 g bird with a 244 g tower. If you're going to print it, print several together.

![The kingfisher standing on a desk](/assets/images/posts/cmykw-kingfisher-h3c/08-desk.jpg)

Still, with it standing on my desk, I keep looking at it.
I'd say the tower earned its price, haha

With a tower like this, would you print it?

## Watch the video

Mixing the five colors, pulling the bird out of its supports, and a close look at the finished print, all in a 20-second short.
No talking, just captions.

<div style="position: relative; width: 100%; max-width: 360px; aspect-ratio: 9 / 16; margin: 1.5rem auto;">
  <iframe src="https://www.youtube.com/embed/OHzRPBvn-Sk?cc_lang_pref=en&cc_load_policy=1" title="How Far Can CMYKW 3D Printing Go? 5 Filaments, 29 Colors" style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
</div>

- YouTube Short: [How Far Can CMYKW 3D Printing Go? 5 Filaments, 29 Colors](https://www.youtube.com/shorts/OHzRPBvn-Sk)

## Print info

| Print | Qty | Layer height | Time | Filament |
|---|---|---|---|---|
| CMYKW kingfisher (9.8 cm tall) | 1 | 0.10 mm | 29h 57m | 286 g |
| Total | 1 | | 29h 57m | 286 g |

- Printer: Bambu Lab H3C (0.4 mm nozzle)
- Filament: Bambu PLA Palette in 5 colors (cyan, magenta, yellow, black, white) 228 g, PETG for supports 58 g
- The 286 g includes 244 g of prime tower and 7 g of support. Far more of the PETG goes into the tower (51 g) than into the support.
- The time and weight are slicer estimates from Bambu Studio with the downloaded file's settings as they are. They weren't measured on a scale.

## Sources

- Model and print profile: Henryk on MakerWorld (CMYKW Kingfisher Statue, H3C profile)
