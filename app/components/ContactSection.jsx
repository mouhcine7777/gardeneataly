"use client";

import { useEffect, useRef, useState } from "react";

function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

/* ── SVG Icons ─────────────────────────────────────────── */
const IconPhone = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
  </svg>
);

const IconMail = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

const IconPin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const IconArrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

const IconInstagram = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const IconFacebook = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
  </svg>
);

const IconTikTok = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
  </svg>
);

/* ── Contact card ──────────────────────────────────────── */
const ContactItem = ({ icon, label, value, href }) => (
  <a
    href={href}
    target={href?.startsWith("http") ? "_blank" : undefined}
    rel="noopener noreferrer"
    className="group flex items-center gap-5 p-5 rounded-2xl border transition-all duration-300"
    style={{
      borderColor: "rgba(67,105,72,0.12)",
      background: "rgba(67,105,72,0.02)",
    }}
    onMouseEnter={e => {
      e.currentTarget.style.borderColor = "rgba(181,69,27,0.3)";
      e.currentTarget.style.background  = "rgba(181,69,27,0.03)";
    }}
    onMouseLeave={e => {
      e.currentTarget.style.borderColor = "rgba(67,105,72,0.12)";
      e.currentTarget.style.background  = "rgba(67,105,72,0.02)";
    }}
  >
    <div
      className="shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300"
      style={{ background: "rgba(67,105,72,0.08)", border: "1px solid rgba(67,105,72,0.15)", color: "#436948" }}
    >
      {icon}
    </div>
    <div className="min-w-0">
      <p className="font-montserrat text-[10px] tracking-[0.2em] uppercase mb-0.5" style={{ color: "#9a8060" }}>{label}</p>
      <p className="font-playfair text-sm truncate transition-colors duration-300" style={{ color: "#1a1208" }}>
        {value}
      </p>
    </div>
    <span className="ml-auto shrink-0 transition-all duration-300 group-hover:translate-x-1" style={{ color: "rgba(181,69,27,0.4)" }}>
      <IconArrow />
    </span>
  </a>
);

/* ── Social button ─────────────────────────────────────── */
const SocialBtn = ({ icon, label, href, color }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="group flex items-center gap-3 px-5 py-3.5 rounded-2xl border transition-all duration-300"
    style={{ borderColor: "rgba(67,105,72,0.15)", background: "rgba(67,105,72,0.02)" }}
    onMouseEnter={e => {
      e.currentTarget.style.borderColor = color + "55";
      e.currentTarget.style.background  = color + "0D";
      e.currentTarget.style.transform   = "translateY(-2px)";
    }}
    onMouseLeave={e => {
      e.currentTarget.style.borderColor = "rgba(67,105,72,0.15)";
      e.currentTarget.style.background  = "rgba(67,105,72,0.02)";
      e.currentTarget.style.transform   = "translateY(0)";
    }}
  >
    <span style={{ color }}>{icon}</span>
    <span className="font-montserrat text-xs tracking-wide" style={{ color: "#6b5a40" }}>{label}</span>
  </a>
);

export default function EatalyContact() {
  const [leftRef, leftInView]   = useInView();
  const [rightRef, rightInView] = useInView();

  return (
    <>
      <style>{`
        @keyframes revealLeft {
          from { opacity: 0; transform: translateX(-2.5rem); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes revealRight {
          from { opacity: 0; transform: translateX(2.5rem); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .rv-left  { animation: revealLeft  0.9s cubic-bezier(.22,1,.36,1) both; }
        .rv-right { animation: revealRight 0.9s cubic-bezier(.22,1,.36,1) both; }
        .d1 { animation-delay: 0.05s; }
        .d2 { animation-delay: 0.15s; }
        .d3 { animation-delay: 0.25s; }
        .d4 { animation-delay: 0.35s; }
        .d5 { animation-delay: 0.45s; }

        .map-wrap { transition: box-shadow 0.4s ease, border-color 0.4s ease; }
        .map-wrap:hover {
          box-shadow: 0 0 0 2px rgba(181,69,27,0.2), 0 24px 60px rgba(67,105,72,0.15);
          border-color: rgba(181,69,27,0.25) !important;
        }
      `}</style>

      <section
        id="contact"
        className="relative w-full overflow-hidden py-24 md:py-32"
        style={{ background: "linear-gradient(180deg, #fff8f0 0%, #fdf3e5 50%, #fff8f0 100%)" }}
      >
        {/* Separators */}
        <div className="absolute top-0 inset-x-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(67,105,72,0.2), transparent)" }} />
        <div className="absolute bottom-0 inset-x-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(67,105,72,0.2), transparent)" }} />

        {/* Dot texture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(67,105,72,0.05) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* Glows */}
        <div className="absolute top-0 right-0 w-[450px] h-[450px] pointer-events-none" style={{ background: "radial-gradient(circle, rgba(200,119,42,0.06) 0%, transparent 65%)" }} />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] pointer-events-none" style={{ background: "radial-gradient(circle, rgba(67,105,72,0.05) 0%, transparent 65%)" }} />

        <div className="relative z-10 w-full px-6 md:px-16 xl:px-24">
          <div className="grid md:grid-cols-2 gap-12 xl:gap-20 items-start">

            {/* ── LEFT ──────────────────────────────────────── */}
            <div ref={leftRef} className="flex flex-col gap-8">

              {/* Label */}
              <div className={`flex items-center gap-3 ${leftInView ? "rv-left d1" : "opacity-0"}`}>
                <div className="h-px w-10" style={{ background: "#b5451b" }} />
                <span className="font-montserrat text-[10px] tracking-[0.28em] uppercase" style={{ color: "#b5451b" }}>
                  Nous Trouver
                </span>
              </div>

              {/* Headline */}
              <div className={leftInView ? "rv-left d2" : "opacity-0"}>
                <h2 className="font-playfair leading-tight" style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)", color: "#1a1208" }}>
                  Venez nous
                </h2>
                <h2 className="font-playfair italic leading-tight" style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)", color: "#436948" }}>
                  rendre visite
                </h2>
              </div>

              {/* Sub */}
              <p className={`font-playfair italic text-lg leading-relaxed ${leftInView ? "rv-left d3" : "opacity-0"}`} style={{ color: "#7a6040", maxWidth: "380px" }}>
                Retrouvez Garden Eataly au cœur du Vélodrome à Casablanca. Une table vous attend.
              </p>

              {/* Ornamental divider */}
              <div className={`flex items-center gap-3 w-44 ${leftInView ? "rv-left d3" : "opacity-0"}`}>
                <div className="flex-1 h-px" style={{ background: "rgba(181,69,27,0.35)" }} />
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="2" fill="#c8772a" />
                  <circle cx="7" cy="7" r="6" stroke="#c8772a" strokeWidth="0.8" strokeDasharray="2 2" />
                </svg>
                <div className="flex-1 h-px" style={{ background: "rgba(181,69,27,0.35)" }} />
              </div>

              {/* Contact items */}
              <div className={`flex flex-col gap-3 ${leftInView ? "rv-left d4" : "opacity-0"}`}>
                <ContactItem
                  icon={<IconPhone />}
                  label="Téléphone"
                  value="+212 667 422 603"
                  href="tel:+212667422603"
                />
                <ContactItem
                  icon={<IconMail />}
                  label="Email"
                  value="contact@gardeneataly.ma"
                  href="mailto:contact@gardeneataly.ma"
                />
                <ContactItem
                  icon={<IconPin />}
                  label="Adresse"
                  value="Vélodrome, Casablanca, Maroc"
                  href="https://maps.google.com/?q=Garden+Eataly+Casablanca"
                />
              </div>


            </div>

            {/* ── RIGHT — MAP ───────────────────────────────── */}
            <div
              ref={rightRef}
              className={`flex flex-col gap-4 ${rightInView ? "rv-right d2" : "opacity-0"}`}
            >
              {/* Map top bar */}
              <div className="flex items-center justify-between">
                <p className="font-montserrat text-[10px] tracking-[0.2em] uppercase" style={{ color: "#9a8060" }}>Localisation</p>
                <a
                  href="https://maps.google.com/?q=Garden+Eataly+Casablanca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-montserrat text-[10px] tracking-widest uppercase flex items-center gap-1.5 transition-colors duration-300"
                  style={{ color: "rgba(181,69,27,0.6)" }}
                  onMouseEnter={e => e.currentTarget.style.color = "#b5451b"}
                  onMouseLeave={e => e.currentTarget.style.color = "rgba(181,69,27,0.6)"}
                >
                  Ouvrir dans Maps <IconArrow />
                </a>
              </div>

              {/* Map iframe */}
              <div
                className="map-wrap relative rounded-3xl overflow-hidden border shadow-[0_16px_50px_rgba(67,105,72,0.12)]"
                style={{ height: "460px", borderColor: "rgba(67,105,72,0.15)" }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3159.18541441988!2d-7.6462107999999995!3d33.588794799999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7d3006d0a5163%3A0xb66f72b8b9646b95!2sGarden%20Eataly!5e1!3m2!1sfr!2sma!4v1772110214652!5m2!1sfr!2sma"
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Garden Eataly Casablanca"
                />
              </div>

              {/* Address pill */}
              <div
                className="flex items-center gap-4 px-5 py-4 rounded-2xl border"
                style={{ borderColor: "rgba(67,105,72,0.12)", background: "rgba(67,105,72,0.02)" }}
              >
                <div
                  className="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(67,105,72,0.08)", border: "1px solid rgba(67,105,72,0.15)", color: "#436948" }}
                >
                  <IconPin />
                </div>
                <div>
                  <p className="font-playfair text-sm" style={{ color: "#1a1208" }}> Vélodrome</p>
                  <p className="font-montserrat text-xs mt-0.5 tracking-wide" style={{ color: "#9a8060" }}>Casablanca, Maroc</p>
                </div>
                <a
                  href="https://maps.google.com/?q=Garden+Eataly+Casablanca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto font-montserrat text-[10px] tracking-widest uppercase px-3 py-2 rounded-full transition-all duration-300"
                  style={{ color: "#b5451b", border: "1px solid rgba(181,69,27,0.25)" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#b5451b"; e.currentTarget.style.color = "#fff8f0"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#b5451b"; }}
                >
                  Itinéraire
                </a>
              </div>

              {/* Social links */}
              <div className="flex flex-col gap-3">
                <p className="font-montserrat text-[10px] tracking-[0.22em] uppercase" style={{ color: "#9a8060" }}>Suivez-nous</p>
                <div className="flex flex-wrap gap-3">
                  <SocialBtn
                    icon={<IconInstagram />}
                    label="Instagram"
                    href="https://www.instagram.com/gardeneataly/"
                    color="#c8772a"
                  />
                  <SocialBtn
                    icon={<IconFacebook />}
                    label="Facebook"
                    href="https://www.facebook.com/GardenEataly"
                    color="#436948"
                  />
                  <SocialBtn
                    icon={<IconTikTok />}
                    label="TikTok"
                    href="https://www.tiktok.com/@gardeneataly"
                    color="#b5451b"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}