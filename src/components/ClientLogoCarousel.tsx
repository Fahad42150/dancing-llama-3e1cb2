const clientLogos = [
  { src: '/images/client-logos/6971452cbfff2456b5c4248e.webp', alt: 'Client partner logo' },
  { src: '/images/client-logos/854221473_39756464777285055_7813622393921323408_n.jfif', alt: 'Client partner logo' },
  { src: '/images/client-logos/header-logo.webp', alt: 'Client partner logo' },
  { src: '/images/client-logos/images (1).webp', alt: 'Client partner logo' },
  { src: '/images/client-logos/images.jfif', alt: 'Client partner logo' },
  { src: '/images/client-logos/images.webp', alt: 'Client partner logo' },
];

export default function ClientLogoCarousel() {
  return (
    <section aria-label="Our clients" className="overflow-hidden border-y border-charcoal-100 bg-white py-7 sm:py-9">
      <div className="mx-auto mb-5 max-w-7xl px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-charcoal-400">Trusted by our clients</p>
      </div>
      <div className="client-logo-marquee group">
        <div className="client-logo-track group-hover:[animation-play-state:paused]">
          {[...clientLogos, ...clientLogos].map((logo, index) => (
            <div
              className="flex h-20 w-44 shrink-0 items-center justify-center px-6 sm:h-24 sm:w-52"
              key={`${logo.src}-${index}`}
            >
              <img
                src={logo.src}
                alt={logo.alt}
                loading="lazy"
                decoding="async"
                className="max-h-16 max-w-full object-contain sm:max-h-[4.5rem]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
