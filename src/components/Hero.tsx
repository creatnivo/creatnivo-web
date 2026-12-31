import { ArrowRight, ArrowDown } from 'lucide-react';
import { hero, site } from '../content';

// The motto drawn as three rising steps: each word lifts the next.
const steps = [
  { height: 'h-[38%]', tone: 'border border-line-strong text-ink', num: 'text-ink-muted' },
  { height: 'h-[66%]', tone: 'bg-paper-deep text-ink', num: 'text-ink-muted' },
  { height: 'h-full', tone: 'bg-ink text-paper', num: 'text-brand-light' },
];

export default function Hero() {
  return (
    <section id="top" className="relative pt-[4.5rem]">
      <div className="page pb-10 pt-12 sm:pt-16 lg:pb-12 lg:pt-14">
        <h1
          className="anim-appear text-balance font-display text-[clamp(2.9rem,8.6vw,7rem)] font-semibold leading-[0.94] tracking-[-0.045em]"
        >
          {hero.headline.map((line, i) => (
            <span
              key={line}
              className={`block ${i === 1 ? 'lg:pl-[8vw]' : ''} ${i === 2 ? 'text-brand-deep lg:pl-[16vw]' : ''}`}
            >
              {line}
            </span>
          ))}
        </h1>

        <div className="mt-12 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="anim-appear lg:col-span-5" style={{ animationDelay: '0.15s' }}>
            <p className="max-w-[34rem] text-pretty text-lg leading-[1.65] text-ink-soft sm:text-xl sm:leading-[1.6]">
              {hero.intro}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#contact" className="btn-solid group">
                {hero.primaryCta}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <a href="#services" className="btn-line">
                {hero.secondaryCta}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="sr-only">{hero.motto.join(' ')}</p>
            <div aria-hidden="true" className="flex h-56 items-end gap-2 sm:h-72 sm:gap-3 lg:h-64">
              {hero.motto.map((word, i) => (
                <div
                  key={word}
                  className={`anim-rise relative flex-1 ${steps[i].height} ${steps[i].tone}`}
                  style={{ animationDelay: `${0.25 + i * 0.12}s` }}
                >
                  <div className="absolute left-3 top-3 sm:left-4 sm:top-4">
                    <span className={`block font-display text-xs font-semibold tabular-nums ${steps[i].num}`}>
                      0{i + 1}
                    </span>
                    <span className="mt-1 block font-display text-base font-medium tracking-[-0.01em] sm:text-xl">
                      {word}
                    </span>
                  </div>
                  {i === 2 && <span className="absolute inset-x-0 top-0 h-1 bg-brand" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="page">
        <div className="flex items-center justify-between border-t border-line py-4 text-sm text-ink-muted">
          <span>{site.strapline}</span>
          <a href="#about" className="inline-flex items-center gap-2 hover:text-ink">
            <span className="hidden sm:inline">Scroll</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">Scroll to About Us</span>
          </a>
        </div>
      </div>
    </section>
  );
}
