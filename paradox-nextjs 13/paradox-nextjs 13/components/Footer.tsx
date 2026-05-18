import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="footer-logo" style={{display:'flex',alignItems:'center',gap:8}}><Image src="/verity-logo.png" alt="Verity" width={28} height={28} style={{objectFit:'contain',filter:'brightness(10)'}} /><span>VERITY</span></div>
          <p>Blockchain-powered commercial leasing for India. No fraud. No court. No fear.</p>
        </div>
        <div>
          <div className="fc-title">Platform</div>
          <div className="fc-links">
            <Link href="/pages/rentals">Explore Listings</Link>
            <Link href="/pages/verify">Verify Contract</Link>
            <Link href="/pages/create-agreement">Create Agreement</Link>
            <Link href="/pages/dashboard">Dashboard</Link>
          </div>
        </div>
        <div>
          <div className="fc-title">Account</div>
          <div className="fc-links">
            <Link href="/pages/profile">Profile</Link>
            <Link href="/pages/notifications">Notifications</Link>
            <Link href="/pages/dashboard">My Leases</Link>
          </div>
        </div>
        <div>
          <div className="fc-title">Legal</div>
          <div className="fc-links">
            <a href="#">Terms of service</a>
            <a href="#">Privacy policy</a>
            <a href="#">Disclaimer</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2025 VERITY. Built for India Innovates Hackathon.</span>
        <span>Powered by Ethereum + IPFS + Aadhaar</span>
      </div>
      <style jsx>{`
        .footer{background:var(--navy);color:rgba(255,255,255,.6);padding:48px 5% 28px}
        .footer-grid{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:40px;margin-bottom:40px}
        .footer-brand p{font-size:0.82rem;margin-top:10px;max-width:240px}
        .footer-logo{font-family:'Clash Display',sans-serif;font-weight:700;font-size:1.4rem;color:var(--brand2)}
        .footer-logo span{color:var(--accent)}
        .fc-title{font-family:'Clash Display',sans-serif;font-weight:600;color:#fff;font-size:0.85rem;margin-bottom:14px}
        .fc-links{display:flex;flex-direction:column;gap:8px}
        .fc-links a{font-size:0.82rem;transition:color .2s;color:rgba(255,255,255,.6)}
        .fc-links a:hover{color:var(--brand2)}
        .footer-bottom{border-top:1px solid rgba(255,255,255,.1);padding-top:20px;display:flex;justify-content:space-between;font-size:0.75rem;flex-wrap:wrap;gap:8px}
        @media(max-width:900px){.footer-grid{grid-template-columns:1fr 1fr}}
        @media(max-width:580px){.footer-grid{grid-template-columns:1fr}}
      `}</style>
    </footer>
  );
}
