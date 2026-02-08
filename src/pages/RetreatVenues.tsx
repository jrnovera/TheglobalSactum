const retreatVenueCards = [
  {
    name: 'Alpine Wellness Clinic [Test]',
    tag: 'Switzerland',
    type: 'Retreat Centre',
    location: 'Grindelwald',
    description:
      'Set against pristine mountain air and thermal healing. Clinic is spring-fed natural wellness clinic offering altitude therapy, cryotherapy, and holistic European treatments.',
    idealFor: 'Wellness Retreats, Detox & Cleansing',
    capacity: '40',
    pricingFrom: '$$',
    image:
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80',
    enquiry: true,
  },
  {
    name: 'Serenity Springs Retreat [Test]',
    tag: 'Australia',
    type: 'Day Lodge',
    location: 'Byron Bay',
    description:
      'Harness the arts of traditional immersion in the Byron Bay Hinterland, where warm stone, river mineral spring-fed pools, and lush tropical gardens invite rest & deep rest.',
    idealFor: 'Yoga, Meditation, Wellness & Healing',
    capacity: '30',
    pricingFrom: '$$',
    image:
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80',
    enquiry: true,
  },
  {
    name: 'Sacred Valley Retreat [Test]',
    tag: 'Peru',
    type: 'Day Lodge',
    location: 'Cusco',
    description:
      'High in Peru\'s Sacred Valley, where the mountains hold ancient ceremonies, plant medicine, and spiritual practice anchored in partnership with local communities.',
    idealFor: 'Yoga & Shamanic, Meditation, Detox & Cleansing',
    capacity: '25',
    pricingFrom: '$$',
    image:
      'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=80',
    enquiry: true,
  },
  {
    name: 'Coral Coast Eco Lodge [Test]',
    tag: 'Maldives',
    type: 'Retreat Centre',
    location: 'Coral Bay',
    description:
      'Where the reef meets warm waters. An off-grid eco luxury sanctuary on the edge of tropical, powered by sun and surrounded by sea. Overflowing with light, air, and deep, deep rest.',
    idealFor: 'Yoga, Wellness & Healing, Nature Immersion & Forest Bathing',
    capacity: '20',
    pricingFrom: '$$',
    image:
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80',
    enquiry: true,
  },
  {
    name: 'Mountain Temple Sanctuary [Test]',
    tag: 'Japan',
    type: 'Retreat Centre',
    location: 'Kyoto',
    description:
      'A traditional mountain sanctuary where silence becomes sacred. Rooted in classical Buddhist meditation, this is a place and destination built for deep contemplation and renewal.',
    idealFor: 'Silent Retreats & Meditation, Urban Retreats, Meditation',
    capacity: '15',
    pricingFrom: '$$$',
    image:
      'https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&w=1200&q=80',
    enquiry: true,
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

      {/* Venue Cards Grid */}
      <section className="bg-cream" style={{ paddingTop: '64px', paddingBottom: '64px' }}>
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 space-y-6">
          {/* Search Bar */}
          <div className="bg-white border border-[#e3dfd7] p-4 shadow-sm flex items-center gap-4">
            <input
              type="search"
              placeholder="Search"
              className="flex-1 bg-transparent text-sm text-dark placeholder:text-muted outline-none"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            />
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {retreatVenueCards.map((venue) => (
              <article
                key={venue.name}
                className="bg-white border border-[#dfdbd2] shadow-sm flex flex-col hover:shadow-md transition-shadow"
              >
                {/* Image */}
                <div className="relative h-[200px] overflow-hidden">
                  <img
                    src={venue.image}
                    alt={venue.name}
                    className="w-full h-full object-cover"
                  />
                  <span
                    className="absolute top-3 left-3 px-3 py-1 text-white text-[0.6rem] uppercase tracking-[0.3em]"
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      backgroundColor: 'rgba(0,0,0,0.6)',
                    }}
                  >
                    {venue.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 p-5 flex flex-col gap-3">
                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '1.4rem',
                      color: '#2d2d2d',
                    }}
                  >
                    {venue.name}
                  </h3>

                  <div className="flex items-center gap-3">
                    <span
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: '0.85rem',
                        color: '#5c5c5c',
                      }}
                    >
                      {venue.type}
                    </span>
                    <span className="text-[#ccc]">|</span>
                    <span
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: '0.85rem',
                        color: '#5c5c5c',
                      }}
                    >
                      {venue.location}
                    </span>
                  </div>

                  <p
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '0.85rem',
                      lineHeight: '1.6',
                      color: '#5c5c5c',
                    }}
                  >
                    {venue.description}
                  </p>

                  <div>
                    <p
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontSize: '0.65rem',
                        letterSpacing: '0.3em',
                        textTransform: 'uppercase',
                        color: '#7d7364',
                        marginBottom: '2px',
                      }}
                    >
                      Ideal For
                    </p>
                    <p
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: '0.8rem',
                        color: '#5c5c5c',
                      }}
                    >
                      {venue.idealFor}
                    </p>
                  </div>

                  <div>
                    <p
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontSize: '0.65rem',
                        letterSpacing: '0.3em',
                        textTransform: 'uppercase',
                        color: '#7d7364',
                        marginBottom: '2px',
                      }}
                    >
                      Capacity
                    </p>
                    <p
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: '0.8rem',
                        color: '#5c5c5c',
                      }}
                    >
                      {venue.capacity}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          fontSize: '0.65rem',
                          letterSpacing: '0.3em',
                          textTransform: 'uppercase',
                          color: '#7d7364',
                          marginBottom: '2px',
                        }}
                      >
                        Pricing From
                      </p>
                      <p
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontSize: '0.8rem',
                          color: '#5c5c5c',
                        }}
                      >
                        {venue.pricingFrom}
                      </p>
                    </div>
                  </div>

                  <p
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: '0.6rem',
                      color: '#9a9590',
                      fontStyle: 'italic',
                    }}
                  >
                    Enquiry Price / Quotes Available
                  </p>

                  <button
                    className="mt-auto w-full bg-dark text-cream py-2 text-xs uppercase tracking-[0.4em]"
                    style={{ fontFamily: "'Cormorant Garamond', serif", borderRadius: 0 }}
                  >
                    Explore Venue
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
