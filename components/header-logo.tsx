import { isNewYear } from "@/lib/new-year";

/** White wordmark for the site header, with small fireworks at New Year. */
export function HeaderLogo() {
  return (
    <span className="relative block">
      <img src="/brand/vansales-wordmark-white.svg" alt="Vansales" className="h-10 w-auto" />
      {isNewYear() && (
        <>
          <svg
          aria-hidden="true"
          viewBox="0 0 40 40"
          fill="none"
          strokeLinecap="round"
          className="ny-burst pointer-events-none absolute -right-[22px] -top-[11px] h-[34px] w-[34px] overflow-visible"
        >
          <path d="M20.0 15.5L20.0 7.0" stroke="#fcd34d" strokeWidth="2" />
          <circle cx="20.0" cy="4.4" r="1.1" fill="#fcd34d" />
          <path d="M22.2 16.1L24.8 11.7" stroke="#ffffff" strokeWidth="2" />
          <path d="M23.9 17.8L31.3 13.5" stroke="#fb923c" strokeWidth="2" />
          <circle cx="33.5" cy="12.2" r="1.1" fill="#fb923c" />
          <path d="M24.5 20.0L29.6 20.0" stroke="#fcd34d" strokeWidth="2" />
          <path d="M23.9 22.2L31.3 26.5" stroke="#ffffff" strokeWidth="2" />
          <circle cx="33.5" cy="27.8" r="1.1" fill="#ffffff" />
          <path d="M22.2 23.9L24.8 28.3" stroke="#fb923c" strokeWidth="2" />
          <path d="M20.0 24.5L20.0 33.0" stroke="#fcd34d" strokeWidth="2" />
          <circle cx="20.0" cy="35.6" r="1.1" fill="#fcd34d" />
          <path d="M17.8 23.9L15.2 28.3" stroke="#ffffff" strokeWidth="2" />
          <path d="M16.1 22.2L8.7 26.5" stroke="#fb923c" strokeWidth="2" />
          <circle cx="6.5" cy="27.8" r="1.1" fill="#fb923c" />
          <path d="M15.5 20.0L10.4 20.0" stroke="#fcd34d" strokeWidth="2" />
          <path d="M16.1 17.8L8.7 13.5" stroke="#ffffff" strokeWidth="2" />
          <circle cx="6.5" cy="12.2" r="1.1" fill="#ffffff" />
          <path d="M17.8 16.1L15.2 11.7" stroke="#fb923c" strokeWidth="2" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          strokeLinecap="round"
          className="ny-burst pointer-events-none absolute -right-[30px] top-[21px] hidden h-[15px] w-[15px] overflow-visible [--ny-delay:1.1s] sm:block"
        >
          <path d="M8.0 6.0L8.0 2.8" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="8.0" cy="0.2" r="1.1" fill="#ffffff" />
          <path d="M9.4 6.6L10.7 5.3" stroke="#fcd34d" strokeWidth="1.5" />
          <path d="M10.0 8.0L13.2 8.0" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="15.8" cy="8.0" r="1.1" fill="#ffffff" />
          <path d="M9.4 9.4L10.7 10.7" stroke="#fcd34d" strokeWidth="1.5" />
          <path d="M8.0 10.0L8.0 13.2" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="8.0" cy="15.8" r="1.1" fill="#ffffff" />
          <path d="M6.6 9.4L5.3 10.7" stroke="#fcd34d" strokeWidth="1.5" />
          <path d="M6.0 8.0L2.8 8.0" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="0.2" cy="8.0" r="1.1" fill="#ffffff" />
          <path d="M6.6 6.6L5.3 5.3" stroke="#fcd34d" strokeWidth="1.5" />
        </svg>
        </>
      )}
    </span>
  );
}
