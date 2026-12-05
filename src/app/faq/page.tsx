import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "자주 묻는 질문 | 하루첫말 - 아침확언 알람",
  description: "하루첫말 사용법, 알람, 기록, 요금과 베타테스트에 대해 자주 묻는 질문",
};

export default function Faq() {
  return (
    <main>
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">자주 묻는 질문</p>
            <h1>궁금한 점을 모았어요</h1>
            <p className="lead">질문을 누르면 답이 펼쳐집니다.</p>
          </div>
        </section>
    
        <section className="section">
          <div className="container container-narrow">
            <div className="faq-group">
              <h2>✍️ 확언 쓰기</h2>
              <div className="faq">
                <details>
                  <summary>무엇을 써야 할지 모르겠으면요?</summary>
                  <p>올해의 목표를 이미 이룬 것처럼 쓰면 됩니다. 예를 들어 &quot;나는 올해 책 24권을 읽었다.&quot;, &quot;나는 올해 하프 마라톤을 완주했다.&quot;처럼요. <Link href="/how">사용법</Link>에서 목표별 예시를 더 볼 수 있어요.</p>
                </details>
                <details>
                  <summary>확언을 여러 개 쓸 수 있나요?</summary>
                  <p>네, 여러 줄 쓸 수 있어요. 하지만 하나만 쓰는 것을 추천합니다. 확언 하나에 집중해 이루고 나면 다음 확언을 써 보세요.</p>
                </details>
                <details>
                  <summary>확언을 매일 바꿔야 하나요?</summary>
                  <p>아니요. 목표를 이룰 때까지 같은 확언을 매일 쓰는 것을 추천해요. 매일 같은 목표를 선언할수록 잊지 않게 됩니다.</p>
                </details>
              </div>
            </div>
    
            <div className="faq-group">
              <h2>⏰ 알람</h2>
              <div className="faq">
                <details>
                  <summary>확언을 안 쓰면 알람이 계속 울리나요?</summary>
                  <p>네. 확언 한 줄을 써야 알람이 꺼집니다. 짧은 한 문장이면 충분해요.</p>
                </details>
                <details>
                  <summary>어떤 휴대폰에서 쓸 수 있나요?</summary>
                  <p>iPhone과 Android 모두 사용할 수 있습니다.</p>
                </details>
              </div>
            </div>
    
            <div className="faq-group">
              <h2>📅 기록</h2>
              <div className="faq">
                <details>
                  <summary>쓴 확언은 다시 볼 수 있나요?</summary>
                  <p>네. 쓴 확언은 날짜별 기록으로 쌓여 언제든 다시 볼 수 있습니다. 연말에 돌아보면 1년 동안 내가 어떻게 발전했는지 보여 주는 기록이 됩니다.</p>
                </details>
                <details>
                  <summary>무료 체험이 끝나면 쓴 확언은 어떻게 되나요?</summary>
                  <p>체험이 끝나도 쓴 확언은 지워지지 않아요.</p>
                </details>
              </div>
            </div>
    
            <div className="faq-group">
              <h2>🎁 요금과 베타테스트</h2>
              <div className="faq">
                <details>
                  <summary>무료인가요?</summary>
                  <p>베타테스트 기간에는 무료입니다. 정식 출시 후에는 3일 무료 체험 후 구독으로 이용할 수 있습니다. 체험이 끝나도 쓴 확언은 지워지지 않아요.</p>
                </details>
                <details>
                  <summary>베타테스트는 언제 하나요?</summary>
                  <p>2026년 12월에 2주 동안 진행합니다.</p>
                </details>
                <details>
                  <summary>베타테스트 인원 제한이 있나요?</summary>
                  <p>없습니다. 신청하신 분 모두 참여할 수 있어요.</p>
                </details>
                <details>
                  <summary>베타테스트는 어떻게 참여하나요?</summary>
                  <p><Link href="/signup">먼저 써 보기 신청</Link> 페이지에 이메일을 남겨 주시면 베타테스트 안내를 보내 드립니다.</p>
                </details>
              </div>
            </div>
          </div>
        </section>
    
        <section className="cta-band">
          <div className="container">
            <h2>궁금한 점이 풀리셨나요?</h2>
            <p>12월 베타테스트에서 직접 써 보세요. 신청하신 분 모두 무료입니다.</p>
            <Link href="/signup" className="btn">먼저 써 보기 신청</Link>
          </div>
        </section>
      </main>
  );
}
