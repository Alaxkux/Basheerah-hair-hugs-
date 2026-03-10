import React, { useEffect, useRef } from "react";
import BundleGrid from "../components/BundleGrid.jsx";
import { bundles, WHATSAPP_NUMBER } from "../data/bundles.js";

export default function HomePage({ onNavigate, onSelectBundle }) {
  const waMsg = "Hi! I'd like to shop your bundles 💕";
  const heroRef = useRef(null);

  // Intersection Observer for scroll-reveal
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("revealed"); obs.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="page">
      {/* ── Hero ── */}
      <section className="hero" ref={heroRef}>
        <div className="hero-blob" />
        <div className="hero-blob-2" />
        <span className="hero-star" style={{top:18,left:"38%",animationDelay:"0s"}}>✦</span>
        <span className="hero-star" style={{top:52,left:"54%",animationDelay:"0.7s"}}>✦</span>
        <span className="hero-star" style={{top:8,left:"62%",animationDelay:"1.3s"}}>★</span>
        <div className="hero-text">
          <h1 className="hero-title">Transform Your<em>Hair Game</em></h1>
          <p className="hero-subtitle">Hair-friendly, Stylish<br />&amp; Made With Love 💗</p>
          <button className="btn-primary" onClick={() => onNavigate("bundles")}>Shop All Bundles</button>
        </div>
        <div className="hero-img-wrap">
          <img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80" alt="Hair accessories" loading="eager" />
        </div>
      </section>

      {/* ── Bundles ── */}
      <div className="section-header reveal">
        <span className="section-title">Our Bundles ✨</span>
        <button className="view-all-btn" onClick={() => onNavigate("bundles")}>View All →</button>
      </div>
      <BundleGrid bundles={bundles} onSelect={(b) => { onSelectBundle(b); onNavigate("detail"); }} />

      {/* ── Trust bar ── */}
      <div className="trust-bar reveal" style={{marginTop:16}}>
        {[["💗","Quality"],["🌿","Hair Friendly"],["🚚","Fast Delivery"]].map(([icon,label]) => (
          <div key={label} className="trust-item">
            <span className="trust-icon">{icon}</span>{label}
          </div>
        ))}
      </div>

      {/* ── WhatsApp bar ── */}
      <div className="wa-bar reveal" onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMsg)}`,"_blank")}>
        <div className="wa-icon">📱</div>
        <div className="wa-text"><div className="wa-title">Order on WhatsApp</div><div className="wa-number">09019836350</div></div>
        <div className="wa-arrow">→</div>
      </div>
      <div style={{height:20}} />
    </div>
  );
}
