import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { useUser } from '../context/UserContext';

export default function Nav() {
  const router = useRouter();
  const { user } = useUser();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => router.pathname === href;

  const initials = user.name
    ? user.name.split(' ').map((w: string) => w[0]).join('').slice(0, 2).toUpperCase()
    : '?';

  return (
    <>
      <nav className="nav">
        <Link href="/" className="nav-logo" style={{display:'flex',alignItems:'center',gap:8}}><Image src="/verity-logo.png" alt="Verity" width={32} height={32} style={{objectFit:'contain'}} /><span style={{fontFamily:"'Clash Display',sans-serif",fontWeight:700,fontSize:'1.2rem',color:'var(--navy)'}}>VERITY</span></Link>
        <div className="nav-links">
          <Link href="/pages/rentals" className={isActive('/pages/rentals') ? 'active' : ''}>Explore Listings</Link>
          <Link href="/pages/verify" className={isActive('/pages/verify') ? 'active' : ''}>Verify Contract</Link>
          <Link href="/pages/dashboard" className={isActive('/pages/dashboard') ? 'active' : ''}>Dashboard</Link>
          <Link href="/pages/notifications" className={isActive('/pages/notifications') ? 'active' : ''}>Notifications</Link>
        </div>
        <div className="nav-cta">
          <Link href="/pages/profile" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: 'var(--brand-light)', color: 'var(--brand)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: '0.72rem',
            }}>{initials}</div>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--navy)' }}>
              {user.name ? user.name.split(' ')[0] : 'Profile'}
            </span>
          </Link>
          <Link href="/pages/create-agreement" className="btn btn-primary btn-sm">Create Lease</Link>
        </div>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
      </nav>
      <div className={`mob-menu${menuOpen ? ' open' : ''}`}>
        <Link href="/pages/rentals" onClick={() => setMenuOpen(false)}>Explore Listings</Link>
        <Link href="/pages/verify" onClick={() => setMenuOpen(false)}>Verify Contract</Link>
        <Link href="/pages/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</Link>
        <Link href="/pages/notifications" onClick={() => setMenuOpen(false)}>Notifications</Link>
        <Link href="/pages/profile" onClick={() => setMenuOpen(false)}>Profile</Link>
        <Link href="/pages/create-agreement" onClick={() => setMenuOpen(false)}>Create Lease</Link>
      </div>
    </>
  );
}
