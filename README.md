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

## 작업 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-05 | 빌더 트랙 3주차 과제: `dailyfirstword`의 4개 페이지를 NextJS(16.5)로 옮김. 상단 메뉴와 맨 아래를 `layout.tsx` 한 곳으로 합침 |
| 2026-12-05 | 신청 폼에 Resend API 연결: 신청하면 운영자 메일함으로 알림 전송. 배포본에서 시험 신청 1건 보내 메일 도착 확인 |
| 2026-12-05 | GitHub 공개 저장소에 올리고 Vercel로 배포. Vercel에 `RESEND_API_KEY`, `EMAIL_TO` 등록 |

## 남은 일

- [ ] **요청 횟수 제한:** 신청 API에 제한이 없습니다. 지금은 Resend 무료 한도(하루 100통)가 상한입니다. 실제 운영 전에 붙여야 합니다.
- [ ] **신청자에게 확인 메일 보내기:** Resend에 도메인을 인증해야 가입 메일 외의 주소로 보낼 수 있습니다.
- [ ] **신청 내역 저장:** 지금은 알림 메일만 가고 어디에도 저장하지 않습니다. 4주차(Supabase)에서 다룰 예정입니다.
- [ ] **개인정보 수집 안내 문구 확인:** 신청 이메일이 Resend를 거쳐 전달됩니다. 안내 문구에 반영할지 정해야 합니다.
- [ ] **다음 강의 준비:** supabase.com 계정과 프로젝트 생성
- [ ] Vercel 대시보드에 빈 `dailyfirstword-next` 프로젝트가 남아 있으면 삭제 (배포된 프로젝트 이름은 `dailyfirstword-next-aphe`)
- [ ] 모바일 화면 확인
