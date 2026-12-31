interface SectionLabelProps {
  num: string;
  children: string;
  dark?: boolean;
}

/** The small "02  What we do" marker that sits in the left margin column. */
export default function SectionLabel({ num, children, dark = false }: SectionLabelProps) {
  return (
    <p className={`label ${dark ? 'text-paper/60' : 'text-ink-muted'}`}>
      <span className={`label-num ${dark ? '!text-brand-light' : ''}`}>{num}</span>
      {children}
    </p>
  );
}
