/** A hospital built from rounded vertical forms, echoing the company mark's geometry. */
export default function HealthcareIcon({ className, size = 18 }: { className?: string; size?: number }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M8 21V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v16M8 9H5a2 2 0 0 0-2 2v10m13-12h3a2 2 0 0 1 2 2v10M2 21h20" />
    <path d="M12 6v5m-2.5-2.5h5M10.5 21v-5h3v5M5.5 12.5v1m0 3v1m13-5v1m0 3v1" />
  </svg>;
}
