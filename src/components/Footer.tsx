import { nav, site } from '../content';
import Logo from './Logo';

export default function Footer({ onOpenPrivacy }: { onOpenPrivacy: () => void }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper">
      <div className="page pb-10 pt-20 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <a href="#top" className="-m-1 inline-block p-1" aria-label="CreatNivo — back to top">
              <Logo tone="light" size="footer" />
            </a>
            <p className="mt-6 font-display text-xl font-medium tracking-[-0.01em] text-paper/80">{site.strapline}</p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-8">
            <ul className="space-y-3 text-[0.9375rem]">
              {nav.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="link-underline text-paper/80 hover:text-paper">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <address className="space-y-3 text-[0.9375rem] not-italic text-paper/80 lg:col-span-2">
            {site.email && (
              <p>
                <a href={`mailto:${site.email}`} className="link-underline hover:text-paper">
                  {site.email}
                </a>
              </p>
            )}
            {site.social.map((s) => (
              <p key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-paper">
                  {s.label}
                </a>
              </p>
            ))}
          </address>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-line-dark pt-6 text-sm text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}
          </p>
          <button type="button" onClick={onOpenPrivacy} className="self-start hover:text-paper sm:self-auto">
            Privacy notice
          </button>
        </div>
      </div>
    </footer>
  );
}
