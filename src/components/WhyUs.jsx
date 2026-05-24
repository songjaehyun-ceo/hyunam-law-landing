import { SectionHeader } from './Categories.jsx';

const REASONS = [
  {
    n: '01',
    title: '야간 · 주말에도 상담',
    desc: '사건은 평일 9시부터 6시까지만 일어나지 않습니다. 새벽·주말·휴일도 동일한 전문가가 직접 응대합니다.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    n: '02',
    title: '접수원이 아닌 전문가',
    desc: '단순 안내·접수 대기가 아닙니다. 사건을 직접 다뤄온 전문가가 첫 통화부터 의견을 드립니다.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </svg>
    ),
  },
  {
    n: '03',
    title: '현실적인 가능성과 방향',
    desc: '듣기 좋은 약속이 아닌, 자료·사실관계 기반의 실현 가능한 방향을 그려드립니다.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 12h3l3-8 4 16 3-8h5" />
      </svg>
    ),
  },
];

export default function WhyUs() {
  return (
    <section className="section-padding bg-paper-50/60">
      <div className="container-narrow">
        <SectionHeader
          eyebrow="WHY 24/7"
          title={<>왜 <span className="gold-text">24시 전문가 상담</span>이<br className="sm:hidden" /> 중요한가</>}
          desc="결정적인 시점은 평일 낮에만 오지 않습니다. 사건의 첫 24시간이 결과를 가른다는 사실을, 우리는 알고 있습니다."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {REASONS.map((r) => (
            <article
              key={r.n}
              className="group relative rounded-2xl border border-ink-800/10 bg-white p-7 shadow-card transition hover:border-gold-600/30 hover:shadow-card-hover sm:p-8"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="font-display text-lg text-gold-700">{r.n}</span>
                <span className="text-gold-700 transition group-hover:scale-110">
                  <span className="block h-9 w-9">{r.icon}</span>
                </span>
              </div>
              <h3 className="font-display text-xl text-ink-900 sm:text-2xl">{r.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-800/70 sm:text-base">
                {r.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
