import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

const sampleVenues = [
  {
    id: 1,
    name: 'Thermal Springs Retreat',
    location: 'Iceland',
    type: 'Wellness Spa',
    description: 'A geothermal wellness destination where volcanic springs meet Nordic design, offering hydrotherapy and silence in equal measure.',
    rating: 5,
    image: 'https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/5419bb56-2686-4b0e-b3b2-454dbf6f292d.jpeg',
  },
  {
    id: 2,
    name: 'Forest Canopy Wellness',
    location: 'Costa Rica',
    type: 'Eco Wellness',
    description: 'Suspended among ancient trees, this canopy wellness center integrates forest bathing, breathwork, and plant medicine traditions.',
    rating: 5,
    image: 'https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/0d61f2e6-8786-4cbd-9fd4-b320fb1011f9.png',
  },
  {
    id: 3,
    name: 'Mediterranean Healing Villa',
    location: 'Greece',
    type: 'Boutique Wellness',
    description: 'A whitewashed villa overlooking the Aegean Sea, blending ancient Greek healing traditions with contemporary wellness practices.',
    rating: 4,
    image: 'https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/d0b503e0-16e8-4e19-8d62-825dcdd2312d.jpeg',
  },
  {
    id: 4,
    name: 'Desert Oasis Sanctuary',
    location: 'Morocco',
    type: 'Wellness Resort',
    description: 'A serene desert oasis where traditional hammam rituals meet modern holistic therapies, surrounded by date palms and starlit skies.',
    rating: 5,
    image: 'https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/341c0dd0-2546-48dc-9aca-b16948e57ab8.png',
  },
];

export default function WellnessVenues() {
  return (
    <>
      {/* Hero Section with background image */}
      <header
        className="relative w-full flex items-center justify-center text-center"
        style={{
          backgroundImage: 'url(https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/ccff102f-0adb-4ecb-94b9-555a8682f19c.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          paddingTop: '120px',
          paddingBottom: '120px',
        }}
      >
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
          <h1
            style={{
              fontFamily: "'Prata', serif",
              fontSize: '3rem',
              fontWeight: 500,
              color: '#f7f5f1',
              lineHeight: '1.5',
              paddingBottom: '8px',
            }}
          >
            Wellness Venues
          </h1>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1rem',
              fontWeight: 400,
              color: '#f7f5f1',
              letterSpacing: '0.1em',
              lineHeight: '1.8',
              paddingBottom: '16px',
            }}
          >
            Exceptional wellness destinations for restoration and renewal.
          </p>
        </div>
      </header>

      {/* Feature Section - Discover Your Wellness Sanctuary */}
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
                Discover Your Wellness Sanctuary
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
                Beyond traditional retreat centers, the wellness world holds extraordinary spaces designed purely for restoration. These are venues where architecture serves healing — thermal sanctuaries, forest therapy centers, coastal wellness houses, and mountain hideaways that exist at the intersection of nature and intentional design.
                {'\n\n'}
                Each venue in our wellness collection has been selected for its commitment to authentic practice, environmental harmony, and the kind of atmosphere that allows deep restoration to unfold naturally. Explore the collection below to find your sanctuary.
              </p>
            </div>

            {/* Image Side */}
            <div>
              <img
                src="https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/f9615e6e-2cef-49dc-9ff9-790ab63c61b4.png"
                alt="Discover your wellness sanctuary"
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

      {/* CTA Section */}
      <section
        className="bg-warm-gray text-center"
        style={{ paddingTop: '64px', paddingBottom: '64px' }}
      >
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
          <h2
            className="text-dark"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1rem',
              fontWeight: 400,
              lineHeight: '1.5',
              paddingBottom: '12px',
            }}
          >
            Can't find what you're looking for?
          </h2>
          <p
            className="text-dark"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '2rem',
              fontWeight: 500,
              lineHeight: '1.3',
              paddingBottom: '20px',
            }}
          >
            Let our concierge team find the right venue for your experience.
          </p>
          <Link
            to="/contact"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1rem',
              fontWeight: 400,
              backgroundColor: '#313131',
              color: '#ffffff',
              padding: '8px 24px',
              display: 'inline-block',
              borderRadius: '0',
            }}
            className="hover:bg-dark-alt transition-colors"
          >
            Try it now
          </Link>
        </div>
      </section>
    </>
  );
}
