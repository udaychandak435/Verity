import Head from 'next/head';
import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import Link from 'next/link';
import { useState } from 'react';

const allNotifs = [
  { id: 1, icon: '📄', bg: '#D1FAE5', title: 'Lease agreement created successfully', body: 'Your lease for FC Road retail shop has been recorded on the Ethereum blockchain. Reference: PDX-2024-FC-001', time: 'Today · 2:34 PM', unread: true, action: { label: 'View', href: '/pages/agreement-preview', cls: 'btn-primary' }, category: 'agreements' },
  { id: 2, icon: '💰', bg: '#FEF3C7', title: 'Lease payment due in 5 days', body: '₹55,000 lease payment for FC Road shop is due on January 1, 2025. Pay on time to maintain your reputation score.', time: 'Today · 9:00 AM', unread: true, action: { label: 'Pay now', href: '/pages/dashboard', cls: 'btn-accent' }, category: 'payments' },
  { id: 3, icon: '💰', bg: '#FEF3C7', title: 'Lease payment due in 5 days', body: '₹80,000 lease payment for Baner office is due on January 1, 2025.', time: 'Today · 9:00 AM', unread: true, action: { label: 'Pay now', href: '/pages/dashboard', cls: 'btn-accent' }, category: 'payments' },
  { id: 4, icon: '✅', bg: '#D1FAE5', title: 'Property verification complete', body: 'Baner office space has been verified on VERITY. Property ID: PDX-PROP-00891', time: 'Yesterday · 4:15 PM', unread: true, action: { label: 'Verify', href: '/pages/verify', cls: 'btn-outline' }, category: 'agreements' },
  { id: 5, icon: '💳', bg: 'var(--bg2)', title: 'Lease payment confirmed', body: '₹55,000 payment for FC Road shop (December) confirmed on-chain. Transaction: 0x7f3a...b2e1', time: 'Dec 1, 2024', unread: false, action: null, category: 'payments' },
  { id: 6, icon: '💳', bg: 'var(--bg2)', title: 'Lease payment confirmed', body: '₹80,000 payment for Baner office (December) confirmed on-chain. Transaction: 0x9c1b...d4a7', time: 'Dec 1, 2024', unread: false, action: null, category: 'payments' },
  { id: 7, icon: '📝', bg: 'var(--brand-light)', title: 'Lease agreement signed by lessor', body: 'Ramesh Kumar Sharma (Lessor) has signed the agreement for Baner office. Agreement is now active.', time: 'Oct 1, 2024', unread: false, action: null, category: 'agreements' },
  { id: 8, icon: '🎉', bg: '#D1FAE5', title: 'Deposit safely locked in escrow', body: 'Your deposit of ₹5,00,000 for Baner office is locked in smart contract escrow. It is safe and protected.', time: 'Oct 1, 2024', unread: false, action: null, category: 'agreements' },
  { id: 9, icon: '🏆', bg: 'var(--bg2)', title: 'Reputation score updated', body: 'Your reputation score has increased to 94/100 after completing your 3rd lease without disputes.', time: 'Sep 15, 2024', unread: false, action: null, category: 'agreements' },
];

export default function Notifications() {
  const [tab, setTab] = useState('all');
  const [notifs, setNotifs] = useState(allNotifs);

  const unreadCount = notifs.filter(n => n.unread).length;

  const markAllRead = () => setNotifs(notifs.map(n => ({ ...n, unread: false })));

  const filtered = notifs.filter(n => {
    if (tab === 'all') return true;
    if (tab === 'unread') return n.unread;
    return n.category === tab;
  });

  return (
    <>
      <Head><title>Notifications — VERITY</title></Head>
      <Nav />
      <div className="page-hero">
        <div className="section-tag">Alerts</div>
        <h1 className="ani-1">Notifications</h1>
        <p className="ani-2">Stay updated on your leases, payments, and verifications.</p>
      </div>
      <div className="page-wrap">
        <div style={{ maxWidth: 720 }}>
          <div className="flex-between mb-24 ani-1">
            <div className="tabs" style={{ marginBottom: 0 }}>
              <button className={`tab${tab === 'all' ? ' active' : ''}`} onClick={() => setTab('all')}>All ({notifs.length})</button>
              <button className={`tab${tab === 'unread' ? ' active' : ''}`} onClick={() => setTab('unread')}>Unread ({unreadCount})</button>
              <button className={`tab${tab === 'payments' ? ' active' : ''}`} onClick={() => setTab('payments')}>Payments</button>
              <button className={`tab${tab === 'agreements' ? ' active' : ''}`} onClick={() => setTab('agreements')}>Agreements</button>
            </div>
            <button onClick={markAllRead} className="btn btn-ghost btn-sm">Mark all read</button>
          </div>

          <div className="card ani-2">
            {filtered.map((n, i) => (
              <div key={n.id} className={`notif-item${n.unread ? ' notif-unread' : ''}`} style={{ opacity: n.unread ? 1 : 0.7, borderBottom: i === filtered.length - 1 ? 'none' : undefined }}>
                <div className="notif-icon" style={{ background: n.bg }}>{n.icon}</div>
                <div className="notif-body">
                  <div className="notif-title">{n.title}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text)', margin: '4px 0' }}>{n.body}</div>
                  <div className="notif-time">{n.time}</div>
                </div>
                {n.action && (
                  <Link href={n.action.href} className={`btn ${n.action.cls} btn-sm`} style={{ flexShrink: 0 }}>{n.action.label}</Link>
                )}
              </div>
            ))}
            {filtered.length === 0 && (
              <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--muted)' }}>No notifications in this category.</div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
