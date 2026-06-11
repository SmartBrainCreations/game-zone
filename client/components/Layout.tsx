import { Link } from "react-router-dom";
import { useState } from "react";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#170020" }}>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50">
        {/* Top bar */}
        <div className="h-9" style={{ backgroundColor: "#5F117C" }} />
        {/* Nav bar */}
        <div
          className="relative"
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "0 0 26px 29px",
          }}
        >
          <div className="max-w-screen-xl mx-auto px-5 md:px-10 flex items-center justify-between h-[72px] md:h-[90px]">
            {/* Logo */}
            <Link to="/">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/dfdb474112974d9f3541520c93f9f5d74a30164a?width=244"
                alt="SBC Games Logo"
                className="h-10 md:h-12 w-auto"
              />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              <div className="flex items-center gap-8 px-10 py-5">
                <Link
                  to="/"
                  className="font-poppins font-semibold text-base"
                  style={{ color: "#5F117C" }}
                >
                  Home
                </Link>
                {/* About Us removed per request */}
                <Link
                  to="/games"
                  className="font-poppins font-normal text-base"
                  style={{ color: "#5F117C" }}
                >
                  Games
                </Link>
                <Link
                  to="/contact"
                  className="font-poppins font-normal text-base"
                  style={{ color: "#5F117C" }}
                >
                  Contact
                </Link>
              </div>
              <Link
                to="/"
                className="flex items-center justify-center px-5 h-10 rounded-lg font-poppins font-semibold text-base text-white"
                style={{ backgroundColor: "#5F117C" }}
              >
                Smart brain creations
              </Link>
            </nav>

            {/* Mobile hamburger */}
            <button
              className="md:hidden flex flex-col gap-1.5 p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span
                className="block w-6 h-0.5 transition-all"
                style={{ backgroundColor: "#5F117C" }}
              />
              <span
                className="block w-6 h-0.5 transition-all"
                style={{ backgroundColor: "#5F117C" }}
              />
              <span
                className="block w-6 h-0.5 transition-all"
                style={{ backgroundColor: "#5F117C" }}
              />
            </button>
          </div>

          {/* Mobile menu */}
          {menuOpen && (
            <div
              className="md:hidden px-5 pb-4 flex flex-col gap-3"
              style={{ backgroundColor: "#ffffff" }}
            >
              <Link
                to="/"
                className="font-poppins font-semibold text-base py-2"
                style={{ color: "#5F117C" }}
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>
              {/* About Us removed from mobile menu */}
              <Link
                to="/games"
                className="font-poppins font-normal text-base py-2"
                style={{ color: "#5F117C" }}
                onClick={() => setMenuOpen(false)}
              >
                Games
              </Link>
              <Link
                to="/contact"
                className="font-poppins font-normal text-base py-2"
                style={{ color: "#5F117C" }}
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Page content */}
      <main className="flex-1 pt-[120px] md:pt-[126px]">{children}</main>

      {/* Footer */}
      <footer style={{ backgroundColor: "#5F117C" }} className="pt-20 pb-8">
        <div className="max-w-screen-xl mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="flex flex-col gap-4">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/ece832844a20240759d5877c6fca208e782d7fd0?width=389"
                alt="SBC Games"
                className="h-[56px] w-[140px] object-contain"
              />
              <p className="font-poppins font-normal text-base text-white leading-normal mt-6">
                Real skills. Real portfolio. Real confidence. Game Projects
              </p>
            </div>

            {/* Quick Links */}
            <div className="flex flex-col gap-4">
              <h3 className="font-poppins font-bold text-2xl text-white">
                Quick Links
              </h3>
              <div className="flex flex-col gap-2">
                {[
                  { label: "Home", to: "/" },
                  
                  { label: "Programms", to: "/programs" },
                  { label: "Labs", to: "/labs" },
                  { label: "Why It Woks", to: "/why" },
                  { label: "Game Development", to: "/games" },
                  { label: "Contact", to: "/contact" },
                  { label: "Privacy and Policy", to: "/privacy" },
                  { label: "Terms of use", to: "/terms" },
                ].map((link) => (
                  <Link
                    key={link.label}
                    to={link.to}
                    className="font-poppins font-normal text-base text-white hover:underline"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact Us */}
            <div className="flex flex-col gap-4">
              <h3 className="font-poppins font-bold text-2xl text-white">
                Contact Us
              </h3>
              <div className="flex flex-col gap-2">
                <p className="font-poppins font-normal text-base text-white">
                  +91 8762841197 / +91 78929 00762
                </p>
                <p className="font-poppins font-normal text-base text-white">
                  smartbraincreations@gmail.com
                </p>
                <p className="font-poppins font-normal text-base text-white">
                  Banglore, Karnatak
                </p>
              </div>
            </div>

            {/* FAQ */}
            <div className="flex flex-col gap-4">
              <h3 className="font-poppins font-bold text-2xl text-white">
                FAQ
              </h3>
              <div className="flex flex-col gap-4">
                {[
                  "What is Smart Brain Creations?",
                  "Is it aligned with NEP 2020 ?",
                  "What do students gain?",
                  "Do schools need heavy investment?",
                  "Is a demo available?",
                ].map((q) => (
                  <p
                    key={q}
                    className="font-poppins font-normal text-base text-white cursor-pointer hover:underline"
                  >
                    {q}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
