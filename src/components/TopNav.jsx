import React from "react";
export default function TopNav({ cartCount, onMenuOpen, onSearch, onCartClick }) {
  return (
    <nav className="top-nav">
      <button className="icon-btn" onClick={onMenuOpen} aria-label="Menu">☰</button>
      <div className="logo-wrap">
        <span className="logo-main">Basheerah</span>
        <div className="logo-sub">HAIR HUGS 💗</div>
      </div>
      <div style={{display:"flex",gap:10,alignItems:"center"}}>
        <button className="icon-btn" onClick={onSearch} aria-label="Search">🔍</button>
        <div className="cart-wrap icon-btn" onClick={onCartClick} role="button">
          <span style={{fontSize:22}}>🛍</span>
          {cartCount > 0 && <div className="cart-badge">{cartCount}</div>}
        </div>
      </div>
    </nav>
  );
}
