import { PHONE } from '../App.jsx';

const CATEGORIES = [
  {
    id: 'rehab',
    title: '개인회생 · 파산',
    desc: '채무 상황에 맞는 현실적인 해결 방향을 제시합니다.',
    hover:
      '더 이상 희망만 주는 탕감율에 속지 마세요. 현실적인 탕감율과 솔직한 자문을 약속드립니다.',
    cta: '24시 개인회생 및 파산 전문 법률상담',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22h40" />
        <path d="M16 22v28a4 4 0 0 0 4 4h24a4 4 0 0 0 4-4V22" />
        <path d="M24 22V14a8 8 0 0 1 16 0v8" />
        <path d="M28 34l4 4 8-8" />
      </svg>
    ),
  },
  {
    id: 'divorce',
    title: '이혼소송 · 상간소송',
    desc: '감정이 아닌 전략으로 사건의 방향을 설계합니다.',
    hover:
      '소송의 결과는 준비와 법률적 컨설팅에 따라 달라질 수 있습니다. 처음부터 전략적으로 상담받으세요.',
    cta: '24시 이혼 및 상간소송 법률상담',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 50V22" />
        <path d="M14 22l-6 6 6 6" />
        <path d="M50 14v28" />
        <path d="M50 42l6-6-6-6" />
        <path d="M22 18l20 28" />
        <path d="M42 18L22 46" />
      </svg>
    ),
  },
];

export default function Categories() {
  return (
    <section id="categories" className="section-padding">
      <div className="container-narrow">
        <SectionHeader
          eyebrow="상담 분야"
          title={<>가장 많이 의뢰주시는<br className="sm:hidden" /> <span className="gold-text">두 가지 사건</span></>}
          desc="현암은 가장 자주 문의되는 두 영역에 집중합니다. 한 사건의 깊이가 결과를 만든다고 믿기 때문입니다."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 md:gap-8">
          {CATEGORIES.map((c) => (
            <CategoryCard key={c.id} category={c} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryCard({ category }) {
  const telHref = `tel:${PHONE.replace(/-/g, '')}`;
  return (
    <article
      className="group relative overflow-hidden rounded-3xl border border-ink-800/10 bg-white p-8 shadow-card transition duration-500 hover:-translate-y-1 hover:border-gold-600/40 hover:shadow-card-hover sm:p-10"
    >
      <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gold-500/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-gold-600/30 bg-gold-500/[0.08] text-gold-700 transition group-hover:bg-gold-500/15">
          {category.icon}
        </div>
        <div>
          <h3 className="font-display text-2xl text-ink-900 sm:text-3xl">{category.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-ink-800/75 sm:text-base">
            {category.desc}
          </p>
        </div>
      </div>

      <div className="relative mt-6 grid grid-rows-[0fr] transition-all duration-500 ease-out group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr]">
        <div className="overflow-hidden">
          <div className="rounded-2xl border border-gold-600/20 bg-paper-50 p-5 text-sm leading-relaxed text-ink-800/85 sm:text-base">
            “{category.hover}”
          </div>
        </div>
      </div>

      <a
        href={telHref}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold-600/40 bg-gold-500/[0.08] px-5 py-3 text-sm font-semibold text-gold-700 transition hover:bg-gold-600 hover:text-white hover:border-gold-600 sm:text-base"
      >
        {category.cta}
        <span aria-hidden="true">→</span>
      </a>
    </article>
  );
}

export function SectionHeader({ eyebrow, title, desc }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow && (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-gold-700 sm:text-sm">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-[1.5rem] leading-tight text-ink-900 sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {desc && (
        <p className="mt-5 text-base leading-relaxed text-ink-800/75 sm:text-lg">{desc}</p>
      )}
    </div>
  );
}
