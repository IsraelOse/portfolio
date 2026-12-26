/** Give `label` when the content is only an icon. */
export function ExternalLink({ href, children, className, label }: { href: string; children: React.ReactNode; className?: string; label?: string }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}<span className="sr-only">{label} (opens in a new tab)</span>
    </a>
  );
}
