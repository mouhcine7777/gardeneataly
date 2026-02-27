"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";

const categories = [
  {
    title: "Antipasti",
    sub: "Bruschette, charcuteries & entrées italiennes maison",
    image: "/eat-antipasti.jpg",
  },
  {
    title: "Pizza",
    sub: "Napolitaine, four à bois, pâte fermentée 48h",
    image: "/eat-pizza.jpg",
  },
  {
    title: "Calzoni & Saltimbocca",
    sub: "Farcie, dorée, généreuse — une explosion de saveurs",
    image: "/eat-calzoni.jpg",
  },
  {
    title: "Pasta",
    sub: "Fraîche, al dente, sauces mijotées à l'italienne",
    image: "/eat-pasta.jpg",
  },
  {
    title: "Desserts",
    sub: "Tiramisù, panna cotta & douceurs du Sud",
    image: "/eat-desserts.jpg",
  },
];

export default function EatalySelection() {
  const trackRef                    = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging]   = useState(false);
  const [startX, setStartX]           = useState(0);
  const [scrollStart, setScrollStart] = useState(0);
  const [sectionRef, setSectionRef]   = useState(null);
  const [inView, setInView]           = useState(false);

  useEffect(() => {
    if (!sectionRef) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold: 0.1 }
    );
    obs.observe(sectionRef);
    return () => obs.disconnect();
  }, [sectionRef]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const children = Array.from(track.children);
      const trackLeft = track.getBoundingClientRect().left;
      let closest = 0, minDist = Infinity;
      children.forEach((child, i) => {
        const dist = Math.abs(child.getBoundingClientRect().left - trackLeft);
        if (dist < minDist) { minDist = dist; closest = i; }
      });
      setActiveIndex(closest);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  const onMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX);
    setScrollStart(trackRef.current.scrollLeft);
    trackRef.current.style.cursor = "grabbing";
  };
  const onMouseMove = (e) => {
    if (!isDragging) return;
    trackRef.current.scrollLeft = scrollStart - (e.pageX - startX);
  };
  const onMouseUp = () => {
    setIsDragging(false);
    if (trackRef.current) trackRef.current.style.cursor = "grab";
  };

  const scrollToIndex = (i) => {
    const track = trackRef.current;
    const card  = track.children[i];
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
  };

  return (
    <>
      <style>{`
        @keyframes revealUp {
          from { opacity: 0; transform: translateY(2rem); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .rv-up { animation: revealUp 0.9s cubic-bezier(.22,1,.36,1) both; }
        .d1 { animation-delay: 0.05s; }
        .d2 { animation-delay: 0.15s; }
        .d3 { animation-delay: 0.25s; }

        .eat-track {
          display: flex;
          gap: 20px;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          -webkit-overflow-scrolling: touch;
          cursor: grab;
          scrollbar-width: none;
          -ms-overflow-style: none;
          padding-bottom: 8px;
        }
        .eat-track::-webkit-scrollbar { display: none; }
        .eat-track.dragging { cursor: grabbing; scroll-snap-type: none; }

        .eat-card {
          scroll-snap-align: start;
          flex: 0 0 auto;
          position: relative;
          overflow: hidden;
          border-radius: 24px;
          cursor: pointer;
          transition: transform 0.4s cubic-bezier(.22,1,.36,1), box-shadow 0.4s ease;
        }
        .eat-card:hover {
          transform: translateY(-6px) scale(1.015);
          box-shadow: 0 30px 70px rgba(67,105,72,0.2);
        }
        .eat-card img {
          transition: transform 0.6s cubic-bezier(.22,1,.36,1);
        }
        .eat-card:hover img { transform: scale(1.08); }

        .eat-card .card-content {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          padding: 28px 24px 24px;
          background: linear-gradient(to top, rgba(15,8,2,0.92) 0%, rgba(15,8,2,0.55) 50%, transparent 100%);
        }

        .eat-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: rgba(67,105,72,0.25);
          border: 1px solid rgba(67,105,72,0.3);
          transition: all 0.3s ease;
          cursor: pointer;
        }
        .eat-dot.active {
          width: 24px;
          border-radius: 3px;
          background: #b5451b;
          border-color: #b5451b;
        }

        .arrow-btn {
          width: 44px; height: 44px;
          border-radius: 50%;
          border: 1.5px solid rgba(67,105,72,0.25);
          background: rgba(67,105,72,0.04);
          color: #436948;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.3s ease;
          cursor: pointer;
          font-size: 16px;
        }
        .arrow-btn:hover {
          background: #436948;
          border-color: #436948;
          color: #fff8f0;
          transform: scale(1.05);
        }
      `}</style>

      <section
        id="carte"
        ref={setSectionRef}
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

        {/* Ambient glow */}
        <div
          className="absolute top-1/2 left-0 w-[500px] h-[500px] -translate-y-1/2 pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(200,119,42,0.06) 0%, transparent 70%)" }}
        />

        {/* ── HEADER ────────────────────────────────────── */}
        <div className="relative z-10 px-6 md:px-16 xl:px-24 mb-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">

            <div>
              {/* Label */}
              <div className={`flex items-center gap-3 mb-4 ${inView ? "rv-up d1" : "opacity-0"}`}>
                <div className="h-px w-10" style={{ background: "#b5451b" }} />
                <span className="font-montserrat text-[10px] tracking-[0.28em] uppercase" style={{ color: "#b5451b" }}>
                  Notre Sélection
                </span>
              </div>

              {/* Headline */}
              <h2 className={`font-playfair leading-tight ${inView ? "rv-up d2" : "opacity-0"}`} style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", color: "#1a1208" }}>
                Ce que nous<br />
                <span className="italic" style={{ color: "#436948" }}>cuisinons pour vous</span>
              </h2>
            </div>

            {/* Arrow controls */}
            <div className={`hidden md:flex items-center gap-3 ${inView ? "rv-up d3" : "opacity-0"}`}>
              <button className="arrow-btn" onClick={() => scrollToIndex(Math.max(0, activeIndex - 1))}>←</button>
              <button className="arrow-btn" onClick={() => scrollToIndex(Math.min(categories.length - 1, activeIndex + 1))}>→</button>
            </div>
          </div>
        </div>

        {/* ── SLIDER ────────────────────────────────────── */}
        <div
          ref={trackRef}
          className={`eat-track relative z-10 ${isDragging ? "dragging" : ""} ${inView ? "rv-up d3" : "opacity-0"}`}
          style={{ paddingLeft: "clamp(24px, 6vw, 96px)", paddingRight: "clamp(24px, 6vw, 96px)" }}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
        >
          {categories.map((cat, i) => (
            <div
              key={cat.title}
              className="eat-card border"
              style={{
                width: "clamp(260px, 28vw, 380px)",
                height: "clamp(360px, 45vw, 500px)",
                borderColor: "rgba(67,105,72,0.1)",
                boxShadow: "0 10px 40px rgba(67,105,72,0.1)",
              }}
              onClick={() => scrollToIndex(i)}
            >
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                className="object-cover"
                draggable={false}
              />

              {/* Gradient + text */}
              <div className="card-content">
                <p className="font-playfair text-xl leading-snug mb-1.5" style={{ color: "#fff8f0" }}>
                  {cat.title}
                </p>
                <p className="font-montserrat text-xs leading-relaxed" style={{ color: "rgba(255,240,210,0.6)" }}>
                  {cat.sub}
                </p>
              </div>

              {/* Top shine */}
              <div
                className="absolute top-0 inset-x-0 h-px"
                style={{ background: "linear-gradient(90deg, transparent, rgba(200,119,42,0.3), transparent)" }}
              />

              {/* Category number */}
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "rgba(255,248,240,0.15)", backdropFilter: "blur(6px)" }}>
                <span className="font-montserrat text-[10px]" style={{ color: "rgba(255,248,240,0.7)" }}>0{i + 1}</span>
              </div>
            </div>
          ))}
        </div>

        {/* ── DOTS ──────────────────────────────────────── */}
        <div className="relative z-10 flex items-center justify-center gap-2 mt-10">
          {categories.map((_, i) => (
            <button
              key={i}
              className={`eat-dot ${i === activeIndex ? "active" : ""}`}
              onClick={() => scrollToIndex(i)}
              aria-label={`Aller à ${categories[i].title}`}
            />
          ))}
        </div>
      </section>
    </>
  );
}