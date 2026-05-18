import Head from 'next/head';
import Link from 'next/link';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { useEffect, useRef } from 'react';

export default function Home() {
  const revealRefs = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          (e.target as HTMLElement).style.opacity = '1';
          (e.target as HTMLElement).style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(el => {
      (el as HTMLElement).style.opacity = '0';
      (el as HTMLElement).style.transform = 'translateY(20px)';
      (el as HTMLElement).style.transition = 'opacity .5s ease,transform .5s ease';
      obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <Head>
        <title>VERITY — Blockchain Property Leasing</title>
        <meta name="viewport" content="width=device-width,initial-scale=1" />
      </Head>
      <Nav />

      {/* HERO */}
      <section style={{padding:'80px 5% 60px',maxWidth:1200,margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1fr',gap:64,alignItems:'center'}} className="hero-section">
        <div className="ani-1">
          <div style={{display:'inline-flex',alignItems:'center',gap:8,background:'var(--brand-light)',color:'var(--brand)',fontSize:'0.75rem',fontWeight:700,textTransform:'uppercase',letterSpacing:'1.5px',padding:'6px 16px',borderRadius:50,marginBottom:20}}>
            <span style={{width:6,height:6,borderRadius:'50%',background:'var(--brand)',animation:'pulse 1.8s infinite',display:'inline-block'}}></span>
            Blockchain-Powered · India&apos;s First
          </div>
          <h1 style={{marginBottom:18}}>Lease commercial property with <em style={{color:'var(--brand)',fontStyle:'normal'}}>zero trust issues</em></h1>
          <p style={{fontSize:'1.05rem',marginBottom:32,maxWidth:440}}>Smart contracts protect your deposit. Tamper-proof records back every agreement. No lessor can cheat the chain.</p>
          <div style={{display:'flex',gap:12,flexWrap:'wrap',marginBottom:40}}>
            <Link href="/pages/signup" className="btn btn-primary btn-lg">Get Started Free</Link>
            <Link href="/pages/rentals" className="btn btn-outline btn-lg">Explore Listings</Link>
          </div>
          <div style={{display:'flex',alignItems:'center',gap:12,fontSize:'0.8rem',color:'var(--muted)'}}>
            <div style={{display:'flex'}}>
              {['RS','PM','AK','+'].map(t => (
                <div key={t} style={{width:28,height:28,borderRadius:'50%',background:'var(--bg2)',border:'2px solid #fff',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'0.65rem',marginLeft:-6}}>{t}</div>
              ))}
            </div>
            <span>200+ agreements created this month</span>
          </div>
        </div>
        <div className="ani-2 hero-visual">
          <div style={{background:'#fff',borderRadius:20,padding:24,boxShadow:'var(--shadow-lg)',position:'relative'}}>
            <div style={{position:'absolute',background:'#fff',borderRadius:12,padding:'10px 14px',boxShadow:'var(--shadow-md)',display:'flex',alignItems:'center',gap:8,fontSize:'0.75rem',fontWeight:600,top:-16,right:20}}>✓ Aadhaar Verified</div>
            <div style={{background:'var(--brand-pale)',borderRadius:14,padding:20,marginBottom:16}}>
              <div style={{fontFamily:'\'Clash Display\',sans-serif',fontWeight:700,fontSize:'1.1rem',marginBottom:4}}>FC Road Shop, Pune</div>
              <div style={{fontSize:'0.8rem',color:'var(--muted)',marginBottom:16}}>📍 FC Road, Pune 411004</div>
              <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
                <span className="badge badge-green">Verified</span>
                <span style={{background:'var(--bg2)',borderRadius:6,padding:'3px 10px',fontSize:'0.75rem',fontWeight:500}}>650 sq ft</span>
                <span style={{background:'var(--bg2)',borderRadius:6,padding:'3px 10px',fontSize:'0.75rem',fontWeight:500}}>Retail</span>
              </div>
            </div>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}}>
              <div><div style={{fontSize:'0.72rem',color:'var(--muted)'}}>Monthly lease</div><div style={{fontFamily:'\'Clash Display\',sans-serif',fontWeight:700,fontSize:'1.4rem'}}>₹55,000</div></div>
              <div><div style={{fontSize:'0.72rem',color:'var(--muted)'}}>Deposit (escrow)</div><div style={{fontFamily:'\'Clash Display\',sans-serif',fontWeight:700,fontSize:'1.4rem',color:'var(--brand)'}}>₹1,65,000</div></div>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginTop:16}}>
              <div style={{background:'#fff',borderRadius:10,padding:14,textAlign:'center'}}><div style={{fontFamily:'\'Clash Display\',sans-serif',fontWeight:700,fontSize:'1.5rem',color:'var(--navy)'}}>100%</div><div style={{fontSize:'0.72rem',color:'var(--muted)'}}>Deposit protected</div></div>
              <div style={{background:'#fff',borderRadius:10,padding:14,textAlign:'center'}}><div style={{fontFamily:'\'Clash Display\',sans-serif',fontWeight:700,fontSize:'1.5rem',color:'var(--navy)'}}>48hr</div><div style={{fontSize:'0.72rem',color:'var(--muted)'}}>Dispute resolve</div></div>
            </div>
            <div style={{position:'absolute',background:'#fff',borderRadius:12,padding:'10px 14px',boxShadow:'var(--shadow-md)',display:'flex',alignItems:'center',gap:8,fontSize:'0.75rem',fontWeight:600,bottom:-16,left:20}}>🔗 On-chain · 0x7f3a...c6d8</div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <div style={{padding:'0 3%',marginBottom:40}}>
        <div style={{background:'var(--navy)',padding:'56px 5%',borderRadius:20}}>
          <div className="grid-3" style={{gap:0}}>
            {[
              {icon:'🔒',title:'Secure',desc:'Deposit locked in Ethereum smart contract. Released only on mutual agreement.'},
              {icon:'🔍',title:'Transparent',desc:'Every payment, every clause, every photo — permanently on-chain. Nothing hidden.'},
              {icon:'⚡',title:'Easy',desc:'Create a complete lease agreement in under 5 minutes. No lawyers. No paperwork.'},
            ].map((f,i) => (
              <div key={i} className="reveal" style={{padding:'0 40px',textAlign:'center',borderRight:i<2?'1px solid rgba(255,255,255,.1)':'none'}}>
                <div style={{width:56,height:56,borderRadius:16,background:'rgba(255,255,255,.08)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.5rem',margin:'0 auto 16px'}}>{f.icon}</div>
                <h3 style={{color:'#fff',fontSize:'1.05rem',marginBottom:6}}>{f.title}</h3>
                <p style={{color:'rgba(255,255,255,.5)',fontSize:'0.82rem'}}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section className="section">
        <div className="section-tag">How it works</div>
        <h2 className="section-title">Three steps to a safe lease</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:24}}>
          {[
            {n:'1',title:'Verify and list',desc:'Lessor lists commercial property with Aadhaar KYC. Lessee finds a verified listing. Both identities confirmed on-chain before anything moves.'},
            {n:'2',title:'Sign the smart contract',desc:'Lease terms are encoded on-chain. Both parties sign digitally using Aadhaar OTP via UIDAI — a legally binding electronic signature. Deposit goes into escrow. Immutable from this point.'},
            {n:'3',title:'Vacate fairly',desc:'IPFS photos prove property condition. Deposit auto-releases on mutual sign-off. Disputes resolved in 48 hours with on-chain evidence.'},
          ].map(s => (
            <div key={s.n} className="reveal" data-n={s.n} style={{background:'#fff',borderRadius:'var(--radius)',padding:28,border:'1px solid var(--border)',position:'relative',overflow:'hidden'}}>
              <div style={{content:'',position:'absolute',top:-10,right:16,fontFamily:'\'Clash Display\',sans-serif',fontSize:'5rem',fontWeight:700,color:'var(--brand-light)',lineHeight:1,pointerEvents:'none'}}>{s.n}</div>
              <div style={{width:40,height:40,borderRadius:12,background:'var(--brand)',color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,fontSize:'0.9rem',marginBottom:14}}>{s.n}</div>
              <h3 style={{fontSize:'1rem',marginBottom:6}}>{s.title}</h3>
              <p style={{fontSize:'0.88rem'}}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div style={{padding:'0 3%',marginBottom:80}}>
        <div style={{background:'linear-gradient(135deg,var(--brand) 0%,#0D9373 100%)',borderRadius:20,padding:'64px 5%',display:'flex',justifyContent:'space-between',alignItems:'center',gap:32,flexWrap:'wrap'}}>
          <div>
            <h2 style={{color:'#fff',maxWidth:460}}>Stop trusting people.<br/>Start trusting the chain.</h2>
            <p style={{color:'rgba(255,255,255,.7)',marginTop:8}}>Join VERITY and lease commercial property with complete confidence.</p>
          </div>
          <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
            <Link href="/pages/signup" className="btn btn-white btn-lg">Create Account</Link>
            <Link href="/pages/rentals" className="btn btn-lg" style={{background:'rgba(255,255,255,.15)',color:'#fff',borderColor:'rgba(255,255,255,.3)'}}>Explore Listings</Link>
          </div>
        </div>
      </div>

      <Footer />

      <style jsx>{`
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}
        @media(max-width:900px){
          .hero-section{grid-template-columns:1fr!important;gap:40px!important}
          .hero-visual{display:none}
          .grid-3{grid-template-columns:1fr!important}
        }
      `}</style>
    </>
  );
}
