import { services } from '../content';
import SectionLabel from './SectionLabel';

export default function Services() {
  let index = 0;

  return (
    <section id="services" aria-labelledby="services-title" className="bg-ink py-24 text-paper sm:py-32">
      <div className="page">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel num="02" dark>
              Services
            </SectionLabel>
          </div>
          <h2
            id="services-title"
            className="font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.04em] lg:col-span-9"
          >
            {services.title}
          </h2>
        </div>

        <div className="mt-16 grid border-t border-line-dark sm:mt-20 lg:grid-cols-3">
          {services.pillars.map((pillar, p) => (
            <div
              key={pillar.name}
              className={`pt-8 lg:px-8 lg:pb-4 ${p === 0 ? 'lg:pl-0' : 'lg:border-l lg:border-line-dark'} ${
                p === 2 ? 'lg:pr-0' : ''
              } ${p > 0 ? 'mt-10 border-t border-line-dark lg:mt-0 lg:border-t-0' : ''}`}
            >
              <h3 className="flex items-center gap-3 text-[0.8125rem] font-medium uppercase tracking-[0.14em] text-paper/60">
                <span aria-hidden="true" className="h-2 w-2 bg-brand" />
                {pillar.name}
              </h3>
              <ul className="mt-8 space-y-10">
                {pillar.items.map((item) => {
                  index += 1;
                  return (
                    <li key={item.title} className="group">
                      <span className="font-display text-sm font-semibold tabular-nums text-brand-light">
                        {String(index).padStart(2, '0')}
                      </span>
                      <h4 className="mt-2 font-display text-[1.625rem] font-medium leading-[1.15] tracking-[-0.02em] sm:text-[1.875rem]">
                        {item.title}
                      </h4>
                      <p className="mt-3 max-w-sm text-pretty leading-[1.65] text-paper/70">{item.description}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
