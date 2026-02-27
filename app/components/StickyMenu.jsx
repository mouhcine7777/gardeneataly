"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const navLinks = [
  { label: "Accueil",       href: "#accueil" },
  { label: "À Propos",      href: "#apropos" },
  { label: "Notre Sélection",   href: "#carte" },
  { label: "Contact",       href: "#contact" },
];

const PHONE_HREF = "tel:+212667422603";

export default function EatalyNavbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [menuOpen, setMenuOpen]     = useState(false);
  const [activeLink, setActiveLink] = useState("#accueil");
  const [isOpen, setIsOpen]         = useState(false);

  /* Morocco open/closed 12h–23h */
  useEffect(() => {
    const check = () => {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const mo  = new Date(utc + 60 * 60000);
      const t   = mo.getHours() * 60 + mo.getMinutes();
      setIsOpen(t >= 12 * 60 && t < 23 * 60);
    };
    check();
    const iv = setInterval(check, 60000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleNav = (e, href) => {
    e.preventDefault();
    setActiveLink(href);
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
  };

  return (
    <>
      <style>{`
        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-1rem); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(1.5rem); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes mobileSlide {
          from { opacity: 0; clip-path: inset(0 0 100% 0); }
          to   { opacity: 1; clip-path: inset(0 0 0% 0); }
        }

        .nav-enter { animation: fadeDown 0.7s cubic-bezier(.22,1,.36,1) both; }

        /* Nav link hover underline — terracotta */
        .e-nav-link {
          position: relative;
          color: rgba(30,20,10,0.55);
          transition: color 0.3s ease;
        }
        .e-nav-link::after {
          content: '';
          position: absolute;
          bottom: -3px; left: 0;
          width: 0; height: 1.5px;
          background: #b5451b;
          transition: width 0.35s cubic-bezier(.22,1,.36,1);
        }
        .e-nav-link:hover,
        .e-nav-link.active { color: #436948; }
        .e-nav-link:hover::after,
        .e-nav-link.active::after { width: 100%; }

        /* Burger */
        .b-line {
          display: block;
          height: 1.5px;
          background: #436948;
          border-radius: 2px;
          transition: transform 0.4s cubic-bezier(.22,1,.36,1), opacity 0.3s ease;
          transform-origin: center;
        }

        /* Mobile menu */
        .mobile-menu { animation: mobileSlide 0.5s cubic-bezier(.22,1,.36,1) both; }
        .m-link { animation: slideInRight 0.5s cubic-bezier(.22,1,.36,1) both; }
        .m-link:nth-child(1) { animation-delay: 0.05s; }
        .m-link:nth-child(2) { animation-delay: 0.12s; }
        .m-link:nth-child(3) { animation-delay: 0.19s; }
        .m-link:nth-child(4) { animation-delay: 0.26s; }

        .m-link-inner {
          border-bottom: 1px solid rgba(67,105,72,0.1);
          transition: padding-left 0.3s ease;
        }
        .m-link-inner:hover { padding-left: 8px; }
      `}</style>

      {/* ── HEADER ────────────────────────────────────────── */}
      <header
        className={`nav-enter fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 shadow-[0_4px_30px_rgba(67,105,72,0.1)] border-b"
            : "py-5 border-b border-transparent"
        }`}
        style={{
          background: scrolled ? "rgba(255,248,240,0.95)" : "rgba(255,248,240,0.6)",
          backdropFilter: scrolled ? "blur(16px)" : "blur(0px)",
          borderColor: scrolled ? "rgba(67,105,72,0.1)" : "transparent",
        }}
      >
        <div className="w-full px-6 md:px-16 xl:px-24 flex items-center justify-between">

          {/* Logo */}
          <a href="#accueil" onClick={(e) => handleNav(e, "#accueil")} className="shrink-0">
            <div className={`relative transition-all duration-500 ${scrolled ? "w-28 h-9" : "w-32 h-11"}`}>
              <Image src="/logo.png" alt="Garden Eataly" fill className="object-contain object-left" priority />
            </div>
          </a>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className={`e-nav-link font-montserrat text-[11px] tracking-[0.18em] uppercase ${activeLink === link.href ? "active" : ""}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop right */}
          <div className="hidden md:flex items-center gap-4">

            {/* Open/closed badge */}
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border"
              style={{
                borderColor: isOpen ? "rgba(67,105,72,0.25)" : "rgba(181,69,27,0.25)",
                background:  isOpen ? "rgba(67,105,72,0.06)" : "rgba(181,69,27,0.06)",
              }}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${isOpen ? "animate-pulse" : ""}`}
                style={{ background: isOpen ? "#436948" : "#b5451b" }}
              />
              <span
                className="font-montserrat text-[10px] tracking-widest uppercase"
                style={{ color: isOpen ? "#436948" : "#b5451b" }}
              >
                {isOpen ? "Ouvert" : "Fermé"}
              </span>
            </div>

            {/* Réserver → tel */}
            <a
              href={PHONE_HREF}
              className="font-montserrat text-[11px] tracking-widest uppercase px-5 py-2.5 rounded-full inline-block hover:-translate-y-0.5 transition-all duration-300"
              style={{
                background: "#436948",
                color: "#fff8f0",
                boxShadow: "0 4px 20px rgba(67,105,72,0.2)",
              }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 8px 30px rgba(67,105,72,0.35)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "0 4px 20px rgba(67,105,72,0.2)"}
            >
              Réserver
            </a>
          </div>

          {/* Burger */}
          <button
            className="md:hidden flex flex-col justify-center items-end gap-[5px] w-10 h-10 shrink-0"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className="b-line w-6" style={menuOpen ? { transform: "translateY(6.5px) rotate(45deg)" } : {}} />
            <span className="b-line w-4"  style={menuOpen ? { opacity: 0, transform: "scaleX(0)" } : {}} />
            <span className="b-line w-6" style={menuOpen ? { transform: "translateY(-6.5px) rotate(-45deg)" } : {}} />
          </button>
        </div>
      </header>

      {/* ── MOBILE MENU ──────────────────────────────────── */}
      {menuOpen && (
        <div
          className="mobile-menu fixed inset-0 z-40 flex flex-col pt-24 pb-12 px-8"
          style={{ background: "#fff8f0" }}
        >
          {/* Decorative top color bar */}
          <div
            className="absolute top-0 left-0 right-0 h-1"
            style={{ background: "linear-gradient(90deg, #436948, #c8772a, #b5451b, #436948)" }}
          />

          {/* Ambient blobs */}
          <div
            className="absolute top-20 right-0 w-72 h-72 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(200,119,42,0.07) 0%, transparent 70%)" }}
          />
          <div
            className="absolute bottom-20 left-0 w-56 h-56 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(67,105,72,0.07) 0%, transparent 70%)" }}
          />

          {/* Links */}
          <nav className="flex flex-col gap-0 mt-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className="m-link group"
              >
                <div className="m-link-inner flex items-center justify-between py-5">
                  <span
                    className="font-playfair text-3xl group-hover:italic transition-all duration-300"
                    style={{ color: activeLink === link.href ? "#b5451b" : "#436948" }}
                  >
                    {link.label}
                  </span>
                  <span
                    className="font-montserrat text-xs tracking-widest uppercase transition-colors duration-300"
                    style={{ color: "rgba(67,105,72,0.3)" }}
                  >
                    →
                  </span>
                </div>
              </a>
            ))}
          </nav>

          {/* Bottom */}
          <div className="mt-auto flex flex-col gap-4">
            {/* Status */}
            <div className="flex items-center gap-2">
              <span
                className={`w-1.5 h-1.5 rounded-full ${isOpen ? "animate-pulse" : ""}`}
                style={{ background: isOpen ? "#436948" : "#b5451b" }}
              />
              <span
                className="font-montserrat text-xs tracking-widest uppercase"
                style={{ color: isOpen ? "#436948" : "#b5451b", opacity: 0.8 }}
              >
                {isOpen ? "Ouvert · 12h – 23h" : "Fermé · Ouvre à 12h"}
              </span>
            </div>

            {/* CTA */}
            <a
              href={PHONE_HREF}
              className="w-full font-montserrat text-sm tracking-widest uppercase py-4 rounded-full text-center block transition-all duration-300 hover:-translate-y-0.5"
              style={{ background: "#b5451b", color: "#fff8f0" }}
            >
              Réserver une table
            </a>

            <p
              className="font-montserrat text-xs text-center tracking-wide"
              style={{ color: "rgba(67,105,72,0.4)" }}
            >
              Vélodrome · Casablanca
            </p>
          </div>
        </div>
      )}
    </>
  );
}