"use client";

import { useState, type FormEvent } from "react";

export default function SignupForm() {
  const [msg, setMsg] = useState({ text: "", kind: "" });
  const [sending, setSending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = form.elements.namedItem("email") as HTMLInputElement;
    const agree = form.elements.namedItem("agree") as HTMLInputElement;

    if (!email.checkValidity() || !email.value.trim()) {
      setMsg({ text: "이메일 주소를 다시 확인해 주세요.", kind: "error" });
      email.focus();
      return;
    }
    if (!agree.checked) {
      setMsg({ text: "개인정보 수집에 동의해 주세요.", kind: "error" });
      agree.focus();
      return;
    }

    setSending(true);
    const ok = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: email.value,
        device: new FormData(form).get("device"),
        agree: true,
      }),
    }).then((res) => res.ok, () => false);
    setSending(false);

    if (!ok) {
      setMsg({ text: "신청을 보내지 못했습니다. 잠시 후 다시 시도해 주세요.", kind: "error" });
      return;
    }
    setMsg({ text: "신청해 주셔서 감사합니다! 베타테스트 안내를 보내 드릴게요.", kind: "success" });
    form.reset();
  }

  return (
    <>
      <form className="signup-form" noValidate onSubmit={onSubmit}>
        <div className="field">
          <label htmlFor="email">이메일 <span className="required">(필수)</span></label>
          <input type="email" id="email" name="email" placeholder="example@email.com" autoComplete="email" required />
        </div>
    
        <fieldset className="field">
          <legend>사용하는 휴대폰 <span className="optional">(선택)</span></legend>
          <div className="radio-group">
            <label><input type="radio" name="device" value="iphone" /> iPhone</label>
            <label><input type="radio" name="device" value="android" /> Android</label>
          </div>
        </fieldset>
    
        <div className="privacy">
          <p><strong>개인정보 수집 안내</strong></p>
          <ul>
            <li>수집 항목: 이메일, 사용하는 휴대폰 종류</li>
            <li>수집 목적: 베타테스트 안내와 출시 소식 전달</li>
            <li>보관 기간: 목적을 이룬 뒤 바로 삭제</li>
          </ul>
          <label className="agree"><input type="checkbox" id="agree" name="agree" required /> 개인정보 수집에 동의합니다. <span className="required">(필수)</span></label>
        </div>
    
        <button type="submit" className="btn" disabled={sending}>먼저 써 보기 신청</button>
      </form>
      <p className={`signup-msg ${msg.kind}`} role="status" aria-live="polite">{msg.text}</p>
    </>
  );
}
