import React, { useState, useRef } from "react";
import { WHATSAPP_NUMBER } from "../data/bundles.js";
import { spawnConfetti } from "../components/Confetti.jsx";

export default function DetailPage({ bundle, onBack, onAddToCart }) {
  const [imgIdx, setImgIdx] = useState(0);
  const [images, setImages] = useState(bundle.images);
  const fileRefs = [useRef(), useRef(), useRef()];
  const addBtnRef = useRef();

  if (!bundle) return null;
  const { theme } = bundle;
  const priceParsed    = parseInt(bundle.price.replace(/[₦,]/g, ""));
  const oldPriceParsed = parseInt(bundle.oldPrice.replace(/[₦,]/g, ""));
  const savePct        = Math.round((1 - priceParsed / oldPriceParsed) * 100);

  const orderNow = () => {
    const msg = `Hi! I'd like to order the *${bundle.name}* bundle (${bundle.price}) 💕`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const handleAddToCart = (e) => {
    const rect = addBtnRef.current?.getBoundingClientRect();
    if (rect) spawnConfetti(rect.left + rect.width / 2, rect.top);
    onAddToCart(bundle);
  };

  const handleImageUpload = (slotIdx, e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImages(prev => prev.map((img, i) => i === slotIdx ? url : img));
  };

  const prev = () => setImgIdx(i => (i - 1 + images.length) % images.length);
  const next = () => setImgIdx(i => (i + 1) % images.length);

  // Touch swipe
  let touchStartX = 0;
  const onTouchStart = e => { touchStartX = e.touches[0].clientX; };
  const onTouchEnd   = e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (dx > 50) prev(); else if (dx < -50) next();
  };

  return (
    <div className="detail-page" style={{background: theme.bg}}>
      {/* ── Gallery ── */}
      <div className="detail-gallery">
        <div className="detail-gallery-track" style={{transform:`translateX(-${imgIdx*100}%)`}}
          onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}
        >
          {images.map((src, i) => (
            <div key={i} className="detail-gallery-slide">
              <img src={src} alt={`${bundle.name} ${i+1}`} />
              {/* Per-slide upload button */}
              <button className="slide-upload-btn" onClick={() => fileRefs[i]?.current?.click()}>
                📷 Replace Photo {i+1}
              </button>
              <input
                type="file" accept="image/*"
                ref={fileRefs[i]}
                style={{display:"none"}}
                onChange={e => handleImageUpload(i, e)}
              />
            </div>
          ))}
        </div>

        {/* Arrows */}
        {images.length > 1 && <>
          <button className="gallery-arrow prev" onClick={prev}>‹</button>
          <button className="gallery-arrow next" onClick={next}>›</button>
        </>}

        {/* Back */}
        <button className="detail-back-btn" onClick={onBack}>←</button>
        <span className="detail-img-tag" style={{background:theme.primary}}>{bundle.tag}</span>
      </div>

      {/* Dots */}
      <div className="gallery-dots">
        {images.map((_,i) => (
          <div key={i} className={`gallery-dot ${i===imgIdx?"active":""}`}
            style={i===imgIdx ? {background:theme.primary} : {}}
            onClick={() => setImgIdx(i)} />
        ))}
      </div>

      {/* ── Body ── */}
      <div className="detail-body">
        <span className="detail-pill" style={{background:theme.tagBg,color:theme.tagColor}}>
          {bundle.emoji} {bundle.name}
        </span>
        <h1 className="detail-name">{bundle.name} Bundle</h1>
        <p className="detail-desc">{bundle.description}</p>

        <div className="price-row">
          <span className="detail-price" style={{color:theme.primary}}>{bundle.price}</span>
          <span className="detail-old-price">{bundle.oldPrice}</span>
          <span className="savings-badge">Save {savePct}%</span>
        </div>

        {/* Colors */}
        <div className="colors-section">
          <div className="colors-label">Available Colors</div>
          <div className="colors-row">
            {bundle.colors.map((c,i) => <div key={i} className="color-dot" style={{background:c}} title={c} />)}
          </div>
        </div>

        {/* Items */}
        <div className="items-card" style={{background:theme.cardBg}}>
          <div className="items-card-title" style={{color:theme.text}}>📦 What's Inside</div>
          {bundle.items.map((item,i) => (
            <div key={i} className="item-row">
              <span className="item-check" style={{color:theme.primary}}>✓</span>{item}
            </div>
          ))}
        </div>
      </div>

      {/* ── CTAs ── */}
      <div className="detail-btn-row">
        <button className="btn-secondary" style={{borderColor:theme.primary,color:theme.primary}} ref={addBtnRef} onClick={handleAddToCart}>
          🛒 Add to Cart
        </button>
        <button className="btn-primary" style={{flex:1,background:`linear-gradient(135deg,${theme.primary},${theme.secondary})`}} onClick={orderNow}>
          💬 Order Now
        </button>
      </div>
    </div>
  );
}
