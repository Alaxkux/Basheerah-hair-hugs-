import React, { useState, useCallback } from "react";
import TopNav     from "./components/TopNav.jsx";
import BottomNav  from "./components/BottomNav.jsx";
import Drawer     from "./components/Drawer.jsx";
import Toast      from "./components/Toast.jsx";
import HomePage    from "./pages/HomePage.jsx";
import BundlesPage from "./pages/BundlesPage.jsx";
import DetailPage  from "./pages/DetailPage.jsx";
import CartPage    from "./pages/CartPage.jsx";
import OrdersPage  from "./pages/OrdersPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import { WHATSAPP_NUMBER } from "./data/bundles.js";
import "./styles/global.css";
import "./styles/components.css";
import "./styles/hero.css";
import "./styles/detail.css";

export default function App() {
  const [activePage,     setActivePage]     = useState("home");
  const [selectedBundle, setSelectedBundle] = useState(null);
  const [cart,           setCart]           = useState([]);
  const [orders,         setOrders]         = useState([]);  // real orders only
  const [toast,          setToast]          = useState(null);
  const [menuOpen,       setMenuOpen]       = useState(false);
  const [searchOpen,     setSearchOpen]     = useState(false);

  const showToast = useCallback((msg) => {
    setToast(msg); setTimeout(() => setToast(null), 2600);
  }, []);

  /* ── Cart ── */
  const addToCart = useCallback((bundle) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === bundle.id);
      if (ex) return prev.map(i => i.id===bundle.id ? {...i,qty:i.qty+1} : i);
      return [...prev, {...bundle, qty:1}];
    });
    showToast(`${bundle.emoji} ${bundle.name} added to cart!`);
  }, [showToast]);

  const removeFromCart = useCallback((id) => setCart(prev => prev.filter(i => i.id!==id)), []);
  const updateQty      = useCallback((id, delta) => setCart(prev =>
    prev.map(i => i.id===id ? {...i, qty:Math.max(1, i.qty+delta)} : i)
  ), []);
  const cartCount = cart.reduce((s,i) => s+i.qty, 0);

  /* ── Orders — created when user actually checks out ── */
  const placeOrder = useCallback(() => {
    if (cart.length === 0) return;
    const newOrders = cart.map((item, idx) => ({
      id: `#BH-${String(Date.now()).slice(-4)}${idx}`,
      date: new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),
      status: "Processing",
      bundle: item.name,
      price: item.price,
      qty: item.qty,
    }));
    setOrders(prev => [...newOrders, ...prev]);
    setCart([]);
    showToast("🎉 Order placed! Check Orders tab");
    navigate("orders");
  }, [cart, showToast]);

  /* ── WhatsApp ── */
  const openWhatsApp = useCallback((msg = "Hi! I'd like to shop your bundles 💕") => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  }, []);

  /* ── Navigation ── */
  const navigate = useCallback((page) => {
    setActivePage(page);
    if (page !== "bundles") setSearchOpen(false);
    window.scrollTo({top:0,behavior:"smooth"});
  }, []);

  const handleSearch = () => { setSearchOpen(s => !s); setActivePage("bundles"); };

  return (
    <div className="app-shell">
      {/* Drawer */}
      {menuOpen && (
        <Drawer onClose={() => setMenuOpen(false)} onNavigate={navigate} onWhatsApp={openWhatsApp} />
      )}

      {/* Top nav */}
      <TopNav
        cartCount={cartCount}
        onMenuOpen={() => setMenuOpen(true)}
        onSearch={handleSearch}
        onCartClick={() => navigate("cart")}
      />

      {/* Pages */}
      {activePage === "home"    && <HomePage    onNavigate={navigate} onSelectBundle={setSelectedBundle} />}
      {activePage === "bundles" && <BundlesPage searchOpen={searchOpen} onSelectBundle={setSelectedBundle} onNavigate={navigate} />}
      {activePage === "detail"  && <DetailPage  bundle={selectedBundle} onBack={() => navigate("bundles")} onAddToCart={addToCart} />}
      {activePage === "cart"    && <CartPage    cart={cart} onUpdateQty={updateQty} onRemove={removeFromCart} onNavigate={navigate} onPlaceOrder={placeOrder} />}
      {activePage === "orders"  && <OrdersPage  orders={orders} />}
      {activePage === "profile" && <ProfilePage onNavigate={navigate} orderCount={orders.length} />}

      {/* Floating cart CTA when items in cart and not on cart page */}
      {cartCount > 0 && activePage !== "cart" && activePage !== "detail" && (
        <button className="floating-cart" onClick={() => navigate("cart")}>
          🛒 {cartCount} item{cartCount>1?"s":""} · View Cart
        </button>
      )}

      {/* Bottom nav */}
      <BottomNav activePage={activePage} onNavigate={navigate} />

      {/* Toast */}
      <Toast message={toast} />
    </div>
  );
}
