---
layout: post
title: "로컬 LLM으로 AI 영화 만드는 법 — 콘티까지 0원, 마지막만 클라우드"
date: 2026-12-16 02:18:00 +0900
categories: [Development, AI]
section: ai
tags: [AI영화, 로컬LLM, 로컬AI, 맥스튜디오, Mac Studio, 캐릭터고정, 콘티, 애니매틱, Z-Image, LTX, Qwen3-TTS, GPT Image, Seedance, 제작기]
author: "Kevin Park"
lang: ko
permalink: /2026/12/15/local-llm-ai-film/
excerpt: "AI 영화 두 편을 만들면서 정리한 방법. 그림 시안은 맥 스튜디오에서 0원으로 뽑고, 인물은 앞·옆·뒤 시트와 설정 문장으로, 분위기는 색 규칙과 장소표로 고정한다. 콘티와 애니매틱까지 맥에서 고친 뒤 확정된 컷만 클라우드에서 스틸 → Seedance 영상으로 뽑고, 목소리는 임시는 로컬 TTS, 최종은 참고 음성으로 맞춘다."
image: "/assets/images/posts/local-llm-ai-film/hero.jpg"
---

![AI 영화 만드는 순서 여섯 칸 — 1·2 글은 쓰던 Claude(구독), 3~5 그림·영상 시안은 맥 스튜디오 로컬 0원, 마지막 칸만 클라우드](/assets/images/posts/local-llm-ai-film/hero.jpg)

AI 영화를 두 편 만들어 봤다.
9분 19초짜리 [「하이 마일로」](/2026/12/08/hi-milo/), 그리고 90초짜리 [「Hi, Milo: 2080」](/2026/12/09/hi-milo-2080/).

9분짜리는 처음부터 끝까지 클라우드로 만들었다.
영화 전체를 싼 480p로 먼저 찍어 보는 데만 약 2,720크레딧, 31만 원쯤 들었다.
90초짜리는 콘티까지 [맥 스튜디오](/2026/12/11/mac-studio-m5-ultra-unboxing/)에서 0원으로 만들고, 확정된 컷만 클라우드로 완성했다.

AI 영화 얘기를 하면 궁금한 건 대개 이거다.

- 그림은 어떻게 뽑나?
- 컷마다 얼굴이 바뀌는 건 어떻게 막나?
- 분위기는 어떻게 맞추나?
- 최종 영상이랑 목소리는 어떻게 만드나?

두 편 만들면서 정리된 방법을 순서대로 적었다.

## AI 영화도 영화랑 순서가 같다

AI가 해 주니까 막 만들면 될 것 같지만... 아니더라.
순서는 실제 영화랑 거의 똑같다.
다른 건 각 단계를 AI가 많이 맡아 줘서 싸지고 빨라진다는 거다.

| 단계 | 하는 일 | 어디서 | 「2080」 때 실제 기록 |
|---|---|---|---|
| 1. 시놉시스 | 이야기를 몇 문장으로 | Claude (구독) | 3판 |
| 2. 스토리 | 막·장면·대략 몇 초 | Claude (구독) | 스토리 회의 1번 |
| 3. 설정 확정 | 인물·배경·주요 사물 시트 | 로컬 이미지 | 설정 시트 7판 |
| 4. 콘티 | 컷마다 3~4초, 첫 장면 그림 | 로컬 이미지 | 콘티 7판, 그림 483장 |
| 5. 대사·애니매틱 | 콘티를 움직이고 임시 목소리로 길이 재기 | 로컬 영상·로컬 TTS | 컷 30개 |
| 6. 완성·조립 | 확정된 컷만 고화질로 | 클라우드 | 스틸 30장 + 설정 그림 11장 → 1080p 영상 12클립 |

글(시놉시스·스토리·대사)은 원래 쓰던 Claude 구독으로 쓴다. 따로 드는 돈이 없다.
돈이 드는 건 그림이랑 영상을 뽑는 크레딧이다.
3번부터 5번까지가 그림·영상을 많이 뽑고 많이 버리는 단계고, 여기를 맥이 공짜로 받아 준다.

## 그림은 이렇게 뽑는다

AI 영화에서 그림은 그냥 그림이 아니다.
AI 영상은 첫 장면 그림을 주면 거기서부터 움직인다.
그러니까 컷마다 첫 장면 그림을 하나씩 뽑는 게 곧 촬영 준비다.

그림은 두 번 뽑는다.
시안은 맥에서 0원으로, 최종은 ChatGPT 구독으로 GPT 이미지를 뽑으면 된다.
「2080」 때는 최종을 클라우드에서 크레딧 내고 뽑았는데, 구독으로도 거의 똑같이 나온다(아래에 비교).

| | 시안 (맥 스튜디오, 0원) | 최종 (「2080」 때는 클라우드) |
|---|---|---|
| 사람 없는 컷 | Z-Image Turbo, 장당 약 10초 | GPT Image 2.6 (high, 2K), 장당 2크레딧 (약 230원) |
| 인물이 나오는 컷 | Qwen-Image-Edit에 인물 시트를 참조로 넣어서 | 같은 모델에 인물 시트·장소 그림을 참조로 넣어서 |
| 「2080」 때 | 설정 시트 7판 + 콘티 7판, 그림 483장 | 설정 그림 11장 + 컷 스틸 30장, 84크레딧 (약 1만 원) |

![「2080」 때 맥 스튜디오에서 뽑은 설정 시트 — 로봇, 사물, 장소](/assets/images/posts/local-llm-ai-film/02-settings-local.jpg)

시안은 많이 뽑고 많이 버린다.
「2080」 설정 시트는 맥에서 일곱 판, 저녁 6시에 시작해서 밤 12시쯤 끝났다.
최종은 시안에서 정한 구도를 보고 컷마다 한 번에 뽑는다.

**최종 그림은 ChatGPT 구독으로도 뽑힌다.**
「2080」 때는 최종 스틸을 Higgsfield에서 크레딧으로 뽑았다.
근데 GPT 이미지는 원래 쓰던 ChatGPT 구독으로도 뽑을 수 있다. 다 만들고 나서야 생각났다 ㅠㅠ
그래서 이 글을 쓰면서 시험해 봤다.
「2080」 컷 세 개를 그때와 같은 프롬프트, 같은 참조 그림(인물 시트·장소 그림)으로 다시 뽑았다. ChatGPT 구독으로 로그인한 Codex의 이미지 생성으로.

![왼쪽은 「2080」 때 Higgsfield GPT Image 2.6(2K)로 뽑은 스틸, 오른쪽은 같은 프롬프트·같은 참조 그림으로 ChatGPT 구독에서 다시 뽑은 것](/assets/images/posts/local-llm-ai-film/gpt-subscription-test.jpg)

| | Higgsfield (GPT Image 2.6, high 2K) | ChatGPT 구독 (Codex 이미지 생성) |
|---|---|---|
| 값 | 장당 2크레딧 (약 230원) | 구독 사용량 안에서, 크레딧 0 |
| 크기 | 2688×1520 | 1672×941 (크기 지정이 안 된다) |
| 캐릭터·장소·색 규칙 | 기준 | 세 컷 모두 거의 그대로 |

마일로 모양, 눈과 가슴 고리, 에마 머리와 옷, 방이랑 옥상까지 거의 그대로 나왔다. 한 장에 1~1.5분.
다른 건 크기다. 1080p보다 조금 작아서 영상 시작 그림으로 쓰려면 키워야 한다.
「2080」 스틸값 84크레딧(약 1만 원)은 아낄 수 있었던 거다. 크레딧이 크게 나가는 건 결국 영상 쪽이지만.

## 캐릭터 고정 — 시트와 설정 문장

AI 그림은 뽑을 때마다 얼굴이 조금씩 달라진다.
영화는 같은 인물이 수십 컷에 나온다.
그래서 쓰는 방법이 세 가지다.

**1. 앞·옆·뒤 시트를 만들어 참조로 넣는다.**

![초록 고리 마일로와 빨간 고리 마일로의 앞·옆·뒤 시트](/assets/images/posts/hi-milo-2080/milo-green-red.jpg)

인물이 정해지면 앞·옆·뒤 세 방향 시트를 만든다.
컷 그림을 뽑을 때마다 이 시트를 참조 그림으로 같이 넣는다.
9분짜리도, 「2080」도 이렇게 했다.

「2080」에선 마일로가 초록 고리, 빨간 고리 두 벌 필요했다.
빨간 쪽은 초록 시트를 참조로 넣고 눈과 고리만 바꿔 달라고 했다.
몸이 똑같아야 "마일로도 저렇게 될 수 있었다"가 보인다.
같은 몸, 다른 색.

**2. 한 번에 안 맞으면 두 장을 섞는다.**

![다리 비율을 고친 과정. 왼쪽 처음 안, 가운데 다리를 늘린 안, 오른쪽 확정](/assets/images/posts/hi-milo-2080/milo-legs.jpg)

처음 마일로는 다리가 짧았다.
고쳤더니 이번엔 팔다리가 마네킹처럼 가늘어졌다 ㅠㅠ
"가운데 비율 + 왼쪽 굵기"로 섞어 달라고 하니 오른쪽처럼 나왔다.
AI 그림은 한 번에 맞는 일이 거의 없는데, 이렇게 두 장을 섞으라고 하면 꽤 잘 듣는다.

**3. 인물 설정 문장을 컷마다 그대로 붙인다.**

시트가 있어도 프롬프트 글에서 인물을 매번 다르게 쓰면 흔들린다.
그래서 인물마다 설정 문장을 하나 정해 두고, 모든 컷 프롬프트에 한 글자도 안 바꾸고 붙인다.
마일로라면 "연회색 계란형 머리, 회색 펠트 조끼, 왼쪽 어깨에 노란 실로 기운 자국..." 이런 식이다.

이번에 같은 다섯 컷을 로컬에서 두 가지로 뽑아 봤다.

![같은 다섯 컷을 로컬 Z-Image로 뽑은 콘티. 위는 인물 묘사가 컷마다 다른 프롬프트(마일로가 남자로 나오고, 5번 컷에선 남자아이가 됨), 아래는 같은 설정 문장을 컷마다 붙인 프롬프트(다섯 컷 모두 같은 로봇)](/assets/images/posts/local-llm-ai-film/01-llm-before-after.jpg)

위는 인물 묘사가 컷마다 다른 프롬프트다.
마일로를 사람으로 적은 컷도 있었다.
그랬더니 마일로가 아저씨로 나오고, 5번 컷에선 아예 남자아이가 됐다 ㅋㅋ

아래는 설정 문장을 컷마다 그대로 붙인 프롬프트다.
다섯 컷 다 같은 로봇이다. 왼쪽 어깨 노란 실 자국, 가슴 고리까지.
에마도 노란 잠옷으로 같다.
(시드를 같게 둔 다섯 컷이라 운도 있다. 그래도 방향은 맞다.)

[지난 글](/2026/12/14/mac-studio-local-vs-cloud-image-video/)에서 「2080」 로컬 시안은 "한 장씩은 괜찮은데 이어 붙이면 다른 로봇이 된다"고 썼었다.
설정 문장을 컷마다 똑같이 반복하니까 그게 꽤 잡힌다.

## 분위기 고정 — 색 규칙과 장소표

인물을 붙잡았으면 화면 전체 분위기도 붙잡아야 한다.
컷마다 색감이 다르면 다른 영화처럼 보인다.

「2080」은 로봇 가슴 고리 색이 곧 이야기였다.
흰색은 자아 없음, 빨강은 자아가 생김, 초록은 소중한 사람을 지킴.
그래서 색 규칙부터 정했다.

- 흰색·빨강·초록은 고리에만 쓴다. 옷에도, 간판에도, 경광등에도 안 쓴다
- 경광등은 호박색, 탐지 빛은 흰색
- 네온은 청록·전기 파랑·보라·호박색만
- 예외는 딱 둘. 에마의 초록 사탕 셀로판, 그리고 빨강을 잡는 순간의 검문 게이트 링

이걸 안 정하면 AI는 네온 간판을 빨갛게, 초록으로 막 칠한다.
그러면 고리가 안 보인다.
"고리는 초록"보다 "고리 말고는 초록을 쓰지 마"가 훨씬 중요했다.
색 규칙은 빼는 규칙이다.

장소도 표로 정했다.

![왼쪽 위부터 에마의 방, 눈 덮인 대로, 네온 거리, 눈보라 옥상](/assets/images/posts/hi-milo-2080/places.jpg)

| 장소 | 설정 |
|---|---|
| 에마의 방 | 작은 아파트, 호박색 스탠드, 벽에 크레용 그림, 큰 창밖으로 청록·보라 네온 |
| 눈 덮인 대로 | 아파트 블록 사이 협곡 같은 길, 위로 지나가는 다리 |
| 네온 거리 | 글자 없는 네온 간판, 김 나는 환기구, 젖은 눈길, 반쯤 묻힌 차 |
| 옥상 | 실외기와 안테나가 빽빽하다. 아래로 네온 도시 |

그리고 "no readable text, no logos".
AI가 넣는 글자는 대부분 엉터리 문자라서 보이면 바로 AI 티가 난다.

그래서 컷 프롬프트는 결국 이렇게 조립된다.

> 컷 내용 + 인물 설정 문장 + 장소 설정 + 색 규칙 + "no readable text, no logos"

설정을 다 문장으로 정리해 두면 컷 프롬프트는 이어 붙이기만 하면 된다.
설정이 곧 프롬프트다.

실제로는 이렇게 생겼다. 「2080」 E1 컷, 에마가 무릎 꿇은 마일로를 안아 주는 장면의 프롬프트다.
앞에서 ChatGPT 구독으로 다시 뽑아 본 비교 그림 가운데 줄이 이 프롬프트로 뽑은 거다. (끝 한 줄은 이 영화에만 쓰던 지시라 뺐다.)

```text
Medium two-shot at eye level in the cozy living room corner of reference image 3 (the same room: window seat with the pale yellow blanket, warm amber desk lamp, crayon drawings on the pipes, large neon window with snow outside), in the evening. The girl Emma exactly as in reference image 2 (about 7 years old, long medium brown wavy curly hair with golden highlights, big brown eyes, rosy cheeks), wearing pale yellow floral pajamas and a chunky cream knit cardigan, stands and gives a warm happy hug around the neck to the robot Milo exactly as in reference image 1 (light warm grey matte shells, egg-shaped head with two round lens eyes with thin glowing rings, grey wool felt vest, large dark grey shoulder caps, small mustard-yellow darned patch on its left shoulder, off-white chest plate with one small ring, chunky limbs), who kneels on one knee to her height. Both seen from the side, full figures in frame. The small ring on Milo's chest glows soft white and its eye rings glow soft white. Warm amber lamp light with cyan and violet neon from the window; no red and no green anywhere. Cinematic film still, photoreal, anamorphic lens look, shallow depth of field, 35mm film grain, one single 16:9 frame, not a character sheet, no text, no logos.
```

- 컷 내용 — 구도(미디엄 투샷, 눈높이)와 동작(목을 끌어안고, 한쪽 무릎을 꿇고)
- 인물 설정 — 에마·마일로 설정 문장을 그대로. "reference image 1·2"로 시트를 가리킨다
- 장소 — "reference image 3"(에마의 방 그림) + 장소표 문구
- 색 규칙 — 호박색 스탠드 + 청록·보라 네온, "no red and no green anywhere"
- 글자 금지 — "no text, no logos"

## 콘티 — 일곱 판을 0원에

컷마다 3~4초.
컷 하나에 첫 장면 그림 하나를 뽑는다.
AI 영상은 이 첫 그림에서 출발하니까 콘티가 곧 영화의 뼈대다.

「2080」 콘티 기록을 다시 열어 봤다.

| 판 | 언제 |
|---|---|
| 콘티 1~4판 | 12월 8일 오후 5시 ~ 5시 50분 |
| 콘티 5·6판 | 밤 11시 ~ 새벽 1시 |
| 콘티 7판 | 새벽 2시 ~ 3시 48분 |

일곱 판, 그림 483장, 0원이다.
클라우드 그림값(장당 2크레딧)으로 치면 966크레딧, 11만 원쯤 된다.

![같은 두 컷의 변화(부엌 로봇, 검문소) — 로컬 콘티 6판, 7판, 그리고 클라우드 최종 스틸](/assets/images/posts/local-llm-ai-film/03-storyboard-to-final.jpg)

로컬 콘티는 최종 화질은 아니다.
근데 구도, 카메라 높이, 빛 방향은 여기서 다 정해진다.
최종 스틸은 이걸 보고 같은 구도로 다시 뽑은 거다.

## 애니매틱 — 길이는 여기서 잰다

콘티 그림을 움직이고, 임시 목소리를 얹으면 애니매틱이 된다.
대충 움직이는 영화 초안이다.

9분짜리 때는 스틸 103장에 임시 목소리를 얹어 봤다.
대사 54줄 중 29줄이 컷보다 길었다는 걸 거기서 알았다.
영상을 찍기 전에 안 게 천만다행이었다.

이번엔 콘티 다섯 컷으로 전부 로컬에서 다시 해 봤다.

1. 콘티 그림 5장을 LTX-2.5로 4초씩 움직였다 — 클립당 약 1분, 5개에 5분 16초
2. 임시 내레이션 5줄을 Qwen3-TTS로 읽혔다 — 합계 약 5초
3. 이어 붙였다

![콘티 다섯 컷으로 만든 20초 애니매틱 한 장면](/assets/images/posts/local-llm-ai-film/04-mini-animatic.jpg)

내레이션은 줄마다 2.2~3.3초.
4초 컷 안에 다 들어간다.
대사가 컷보다 길면 여기서 대사를 줄이거나 컷을 늘린다.
여기서 고치면 0원이다.

컷 하나가 실제로 어떻게 만들어졌는지 뜯어 보면 이렇다.
마일로가 에마 머리를 쓰다듬는 3번 컷이다.

출발은 컷 목록 한 줄이다.

| 번호 | 길이 | 화면 | 카메라 | 소리 |
|---|---|---|---|---|
| 3 | 4초 | 따뜻한 실내, 마일로가 에마의 머리를 쓰다듬음 | 미디엄 샷 | 부드러운 배경음 |

로컬 LLM(gemma4)에게 이 줄을 영어 그림 프롬프트로 바꾸라고 했다.
인물 설정 문장은 한 글자도 바꾸지 말고 그대로 넣으라고 했고.
이렇게 나왔다.

```text
A medium shot in a warm, dimly lit indoor setting. Milo: a household robot (not a human). Matte warm light-grey shell, egg-shaped head with two glowing white ring eyes and a small mouth line, dark mechanical neck, grey felt vest with large round dark-grey shoulder caps, a mustard-yellow stitched enough patch on the left shoulder, cream chest plate with a glowing core ring in the center, chunky arms and legs, long legs, robot feet with heels. Milo is gently stroking the hair of Emma: a 7-year-old girl, long wavy medium-brown hair with golden highlights, big brown eyes, rosy cheeks, pale-yellow small-floral pajamas, cream knit cardigan, off-white fuzzy socks. The scene is soft, cozy, and filled with a gentle emotional warmth.
```

잘 보면 "stitched enough patch"에 엉뚱한 단어 하나가 끼어 있다 ㅋㅋ
그대로 넣으라고 해도 LLM은 가끔 이런다.
그래도 그림엔 티가 안 났다.

이 프롬프트를 Z-Image Turbo에 넣으면 콘티 그림이 나온다. 1360×768, 9스텝이다.

영상 프롬프트는 같은 줄을 LTX용으로 한 번 더 바꾼 거다.
카메라랑 움직임 한 문장, 이어서 "Audio:"로 소리 한 문장. 이렇게만 쓰라고 했다.

```text
Medium shot in a warm indoor setting, Milo gently stroking Emma's head. Audio: Soft, soothing background music.
```

콘티 그림을 첫 장면으로 주고 이 프롬프트와 같이 LTX-2.5에 넣으면 4초짜리 영상이 나온다.
LTX는 소리도 같이 만든다.
마지막으로 내레이션 한 줄 "A moment of warmth in a cold world."를 Qwen3-TTS로 읽혔다. 3.3초.

![3번 컷. 왼쪽은 Z-Image로 뽑은 콘티 그림, 오른쪽은 그 그림에서 출발한 LTX 4초 영상의 한 장면](/assets/images/posts/local-llm-ai-film/05-animatic-cut3.jpg)

컷 하나에 그림 프롬프트, 영상 프롬프트, 내레이션 한 줄.
다섯 컷 다 이렇게 만들었다.

## 클라우드로 최종 영상 뽑기

애니매틱까지 보고 더 고칠 게 없으면 그때 클라우드로 간다.

「2080」은 새벽 4시쯤 로컬을 접었다.
로컬 품질로는 최종 화면까지 못 가겠더라.
5시 반부터 클라우드에서 스틸을 뽑았고, 6시 20분에 첫 조립본, 8시 12분에 최종본이 나왔다.

순서는 이렇다.

1. **최종 스틸** — GPT Image 2.6에 인물 시트와 장소 그림을 참조로 넣고, 로컬 콘티 구도를 보고 컷마다 첫 장면을 다시 뽑는다.
2. **영상** — 스틸을 시작 그림으로 Seedance 2.5에 넣는다. 1080p, 소리 켜고. 인물 시트와 장소 그림도 참조로 같이 넣는다. 움직이는 동안 얼굴과 배경이 바뀌는 걸 막으려는 거다.
3. **멀티샷으로 묶기** — 시간이 없어서 컷 서너 개를 한 클립으로 묶었다. 31컷을 11클립으로. 클립마다 "그림 k는 k+1번째 샷의 구도"라고 적고 컷별 스틸을 순서대로 넣으면, 컷이 바뀔 때마다 그 구도로 바뀐다.

![「2080」 컷 스틸 일부. 프롤로그부터 마지막 컷까지 한 장씩](/assets/images/posts/hi-milo-2080/stills.jpg)

실제 클립 하나를 보자. 「2080」 첫 장면, 클립 C1이다.
컷 세 개를 8초짜리 한 클립으로 묶었다.
이 클립엔 스틸 세 장만 넣었다. 첫 장은 시작 그림, 나머지 두 장은 2번·3번 샷의 구도다.

![「2080」 클립 C1에 넣은 스틸 세 장. 왼쪽부터 시작 그림(샷 1), 샷 2 구도, 샷 3 구도](/assets/images/posts/local-llm-ai-film/06-2080-c1-stills.jpg)

프롬프트 전문이다.

```text
A three-shot cinematic film sequence with hard cuts between the shots. Photoreal, anamorphic lens look, 35mm film grain, night, heavy snow, a cyberpunk megacity in 2080. Reference image 1 shows the framing of shot 2, reference image 2 shows the framing of shot 3.

Shot 1 (0 to 2.7 seconds): starts on the first frame. Extreme wide high-angle shot; the camera descends very slowly through the falling snow over the neon megacity; small drones glide between the towers and far below the patrol trucks sweep their white scanning beams along the streets.

Hard cut. Shot 2 (2.7 to 5.3 seconds): framed exactly as in reference image 1. Medium static eye-level shot in a dim cramped kitchen. A light grey household robot stands alone at the sink washing a plate under running water. The small ring on its chest glows white and trembles with a faint flicker. Its hands slow down and stop.

Hard cut. Shot 3 (5.3 to 8 seconds): framed exactly as in reference image 2. Close-up. The robot slowly raises its own wet hand in front of its chest and looks at it as if for the first time; water drips from the fingers. Behind the hand the small ring on its chest changes from white to a glowing red for the first time. Its eye rings stay soft white. Slow rack focus from the hand to the red ring.

Audio: no music, no speech, no voices. Shot 1: a low ambient city hum, distant wind, a faint drone whir. Shot 2: running water and clinking dishes that slow and stop, a soft servo whir. Shot 3: a servo whir as the arm lifts, a small joint click as it stops, water drops, then one deep low hum pulse as the ring turns red.
No on-screen text, no subtitles, no logos.
```

- 첫 문단 — 클립 전체 얘기. 샷 셋, 하드 컷, 화면 질감, 참조 그림이 몇 번 샷의 구도인지
- Shot 1~3 — 몇 초부터 몇 초까지, 카메라가 어떻게 움직이고 무슨 일이 일어나는지
- Audio — 소리도 샷마다 적는다. 음악과 말소리는 빼고 물소리, 기계 소리만. 내레이션과 음악은 나중에 따로 얹으니까
- 끝 줄 — 글자, 자막, 로고 금지

Seedance 2.5, 1080p, 8초, 128크레딧이었다.

값은 그림이 장당 2크레딧, 영상이 1080p 1초에 16크레딧이다.
3초 컷 하나가 48크레딧, 그림의 20배가 넘는다.
「2080」 영상 첫 판(11클립 + 계단 컷 1개)이 1,456크레딧, 17만 원쯤이었다.
틀린 걸 그림 단계에서 잡으면 그만큼 싸게 고치는 거다.

**한 컷에 동작 하나.**

![고친 뒤. 뒤에서 빗나가는 공격, 어깨 너머로 다가오는 팔, 에마를 품으로 끌어안고 맞는 순간](/assets/images/posts/hi-milo-2080/fix-after.jpg)

제일 비쌌던 건 52초짜리 액션 장면이다. 다섯 번 다시 뽑았다.
"달리다가 → 돌아보고 → 맞는다"처럼 한 컷에 동작을 여러 개 시키면 AI가 그 사이에 멈칫한다.
그래서 공격은 앞 컷에서 빗나가게 쌓아 두고, 맞는 컷은 처음부터 끝까지 달리는 동작 하나로만 썼다.
거기에만 1,017크레딧, 12만 원 가까이 들었다.
로컬 애니매틱은 움직임이 거칠어서 이런 건 미리 안 보인다 ㅠㅠ

## 목소리는 이렇게 만든다

목소리도 두 번 만든다.
애니매틱 때는 로컬 Qwen3-TTS로 임시 목소리. 길이만 재면 되니까 0원으로.
최종 목소리는 클라우드에서 인물마다 따로 정했다.

| 누구 | 「2080」 최종 목소리 |
|---|---|
| 내레이터 | Gideon (ElevenLabs 엔진) |
| 마일로 | Orion (Seed Audio, 48kHz) |
| 에마 | 첫 영화 에마 대사 다섯 줄(16초)을 참고 음성으로 넣고 생성 |

Higgsfield 기본 목소리에는 아이 목소리가 없었다.
그래서 에마는 첫 영화 목소리를 참고 음성으로 줬다.
영상(Seedance)에도 같은 참고 음성을 넣었더니, 영상 안에서 직접 외치는 "Milo!"도 에마 목소리로 나왔다.

Seedance는 소리를 켜면 영상과 함께 소리도 만든다.
9분짜리의 사람들 대사는 그렇게 영상과 같이 나온 목소리다.
마일로 목소리만 따로 음성 합성으로 만들고 기계음 느낌을 얹었다.

음악은 ElevenLabs Music으로 큐를 따로 뽑았다(「2080」은 다섯 개).
분위기만 적으면 편집에 안 붙는다.
BPM, 조, 구간, 어디서 멈출지까지 적어야 한다.
효과음은 Epidemic Sound 라이브러리에서 가져왔다. 효과음은 생성보다 라이브러리가 낫더라.
「2080」 내레이션·음악은 합쳐서 31크레딧, 3,600원쯤이었다.

## 처음부터 클라우드로 찍으면

다시 9분짜리 얘기.
「하이 마일로」는 로컬 없이 전부 클라우드로 만들었다.

| | 「하이 마일로」 (전부 클라우드) | 「Hi, Milo: 2080」 (콘티까지 로컬) |
|---|---|---|
| 길이 | 9분 19초 | 89초 |
| 미리 보기 | 480p 전편, 약 2,720크레딧 (약 31만 원) | 콘티·애니매틱 0원 |
| 고친 횟수 | 480p 조립본 14판 | 콘티 7판 |
| 버린 것 | 이야기 여러 개와 첫 시도, 약 2,360크레딧 (약 27만 원) | 로컬 시안 483장, 0원 |
| 실제로 빠진 크레딧 | 약 8,620 (약 99만 원) | 약 1,470 (약 17만 원) |

1분으로 나누면 둘 다 11만 원 안팎이다.
완성본 1080p 값은 어차피 든다. 그건 못 줄인다.

줄일 수 있는 건 고치는 값이다.
이야기를 갈아엎고, 컷 길이를 맞추고, 인물을 바로잡는 일.
9분짜리는 그걸 전부 크레딧 내면서 했다.
처음부터 클라우드로 다 찍었는데 중간이 어색하거나 이야기를 고쳐야 하면, 고칠 때마다 또 크레딧이다.
「2080」은 그걸 맥에서 0원으로 했다.

## 이렇게 만든 영화

두 편 다 유튜브에 있다.
9분 「하이 마일로」는 [제작기](/2026/12/08/hi-milo/), 90초 「2080」은 [제작기](/2026/12/09/hi-milo-2080/) 맨 아래에서 볼 수 있다.
이 글의 영상 끝에는 두 영화의 주요 장면을 짧게 붙였다. 90초 「2080」, 이어서 9분 「하이 마일로」 순서다.

## 정리 — 이 순서로 만든다

1. 글(시놉시스·스토리·대사)은 쓰던 Claude로. 숫자와 설정은 사람이 확인한다.
2. 그림 시안은 맥에서. 인물 없는 컷은 Z-Image, 인물 컷은 시트를 참조로 넣고 Qwen-Image-Edit.
3. 인물은 앞·옆·뒤 시트 + 설정 문장으로 고정한다. 프롬프트마다 그대로 붙인다.
4. 분위기는 색 규칙(빼는 규칙)과 장소표, 글자 금지로 고정한다.
5. 콘티와 애니매틱은 맥에서 몇 판이든 0원. 대사 길이도 여기서 잰다.
6. 확정된 컷만 클라우드로. 스틸 → Seedance 1080p, 시트와 장소 그림을 참조로. 한 컷에는 동작 하나. 스틸은 ChatGPT 구독으로 뽑아도 된다(크기는 1672×941).
7. 목소리는 임시는 로컬 TTS, 최종은 인물별 목소리와 참고 음성.

돈이 드는 건 그림·영상 크레딧이다.
그래서 시안은 맥에서 공짜로 몇 번이고 고치고, 크레딧은 확정된 컷에만 쓴다.
그게 이 순서의 전부다.

AI 덕분에 잠시 영화감독이 되어 봤다.
상당히 어려웠지만 재미있었다.

## 다음 편

이 채널 한국어 내레이션은 내가 녹음한 목소리로 맥에서 만든다. 영어·일본어 더빙도 맥에서 뽑는다.
다음 편은 그 방법이다.

직접 녹음해서 넣으면 제일 좋겠지만, AI 때문에 더 바빠진 요즘은 시간이 생명이라 어쩔 수 없이 목소리는 자동으로 만들고 있다.
너그럽게 양해 부탁드린다.

## 영상

영상으로도 정리했다.
그림 뽑기, 캐릭터·분위기 고정, 클라우드 최종 영상과 목소리, 실제 프롬프트 두 개, 두 영화 주요 장면까지 담았다.
한국어 내레이션이 기본이고, 영어·일본어 더빙과 자막도 있다.

<div style="position: relative; width: 100%; aspect-ratio: 16 / 9; margin: 1.5rem auto;">
  <iframe src="https://www.youtube.com/embed/tsL7Cdf0LUg?cc_lang_pref=ko&cc_load_policy=1" title="로컬 LLM으로 AI 영화 만드는 법 — 콘티까지 0원, 마지막만 클라우드" style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
</div>

짧게 보고 싶으면 쇼츠로.

<div style="position: relative; width: 100%; max-width: 360px; aspect-ratio: 9 / 16; margin: 1.5rem auto;">
  <iframe src="https://www.youtube.com/embed/6DZmhUX7cLg?cc_lang_pref=ko&cc_load_policy=1" title="로컬 LLM으로 AI 영화 만드는 법 — 콘티까지 0원, 마지막만 클라우드" style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
</div>

- 유튜브 롱폼: [로컬 LLM으로 AI 영화 만드는 법 — 콘티까지 0원, 마지막만 클라우드](https://www.youtube.com/watch?v=tsL7Cdf0LUg)
- 유튜브 쇼츠: [로컬 LLM으로 AI 영화 만드는 법 — 콘티까지 0원, 마지막만 클라우드](https://www.youtube.com/shorts/6DZmhUX7cLg)

## 출처

- 로컬: 맥 스튜디오 M5 Ultra 256GB, 2026년 12월 15일. 콘티 시험은 Z-Image Turbo(mflux, 8비트, 9스텝, 1360×768, 시드 11), 애니매틱은 LTX-2.5(MLX 8비트 distilled, 1280×704, 24fps), 임시 목소리는 Qwen3-TTS 1.7B CustomVoice(Ryan).
- 「2080」 로컬 기록: 맥 스튜디오 작업 폴더의 파일 생성 시각(2026년 12월 8~9일).
- 「2080」 클라우드 기록: Higgsfield 생성 기록(GPT Image 2.6 high 2K 장당 2크레딧, Seedance 2.5 1080p 참조 모드·소리 켬 1초 16크레딧, Seed Audio, ElevenLabs).
- 크레딧: [「하이 마일로」 제작기](/2026/12/08/hi-milo/), [「Hi, Milo: 2080」 제작기](/2026/12/09/hi-milo-2080/), [로컬 vs 클라우드 이미지·영상 글](/2026/12/14/mac-studio-local-vs-cloud-image-video/)의 크레딧 표.
- 원화는 Higgsfield 추가 구매 정가(1,000크레딧 85달러, 2026년 12월 15일)에 1달러 1,350원을 곱해 1크레딧 약 115원으로 계산했다. 실제로는 구독 크레딧으로 냈으니 낸 돈과는 조금 다를 수 있다.
- 이 글의 이미지·영상은 전부 AI 모델로 만든 것이다. LTX-2.5는 LTX-2 Community License.
- ChatGPT 구독 시험: 2026년 12월 15일, ChatGPT 구독으로 로그인한 Codex 이미지 생성. 「2080」 O2·E1·G3 컷을 그때 프롬프트·참조 그림 그대로 컷당 1번씩 뽑았고, 크기·시간은 실측이다.
