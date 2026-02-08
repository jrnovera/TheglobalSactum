import { Link } from 'react-router-dom';

const retreatTypes = [
  {
    title: 'Silent Retreats',
    description:
      'Step into stillness. These retreats strip away noise and distraction, offering days of guided silence, meditation, and contemplation in settings designed to hold sacred space.',
    image:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Yoga & Movement',
    description:
      'From Ashtanga to Kundalini, these retreats centre the body as a gateway to transformation. Expect world-class facilitators, open-air shalas, and programs that honour lineage.',
    image:
      'https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Plant Medicine Journeys',
    description:
      'Carefully vetted ceremonial spaces led by experienced facilitators. These retreats honour indigenous traditions while holding the highest standards of safety and integration.',
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Creative & Artistic',
    description:
      'Writing, painting, music, and movement converge in retreats designed to unlock creative flow. Intimate group sizes in inspiring environments that nurture artistic expression.',
    image:
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Detox & Fasting',
    description:
      'Clinically guided programs combining juice fasting, colon hydrotherapy, infrared therapy, and nutritional education in luxury wellness settings.',
    image:
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Couples & Relationships',
    description:
      'Deepen connection through guided workshops, breathwork, and shared rituals. These retreats create intentional space for partners to reconnect and grow together.',
    image:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80',
  },
];

const destinations = [
  { name: 'Bali, Indonesia', count: 14 },
  { name: 'Costa Rica', count: 9 },
  { name: 'Thailand', count: 11 },
  { name: 'Portugal', count: 7 },
  { name: 'Japan', count: 5 },
  { name: 'Australia', count: 8 },
  { name: 'Mexico', count: 6 },
  { name: 'Sri Lanka', count: 4 },
];

const testimonials = [
  {
    quote:
      'The Global Sanctum connected me with a retreat that fundamentally changed how I approach my practice. The venue was beyond anything I could have found on my own.',
    author: 'Sarah M.',
    role: 'Yoga Facilitator',
  },
  {
    quote:
      'Every detail was considered — from the architecture to the programming. This platform understands what transformational space truly means.',
    author: 'James L.',
    role: 'Breathwork Practitioner',
  },
  {
    quote:
      'I\'ve hosted retreats across four continents, and the venues curated here are consistently the most intentional spaces I\'ve encountered.',
    author: 'Elena R.',
    role: 'Retreat Leader',
  },
];

export default function DiscoverRetreats() {
  return (
    <>
      {/* Hero */}
      <header
        className="relative w-full flex items-center justify-center text-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=2000&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          paddingTop: '160px',
          paddingBottom: '160px',
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative max-w-[800px] mx-auto px-4 sm:px-6">
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '11px',
              letterSpacing: '0.8em',
              textTransform: 'uppercase',
              color: '#e8e4dd',
              marginBottom: '16px',
            }}
          >
            Your Journey Begins Here
          </p>
          <h1
            style={{
              fontFamily: "'Prata', serif",
              fontSize: '3.5rem',
              fontWeight: 400,
              color: '#f7f5f1',
              lineHeight: '1.2',
              marginBottom: '16px',
            }}
          >
            Discover Retreats
          </h1>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.15rem',
              color: '#e8e4dd',
              lineHeight: '1.7',
              maxWidth: '600px',
              margin: '0 auto',
            }}
          >
            Explore transformative retreat experiences across the globe — from silent meditation
            sanctuaries to immersive wellness journeys in nature's most extraordinary settings.
          </p>
        </div>
      </header>

      {/* Intro */}
      <section className="bg-warm-gray" style={{ paddingTop: '72px', paddingBottom: '72px' }}>
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: '11px',
                  letterSpacing: '0.8em',
                  textTransform: 'uppercase',
                  color: '#7d7364',
                  marginBottom: '8px',
                }}
              >
                Why Retreat
              </p>
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '2.75rem',
                  fontWeight: 400,
                  lineHeight: '1.3',
                  color: '#2f2f2f',
                  marginBottom: '20px',
                }}
              >
                The Art of Intentional Withdrawal
              </h2>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1.05rem',
                  lineHeight: '1.8',
                  color: '#4c4c4c',
                  marginBottom: '16px',
                }}
              >
                A retreat is not an escape — it is a return. A return to the body, to breath, to the
                rhythms that modern life has obscured. The spaces we curate are chosen not for luxury
                alone, but for their capacity to hold transformation.
              </p>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1.05rem',
                  lineHeight: '1.8',
                  color: '#4c4c4c',
                }}
              >
                Every venue in our collection has been personally visited and assessed for its
                therapeutic integrity, environmental harmony, and ability to support deep inner work.
              </p>
            </div>
            <div className="overflow-hidden shadow-md">
              <img
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
                alt="Retreat landscape"
                className="w-full h-[420px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Retreat Types Grid */}
      <section className="bg-cream" style={{ paddingTop: '72px', paddingBottom: '72px' }}>
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
          <div className="text-center" style={{ marginBottom: '48px' }}>
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '11px',
                letterSpacing: '0.8em',
                textTransform: 'uppercase',
                color: '#7d7364',
                marginBottom: '8px',
              }}
            >
              Find Your Practice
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
              Explore by Retreat Type
            </h2>
            <p
              className="max-w-2xl mx-auto"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '1rem',
                lineHeight: '1.7',
                color: '#5c5c5c',
              }}
            >
              Whether you seek stillness, movement, ceremony, or creative expression — discover
              retreats aligned with your path.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {retreatTypes.map((type) => (
              <article
                key={type.title}
                className="bg-white border border-[#dfdbd2] shadow-sm group cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="relative h-[220px] overflow-hidden">
                  <img
                    src={type.image}
                    alt={type.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '1.6rem',
                      color: '#2d2d2d',
                      marginBottom: '8px',
                    }}
                  >
                    {type.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '0.9rem',
                      lineHeight: '1.65',
                      color: '#5c5c5c',
                    }}
                  >
                    {type.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="bg-warm-gray" style={{ paddingTop: '72px', paddingBottom: '72px' }}>
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
          <div className="text-center" style={{ marginBottom: '48px' }}>
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '11px',
                letterSpacing: '0.8em',
                textTransform: 'uppercase',
                color: '#7d7364',
                marginBottom: '8px',
              }}
            >
              Where Will You Go
            </p>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '2.75rem',
                fontWeight: 400,
                lineHeight: '1.3',
                color: '#2f2f2f',
              }}
            >
              Popular Destinations
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {destinations.map((dest) => (
              <div
                key={dest.name}
                className="bg-white border border-[#dfdbd2] p-6 text-center hover:shadow-md transition-shadow cursor-pointer"
              >
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '1.35rem',
                    color: '#2d2d2d',
                    marginBottom: '4px',
                  }}
                >
                  {dest.name}
                </h3>
                <p
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '0.7rem',
                    letterSpacing: '0.3em',
                    textTransform: 'uppercase',
                    color: '#7d7364',
                  }}
                >
                  {dest.count} Venues
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-cream" style={{ paddingTop: '72px', paddingBottom: '72px' }}>
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
          <div className="text-center" style={{ marginBottom: '48px' }}>
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '11px',
                letterSpacing: '0.8em',
                textTransform: 'uppercase',
                color: '#7d7364',
                marginBottom: '8px',
              }}
            >
              Words From Our Community
            </p>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '2.75rem',
                fontWeight: 400,
                lineHeight: '1.3',
                color: '#2f2f2f',
              }}
            >
              What Retreat Leaders Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.author}
                className="bg-white border border-[#dfdbd2] p-8 shadow-sm"
              >
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '1.05rem',
                    lineHeight: '1.75',
                    color: '#4c4c4c',
                    fontStyle: 'italic',
                    marginBottom: '20px',
                  }}
                >
                  "{t.quote}"
                </p>
                <div>
                  <p
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '1.1rem',
                      color: '#2d2d2d',
                      fontWeight: 500,
                    }}
                  >
                    {t.author}
                  </p>
                  <p
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: '0.7rem',
                      letterSpacing: '0.3em',
                      textTransform: 'uppercase',
                      color: '#7d7364',
                    }}
                  >
                    {t.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section
        className="relative text-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=2000&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          paddingTop: '100px',
          paddingBottom: '100px',
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative max-w-[700px] mx-auto px-4 sm:px-6">
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '2.75rem',
              fontWeight: 400,
              color: '#f7f5f1',
              lineHeight: '1.3',
              marginBottom: '16px',
            }}
          >
            Ready to Begin Your Journey?
          </h2>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.05rem',
              color: '#e8e4dd',
              lineHeight: '1.7',
              marginBottom: '32px',
            }}
          >
            Our concierge team is here to help you find the perfect retreat — tailored to your
            practice, your vision, and your timeline.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="bg-white text-dark px-8 py-3 text-xs uppercase tracking-[0.4em] hover:bg-warm-gray transition-colors"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Contact Concierge
            </Link>
            <Link
              to="/retreat-venues"
              className="border border-white text-white px-8 py-3 text-xs uppercase tracking-[0.4em] hover:bg-white/10 transition-colors"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Browse Venues
            </Link>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="bg-warm-gray" style={{ paddingTop: '64px', paddingBottom: '64px' }}>
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 text-center">
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.5rem',
              fontStyle: 'italic',
              lineHeight: '1.7',
              color: '#2f2f2f',
              marginBottom: '16px',
            }}
          >
            "Let yourself be silently drawn by the strange pull of what you really love. It will not
            lead you astray."
          </p>
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '0.75rem',
              letterSpacing: '0.4em',
              textTransform: 'uppercase',
              color: '#7d7364',
            }}
          >
            — Rumi
          </p>
        </div>
      </section>
    </>
  );
}
