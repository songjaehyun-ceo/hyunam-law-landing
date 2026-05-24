# 법무법인 현암 — 24시 전문가 상담 랜딩페이지

React + Tailwind CSS 기반의 반응형 법률상담 랜딩페이지.

## 빠른 시작

```bash
npm install        # 처음 한 번만
npm run dev        # 개발 서버 시작 → http://localhost:5173
npm run build      # 배포용 빌드 → dist/
npm run preview    # 빌드 결과 미리보기
```

## 폴더 구조

```
src/
├── App.jsx              # 페이지 조립
├── main.jsx             # React 진입점
├── index.css            # Tailwind + 전역 스타일
└── components/
    ├── Logo.jsx         # 법무법인 현암 SVG 로고
    ├── Header.jsx       # 상단 고정 CTA (로고 + 24시 유선상담)
    ├── Hero.jsx         # 메인 히어로 (헤드라인 + 배지)
    ├── Categories.jsx   # 개인회생·파산 / 이혼·상간소송 카드
    ├── WhyUs.jsx        # 차별화 3카드 섹션
    ├── Comparison.jsx   # 일반 상담 vs 우리 상담 비교표
    ├── Process.jsx      # 4단계 상담 절차
    ├── BottomCTA.jsx    # 하단 고정 CTA (카카오톡 + 24시 무료자문)
    └── Footer.jsx       # 사업자 정보 + 법률광고 면책 안내
```

## 운영 전 교체해야 하는 값

| 위치 | 내용 |
|------|------|
| `src/App.jsx` | `PHONE` 상수 — 실제 대표번호로 교체 |
| `src/App.jsx` | `KAKAO_URL` — 카카오톡 채널 URL (`https://pf.kakao.com/_XXXXX` 형식) |
| `src/components/BottomCTA.jsx` | `handleKakao` 안의 `alert` 제거 (직접 링크로 동작) |
| `src/components/Footer.jsx` | 사업자 정보(대표 변호사, 등록번호, 주소, 대표번호) |

## 디자인 시스템

- **색상**: `tailwind.config.js`의 `navy.*`, `gold.*`, `cream`
- **폰트**: Pretendard (본문), Black Han Sans (헤드라인), Gaegu (로고 '현암')
- **CTA 버튼 스타일**: `.gold-button`, `.ghost-button` (`src/index.css`)

## 로고 교체

현재 로고는 원본 이미지를 모사한 SVG (`src/components/Logo.jsx`)입니다.
실제 로고 파일을 사용하려면:

1. 로고 파일을 `src/assets/logo.png` (또는 `.svg`) 로 저장
2. `Logo.jsx`의 SVG를 `<img src={logo} alt="법무법인 현암" />` 로 교체

## 법률 광고 주의사항

이 페이지는 다음 표현을 의도적으로 피하고 있습니다 (변호사 광고 규정):

- "승소 보장", "100% 성공", "실패 없는"
- 구체적 수치 보장 ("○○% 탕감")
- 과장된 비교 광고

대신 사용하는 표현:

- "전략적 대응", "사건별 맞춤 컨설팅", "초기 대응"
- "현실적인 가능성", "사실관계에 따라 달라질 수 있습니다"

Footer 하단 면책 문구를 임의로 제거하지 마세요.
