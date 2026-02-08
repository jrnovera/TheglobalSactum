import { Link } from 'react-router-dom'

const venues = [
  {
    name: 'Spa & Sport at Swissotel Sydney',
    location: 'Sydney, Australia',
    region: 'Australia',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Illuminar Nosara Retreat Venue',
    location: 'Nosara, Costa Rica',
    region: 'Costa Rica',
    image:
      'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Wild Orange',
    location: 'Perth, Australia',
    region: 'Australia',
    image:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Finca Carlson',
    location: 'Tulum, Mexico',
    region: 'Mexico',
    image:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80',
  },
]

export default function PremiumCollection() {
  return (
    <section className="bg-cream" style={{ paddingTop: '72px', paddingBottom: '96px' }}>
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '11px',
                letterSpacing: '0.8em',
                textTransform: 'uppercase',
                color: '#7d7364',
                marginBottom: '4px',
              }}
            >
              Intentionally Curated
            </p>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '3rem',
                fontWeight: 400,
                lineHeight: '1.3',
                color: '#2f2f2f',
                marginBottom: '8px',
              }}
            >
              Our Premium Collection
            </h2>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '1rem',
                lineHeight: '1.7',
                color: '#4c4c4c',
              }}
            >
              The most exceptional wellness and retreat venues, offering unparalleled experiences in extraordinary settings.
            </p>
          </div>
          <Link
            to="/retreat-venues"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.4em] text-dark"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Explore Premium Venues
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="flex justify-end">
          <Link
            to="/retreat-venues"
            className="bg-dark text-cream px-6 py-2 text-xs uppercase tracking-[0.4em]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            View All Retreats
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {venues.map((venue) => (
            <article key={venue.name} className="bg-white border border-[#dfdbd2] shadow-sm">
              <div className="relative h-[240px] overflow-hidden">
                <img
                  src={venue.image}
                  alt={venue.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <span
                  className="absolute top-3 left-3 px-3 py-1 text-[0.65rem] uppercase tracking-[0.35em] text-white"
                  style={{ fontFamily: "'Montserrat', sans-serif", backgroundColor: 'rgba(0,0,0,0.6)' }}
                >
                  {venue.region}
                </span>
              </div>
              <div className="px-6 py-4 space-y-3">
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '1.7rem',
                    color: '#2d2d2d',
                  }}
                >
                  {venue.name}
                </h3>
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '0.95rem',
                    lineHeight: '1.6',
                    color: '#5c5c5c',
                  }}
                >
                  {venue.location}
                </p>
                <Link
                  to="/contact"
                  className="block bg-dark text-cream px-4 py-2 text-xs uppercase tracking-[0.4em]"
                  style={{ fontFamily: "'Cormorant Garamond', serif", textAlign: 'center' }}
                >
                  Explore Venue
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
