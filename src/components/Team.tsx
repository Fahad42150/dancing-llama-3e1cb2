import { BriefcaseBusiness, Globe2, UserRound } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const teamMembers = [
  {
    name: 'Fahad',
    role: 'Owner',
    description:
      'Fahad leads FJX Studio's remote operations, guiding its day-to-day direction and commitment to dependable eCommerce store support. He works to build practical solutions, strong client relationships and a consistently high standard of service for clients across the USA and Canada.',
    image: '/fahad-team-portrait.webp',
  },
  {
    name: 'Jill Miles',
    role: 'USA Consultant',
    description:
      'Jill Miles supports FJX Studio as a USA-based consultant, bringing local market perspective and professional guidance to client communication and project coordination.',
    image: '/jill-miles-portrait.webp',
  },
];

export default function Team() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="team" className="bg-parrot-50/60 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div
          ref={ref}
          className={`reveal mx-auto mb-14 max-w-2xl text-center ${isVisible ? 'is-visible' : ''}`}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-parrot-700 shadow-soft">
            <BriefcaseBusiness size={16} />
            Meet the People Behind FJX
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-charcoal-900 sm:text-4xl">
            Our Team
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-charcoal-500">
            A dedicated team focused on practical eCommerce support, clear communication and lasting client relationships.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-7 md:grid-cols-2">
          {teamMembers.map((member, index) => (
            <article
              key={member.name}
              className="group overflow-hidden rounded-3xl border border-charcoal-100 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-parrot-200 hover:shadow-card sm:p-8"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="mb-7 flex h-64 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#f8fbf5] via-[#eef8e9] to-[#e3f2dc]">
                {member.image ? (
                  <img
                    src={member.image}
                    onError={(event) => {
                      const image = event.currentTarget;
                      image.onerror = null;
                      const initials = member.name === 'Jill Miles' ? 'JM' : 'F';
                      const avatar = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f3f8ed"/><stop offset="1" stop-color="#dcebd2"/></linearGradient></defs><rect width="600" height="600" rx="48" fill="url(#bg)"/><circle cx="300" cy="220" r="105" fill="#b7c9aa"/><path d="M105 570c18-125 91-195 195-195s177 70 195 195" fill="#8ba77b"/><text x="300" y="530" text-anchor="middle" font-family="Arial,sans-serif" font-size="52" font-weight="700" fill="#fff">${initials}</text></svg>`;
                      image.src = `data:image/svg+xml,${encodeURIComponent(avatar)}`;
                    }}
                    alt={`${member.name}, ${member.role} at FJX Studio`}
                    className={`h-full w-full ${index === 0 ? "object-contain object-bottom" : "object-cover object-center"} brightness-110 contrast-105 saturate-110 transition-transform duration-500 group-hover:scale-[1.03]`}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border border-parrot-200 bg-white text-parrot-600 shadow-soft">
                    <UserRound size={54} strokeWidth={1.5} />
                  </div>
                )}
              </div>

              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-parrot-50 px-3 py-1.5 text-xs font-semibold text-parrot-700">
                {index === 0 ? <BriefcaseBusiness size={14} /> : <Globe2 size={14} />}
                {member.role}
              </div>
              <h3 className="font-display text-2xl font-bold text-charcoal-900">
                {member.name}
              </h3>
              <p className="mt-3 text-sm leading-7 text-charcoal-500">
                {member.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
