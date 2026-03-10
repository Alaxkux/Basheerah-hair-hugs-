import React from "react";
import { WHATSAPP_NUMBER } from "../data/bundles.js";

export default function OrdersPage({ orders }) {
  const trackOrder = (order) => {
    const msg = `Hi! I'd like to track my order ${order.id} — ${order.bundle} 💕`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  if (!orders || orders.length === 0) return (
    <div className="page">
      <div className="page-header">My Orders 📋</div>
      <div className="empty-state">
        <div className="empty-icon">📦</div>
        <h3>No orders yet</h3>
        <p>Your orders will appear here after you shop!</p>
      </div>
    </div>
  );

  return (
    <div className="page">
      <div className="page-header">My Orders 📋</div>
      {orders.map((order, i) => (
        <div key={order.id} className="order-card" style={{animationDelay:`${i*0.07}s`}}>
          <div className="order-row">
            <div>
              <div className="order-id">{order.id}</div>
              <div className="order-date">{order.date} · {order.bundle}</div>
            </div>
            <span className={`order-status ${order.status.toLowerCase()}`}>{order.status}</span>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span style={{fontWeight:800,color:"var(--pink-deep)",fontSize:16}}>{order.price}</span>
            <button className="btn-view" style={{width:"auto",padding:"6px 16px"}} onClick={() => trackOrder(order)}>
              Track Order
            </button>
          </div>
        </div>
      ))}
      <p style={{textAlign:"center",padding:"20px",color:"var(--gray-light)",fontSize:13}}>
        All orders tracked via WhatsApp
      </p>
    </div>
  );
}
