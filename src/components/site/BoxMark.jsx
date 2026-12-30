export default function BoxMark({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} role="img" aria-label="Packaging mark">
      <path d="M16 4.5l10 5.4v11.2L16 26.5l-10-5.4V9.9l10-5.4z" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M6 9.9L16 15.3l10-5.4M16 15.3v11.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}