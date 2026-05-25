import { SectionHeader } from './Categories.jsx';

const FAQS = [
  {
    q: '상담료가 정말 무료인가요?',
    a: '네. 첫 통화·카카오톡 상담은 무료입니다. 의뢰인의 상황을 정확히 듣고 가능성과 방향을 알려드리는 데에는 비용을 받지 않습니다. 사건 수임 여부는 상담 후 의뢰인이 자유롭게 결정하시면 됩니다.',
  },
  {
    q: '새벽이나 주말에도 정말 통화가 되나요?',
    a: '네. 24시간 365일 동일한 절차로 운영됩니다. 야간·주말이라고 해서 일반 콜센터로 연결되거나, 평일에 다시 연락드리는 방식이 아닙니다. 사건을 다뤄온 전문가가 시간대와 무관하게 직접 응대합니다.',
  },
  {
    q: '전화 상담 후 반드시 수임해야 하나요?',
    a: '아닙니다. 상담은 어디까지나 의뢰인의 의사결정을 돕기 위한 과정입니다. 다른 사무실과 비교한 뒤 결정하시는 분도 많고, 상담만 받으시고 직접 절차를 진행하시는 분도 있습니다. 부담 없이 연락 주십시오.',
  },
  {
    q: '상담 내용이 외부에 알려질 우려는 없나요?',
    a: '변호사법상 비밀유지 의무는 사건 수임 여부와 무관하게 적용됩니다. 상담만 받고 끝난 경우에도 그 내용은 외부에 일절 공유되지 않으며, 가족·지인에게 노출되는 일도 없습니다.',
  },
  {
    q: '현재 다른 사무실과 상담 중인데 다시 상담해도 되나요?',
    a: '물론 가능합니다. 같은 사건이라도 사무실마다 분석과 전략이 다를 수 있습니다. 의뢰인이 충분히 비교한 뒤 결정하시는 것이 가장 안전하며, 저희는 그 과정에 솔직한 의견을 보태드립니다.',
  },
  {
    q: '지방에 거주 중인데 상담·진행이 가능한가요?',
    a: '가능합니다. 초기 상담은 전화·카카오톡·영상통화로 진행하며, 서류는 우편·전자 제출을 활용합니다. 사건 성격에 따라 필요한 경우에 한해 방문 일정을 조율해 드립니다.',
  },
  {
    q: '상담 전에 미리 준비해두면 좋은 자료가 있나요?',
    a: '필수는 아닙니다. 다만 가지고 계신 통지서, 계약서, 메신저 캡처, 채권 목록 등이 있다면 더 빠르고 정확한 의견을 드릴 수 있습니다. 자료가 없어도 일단 통화부터 주십시오. 무엇이 필요한지부터 함께 정리합니다.',
  },
];

export default function FAQ() {
  return (
    <section className="section-padding bg-paper-50/60">
      <div className="container-narrow">
        <SectionHeader
          eyebrow="FAQ"
          title={<>상담 전, <span className="gold-text">자주 묻는 질문</span></>}
          desc="망설이는 이유의 대부분은 비슷합니다. 미리 답변해드릴게요."
        />

        <div className="mx-auto mt-14 max-w-3xl divide-y divide-ink-800/10 overflow-hidden rounded-3xl border border-ink-800/10 bg-white shadow-card">
          {FAQS.map((item, i) => (
            <FaqItem key={i} q={item.q} a={item.a} />
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-ink-800/55 sm:text-sm">
          ※ 위 답변은 일반적인 안내이며, 구체적 사건의 처리 방향은
          사실관계와 자료에 따라 달라질 수 있습니다.
          궁금하신 점은 24시 상담을 통해 직접 확인해 주세요.
        </p>
      </div>
    </section>
  );
}

function FaqItem({ q, a }) {
  return (
    <details className="group">
      <summary
        className="flex cursor-pointer list-none items-start justify-between gap-4 px-6 py-5 transition hover:bg-paper-50 sm:px-8 sm:py-6"
      >
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-500/15 font-display text-sm text-gold-700"
          >
            Q
          </span>
          <span className="text-base font-semibold leading-snug text-ink-900 sm:text-lg">
            {q}
          </span>
        </div>
        <ChevronIcon className="mt-1.5 h-5 w-5 shrink-0 text-ink-800/40 transition-transform duration-300 group-open:rotate-180" />
      </summary>
      <div className="px-6 pb-6 pl-[3.25rem] sm:px-8 sm:pb-7 sm:pl-[3.75rem]">
        <p className="text-sm leading-[1.85] text-ink-800/75 sm:text-[15px]">
          {a}
        </p>
      </div>
    </details>
  );
}

function ChevronIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}
