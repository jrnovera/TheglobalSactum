import { Link } from 'react-router-dom'

const experiences = [
  {
    category: 'Hydrotherapy',
    title: 'Thermal Bathing Rituals',
    description: 'Ancient waters, volcanic springs, and the art of restoration through heat and cold.',
    image:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Nature Immersion',
    title: 'Forest Bathing & Shinrin-Yoku',
    description: 'The Japanese art of forest medicine and intentional connection with ancient woods.',
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Breathwork',
    title: 'Conscious Breathing Practices',
    description: 'Holotropic, Wim Hof, and pranayama traditions for deep transformation.',
    image:
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Sound Therapy',
    title: 'Vibrational Sound Journeys',
    description: 'Crystal bowls, gongs, and frequencies that recalibrate the nervous system.',
    image:
      'https://images.unsplash.com/photo-1458271345218-6dfbe4bfb344?auto=format&fit=crop&w=1200&q=80',
  },
]

export default function ExperiencesSection() {
  return (
    <section className="bg-cream" style={{ paddingTop: '72px', paddingBottom: '72px' }}>
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '11px',
                letterSpacing: '0.7em',
                textTransform: 'uppercase',
                color: '#7d7364',
                marginBottom: '4px',
              }}
            >
              The Year Ahead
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
              Defining Wellness Experiences For 2026
            </h2>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '1rem',
                lineHeight: '1.7',
                color: '#4c4c4c',
              }}
            >
              Explore rituals that reframe movement, breath, sound, and stillness for the year ahead.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.4em] text-dark"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Explore All Experiences
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="flex justify-end">
          <Link
            to="/discover-retreats"
            className="bg-dark text-cream px-6 py-2 text-xs tracking-[0.4em] uppercase"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            View All Retreats
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {experiences.map((item) => (
            <article key={item.title} className="bg-white border border-[#dfdbd2] shadow-sm">
              <div className="relative h-[260px] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-4">
                <p
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '0.7rem',
                    letterSpacing: '0.4em',
                    textTransform: 'uppercase',
                    color: '#55515b',
                  }}
                >
                  {item.category}
                </p>
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '1.7rem',
                    marginBottom: '4px',
                    color: '#2d2d2d',
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '0.9rem',
                    lineHeight: '1.6',
                    color: '#4c4c4c',
                  }}
                >
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
