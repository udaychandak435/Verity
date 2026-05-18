import Head from 'next/head';
import Link from 'next/link';
import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import { useState, useEffect } from 'react';

const properties = [
  { id:1, emoji:'🏪', title:'Ground floor retail shop', loc:'Pune', locFull:'FC Road, Pune', sqft:'650 sq ft', type:'Retail shop', furnish:'Furnished', rent:55000, tags:['3yr commercial lease'], badge:'green' },
  { id:2, emoji:'🏢', title:'2nd floor office space', loc:'Pune', locFull:'Baner, Pune', sqft:'1200 sq ft', type:'Office space', furnish:'Semi-furnished', rent:80000, tags:['2yr commercial lease'], badge:'green' },
  { id:3, emoji:'🍽️', title:'Restaurant-ready space', loc:'Pune', locFull:'Koregaon Park, Pune', sqft:'900 sq ft', type:'Restaurant', furnish:'Furnished', rent:110000, tags:['5yr commercial lease'], badge:'green' },
  { id:4, emoji:'📦', title:'Warehouse with loading dock', loc:'Pune', locFull:'Chakan, Pune', sqft:'4000 sq ft', type:'Warehouse', furnish:'Unfurnished', rent:95000, tags:[], badge:'amber' },
  { id:5, emoji:'🏪', title:'Corner shop, high footfall', loc:'Pune', locFull:'Aundh, Pune', sqft:'400 sq ft', type:'Retail shop', furnish:'Furnished', rent:38000, tags:[], badge:'green' },
  { id:6, emoji:'💼', title:'Premium co-working floor', loc:'Mumbai', locFull:'Andheri West, Mumbai', sqft:'2500 sq ft', type:'Office space', furnish:'Furnished', rent:140000, tags:[], badge:'green' },
  { id:7, emoji:'🛍️', title:'Mall kiosk space', loc:'Bangalore', locFull:'Indiranagar, Bangalore', sqft:'200 sq ft', type:'Retail shop', furnish:'Semi-furnished', rent:65000, tags:[], badge:'green' },
  { id:8, emoji:'🏗️', title:'IT park office unit', loc:'Hyderabad', locFull:'Hitec City, Hyderabad', sqft:'1800 sq ft', type:'Office space', furnish:'Furnished', rent:72000, tags:[], badge:'green' },
];

export default function Rentals() {
  const [search, setSearch] = useState('');
  const [loc, setLoc] = useState('');
  const [budget, setBudget] = useState('');
  const [type, setType] = useState('');
  const [furnish, setFurnish] = useState('');
  const [view, setView] = useState('grid');

  useEffect(() => {
    document.querySelectorAll('.reveal').forEach(el => {
      (el as HTMLElement).style.opacity = '0';
      (el as HTMLElement).style.transform = 'translateY(20px)';
      (el as HTMLElement).style.transition = 'opacity .5s ease,transform .5s ease';
    });
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          (e.target as HTMLElement).style.opacity = '1';
          (e.target as HTMLElement).style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const filtered = properties.filter(p => {
    const s = search.toLowerCase();
    if (s && !p.title.toLowerCase().includes(s) && !p.locFull.toLowerCase().includes(s)) return false;
    if (loc && p.loc !== loc) return false;
    if (type && p.type !== type) return false;
    if (furnish && p.furnish !== furnish) return false;
    if (budget) {
      const [mn, mx] = budget.split('-').map(Number);
      if (p.rent < mn || p.rent > mx) return false;
    }
    return true;
  });

  return (
    <>
      <Head><title>Explore Listings — VERITY</title></Head>
      <Nav />
      <div className="page-hero">
        <div className="section-tag">Browse Commercial Properties</div>
        <h1 className="ani-1">Explore commercial listings</h1>
        <p className="ani-2">Every commercial property is Aadhaar-verified. Every lease is on-chain. Zero fraud.</p>
      </div>
      <div className="page-wrap">
        <div className="filter-bar ani-2">
          <div className="search-input-wrap">
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="Search by location or name..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select value={loc} onChange={e => setLoc(e.target.value)}>
            <option value="">All locations</option>
            <option>Pune</option><option>Mumbai</option><option>Bangalore</option><option>Hyderabad</option><option>Delhi</option>
          </select>
          <select value={budget} onChange={e => setBudget(e.target.value)}>
            <option value="">Any budget</option>
            <option value="0-30000">Under ₹30k/mo</option>
            <option value="30000-80000">₹30k–₹80k</option>
            <option value="80000-999999">Above ₹80k</option>
          </select>
          <select value={type} onChange={e => setType(e.target.value)}>
            <option value="">All types</option>
            <option>Retail shop</option><option>Office space</option><option>Warehouse</option><option>Restaurant</option>
          </select>
          <select value={furnish} onChange={e => setFurnish(e.target.value)}>
            <option value="">Any furnishing</option>
            <option>Furnished</option><option>Semi-furnished</option><option>Unfurnished</option>
          </select>
        </div>

        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20,flexWrap:'wrap',gap:10}}>
          <div style={{fontSize:'0.85rem',color:'var(--muted)'}}><span>{filtered.length}</span> listings found</div>
          <div className="tabs" style={{marginBottom:0}}>
            <button className={`tab${view==='grid'?' active':''}`} onClick={() => setView('grid')}>Grid</button>
            <button className={`tab${view==='list'?' active':''}`} onClick={() => setView('list')}>List</button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div style={{textAlign:'center',padding:'48px 0'}}>
            <div style={{fontSize:'3rem',marginBottom:12}}>🔍</div>
            <h3 style={{marginBottom:8}}>No listings found</h3>
            <p>Try adjusting your filters</p>
          </div>
        ) : (
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))',gap:24,marginBottom:48}}>
            {filtered.map(p => (
              <div key={p.id} className="prop-card reveal" onClick={() => window.location.href='/pages/property-detail'}>
                <div className="prop-img">
                  <div className="prop-img-placeholder">{p.emoji}</div>
                  <div className="prop-img-overlay">
                    <span className={`badge badge-${p.badge}`}>{p.badge==='green'?'✓ Verified':'Pending'}</span>
                  </div>
                </div>
                <div className="prop-body">
                  <div className="prop-title">{p.title}</div>
                  <div className="prop-loc">📍 {p.locFull}</div>
                  <div className="prop-meta">
                    <span className="prop-meta-tag">{p.sqft}</span>
                    <span className="prop-meta-tag">{p.type}</span>
                    <span className="prop-meta-tag">{p.furnish}</span>
                    {p.tags.map(t => <span key={t} className="prop-meta-tag">{t}</span>)}
                  </div>
                  <div className="prop-foot">
                    <div className="prop-price">₹{p.rent.toLocaleString('en-IN')}<span>/month</span></div>
                    <Link href="/pages/property-detail" className="btn btn-primary btn-sm" onClick={e => e.stopPropagation()}>View</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
