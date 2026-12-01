# 제인홈 사이트 — 구성·사진 출처·손볼 곳

정적 사이트입니다. 빌드 도구 없이 `index.html`을 그대로 열면 됩니다.
배포본: **https://davidkim180405-maker.github.io/janehome/** (GitHub Pages, `davidkim180405-maker/janehome` main 브랜치)

```
sites/janehome/
  index.html            전체 페이지 (원페이지)
  css/style.css         스타일
  js/main.js            스크롤 등장 모션 · 첫 화면 패럴랙스 · 사진 확대(라이트박스)
  images/               웹용으로 줄인 사진 + logo.svg / favicon.svg / apple-touch-icon.png
  images/raw/           작업용 원본 (인스타·블로그에서 받은 그대로, 배포 제외)
publish/janehome/       배포 폴더 — 소스에서 복사해 커밋·push
```

## 페이지 구성 (2026-12-01 블로그 반영 개편)

1. 첫 화면 — 대표 사진 + 제목 "빛을 슬며시 머금는, 심플함이 가장 아름다운 순간"
   - 리드 문장에 블로그 소개문 취지를 살려 "유행을 따라가기보다, 그 집에 사는 사람의 생활에 맞춥니다"를 넣었다.
2. 제품 · 서비스 6종 (맞춤 커튼 / 로만쉐이드 / 블라인드 / 카페트 / 베딩 / 쇼파·스툴 패브릭) + 원단·디테일 사진 3장
3. 시공 사례 — 주거 4칸(주방·거실·침실·거실 시어) + **상업 공간 3칸**(웨딩카페 비.마이가든, 다시봄날 의정부점, 다시봄날피부과 지축점)
4. 방송 · 연예인 — 하트시그널4 하우스, 나래하우스(박나래) 사진 2장 + 사례 목록 6건(심진화님 댁, 김명민님 댁, 유명 가수 K님 댁, 개그맨 K님 댁)
5. 진행 과정 5단계 (설치 단계에 다림질·마감 문구 추가)
6. 상담 문의 — 전화 1차, 인스타그램 DM 2차

## 로고

손으로 만든 SVG입니다(이미지 생성 도구 사용 안 함). 사이트 톤 그대로 차콜 `#1C1C1A` 한 색 + 세이지 `#5E6E60`은 가운데 천 주름 한 줄에만 아주 약하게 썼습니다.

| 파일 | 쓰는 곳 | 내용 |
|---|---|---|
| `images/logo.svg` | 다른 곳에 붙여 넣을 때(외부용) | 천 주름 마크 + 세리프 "JANE" + "제인홈 · 커튼 · 블라인드 · 베딩" |
| `images/favicon.svg` | 브라우저 탭 아이콘 (`<link rel="icon">`) | 차콜 라운드 사각형 + 크림색 "J" 모노그램 |
| `images/apple-touch-icon.png` | iOS 홈 화면 추가 (`apple-touch-icon`, 180×180) | favicon.svg와 같은 도형. `verify/make-janehome-icon.py`로 다시 뽑을 수 있다 |

헤더와 푸터에는 같은 로고를 **인라인 SVG**로 넣었습니다. `currentColor`를 쓰므로 나중에 어두운 배경으로 바뀌어도 색만 바꾸면 되고, 글꼴은 페이지의 Noto Serif KR을 그대로 쓴다(외부 파일로 열면 Georgia/세리프로 대체된다). 헤더 로고 높이 38px, 푸터 34px. 360px 폭에서도 헤더 높이 61px, 가로 넘침 없음(`verify/janehome-shot.py`).

## 확인된 연락처

| 항목 | 값 | 출처 |
|---|---|---|
| 전화 | 010-4788-3927 (`tel:+821047883927`) | 2026-12-01 김인율 님 구두 확인. 인스타그램 소개글 "Fabric designer 010.4788.3927" 및 블로그 글 본문("Fabric Styling : 이은영 (010.4788.3927)")과도 일치 |
| 인스타그램 | https://www.instagram.com/janehome_curtain/ | 계정 표시 이름 "제인홈 \| 커튼. 블라인드. 베딩" |
| 네이버 블로그 | https://m.blog.naver.com/jane_home7 | "제인, JANE (제인홈커튼)" |

전화번호는 첫 화면 버튼, 상단 헤더, 상담 문의 카드, 하단 고정 바, 푸터에 모두 `tel:` 링크로 들어가 있습니다. **대표님 최종 확인이 필요한 항목**입니다(대표 번호가 맞는지, 대표 전화로 걸리게 할지).

## 사진 출처

사진은 두 곳에서 가져왔습니다. 인스타그램 사진 사용은 김인율 님이 허락했고, 최종 사용 동의는 대표님 확인 사항입니다. 페이지에는 사진이 있는 섹션마다 출처를 적어 두었습니다(`source-note`).

**인스타그램 @janehome_curtain**

| 파일 | 내용 | 원 게시물 |
|---|---|---|
| `images/hero-curtain.jpg` | 주방 창 로만쉐이드 (세로 크롭) | 2026-01-29 "빛을 슬며시 머금는…" |
| `images/work-kitchen.jpg` | 같은 주방 로만쉐이드 (정사각) | 위와 같은 게시물 |
| `images/fabric-samples.jpg` | 원단 실견본·카페트 샘플 보드 | "수많은 것들 중 선택된 다섯 꼬맹이들" (2024-11) |
| `images/carpet-samples.jpg` | 카페트 샘플 북 | "다음 현장에 들어갈 원단과 카페트 시장조사" (2024-11) |
| `images/fabric-showroom.jpg` | 수입 원단 쇼룸(유앤어스) 진열 | 위와 같은 게시물 |
| `images/broadcast-hartsignal.jpg` | 하트시그널4 하우스 커튼·쉬폰 | "추운 겨울이 다가오면 하트시그널4 현장이 생각나요…" (약 2년 전) |

**네이버 블로그 jane_home7**

| 파일 | 내용 | 원 글 |
|---|---|---|
| `images/work-living.jpg` | 3층 주택 거실 코너 창. 시어+그레이지 커튼 | 심진화님 커튼 작업 222988839255 (2023-01-19) |
| `images/work-bedroom.jpg` | 침실. 블루 커튼+화이트 시어 | 김명민님 댁 223098305795 (2023-05-10) |
| `images/work-sheer.jpg` | 그린 벽 거실. 크림베이지 커튼+시어 | 유명가수 K님댁 222988796708 (2023-01-19) |
| `images/commercial-wedding.jpg` | 웨딩카페 비.마이가든(미사) 높은 창 설치 | 222988886325 (2023-01-19) |
| `images/commercial-uijeongbu.jpg` | 다시봄날 의정부점 민트 쇼파·스툴 | 222988825774 (2023-01-19) |
| `images/commercial-jichuk.jpg` | 다시봄날피부과 지축점 네이비 쇼파 | 222988816765 (2023-01-19) |
| `images/spot-narae.jpg` | 나래하우스 2층 복도 그린 벨벳 | 박나래님 패브릭 디자인 222988638364 (2023-01-19) |

- 게시물별 사진 목록·뺀 사진과 이유는 `research/janehome/photos.md` 참고.
- 웹용: 긴 변 1100px 이내, JPEG 품질 82, 파일당 32~146KB. 블로그 원본은 `images/raw/blog/`, 인스타 원본은 `images/raw/`.
- `images/raw/`는 작업용 원본입니다. 배포 폴더에는 넣지 않습니다.

## 아직 비어 있는 정보 (지어내지 말 것)

`{카카오톡 채널}`, `{상담 가능 지역}`, `{영업시간}`, `{상호}`, `{대표자}`, `{사업자등록번호}`, `{주소}`

블로그 9개 글에도 이 정보는 없었다(주소·상호·영업시간·카톡 채널 미기재). 대표님 확인 후 채웁니다.

## 대표님께 확인할 것

1. 전화번호 010-4788-3927을 사이트 대표 번호로 써도 되는지
2. 인스타그램·블로그 사진 사용 최종 동의
3. **연예인 실명·사례 노출 동의** — "하트시그널4 하우스", "나래하우스 · 박나래", "심진화님 댁", "김명민님 댁"과 해당 사진. 블로그에 실명으로 공개된 것만 그대로 썼고, 블로그가 이니셜로 쓴 두 건("유명 가수 K님 댁", "개그맨 K님 댁")은 사진 없이 이니셜만 적었다. 얼굴이 나온 사진은 쓰지 않았다.
4. 카카오톡 채널, 상담 가능 지역, 영업시간, 사업자 정보
5. 협업 표기 — 글에 적힌 인테리어 디자인 업체(꾸밈바이, TW Living, YG팩토리, 에이스건축)를 사이트에 넣을지. 지금은 넣지 않았다.

## 링크 미리보기(OG) · 짧은 주소

- `images/og-thumbnail.jpg` — 카카오톡·SNS 링크 미리보기용 1200×630, JPEG q88, 약 25KB. 사이트 톤 그대로 오프화이트 바탕 + 차콜 헤어라인 프레임 + 커튼 주름 마크 + `JANE` + `제인홈 · 커튼 · 블라인드 · 베딩`, 하단에 히어로 문장.
- 다시 만들 때: `LD_LIBRARY_PATH=/workspace/.cache/chromedeps13/usr/lib/x86_64-linux-gnu python3 verify/make-janehome-og.py` (로컬 설치된 Noto Serif/Sans CJK KR만 사용, Google Fonts 의존 없음).
- `index.html`의 `og:image`·`og:url`·`twitter:image`는 **절대 URL**이어야 카톡이 이미지를 읽는다. `og:image:width/height` 1200/630, `twitter:card` `summary_large_image`.
- `og:description`은 카톡 카드에서 두 줄에서 잘리므로 **49자 안팎**으로 유지한다.
- 짧은 주소 **https://is.gd/janehome** → `https://davidkim180405-maker.github.io/janehome/`. is.gd는 목적지 변경이 불가능하니 사이트 주소를 바꿀 때는 새 짧은 주소를 만든다(인쇄물에 쓴 주소는 그대로 살아 있어야 함).
- 미리보기 모양 확인: `python3 verify/janehome-kakao-preview.py` → `downloads/janehome-kakao-preview.png` (라이브 og 태그를 읽어 카톡 카드 형태로 그린 예시).

## 구현 메모

- 라이트박스: 외부 라이브러리 없이 바닐라 JS. 사진을 누르면 확대, Esc 닫기, ←/→ 이동, 모바일 좌우 스와이프, 닫기·이전·다음 버튼, 배경 어둡게, `object-fit: contain`, 포커스 트랩과 `aria-modal`, 열기 전 포커스로 복귀. 사진 12장이 한 순서로 넘어간다.
- 스크롤 모션: IntersectionObserver로 페이드업(20px), 사진은 clip-path로 나타남. 첫 화면 사진만 아주 약한 패럴랙스(최대 26px, rAF + passive 리스너).
- `prefers-reduced-motion: reduce`면 모션 전부 꺼짐(JS에서 옵저버·패럴랙스를 건너뛰고 CSS에서도 무효화).
- JS가 없거나 오류가 나도 내용은 그대로 보입니다(`html.js` 클래스가 있을 때만 숨김 상태로 시작).
- 폰트: Noto Serif KR(제목) + Noto Sans KR(본문), Google Fonts.
- 색: 오프화이트 `#FAFAF8` / 차콜 `#1C1C1A` / 세이지 포인트 `#5E6E60`.
- 검증: `python3 verify/janehome-shot.py` — 360/390/768/1280px 가로 넘침·깨진 이미지·라이트박스·reduced-motion·헤더 높이를 확인하고 `downloads/janehome-*.png` 스크린샷을 갱신한다.

## 배포

```bash
rsync -a --delete --exclude images/raw sites/janehome/ publish/janehome/
touch publish/janehome/.nojekyll
cd publish/janehome && git add -A && git commit -m "..." && git push origin main
```

publish 폴더의 `.git`이 깨졌으면 `rm -rf .git && git init && git branch -M main && git remote add origin https://github.com/davidkim180405-maker/janehome.git` 후 force push.
