const featuredVenues = [
  { title: 'Spa & Sport at Swissotel Sydney', tag: 'Sydney', location: 'Swissotel Sydney, Australia' },
  { title: 'Illuminar Nosara Retreat Venue', tag: 'Costa Rica', location: 'Nosara, Costa Rica' },
  { title: 'Wild Orange', tag: 'Perth', location: 'Perth, Australia' },
  { title: 'Rasana Retreat', tag: 'Ubud', location: 'Ubud, Indonesia' },
  { title: 'The Sanctuary Australia', tag: 'Byron Bay', location: 'Byron Bay, Australia' },
  { title: 'Holiday Hill', tag: 'Kanazawa', location: 'Kanazawa, Japan' },
  { title: 'Athena Lodge', tag: 'Kata', location: 'Kata, Thailand' },
  { title: 'Ungasan', tag: 'Bali', location: 'Ubud, Indonesia' },
  { title: 'Elysian Coast House', tag: 'Menumor', location: 'Menumor, Portugal' },
]

export default function FeaturedVenues() {
  return (
    <section className="bg-cream" style={{ paddingTop: '72px', paddingBottom: '72px' }}>
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="max-w-2xl space-y-4">
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '11px',
                letterSpacing: '0.8em',
                textTransform: 'uppercase',
                color: '#7d7364',
                marginBottom: '0',
              }}
            >
              Featured Sanctuaries
            </p>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '3rem',
                fontWeight: 400,
                lineHeight: '1.3',
                color: '#2f2f2f',
              }}
            >
              Our Collection of Featured Venues
            </h2>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '1rem',
                lineHeight: '1.7',
                color: '#4c4c4c',
              }}
            >
              From signature retreats in the Costa Rican jungle to serene wellness sanctuaries in Australia, discover spaces curated with intention.
            </p>
            <button
              className="mt-2 text-xs uppercase tracking-[0.4em] text-dark"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              View All Venues →
            </button>
          </div>
          <div className="w-full lg:w-[320px]">
            <div className="aspect-16/10 rounded-sm overflow-hidden shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
                alt="Featured venue"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            className="bg-dark text-cream px-6 py-2 text-xs uppercase tracking-[0.4em]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            View All Venues
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredVenues.map((venue) => (
            <article key={venue.title} className="bg-white border border-[#dfdbd2] shadow-sm flex flex-col">
              <div className="relative h-[190px] bg-[#f0ede8]">
                <span className="absolute bottom-2 left-2 px-3 py-1 text-[0.65rem] uppercase tracking-[0.35em] text-muted">
                  {venue.tag}
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '1.5rem',
                      color: '#2d2d2d',
                      marginBottom: '6px',
                    }}
                  >
                    {venue.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '0.9rem',
                      color: '#5c5c5c',
                    }}
                  >
                    {venue.location}
                  </p>
                </div>
                <button
                  className="mt-4 bg-dark text-cream px-4 py-2 text-xs uppercase tracking-[0.4em]"
                  style={{ fontFamily: "'Cormorant Garamond', serif", borderRadius: 0 }}
                >
                  Explore Venue
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center">
          <button
            className="mt-4 border border-dark px-6 py-3 text-xs uppercase tracking-[0.4em]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Load More
          </button>
        </div>
      </div>
    </section>
  )
}
