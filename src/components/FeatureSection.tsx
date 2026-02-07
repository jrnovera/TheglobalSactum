export default function FeatureSection() {
  return (
    <section className="bg-warm-gray" style={{ paddingTop: '48px', paddingBottom: '48px' }}>
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Text Side */}
          <div>
            <h2
              className="text-muted font-light uppercase"
              style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '12px', letterSpacing: '0.1em', lineHeight: '1.8', paddingBottom: '12px' }}
            >
              A NEW ERA OF WELLNESS DISCOVERY
            </h2>
            <p
              className="text-dark"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '2.25rem', fontWeight: 400, lineHeight: '1.3', paddingBottom: '16px' }}
            >
              Thoughtfully Curated. Globally Connected. Intentionally Designed.
            </p>
            <p
              className="text-dark"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '16px', fontWeight: 400, lineHeight: '1.6', paddingBottom: '16px' }}
            >
              We are the world's first curated platform dedicated exclusively to transformative wellness venues and retreat spaces.
              {'\n\n'}
              Whether you're a retreat host seeking the perfect venue, a wellness traveller designing your next journey, or simply seeking restoration, The Global Sanctum connects you with extraordinary spaces around the world.
            </p>
            <a
              href="#discover"
              className="inline-block text-muted hover:text-dark transition-colors uppercase"
              style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '12px', fontWeight: 400, letterSpacing: '0.05em', marginTop: '12px' }}
            >
              DISCOVER OUR STORY
            </a>
          </div>

          {/* Image Side */}
          <div>
            <img
              src="https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/49946e48-8b6d-4b41-b75c-7a53bee22050.png"
              alt="Wellness discovery"
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
