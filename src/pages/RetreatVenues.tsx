import { Star } from 'lucide-react';

const sampleVenues = [
  {
    id: 1,
    name: 'Sanctuary at Koh Samui',
    location: 'Thailand',
    type: 'Retreat Center',
    description: 'A clifftop wellness sanctuary overlooking the Gulf of Thailand, designed for deep restoration and contemplative practice.',
    rating: 5,
    image: 'https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/5419bb56-2686-4b0e-b3b2-454dbf6f292d.jpeg',
  },
  {
    id: 2,
    name: 'Mountain Temple Retreat',
    location: 'Japan',
    type: 'Wellness Sanctuary',
    description: 'Nestled in the Japanese Alps, this ancient temple offers traditional healing practices in a setting of extraordinary natural beauty.',
    rating: 5,
    image: 'https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/0d61f2e6-8786-4cbd-9fd4-b320fb1011f9.png',
  },
  {
    id: 3,
    name: 'Jungle Wellness Estate',
    location: 'Bali, Indonesia',
    type: 'Retreat Center',
    description: 'A lush jungle estate where Balinese healing traditions meet modern wellness architecture, surrounded by rice terraces and sacred rivers.',
    rating: 4,
    image: 'https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/d0b503e0-16e8-4e19-8d62-825dcdd2312d.jpeg',
  },
  {
    id: 4,
    name: 'Coastal Healing House',
    location: 'Portugal',
    type: 'Wellness Sanctuary',
    description: 'A minimalist coastal retreat where the Atlantic meets ancient stone, offering space for silence, surf, and soul work.',
    rating: 5,
    image: 'https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/341c0dd0-2546-48dc-9aca-b16948e57ab8.png',
  },
];

export default function RetreatVenues() {
  return (
    <>
      {/* Hero Section with background image */}
      <header
        className="relative w-full flex items-center justify-center text-center"
        style={{
          backgroundImage: 'url(https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/49946e48-8b6d-4b41-b75c-7a53bee22050.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          paddingTop: '140px',
          paddingBottom: '160px',
        }}
      >
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
          <h1
            style={{
              fontFamily: "'Prata', serif",
              fontSize: '3.25rem',
              fontWeight: 500,
              color: '#f7f5f1',
              lineHeight: '1.2',
              paddingBottom: '8px',
            }}
          >
            Retreat Venues
          </h1>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1rem',
              fontWeight: 400,
              color: '#f7f5f1',
              letterSpacing: '0.15em',
              lineHeight: '1.5',
              paddingBottom: '16px',
            }}
          >
            Curated sanctuaries designed for transformation and deep practice.
          </p>
        </div>
      </header>

      {/* Feature Section - Discover Your Sanctuary */}
      <section
        className="bg-warm-gray"
        style={{ paddingTop: '64px', paddingBottom: '64px' }}
      >
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Text Side */}
            <div>
              <h2
                className="text-dark"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '2rem',
                  fontWeight: 500,
                  letterSpacing: '0.05em',
                  lineHeight: '1.5',
                  paddingBottom: '12px',
                }}
              >
                Discover Your Sanctuary
              </h2>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1rem',
                  fontWeight: 300,
                  color: '#313131',
                  letterSpacing: '0.05em',
                  lineHeight: '1.8',
                  paddingBottom: '12px',
                }}
              >
                These are spaces built for transformation—venues where environment serves practice and architecture supports the inner journey. From Japanese mountain sanctuaries to Balinese jungle retreats, each location has been personally vetted for therapeutic integrity, authentic programming, and capacity to hold profound work.
                {'\n\n'}
                Whether you're seeking an intimate wellness sanctuary or a dedicated retreat center, you'll find venues across the globe designed to serve deep practice. Search below to discover spaces that align with your vision and support the transformational work you facilitate.
              </p>
            </div>

            {/* Image Side */}
            <div>
              <img
                src="https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/f9615e6e-2cef-49dc-9ff9-790ab63c61b4.png"
                alt="Discover your sanctuary"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Venue Cards List */}
      <section
        className="bg-cream"
        style={{ paddingTop: '64px', paddingBottom: '64px' }}
      >
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col gap-6">
            {sampleVenues.map((venue) => (
              <div
                key={venue.id}
                className="grid grid-cols-1 md:grid-cols-[320px_1fr] bg-white overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                style={{ borderRadius: '0' }}
              >
                {/* Card Image */}
                <div className="overflow-hidden" style={{ height: '240px' }}>
                  <img
                    src={venue.image}
                    alt={venue.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Card Content */}
                <div style={{ padding: '24px 28px' }}>
                  <h3
                    className="text-dark"
                    style={{
                      fontFamily: "'Prata', serif",
                      fontSize: '1.25rem',
                      fontWeight: 500,
                      lineHeight: '1.4',
                      paddingBottom: '8px',
                    }}
                  >
                    {venue.name}
                  </h3>

                  {/* Rating */}
                  <div className="flex items-center gap-1" style={{ paddingBottom: '8px' }}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        fill={i < venue.rating ? '#F4BC4E' : '#ccc'}
                        stroke="none"
                      />
                    ))}
                  </div>

                  <p
                    className="text-muted"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '15px',
                      fontWeight: 400,
                      lineHeight: '1.6',
                      paddingBottom: '12px',
                    }}
                  >
                    {venue.description}
                  </p>

                  <div className="flex items-center gap-4">
                    <span
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: '13px',
                        color: '#616161',
                        fontWeight: 400,
                      }}
                    >
                      {venue.location}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: '13px',
                        color: '#616161',
                        fontWeight: 400,
                      }}
                    >
                      {venue.type}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
