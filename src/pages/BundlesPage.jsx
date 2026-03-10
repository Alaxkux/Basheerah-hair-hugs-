import React, { useState } from "react";
import BundleGrid from "../components/BundleGrid.jsx";
import { bundles } from "../data/bundles.js";

export default function BundlesPage({ searchOpen, onSelectBundle, onNavigate }) {
  const [query, setQuery] = useState("");
  const filtered = bundles.filter(b =>
    b.name.toLowerCase().includes(query.toLowerCase()) ||
    b.description.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <div className="page">
      <div className="page-header">All Bundles 🎀</div>
      {searchOpen && (
        <div className="search-bar">
          <span>🔍</span>
          <input placeholder="Search bundles…" value={query} onChange={e => setQuery(e.target.value)} autoFocus />
          {query && <button className="clear-btn" onClick={() => setQuery("")}>✕</button>}
        </div>
      )}
      {filtered.length > 0
        ? <BundleGrid bundles={filtered} onSelect={(b) => { onSelectBundle(b); onNavigate("detail"); }} />
        : <div className="empty-state"><div className="empty-icon">🔍</div><h3>No bundles found</h3><p>Try a different search</p></div>
      }
      <div style={{height:16}} />
    </div>
  );
}
