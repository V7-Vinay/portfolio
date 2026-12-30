import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#090612]/75 backdrop-blur-xl border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          className="flex items-center gap-2.5 group"
        >
          <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#D6B9FC] via-[#838CE5] to-[#50207A] flex items-center justify-center shadow-[0_0_20px_rgba(214,185,252,0.35)]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#090612]" />
          </span>
          <span className="text-base font-semibold tracking-tight text-white group-hover:text-[#D6B9FC] transition-colors">
            vinay.dev
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#9E96B8] hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#contact");
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#D6B9FC] text-[#090612] hover:bg-[#e4d0fd] px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase transition-all duration-300 shadow-[0_0_24px_rgba(214,185,252,0.25)] hover:shadow-[0_0_32px_rgba(214,185,252,0.45)]"
          >
            Hire Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full border border-white/10 text-white/80 hover:text-white hover:border-[#D6B9FC]/40 transition-colors"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0D0917]/95 backdrop-blur-xl border-b border-white/10 px-6 py-5 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="block text-xs font-medium tracking-[0.16em] uppercase text-[#9E96B8] hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#contact");
            }}
            className="inline-flex items-center justify-center rounded-full bg-[#D6B9FC] text-[#090612] px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase"
          >
            Hire Me
          </a>
        </div>
      )}
    </header>
  );
};
