import { why } from '../content';
import SectionLabel from './SectionLabel';

export default function Why() {
  return (
    <section aria-labelledby="why-title" className="py-24 sm:py-32">
      <div className="page grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <SectionLabel num="03">Why us</SectionLabel>
        </div>
        <div className="lg:col-span-9">
          <h2
            id="why-title"
            className="font-display text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1] tracking-[-0.04em]"
          >
            {why.title}
          </h2>

          <dl className="mt-14 border-b border-line">
            {why.reasons.map((reason) => (
              <div
                key={reason.title}
                className="group grid gap-2 border-t border-line py-7 sm:grid-cols-9 sm:gap-8 sm:py-8"
              >
                <dt className="flex items-center font-display text-xl font-medium tracking-[-0.015em] sm:col-span-4 sm:text-2xl">
                  <span
                    aria-hidden="true"
                    className="mr-0 h-2 w-0 bg-brand transition-all duration-300 ease-out group-hover:mr-3 group-hover:w-2"
                  />
                  {reason.title}
                </dt>
                <dd className="text-lg leading-[1.6] text-ink-soft sm:col-span-5 sm:pt-1">{reason.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
