// shortcut: 요청 횟수 제한 없음(Resend 무료 한도 하루 100통이 상한), 실제 운영 전에 제한을 붙일 것
export async function POST(request: Request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }

  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const device = ["iphone", "android"].includes(body?.device) ? body.device : "선택 안 함";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || body?.agree !== true) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  const { RESEND_API_KEY, EMAIL_TO } = process.env;
  if (!RESEND_API_KEY || !EMAIL_TO) {
    console.error("RESEND_API_KEY 또는 EMAIL_TO 환경 변수가 없습니다.");
    return Response.json({ error: "not_configured" }, { status: 500 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      // 도메인 인증 전에는 이 보내는 주소만 쓸 수 있고, 받는 주소도 Resend 가입 메일만 가능
      from: "하루첫말 <onboarding@resend.dev>",
      to: [EMAIL_TO],
      reply_to: email,
      subject: "[하루첫말] 베타테스트 신청",
      text: `이메일: ${email}\n휴대폰: ${device}`,
    }),
  }).catch((e) => console.error(e));
  if (!res?.ok) {
    console.error("Resend 전송 실패", res?.status, await res?.text());
    return Response.json({ error: "send_failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
