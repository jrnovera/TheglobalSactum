import { Link } from 'react-router-dom'

const discoverCards = [
  {
    title: 'Retreat Venues',
    description: 'Handpicked retreat houses designed for deep restoration and transformational gatherings.',
    image:
      'https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/5419bb56-2686-4b0e-b3b2-454dbf6f292d.jpeg',
    href: '/retreat-venues',
  },
  {
    title: 'Wellness Venues',
    description: 'Soothing spa sanctuaries and thermal sanctuaries built for practiced rituals.',
    image:
      'https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/0d61f2e6-8786-4cbd-9fd4-b320fb1011f9.png',
    href: '/wellness-venues',
  },
  {
    title: 'Wellness Experiences',
    description: 'Curated journeys with facilitators, breathwork, and healing programs.',
    image:
      'https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/341c0dd0-2546-48dc-9aca-b16948e57ab8.png',
    href: '/contact',
  },
  {
    title: 'The Wellness Edit',
    description: 'Insights, stories, and editorials from the worlds we travel through.',
    image:
      'https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/d0b503e0-16e8-4e19-8d62-825dcdd2312d.jpeg',
    href: '/contact',
  },
]

export default function DiscoverWays() {
  return (
    <section className="bg-warm-gray" style={{ paddingTop: '64px', paddingBottom: '80px' }}>
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 space-y-6">
        <div className="text-center">
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '12px',
              letterSpacing: '0.5em',
              textTransform: 'uppercase',
              marginBottom: '8px',
              color: '#616161',
            }}
          >
            Find Your Path
          </p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '2.75rem',
              fontWeight: 400,
              lineHeight: '1.3',
              color: '#2f2f2f',
              marginBottom: '12px',
            }}
          >
            Four Ways to Discover
          </h2>
          <p
            className="max-w-3xl mx-auto text-muted"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1rem', lineHeight: '1.7' }}
          >
            From thermal springs to forest sanctuaries, curated venues shape restorative journeys that hold intention
            at their foundations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {discoverCards.map((card) => (
            <div
              key={card.title}
              className="bg-white border border-[#dfdbd2] shadow-sm flex flex-col"
              style={{ minHeight: '440px' }}
            >
              <div className="relative overflow-hidden" style={{ paddingTop: '75%' }}>
                <img
                  src={card.image}
                  alt={card.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '1.85rem',
                      marginBottom: '6px',
                      color: '#2f2f2f',
                    }}
                  >
                    {card.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '0.95rem',
                      lineHeight: '1.7',
                      color: '#616161',
                    }}
                  >
                    {card.description}
                  </p>
                </div>
                <Link
                  to={card.href}
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '0.9rem',
                    letterSpacing: '0.25em',
                    textTransform: 'uppercase',
                    color: '#313131',
                  }}
                  className="mt-6 inline-flex items-center gap-2"
                >
                  Explore
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
