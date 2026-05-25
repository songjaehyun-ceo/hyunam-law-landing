import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer className="border-t border-ink-800/10 bg-paper-50">
      <div className="container-narrow py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Logo className="h-12 w-auto" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-800/60">
              24시간 전문가 직접 상담. 사건의 첫 통화부터 끝까지,
              현실적인 방향으로 함께합니다.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-gold-700">
              상담 안내
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-ink-800/70">
              <li>· 상담 가능 시간 : 24시간 (야간·주말 포함)</li>
              <li>· 상담료 : 무료</li>
              <li>· 비밀 보장</li>
              <li>· 분야 : 개인회생·파산 / 이혼·상간소송 외</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-gold-700">
              사업자 정보
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-ink-800/70">
              <li>법무법인 현암 (예시)</li>
              <li>대표 변호사 : 김서연</li>
              <li>사업자등록번호 : 000-00-00000</li>
              <li>주소 : 서울특별시 ○○구 ○○로 00, 0층</li>
              <li>대표번호 : 1577-0000</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-ink-800/10 bg-white p-5 text-xs leading-relaxed text-ink-800/65 sm:text-sm">
          <p className="font-semibold text-ink-900">법률 광고 안내</p>
          <p className="mt-2">
            본 사이트는 변호사법 및 대한변호사협회 변호사 광고 규정을 준수합니다.
            본 페이지의 내용은 일반적인 정보 제공을 목적으로 하며, 개별 사건의
            구체적 자문이 아닙니다. <span className="text-ink-900">상담 결과는
            사건의 사실관계와 자료에 따라 달라질 수 있습니다.</span>
            특정 결과를 보장하지 않습니다.
          </p>
        </div>

        <p className="mt-10 text-center text-xs text-ink-800/40">
          © {new Date().getFullYear()} 법무법인 현암. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
