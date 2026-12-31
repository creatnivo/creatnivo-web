interface LogoProps {
  /** `dark` for light backgrounds (header), `light` for the dark footer. */
  tone?: 'dark' | 'light';
  size?: 'header' | 'footer';
  className?: string;
}

// Intrinsic sizes of the files in public/brand, so the browser reserves space before they load.
const files = {
  dark: {
    mark: { src: '/brand/creatnivo-mark.webp', w: 236, h: 144 },
    word: { src: '/brand/creatnivo-wordmark.webp', w: 607, h: 96 },
  },
  light: {
    mark: { src: '/brand/creatnivo-mark-light.webp', w: 393, h: 240 },
    word: { src: '/brand/creatnivo-wordmark-light.webp', w: 911, h: 144 },
  },
};

const sizes = {
  // The mark leads; the wordmark sits at ~55% of its height, as in the stacked logo's proportions.
  header: { mark: 'h-[30px] sm:h-[34px]', word: 'h-[16px] sm:h-[18px]', gap: 'gap-2.5' },
  footer: { mark: 'h-14 sm:h-[4.5rem]', word: 'h-8 sm:h-10', gap: 'gap-4 sm:gap-5' },
};

/** The CreatNivo mark and wordmark set side by side (the horizontal lockup). */
export default function Logo({ tone = 'dark', size = 'header', className = '' }: LogoProps) {
  const f = files[tone];
  const s = sizes[size];
  return (
    <span className={`inline-flex items-center ${s.gap} ${className}`}>
      <img src={f.mark.src} width={f.mark.w} height={f.mark.h} alt="" className={`${s.mark} w-auto`} />
      <img src={f.word.src} width={f.word.w} height={f.word.h} alt="CreatNivo" className={`${s.word} w-auto`} />
    </span>
  );
}
