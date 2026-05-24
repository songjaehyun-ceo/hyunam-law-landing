import Logo from './Logo.jsx';
import { PHONE } from '../App.jsx';

export default function Header() {
  const telHref = `tel:${PHONE.replace(/-/g, '')}`;
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="bg-white/85 backdrop-blur-md border-b border-ink-800/10 shadow-sm">
        <div className="container-narrow flex h-16 items-center justify-between sm:h-20">
          <a href="#top" className="flex items-center gap-3" aria-label="법무법인 현암 홈으로">
            <Logo className="h-9 w-auto sm:h-12" />
            <span className="sr-only">법률상담센터</span>
          </a>

          <a
            href={telHref}
            className="gold-button text-sm sm:text-base px-4 sm:px-6 py-2.5 sm:py-3"
            aria-label="24시 유선상담 전화 걸기"
          >
            <PhoneIcon className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="hidden sm:inline">24시 유선상담</span>
            <span className="sm:hidden">유선상담</span>
          </a>
        </div>
      </div>
    </header>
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
