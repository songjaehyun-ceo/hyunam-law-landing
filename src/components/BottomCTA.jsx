import { PHONE, KAKAO_URL } from '../App.jsx';

export default function BottomCTA() {
  const telHref = `tel:${PHONE.replace(/-/g, '')}`;

  function handleKakao(e) {
    e.preventDefault();
    alert('카카오톡 상담 채널과 연결됩니다. (운영 시 실제 채널 URL로 교체)');
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40">
      <div className="pointer-events-none absolute inset-x-0 -top-8 h-8 bg-gradient-to-t from-white to-transparent" />

      <div className="border-t border-ink-800/10 bg-white/95 backdrop-blur-md shadow-[0_-8px_30px_-12px_rgba(15,22,51,0.12)]">
        <div className="container-narrow flex gap-2 py-3 sm:gap-3 sm:py-4">
          <a
            href={KAKAO_URL}
            onClick={handleKakao}
            className="group flex flex-1 items-center justify-center gap-2 rounded-full bg-[#FEE500] px-4 py-3 font-bold text-[#191919] transition hover:brightness-95 sm:py-3.5"
            aria-label="카카오톡으로 상담하기"
          >
            <KakaoIcon className="h-5 w-5" />
            <span className="text-sm sm:text-base">카카오톡 상담</span>
          </a>
          <a
            href={telHref}
            className="group flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-gold-500 to-gold-600 px-4 py-3 font-bold text-white shadow-gold transition hover:from-gold-400 hover:to-gold-500 sm:py-3.5"
            aria-label="24시 무료자문 전화 걸기"
          >
            <PhoneIcon className="h-5 w-5" />
            <span className="text-sm sm:text-base">24시 무료자문</span>
          </a>
        </div>
      </div>
    </div>
  );
}

function PhoneIcon({ className = '' }) {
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
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function KakaoIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 3C6.48 3 2 6.58 2 11c0 2.78 1.78 5.23 4.47 6.66-.13.45-.84 2.84-.87 2.99 0 0-.02.16.09.22.11.06.24.01.24.01.17-.02 3.07-2.01 3.55-2.34.83.12 1.69.19 2.52.19 5.52 0 10-3.58 10-8s-4.48-7.73-10-7.73z" />
    </svg>
  );
}
