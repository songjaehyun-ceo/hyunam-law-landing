import { SectionHeader } from './Categories.jsx';
import { PHONE } from '../App.jsx';

const SCENARIOS = [
  {
    tag: '개인회생·파산',
    title: '이번 달 카드 결제일이 다가오는데 막막한 분',
    desc: '돌려막기로 버텨오셨다면, 더 늦기 전에 현실적인 선택지를 함께 점검해드립니다.',
  },
  {
    tag: '개인회생·파산',
    title: '회생을 알아봤지만 결정을 미뤄온 분',
    desc: '망설이는 동안 채권자 행동은 빨라집니다. 본인 상황의 가능성과 한계를 먼저 듣고 결정하세요.',
  },
  {
    tag: '개인회생·파산',
    title: '추심 전화와 가압류 통지로 일상이 흔들리는 분',
    desc: '심리적 압박과 별개로, 절차상 대응 가능한 부분이 분명히 있습니다. 즉시 정리해드립니다.',
  },
  {
    tag: '이혼·상간소송',
    title: '이혼을 결심했지만 어디서부터 해야 할지 모르겠는 분',
    desc: '재산·자녀·증거. 어떤 것부터 정리해야 하는지, 첫 통화에서 우선순위를 잡아드립니다.',
  },
  {
    tag: '이혼·상간소송',
    title: '상대방이 먼저 소장을 보내온 상황',
    desc: '대응에 주어진 시간은 정해져 있습니다. 답변서 방향을 그 자리에서 함께 검토합니다.',
  },
  {
    tag: '이혼·상간소송',
    title: '외도 증거를 확보했지만 다음 단계를 모르는 분',
    desc: '증거의 가치는 “어떻게 사용하느냐”에 따라 달라집니다. 무리한 보장 대신 전략을 말씀드립니다.',
  },
];

export default function Scenarios() {
  const telHref = `tel:${PHONE.replace(/-/g, '')}`;

  return (
    <section className="section-padding">
      <div className="container-narrow">
        <SectionHeader
          eyebrow="WHEN TO CALL"
          title={<>이런 분이라면<br className="sm:hidden" /> <span className="gold-text">지금 상담</span>을 권합니다</>}
          desc="“이 정도로 변호사를 찾아도 되나” 망설이는 사이, 사건은 한 단계씩 진행됩니다. 가벼운 통화 한 번이 큰 차이를 만듭니다."
        />

        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SCENARIOS.map((s, i) => (
            <li
              key={i}
              className="group relative rounded-2xl border border-ink-800/10 bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:border-gold-600/40 hover:shadow-card-hover sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-full border border-gold-600/30 bg-gold-500/[0.06] px-3 py-1 text-[11px] font-semibold tracking-wider text-gold-700">
                  {s.tag}
                </span>
                <span className="font-display text-sm text-ink-800/30">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="mt-5 text-base font-bold leading-snug text-ink-900 sm:text-lg">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-800/70">
                {s.desc}
              </p>

              <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-gold-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span>이 상황으로 상담하기</span>
                <span aria-hidden="true">→</span>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-14 text-center">
          <a href={telHref} className="gold-button text-base sm:text-lg">
            내 상황도 해당된다면, 지금 통화하기 →
          </a>
          <p className="mt-4 text-xs text-ink-800/50">
            상담 결과는 사건의 사실관계와 자료에 따라 달라질 수 있습니다.
          </p>
        </div>
      </div>
    </section>
  );
}
