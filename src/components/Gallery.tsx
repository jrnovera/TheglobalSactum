const galleryImages = [
  {
    src: 'https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/5419bb56-2686-4b0e-b3b2-454dbf6f292d.jpeg',
    alt: 'Wellness venue 1',
  },
  {
    src: 'https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/0d61f2e6-8786-4cbd-9fd4-b320fb1011f9.png',
    alt: 'Wellness venue 2',
  },
  {
    src: 'https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/d0b503e0-16e8-4e19-8d62-825dcdd2312d.jpeg',
    alt: 'Wellness venue 3',
  },
];

export default function Gallery() {
  return (
    <section className="bg-warm-gray" style={{ paddingTop: '48px', paddingBottom: '48px' }}>
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className="overflow-hidden"
              style={{ borderRadius: '8px' }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full object-cover hover:scale-105 transition-transform duration-500"
                style={{ height: '280px' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
