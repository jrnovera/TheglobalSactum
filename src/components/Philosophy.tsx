import { ChevronRight } from 'lucide-react';

const philosophyPoints = [
  { title: 'Intentional Design', desc: 'Spaces built for practice, not adapted to it' },
  { title: 'Natural Materials', desc: 'Stone, wood, water — elements that ground' },
  { title: 'Cultural Integrity', desc: 'Traditions honoured, not commodified' },
  { title: 'Environmental Harmony', desc: 'Built with the land, not against it' },
];

export default function Philosophy() {
  return (
    <section className="bg-warm-gray" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Text Side */}
          <div>
            <h2
              className="text-dark font-light uppercase"
              style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '12px', letterSpacing: '0', lineHeight: '1.5', paddingBottom: '12px' }}
            >
              OUR PHILOSOPHY
            </h2>
            <p
              className="text-dark"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '2.25rem', fontWeight: 400, lineHeight: '1.3', paddingBottom: '16px' }}
            >
              Spaces That Hold Intention In Their Foundations
            </p>
            <p
              className="text-dark"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '16px', fontWeight: 400, lineHeight: '1.6', paddingBottom: '24px' }}
            >
              We believe that where you practice matters as much as how you practice. That architecture can amplify intention. That the right environment becomes a silent teacher.
              {'\n\n'}
              Every venue in our collection has been selected not just for its beauty, but for its capacity to hold transformation — spaces built with the same care that practitioners bring to their work.
            </p>

            {/* Philosophy Points */}
            <div style={{ marginBottom: '24px' }} className="space-y-3">
              {philosophyPoints.map((point) => (
                <div key={point.title} className="flex items-start gap-2">
                  <ChevronRight size={18} className="text-dark mt-1 shrink-0" />
                  <div>
                    <h6
                      className="text-dark"
                      style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.25rem', fontWeight: 400 }}
                    >
                      {point.title}
                    </h6>
                    <p
                      className="text-muted"
                      style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '16px', fontWeight: 400, letterSpacing: '0.05em' }}
                    >
                      {point.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#about"
              className="inline-block text-dark hover:opacity-70 transition-opacity uppercase"
              style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '16px', fontWeight: 400, marginTop: '8px' }}
            >
              LEARN MORE
            </a>
          </div>

          {/* Image Side */}
          <div>
            <img
              src="https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/341c0dd0-2546-48dc-9aca-b16948e57ab8.png"
              alt="Our philosophy"
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
