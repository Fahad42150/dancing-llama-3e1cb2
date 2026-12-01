import { useState } from 'react';

const VIDEO_ID = 'V-oqL-_U0lo';

export default function FjxStudioVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <section
      id="fjx-studio-video"
      aria-labelledby="fjx-studio-video-title"
      className="bg-charcoal-50 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-6 text-center">
        <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.16em] text-parrot-700">
          FJX Studio
        </p>
        <h2
          id="fjx-studio-video-title"
          className="font-display text-3xl font-extrabold tracking-tight text-charcoal-900 sm:text-4xl"
        >
          See FJX Studio in Action
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-charcoal-500 sm:text-lg">
          Watch our video to learn more about FJX Studio and the support we provide.
        </p>

        <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-2xl bg-charcoal-900 shadow-card">
          {playing ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&mute=1&enablejsapi=1`}
              title="FJX Studio video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <button
              type="button"
              data-fjx-video-id={VIDEO_ID}
              onClick={() => setPlaying(true)}
              aria-label="Play FJX Studio video"
              className="group absolute inset-0 flex h-full w-full items-center justify-center bg-charcoal-900"
            >
              <img
                src={`https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`}
                alt="FJX Studio video preview"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                loading="lazy"
                decoding="async"
              />
              <span className="absolute inset-0 bg-charcoal-900/20 transition-colors group-hover:bg-charcoal-900/35" />
              <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-red-600 shadow-xl transition-transform group-hover:scale-110" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-white">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
