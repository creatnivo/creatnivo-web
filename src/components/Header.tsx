import { useEffect, useState } from 'react';
import { nav } from '../content';
import Logo from './Logo';

/** Tracks which section sits under the header, for the nav's current marker. */
function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[visible.length - 1].target.id);
      },
      // A thin band just below the header decides which section is "current".
      { rootMargin: '-72px 0px -70% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const ids = nav.map((n) => n.id);

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        open
          ? 'border-b border-line bg-paper'
          : scrolled
            ? 'border-b border-line bg-paper/95 backdrop-blur-sm'
            : 'border-b border-transparent'
      }`}
    >
      <nav className="page flex h-[4.5rem] items-center justify-between" aria-label="Main">
        <a href="#top" className="-m-1 p-1" onClick={() => setOpen(false)} aria-label="CreatNivo — home">
          <Logo />
        </a>

        <div className="hidden items-center gap-9 md:flex">
          <ul className="flex items-center gap-7">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'location' : undefined}
                  className={`relative py-2 text-[0.9375rem] transition-colors ${
                    active === item.id ? 'text-ink' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-0 h-px bg-ink transition-all duration-300 ease-out ${
                      active === item.id ? 'w-full' : 'w-0'
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn-solid h-10 px-5 text-sm">
            Let's Talk
          </a>
        </div>

        <button
          type="button"
          className="-mr-2 flex h-11 items-center gap-2 px-2 text-sm font-medium md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
          <span aria-hidden="true" className="relative block h-2.5 w-5">
            <span
              className={`absolute left-0 h-px w-5 bg-ink transition-transform duration-300 ${
                open ? 'top-1/2 rotate-45' : 'top-0'
              }`}
            />
            <span
              className={`absolute left-0 h-px w-5 bg-ink transition-transform duration-300 ${
                open ? 'top-1/2 -rotate-45' : 'bottom-0'
              }`}
            />
          </span>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line md:hidden">
          <ul className="page py-4">
            {nav.map((item) => (
              <li key={item.id} className="border-b border-line last:border-0">
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 font-display text-2xl font-medium"
                >
                  {item.label}
                  {active === item.id && <span aria-hidden="true" className="h-2 w-2 bg-brand" />}
                </a>
              </li>
            ))}
          </ul>
          <div className="page pb-6">
            <a href="#contact" onClick={() => setOpen(false)} className="btn-solid w-full">
              Let's Talk
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
