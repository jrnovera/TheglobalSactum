const categories = [
  {
    title: 'By Modality',
    description: 'Yoga, breathwork, plant medicine, sonic work, sound healing, permaculture and more.',
    icon: (
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18 6C13.0294 6 9 10.0294 9 15C9 19.9706 13.0294 24 18 24C22.9706 24 27 19.9706 27 15C27 10.0294 22.9706 6 18 6Z"
          stroke="#2f2f2f"
          strokeWidth="1.6"
        />
        <path d="M18 24V30" stroke="#2f2f2f" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'By Location',
    description: 'Coastal sanctuaries, mountain temples, thermal springs, tropical hideaways.',
    icon: (
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="18" cy="14" r="5" stroke="#2f2f2f" strokeWidth="1.6" />
        <path d="M18 19V26" stroke="#2f2f2f" strokeWidth="1.6" strokeLinecap="round" />
        <path
          d="M9.5 30C12.5 24.5 14.5 21 18 21C21.5 21 23.5 24.5 26.5 30"
          stroke="#2f2f2f"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: 'By Wellness Type',
    description: 'Ayurveda, traditional Chinese medicine, thermal hydrotherapy, cryotherapy.',
    icon: (
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M9 24C9 19.5817 12.5817 16 17 16H19C23.4183 16 27 19.5817 27 24V24H9Z"
          stroke="#2f2f2f"
          strokeWidth="1.6"
        />
        <path d="M17 8C17 10.2091 15.2091 12 13 12C9.68629 12 7 14.6863 7 18" stroke="#2f2f2f" strokeWidth="1.6" />
        <path d="M26 8C26 10.2091 24.2091 12 22 12C18.6863 12 16 14.6863 16 18" stroke="#2f2f2f" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    title: 'By Architecture',
    description: 'Eco lodges, ryokans, purpose-built centres, and minimalist sanctuaries.',
    icon: (
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="6" y="10" width="24" height="18" stroke="#2f2f2f" strokeWidth="1.6" />
        <path d="M6 18H30" stroke="#2f2f2f" strokeWidth="1.6" />
        <path d="M12 10L18 4L24 10" stroke="#2f2f2f" strokeWidth="1.6" />
      </svg>
    ),
  },
]

export default function DiscoverySurface() {
  return (
    <section className="bg-cream" style={{ paddingTop: '72px', paddingBottom: '72px' }}>
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="lg:w-1/2">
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
              Discover Intentionally
            </p>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '3rem',
                fontWeight: 400,
                lineHeight: '1.3',
                color: '#2f2f2f',
                marginBottom: '24px',
              }}
            >
              Search Beyond The Surface
            </h2>
            <div className="aspect-4/3 rounded-sm overflow-hidden shadow-sm">
              <img
                src="https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/bc998a98-4dda-4374-a44a-2c27047f08d9.png"
                alt="Search beyond the surface"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:w-1/2 grid grid-cols-1 gap-6">
            {categories.map((category) => (
              <div key={category.title} className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center">{category.icon}</div>
                <div>
                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '1.3rem',
                      marginBottom: '4px',
                      color: '#2d2d2d',
                    }}
                  >
                    {category.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '0.95rem',
                      lineHeight: '1.6',
                      color: '#5c5c5c',
                    }}
                  >
                    {category.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
