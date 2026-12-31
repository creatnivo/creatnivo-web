import { about } from '../content';
import SectionLabel from './SectionLabel';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-24 sm:py-32">
      <div className="page grid gap-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-3">
          <SectionLabel num="01">About us</SectionLabel>
        </div>
        <div className="lg:col-span-9">
          <h2 id="about-title" className="sr-only">
            {about.title}
          </h2>
          <p className="text-balance font-display text-[clamp(1.75rem,3.6vw,3.25rem)] font-medium leading-[1.12] tracking-[-0.03em]">
            {about.lead}
          </p>
          <div className="mt-12 grid gap-8 border-t border-line pt-8 sm:grid-cols-9">
            <p className="font-display text-lg font-medium sm:col-span-3">{about.title}</p>
            <p className="max-w-xl text-pretty text-lg leading-[1.7] text-ink-soft sm:col-span-6">{about.body}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
