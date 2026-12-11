---
layout: post
title: "月1,766万ウォンのAPI代 vs 2,000万ウォンのMac Studio"
date: 2026-12-12 04:00:00 +0900
categories: [Development, AI]
section: ai
tags: [Mac Studio, M5 Ultra, 開封レビュー, ローカルLLM, API料金, oMLX, Qwen, Gemma, gpt-oss, 画像生成]
author: "Kevin Park"
lang: ja
slug: mac-studio-m5-ultra-unboxing
permalink: /ja/:year/:month/:day/:title/
redirect_from:
  - /ja/2026/12/11/mac-studio-m5-ultra-unboxing-ja/
  - /2026/12/11/mac-studio-m5-ultra-unboxing-ja/
excerpt: "2,000万ウォンのM5 Ultra 256GB搭載Mac Studioが届きました。同じ作業をAPIで回すと月1,766万ウォンかかる計算だったので買いました。開封、Mac miniとのサイズ・重さ比較(3.70kg)、MacBookとのスペック比較、AIモデル3つを2時間動かした統計、画像・動画生成の簡単な感想までまとめています。"
image: "/assets/images/posts/mac-studio-m5-ultra-unboxing/hero.jpg"
---

![机の上にMac StudioとMac miniを並べた様子](/assets/images/posts/mac-studio-m5-ultra-unboxing/hero.jpg)

Mac Studioが届きました。

M5 Ultraにメモリ256GB。
2,000万ウォン（約1万4,800ドル）です。

高いです。
でも同じ作業をAPIで回すと、月に1,766万ウォン（約1万3,080ドル）かかります。

今日は、なぜ買ったのかから、開封、スペック比較、AIモデル3つを載せて2時間動かした結果までまとめます。

## なぜ買ったのか

任せたい作業は、軽くて単純な繰り返しです。
メールの分類、要約、翻訳、ファイル整理といったものです。

最初はAIサービスのサブスクリプションアカウントで回していました。
1〜2週間で利用パターンを検知されて、ブロックされてしまいました。
（私の経験です。）

では、APIで回したらいくらかかるのか。
計算してみました。

| 同じ量をAPIで処理すると | 月額コスト | Mac代2,000万ウォンが回収できるまで |
|---|---|---|
| 最も安いクラス (Claude Haiku 5.5 · GPT-6 Luna) | 約88万ウォン（約654ドル） | 約2年 |
| **中間クラス (Claude Sonnet 5.5 · GPT-6.2 Sol)** | **約1,766万ウォン（約1万3,080ドル）** | **2か月以内** |
| 上位クラス (Claude Opus 5.5 · Gemini 4 Carbon) | 約3,532万ウォン（約2万6,160ドル） | 1か月以内 |

前提条件があります。

- 処理量は、下の「2時間動かしてみた」でこのMacが実際に処理した量です(19,919件)。
- それを1か月間動かし続けられる量に引き伸ばし、そのうち80%だけ使うものとしました。顧客が増えれば最大値に近い量を使うことになるからです。
- 料金は各社の公式標準価格(2026年12月)、1ドル1,350ウォンです。Batchで回すと半額になります。
- トークン数はMac Studio上のモデルで測った値なので、API側の実際のトークン数とは少し違う場合があります。
- 電気代は含めていません。

顧客が増えるほど、この数字に近づきます。
中間クラスなら、2か月かからずにMacの代金が回収できます。

お金だけの話でもありません。
会社のデータが海の向こうのサーバーに送られるのは、気持ち悪いと感じます。
推論が必要な作業はAPIを使うとしても、送るデータは最小限にしたかったんです。

## 箱からしてずっしり

![Mac Studioと書かれた白い箱](/assets/images/posts/mac-studio-m5-ultra-unboxing/01-box.jpg)

箱の側面にMac Studioと書かれています。
上には持ち手のストラップが付いています。

持ち上げると、まず重いです。
あとで秤で量ってみたら、理由がありました（笑）

![箱を開けると本体がすぐ見え、台座の下に電源ケーブルがある](/assets/images/posts/mac-studio-m5-ultra-unboxing/02-inside.jpg)

蓋を開けると、本体がすぐ見えます。
本体を取り出して台座を持ち上げると、電源ケーブルが1本。

付属品はそれだけです。
キーボード、マウス、モニターは自分で用意してくださいということですね。

## 背面

![背面に電源とケーブルを接続する様子](/assets/images/posts/mac-studio-m5-ultra-unboxing/03-back.jpg)

背面に、まず電源とモニターのケーブルを挿しました。
前面にもポートがあるので、頻繁に抜き差しするものはそちらを使えば大丈夫です。

## Mac miniの隣に置くと大きさが違う

![上から見たMac StudioとMac mini](/assets/images/posts/mac-studio-m5-ultra-unboxing/04-side-by-side-top.jpg)

Mac miniの隣に置いてみました。

大きさの差がすごいです。

公式寸法で見ると、Mac Studioは19.7 × 19.7 × 9.5cm。
Mac mini(現行の12.7cmモデル)は12.7 × 12.7 × 5.0cmです。

体積にすると4.6倍ほどになります。

## 秤に載せてみた

![秤の上のMac Studio 3.70kgとMac mini 0.65kg](/assets/images/posts/mac-studio-m5-ultra-unboxing/05-scale.jpg)

持ったときにかなり重かったので、秤に載せてみました。

| | 秤での実測 | 公式仕様 |
|---|---|---|
| Mac Studio (M5 Ultra) | 3.70kg | 3.6kg |
| Mac mini | 0.65kg | 0.67kg |

約5.7倍です。
家庭用の秤(目盛り50g)なので、小数第2位はだいたいで見てください。

体積は4.6倍なのに、重さは5.7倍。
中身がぎっしり詰まっているということです。

## スペック — 私のMacBookと比較

![初回起動後の「このMacについて」画面、チップApple M5 Ultra、メモリ256GB](/assets/images/posts/mac-studio-m5-ultra-unboxing/06-about-this-mac.jpg)

電源を入れて設定を済ませたら、まず「このMacについて」を開いてみました。
チップはApple M5 Ultra、メモリは256GBです。

いま使っているMacBook Pro(M3 Max 48GB)と並べるとこうなります。
2台のシステム情報で直接確認した値です。

| | Mac Studio | MacBook Pro |
|---|---|---|
| チップ | M5 Ultra | M3 Max |
| CPU | 36コア（スーパー12 + 高性能24） | 16コア（高性能12 + 高効率4） |
| GPU | 80コア | 40コア |
| メモリ | 256GB | 48GB |
| メモリ帯域幅（Apple公式） | 1.2TB/s | 400GB/s |
| SSD | 2TB | 2TB |

ローカルAIで一番大事なのは、メモリと帯域幅です。

メモリはモデルが載る場所で、
帯域幅はそのモデルをどれだけ速く読み出せるかです。

実際に同じモデル・同じエンジンでメールの要約を1通ずつ頼んでみたところ、Mac Studioのほうが3.1倍速かったです。
帯域幅の差(1.2TB/s ÷ 400GB/s = 3倍)とほぼ同じ数字が出ました。

ちなみに、注文したときは256GBが最上位のオプションでした。
注文したあとに512GBが出てしまいました…

なので「フルオプション」ではなく、注文当時のチップとメモリで選べた最上位のオプションです。
SSDは2TBです。

## モニターなしでサーバーに

このMacは、机で使うために買ったのではありません。

オフィスに置いて、AIサーバーとして使います。
ログインしなくても、電源さえ入ればAIサーバーが自動で立ち上がるようにしてあります。

実際の作業は、私のMacBookからリモートで指示します。
Mac Studioは計算だけを担当します。

## 常時起動しておくモデル3つ

256GBもあるのに、モデルを1つしか載せないのはもったいないです。
3つ選んで、常に載せておくことにしました。

| モデル | サイズ(全体 / 実際に動く部分) | ダウンロードしたファイル | 任せる仕事 |
|---|---|---|---|
| Qwen4 35B-A3B | 35B / 3B | 約30GB | 速い働き手 — メールの要約・分類 |
| Gemma4 26B-A4B | 26B / 4B | 約14GB | 韓国語がきれいなほう — 推敲・書き直し |
| gpt-oss 120B | 120B / 約5B | 約61GB | 大きな頭脳 — もう少し考える必要がある仕事 |

選んだ基準は4つです。

1. **商用利用できるライセンス。** 3つともApache-2.0です(モデルカード基準)。
2. **MoE構造。** 全体は大きくても、一度に動く部分は3〜5Bなので速いです。
3. **韓国語が使える。** 私が使う用途はすべて韓国語です。
4. **3つ全部載せても256GBに収まる。** 3つ合わせて約107GBです。

gpt-oss 120Bは、私のMacBook(48GB)にはそもそも載せられません。
これが256GBを買った理由の1つです。

エンジンはoMLXを使っています。
Mac専用で、複数のリクエストをまとめて一度に処理してくれます。

実は最初はOllamaで始めたのですが…その話は次回あらためて書きます。
明け方にMacが落ちるという事件がありました（笑）

## 2時間動かしてみた

モデル3つを同時に立ち上げて、合成した韓国語のメール要約を2時間ぶっ通しで頼みました。
モデルごとに同時に4件ずつ、合計12件が常に流れ込み続ける状況です。

![2時間のあいだ、メモリが約120GBで平らに保たれたグラフ](/assets/images/posts/mac-studio-m5-ultra-unboxing/07-memory.png)

| モデル | 処理したリクエスト | 失敗 | 応答時間(中央値) |
|---|---|---|---|
| Gemma4 26B | 8,321件 | 0 | 3.45秒 |
| Qwen4 35B | 6,507件 | 0 | 4.16秒 |
| gpt-oss 120B | 5,091件 | 0 | 5.67秒 |
| 合計 | **19,919件** | **0** | |

2時間で19,919件。
失敗は1件もありませんでした。

メモリは開始時に107GB、1分ほどで119GB付近まで上がり、そのあと最後までそのままでした。
最初の20分と最後の20分の応答速度も、ほとんど同じでした。

1件ずつ動かしたときの文字を出す速度(トークン/秒)はこのくらいです。

| モデル | トークン/秒 |
|---|---|
| Qwen4 35B | 235 |
| Gemma4 26B | 176 |
| gpt-oss 120B | 136 |

さらに、Qwen4 1つでメール1,000通の要約を同時に16件ずつ流し込むと、7.6分で終わります。
1日分のメールが、コーヒーを1杯飲む時間で片づきます。

この試験に使ったメールは、すべて合成データです。

## 画像・動画生成も試してみた

256GBあれば、画像・動画のモデルも一緒に載せられます。
LLMとはエンジンが違いますが、同じメモリを分け合って使います。

同じ文(机の上の赤いスタンド)で、いくつか作ってみました。

![Z-Image Turbo、FLUX.2 klein、Qwen-Image、Qwen-Image-Editで作ったスタンドの写真4枚](/assets/images/posts/mac-studio-m5-ultra-unboxing/08-image-gen.jpg)

| モデル | やったこと | かかった時間 |
|---|---|---|
| FLUX.2 klein 4B | 1024 × 1024の画像 | 3.3秒 |
| Z-Image Turbo | 1024 × 1024の画像 | 8.3秒 |
| Qwen-Image-2512 | 1024 × 1024の画像 (30ステップ) | 81秒 |
| Qwen-Image-Edit-2511 | 「赤いスタンドを青色に、ほかはそのまま」 | 220秒 |

FLUX.2 kleinはとにかく速いです。
Z-Image Turboは8秒なのに写真のようです。ラフ案を作るときは、これが一番よかったです。

Qwen-Image-Editは遅いですが、頼んだところだけを正確に変えてくれます。
スタンドの色だけが青くなり、机、壁、照明はそのままです。

ただ、ハングルはまだ苦手です。

![「맥 스튜디오」と頼んだのに「맥스튜디도」と出てきた看板](/assets/images/posts/mac-studio-m5-ultra-unboxing/09-korean-sign.jpg)

「맥 스튜디오」(Mac Studioの韓国語表記)と書かれた看板を頼んだところ…
「맥스튜디도」と出てきました（笑）

スペースが抜けて、最後の文字も間違っています。
ハングルが入る画像は、まだ人の手で直す必要があります。

動画も、短く試してみました。

![LTX-2.5とFastMetal 5Bで作った短い動画のシーン](/assets/images/posts/mac-studio-m5-ultra-unboxing/10-video-gen.jpg)

| モデル | やったこと | かかった時間 |
|---|---|---|
| LTX-2.5 | 704 × 448、4秒の動画 (音声付き) | 20秒 |
| FastMetal 5B | 832 × 448、5秒の動画 | 8.6秒 |

解像度は低めですが、短いクリップならすぐ出てきます。

実際に使ったこともあります。
[「Hi, Milo: 2080」](/ja/2026/12/09/hi-milo-2080/)を作るとき、ストーリーボードとラフ案をこのMacでZ-Image TurboとQwen-Image-Editを使って作りました。
クレジットは0です。

最終的な画面だけ、クラウドで作り直しました。
繰り返しと選別はローカルで、最後の品質だけクラウドで。
こうして使い分けるとよかったです。

## 正直なひとこと

NVIDIAのBlackwellのような機材よりは遅いです。
推論能力も、まだまだ遠く及ばないと思います。

Qwen4は、韓国語の回答にときどき漢字が混ざります。
エンジンもまだ熟成していません。明け方にMacが落ちたのも、エンジンの問題でした。

それでも、軽くて単純な作業を延々と繰り返させるには、これ以上のものはありません。
メールの分類、要約、翻訳、ラフ案づくりといった作業です。

用途に合わせて使えばいいんです。

## 次回

次回は、モデルを複数載せて、実際の業務で比較してみます。
速度、品質、韓国語、漢字の混ざり具合まで。

どのモデルがどの仕事に合うのか、数字でまとめてみるつもりです。

## 動画

動画にもまとめました。
開封から2時間動かした結果まで入っています。
韓国語ナレーションが基本で、日本語など6言語の吹き替えと字幕もあります。

<div style="position: relative; width: 100%; aspect-ratio: 16 / 9; margin: 1.5rem auto;">
  <iframe src="https://www.youtube.com/embed/8-LDCEVmzp8?cc_lang_pref=ja&cc_load_policy=1" title="月のAPI費用 1,766万ウォン vs 2,000万ウォンのMac Studio" style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
</div>

短く見たい方はショート動画でどうぞ。

<div style="position: relative; width: 100%; max-width: 360px; aspect-ratio: 9 / 16; margin: 1.5rem auto;">
  <iframe src="https://www.youtube.com/embed/HOZAX64ZK7k?cc_lang_pref=ja&cc_load_policy=1" title="2,000万ウォンのMac Studio、APIなら月1,766万ウォン" style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
</div>

- YouTube ロング動画: [月のAPI費用 1,766万ウォン vs 2,000万ウォンのMac Studio](https://www.youtube.com/watch?v=8-LDCEVmzp8)
- YouTube ショート: [2,000万ウォンのMac Studio、APIなら月1,766万ウォン](https://www.youtube.com/shorts/HOZAX64ZK7k)
