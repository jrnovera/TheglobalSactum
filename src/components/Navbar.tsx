import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Retreat Venues', href: '/retreat-venues' },
  { label: 'Wellness Venues', href: '/wellness-venues' },
  { label: 'Discover Retreats', href: '/discover-retreats' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream">
      <nav className="max-w-[1140px] mx-auto px-4 sm:px-6 flex items-center justify-between h-[60px]">
        {/* Logo - square icon only */}
        <Link to="/" className="flex items-center">
          <img
            src="https://assets.softr-files.com/applications/beb70a8f-0916-4e41-ae78-a7d9a8579c3f/assets/27ba69d3-f1f0-4176-8cb2-0542baa3344d.png"
            alt="The Global Sanctum"
            className="h-[36px] w-[36px] object-contain"
          />
        </Link>

        {/* Desktop Links + CTA grouped on the right */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="font-cormorant text-[15px] text-dark font-normal hover:opacity-70 transition-opacity"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="font-cormorant bg-dark text-[13px] font-normal tracking-wide px-5 py-[6px] hover:text-[#ffffff] hover:bg-[#454545] transition-colors"
            style={{ color: '#f7f5f1' }}
          >
            CONTACT
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-dark p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-cream border-t border-warm-gray/30 px-4 pb-6">
          <div className="flex flex-col gap-4 pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="font-cormorant text-dark text-lg font-normal"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="font-cormorant bg-dark text-white px-5 py-2 text-sm font-normal tracking-wide text-center mt-2"
              onClick={() => setMobileOpen(false)}
            >
              CONTACT
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
