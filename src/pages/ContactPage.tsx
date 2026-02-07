import { useState } from 'react';
import touchBanner from '../assets/touchBanner.png';

const contactOptions = [
  {
    title: 'Booking Enquiries',
    description: 'For retreat and wellness venue booking enquiries.',
    email: 'bookings@theglobalsanctum.com',
  },
  {
    title: 'Venue Owners',
    description: 'Interested in listing your venue?',
    email: 'venues@theglobalsanctum.com',
  },
  {
    title: 'General Enquiries',
    description: 'For all other questions.',
    email: 'hello@theglobalsanctum.com',
  },
];

const roleOptions = ['Retreat Host', 'Wellness Traveller', 'Venue Owner', 'General Enquiry'];

const faqEntries = [
  {
    question: 'How Do I Search For Venues On TGS?',
    answer:
      'Browse our curated collection of retreat venues by location, capacity, amenities, and wellness modalities. Each venue profile includes detailed information about facilities, accommodation, pricing, and availability. You can also submit a custom request through our concierge team for personalized venue recommendations.',
  },
  {
    question: "What's Included In The Booking Process?",
    answer:
      'Our booking process includes an initial consultation, a tailored proposal outlining available dates, pricing, and logistics, followed by a secure contract to finalize the reservation.',
  },
  {
    question: 'Can I Visit A Venue Before Booking?',
    answer:
      'We encourage site visits when feasible. Our concierge team can coordinate tours or virtual walkthroughs so you can feel confident in the space before confirming.',
  },
  {
    question: 'How do I list my venue on The Global Sanctum?',
    answer:
      'Share your venue details through our Venue Owners enquiry form. Our team evaluates each submission for alignment with our curated standards and follows up with next steps.',
  },
  {
    question: 'How long does the approval process take?',
    answer:
      'Approval typically takes 5-10 business days depending on the volume of submissions and the completeness of your venue materials.',
  },
  {
    question: 'How do I book wellness experiences through TGS?',
    answer:
      'Work with our concierge team to design a bespoke itinerary. We can co-create packages with partners, recommend facilitators, and handle booking logistics.',
  },
  {
    question: 'What is your cancellation policy?',
    answer:
      'Cancellation terms vary by venue. Your bespoke proposal will outline specific deadlines, while our team can advocate for flexibility when needed.',
  },
  {
    question: 'What is The Global Sanctum?',
    answer:
      'The Global Sanctum is a curated platform showcasing transformative retreat and wellness venues. We connect facilitators, travellers, and partners with spaces that hold depth and intention.',
  },
  {
    question: 'How is TGS different from other platforms?',
    answer:
      'We focus on deeply curated, personally vetted sanctuaries rather than mass listings. Each venue aligns with our ethos of soulful design and thoughtful service.',
  },
  {
    question: 'How quickly will I receive a response?',
    answer:
      'Expect a personalised reply from our concierge team within 24 hours of submitting your enquiry.',
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [selectedRole, setSelectedRole] = useState(roleOptions[0]);
  const [openFaq, setOpenFaq] = useState(0);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Thank you — we will respond shortly.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <>
      <header
        className="relative w-full flex items-center justify-center text-center"
        style={{
          backgroundImage: `url(${touchBanner})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          paddingTop: '180px',
          paddingBottom: '180px',
          minHeight: '420px',
        }}
      >
       
      </header>

      <section className="bg-warm-gray" style={{ paddingTop: '64px', paddingBottom: '64px' }}>
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-dark max-w-2xl">
            <p
              style={{
                fontFamily: "'Corssorant Garamond', serif",
                fontSize: '2.5rem',
                marginBottom: '16px',
              }}
            >
              We're Here To Help
            </p>
            <div className="flex items-center gap-3 text-lg" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              <span style={{ fontSize: '1.5rem' }}>📞</span>
              <div>
                <p className="font-normal" style={{ fontSize: '1rem' }}>
                  Call Us
                </p>
                <p className="text-sm text-muted" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                  Contact Us Today: +61 434 777 032<br />
                  Monday to Friday, 9:00am to 5:00pm AEST
                </p>
              </div>
            </div>
            <p
              className="text-sm text-muted"
              style={{ fontFamily: "'Cormorant Garamond', serif", marginTop: '16px' }}
            >
              Or send an enquiry using the options below:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactOptions.map((option) => (
              <div
                key={option.title}
                className="bg-white border border-[#dfdbd2] p-6 text-center shadow-sm flex flex-col gap-4"
              >
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '1.75rem',
                    fontWeight: 400,
                  }}
                >
                  {option.title}
                </h3>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", color: '#616161', fontSize: '0.95rem' }}>
                  {option.description}
                </p>
                <p
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '0.95rem',
                    color: '#313131',
                  }}
                >
                  Email: {option.email}
                </p>
                <button
                  className="self-center px-6 py-2 bg-dark text-white text-xs uppercase tracking-[0.3em] shadow-md"
                  style={{ fontFamily: "'Cormorant Garamond', serif", borderRadius: 0 }}
                >
                  Email Us
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream" style={{ paddingTop: '64px', paddingBottom: '64px' }}>
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
            <form
              onSubmit={handleSubmit}
              className="bg-white border border-[#e3dfd7] p-8 shadow-sm flex flex-col gap-4"
            >
              <label className="text-xs uppercase tracking-[0.3em] text-muted" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                Full name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="Full name"
                className="w-full border border-[#e3dfd7] bg-[#f8f6f2] px-4 py-3 text-sm focus:outline-none focus:border-dark"
                required
              />
              <label className="text-xs uppercase tracking-[0.3em] text-muted" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="Email"
                className="w-full border border-[#e3dfd7] bg-[#f8f6f2] px-4 py-3 text-sm focus:outline-none focus:border-dark"
                required
              />
              <label className="text-xs uppercase tracking-[0.3em] text-muted" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                Phone number
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="e.g. +61 434 777 032"
                className="w-full border border-[#e3dfd7] bg-[#f8f6f2] px-4 py-3 text-sm focus:outline-none focus:border-dark"
              />
              <p className="text-xs uppercase tracking-[0.4em] text-muted" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                I Am A
              </p>
              <div className="grid grid-cols-2 gap-2">
                {roleOptions.map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setSelectedRole(role)}
                    className={`border border-[#e3dfd7] px-3 py-2 text-sm font-light ${
                      selectedRole === role ? 'bg-dark text-white' : 'bg-[#f8f6f2] text-dark'
                    }`}
                    style={{ fontFamily: "'Cormorant Garamond', serif", borderRadius: 0 }}
                  >
                    {role}
                  </button>
                ))}
              </div>
              <label className="text-xs uppercase tracking-[0.3em] text-muted" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                Tell us about your enquiry
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder="Type in something here..."
                className="w-full border border-[#e3dfd7] bg-[#f8f6f2] px-4 py-3 text-sm focus:outline-none focus:border-dark min-h-[160px]"
                required
              />
              <button
                type="submit"
                className="bg-dark text-white px-6 py-3 uppercase tracking-[0.3em] text-xs"
                style={{ borderRadius: 0, fontFamily: "'Cormorant Garamond', serif" }}
              >
                Submit
              </button>
            </form>

            <div className="flex flex-col justify-center gap-6">
              <p
                className="text-dark"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '2rem', fontWeight: 400 }}
              >
                Connect With Our Concierge Team
              </p>
              <p
                className="text-muted"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1rem', lineHeight: '1.75' }}
              >
                Have questions about bookings, venues, or listing opportunities? A member of our team will respond personally within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-warm-gray" style={{ paddingTop: '64px', paddingBottom: '64px' }}>
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 space-y-6">
          <p
            className="text-dark text-center"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '2.5rem', marginBottom: '8px' }}
          >
            Frequently Asked Questions
          </p>
          <p className="text-center text-muted" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Got a question? We've got answers. If you have some other questions, contact us using email.
          </p>
          <div className="bg-white border border-[#e3dfd7]">
            {faqEntries.map((entry, index) => (
              <div
                key={entry.question}
                className={`border-b border-[#e3dfd7] last:border-none ${
                  index === openFaq ? 'bg-[#f8f6f2]' : 'bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(index === openFaq ? -1 : index)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.1rem' }}
                >
                  <span>{entry.question}</span>
                  <span className="text-xl">{index === openFaq ? '−' : '+'}</span>
                </button>
                {index === openFaq && (
                  <div className="px-6 pb-6 text-sm text-muted" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                    {entry.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
