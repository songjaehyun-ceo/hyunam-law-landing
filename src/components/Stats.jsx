const STATS = [
  {
    value: '24',
    unit: 'h',
    label: '상담 가능 시간',
    sub: '새벽·심야 동일 응대',
  },
  {
    value: '365',
    unit: '일',
    label: '연중 무휴',
    sub: '주말·공휴일 포함',
  },
  {
    value: '1:1',
    unit: '',
    label: '전문가 직접 매칭',
    sub: '단순 접수원이 아닙니다',
  },
  {
    value: '100',
    unit: '%',
    label: '비밀 보장',
    sub: '상담 내용 외부 유출 없음',
  },
];

export default function Stats() {
  return (
    <section className="relative py-12 sm:py-16">
      <div className="container-narrow">
        <div className="overflow-hidden rounded-3xl border border-ink-800/10 bg-white shadow-card">
          <ul className="grid grid-cols-2 divide-y divide-ink-800/10 sm:grid-cols-4 sm:divide-y-0 sm:divide-x">
            {STATS.map((s) => (
              <li
                key={s.label}
                className="group relative px-5 py-7 text-center transition hover:bg-paper-50 sm:px-6 sm:py-9"
              >
                {/* Subtle gold corner accent */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-0 h-px w-12 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold-600/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                <p className="font-display leading-none">
                  <span className="bg-gradient-to-b from-gold-500 to-gold-700 bg-clip-text text-4xl text-transparent sm:text-5xl md:text-[3.25rem]">
                    {s.value}
                  </span>
                  {s.unit && (
                    <span className="ml-0.5 align-top text-xl font-bold text-gold-700 sm:text-2xl">
                      {s.unit}
                    </span>
                  )}
                </p>
                <p className="mt-3 font-display text-sm text-ink-900 sm:text-base">
                  {s.label}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-ink-800/55 sm:text-xs">
                  {s.sub}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
