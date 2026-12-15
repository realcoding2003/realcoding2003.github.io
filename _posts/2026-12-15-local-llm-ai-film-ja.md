---
layout: post
title: "ローカルLLMでAI映画を作る方法 — 絵コンテまで0円、最後だけクラウド"
date: 2026-12-16 02:18:00 +0900
categories: [Development, AI]
section: ai
tags: [AI映画, ローカルLLM, ローカルAI, Mac Studio, キャラクター固定, 絵コンテ, アニマティック, Z-Image, LTX, Qwen3-TTS, GPT Image, Seedance, 制作記]
author: "Kevin Park"
lang: ja
slug: local-llm-ai-film
permalink: /ja/2026/12/15/local-llm-ai-film/
redirect_from:
  - /ja/2026/12/15/local-llm-ai-film-ja/
  - /2026/12/15/local-llm-ai-film-ja/
excerpt: "AI映画を2本作りながら整理した方法です。絵の試作はMac Studioで0円で作り、人物は正面・側面・背面のシートと設定の文で、雰囲気は色のルールと場所の表で固定します。絵コンテとアニマティックまでMacで直してから、確定したカットだけをクラウドでスチル → Seedance動画に。声は仮のものはローカルTTS、最終は参考音声で合わせます。"
image: "/assets/images/posts/local-llm-ai-film/hero.jpg"
---

![AI映画を作る順番の6つのマス — 1・2の文章はいつものClaude(サブスク)、3〜5の絵・動画の試作はMac Studioのローカルで0円、最後のマスだけクラウド](/assets/images/posts/local-llm-ai-film/hero.jpg)

AI映画を2本作ってみました。
9分19秒の[「Hi, Milo」](/ja/2026/12/08/hi-milo/)と、90秒の[「Hi, Milo: 2080」](/ja/2026/12/09/hi-milo-2080/)です。

9分の作品は、最初から最後までクラウドで作りました。
映画全体を安い480pで一度撮ってみるだけで、約2,720クレジット、約231ドルかかりました。
90秒の作品は、絵コンテまでを[Mac Studio](/ja/2026/12/11/mac-studio-m5-ultra-unboxing/)で0円で作り、確定したカットだけをクラウドで仕上げました。

AI映画の話をすると、気になるのはだいたいこのあたりです。

- 絵はどうやって作るのか?
- カットごとに顔が変わるのをどう防ぐのか?
- 雰囲気はどうやって揃えるのか?
- 最終的な動画と声はどうやって作るのか?

2本作ってみて整理できた方法を、順番に書きます。

## AI映画も、映画と順番は同じです

AIがやってくれるのだから適当に作ればいいのでは、と思っていましたが、そうではありませんでした。
順番は、本物の映画とほとんど同じです。
違うのは、各段階をAIが大きく肩代わりしてくれるので、安く、速くなるところです。

| 段階 | やること | どこで | 「2080」のときの実際の記録 |
|---|---|---|---|
| 1. シノプシス | 話を数文で | Claude(サブスク) | 3版 |
| 2. ストーリー | 幕・場面・おおよその秒数 | Claude(サブスク) | ストーリー会議1回 |
| 3. 設定の確定 | 人物・背景・主な小道具のシート | ローカル画像 | 設定シート7版 |
| 4. 絵コンテ | カットごとに3〜4秒、最初の場面の絵 | ローカル画像 | 絵コンテ7版、絵483枚 |
| 5. セリフ・アニマティック | 絵コンテを動かし、仮の声で長さを測る | ローカル動画・ローカルTTS | 30カット |
| 6. 仕上げ・組み立て | 確定したカットだけを高画質で | クラウド | スチル30枚 + 設定画11枚 → 1080p動画12クリップ |

文章(シノプシス・ストーリー・セリフ)は、いつも使っているClaudeのサブスクで書きます。追加の費用はかかりません。
お金がかかるのは、絵と動画を作るクレジットです。
3番から5番までが、たくさん作ってたくさん捨てる段階で、ここをMacが無料で引き受けてくれます。

## 絵はこうやって作ります

AI映画では、絵はただの絵ではありません。
AI動画は、最初の場面の絵を渡すと、そこから動き出します。
だから、カットごとに最初の場面の絵を1枚ずつ作ることが、そのまま撮影の準備になります。

絵は2回作ります。
試作はMacで0円、最終はChatGPTのサブスクでGPTの画像を作れば大丈夫です。
「2080」のときは最終をクラウドでクレジットを払って作りましたが、サブスクでもほぼ同じに出ます(下で比較)。

| | 試作(Mac Studio、0円) | 最終(「2080」ではクラウド) |
|---|---|---|
| 人物のいないカット | Z-Image Turbo、1枚あたり約10秒 | GPT Image 2.6(high、2K)、1枚2クレジット(約0.17ドル) |
| 人物が出るカット | Qwen-Image-Editに、人物シートを参考として入れて | 同じモデルに、人物シートと場所の絵を参考として入れて |
| 「2080」のとき | 設定シート7版 + 絵コンテ7版、絵483枚 | 設定画11枚 + カットスチル30枚、84クレジット(約7ドル) |

![「2080」のときにMac Studioで作った設定シート — ロボット、小道具、場所](/assets/images/posts/local-llm-ai-film/02-settings-local.jpg)

試作は、たくさん作ってたくさん捨てます。
「2080」の設定シートは、Macで7版、夕方6時に始めて夜中の12時ごろに終わりました。
最終は、試作で決めた構図を見ながら、カットごとに1回で作ります。

**最終の絵は、ChatGPTのサブスクでも作れます。**
「2080」のときは、最終のスチルをHiggsfieldでクレジットを使って作りました。
でも、GPTの画像は、もともと使っているChatGPTのサブスクでも作れます。作り終わってから気づきました。
そこで、この記事を書きながら試してみました。
「2080」のカット3つを、当時と同じプロンプト、同じ参考画像(人物シート・場所の絵)で作り直しました。ChatGPTのサブスクでログインしたCodexの画像生成を使っています。

![左は「2080」のときにHiggsfieldのGPT Image 2.6(2K)で作ったスチル、右は同じプロンプト・同じ参考画像でChatGPTのサブスクで作り直したもの](/assets/images/posts/local-llm-ai-film/gpt-subscription-test.jpg)

| | Higgsfield(GPT Image 2.6、high 2K) | ChatGPTのサブスク(Codexの画像生成) |
|---|---|---|
| 費用 | 1枚2クレジット(約0.17ドル) | サブスクの利用枠の中で、クレジット0 |
| サイズ | 2688×1520 | 1672×941(サイズは指定できません) |
| キャラクター・場所・色のルール | 基準 | 3カットとも、ほぼそのまま |

マイロの形、目と胸のリング、エマの髪と服、部屋と屋上まで、ほぼそのまま出ました。1枚あたり1〜1.5分です。
違うのはサイズです。1080pより少し小さいので、動画の最初の絵に使うなら拡大が必要です。
つまり「2080」のスチル代84クレジット(約7ドル)は節約できたわけです。クレジットが大きくかかるのは、やはり動画のほうですが。

## キャラクター固定 — シートと設定の文

AIの絵は、作るたびに顔が少しずつ変わります。
映画では、同じ人物が何十カットにも出てきます。
そこで、使う方法は3つです。

**1. 正面・側面・背面のシートを作って、参考として入れます。**

![緑のリングのマイロと赤いリングのマイロの正面・側面・背面シート](/assets/images/posts/hi-milo-2080/milo-green-red.jpg)

人物が決まったら、正面・側面・背面の3方向のシートを作ります。
カットの絵を作るたびに、このシートを参考画像として一緒に入れます。
9分の作品も、「2080」も、こうしました。

「2080」では、マイロが緑のリングと赤いリングの2種類必要でした。
赤のほうは、緑のシートを参考に入れて、目とリングだけを変えてほしいと頼みました。
体がまったく同じでないと、「マイロもああなっていたかもしれない」が見えてきません。
同じ体、違う色です。

**2. 1回で合わなければ、2枚を混ぜます。**

![脚の比率を直した過程。左が最初の案、中央が脚を伸ばした案、右が確定](/assets/images/posts/hi-milo-2080/milo-legs.jpg)

最初のマイロは、脚が短めでした。
直したら、今度は手足がマネキンのように細くなりました。
「中央の比率 + 左の太さ」で混ぜてほしいと頼むと、右のようになりました。
AIの絵は1回で合うことがほとんどありませんが、こうして2枚を混ぜるように頼むと、かなりよく聞いてくれます。

**3. 人物の設定の文を、カットごとにそのまま貼ります。**

シートがあっても、プロンプトの文で人物を毎回違うように書くと、ぶれます。
そこで、人物ごとに設定の文を1つ決めておき、すべてのカットのプロンプトに、1文字も変えずに貼ります。
マイロなら、「淡いグレーの卵形の頭、グレーのフェルトのベスト、左肩に黄色い糸で繕った跡…」といった具合です。

今回、同じ5カットをローカルで2通りに作ってみました。

![同じ5カットをローカルのZ-Imageで作った絵コンテ。上は人物の描写がカットごとに違うプロンプト(マイロが男性になり、5番カットでは男の子になった)、下は同じ設定の文をカットごとに貼ったプロンプト(5カットとも同じロボット)](/assets/images/posts/local-llm-ai-film/01-llm-before-after.jpg)

上は、人物の描写がカットごとに違うプロンプトです。
マイロを人間として書いたカットもありました。
そうしたら、マイロがおじさんになり、5番カットでは男の子になってしまいました。

下は、設定の文をカットごとにそのまま貼ったプロンプトです。
5カットとも同じロボットです。左肩の黄色い糸の跡も、胸のリングも同じです。
エマも、黄色いパジャマで揃っています。
(シードを揃えた5カットなので、運もあります。それでも方向は合っています。)

[前回の記事](/ja/2026/12/14/mac-studio-local-vs-cloud-image-video/)で、「2080」のローカルの試作は「1枚ずつなら悪くないのに、つなぐと別のロボットになる」と書きました。
設定の文をカットごとに同じように繰り返すと、それがかなり抑えられます。

## 雰囲気の固定 — 色のルールと場所の表

人物を押さえたら、画面全体の雰囲気も押さえなければいけません。
カットごとに色合いが違うと、別の映画のように見えます。

「2080」は、ロボットの胸のリングの色がそのまま物語でした。
白は自我なし、赤は自我が芽生えた、緑は大切な人を守る。
そこで、色のルールから決めました。

- 白・赤・緑はリングにしか使わない。服にも看板にも警告灯にも使わない
- 警告灯は琥珀色、スキャン光は白
- ネオンはシアン・電気的な青・紫・琥珀色だけ
- 例外は2つだけ。エマの緑の飴の包み紙と、赤を捕らえた瞬間の検問ゲートのリング

これを決めないと、AIはネオン看板を赤や緑で好き放題に塗ります。
そうするとリングが見えなくなります。
「リングは緑」よりも、「リング以外では緑を使わない」のほうがずっと大事でした。
色のルールは、引くためのルールです。

場所も、表で決めました。

![左上から、エマの部屋、雪に覆われた大通り、ネオン街、吹雪の屋上](/assets/images/posts/hi-milo-2080/places.jpg)

| 場所 | 設定 |
|---|---|
| エマの部屋 | 小さなアパート、琥珀色のスタンド、壁にクレヨンの絵、大きな窓の外にシアンと紫のネオン |
| 雪に覆われた大通り | 集合住宅のブロックの間の峡谷のような道、頭上を通る橋 |
| ネオン街 | 文字のないネオン看板、湯気の出る換気口、濡れた雪道、半分埋もれた車 |
| 屋上 | 室外機とアンテナがぎっしり、下にはネオンの街 |

そして「no readable text, no logos」です。
AIが入れる文字はほとんどでたらめな文字なので、見えるとすぐにAIだとわかってしまいます。

そうして、カットのプロンプトは最終的にこう組み立てられます。

> カットの内容 + 人物の設定の文 + 場所の設定 + 色のルール + "no readable text, no logos"

設定をすべて文にまとめておけば、カットのプロンプトはつなぎ合わせるだけです。
設定が、そのままプロンプトです。

実際はこうなります。「2080」のE1カット、ひざをついたマイロをエマが抱きしめる場面のプロンプトです。
前に出したChatGPTのサブスクの比較画像の真ん中の段は、このプロンプトで作ったものです。(最後の1行は、この映画だけの指示なので省きました。)

```text
Medium two-shot at eye level in the cozy living room corner of reference image 3 (the same room: window seat with the pale yellow blanket, warm amber desk lamp, crayon drawings on the pipes, large neon window with snow outside), in the evening. The girl Emma exactly as in reference image 2 (about 7 years old, long medium brown wavy curly hair with golden highlights, big brown eyes, rosy cheeks), wearing pale yellow floral pajamas and a chunky cream knit cardigan, stands and gives a warm happy hug around the neck to the robot Milo exactly as in reference image 1 (light warm grey matte shells, egg-shaped head with two round lens eyes with thin glowing rings, grey wool felt vest, large dark grey shoulder caps, small mustard-yellow darned patch on its left shoulder, off-white chest plate with one small ring, chunky limbs), who kneels on one knee to her height. Both seen from the side, full figures in frame. The small ring on Milo's chest glows soft white and its eye rings glow soft white. Warm amber lamp light with cyan and violet neon from the window; no red and no green anywhere. Cinematic film still, photoreal, anamorphic lens look, shallow depth of field, 35mm film grain, one single 16:9 frame, not a character sheet, no text, no logos.
```

- カットの内容 — 構図(ミディアムのツーショット、目の高さ)と動き(首に抱きつく、片ひざをつく)
- 人物の設定 — エマとマイロの設定の文をそのまま。"reference image 1·2"でシートを指します
- 場所 — "reference image 3"(エマの部屋の絵)+ 場所の表の文
- 色のルール — 琥珀色のスタンド + 青緑・紫のネオン、"no red and no green anywhere"
- 文字の禁止 — "no text, no logos"

## 絵コンテ — 7版を0円で

カットごとに3〜4秒です。
1カットにつき、最初の場面の絵を1枚作ります。
AI動画はこの最初の絵から始まるので、絵コンテがそのまま映画の骨組みになります。

「2080」の絵コンテの記録を、あらためて開いてみました。

| 版 | いつ |
|---|---|
| 絵コンテ1〜4版 | 12月8日 午後5時 〜 5時50分 |
| 絵コンテ5・6版 | 夜11時 〜 午前1時 |
| 絵コンテ7版 | 午前2時 〜 3時48分 |

7版、絵483枚、0円です。
クラウドの絵の料金(1枚2クレジット)で計算すると、966クレジット、約82ドルになります。

![同じ2カットの変化(キッチンのロボット、検問所) — ローカル絵コンテ6版、7版、そしてクラウドの最終スチル](/assets/images/posts/local-llm-ai-film/03-storyboard-to-final.jpg)

ローカルの絵コンテは、最終的な画質ではありません。
ただ、構図、カメラの高さ、光の向きは、ここですべて決まります。
最終スチルは、これを見ながら同じ構図で作り直したものです。

## アニマティック — 長さはここで測ります

絵コンテの絵を動かして、仮の声を乗せると、アニマティックになります。
大まかに動く、映画の下書きです。

9分の作品のときは、スチル103枚に仮の声を乗せてみました。
セリフ54行のうち29行がカットより長いことが、そこでわかりました。
動画を撮る前にわかって、本当によかったです。

今回は、絵コンテ5カットで、すべてローカルでやり直してみました。

1. 絵コンテの絵5枚を、LTX-2.5で4秒ずつ動かしました — 1クリップあたり約1分、5本で5分16秒
2. 仮のナレーション5行を、Qwen3-TTSで読ませました — 合計約5秒
3. つなぎました

![絵コンテ5カットで作った20秒のアニマティックの1場面](/assets/images/posts/local-llm-ai-film/04-mini-animatic.jpg)

ナレーションは、1行が2.2〜3.3秒です。
4秒のカットの中にすべて収まります。
セリフがカットより長ければ、ここでセリフを減らすか、カットを延ばします。
ここで直せば0円です。

1カットが実際にどう作られたか、分解するとこうなります。
マイロがエマの頭をなでる3番カットです。

出発点は、カットリストの1行です。

| 番号 | 長さ | 画面 | カメラ | 音 |
|---|---|---|---|---|
| 3 | 4秒 | 暖かい室内、マイロがエマの頭をなでる | ミディアムショット | 柔らかい背景音 |

ローカルLLM(gemma4)に、この1行を英語の画像プロンプトに変えてもらいました。
人物設定の文は、一文字も変えずにそのまま入れるように指示しました。
出てきたのはこれです。

```text
A medium shot in a warm, dimly lit indoor setting. Milo: a household robot (not a human). Matte warm light-grey shell, egg-shaped head with two glowing white ring eyes and a small mouth line, dark mechanical neck, grey felt vest with large round dark-grey shoulder caps, a mustard-yellow stitched enough patch on the left shoulder, cream chest plate with a glowing core ring in the center, chunky arms and legs, long legs, robot feet with heels. Milo is gently stroking the hair of Emma: a 7-year-old girl, long wavy medium-brown hair with golden highlights, big brown eyes, rosy cheeks, pale-yellow small-floral pajamas, cream knit cardigan, off-white fuzzy socks. The scene is soft, cozy, and filled with a gentle emotional warmth.
```

よく見ると、"stitched enough patch"に余計な単語がひとつ紛れ込んでいます(笑)
そのまま入れてと言っても、LLMはときどきこうなります。
それでも、絵には影響がありませんでした。

このプロンプトをZ-Image Turboに入れると、絵コンテの絵ができます。1360×768、9ステップです。

動画プロンプトは、同じ1行をLTX用にもう一度変えたものです。
カメラと動きで一文、続けて"Audio:"で音を一文。それだけを書くように指示しました。

```text
Medium shot in a warm indoor setting, Milo gently stroking Emma's head. Audio: Soft, soothing background music.
```

絵コンテの絵を最初の場面にして、このプロンプトと一緒にLTX-2.5に入れると、4秒の動画になります。
LTXは音も一緒に作ります。
最後に、ナレーション1行"A moment of warmth in a cold world."をQwen3-TTSで読ませました。3.3秒です。

![3番カット。左はZ-Imageで作った絵コンテの絵、右はその絵から始まったLTX 4秒動画の1場面](/assets/images/posts/local-llm-ai-film/05-animatic-cut3.jpg)

1カットに、画像プロンプト、動画プロンプト、ナレーション1行。
5カットすべてこうして作りました。

## クラウドで最終動画を作る

アニマティックまで見て、もう直すところがなければ、そこでクラウドに行きます。

「2080」は、明け方の4時ごろにローカルをやめました。
ローカルの品質では、最終的な画面まで届きませんでした。
5時半からクラウドでスチルを作り、6時20分に最初の組み立て版、8時12分に最終版ができました。

順番はこうです。

1. **最終スチル** — GPT Image 2.6に人物シートと場所の絵を参考として入れ、ローカル絵コンテの構図を見ながら、カットごとに最初の場面を作り直します。
2. **動画** — スチルを開始の絵として、Seedance 2.5に入れます。1080p、音ありで。人物シートと場所の絵も参考として一緒に入れます。動いている間に顔と背景が変わるのを防ぐためです。
3. **マルチショットにまとめる** — 時間がなかったので、カット3〜4個を1クリップにまとめました。31カットを11クリップに。クリップごとに「絵kはk+1番目のショットの構図」と書いて、カットごとのスチルを順番に入れると、カットが変わるたびにその構図に切り替わります。

![「2080」のカットスチルの一部。プロローグから最後のカットまで1枚ずつ](/assets/images/posts/hi-milo-2080/stills.jpg)

実際のクリップをひとつ見てみます。「2080」の最初の場面、クリップC1です。
3カットを8秒の1クリップにまとめました。
このクリップに入れたのはスチル3枚だけです。1枚目は開始の絵、残りの2枚は2番・3番ショットの構図です。

![「2080」クリップC1に入れたスチル3枚。左から開始の絵(ショット1)、ショット2の構図、ショット3の構図](/assets/images/posts/local-llm-ai-film/06-2080-c1-stills.jpg)

プロンプトの全文です。

```text
A three-shot cinematic film sequence with hard cuts between the shots. Photoreal, anamorphic lens look, 35mm film grain, night, heavy snow, a cyberpunk megacity in 2080. Reference image 1 shows the framing of shot 2, reference image 2 shows the framing of shot 3.

Shot 1 (0 to 2.7 seconds): starts on the first frame. Extreme wide high-angle shot; the camera descends very slowly through the falling snow over the neon megacity; small drones glide between the towers and far below the patrol trucks sweep their white scanning beams along the streets.

Hard cut. Shot 2 (2.7 to 5.3 seconds): framed exactly as in reference image 1. Medium static eye-level shot in a dim cramped kitchen. A light grey household robot stands alone at the sink washing a plate under running water. The small ring on its chest glows white and trembles with a faint flicker. Its hands slow down and stop.

Hard cut. Shot 3 (5.3 to 8 seconds): framed exactly as in reference image 2. Close-up. The robot slowly raises its own wet hand in front of its chest and looks at it as if for the first time; water drips from the fingers. Behind the hand the small ring on its chest changes from white to a glowing red for the first time. Its eye rings stay soft white. Slow rack focus from the hand to the red ring.

Audio: no music, no speech, no voices. Shot 1: a low ambient city hum, distant wind, a faint drone whir. Shot 2: running water and clinking dishes that slow and stop, a soft servo whir. Shot 3: a servo whir as the arm lifts, a small joint click as it stops, water drops, then one deep low hum pulse as the ring turns red.
No on-screen text, no subtitles, no logos.
```

- 最初の段落 — クリップ全体の話。ショット3つ、ハードカット、画面の質感、参考画像が何番ショットの構図か
- Shot 1〜3 — 何秒から何秒まで、カメラがどう動き、何が起きるか
- Audio — 音もショットごとに書きます。音楽と話し声は入れず、水の音と機械の音だけ。ナレーションと音楽はあとで別に乗せるからです
- 最後の行 — 文字、字幕、ロゴは禁止

Seedance 2.5、1080p、8秒、128クレジットでした。

料金は、絵が1枚2クレジット、動画が1080pで1秒16クレジットです。
3秒のカット1つが48クレジットで、絵の20倍を超えます。
「2080」の動画の初版(11クリップ + 階段のカット1つ)は1,456クレジット、約124ドルでした。
間違いを絵の段階で見つければ、それだけ安く直せるということです。

**1カットにつき動きは1つ。**

![修正後。後ろから外れる攻撃、肩越しに迫る腕、エマを胸に抱き寄せて殴られる瞬間](/assets/images/posts/hi-milo-2080/fix-after.jpg)

いちばん高くついたのは、52秒のアクションシーンです。5回作り直しました。
「走って → 振り返って → 殴られる」のように、1カットに動きをいくつも入れると、AIがその間でもたつきます。
そこで、攻撃は前のカットで外れるように積み重ねておき、殴られるカットは最初から最後まで走る動作ひとつだけで書きました。
そこだけで1,017クレジット、約86ドル近くかかりました。
ローカルのアニマティックは動きが粗いので、こういうことは事前には見えません。

## 声はこうやって作ります

声も2回作ります。
アニマティックのときは、ローカルのQwen3-TTSで仮の声。長さを測るだけでいいので、0円で。
最終の声は、クラウドで人物ごとに別々に決めました。

| 誰 | 「2080」の最終の声 |
|---|---|
| ナレーター | Gideon(ElevenLabsエンジン) |
| マイロ | Orion(Seed Audio、48 kHz) |
| エマ | 1作目のエマのセリフ5行(16秒)を参考音声にして生成 |

Higgsfieldのデフォルトの声には子どもの声がありませんでした。
そこでエマには1作目の声を参考音声として渡しました。
映像生成(Seedance)にも同じ参考音声を入れたところ、映像の中で直接叫ぶ「Milo!」もエマの声で出てきました。

Seedanceは、音を有効にすると、映像と一緒に音も作ります。
9分の作品の人物のセリフは、そうして映像と一緒に出てきた声です。
マイロの声だけは別に音声合成で作り、機械音っぽさを乗せました。

音楽は、ElevenLabs Musicでキューを別々に作りました(「2080」は5つ)。
雰囲気だけを書いても、編集に合いません。
BPM、キー、区間、どこで止めるかまで書く必要があります。
効果音は、Epidemic Soundのライブラリから持ってきました。効果音は、生成よりライブラリのほうが良いと感じました。
「2080」のナレーションと音楽は、合わせて31クレジット、約2.6ドルでした。

## 最初からクラウドで撮ると

あらためて、9分の作品の話に戻ります。
「Hi, Milo」は、ローカルを使わず、すべてクラウドで作りました。

| | 「Hi, Milo」(すべてクラウド) | 「Hi, Milo: 2080」(絵コンテまでローカル) |
|---|---|---|
| 長さ | 9分19秒 | 89秒 |
| プレビュー | 480pで全編、約2,720クレジット(約231ドル) | 絵コンテ・アニマティックは0円 |
| 直した回数 | 480pの組み立て版14版 | 絵コンテ7版 |
| 捨てたもの | 複数の話と最初の試作、約2,360クレジット(約201ドル) | ローカルの試作483枚、0円 |
| 実際に消えたクレジット | 約8,620(約730ドル) | 約1,470(約125ドル) |

1分あたりにすると、どちらも約80ドル前後です。
完成版の1080pの料金は、どちらにしてもかかります。これは減らせません。

減らせるのは、直すための料金です。
話を一から作り直したり、カットの長さを合わせたり、人物を直したりすることです。
9分の作品は、それをすべてクレジットを払いながらやりました。
最初からクラウドですべて撮って、途中が不自然だったり話を直したりしたくなったら、直すたびにまたクレジットがかかります。
「2080」は、それをMacで0円でやりました。

## こうして作った映画

2本とも、YouTubeにあります。
9分の「Hi, Milo」は[制作記](/ja/2026/12/08/hi-milo/)、90秒の「2080」は[制作記](/ja/2026/12/09/hi-milo-2080/)の一番下で見られます。
この記事の動画の最後には、2本の主な場面を短くつなげました。90秒の「2080」、次に9分の「Hi, Milo」の順です。

## まとめ — この順番で作ります

1. 文章(シノプシス・ストーリー・セリフ)は、いつものClaudeで。数字と設定は、人が確認します。
2. 絵の試作はMacで。人物のいないカットはZ-Image、人物のカットはシートを参考に入れてQwen-Image-Edit。
3. 人物は、正面・側面・背面のシート + 設定の文で固定します。プロンプトごとに、そのまま貼ります。
4. 雰囲気は、色のルール(引くルール)と場所の表、文字の禁止で固定します。
5. 絵コンテとアニマティックは、Macで何版でも0円。セリフの長さもここで測ります。
6. 確定したカットだけをクラウドで。スチル → Seedance 1080p、シートと場所の絵を参考に。1カットにつき動きは1つ。スチルはChatGPTのサブスクで作ってもかまいません(サイズは1672×941)。
7. 声は、仮のものはローカルTTS、最終は人物ごとの声と参考音声で。

お金がかかるのは、絵と動画のクレジットです。
だから試作はMacで無料で何度でも直し、クレジットは確定したカットにだけ使います。
この順番は、それがすべてです。

AIのおかげで、少しだけ映画監督になれました。
かなり難しかったけど、楽しかったです。

## 次回

このチャンネルの韓国語ナレーションは、自分で録音した声をもとにMacで作っています。英語・日本語の吹き替えもMacで作っています。
次回は、その方法です。

自分で録音して入れるのが一番ですが、AIで忙しくなった今は時間が命なので、仕方なく声は自動で作っています。
どうかご了承ください。

## 動画

動画でもまとめました。
絵の作り方、キャラクターと雰囲気の固定、クラウドでの最終動画と声、実際のプロンプト2つ、2本の映画の見どころまで収めています。
韓国語ナレーションが基本で、英語・日本語の吹き替えと字幕もあります。

<div style="position: relative; width: 100%; aspect-ratio: 16 / 9; margin: 1.5rem auto;">
  <iframe src="https://www.youtube.com/embed/tsL7Cdf0LUg?cc_lang_pref=ja&cc_load_policy=1" title="ローカルLLMでAI映画を作る方法 — 絵コンテまで0円、最後だけクラウド" style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
</div>

短く見たい方はショート動画でどうぞ。

<div style="position: relative; width: 100%; max-width: 360px; aspect-ratio: 9 / 16; margin: 1.5rem auto;">
  <iframe src="https://www.youtube.com/embed/6DZmhUX7cLg?cc_lang_pref=ja&cc_load_policy=1" title="ローカルLLMでAI映画を作る方法 — 絵コンテまで0円、最後だけクラウド" style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
</div>

- YouTube ロング動画: [ローカルLLMでAI映画を作る方法 — 絵コンテまで0円、最後だけクラウド](https://www.youtube.com/watch?v=tsL7Cdf0LUg)
- YouTube ショート: [ローカルLLMでAI映画を作る方法 — 絵コンテまで0円、最後だけクラウド](https://www.youtube.com/shorts/6DZmhUX7cLg)

## 出典

- ローカル: Mac Studio M5 Ultra 256GB、2026年12月15日。絵コンテの試験はZ-Image Turbo(mflux、8ビット、9ステップ、1360×768、シード11)、アニマティックはLTX-2.5(MLX 8ビット distilled、1280×704、24fps)、仮の声はQwen3-TTS 1.7B CustomVoice(Ryan)です。
- 「2080」のローカルの記録: Mac Studioの作業フォルダにあるファイルの作成日時(2026年12月8〜9日)。
- 「2080」のクラウドの記録: Higgsfieldの生成履歴(GPT Image 2.6 high 2K 1枚2クレジット、Seedance 2.5 1080p 参照モード・音あり 1秒16クレジット、Seed Audio、ElevenLabs)。
- クレジット: [「Hi, Milo」制作記](/ja/2026/12/08/hi-milo/)、[「Hi, Milo: 2080」制作記](/ja/2026/12/09/hi-milo-2080/)、[ローカル vs クラウドの画像・動画の記事](/ja/2026/12/14/mac-studio-local-vs-cloud-image-video/)のクレジット表。
- ドル換算は Higgsfield の追加購入の定価(1,000クレジット85ドル、2026年12月15日)で、1クレジット約0.085ドルです。実際にはサブスクのクレジットで払ったので、支払額とは少し違うことがあります。
- この記事の画像・動画は、すべてAIモデルで作ったものです。LTX-2.5は LTX-2 Community License です。
- ChatGPTのサブスクの試験: 2026年12月15日、ChatGPTのサブスクでログインしたCodexの画像生成。「2080」のO2・E1・G3を当時のプロンプト・参考画像のまま1カット1回ずつ作り、サイズと時間は実測です。
