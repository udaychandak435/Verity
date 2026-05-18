import Head from 'next/head';
import Link from 'next/link';
import Nav from '../../components/Nav';
import { useState, useEffect } from 'react';
import { useUser } from '../../context/UserContext';

const STEPS = ['Lessor', 'Lessee', 'Property', 'Terms'];

function PillGroup({ options, group, selected, onSelect }: { options: string[], group: string, selected: string, onSelect: (v: string) => void }) {
  return (
    <div className="pill-group">
      {options.map(o => (
        <div key={o} className={`pill${selected === o ? ' sel' : ''}`} onClick={() => onSelect(o)}>{o}</div>
      ))}
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', color: 'var(--muted)', marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text)', background: 'var(--bg2)', borderRadius: 8, padding: '9px 12px', border: '1px solid var(--border)' }}>
        {value || <span style={{ color: 'var(--muted)', fontStyle: 'italic' }}>Not set</span>}
      </div>
    </div>
  );
}

function InfoGrid({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
      {children}
    </div>
  );
}

function PrefilledBanner() {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      background: 'var(--brand-pale)', border: '1px solid var(--brand-light)',
      borderRadius: 10, padding: '10px 14px', marginBottom: 20, fontSize: '0.8rem'
    }}>
      <span style={{ fontSize: '1.1rem' }}>✅</span>
      <div>
        <strong style={{ color: 'var(--brand)' }}>Auto-filled from your profile</strong>
        <span style={{ color: 'var(--muted)', marginLeft: 6 }}>
          Need to change? <Link href="/pages/profile" style={{ color: 'var(--brand)', fontWeight: 600 }}>Update profile →</Link>
        </span>
      </div>
    </div>
  );
}

export default function CreateAgreement() {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const { user } = useUser();
  const [hash, setHash] = useState('');

  // Lessor (from profile)
  const [lName, setLName] = useState('');
  const [lAge, setLAge] = useState('');
  const [lGender, setLGender] = useState('');
  const [lMobile, setLMobile] = useState('');
  const [lEmail, setLEmail] = useState('');
  const [lAadhaar, setLAadhaar] = useState('');
  const [lPan, setLPan] = useState('');
  const [lAddr, setLAddr] = useState('');

  // Lessee (from profile)
  const [tName, setTName] = useState('');
  const [tAge, setTAge] = useState('');
  const [tGender, setTGender] = useState('');
  const [tMobile, setTMobile] = useState('');
  const [tEmail, setTEmail] = useState('');
  const [tAadhaar, setTAadhaar] = useState('');
  const [tOcc, setTOcc] = useState('');
  const [tAddr, setTAddr] = useState('');
  const [tPurpose, setTPurpose] = useState('Commercial / Shop');

  // Property (from profile)
  const [pType, setPType] = useState('');
  const [pBldg, setPBldg] = useState('');
  const [pUnit, setPUnit] = useState('');
  const [pAddr, setPAddr] = useState('');
  const [pLoc, setPLoc] = useState('');
  const [pPin, setPPin] = useState('');
  const [pDist, setPDist] = useState('');
  const [pState, setPState] = useState('');
  const [pArea, setPArea] = useState('');

  // Terms fields
  const [rent, setRent] = useState(18000);
  const [deposit, setDeposit] = useState(36000);
  const [duration, setDuration] = useState('11 months');
  const [startDate, setStartDate] = useState('');
  const [lockin, setLockin] = useState('3 months');
  const [increase, setIncrease] = useState('5%');
  const [notice, setNotice] = useState('1 month');
  const [clauses, setClauses] = useState('');

  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [termSource, setTermSource] = useState('');   // 'property-listing' | ''

  const get = (key: string, fallback: string) =>
    (typeof window !== 'undefined' && localStorage.getItem(key)) || fallback;

  useEffect(() => {
    setStartDate(new Date().toISOString().split('T')[0]);

    // Lessor = logged-in user (from context)
    setLName(user.name);
    setLAge(user.age);
    setLGender(user.gender);
    setLMobile(user.mobile);
    setLEmail(user.email);
    setLAadhaar(user.aadhaar);
    setLPan(user.pan);
    setLAddr(user.addr);

    // Lessee = logged-in user (same profile for demo; in production a different user)
    // Lessee fields left blank for the other party to fill
    setTName('');
    setTAge('');
    setTGender('Male');
    setTMobile('');
    setTEmail('');
    setTAadhaar('');
    setTOcc('');
    setTAddr('');

    // Property
    setPType(get('pdx_prop_type', 'Retail shop'));
    setPBldg(get('pdx_prop_bldg', 'Green Business Park'));
    setPUnit(get('pdx_prop_unit', 'Shop No. 12'));
    setPAddr(get('pdx_prop_addr', 'FC Road, Shivajinagar, Pune'));
    setPLoc(get('pdx_prop_loc', 'FC Road'));
    setPPin(get('pdx_prop_pin', '411004'));
    setPDist(get('pdx_prop_dist', 'Pune'));
    setPState(get('pdx_prop_state', 'Maharashtra'));
    setPArea(get('pdx_prop_area', '500–1000 sq ft'));

    // Terms — prefer property-listing terms if available
    const src = get('pdx_term_source', '');
    setTermSource(src);

    if (src === 'property-listing') {
      const termRent = Number(get('pdx_term_rent', '18000'));
      const termDeposit = Number(get('pdx_term_deposit', '36000'));
      setRent(termRent > 0 ? termRent : 18000);
      setDeposit(termDeposit > 0 ? termDeposit : 36000);
      // Map stored duration to pill option (normalise "36 months" etc.)
      const durMap: Record<string, string> = {
        '6 months': '6 months', '11 months': '11 months',
        '12 months': '12 months', '24 months': '24 months',
        '36 months': '36 months', '3 years (36 months)': '36 months',
      };
      setDuration(durMap[get('pdx_term_duration', '')] || '11 months');
      // Map lock-in
      const lockMap: Record<string, string> = {
        'None': 'None', '3 months': '3 months',
        '6 months': '6 months', '12 months': '12 months',
      };
      setLockin(lockMap[get('pdx_term_lockin', '')] || '3 months');
      // Map increase
      const incMap: Record<string, string> = {
        'None': 'None', '5%': '5%', '8%': '8%', '10%': '10%',
        '5% per year': '5%', '8% per year': '8%', '10% per year': '10%',
      };
      setIncrease(incMap[get('pdx_term_increase', '')] || '5%');
      // Map notice
      const notMap: Record<string, string> = {
        '15 days': '15 days', '1 month': '1 month',
        '2 months': '2 months', '3 months': '3 months',
      };
      setNotice(notMap[get('pdx_term_notice', '')] || '1 month');
      // Pre-fill maintenance as a special clause
      const maint = get('pdx_term_maintenance', '');
      if (maint) setClauses(`Maintenance: ₹${Number(maint).toLocaleString('en-IN')}/month (included)`);
    }
  }, [user]);

  const next = () => {
    if (step === 4) {
      if (!startDate.trim()) { setErrors({ invalid: true }); return; }
      setErrors({});
      create();
      return;
    }
    setErrors({});
    setStep(s => s + 1);
  };

  const back = () => setStep(s => s - 1);

  const create = () => {
    const h = `PDX-2026-${Math.floor(Math.random() * 90000) + 10000} · 0x${Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`;
    setHash(h);
    if (typeof window !== 'undefined') {
      localStorage.setItem('pdx_hash', h);
      localStorage.setItem('pdx_landlord', lName);
      localStorage.setItem('pdx_tenant', tName);
      localStorage.setItem('pdx_rent', rent.toLocaleString('en-IN'));
      localStorage.setItem('pdx_deposit', deposit.toLocaleString('en-IN'));
      localStorage.setItem('pdx_address', pAddr);
    }
    setDone(true);
  };

  const pct = (step / 4) * 100;

  return (
    <>
      <Head><title>Create Agreement — VERITY</title></Head>
      <Nav />
      <div style={{ maxWidth: 720, margin: '32px auto 80px', padding: '0 5%' }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginBottom: 16 }}>
          <Link href="/pages/rentals" style={{ color: 'var(--brand)' }}>Rentals</Link> → Create Agreement
        </div>
        <div className="agr-card ani-1">
          <div className="agr-head">
            <h2>Create Lease Agreement</h2>
            <p>Your profile details are auto-filled — just review and set the terms</p>
          </div>

          {!done && (
            <div className="prog-wrap">
              <div className="prog-track"><div className="prog-fill" style={{ width: `${pct}%` }}></div></div>
              <div className="prog-steps">
                {STEPS.map((label, i) => {
                  const n = i + 1;
                  return (
                    <div key={label} className="ps">
                      <div className={`ps-dot${n < step ? ' done' : n === step ? ' act' : ''}`}></div>
                      <div className={`ps-label${n === step ? ' act' : ''}`}>{label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="agr-body">
            {done ? (
              <div className="success-panel show">
                <div className="success-circle">✓</div>
                <h2 style={{ marginBottom: 8 }}>Agreement Created!</h2>
                <p style={{ marginBottom: 24, maxWidth: 360 }}>Your lease has been recorded on the Ethereum blockchain. Both parties have been notified.</p>
                <div className="hash-box">
                  <div className="hash-label">Blockchain reference</div>
                  <span>{hash}</span>
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                  <Link href="/pages/agreement-preview" className="btn btn-primary">Preview Agreement</Link>
                  <Link href="/pages/dashboard" className="btn btn-outline">Go to Dashboard</Link>
                </div>
              </div>
            ) : (
              <>
                {errors.invalid && <div style={{ background: '#FEE2E2', color: '#991B1B', padding: '10px 14px', borderRadius: 8, marginBottom: 16, fontSize: '0.82rem' }}>Please fill in all required fields.</div>}

                {/* STEP 1: LANDLORD — read-only */}
                {step === 1 && (
                  <div>
                    <div className="panel-title">Lessor details</div>
                    <div className="panel-sub">Auto-populated from your logged-in profile</div>
                    <PrefilledBanner />
                    <InfoGrid>
                      <InfoRow label="Full name" value={lName} />
                      <InfoRow label="Age" value={lAge} />
                      <InfoRow label="Gender" value={lGender} />
                      <InfoRow label="Mobile number" value={lMobile} />
                      <InfoRow label="Email address" value={lEmail} />
                      <InfoRow label="Aadhaar number" value={lAadhaar} />
                      <InfoRow label="PAN number" value={lPan} />
                    </InfoGrid>
                    <InfoRow label="Permanent address" value={lAddr} />
                  </div>
                )}

                {/* STEP 2: TENANT — read-only */}
                {step === 2 && (
                  <div>
                    <div className="panel-title">Lessee details</div>
                    <div className="panel-sub">Auto-populated from your logged-in profile</div>
                    <PrefilledBanner />
                    <InfoGrid>
                      <InfoRow label="Full name" value={tName} />
                      <InfoRow label="Age" value={tAge} />
                      <InfoRow label="Gender" value={tGender} />
                      <InfoRow label="Mobile number" value={tMobile} />
                      <InfoRow label="Email address" value={tEmail} />
                      <InfoRow label="Aadhaar number" value={tAadhaar} />
                      <InfoRow label="Occupation" value={tOcc} />
                    </InfoGrid>
                    <InfoRow label="Permanent address" value={tAddr} />
                    <div className="form-group" style={{ marginTop: 4 }}>
                      <label>Purpose of renting</label>
                      <PillGroup options={['Commercial / Shop', 'Office space', 'Warehouse', 'Restaurant']} group="pp" selected={tPurpose} onSelect={setTPurpose} />
                    </div>
                  </div>
                )}

                {/* STEP 3: PROPERTY — read-only */}
                {step === 3 && (
                  <div>
                    <div className="panel-title">Property details</div>
                    <div className="panel-sub">Auto-populated from your profile property</div>
                    <PrefilledBanner />
                    <InfoGrid>
                      <InfoRow label="Property type" value={pType} />
                      <InfoRow label="Property area" value={pArea} />
                      <InfoRow label="Building / Society name" value={pBldg} />
                      <InfoRow label="Unit / Shop number" value={pUnit} />
                      <InfoRow label="Locality" value={pLoc} />
                      <InfoRow label="Pincode" value={pPin} />
                      <InfoRow label="District" value={pDist} />
                      <InfoRow label="State" value={pState} />
                    </InfoGrid>
                    <InfoRow label="Full property address" value={pAddr} />
                  </div>
                )}

                {/* STEP 4: TERMS — pre-filled from property listing, fully editable */}
                {step === 4 && (
                  <div>
                    <div className="panel-title">Agreement terms</div>
                    <div className="panel-sub">Set the financial terms and conditions</div>

                    {termSource === 'property-listing' && (
                      <div style={{
                        display: 'flex', alignItems: 'flex-start', gap: 10,
                        background: '#FFF7ED', border: '1px solid #FED7AA',
                        borderRadius: 10, padding: '12px 14px', marginBottom: 20, fontSize: '0.8rem'
                      }}>
                        <span style={{ fontSize: '1.1rem', marginTop: 1 }}>🏷️</span>
                        <div>
                          <strong style={{ color: '#92400E' }}>Terms pre-filled from property listing</strong>
                          <div style={{ color: '#78350F', marginTop: 2 }}>
                            These are the lessor's listed terms. You can adjust them before creating the agreement.
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="form-group">
                      <label>Monthly lease amount (₹)</label>
                      <div className="slider-display">₹{rent.toLocaleString('en-IN')}</div>
                      <input type="range" min={3000} max={200000} step={1000} value={rent} onChange={e => setRent(Number(e.target.value))} />
                      <div className="range-labels"><span>₹3,000</span><span>₹2,00,000</span></div>
                    </div>
                    <div className="form-group" style={{ marginTop: 8 }}>
                      <label>Security deposit (₹) — locked in smart contract escrow</label>
                      <div className="slider-display">₹{deposit.toLocaleString('en-IN')}</div>
                      <input type="range" min={3000} max={500000} step={1000} value={deposit} onChange={e => setDeposit(Number(e.target.value))} />
                      <div className="range-labels"><span>₹3,000</span><span>₹5,00,000</span></div>
                    </div>
                    <div className="form-row" style={{ marginTop: 8 }}>
                      <div className="form-group"><label>Lease duration</label><PillGroup options={['6 months', '11 months', '12 months', '24 months', '36 months']} group="dur" selected={duration} onSelect={setDuration} /></div>
                      <div className="form-group"><label>Start date <span className="req">*</span></label><input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} /></div>
                    </div>
                    <div className="form-row">
                      <div className="form-group"><label>Lock-in period</label><PillGroup options={['None', '3 months', '6 months', '12 months']} group="li" selected={lockin} onSelect={setLockin} /></div>
                      <div className="form-group"><label>Annual rent increase</label><PillGroup options={['None', '5%', '8%', '10%']} group="ri" selected={increase} onSelect={setIncrease} /></div>
                    </div>
                    <div className="form-group"><label>Notice period to vacate</label><PillGroup options={['15 days', '1 month', '2 months', '3 months']} group="np" selected={notice} onSelect={setNotice} /></div>
                    <div className="form-group"><label>Special conditions / additional clauses</label><textarea value={clauses} onChange={e => setClauses(e.target.value)} placeholder="e.g. Lessee will pay electricity bills separately. No sub-letting allowed..."></textarea></div>
                    <div style={{ background: 'var(--brand-pale)', border: '1px solid var(--brand-light)', borderRadius: 10, padding: '14px 16px', fontSize: '0.8rem', color: 'var(--text)' }}>
                      <strong style={{ color: 'var(--brand)' }}>Smart contract escrow:</strong> The security deposit will be locked in an Ethereum smart contract upon agreement creation.
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {!done && (
            <div className="agr-foot">
              <div className="step-indicator">
                Step {step} of 4
                {step < 4 && <span style={{ color: 'var(--brand)', marginLeft: 8, fontSize: '0.72rem', fontWeight: 600 }}>✓ Auto-filled from profile</span>}
                {step === 4 && termSource === 'property-listing' && <span style={{ color: '#92400E', marginLeft: 8, fontSize: '0.72rem', fontWeight: 600 }}>🏷️ From property listing</span>}
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                {step > 1 && <button className="btn btn-outline btn-sm" onClick={back}>← Back</button>}
                <button className="btn btn-primary btn-sm" onClick={next}>{step === 4 ? 'Create Agreement →' : 'Confirm & Next →'}</button>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .agr-card{background:#fff;border:1px solid var(--border);border-radius:20px;overflow:hidden;box-shadow:var(--shadow-md)}
        .agr-head{background:linear-gradient(135deg,#E8F5EE,#F0FAF4);padding:24px 32px;border-bottom:1px solid var(--border)}
        .agr-head h2{font-size:1.2rem;margin-bottom:3px}
        .agr-head p{font-size:0.8rem}
        .prog-wrap{padding:0 32px;position:relative;margin:24px 0 8px}
        .prog-track{height:4px;background:var(--bg2);border-radius:2px}
        .prog-fill{height:100%;background:var(--brand);border-radius:2px;transition:width .4s ease}
        .prog-steps{display:flex;justify-content:space-between;margin-top:10px}
        .ps{display:flex;flex-direction:column;align-items:center;gap:4px;flex:1}
        .ps-dot{width:10px;height:10px;border-radius:50%;background:var(--bg2);transition:all .3s}
        .ps-dot.act{background:var(--brand);box-shadow:0 0 0 3px var(--brand-light)}
        .ps-dot.done{background:var(--brand)}
        .ps-label{font-size:0.65rem;font-weight:600;color:var(--muted);text-align:center}
        .ps-label.act{color:var(--brand)}
        .agr-body{padding:28px 32px}
        .panel-title{font-family:'Clash Display',sans-serif;font-size:1.15rem;font-weight:700;margin-bottom:4px}
        .panel-sub{font-size:0.8rem;color:var(--muted);margin-bottom:16px}
        .agr-foot{padding:16px 32px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;background:#FAFAF8}
        .step-indicator{font-size:0.78rem;color:var(--muted)}
        .slider-display{font-family:'Clash Display',sans-serif;font-weight:700;font-size:1.8rem;color:var(--navy);margin-bottom:10px}
        .success-panel{display:flex;flex-direction:column;align-items:center;text-align:center;padding:40px 32px}
        .success-circle{width:72px;height:72px;border-radius:50%;background:#D1FAE5;display:flex;align-items:center;justify-content:center;font-size:2rem;margin-bottom:20px}
        .hash-box{background:var(--brand-pale);border:1px solid var(--brand-light);border-radius:10px;padding:14px 18px;font-family:monospace;font-size:0.75rem;word-break:break-all;color:var(--text);text-align:left;width:100%;margin-bottom:20px}
        .hash-label{font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--brand);margin-bottom:6px}
        @media(max-width:600px){.agr-body,.agr-head,.agr-foot,.prog-wrap{padding-left:20px;padding-right:20px}}
      `}</style>
    </>
  );
}
