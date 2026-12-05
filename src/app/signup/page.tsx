import type { Metadata } from "next";
import SignupForm from "./form";

export const metadata: Metadata = {
  title: "먼저 써 보기 신청 | 하루첫말 - 아침확언 알람",
  description: "2026년 12월, 2주 동안 진행하는 하루첫말 베타테스트 신청. 신청하신 분 모두 무료로 참여할 수 있습니다.",
};

export default function Signup() {
  return (
    <main>
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">먼저 써 보기 신청</p>
            <h1>12월, 2주 동안<br />베타테스트를 엽니다</h1>
            <p className="lead">정식 출시 전에 하루첫말을 먼저 써 보세요.<br />신청하신 분 모두 무료로 참여할 수 있어요.</p>
          </div>
        </section>
    
            <section className="section">
          <div className="container">
            <h2 className="section-title">베타테스트 안내</h2>
            <dl className="info">
              <div className="info-item"><dt>📆 기간</dt><dd>2026년 12월 중 2주</dd></div>
              <div className="info-item"><dt>🙋 대상</dt><dd>신청하신 분 모두<br />(인원 제한 없음)</dd></div>
              <div className="info-item"><dt>📱 기기</dt><dd>iPhone, Android</dd></div>
              <div className="info-item"><dt>🎁 비용</dt><dd>무료</dd></div>
            </dl>
          </div>
        </section>
    
            <section className="section section-tint">
          <div className="container">
            <h2 className="section-title">이렇게 참여해요</h2>
            <ol className="flow">
              <li><span aria-hidden="true">📝</span>아래에서 신청하기</li>
              <li><span aria-hidden="true">📧</span>안내 메일 받기</li>
              <li><span aria-hidden="true">📲</span>앱 설치하고 2주 동안 쓰기</li>
              <li><span aria-hidden="true">💬</span>사용 후기 들려주기</li>
            </ol>
          </div>
        </section>
    
            <section className="section">
          <div className="container container-narrow">
            <h2 className="section-title">요금 안내</h2>
            <ul className="price-list">
              <li><strong>베타테스트 기간</strong><span>무료</span></li>
              <li><strong>정식 출시 후</strong><span>3일 무료 체험 후 구독</span></li>
            </ul>
            <p className="price-note">체험이 끝나도 쓴 확언은 지워지지 않아요.</p>
          </div>
        </section>
    
            <section className="section signup">
          <div className="container container-narrow">
            <h2 className="section-title">먼저 써 보기 신청</h2>
            <p className="signup-lead">이메일을 남겨 주시면 베타테스트 안내를 보내 드립니다.</p>
    
            <SignupForm />
          </div>
        </section>
      </main>
  );
}
