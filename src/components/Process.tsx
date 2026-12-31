import { RotateCcw } from 'lucide-react';
import { process } from '../content';
import SectionLabel from './SectionLabel';

export default function Process() {
  return (
    <section aria-labelledby="process-title" className="bg-paper-deep py-24 sm:py-32">
      <div className="page">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel num="04">{process.title}</SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <h2
              id="process-title"
              className="font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-[1] tracking-[-0.04em]"
            >
              {process.steps.map((s) => (
                <span key={s.name} className="inline-block pr-[0.25em]">
                  {s.name}.
                </span>
              ))}
            </h2>
            <p className="sr-only">{process.summary}</p>
          </div>
        </div>

        <ol className="mt-16 grid gap-0 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step, i) => (
            <li key={step.name} className="relative border-t border-line-strong pb-10 pr-6 pt-6 sm:pb-4">
              <span aria-hidden="true" className="absolute -top-[5px] left-0 h-[9px] w-[9px] bg-ink" />
              <span className="font-display text-sm font-semibold tabular-nums text-brand-deep">0{i + 1}</span>
              <h3 className="mt-3 font-display text-2xl font-medium tracking-[-0.02em]">{step.name}</h3>
              <p className="mt-2 max-w-[16rem] leading-[1.6] text-ink-soft">{step.line}</p>
              {i === process.steps.length - 1 && (
                <p className="mt-6 inline-flex items-center gap-2 text-sm text-ink-muted">
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  And then we go round again.
                </p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
