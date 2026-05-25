import { useState } from 'react';
import { SectionHeader } from './Categories.jsx';
import { PHONE } from '../App.jsx';

// 운영 시 아래 값들을 실제 정보로 교체해주세요.
export const LAWYER = {
  name: '김서연',
  title: '대표변호사',
  signature: '대표변호사 김서연',
  credentials: [
    '서울대학교 법학과 졸업',
    '사법연수원 수료',
    '前 ○○지방법원 가사·민사 재판부',
    '대한변호사협회 개인회생·파산 분야 등록',
    '가사사건·도산사건 다수 수행',
  ],
};

export default function Lawyer() {
  const telHref = `tel:${PHONE.replace(/-/g, '')}`;

  return (
    <section className="section-padding">
      <div className="container-narrow">
        <SectionHeader
          eyebrow="GREETING"
          title={<>대표변호사 <span className="gold-text">인사말</span></>}
          desc="첫 통화부터 마지막 결정까지, 책임지는 사람이 누구인지 먼저 말씀드립니다."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-14 lg:items-center">
          <LawyerPhoto />

          <article className="relative">
            <Quote className="absolute -top-6 -left-2 h-12 w-12 text-gold-500/50 sm:-top-8 sm:h-16 sm:w-16" />

            <h3 className="font-display text-2xl leading-snug text-ink-900 sm:text-3xl md:text-[2rem]">
              사건의 첫 통화부터,
              <br />
              <span className="gold-text">제가 직접 받습니다.</span>
            </h3>

            <div className="mt-6 space-y-4 text-[15px] leading-[1.85] text-ink-800/80 sm:text-base">
              <p>
                안녕하십니까. 법무법인 현암의 대표변호사 {LAWYER.name}입니다.
              </p>
              <p>
                법률 상담을 결심하기까지, 의뢰인 한 분 한 분이 얼마나 많은
                밤을 고민으로 보내셨을지 잘 알고 있습니다. 그래서 현암은
                단순한 ‘접수’가 아닌, <span className="font-semibold text-ink-900">전문가의 직접 상담</span>을 약속드립니다.
              </p>
              <p>
                새벽이든 주말이든, 첫 통화에서부터 사건을 다뤄온 변호사가
                의견을 드립니다. 듣기 좋은 약속 대신, 사실관계와 자료에
                기반한 <span className="font-semibold text-ink-900">현실적인 가능성과 방향</span>을 솔직히 말씀드리는 것이
                저희의 원칙입니다.
              </p>
              <p>
                개인회생·파산으로 무너진 일상을 다시 세우려는 분,
                이혼·상간소송 앞에서 인생의 큰 결정을 마주하신 분 모두에게,
                <span className="font-semibold text-ink-900"> 사건의 방향은 첫 상담에서 결정</span>된다고 믿습니다.
              </p>
              <p>
                기다리지 마시고, 지금 연락 주십시오.
                <br className="hidden sm:inline" />
                {' '}24시간, 제가 직접 답해드리겠습니다.
              </p>
            </div>

            <div className="mt-8 border-t border-ink-800/10 pt-6">
              <p className="font-display text-lg text-ink-900">
                {LAWYER.signature}
              </p>
              <ul className="mt-4 grid gap-1.5 text-sm text-ink-800/65 sm:grid-cols-2">
                {LAWYER.credentials.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-gold-600" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={telHref} className="gold-button text-sm sm:text-base">
                대표변호사에게 바로 상담받기 →
              </a>
              <a href="#categories" className="ghost-button text-sm sm:text-base">
                상담 분야 다시 보기
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function LawyerPhoto() {
  const [fallback, setFallback] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      {/* Decorative offset frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 -z-10 rounded-[2rem] border border-gold-600/30 sm:-inset-4"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 -right-6 -z-10 h-32 w-32 rounded-full bg-gold-500/15 blur-2xl sm:-bottom-8 sm:-right-8 sm:h-40 sm:w-40"
      />

      <div className="relative overflow-hidden rounded-[1.75rem] border border-ink-800/10 bg-paper-50 shadow-card">
        {fallback ? (
          <PhotoFallback />
        ) : (
          <img
            src="/lawyer.png"
            alt={`${LAWYER.title} ${LAWYER.name}`}
            className="block aspect-[3/4] w-full object-cover"
            onError={() => setFallback(true)}
          />
        )}

        {/* Bottom gradient overlay with name caption */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900/85 via-ink-900/40 to-transparent px-5 pb-5 pt-16 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">
            {LAWYER.title}
          </p>
          <p className="mt-1 font-display text-2xl sm:text-3xl">{LAWYER.name}</p>
        </div>
      </div>
    </div>
  );
}

function PhotoFallback() {
  return (
    <div className="flex aspect-[3/4] w-full items-center justify-center bg-gradient-to-br from-paper-100 to-paper-200 text-ink-800/30">
      <svg
        viewBox="0 0 200 240"
        xmlns="http://www.w3.org/2000/svg"
        className="h-32 w-32"
        aria-hidden="true"
      >
        <circle cx="100" cy="80" r="40" fill="currentColor" opacity="0.4" />
        <path
          d="M 30 240 C 30 180, 60 150, 100 150 C 140 150, 170 180, 170 240 Z"
          fill="currentColor"
          opacity="0.4"
        />
      </svg>
    </div>
  );
}

function Quote({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M9.4 8 C 5.6 10, 3 14, 3 19 C 3 23, 6 26, 10 26 C 13 26, 15 24, 15 21 C 15 18, 13 16, 10 16 C 9.4 16, 9 16.1, 8.7 16.2 C 9 13, 11 11, 13.5 9.7 L 9.4 8 Z M 23.4 8 C 19.6 10, 17 14, 17 19 C 17 23, 20 26, 24 26 C 27 26, 29 24, 29 21 C 29 18, 27 16, 24 16 C 23.4 16, 23 16.1, 22.7 16.2 C 23 13, 25 11, 27.5 9.7 L 23.4 8 Z" />
    </svg>
  );
}
