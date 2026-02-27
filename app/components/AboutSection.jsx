"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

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

export default function EatalyAbout() {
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
        @keyframes revealUp {
          from { opacity: 0; transform: translateY(2rem); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes floatA {
          0%, 100% { transform: rotate(-4deg) translateY(0px); }
          50%       { transform: rotate(-4deg) translateY(-8px); }
        }
        @keyframes floatB {
          0%, 100% { transform: rotate(3deg) translateY(0px); }
          50%       { transform: rotate(3deg) translateY(-10px); }
        }
        @keyframes floatC {
          0%, 100% { transform: rotate(-2deg) translateY(0px); }
          50%       { transform: rotate(-2deg) translateY(-6px); }
        }

        .rv-left  { animation: revealLeft  0.9s cubic-bezier(.22,1,.36,1) both; }
        .rv-right { animation: revealRight 0.9s cubic-bezier(.22,1,.36,1) both; }
        .rv-up    { animation: revealUp    0.9s cubic-bezier(.22,1,.36,1) both; }

        .d1 { animation-delay: 0.05s; }
        .d2 { animation-delay: 0.15s; }
        .d3 { animation-delay: 0.25s; }
        .d4 { animation-delay: 0.35s; }
        .d5 { animation-delay: 0.45s; }

        .fa { animation: floatA 7s ease-in-out infinite; }
        .fb { animation: floatB 8s ease-in-out 1s infinite; }
        .fc { animation: floatC 6s ease-in-out 2s infinite; }

        .e-img-card { overflow: hidden; transition: box-shadow 0.4s ease; }
        .e-img-card img { transition: transform 0.7s cubic-bezier(.22,1,.36,1); }
        .e-img-card:hover img { transform: scale(1.06); }
        .e-img-card:hover { box-shadow: 0 24px 60px rgba(67,105,72,0.2); }

        /* ── Image layout ── */

        /* Mobile: simple 3-col row */
        .about-images {
          display: flex;
          gap: 10px;
          width: 100%;
          align-items: flex-start;
        }
        .about-images .img-a,
        .about-images .img-b,
        .about-images .img-c {
          position: relative;
          flex: 1;
          aspect-ratio: 3/4;
          border-radius: 14px;
          overflow: hidden;
        }
        .about-images .img-b { margin-top: -16px; border-color: rgba(181,69,27,0.18) !important; }
        .about-images .img-c { margin-top:  16px; border-color: rgba(200,119,42,0.15) !important; }
        .about-images .quote-card { display: none; }

        /* Desktop: overlapping absolute layout */
        @media (min-width: 768px) {
          .about-images {
            display: block;
            position: relative;
            min-height: 520px;
          }
          .about-images .img-a,
          .about-images .img-b,
          .about-images .img-c {
            position: absolute;
            border-radius: 24px;
            flex: unset;
            aspect-ratio: 3/4;
          }
          .about-images .img-a {
            width: 55%;
            left: 0; top: 5%;
            transform: rotate(-4deg);
            z-index: 1;
          }
          .about-images .img-b {
            width: 50%;
            left: 25%; top: 0;
            transform: rotate(3deg);
            z-index: 3;
            margin-top: 0;
          }
          .about-images .img-c {
            width: 50%;
            right: 0; top: 10%;
            transform: rotate(-2deg);
            z-index: 2;
            margin-top: 0;
          }
          .about-images .quote-card {
            display: block;
            position: absolute;
            z-index: 20;
            bottom: 4%;
            left: 50%;
            transform: translateX(-50%);
            white-space: nowrap;
          }
        }
      `}</style>

      <section
        id="apropos"
        className="relative w-full overflow-hidden py-20 md:py-32"
        style={{ background: "linear-gradient(180deg, #fff8f0 0%, #fdf3e5 50%, #fff8f0 100%)" }}
      >
        <div className="absolute top-0 inset-x-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(67,105,72,0.2), transparent)" }} />
        <div className="absolute bottom-0 inset-x-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(67,105,72,0.2), transparent)" }} />

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(67,105,72,0.05) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute top-0 right-0 w-80 h-80 md:w-[500px] md:h-[500px] pointer-events-none" style={{ background: "radial-gradient(circle, rgba(200,119,42,0.06) 0%, transparent 65%)" }} />
        <div className="absolute bottom-0 left-0 w-64 h-64 md:w-[400px] md:h-[400px] pointer-events-none" style={{ background: "radial-gradient(circle, rgba(67,105,72,0.06) 0%, transparent 65%)" }} />

        <div className="relative z-10 w-full px-6 md:px-16 xl:px-24">
          <div className="grid md:grid-cols-2 gap-12 xl:gap-24 items-center">

            {/* ── LEFT ───────────────────────────────────── */}
            <div ref={leftRef} className="flex flex-col gap-7">

              <div className={`flex items-center gap-3 ${leftInView ? "rv-left d1" : "opacity-0"}`}>
                <div className="h-px w-10" style={{ background: "#b5451b" }} />
                <span className="font-montserrat text-[10px] tracking-[0.28em] uppercase" style={{ color: "#b5451b" }}>
                  Notre Histoire
                </span>
              </div>

              <div className={leftInView ? "rv-left d2" : "opacity-0"}>
                <h2 className="font-playfair leading-[1.05]" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", color: "#1a1208" }}>
                  Una cucina
                </h2>
                <h2 className="font-playfair italic leading-[1.05]" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", color: "#436948" }}>
                  con anima
                </h2>
              </div>

              <div className={`flex items-center gap-3 w-44 ${leftInView ? "rv-left d3" : "opacity-0"}`}>
                <div className="flex-1 h-px" style={{ background: "rgba(181,69,27,0.4)" }} />
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="2" fill="#c8772a" />
                  <circle cx="7" cy="7" r="6" stroke="#c8772a" strokeWidth="0.8" strokeDasharray="2 2" />
                </svg>
                <div className="flex-1 h-px" style={{ background: "rgba(181,69,27,0.4)" }} />
              </div>

              <div className={`flex flex-col gap-4 ${leftInView ? "rv-left d4" : "opacity-0"}`}>
                <p className="font-playfair italic text-lg leading-relaxed" style={{ color: "#7a6040" }}>
                  Au cœur du Vélodrome à Casablanca, Garden Eataly célèbre la vraie cuisine italienne — celle des trattorie napolitaines, des nonnas et des tablées joyeuses.
                </p>
                <p className="font-montserrat text-sm leading-relaxed" style={{ color: "#6b5a40", opacity: 0.85 }}>
                  Chaque assiette est un voyage en Italie. Notre pâte repose 48 heures, nos tomates San Marzano arrivent directement du soleil de Naples, et notre four à bois chauffe dès l'aube pour une cuisson parfaite.
                </p>
                <p className="font-montserrat text-sm leading-relaxed" style={{ color: "#6b5a40", opacity: 0.85 }}>
                  Ici, on ne sert pas juste de la nourriture — on partage une culture, une chaleur, un art de vivre. Benvenuti a tavola.
                </p>
              </div>
            </div>

            {/* ── RIGHT — single image block, CSS handles layout ── */}
            <div
              ref={rightRef}
              className={`about-images ${rightInView ? "rv-right" : "opacity-0"}`}
            >
              {/* Glow — only visible on desktop via absolute positioning context */}
              <div
                className="hidden md:block absolute inset-0 pointer-events-none rounded-full"
                style={{ background: "radial-gradient(ellipse 70% 60% at 50% 55%, rgba(200,119,42,0.08) 0%, transparent 70%)" }}
              />

              <div
                className="img-a fa e-img-card border"
                style={{ borderColor: "rgba(67,105,72,0.12)", boxShadow: "0 16px 50px rgba(67,105,72,0.15)" }}
              >
                <Image src="/eataly-1.jpg" alt="Garden Eataly ambiance" fill className="object-cover" />
              </div>

              <div
                className="img-b fb e-img-card border"
                style={{ borderColor: "rgba(181,69,27,0.18)", boxShadow: "0 20px 60px rgba(67,105,72,0.2)" }}
              >
                <Image src="/eataly-2.jpg" alt="Garden Eataly pizza" fill className="object-cover" />
              </div>

              <div
                className="img-c fc e-img-card border"
                style={{ borderColor: "rgba(200,119,42,0.15)", boxShadow: "0 16px 50px rgba(67,105,72,0.15)" }}
              >
                <Image src="/eataly-3.jpg" alt="Garden Eataly cuisine" fill className="object-cover" />
              </div>

              <div
                className="quote-card px-5 py-4 rounded-2xl shadow-xl"
                style={{ background: "#436948", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <p className="font-playfair italic text-sm text-center" style={{ color: "#e8d090" }}>
                  «&nbsp;La vita è troppo breve per mangiare male.&nbsp;»
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}