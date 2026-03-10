import React from "react";
import { WHATSAPP_NUMBER } from "../data/bundles.js";

export default function CartPage({ cart, onUpdateQty, onRemove, onNavigate, onPlaceOrder }) {
  const total = cart.reduce((s,i) => s + parseInt(i.price.replace(/[₦,]/g,"")) * i.qty, 0);

  const checkout = () => {
    const lines = cart.map(i => `• ${i.name} x${i.qty} — ${i.price}`).join("\n");
    const msg = `Hi! I'd like to order:\n${lines}\n\nTotal: ₦${total.toLocaleString()} 💕`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
    // Also record the order in-app
    onPlaceOrder && onPlaceOrder();
  };

  if (cart.length === 0) return (
    <div className="page">
      <div className="page-header">My Cart 🛒</div>
      <div className="empty-state">
        <div className="empty-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Add some beautiful bundles!</p>
        <button className="btn-primary" onClick={() => onNavigate("bundles")}>Browse Bundles</button>
      </div>
    </div>
  );

  return (
    <div className="page">
      <div className="page-header">My Cart 🛒</div>
      {cart.map(item => (
        <div key={item.id} className="cart-item">
          <img src={item.images[0]} alt={item.name} className="cart-item-img" />
          <div className="cart-item-info">
            <div className="cart-item-name">{item.name}</div>
            <div className="cart-item-price" style={{color:item.theme.primary}}>{item.price}</div>
            <div className="qty-row">
              <button className="qty-btn" onClick={() => onUpdateQty(item.id,-1)}>−</button>
              <span className="qty-value">{item.qty}</span>
              <button className="qty-btn" onClick={() => onUpdateQty(item.id,+1)}>+</button>
            </div>
          </div>
          <button className="remove-btn" onClick={() => onRemove(item.id)}>🗑</button>
        </div>
      ))}
      <div style={{height:130}} />
      <div className="cart-footer">
        <div className="total-row"><span>Total</span><span>₦{total.toLocaleString()}</span></div>
        <button className="btn-primary full" onClick={checkout}>💬 Checkout via WhatsApp</button>
      </div>
    </div>
  );
}
