import { SectionHeader } from './Categories.jsx';
import { PHONE } from '../App.jsx';

const STEPS = [
  {
    n: '01',
    title: '24시 상담 접수',
    desc: '전화·카카오톡으로 언제든 접수. 새벽·주말도 응대합니다.',
  },
  {
    n: '02',
    title: '사건 유형 확인',
    desc: '의뢰인의 상황과 자료를 짧은 시간 안에 정리합니다.',
  },
  {
    n: '03',
    title: '전문가 직접 상담',
    desc: '담당 전문가가 직접 의견과 방향을 제시합니다.',
  },
  {
    n: '04',
    title: '현실적인 해결 방향',
    desc: '실현 가능한 시나리오와 다음 단계를 함께 그립니다.',
  },
];

export default function Process() {
  const telHref = `tel:${PHONE.replace(/-/g, '')}`;
  return (
    <section className="section-padding bg-paper-50/60">
      <div className="container-narrow">
        <SectionHeader
          eyebrow="PROCESS"
          title={<>4단계로 끝나는 <span className="gold-text">첫 상담</span></>}
          desc="복잡한 절차 없이, 통화 한 통으로 시작합니다."
        />

        <ol className="relative mt-14 grid gap-6 md:grid-cols-4 md:gap-4">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-gold-600/40 to-transparent md:block"
          />
          {STEPS.map((s) => (
            <li
              key={s.n}
              className="relative rounded-2xl border border-ink-800/10 bg-white p-6 shadow-card transition hover:border-gold-600/30 hover:shadow-card-hover sm:p-7"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold-600/40 bg-white font-display text-lg text-gold-700">
                {s.n}
              </div>
              <h3 className="font-display text-lg text-ink-900 sm:text-xl">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-800/70">{s.desc}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 text-center">
          <a href={telHref} className="gold-button text-base sm:text-lg">
            지금 1단계 시작하기 — 24시 상담 →
          </a>
          <p className="mt-4 text-xs text-ink-800/50">
            통화는 무료이며, 비밀이 보장됩니다.
          </p>
        </div>
      </div>
    </section>
  );
}
