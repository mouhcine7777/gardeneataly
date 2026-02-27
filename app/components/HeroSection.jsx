"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function EatalyHero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(2rem); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes floatPizza {
          0%, 100% { transform: translateY(0px) rotate(-2deg); }
          50%       { transform: translateY(-20px) rotate(2deg); }
        }
        @keyframes spinRing {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes spinRingRev {
          from { transform: rotate(0deg); }
          to   { transform: rotate(-360deg); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.4; }
          50%       { opacity: 0.7; }
        }

        .fu-1 { animation: fadeUp 0.9s cubic-bezier(.22,1,.36,1) 0.1s both; }
        .fu-2 { animation: fadeUp 0.9s cubic-bezier(.22,1,.36,1) 0.22s both; }
        .fu-3 { animation: fadeUp 0.9s cubic-bezier(.22,1,.36,1) 0.34s both; }
        .fu-4 { animation: fadeUp 0.9s cubic-bezier(.22,1,.36,1) 0.46s both; }
        .fu-5 { animation: fadeUp 0.9s cubic-bezier(.22,1,.36,1) 0.58s both; }
        .fu-6 { animation: fadeUp 0.9s cubic-bezier(.22,1,.36,1) 0.70s both; }
        .fi-1 { animation: fadeIn 1s ease 0.0s both; }
        .fi-2 { animation: fadeIn 1s ease 0.4s both; }
        .fi-3 { animation: fadeIn 1s ease 0.8s both; }
        .fi-4 { animation: fadeIn 1s ease 1.1s both; }

        .pizza-float { animation: floatPizza 7s ease-in-out infinite; }
        .ring-a { animation: spinRing    25s linear infinite; }
        .ring-b { animation: spinRingRev 18s linear infinite; }
        .glow-pulse { animation: pulseGlow 3s ease-in-out infinite; }

        .tag-pill {
          border: 1.5px solid rgba(67,105,72,0.22);
          color: #436948;
          transition: all 0.3s ease;
          background: rgba(67,105,72,0.05);
        }
        .tag-pill:hover {
          background: #436948;
          color: #fff8f0;
          border-color: #436948;
        }

        .btn-primary {
          background: #436948;
          color: #fff8f0;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 40px rgba(67,105,72,0.4);
        }

        .btn-secondary {
          border: 1.5px solid #b5451b;
          color: #b5451b;
          transition: all 0.3s ease;
        }
        .btn-secondary:hover {
          background: #b5451b;
          color: #fff8f0;
          transform: translateY(-2px);
        }
      `}</style>

      <section
      id="accueil"
        className="relative min-h-screen w-full overflow-hidden"
        style={{
          background: "linear-gradient(145deg, #fff8f0 0%, #fef3e6 40%, #fdf0e0 100%)",
        }}
      >
        {/* Subtle texture dots */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(67,105,72,0.06) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* Top green accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-1"
          style={{ background: "linear-gradient(90deg, #436948, #c8772a, #b5451b, #436948)" }}
        />

        {/* Ambient green glow left */}
        <div
          className="absolute -left-32 top-1/3 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(67,105,72,0.07) 0%, transparent 65%)" }}
        />

        {/* Ambient orange glow right */}
        <div
          className="absolute -right-32 bottom-0 w-[450px] h-[450px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(200,119,42,0.08) 0%, transparent 65%)" }}
        />

        {/* Main grid */}
        <div className="relative z-10 w-full px-6 md:px-16 xl:px-24 min-h-screen grid md:grid-cols-2 gap-10 md:gap-0 items-center pt-24 pb-16">

          {/* ── LEFT — CONTENT ────────────────────────────── */}
          <div className="flex flex-col gap-7">

            {/* Label */}
            <div className="fi-1 flex items-center gap-3">
              <div className="h-px w-10" style={{ background: "#b5451b" }} />
              <span className="font-montserrat text-[10px] tracking-[0.28em] uppercase" style={{ color: "#b5451b" }}>
                Restaurant Italien · Pizzeria
              </span>
            </div>

            {/* Headline */}
            <div>
              <h1 className="font-playfair fu-1 leading-[1.0]" style={{ fontSize: "clamp(3.2rem, 7vw, 6.5rem)", color: "#436948" }}>
                La Dolce
              </h1>
              <h1
                className="font-playfair fu-2 italic leading-[1.0]"
                style={{
                  fontSize: "clamp(3.2rem, 7vw, 6.5rem)",
                  background: "linear-gradient(120deg, #c8772a 0%, #e8973a 50%, #c8772a 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Vita
              </h1>
            </div>

            {/* Sub-copy */}
            <p className="fu-3 font-playfair italic text-xl leading-relaxed" style={{ color: "#7a6040", maxWidth: "420px" }}>
              Authentique cuisine italienne au cœur de Casablanca — pizzas napolitaines, pastas maison & saveurs du soleil.
            </p>

            <p className="fu-4 font-montserrat text-sm leading-relaxed" style={{ color: "#6b5a40", opacity: 0.8, maxWidth: "400px" }}>
              Une pâte fermentée 48h, des tomates San Marzano et la chaleur d'un four à bois. Chaque pizza est une lettre d'amour à Naples.
            </p>

            {/* Tags */}
            <div className="fu-5 flex flex-wrap gap-2">
              {["Pizza Napolitaine", "Pasta Fresca", "Antipasti"].map((tag) => (
                <span
                  key={tag}
                  className="tag-pill font-montserrat text-[11px] tracking-wide px-4 py-2 rounded-full cursor-default"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="fu-6 flex flex-wrap items-center gap-4">
              <a
                href="/menu-eataly.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary font-montserrat text-xs tracking-widest uppercase px-8 py-4 rounded-full inline-block"
              >
                Voir la Carte
              </a>
              <a
                href="tel:+212667422603"
                className="btn-secondary font-montserrat text-xs tracking-widest uppercase px-8 py-4 rounded-full inline-block"
              >
                Réserver
              </a>
            </div>

            {/* Info pills */}
            <div className="fi-3 flex flex-wrap items-center gap-5 pt-1">
              {[
                { label: "Ouvert", value: "12h – 23h" },
                { label: "Adresse", value: "Vélodrome, Casablanca" },
                { label: "Pâte", value: "Fermentée 48h" },
              ].map(({ label, value }, i) => (
                <div key={i} className="flex items-center gap-5">
                  <div>
                    <p className="font-montserrat text-[9px] tracking-[0.2em] uppercase" style={{ color: "#9a8060", opacity: 0.7 }}>{label}</p>
                    <p className="font-playfair text-sm" style={{ color: "#436948" }}>{value}</p>
                  </div>
                  {i < 2 && <div className="w-px h-7" style={{ background: "rgba(67,105,72,0.15)" }} />}
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT — PIZZA VISUAL ──────────────────────── */}
          <div className="relative flex items-center justify-center" style={{ minHeight: "500px" }}>

            {/* Outer ring — dashed green */}
            <div
              className="ring-a absolute rounded-full border-dashed"
              style={{
                width: "clamp(340px, 40vw, 500px)",
                height: "clamp(340px, 40vw, 500px)",
                border: "1.5px dashed rgba(67,105,72,0.15)",
              }}
            />

            {/* Inner ring — solid orange */}
            <div
              className="ring-b absolute rounded-full"
              style={{
                width: "clamp(280px, 33vw, 415px)",
                height: "clamp(280px, 33vw, 415px)",
                border: "1px solid rgba(200,119,42,0.18)",
              }}
            />

            {/* Glow behind pizza */}
            <div
              className="glow-pulse absolute rounded-full"
              style={{
                width: "clamp(200px, 26vw, 340px)",
                height: "clamp(200px, 26vw, 340px)",
                background: "radial-gradient(circle, rgba(200,119,42,0.18) 0%, transparent 70%)",
              }}
            />

            {/* Pizza image */}
            <div
              className="pizza-float relative z-10"
              style={{
                width: "clamp(260px, 34vw, 440px)",
                height: "clamp(260px, 34vw, 440px)",
                filter: "drop-shadow(0 24px 48px rgba(67,105,72,0.2)) drop-shadow(0 6px 16px rgba(0,0,0,0.12))",
              }}
            >
              <Image
                src="/pizza.png"
                alt="Pizza Garden Eataly"
                fill
                className="object-contain"
                priority
              />
            </div>

            {/* Badge — bottom right — fermentation */}
            <div
              className="fi-4 absolute z-20 px-5 py-4 rounded-2xl shadow-lg"
              style={{
                bottom: "10%",
                right: "2%",
                background: "#436948",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <p className="font-playfair text-2xl leading-none" style={{ color: "#e8c880" }}>48h</p>
              <p className="font-montserrat text-[9px] tracking-widest uppercase mt-1" style={{ color: "rgba(255,248,240,0.55)" }}>Fermentation</p>
            </div>

            {/* Badge — top left — napolitaine */}
            <div
              className="fi-4 absolute z-20 px-4 py-3 rounded-2xl shadow-lg"
              style={{
                top: "10%",
                left: "2%",
                background: "#b5451b",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <p className="font-playfair italic text-sm leading-none" style={{ color: "#fff8f0" }}>Napolitaine</p>
              <p className="font-montserrat text-[9px] tracking-widest uppercase mt-1" style={{ color: "rgba(255,248,240,0.6)" }}>Four à bois</p>
            </div>

            {/* Badge — mid left — 100% Maison */}
            <div
              className="fi-4 absolute z-20 px-4 py-3 rounded-2xl shadow-md"
              style={{
                top: "42%",
                left: "-2%",
                background: "#fff8f0",
                border: "1.5px solid rgba(200,119,42,0.3)",
              }}
            >
              <p className="font-playfair text-base leading-none" style={{ color: "#c8772a" }}>100%</p>
              <p className="font-montserrat text-[9px] tracking-widest uppercase mt-0.5" style={{ color: "rgba(67,105,72,0.6)" }}>Fait Maison</p>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}