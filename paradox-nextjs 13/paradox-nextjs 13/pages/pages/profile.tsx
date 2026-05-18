import Head from 'next/head';
import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import { useState } from 'react';
import { useUser } from '../../context/UserContext';
import { UserProfile } from '../../context/UserContext';

const STATES = ['Maharashtra', 'Karnataka', 'Tamil Nadu', 'Telangana', 'Delhi', 'Gujarat', 'Rajasthan', 'Uttar Pradesh', 'West Bengal', 'Madhya Pradesh', 'Punjab', 'Haryana', 'Kerala', 'Andhra Pradesh', 'Odisha'];
const PROP_TYPES = ['Retail shop', 'Office space', 'Warehouse', 'Restaurant', 'Plot / Land', 'Showroom', 'Co-working space'];
const AREAS = ['Under 500 sq ft', '500–1000 sq ft', '1000–2500 sq ft', '2500+ sq ft'];

export default function Profile() {
  const { user, saveUser } = useUser();
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  // Local editable copy
  const [draft, setDraft] = useState<UserProfile>(user);

  const startEdit = () => { setDraft(user); setEditing(true); };
  const cancelEdit = () => { setEditing(false); };

  const set = (key: keyof UserProfile) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setDraft(prev => ({ ...prev, [key]: e.target.value }));

  const save = () => {
    saveUser({ ...draft });
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const initials = user.name
    ? user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
    : '?';

  const d = editing ? draft : user;

  return (
    <>
      <Head><title>Profile — VERITY</title></Head>
      <Nav />
      <div className="page-hero">
        <div className="section-tag">My Account</div>
        <h1 className="ani-1">Profile</h1>
      </div>
      <div className="page-wrap">
        <div className="grid-2" style={{ alignItems: 'start' }}>
          {/* LEFT */}
          <div>
            {/* Avatar card */}
            <div className="card mb-24 ani-1" style={{ textAlign: 'center', padding: 32 }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--brand-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Clash Display',sans-serif", fontWeight: 700, fontSize: '1.8rem', color: 'var(--brand)', margin: '0 auto 14px' }}>{initials}</div>
              <div style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 700, fontSize: '1.2rem', marginBottom: 4 }}>{user.name}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginBottom: 14 }}>{user.email} · {user.mobile}</div>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 20 }}>
                <span className="badge badge-green">✓ Aadhaar Verified</span>
                <span className="badge badge-brand">⭐ 4.9 Rating</span>
                <span className="badge badge-amber">2 Active Leases</span>
              </div>
              <button onClick={editing ? cancelEdit : startEdit} className="btn btn-outline btn-sm" style={{ width: '100%', justifyContent: 'center' }}>
                {editing ? 'Cancel' : 'Edit Profile'}
              </button>
            </div>

            {/* Personal details */}
            <div className="card mb-24 ani-2">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <h3 style={{ fontSize: '1rem' }}>Personal details</h3>
                {editing && <button onClick={save} className="btn btn-primary btn-sm">Save changes</button>}
              </div>
              {saved && (
                <div style={{ background: '#D1FAE5', border: '1px solid #6EE7B7', color: '#065F46', padding: '10px 14px', borderRadius: 10, marginBottom: 14, fontSize: '0.82rem', fontWeight: 600 }}>
                  ✓ Profile saved — auto-filled in new agreements
                </div>
              )}
              <div className="form-row">
                <div className="form-group"><label>Full name</label><input value={d.name} onChange={set('name')} disabled={!editing} /></div>
                <div className="form-group"><label>Age</label><input type="number" value={d.age} onChange={set('age')} disabled={!editing} /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label>Mobile number</label><input value={d.mobile} onChange={set('mobile')} disabled={!editing} /></div>
                <div className="form-group"><label>Email address</label><input value={d.email} onChange={set('email')} disabled={!editing} /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label>Date of birth</label><input type="date" value={d.dob} onChange={set('dob')} disabled={!editing} /></div>
                <div className="form-group"><label>Gender</label>
                  <select value={d.gender} onChange={set('gender')} disabled={!editing}>
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group"><label>Aadhaar number</label><input value={d.aadhaar} onChange={set('aadhaar')} disabled={!editing} /></div>
                <div className="form-group"><label>PAN number</label><input value={d.pan} onChange={set('pan')} disabled={!editing} /></div>
              </div>
              <div className="form-group"><label>Occupation</label><input value={d.occ} onChange={set('occ')} disabled={!editing} /></div>
              <div className="form-group"><label>Permanent address</label><textarea value={d.addr} onChange={set('addr')} disabled={!editing}></textarea></div>
              <div className="form-row">
                <div className="form-group"><label>Pincode</label><input value={d.pin} onChange={set('pin')} disabled={!editing} /></div>
                <div className="form-group"><label>State</label>
                  <select value={d.state} onChange={set('state')} disabled={!editing}>
                    {STATES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* Property details */}
            <div className="card mb-24 ani-3">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div>
                  <h3 style={{ fontSize: '1rem', marginBottom: 2 }}>My Property details</h3>
                  <p style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Auto-filled in agreements you create</p>
                </div>
                {editing && <span style={{ fontSize: '0.72rem', background: 'var(--brand-pale)', color: 'var(--brand)', padding: '4px 10px', borderRadius: 20, fontWeight: 600 }}>Editing</span>}
              </div>
              <div className="form-group"><label>Property type</label>
                <select value={d.pType} onChange={set('pType')} disabled={!editing}>
                  {PROP_TYPES.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div className="form-row">
                <div className="form-group"><label>Building / Society name</label><input value={d.pBldg} onChange={set('pBldg')} disabled={!editing} placeholder="e.g. Green Business Park" /></div>
                <div className="form-group"><label>Unit / Shop number</label><input value={d.pUnit} onChange={set('pUnit')} disabled={!editing} placeholder="e.g. Shop No. 12" /></div>
              </div>
              <div className="form-group"><label>Full property address</label><textarea value={d.pAddr} onChange={set('pAddr')} disabled={!editing} placeholder="Shop number, building, street, area, city"></textarea></div>
              <div className="form-row">
                <div className="form-group"><label>Locality</label><input value={d.pLoc} onChange={set('pLoc')} disabled={!editing} placeholder="e.g. FC Road" /></div>
                <div className="form-group"><label>Pincode</label><input value={d.pPin} onChange={set('pPin')} disabled={!editing} placeholder="411004" maxLength={6} /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label>District</label><input value={d.pDist} onChange={set('pDist')} disabled={!editing} placeholder="Pune" /></div>
                <div className="form-group"><label>State</label>
                  <select value={d.pState} onChange={set('pState')} disabled={!editing}>
                    {STATES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group"><label>Property area</label>
                <select value={d.pArea} onChange={set('pArea')} disabled={!editing}>
                  {AREAS.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div>
            <div className="card mb-24 ani-2">
              <h3 style={{ fontSize: '1rem', marginBottom: 16 }}>KYC documents</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { icon: '🪪', title: 'Aadhaar card', sub: `${user.aadhaar} · Verified via UIDAI`, badge: 'green', label: '✓ Verified', bg: 'var(--brand-pale)', border: 'var(--brand-light)' },
                  { icon: '📋', title: 'PAN card', sub: user.pan, badge: 'green', label: '✓ Verified', bg: 'var(--bg2)', border: 'var(--border)' },
                  { icon: '🏦', title: 'Bank account', sub: 'Link your bank account', badge: 'amber', label: 'Pending', bg: 'var(--bg2)', border: 'var(--border)' },
                ].map(doc => (
                  <div key={doc.title} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, background: doc.bg, border: `1px solid ${doc.border}`, borderRadius: 10 }}>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <span style={{ fontSize: '1.2rem' }}>{doc.icon}</span>
                      <div><div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{doc.title}</div><div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{doc.sub}</div></div>
                    </div>
                    <span className={`badge badge-${doc.badge}`}>{doc.label}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 10 }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <span style={{ fontSize: '1.2rem' }}>🔗</span>
                    <div><div style={{ fontWeight: 600, fontSize: '0.88rem' }}>Crypto wallet</div><div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>Not connected yet</div></div>
                  </div>
                  <button onClick={() => alert('Wallet connect coming soon!')} className="btn btn-sm" style={{ background: '#F59E0B', color: '#fff', border: 'none', padding: '6px 14px' }}>Connect</button>
                </div>
              </div>
            </div>

            <div className="card mb-24 ani-3">
              <h3 style={{ fontSize: '1rem', marginBottom: 16 }}>Reputation score</h3>
              <div style={{ textAlign: 'center', marginBottom: 20 }}>
                <div style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 700, fontSize: '3rem', color: 'var(--brand)' }}>94</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>out of 100 · Top 10% of users</div>
              </div>
              {[
                { label: 'Payment punctuality', val: '100%', w: '100%' },
                { label: 'Lease completions', val: '3 of 3', w: '100%' },
                { label: 'Dispute rate', val: '0%', w: '4%' },
              ].map(b => (
                <div key={b.label} style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: 4 }}><span>{b.label}</span><span style={{ fontWeight: 700 }}>{b.val}</span></div>
                  <div style={{ height: 6, background: 'var(--bg2)', borderRadius: 3 }}><div style={{ height: '100%', width: b.w, background: 'var(--brand)', borderRadius: 3 }}></div></div>
                </div>
              ))}
            </div>

            <div className="card ani-4">
              <h3 style={{ fontSize: '1rem', marginBottom: 16 }}>Account security</h3>
              <div className="tl">
                {[
                  { title: 'Email verified', desc: user.email, done: true },
                  { title: 'Mobile verified', desc: user.mobile, done: true },
                  { title: 'Aadhaar KYC', desc: 'Verified with UIDAI', done: true },
                  { title: '2FA not enabled', desc: null, done: false, last: true },
                ].map((item, i) => (
                  <div key={i} className="tl-item" style={item.last ? { paddingBottom: 0 } : {}}>
                    <div className={`tl-dot${item.done ? ' done' : ''}`} style={!item.done ? { borderColor: 'var(--amber)' } : {}}>{item.done ? '✓' : '!'}</div>
                    <div className="tl-body">
                      <h4>{item.title}</h4>
                      {item.desc ? <p>{item.desc}</p> : <p><a href="#" style={{ color: 'var(--brand)', fontWeight: 600 }}>Enable now →</a></p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
