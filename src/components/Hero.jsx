import { PHONE } from '../App.jsx';

const BADGES = ['24시 전문가 상담', '현실적인 자문', '사건별 맞춤 전략'];

export default function Hero() {
  const telHref = `tel:${PHONE.replace(/-/g, '')}`;
  return (
    <section id="top" className="relative section-padding pt-12 sm:pt-20">
      <div className="container-narrow">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-600/40 bg-gold-500/[0.08] px-4 py-1.5 text-xs font-semibold tracking-wider text-gold-700 sm:text-sm animate-fade-up">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-600" />
            </span>
            지금 상담원 24시간 응대 중
          </div>

          <h1
            className="font-display text-[1.85rem] leading-[1.2] text-ink-900 sm:text-5xl md:text-[3.25rem] lg:text-[4rem] animate-fade-up"
            style={{ animationDelay: '0.08s' }}
          >
            <span className="block">
              법률 상담,
              <br className="sm:hidden" />{' '}
              <span className="gold-text">기다리지 마세요.</span>
            </span>
            <span className="block">
              24시간 전문가가
              <br className="sm:hidden" />{' '}
              직접 답합니다.
            </span>
          </h1>

          <p
            className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-ink-800/75 sm:text-lg animate-fade-up"
            style={{ animationDelay: '0.18s' }}
          >
            개인회생·파산부터 이혼·상간소송까지
            <br className="sm:hidden" />
            {' '}사건의 방향은 첫 상담에서 결정됩니다.
          </p>

          <ul
            className="mt-10 flex flex-wrap justify-center gap-2 sm:gap-3 animate-fade-up"
            style={{ animationDelay: '0.28s' }}
          >
            {BADGES.map((badge) => (
              <li
                key={badge}
                className="rounded-full border border-ink-800/15 bg-white px-4 py-2 text-sm font-medium text-ink-800/90 shadow-sm sm:text-base"
              >
                <span className="mr-1.5 text-gold-600">✦</span>
                {badge}
              </li>
            ))}
          </ul>

          <div
            className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row animate-fade-up"
            style={{ animationDelay: '0.38s' }}
          >
            <a href={telHref} className="gold-button w-full sm:w-auto text-base">
              지금 바로 24시 유선상담 →
            </a>
            <a href="#categories" className="ghost-button w-full sm:w-auto text-base">
              상담 분야 보기
            </a>
          </div>

          <p className="mt-6 text-xs text-ink-800/50">
            상담료 무료 · 비밀 보장 · 야간/주말 동일 상담
          </p>
        </div>
      </div>
    </section>
  );
}
