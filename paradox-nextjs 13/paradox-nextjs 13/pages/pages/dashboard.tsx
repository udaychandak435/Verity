import Head from 'next/head';
import Link from 'next/link';
import Nav from '../../components/Nav';
import { useState } from 'react';
import { useUser } from '../../context/UserContext';

export default function Dashboard() {
  const [panel, setPanel] = useState('lessee');
  const { user } = useUser();
  const firstName = user.name ? user.name.split(' ')[0] : 'there';

  return (
    <>
      <Head><title>Dashboard — VERITY</title></Head>
      <Nav />
      <div className="dash-wrap">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sidebar-logo" style={{display:'flex',alignItems:'center',gap:8}}><img src="/verity-logo.png" alt="Verity" width={24} height={24} style={{objectFit:'contain'}} />VERITY</div>
          <button className={`sb-item${panel==='lessee'?'':''}`} onClick={() => setPanel('lessee')}><span className="sb-icon">⬛</span>Dashboard</button>
          <button className={`sb-item${panel==='lessee'?' act':''}`} onClick={() => setPanel('lessee')}><span className="sb-icon">🏢</span>My Leases</button>
          <button className={`sb-item${panel==='lessor'?' act':''}`} onClick={() => setPanel('lessor')}><span className="sb-icon">🔑</span>My Properties</button>
          <button className={`sb-item${panel==='agreements'?' act':''}`} onClick={() => setPanel('agreements')}><span className="sb-icon">📄</span>Agreements</button>
          <div className="sb-sep"></div>
          <Link href="/pages/create-agreement" className="sb-item"><span className="sb-icon">+</span>Create Lease</Link>
          <Link href="/pages/rentals" className="sb-item"><span className="sb-icon">🔍</span>Browse Listings</Link>
          <Link href="/pages/notifications" className="sb-item"><span className="sb-icon">🔔</span>Notifications</Link>
          <div className="sb-sep"></div>
          <Link href="/pages/profile" className="sb-item"><span className="sb-icon">👤</span>Profile</Link>
          <Link href="/pages/verify" className="sb-item"><span className="sb-icon">✓</span>Verify Contract</Link>
        </aside>

        {/* MAIN */}
        <main className="dash-main">
          <div className="flex-between mb-32">
            <div><h2 style={{fontSize:'1.4rem',marginBottom:2}}>Good morning, {firstName} 👋</h2><p>Here&apos;s your commercial lease overview</p></div>
            <div style={{display:'flex',gap:10,alignItems:'center',flexWrap:'wrap'}}>
              <span className="badge badge-green" style={{padding:'7px 14px'}}>✓ KYC Verified</span>
              <Link href="/pages/create-agreement" className="btn btn-primary btn-sm">+ New Lease</Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid-4 mb-32">
            <div className="stat-card"><div className="lbl">Active leases</div><div className="val">2</div><div className="sub">Both on-chain ✓</div></div>
            <div className="stat-card"><div className="lbl">Deposit in escrow</div><div className="val">₹8.5L</div><div className="sub">Smart contract locked</div></div>
            <div className="stat-card"><div className="lbl">Next payment due</div><div className="val" style={{fontSize:'1.4rem'}}>Jan 1</div><div className="sub" style={{color:'var(--amber)'}}>5 days away</div></div>
            <div className="stat-card"><div className="lbl">Reputation score</div><div className="val" style={{color:'var(--brand)'}}>94</div><div className="sub">Top 10% of lessees</div></div>
          </div>

          {/* Tabs */}
          <div className="tabs mb-24">
            <button className={`tab${panel==='lessee'?' active':''}`} onClick={() => setPanel('lessee')}>My Leases (as Lessee)</button>
            <button className={`tab${panel==='lessor'?' active':''}`} onClick={() => setPanel('lessor')}>My Properties (as Lessor)</button>
            <button className={`tab${panel==='agreements'?' active':''}`} onClick={() => setPanel('agreements')}>All Agreements</button>
          </div>

          {/* TENANT PANEL */}
          {panel === 'lessee' && (
            <div>
              <div style={{display:'flex',flexDirection:'column',gap:16,marginBottom:32}}>
                {[
                  {emoji:'🏪',title:'Ground floor retail shop',loc:'FC Road, Pune',lease:'3yr lease',started:'Aug 2024',rent:'₹55,000/mo',deposit:'₹3.5L',badge:'green',status:'Active'},
                  {emoji:'🏢',title:'2nd floor office space',loc:'Baner, Pune',lease:'2yr lease',started:'Oct 2024',rent:'₹80,000/mo',deposit:'₹5L',badge:'green',status:'Active'},
                  {emoji:'🍽️',title:'Restaurant space, Koregaon Park',loc:'Koregaon Park, Pune',lease:'Ended',started:'March 2024',rent:'₹95,000/mo',deposit:null,badge:'gray',status:'Completed',dimmed:true},
                ].map((item,i) => (
                  <div key={i} className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:16,opacity:item.dimmed?0.7:1}}>
                    <div style={{display:'flex',gap:16,alignItems:'center'}}>
                      <div style={{width:52,height:52,borderRadius:12,background:i===0?'var(--brand-light)':'var(--bg2)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.5rem'}}>{item.emoji}</div>
                      <div>
                        <div style={{fontFamily:'\'Clash Display\',sans-serif',fontWeight:700,fontSize:'0.95rem',marginBottom:2}}>{item.title}</div>
                        <div style={{fontSize:'0.78rem',color:'var(--muted)'}}>📍 {item.loc} · {item.lease} · {item.started.includes('Ended')?'Ended':('Started '+item.started)}</div>
                      </div>
                    </div>
                    <div style={{display:'flex',gap:12,alignItems:'center',flexWrap:'wrap'}}>
                      <div style={{textAlign:'right'}}>
                        <div style={{fontFamily:'\'Clash Display\',sans-serif',fontWeight:700}}>{item.rent}</div>
                        {item.deposit ? <div style={{fontSize:'0.72rem',color:'var(--muted)'}}>Deposit: {item.deposit} in escrow</div> : <div style={{fontSize:'0.72rem',color:'var(--brand)'}}>Deposit returned ✓</div>}
                      </div>
                      <span className={`badge badge-${item.badge}`}>{item.status}</span>
                      <Link href="/pages/property-detail" className="btn btn-outline btn-sm">View</Link>
                      {item.status !== 'Completed' && <Link href="/pages/agreement-preview" className="btn btn-primary btn-sm">Agreement</Link>}
                      {item.status === 'Completed' && <Link href="/pages/agreement-preview" className="btn btn-outline btn-sm">View</Link>}
                    </div>
                  </div>
                ))}
              </div>

              <h3 style={{marginBottom:16}}>Recent lease payments</h3>
              <div className="card">
                <table style={{width:'100%',borderCollapse:'collapse',fontSize:'0.85rem'}}>
                  <thead><tr style={{borderBottom:'1px solid var(--border)'}}>
                    {['Property','Amount','Date','Status','Chain proof'].map(h=>(
                      <th key={h} style={{textAlign:'left',padding:'10px 12px',fontSize:'0.72rem',color:'var(--muted)',fontWeight:700,textTransform:'uppercase'}}>{h}</th>
                    ))}
                  </tr></thead>
                  <tbody>
                    {[
                      {prop:'FC Road shop',amt:'₹55,000',date:'Dec 1, 2024',hash:'0x7f3a...b2e1'},
                      {prop:'Baner office',amt:'₹80,000',date:'Dec 1, 2024',hash:'0x9c1b...d4a7'},
                      {prop:'FC Road shop',amt:'₹55,000',date:'Nov 1, 2024',hash:'0x4e8c...f9b3'},
                    ].map((r,i) => (
                      <tr key={i} style={{borderBottom:i<2?'1px solid var(--border)':'none'}}>
                        <td style={{padding:12}}>{r.prop}</td>
                        <td style={{padding:12,fontWeight:700}}>{r.amt}</td>
                        <td style={{padding:12,color:'var(--muted)'}}>{r.date}</td>
                        <td style={{padding:12}}><span className="badge badge-green">Confirmed</span></td>
                        <td style={{padding:12}}><a href="#" style={{fontSize:'0.75rem',color:'var(--brand)',fontFamily:'monospace'}}>{r.hash}</a></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* LANDLORD PANEL */}
          {panel === 'lessor' && (
            <div style={{display:'flex',flexDirection:'column',gap:16}}>
              {[
                {emoji:'🏪',title:'Ground floor retail shop',loc:'FC Road, Pune',status:'Occupied',badge:'green',link:'property-detail'},
                {emoji:'📦',title:'Warehouse, Chakan',loc:'Chakan, Pune',status:'Vacant',badge:'amber',link:'rentals'},
              ].map((item,i)=>(
                <div key={i} className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:16}}>
                  <div style={{display:'flex',gap:16,alignItems:'center'}}>
                    <div style={{width:52,height:52,borderRadius:12,background:i===0?'var(--brand-light)':'var(--bg2)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.5rem'}}>{item.emoji}</div>
                    <div>
                      <div style={{fontFamily:'\'Clash Display\',sans-serif',fontWeight:700,fontSize:'0.95rem',marginBottom:2}}>{item.title}</div>
                      <div style={{fontSize:'0.78rem',color:'var(--muted)'}}>📍 {item.loc}</div>
                    </div>
                  </div>
                  <div style={{display:'flex',gap:12,alignItems:'center'}}>
                    <span className={`badge badge-${item.badge}`}>{item.status}</span>
                    <Link href={`/pages/${item.link}`} className="btn btn-outline btn-sm">View listing</Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* AGREEMENTS PANEL */}
          {panel === 'agreements' && (
            <div style={{display:'flex',flexDirection:'column',gap:12}}>
              {[
                {id:'AGR-2024-FC-001',title:'FC Road Shop',parties:'Ramesh Sharma (Lessor) ↔ Priya Mehta (Lessee)',period:'Aug 2024 – Jul 2027',badge:'green',status:'Active'},
                {id:'AGR-2024-BNR-002',title:'Baner Office',parties:'Ramesh Sharma (Lessor) ↔ Priya Mehta (Lessee)',period:'Oct 2024 – Sep 2026',badge:'green',status:'Active'},
                {id:'AGR-2023-KP-003',title:'Koregaon Park',parties:'Ramesh Sharma (Lessor) ↔ Priya Mehta (Lessee)',period:'Jan 2023 – Mar 2024',badge:'gray',status:'Completed'},
              ].map(a=>(
                <div key={a.id} className="card flex-between">
                  <div>
                    <div style={{fontWeight:700,marginBottom:2}}>{a.id} · {a.title}</div>
                    <div style={{fontSize:'0.78rem',color:'var(--muted)'}}>{a.parties} · {a.period}</div>
                  </div>
                  <div style={{display:'flex',gap:8}}>
                    <span className={`badge badge-${a.badge}`}>{a.status}</span>
                    <Link href="/pages/agreement-preview" className={`btn btn-sm ${a.status==='Active'?'btn-primary':'btn-outline'}`}>View</Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Upcoming actions */}
          <div style={{marginTop:32}}>
            <h3 style={{marginBottom:16}}>Upcoming lease payments</h3>
            <div style={{display:'flex',flexDirection:'column',gap:10}}>
              {[
                {title:'Lease payment due — FC Road shop',desc:'₹55,000 lease payment due on January 1, 2025'},
                {title:'Lease payment due — Baner office',desc:'₹80,000 lease payment due on January 1, 2025'},
              ].map((a,i)=>(
                <div key={i} className="card flex-between" style={{borderLeft:'4px solid var(--brand)',borderRadius:'0 var(--radius) var(--radius) 0'}}>
                  <div>
                    <div style={{fontWeight:700,fontSize:'0.9rem',marginBottom:2}}>{a.title}</div>
                    <div style={{fontSize:'0.78rem',color:'var(--muted)'}}>{a.desc}</div>
                  </div>
                  <button onClick={() => alert('Payment processed on-chain!')} className="btn btn-primary btn-sm">Pay now</button>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
