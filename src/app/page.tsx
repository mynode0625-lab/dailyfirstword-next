import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "하루첫말 - 아침확언 알람",
  description: "알람이 울리면 목표를 이미 이룬 것처럼 확언 한 줄로 쓰고, 쓴 확언은 날짜별 기록으로 쌓이는 아침확언 알람 앱",
};

export default function Home() {
  return (
    <main>
            <section className="hero">
          <div className="container hero-inner">
            <div className="hero-text">
              <p className="eyebrow">아침확언 알람</p>
              <h1>하루의 첫 말로<br /><span className="accent">목표</span>를 선언한다.</h1>
              <p className="lead">연초에 세운 목표, 연말이 되어서야 떠올리진 않나요?<br />알람이 울리면 목표를 이미 이룬 것처럼 확언 한 줄로 쓰세요.<br />확언을 써야 알람이 꺼집니다.</p>
              <Link href="/signup" className="btn">먼저 써 보기 신청</Link>
              <p className="hero-note">베타테스트 무료 · 정식 출시 뒤 3일 무료 체험 후 구독</p>
            </div>
    
            <div className="phone" aria-hidden="true">
              <div className="phone-screen">
                <p className="phone-time">07:00</p>
                <p className="phone-label">아침확언 알람</p>
                <div className="phone-card">
                  <p className="phone-q">오늘의 확언 한 줄</p>
                  <p className="phone-input">나는 올해 하프 마라톤을 완주했다.<span className="caret"></span></p>
                </div>
                <span className="phone-btn">확언 쓰기</span>
              </div>
            </div>
          </div>
        </section>
    
            <section className="section section-tint">
          <div className="container">
            <h2 className="section-title">목표는 세우는 것보다<br />기억하는 것이 어렵습니다</h2>
            <div className="contrast">
              <div className="contrast-card">
                <p className="contrast-month">1월</p>
                <p className="contrast-quote">&quot;올해는 꼭 하프 마라톤을 완주한다!&quot;</p>
                <p>새해 첫날, 목표를 세우고 마음을 다집니다.</p>
              </div>
              <span className="contrast-arrow" aria-hidden="true">→</span>
              <div className="contrast-card contrast-card-muted">
                <p className="contrast-month">12월</p>
                <p className="contrast-quote">&quot;아, 그런 목표가 있었지…&quot;</p>
                <p>바쁜 하루를 보내다 보면 목표는 어느새 잊힙니다.</p>
              </div>
            </div>
            <p className="contrast-answer">하루첫말은 목표를 <strong>매일 아침 알람</strong>에 넣어,<br />365번의 아침마다 목표를 다시 선언하게 합니다.</p>
          </div>
        </section>
    
            <section className="section">
          <div className="container">
            <h2 className="section-title">이렇게 사용해요</h2>
            <ol className="steps">
              <li className="step">
                <span className="step-num">1</span>
                <span className="step-icon" aria-hidden="true">⏰</span>
                <h3>아침 알람</h3>
                <p>매일 아침, 정해 둔 시간에 아침확언 알람이 울립니다.</p>
              </li>
              <li className="step">
                <span className="step-num">2</span>
                <span className="step-icon" aria-hidden="true">✍️</span>
                <h3>오늘의 확언 한 줄</h3>
                <p>목표를 이미 이룬 것처럼 확언 한 줄을 쓰면 알람이 꺼집니다.</p>
              </li>
              <li className="step">
                <span className="step-num">3</span>
                <span className="step-icon" aria-hidden="true">📅</span>
                <h3>쌓이는 기록</h3>
                <p>쓴 확언이 날짜별로 쌓여 목표를 매일 다시 떠올리게 하고, 이 기록이 모여 1년 동안 내가 어떻게 발전했는지 보여 줍니다.</p>
              </li>
            </ol>
            <p className="more-link"><Link href="/how">사용법 자세히 보기 →</Link></p>
          </div>
        </section>
    
            <section className="section section-tint">
          <div className="container">
            <h2 className="section-title">하루첫말의 특징</h2>
            <div className="features">
              <article className="card">
                <span className="card-icon" aria-hidden="true">⏰</span>
                <h3>확언을 써야 꺼지는 알람</h3>
                <p>확언 한 줄을 써야 알람이 멈춥니다. 목표를 건너뛰는 아침은 없어요.</p>
              </article>
              <article className="card">
                <span className="card-icon" aria-hidden="true">✍️</span>
                <h3>이미 이룬 것처럼</h3>
                <p>&quot;나는 ~를 이뤘다&quot;처럼 이미 이룬 모습으로 써서, 목표를 매일 내 말로 만듭니다.</p>
              </article>
              <article className="card">
                <span className="card-icon" aria-hidden="true">📅</span>
                <h3>1년의 성장 기록</h3>
                <p>날짜별로 쌓인 확언이 목표를 매일 다시 떠올리게 하고, 1년이 지나면 내가 어떻게 발전했는지 보여 주는 기록이 됩니다.</p>
              </article>
              <article className="card">
                <span className="card-icon" aria-hidden="true">🎯</span>
                <h3>연말까지 잊지 않는 목표</h3>
                <p>연초에 세운 목표를 매일 아침 다시 만나니, 바쁜 하루에도 목표가 흐려지지 않습니다.</p>
              </article>
            </div>
          </div>
        </section>
    
            <section className="cta-band">
          <div className="container">
            <h2>12월, 2주 동안 베타테스트를 엽니다</h2>
            <p>신청하신 분 모두 무료로 먼저 써 볼 수 있어요. iPhone, Android 모두 지원합니다.</p>
            <Link href="/signup" className="btn">먼저 써 보기 신청</Link>
          </div>
        </section>
      </main>
  );
}
