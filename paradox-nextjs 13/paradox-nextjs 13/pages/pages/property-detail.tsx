import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Nav from '../../components/Nav';
import Footer from '../../components/Footer';

const PROPERTY_TERMS = {
  rent: 55000,
  deposit: 165000,
  duration: '36 months',
  lockin: '6 months',
  increase: '5%',
  notice: '2 months',
  maintenance: '3000',
  propTitle: 'Ground floor retail shop',
  propAddress: 'FC Road, Shivajinagar, Pune 411005',
};

export default function PropertyDetail() {
  const router = useRouter();

  const handleCreateAgreement = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('pdx_term_rent',        String(PROPERTY_TERMS.rent));
      localStorage.setItem('pdx_term_deposit',     String(PROPERTY_TERMS.deposit));
      localStorage.setItem('pdx_term_duration',    PROPERTY_TERMS.duration);
      localStorage.setItem('pdx_term_lockin',      PROPERTY_TERMS.lockin);
      localStorage.setItem('pdx_term_increase',    PROPERTY_TERMS.increase);
      localStorage.setItem('pdx_term_notice',      PROPERTY_TERMS.notice);
      localStorage.setItem('pdx_term_maintenance', PROPERTY_TERMS.maintenance);
      localStorage.setItem('pdx_term_prop_title',  PROPERTY_TERMS.propTitle);
      localStorage.setItem('pdx_term_prop_addr',   PROPERTY_TERMS.propAddress);
      localStorage.setItem('pdx_term_source',      'property-listing');
    }
    router.push('/pages/create-agreement');
  };

  return (
    <>
      <Head><title>Property Detail — VERITY</title></Head>
      <Nav />
      <div className="page-wrap" style={{paddingTop:32}}>
        <div style={{fontSize:'0.8rem',color:'var(--muted)',marginBottom:20}}>
          <Link href="/pages/rentals" style={{color:'var(--brand)'}}>Rentals</Link> → Ground floor retail shop
        </div>

        {/* Image gallery */}
        <div className="img-gallery ani-1">
          <div className="img-main">🏪</div>
          <div className="img-thumbs">
            <div className="img-thumb">🪟</div>
            <div className="img-thumb">🚿</div>
          </div>
        </div>

        <div className="detail-grid">
          {/* LEFT */}
          <div>
            <div className="verify-strip">
              <span style={{fontSize:'1.2rem'}}>✅</span>
              <div>
                <div style={{fontWeight:700,color:'var(--brand)'}}>Verified on Blockchain</div>
                <div style={{fontSize:'0.75rem',color:'var(--muted)'}}>Property ID: PDX-PROP-00412 · 0x7f3a...c6d8</div>
              </div>
              <Link href="/pages/verify" style={{marginLeft:'auto',fontSize:'0.75rem',color:'var(--brand)',fontWeight:600}}>Verify →</Link>
            </div>

            <div className="flex-between mb-16">
              <div>
                <h1 style={{fontSize:'1.8rem',marginBottom:4}}>Ground floor retail shop</h1>
                <div style={{color:'var(--muted)',fontSize:'0.88rem'}}>📍 FC Road, Shivajinagar, Pune 411005</div>
              </div>
              <span className="badge badge-green" style={{fontSize:'0.75rem',padding:'6px 14px'}}>✓ Verified</span>
            </div>

            <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:12,marginBottom:28}}>
              {[{i:'📐',v:'650 sq ft',l:'Area'},{i:'🏪',v:'Retail',l:'Type'},{i:'🪑',v:'Furnished',l:'Condition'},{i:'📅',v:'Available',l:'Status'}].map(x=>(
                <div key={x.l} className="card" style={{textAlign:'center',padding:16}}>
                  <div style={{fontSize:'1.4rem',marginBottom:4}}>{x.i}</div>
                  <div style={{fontWeight:700,fontSize:'0.95rem'}}>{x.v}</div>
                  <div style={{fontSize:'0.72rem',color:'var(--muted)'}}>{x.l}</div>
                </div>
              ))}
            </div>

            <div className="card mb-24">
              <h3 style={{marginBottom:12}}>About this property</h3>
              <p style={{fontSize:'0.88rem',marginBottom:12}}>Prime ground floor retail space on the busy FC Road stretch, one of Pune&apos;s highest-footfall commercial corridors. The shop is fully fitted with display shelving, POS counter, and basic electrical setup. Ideal for retail, food outlet, or service business.</p>
              <p style={{fontSize:'0.88rem'}}>Building is RERA registered. Lease agreement will be stamped and registered. CCTV installed in common areas. 24/7 security in the complex.</p>
            </div>

            <div className="card mb-24">
              <h3 style={{marginBottom:16}}>Lease terms</h3>
              {[
                {l:'Monthly lease',v:'₹55,000',style:{color:'var(--brand)',fontSize:'1.1rem'}},
                {l:'Security deposit',v:'₹1,65,000 (3 months) — held in escrow'},
                {l:'Lease duration',v:'3 years (36 months)'},
                {l:'Lock-in period',v:'6 months'},
                {l:'Annual increase',v:'5% per year'},
                {l:'Notice period',v:'2 months'},
                {l:'Maintenance',v:'₹3,000/month (included)'},
              ].map(r=>(
                <div key={r.l} style={{display:'flex',justifyContent:'space-between',padding:'10px 0',borderBottom:'1px solid var(--border)',fontSize:'0.88rem'}}>
                  <span style={{color:'var(--muted)',fontWeight:500}}>{r.l}</span>
                  <span style={{fontWeight:600,color:'var(--navy)',...(r.style||{})}}>{r.v}</span>
                </div>
              ))}
            </div>

            <div className="card">
              <h3 style={{marginBottom:14}}>Amenities</h3>
              <div style={{display:'flex',flexWrap:'wrap',gap:10}}>
                {['Power backup','Parking','CCTV','24/7 Security','Lift','Fire exit','Washroom','High-speed internet'].map(a=>(
                  <span key={a} className="prop-meta-tag">{a}</span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div>
            <div className="card mb-16" style={{borderColor:'var(--brand-light)',background:'var(--brand-pale)'}}>
              <div style={{fontSize:'0.75rem',color:'var(--muted)',marginBottom:4}}>Monthly lease</div>
              <div style={{fontFamily:'\'Clash Display\',sans-serif',fontWeight:700,fontSize:'2rem',color:'var(--navy)',marginBottom:4}}>₹55,000</div>
              <div style={{fontSize:'0.78rem',color:'var(--muted)',marginBottom:20}}>+ ₹1,65,000 deposit (protected in escrow)</div>
              <button onClick={handleCreateAgreement} className="btn btn-primary btn-full btn-lg" style={{marginBottom:10,display:'flex',justifyContent:'center',width:'100%'}}>Create Agreement</button>
              <button onClick={() => alert('Contact request sent to owner!')} className="btn btn-outline btn-full" style={{display:'flex',justifyContent:'center',width:'100%'}}>Contact Owner</button>
            </div>

            <div className="card mb-16" style={{borderRadius:'var(--radius)',padding:24}}>
              <div style={{fontWeight:700,fontSize:'0.85rem',marginBottom:14,textTransform:'uppercase',letterSpacing:'.5px',color:'var(--muted)'}}>Property Lessor</div>
              <div style={{width:56,height:56,borderRadius:'50%',background:'var(--brand-light)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'\'Clash Display\',sans-serif',fontWeight:700,fontSize:'1.2rem',color:'var(--brand)',marginBottom:14}}>RS</div>
              <div style={{fontFamily:'\'Clash Display\',sans-serif',fontWeight:700,fontSize:'1.05rem',marginBottom:2}}>Ramesh Kumar Sharma</div>
              <div style={{fontSize:'0.78rem',color:'var(--muted)',marginBottom:12}}>Member since 2022 · 4 properties</div>
              <div style={{display:'flex',gap:8,marginBottom:16}}>
                <span className="badge badge-green">✓ Aadhaar Verified</span>
                <span className="badge badge-brand">⭐ 4.8 Rating</span>
              </div>
              {[{l:'Response time',v:'~2 hours'},{l:'Leases completed',v:'12'},{l:'Dispute rate',v:'0%',style:{color:'var(--brand)'}}].map(r=>(
                <div key={r.l} style={{display:'flex',justifyContent:'space-between',padding:'10px 0',borderBottom:'1px solid var(--border)',fontSize:'0.88rem'}}>
                  <span style={{color:'var(--muted)',fontWeight:500}}>{r.l}</span>
                  <span style={{fontWeight:600,...(r.style||{})}}>{r.v}</span>
                </div>
              ))}
            </div>

            <div className="card">
              <div style={{fontWeight:700,fontSize:'0.85rem',marginBottom:14,textTransform:'uppercase',letterSpacing:'.5px',color:'var(--muted)'}}>Verification Status</div>
              <div className="tl">
                {[
                  {title:'Property ownership verified',desc:'Title deed matched with sub-registrar records'},
                  {title:'Owner Aadhaar verified',desc:'Identity confirmed against UIDAI database'},
                  {title:'No encumbrances',desc:'Property is free from loans and disputes'},
                  {title:'On-chain record',desc:'Registered on Ethereum blockchain'},
                ].map((item,i) => (
                  <div key={i} className="tl-item" style={i===3?{paddingBottom:0}:{}}>
                    <div className="tl-dot done">✓</div>
                    <div className="tl-body"><h4>{item.title}</h4><p>{item.desc}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />

      <style jsx>{`
        .img-gallery{display:grid;grid-template-columns:2fr 1fr;gap:12px;margin-bottom:32px;border-radius:var(--radius);overflow:hidden;height:380px}
        .img-main{background:linear-gradient(135deg,#E8F5EE,#EFEDE7);display:flex;align-items:center;justify-content:center;font-size:6rem}
        .img-thumbs{display:grid;grid-template-rows:repeat(2,1fr);gap:12px}
        .img-thumb{background:linear-gradient(135deg,var(--bg2),var(--brand-light));display:flex;align-items:center;justify-content:center;font-size:2.5rem;border-radius:8px}
        .detail-grid{display:grid;grid-template-columns:1fr 360px;gap:32px;align-items:start}
        .verify-strip{display:flex;align-items:center;gap:10px;background:var(--brand-pale);border:1px solid var(--brand-light);border-radius:10px;padding:12px 16px;margin-bottom:20px;font-size:0.85rem}
        @media(max-width:900px){.detail-grid{grid-template-columns:1fr}.img-gallery{height:240px;grid-template-columns:1fr}.img-thumbs{grid-template-rows:1fr;grid-template-columns:1fr 1fr}}
      `}</style>
    </>
  );
}
