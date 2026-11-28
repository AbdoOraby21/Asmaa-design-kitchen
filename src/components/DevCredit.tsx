const PORTFOLIO_URL = "https://abdo-oraby.myftp.org";
const PORTFOLIO_LABEL = "abdo-oraby.myftp.org";

/** Developer signature. English only, always LTR. Colors come from the .dev-credit CSS variables in globals.css. */
export default function DevCredit({ className = "" }: { className?: string }) {
  return (
    <div dir="ltr" className={`dev-credit ${className}`}>
      <span className="dev-credit__label">Designed &amp; Developed by</span>
      <a
        className="dev-credit__link"
        href={PORTFOLIO_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abdelrahman Oraby — portfolio"
      >
        <span className="dev-credit__name">Abdelrahman Oraby</span>
        <span className="dev-credit__url">{PORTFOLIO_LABEL}</span>
      </a>
    </div>
  );
}
