import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert('Thank you for subscribing!');
      setEmail('');
    }
  };

  return (
    <section className="bg-warm-gray" style={{ paddingTop: '64px', paddingBottom: '80px' }}>
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 text-center">
        <p
          className="text-muted uppercase"
          style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '12px', fontWeight: 400, letterSpacing: '0.1em', paddingBottom: '16px' }}
        >
          STAY CONNECTED
        </p>
        <h2
          className="text-dark-alt"
          style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '2.25rem', fontWeight: 300, letterSpacing: '0.05em', lineHeight: '1.8', paddingBottom: '8px' }}
        >
          Join The Community
        </h2>
        <p
          className="text-dark-alt max-w-2xl mx-auto"
          style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', fontWeight: 300, letterSpacing: '0.1em', lineHeight: '1.8', paddingBottom: '24px' }}
        >
          Featured venues, practitioner spotlights, wellness discoveries, and our global calendar of retreats.
          {'\n'}
          Curated for the Sanctum community, delivered weekly.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            className="w-full sm:flex-1 bg-white focus:outline-none transition-colors"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '16px', color: '#616161', padding: '10px 16px', border: '1px solid #C2C2C2', borderRadius: '8px' }}
            required
          />
          <button
            type="submit"
            className="w-full sm:w-auto cursor-pointer hover:opacity-90 transition-opacity"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '16px', fontWeight: 400, backgroundColor: '#2c2c2c', color: '#f9f6f2', padding: '10px 24px', border: 'none' }}
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
