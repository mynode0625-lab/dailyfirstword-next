import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "사용법 | 하루첫말 - 아침확언 알람",
  description: "아침 알람, 오늘의 확언 한 줄, 쌓이는 기록. 하루첫말 사용법과 확언 쓰는 요령",
};

export default function How() {
  return (
    <main>
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">사용법</p>
            <h1>알람 한 번, 확언 한 줄이면 됩니다</h1>
            <p className="lead">아침 알람 → 오늘의 확언 한 줄 → 쌓이는 기록.<br />세 단계로 목표를 매일 아침 다시 만납니다.</p>
          </div>
        </section>
    
            <section className="section">
          <div className="container">
            <div className="detail">
              <div className="detail-text">
                <p className="detail-num">1단계</p>
                <h2>아침 알람</h2>
                <p>일어날 시간에 알람을 맞춰 두세요. 매일 아침 그 시간에 아침확언 알람이 울립니다.</p>
                <ul className="check-list">
                  <li>iPhone, Android 모두 사용할 수 있어요.</li>
                  <li>매일 같은 시간에 맞추면 확언이 아침 습관이 됩니다.</li>
                </ul>
              </div>
              <div className="phone" aria-hidden="true">
                <div className="phone-screen">
                  <p className="phone-time">07:00</p>
                  <p className="phone-label">아침확언 알람</p>
                  <div className="phone-card">
                    <p className="phone-q">🔔 알람이 울리고 있어요</p>
                    <p className="phone-input">오늘의 확언을 쓰면 알람이 꺼집니다.</p>
                  </div>
                  <span className="phone-btn">확언 쓰기</span>
                </div>
              </div>
            </div>
    
            <div className="detail detail-reverse">
              <div className="detail-text">
                <p className="detail-num">2단계</p>
                <h2>오늘의 확언 한 줄</h2>
                <p>목표를 <strong>이미 이룬 것처럼</strong> 확언 한 줄로 씁니다. 확언을 써야 알람이 꺼져요.</p>
                <ul className="check-list">
                  <li>&quot;~할 것이다&quot;가 아니라 &quot;~했다&quot;로 써 보세요.</li>
                  <li>여러 줄도 쓸 수 있지만, 확언은 하나만 쓰는 것을 추천해요.</li>
                </ul>
              </div>
              <div className="phone" aria-hidden="true">
                <div className="phone-screen">
                  <p className="phone-time">07:01</p>
                  <p className="phone-label">아침확언 알람</p>
                  <div className="phone-card">
                    <p className="phone-q">오늘의 확언 한 줄</p>
                    <p className="phone-input">나는 올해 하프 마라톤을 완주했다.<span className="caret"></span></p>
                  </div>
                  <span className="phone-btn">확언 쓰기</span>
                </div>
              </div>
            </div>
    
            <div className="detail">
              <div className="detail-text">
                <p className="detail-num">3단계</p>
                <h2>쌓이는 기록</h2>
                <p>쓴 확언은 날짜별 기록으로 쌓입니다. 매일 쌓이는 기록이 목표를 다시 떠올리게 하고, 1년이 지나면 내가 어떻게 발전했는지 보여 주는 기록이 됩니다.</p>
                <ul className="check-list">
                  <li>쓴 확언은 언제든 다시 볼 수 있어요.</li>
                  <li>체험 기간이 끝나도 쓴 확언은 지워지지 않아요.</li>
                </ul>
              </div>
              <div className="phone" aria-hidden="true">
                <div className="phone-screen">
                  <p className="phone-title">나의 확언 기록</p>
                  <ul className="phone-list">
                    <li><span>12월 3일</span>나는 올해 하프 마라톤을 완주했다.</li>
                    <li><span>12월 2일</span>나는 올해 하프 마라톤을 완주했다.</li>
                    <li><span>12월 1일</span>나는 올해 하프 마라톤을 완주했다.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
    
            <section className="section section-tint">
          <div className="container container-narrow">
            <h2 className="section-title">확언, 이렇게 써 보세요</h2>
            <div className="tips">
              <div className="tip">
                <span className="card-icon" aria-hidden="true">✅</span>
                <h3>이미 이룬 것처럼</h3>
                <p>&quot;~하고 싶다&quot;가 아니라 &quot;~했다&quot;로 씁니다.</p>
              </div>
              <div className="tip">
                <span className="card-icon" aria-hidden="true">🔢</span>
                <h3>구체적인 숫자로</h3>
                <p>&quot;많이&quot;보다 &quot;24권&quot;, &quot;5kg&quot;처럼 씁니다.</p>
              </div>
              <div className="tip">
                <span className="card-icon" aria-hidden="true">☝️</span>
                <h3>한 문장으로</h3>
                <p>아침에 바로 쓸 수 있게 짧게 씁니다.</p>
              </div>
            </div>
    
            <table className="compare">
              <caption className="sr-only">아쉬운 확언과 좋은 확언 비교</caption>
              <thead>
                <tr><th scope="col">아쉬운 예</th><th scope="col">좋은 예</th></tr>
              </thead>
              <tbody>
                <tr><td>살 빼야지.</td><td>나는 올해 5kg을 감량했다.</td></tr>
                <tr><td>책을 많이 읽고 싶다.</td><td>나는 올해 책 24권을 읽었다.</td></tr>
                <tr><td>영어 공부 열심히 할 것이다.</td><td>나는 올해 토익 850점을 받았다.</td></tr>
              </tbody>
            </table>
          </div>
        </section>
    
            <section className="section">
          <div className="container">
            <h2 className="section-title">확언은 하나씩, 이루면 다음으로</h2>
            <p className="section-lead">확언은 여러 줄 쓸 수도 있지만, 하나만 쓰는 것을 추천해요.<br />하나에 집중해 이루고 나면 다음 확언을 씁니다.</p>
            <ol className="flow">
              <li><span aria-hidden="true">✍️</span>확언 하나 정하기</li>
              <li><span aria-hidden="true">☀️</span>매일 아침 쓰기</li>
              <li><span aria-hidden="true">🏁</span>목표 이루기</li>
              <li><span aria-hidden="true">➡️</span>다음 확언 쓰기</li>
            </ol>
          </div>
        </section>
    
            <section className="section section-tint">
          <div className="container">
            <h2 className="section-title">목표별 확언 예시</h2>
            <div className="examples">
              <div className="example"><p className="example-tag">💪 건강</p><p>나는 올해 하프 마라톤을 완주했다.</p></div>
              <div className="example"><p className="example-tag">📚 공부</p><p>나는 올해 책 24권을 읽었다.</p></div>
              <div className="example"><p className="example-tag">💼 일</p><p>나는 올해 원하는 회사로 이직했다.</p></div>
              <div className="example"><p className="example-tag">💰 돈</p><p>나는 올해 1,000만 원을 모았다.</p></div>
              <div className="example"><p className="example-tag">🤝 관계</p><p>나는 올해 매주 부모님께 전화드렸다.</p></div>
              <div className="example"><p className="example-tag">🎨 취미</p><p>나는 올해 기타로 한 곡을 완주했다.</p></div>
            </div>
          </div>
        </section>
    
        <section className="cta-band">
          <div className="container">
            <h2>내일 아침, 첫 확언을 써 보세요</h2>
            <p>12월 베타테스트에 신청하시면 2주 동안 무료로 써 볼 수 있어요.</p>
            <Link href="/signup" className="btn">먼저 써 보기 신청</Link>
          </div>
        </section>
      </main>
  );
}
