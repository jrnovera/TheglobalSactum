export default function QuoteSection() {
  return (
    <section className="bg-dark text-cream" style={{ paddingTop: '64px', paddingBottom: '64px' }}>
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 text-center space-y-4">
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '2rem',
            fontStyle: 'italic',
            lineHeight: '1.5',
          }}
        >
          "Let yourself be silently drawn by the strange pull of what you really love. It will not lead you astray."
        </p>
        <p
          className="text-xs uppercase tracking-[0.5em]"
          style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: '0.5em' }}
        >
          — Rumi
        </p>
      </div>
    </section>
  )
}
