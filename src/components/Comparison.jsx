import { SectionHeader } from './Categories.jsx';

const ROWS = [
  { label: '상담 가능 시간', general: '영업시간 이후 상담 어려움', ours: '24시간 상담 가능' },
  { label: '응대 주체', general: '단순 접수 후 대기', ours: '전문가 직접 상담' },
  { label: '기대 관리', general: '과장된 기대감 제공 가능성', ours: '현실적인 가능성 안내' },
  { label: '대응 방식', general: '사건별 전략 부족', ours: '사건별 맞춤 대응 방향 제시' },
];

export default function Comparison() {
  return (
    <section className="section-padding">
      <div className="container-narrow">
        <SectionHeader
          eyebrow="COMPARE"
          title={<>일반 상담과 <span className="gold-text">다른 점</span></>}
          desc="같은 상담처럼 보여도, 내부는 전혀 다릅니다."
        />

        {/* Desktop / tablet table */}
        <div className="mt-12 hidden md:block">
          <div className="overflow-hidden rounded-3xl border border-ink-800/10 bg-white shadow-card">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-ink-800/10 bg-paper-50">
                  <th className="w-1/4 px-6 py-5 text-sm font-semibold uppercase tracking-wider text-ink-800/50">
                    구분
                  </th>
                  <th className="px-6 py-5 text-base font-bold text-ink-800/70">
                    일반 상담
                  </th>
                  <th className="px-6 py-5 text-base font-bold">
                    <span className="gold-text">우리 상담</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row, i) => (
                  <tr
                    key={row.label}
                    className={
                      i % 2 === 0 ? 'bg-white' : 'bg-paper-50/50'
                    }
                  >
                    <td className="px-6 py-5 text-sm font-semibold text-ink-800/60">
                      {row.label}
                    </td>
                    <td className="px-6 py-5 text-ink-800/70">
                      <span className="mr-2 text-ink-800/30">✕</span>
                      {row.general}
                    </td>
                    <td className="px-6 py-5">
                      <span className="mr-2 text-gold-600">✓</span>
                      <span className="font-semibold text-ink-900">{row.ours}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile stacked cards */}
        <div className="mt-12 grid gap-4 md:hidden">
          {ROWS.map((row) => (
            <div
              key={row.label}
              className="rounded-2xl border border-ink-800/10 bg-white p-5 shadow-card"
            >
              <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gold-700">
                {row.label}
              </p>
              <div className="grid grid-cols-1 gap-3">
                <div className="rounded-xl border border-ink-800/5 bg-paper-50 p-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-800/40">
                    일반 상담
                  </p>
                  <p className="mt-1 text-sm text-ink-800/70">
                    <span className="mr-1.5 text-ink-800/30">✕</span>
                    {row.general}
                  </p>
                </div>
                <div className="rounded-xl border border-gold-600/30 bg-gold-500/[0.06] p-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-700">
                    우리 상담
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink-900">
                    <span className="mr-1.5 text-gold-600">✓</span>
                    {row.ours}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
