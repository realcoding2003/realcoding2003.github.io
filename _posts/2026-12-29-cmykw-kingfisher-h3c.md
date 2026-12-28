---
layout: post
title: "H3C로 CMYKW 출력, 색이 어디까지 될까? 물총새를 뽑아 봤다"
date: 2026-12-29 03:20:00 +0900
categories: [Life, 3D Printing]
section: maker
tags: [3D프린터, 뱀부랩, Bambu Lab, H3C, CMYKW, PLA Palette, 다색 출력, 이종 서포트, 프라임타워, 물총새]
author: "Kevin Park"
lang: ko
permalink: /2026/12/29/cmykw-kingfisher-h3c/
redirect_from:
  - /2026/12/30/cmykw-kingfisher-h3c/
excerpt: "필라멘트 다섯 개로 색이 어디까지 나오는지 H3C로 물총새를 뽑아 봤다. 섞은 색이 스물아홉 가지, 퍼지 똥은 없고 서포트도 자국 없이 떨어졌다. 대신 옆에 선 프라임타워가 새보다 7배 무거웠다. 얼마나 들었는지, 줄이려면 어떻게 해야 하는지 계산해 본 이야기."
image: "/assets/images/posts/cmykw-kingfisher-h3c/hero.jpg"
---

![손에 든 물총새 출력물](/assets/images/posts/cmykw-kingfisher-h3c/hero.jpg)

물감은 한 방울도 안 썼다.
프린터에서 나온 그대로다.

파란 깃털, 주황 배, 하얀 목, 갈색 나뭇가지.
색이 이렇게 많은데 PLA 필라멘트는 딱 다섯 개만 들어갔다 ㅎㅎ

## 다섯 개로 이 색이 다 나온다

![회전대 위에서 본 물총새의 앞, 옆, 뒷모습](/assets/images/posts/cmykw-kingfisher-h3c/01-front-back.jpg)

뱀부랩 PLA Palette CMYKW 필라멘트를 썼다.
시안, 마젠타, 노랑, 검정, 흰색.
종이에 인쇄하는 프린터 잉크에 흰색을 더한 구성이다.

원리는 단순하다.
0.1 mm짜리 층 하나를 두세 가지 색으로 더 얇게 나눠 쌓는다.
멀리서 보면 그게 섞여서 한 색으로 보이는 거다.

받은 파일을 열어 보니 섞는 비율이 이렇게 적혀 있더라.

| 보이는 색 | 섞는 비율 |
|---|---|
| 주황 | 노랑 65 + 마젠타 20 + 흰색 15 |
| 깃털 파랑 | 시안 65 + 흰색 20 + 검정 15 |
| 나뭇가지 갈색 | 노랑 50 + 마젠타 30 + 검정 20 |

이런 식으로 섞은 색이 스물아홉 가지다.
필라멘트 다섯 개로 이 정도까지 나올 줄은 몰랐다.

## 가까이 보면

![물총새 등과 깃털](/assets/images/posts/cmykw-kingfisher-h3c/04-feathers.jpg)

표면은 매끈하지 않다. 꽤 까슬까슬하다.
근데 깃털이라 그런지 오히려 이게 더 잘 어울린다.
끝에 하얀 점까지 살아 있다.

![나뭇가지를 확대한 모습, 노랑과 마젠타와 시안 점이 보인다](/assets/images/posts/cmykw-kingfisher-h3c/05-branch-dots.jpg)

나뭇가지는 가까이서 보면 비밀이 들통난다 ㅋㅋ
갈색인 줄 알았는데 노랑, 마젠타, 시안 점이 다 보인다.
조금만 떨어지면 다시 나무색이다.

![마우스 옆에 세운 물총새](/assets/images/posts/cmykw-kingfisher-h3c/07-size-mouse.jpg)

높이는 약 9.8 cm.
마우스 옆에 세우면 이 정도다.

## 서포트는 자국 없이 쏙

![챔버 안의 물총새, 흰 서포트와 뒤쪽의 검은 프라임타워](/assets/images/posts/cmykw-kingfisher-h3c/02-chamber.jpg)

출력이 끝난 직후다.
하얀 손처럼 생긴 게 서포트인데, 새는 PLA고 서포트는 PETG다.

[지난번 이종 서포트 글](/2026/11/22/h3c-petg-pla-support-interface/) 끝에
PLA 본체에 PETG는 아직 안 해 봤다고 적었었다.
그걸 이번에 해 본 셈이다.
지난번엔 닿는 면만 재료를 바꿨는데 이번엔 서포트를 통째로 PETG로 뽑았다.

![새를 잡고 서포트에서 빼내는 모습과 새가 빠져나간 뒤 남은 서포트](/assets/images/posts/cmykw-kingfisher-h3c/03-pull-out.jpg)

새를 잡고 몇 번 움직이니까 쏙 빠졌다.
서포트는 판에 그대로 서 있고 새만 나왔다.
닿았던 자리에 자국도 안 남았다. 이건 진짜 깔끔하다.

## 똥은 없는데 기둥이 있다

여기까지는 전부 마음에 든다.

H3C는 필라멘트마다 노즐이 따로라
색을 바꿀 때 쏟아 내는 똥이 없다.
색을 이렇게 섞었는데도 하나도 안 나왔다. 완벽하다.

근데...

![색 띠가 보이는 프라임타워 윗면과 떼어 낸 서포트](/assets/images/posts/cmykw-kingfisher-h3c/06-prime-tower.jpg)

요놈이 남았다.

노즐을 바꿀 때마다 여기에 한 번씩 그어서 상태를 맞추는 프라임타워다.
윗면을 보면 쓴 필라멘트가 한 줄씩 다 있다.
출력물보다 이게 더 많이 먹는 것 같았고, 들어 보니 꽤 묵직했다 ㅎㅎ

그래서 파일을 다시 슬라이스해서 따져 봤다.

| 어디에 썼나 | 필라멘트(예상) | 비율 |
|---|---|---|
| 물총새 | 35 g | 12 % |
| 서포트 | 7 g | 2 % |
| 프라임타워 | 244 g | 85 % |
| 합계 | 286 g | |

새보다 기둥이 7배쯤 무겁다. 어라???

노즐을 바꾸는 횟수가 5천 번이 넘는다.
978층을 쌓는 내내 색을 바꾸고, 바꿀 때마다 기둥에 들르니 이렇게 된다.
새를 뽑은 건지 기둥을 뽑은 건지 ㅋㅋ

## 기둥을 줄이려면

조건을 하나씩만 바꿔서 다시 슬라이스해 봤다.
계산만 해 본 거고 아직 뽑아 보지는 않았다.

| 조건 | 새 | 기둥 | 시간 |
|---|---|---|---|
| 이번 설정(층 0.1 mm, 1마리) | 35 g | 244 g | 29시간 57분 |
| 층 높이 0.2 mm | 34 g | 131 g | 15시간 22분 |
| 프라임 양 30 → 15 mm³ | 35 g | 127 g | 28시간 0분 |
| 한 판에 4마리 | 141 g | 244 g | 74시간 33분 |

제일 재밌는 건 마지막 줄이다.
네 마리를 뽑아도 기둥은 그대로다.
기둥은 몇 마리를 뽑느냐가 아니라 노즐을 몇 번 바꾸느냐로 정해지기 때문이다.

- **여러 마리를 한 판에.** 네 마리면 한 마리에 61 g꼴이다. 어차피 세울 기둥이면 나눠 쓰는 게 이득이다.
- **층을 두껍게.** 기둥도 시간도 거의 반이 된다. 대신 깃털 결이나 색이 어떻게 변할지는 뽑아 봐야 안다.
- **프라임 양 줄이기.** 숫자로는 반인데 색이 지저분해질 수도 있어서 이건 조심스럽다.

## 정리하면

- 필라멘트 다섯 개로 섞은 색 스물아홉 가지. 색은 기대 이상이다.
- H3C라서 똥은 없다. 대신 프라임타워가 있다.
- PLA 본체에 PETG 서포트, 자국 없이 떨어진다.
- 한 마리만 뽑으면 새 35 g에 기둥 244 g. 뽑을 거면 여러 마리를 같이 뽑자.

![책상 위에 세워 둔 물총새](/assets/images/posts/cmykw-kingfisher-h3c/08-desk.jpg)

그래도 책상 위에 세워 놓으니 자꾸 보게 된다.
기둥 값은 한 것 같다 ㅎㅎ

이 정도 기둥이면 여러분은 뽑으시겠어요?

## 영상으로 보기

다섯 색을 섞는 것부터 서포트에서 빼내고, 완성된 새를 가까이서 보는 것까지 20초 쇼츠로 담았다.
말은 없고 자막만 있다.

<div style="position: relative; width: 100%; max-width: 360px; aspect-ratio: 9 / 16; margin: 1.5rem auto;">
  <iframe src="https://www.youtube.com/embed/OHzRPBvn-Sk" title="H3C로 CMYKW 출력, 색이 어디까지 될까?" style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
</div>

- 유튜브 쇼츠: [H3C로 CMYKW 출력, 색이 어디까지 될까?](https://www.youtube.com/shorts/OHzRPBvn-Sk)

## 출력 정보

| 출력물 | 개수 | 층 높이 | 시간 | 필라멘트 |
|---|---|---|---|---|
| CMYKW 물총새(높이 9.8 cm) | 1 | 0.10 mm | 29시간 57분 | 286 g |
| 합계 | 1 | | 29시간 57분 | 286 g |

- 프린터: Bambu Lab H3C (0.4 mm 노즐)
- 필라멘트: Bambu PLA Palette 5색(시안·마젠타·노랑·검정·흰색) 228 g, 서포트용 PETG 58 g
- 286 g 안에 프라임타워 244 g과 서포트 7 g이 들어 있다. PETG는 서포트보다 기둥에 들어간 양(51 g)이 훨씬 많다.
- 시간과 무게는 받은 파일 설정 그대로 Bambu Studio에서 슬라이스한 예상값이다. 저울로 잰 값이 아니다.

## 출처

- 모델·출력 프로필: MakerWorld Henryk 님 (CMYKW Kingfisher Statue, H3C 프로필)
