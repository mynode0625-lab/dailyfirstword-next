# 하루첫말 소개 사이트 (NextJS)

`dailyfirstword`(HTML·CSS·JS)를 NextJS로 옮긴 버전입니다. 빌더 트랙 3주차 과제.

- **배포 주소:** https://dailyfirstword-next-aphe.vercel.app
- **저장소:** https://github.com/mynode0625-lab/dailyfirstword-next

## 실행

```bash
npm install
npm run dev
```

## 구성

| 위치 | 역할 |
|---|---|
| `src/app/layout.tsx`, `nav.tsx` | 4개 페이지가 함께 쓰는 상단 메뉴와 맨 아래 |
| `src/app/page.tsx`, `how/`, `faq/`, `signup/` | 홈, 사용법, 질문, 신청 |
| `src/app/signup/form.tsx` | 신청 폼 (입력 확인 후 `/api/signup` 호출) |
| `src/app/api/signup/route.ts` | 신청이 오면 Resend API로 운영자에게 알림 메일 전송 |

## 환경 변수

`.env.example`을 `.env.local`로 복사해 값을 채웁니다. Vercel에는 Environment Variables에 같은 이름으로 등록합니다.

- `RESEND_API_KEY`: Resend에서 발급한 키
- `EMAIL_TO`: 신청 알림을 받을 주소. 도메인 인증 전에는 Resend 가입 메일만 가능합니다.

## 확인

```bash
npm test
npm run build
```
