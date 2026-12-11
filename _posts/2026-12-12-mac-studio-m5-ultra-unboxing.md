---
layout: post
title: "한 달 API비 1,766만 원 vs 2,000만 원 맥 스튜디오"
date: 2026-12-12 04:00:00 +0900
categories: [Development, AI]
section: ai
tags: [맥스튜디오, Mac Studio, M5 Ultra, 개봉기, 로컬LLM, API비용, oMLX, Qwen, Gemma, gpt-oss, 이미지생성]
author: "Kevin Park"
lang: ko
excerpt: "2,000만 원짜리 M5 Ultra 256GB 맥 스튜디오가 왔다. 같은 일을 API로 돌리면 한 달 1,766만 원이라 샀다. 개봉, 맥미니와 크기·무게 비교(3.70kg), 맥북과 스펙 비교, AI 모델 3개를 2시간 돌린 통계, 이미지·영상 생성 간단 후기까지 적었다."
image: "/assets/images/posts/mac-studio-m5-ultra-unboxing/hero.jpg"
---

![맥 스튜디오와 맥미니를 책상 위에 나란히 둔 모습](/assets/images/posts/mac-studio-m5-ultra-unboxing/hero.jpg)

맥 스튜디오가 왔다.

M5 Ultra에 메모리 256GB.
2,000만 원짜리다.

비싸다.
근데 같은 일을 API로 돌리면 한 달에 1,766만 원이 나온다.

오늘은 왜 샀는지부터 개봉, 스펙 비교, AI 모델 3개를 올려서 2시간 돌려본 것까지 정리해 본다.

## 왜 샀냐면

시킬 일은 가볍고 단순한 반복 작업이다.
메일 분류, 요약, 번역, 파일 정리 같은 거.

처음엔 AI 서비스 구독 계정으로 돌렸다.
1~2주 만에 사용 패턴이 잡혀서 막혔다 ㅠㅠ
(내 경험이다.)

그럼 API로 돌리면 얼마나 들까?
계산해 봤다.

| 같은 양을 API로 처리하면 | 한 달 비용 | 맥 값 2,000만 원이 나오는 데 |
|---|---|---|
| 가장 싼 급 (Claude Haiku 5.5 · GPT-6 Luna) | 약 88만 원 | 약 2년 |
| **중간 급 (Claude Sonnet 5.5 · GPT-6.2 Sol)** | **약 1,766만 원** | **두 달 안** |
| 상위 급 (Claude Opus 5.5 · Gemini 4 Carbon) | 약 3,532만 원 | 한 달 안 |

조건이 있다.

- 처리량은 아래 「2시간 돌려봤다」에서 이 맥이 실제로 처리한 양이다(19,919건).
- 그걸 한 달 내내 돌릴 수 있는 양으로 늘리고, 그중 80%만 쓴다고 쳤다. 고객이 늘면 최대치 가까이 쓰게 되니까.
- 가격은 각 회사 공식 표준가(2026년 12월), 1달러 1,350원. Batch로 돌리면 절반이다.
- 토큰 수는 맥 스튜디오 모델로 잰 값이라 API 쪽 실제 토큰 수와는 조금 다를 수 있다.
- 전기료는 뺐다.

고객이 늘수록 이 숫자에 가까워진다.
중간 급이면 두 달이 안 돼서 맥 값이 나온다.

돈만 있는 것도 아니다.
회사 데이터가 바다 건너 서버로 가는 게 찝찝하다.
추론이 필요한 일은 API를 쓰되, 보내는 데이터는 최소한으로 하고 싶었다.

## 상자부터 묵직하다

![Mac Studio라고 적힌 흰 상자](/assets/images/posts/mac-studio-m5-ultra-unboxing/01-box.jpg)

상자 옆에 Mac Studio.
위에는 손잡이 끈이 달려 있다.

들어 보면 일단 무겁다.
뒤에서 저울로 재 봤는데 이유가 있더라 ㅎㅎ

![상자를 열면 본체가 바로 보이고, 받침 아래에는 전원 케이블이 있다](/assets/images/posts/mac-studio-m5-ultra-unboxing/02-inside.jpg)

뚜껑을 열면 본체가 바로 보인다.
본체를 꺼내고 받침을 들면 전원 케이블 하나.

구성품은 그게 끝이다.
키보드, 마우스, 모니터는 알아서 ㅋㅋ

## 뒷면

![뒷면에 전원과 케이블을 연결하는 모습](/assets/images/posts/mac-studio-m5-ultra-unboxing/03-back.jpg)

뒷면에 전원이랑 모니터 케이블부터 꽂았다.
앞면에도 포트가 있어서 자주 뺐다 꽂는 건 앞으로 쓰면 된다.

## 맥미니 옆에 두니 덩치가 다르다

![위에서 본 맥 스튜디오와 맥미니](/assets/images/posts/mac-studio-m5-ultra-unboxing/04-side-by-side-top.jpg)

맥미니 옆에 놔 봤다.

크기 차이가 어마어마하다.

공식 치수로 보면 맥 스튜디오는 19.7 × 19.7 × 9.5cm.
맥미니(지금 나오는 12.7cm 모델)는 12.7 × 12.7 × 5.0cm.

부피로 치면 4.6배 정도 된다.

## 저울에 올려봤다

![저울 위의 맥 스튜디오 3.70kg, 맥미니 0.65kg](/assets/images/posts/mac-studio-m5-ultra-unboxing/05-scale.jpg)

들었을 때 상당히 무거웠어서 저울에 올려봤다.

| | 저울 실측 | 공식 사양 |
|---|---|---|
| 맥 스튜디오 (M5 Ultra) | 3.70kg | 3.6kg |
| 맥미니 | 0.65kg | 0.67kg |

약 5.7배.
가정용 저울(눈금 50g)이라 소수점 둘째 자리는 대충 봐야 한다.

부피는 4.6배인데 무게는 5.7배.
안이 꽉 차 있다는 거다.

## 스펙 — 내 맥북이랑 비교

![첫 부팅 뒤 이 Mac에 관하여 화면, 칩 Apple M5 Ultra와 메모리 256GB](/assets/images/posts/mac-studio-m5-ultra-unboxing/06-about-this-mac.jpg)

전원 켜고 설정 마치고 '이 Mac에 관하여'부터 열어봤다.
칩 Apple M5 Ultra, 메모리 256GB.

지금 쓰고 있는 맥북 프로(M3 Max 48GB)랑 나란히 놓으면 이렇다.
두 기기 시스템 정보에서 직접 확인한 값이다.

| | 맥 스튜디오 | 맥북 프로 |
|---|---|---|
| 칩 | M5 Ultra | M3 Max |
| CPU | 36코어 (슈퍼 12 + 성능 24) | 16코어 (성능 12 + 효율 4) |
| GPU | 80코어 | 40코어 |
| 메모리 | 256GB | 48GB |
| 메모리 대역폭 (Apple 공식) | 1.2TB/s | 400GB/s |
| SSD | 2TB | 2TB |

로컬 AI에서 제일 중요한 건 메모리랑 대역폭이다.

메모리는 모델이 올라갈 자리고,
대역폭은 그 모델을 얼마나 빨리 읽어내느냐다.

실제로 같은 모델, 같은 엔진으로 메일 요약을 한 통씩 시켜 보니까 맥 스튜디오가 3.1배 빨랐다.
대역폭 차이(1.2TB/s ÷ 400GB/s = 3배)랑 거의 같은 숫자가 나오더라.

참고로 주문할 땐 256GB가 최고 옵션이었다.
주문하고 나니까 512GB가 나왔다 ㅠㅠ

그래서 "풀옵션"은 아니고, 주문 당시 칩·메모리 기준 최고 옵션이다.
SSD는 2TB다.

## 모니터 없이 서버로

이 맥은 책상에서 쓰려고 산 게 아니다.

사무실에 두고 AI 서버로 쓴다.
로그인하지 않아도 전원만 들어오면 AI 서버가 알아서 뜨게 해 뒀다.

실제 작업은 내 맥북에서 원격으로 시킨다.
맥 스튜디오는 계산만 한다.

## 상시로 띄워 둔 모델 3개

256GB가 있으니까 모델 하나만 올리긴 아깝다.
세 개를 골라서 항상 올려 두기로 했다.

| 모델 | 크기(전체 / 실제로 움직이는 부분) | 받은 파일 | 맡길 일 |
|---|---|---|---|
| Qwen4 35B-A3B | 35B / 3B | 약 30GB | 빠른 일꾼 — 메일 요약·분류 |
| Gemma4 26B-A4B | 26B / 4B | 약 14GB | 한국어가 깔끔한 쪽 — 다듬기·고쳐 쓰기 |
| gpt-oss 120B | 120B / 약 5B | 약 61GB | 큰 머리 — 조금 더 생각이 필요한 일 |

고른 기준은 네 가지였다.

1. **상업적으로 써도 되는 라이선스.** 셋 다 Apache-2.0이다(모델 카드 기준).
2. **MoE 구조.** 전체 덩치는 커도 한 번에 움직이는 부분은 3~5B라서 빠르다.
3. **한국어가 된다.** 내가 쓸 일이 전부 한국어다.
4. **셋을 다 올려도 256GB 안에 들어간다.** 세 개 합쳐서 약 107GB.

gpt-oss 120B는 내 맥북(48GB)에는 아예 못 올린다.
이게 256GB를 산 이유 중 하나인 거다.

엔진은 oMLX를 쓴다.
맥 전용이고 여러 요청을 묶어서 한 번에 처리해 준다.

사실 처음엔 Ollama로 시작했는데... 그 얘기는 다음에 따로 할 거다.
새벽에 맥이 꺼진 사건이 있었다 ㅋㅋ

## 2시간 돌려봤다

모델 3개를 동시에 띄워 놓고, 합성 한국어 메일 요약을 2시간 동안 쉬지 않고 시켰다.
모델마다 동시에 4건씩, 총 12건이 계속 들어가는 상황이다.

![2시간 동안 메모리가 약 120GB에서 평탄하게 유지된 그래프](/assets/images/posts/mac-studio-m5-ultra-unboxing/07-memory.png)

| 모델 | 처리한 요청 | 실패 | 응답 시간(중앙값) |
|---|---|---|---|
| Gemma4 26B | 8,321건 | 0 | 3.45초 |
| Qwen4 35B | 6,507건 | 0 | 4.16초 |
| gpt-oss 120B | 5,091건 | 0 | 5.67초 |
| 합계 | **19,919건** | **0** | |

2시간에 19,919건.
실패는 한 건도 없었다.

메모리는 시작할 때 107GB, 1분 만에 119GB 근처까지 올라가고 나서 끝까지 그대로였다.
처음 20분이랑 마지막 20분의 응답 속도도 거의 같았다.

한 건씩 돌렸을 때 글자 뽑는 속도(토큰/초)는 이 정도다.

| 모델 | 토큰/초 |
|---|---|
| Qwen4 35B | 235 |
| Gemma4 26B | 176 |
| gpt-oss 120B | 136 |

그리고 Qwen4 하나로 메일 1,000통 요약을 동시에 16건씩 밀어 넣으면 7.6분에 끝난다.
하루치 메일이 커피 한 잔 마시는 시간이다 ㅎㅎ

이 시험에 쓴 메일은 전부 합성 데이터다.

## 이미지·영상 생성도 해봤다

256GB면 이미지·영상 모델도 같이 올릴 수 있다.
LLM이랑은 엔진이 다르지만 같은 메모리를 나눠 쓴다.

같은 문장(책상 위 빨간 스탠드)으로 몇 개 뽑아봤다.

![Z-Image Turbo, FLUX.2 klein, Qwen-Image, Qwen-Image-Edit로 만든 스탠드 사진 네 장](/assets/images/posts/mac-studio-m5-ultra-unboxing/08-image-gen.jpg)

| 모델 | 한 일 | 걸린 시간 |
|---|---|---|
| FLUX.2 klein 4B | 1024 × 1024 이미지 | 3.3초 |
| Z-Image Turbo | 1024 × 1024 이미지 | 8.3초 |
| Qwen-Image-2512 | 1024 × 1024 이미지 (30단계) | 81초 |
| Qwen-Image-Edit-2511 | "빨간 스탠드를 파란색으로, 나머지는 그대로" | 220초 |

FLUX.2 klein은 그냥 빠르다.
Z-Image Turbo는 8초인데 사진 같다. 시안 뽑을 땐 이게 제일 좋았다.

Qwen-Image-Edit는 느리긴 한데 시킨 것만 정확히 바꾼다.
스탠드 색만 파랗게 바뀌고 책상, 벽, 조명은 그대로다.

근데 한글은 아직이다.

![맥 스튜디오를 시켰는데 맥스튜디도로 나온 간판](/assets/images/posts/mac-studio-m5-ultra-unboxing/09-korean-sign.jpg)

"맥 스튜디오"라고 쓰인 간판을 시켰더니...
"맥스튜디도"가 나왔다 ㅋㅋ

띄어쓰기는 빠지고 마지막 글자는 틀렸다.
한글이 들어가는 이미지는 아직 사람이 손봐야 한다.

영상도 짧게 해봤다.

![LTX-2.5와 FastMetal 5B로 만든 짧은 영상의 장면들](/assets/images/posts/mac-studio-m5-ultra-unboxing/10-video-gen.jpg)

| 모델 | 한 일 | 걸린 시간 |
|---|---|---|
| LTX-2.5 | 704 × 448, 4초 영상 (소리 포함) | 20초 |
| FastMetal 5B | 832 × 448, 5초 영상 | 8.6초 |

해상도는 낮지만 짧은 클립은 금방 나온다.

실제로 쓴 적도 있다.
[「Hi, Milo: 2080」](/2026/12/09/hi-milo-2080/) 만들 때 스토리보드랑 시안을 이 맥에서 Z-Image Turbo랑 Qwen-Image-Edit로 뽑았다.
크레딧 0원.

최종 화면만 클라우드에서 다시 만들었다.
반복하고 고르는 건 로컬에서, 마지막 품질만 클라우드에서.
이렇게 나눠 쓰니까 좋더라.

## 솔직한 한 줄

엔비디아 블랙웰 같은 장비보다는 느리다.
추론 능력도 아직 한참 멀었다고 생각한다.

Qwen4는 한국어 답에 한자가 가끔 섞인다.
엔진도 아직 덜 익었다. 새벽에 맥이 꺼진 것도 엔진 문제였다.

근데 가볍고 단순한 일을 계속 반복시키는 데는 이만한 게 없다.
메일 분류, 요약, 번역, 시안 뽑기 같은 거.

용도에 맞게 쓰면 된다.

## 다음 편

다음 편에서는 모델을 여러 개 올려서 실제 업무로 비교해 볼 거다.
속도, 품질, 한국어, 한자 섞임까지.

어떤 모델이 어떤 일에 맞는지 숫자로 정리해 보려고 한다.

## 영상

영상으로도 정리했다.
개봉부터 2시간 돌려본 결과까지 담았다.
한국어 내레이션이 기본이고, 영어·일본어 등 6개 언어 더빙과 자막도 있다.

<div style="position: relative; width: 100%; aspect-ratio: 16 / 9; margin: 1.5rem auto;">
  <iframe src="https://www.youtube.com/embed/8-LDCEVmzp8?cc_lang_pref=ko&cc_load_policy=1" title="한 달 API비 1,766만 원 vs 2,000만 원 맥 스튜디오" style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
</div>

짧게 보고 싶으면 쇼츠로.

<div style="position: relative; width: 100%; max-width: 360px; aspect-ratio: 9 / 16; margin: 1.5rem auto;">
  <iframe src="https://www.youtube.com/embed/HOZAX64ZK7k?cc_lang_pref=ko&cc_load_policy=1" title="2,000만 원 맥 스튜디오, API로 돌리면 한 달 1,766만 원" style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
</div>

- 유튜브 롱폼: [한 달 API비 1,766만 원 vs 2,000만 원 맥 스튜디오](https://www.youtube.com/watch?v=8-LDCEVmzp8)
- 유튜브 쇼츠: [2,000만 원 맥 스튜디오, API로 돌리면 한 달 1,766만 원](https://www.youtube.com/shorts/HOZAX64ZK7k)
