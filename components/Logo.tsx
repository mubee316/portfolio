// MO terminal mark. Letters use currentColor, so the logo takes the text
// colour of wherever it sits. The prompt and cursor use --logo-accent.
export default function Logo({ className = "h-7 w-auto", title = "Mubarak Olalekan" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="8 23 66 41" className={className} fill="none" {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}>
      <path d="M12 30.5L19.5 38L12 45.5" stroke="var(--logo-accent, #0b6b4a)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M27 48V28L36 40L45 28V48" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="60" cy="38" r="9.5" stroke="currentColor" strokeWidth="5" />
      <rect x="25" y="56" width="46" height="5.5" rx="2.75" fill="var(--logo-accent, #0b6b4a)" />
    </svg>
  );
}
