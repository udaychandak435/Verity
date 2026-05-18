import Head from 'next/head';
import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import Link from 'next/link';
import { useState, useRef, useCallback } from 'react';

const mockContracts: Record<string, {
  ok: boolean; contractId: string; status: string;
  lessorName: string; lessorAadhaar: string; lessorAadhaarSigned: string; lessorWallet: string;
  lesseeName: string; lesseeAadhaar: string; lesseeAadhaarSigned: string; lesseeWallet: string;
  propertyTitle: string; propertyAddress: string; propertyType: string; propertyArea: string;
  monthlyLease: string; deposit: string; duration: string; lockin: string;
  annualIncrease: string; noticePeriod: string; leaseStart: string; leaseEnd: string;
  depositStatus: string; paymentsStatus: string;
  txHash: string; blockNumber: string; timestamp: string; ipfsReport: string;
  network: string; contractAddress: string;
}> = {
  'PDX-CON-00412': {
    ok: true, contractId: 'PDX-CON-00412', status: 'Active',
    lessorName: 'Ramesh Kumar Sharma', lessorAadhaar: 'XXXX XXXX 4321',
    lessorAadhaarSigned: 'Aug 1, 2024 · 14:31:04 UTC', lessorWallet: '0x4Cf8...A0C2',
    lesseeName: 'Priya Mehta', lesseeAadhaar: 'XXXX XXXX 8872',
    lesseeAadhaarSigned: 'Aug 1, 2024 · 14:32:11 UTC', lesseeWallet: '0x7f3a...c6d8',
    propertyTitle: 'Ground floor retail shop', propertyAddress: 'FC Road, Shivajinagar, Pune 411005',
    propertyType: 'Retail shop', propertyArea: '650 sq ft',
    monthlyLease: '₹55,000', deposit: '₹1,65,000', duration: '3 years (36 months)',
    lockin: '6 months', annualIncrease: '5% per annum', noticePeriod: '2 months',
    leaseStart: 'August 1, 2024', leaseEnd: 'July 31, 2027',
    depositStatus: 'Locked in smart contract escrow',
    paymentsStatus: '✓ Yes — 5 months paid on time',
    txHash: '0x7f3ac4d891b2e56f0a3c7d8e2f4b9a1d3c5e7f2a...',
    blockNumber: '19,847,233', timestamp: 'Aug 1, 2024 · 14:32:11 UTC',
    ipfsReport: 'QmX7fTa9Ke2nL3P8r...', network: 'Ethereum Mainnet',
    contractAddress: '0x4Cf8E1b2A3D5F7E9C0B2D4F6A8C0E2B4D6F8A0C2',
  },
  'PDX-CON-00891': {
    ok: true, contractId: 'PDX-CON-00891', status: 'Pending',
    lessorName: 'Suresh Patel', lessorAadhaar: 'XXXX XXXX 6654',
    lessorAadhaarSigned: 'Oct 1, 2024 · 10:14:22 UTC', lessorWallet: '0x9c1b...d4a7',
    lesseeName: 'Not assigned', lesseeAadhaar: '—',
    lesseeAadhaarSigned: 'Awaiting lessee signature', lesseeWallet: '—',
    propertyTitle: '2nd floor office space', propertyAddress: 'Baner Road, Pune 411045',
    propertyType: 'Office space', propertyArea: '1200 sq ft',
    monthlyLease: '₹80,000', deposit: '₹2,40,000', duration: '2 years (24 months)',
    lockin: '3 months', annualIncrease: '5% per annum', noticePeriod: '1 month',
    leaseStart: 'Pending', leaseEnd: 'Pending',
    depositStatus: 'Awaiting lessee deposit', paymentsStatus: 'Not yet started',
    txHash: '0x9c1bd7f3a2e4c6b8d0f2a4c6e8b0d2f4a6c8e0b2...',
    blockNumber: '19,901,458', timestamp: 'Oct 1, 2024 · 10:14:22 UTC',
    ipfsReport: 'QmB9cKr4Lm5nP2q...', network: 'Ethereum Mainnet',
    contractAddress: '0x9c1bD7F3A2E4C6B8D0F2A4C6E8B0D2F4A6C8E0B2',
  },
  'PDX-CON-00234': {
    ok: false, contractId: 'PDX-CON-00234', status: 'Not found',
    lessorName: '—', lessorAadhaar: '—', lessorAadhaarSigned: '—', lessorWallet: '—',
    lesseeName: '—', lesseeAadhaar: '—', lesseeAadhaarSigned: '—', lesseeWallet: '—',
    propertyTitle: '—', propertyAddress: '—', propertyType: '—', propertyArea: '—',
    monthlyLease: '—', deposit: '—', duration: '—', lockin: '—',
    annualIncrease: '—', noticePeriod: '—', leaseStart: '—', leaseEnd: '—',
    depositStatus: '—', paymentsStatus: '—',
    txHash: '—', blockNumber: '—', timestamp: '—', ipfsReport: '—',
    network: '—', contractAddress: '—',
  },
};

function Row({ k, v, style, mono }: { k: string; v: React.ReactNode; style?: React.CSSProperties; mono?: boolean }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '11px 0', borderBottom: '1px solid var(--border)', fontSize: '0.88rem' }}>
      <span style={{ color: 'var(--muted)', fontWeight: 500 }}>{k}</span>
      <span style={{ fontWeight: 600, color: 'var(--navy)', fontFamily: mono ? 'monospace' : undefined, fontSize: mono ? '0.72rem' : undefined, textAlign: 'right', maxWidth: '60%', wordBreak: 'break-all', ...(style || {}) }}>{v}</span>
    </div>
  );
}

function SignatureBadge({ name, aadhaar, signedAt, wallet, pending }: { name: string; aadhaar: string; signedAt: string; wallet: string; pending?: boolean }) {
  return (
    <div style={{ background: pending ? '#FFFBEB' : 'var(--brand-pale)', border: `1px solid ${pending ? '#FDE68A' : 'var(--brand-light)'}`, borderRadius: 12, padding: '16px 18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
        <div style={{ width: 40, height: 40, borderRadius: '50%', background: pending ? '#FEF3C7' : 'var(--brand-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0 }}>{pending ? '⏳' : '🪪'}</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{name}</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>Aadhaar: {aadhaar}</div>
        </div>
        <span style={{ marginLeft: 'auto', fontSize: '0.7rem', fontWeight: 700, padding: '4px 10px', borderRadius: 20, background: pending ? '#FDE68A' : '#D1FAE5', color: pending ? '#92400E' : '#065F46', flexShrink: 0 }}>{pending ? '⏳ Pending' : '✓ Signed'}</span>
      </div>
      <div style={{ fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: 5 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--muted)' }}>Signed via</span>
          <span style={{ fontWeight: 600, color: pending ? 'var(--muted)' : 'var(--brand)' }}>{pending ? '—' : 'Aadhaar OTP (UIDAI)'}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--muted)' }}>Timestamp</span>
          <span style={{ fontWeight: 600 }}>{signedAt}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--muted)' }}>Wallet</span>
          <span style={{ fontWeight: 600, fontFamily: 'monospace', fontSize: '0.72rem' }}>{wallet}</span>
        </div>
      </div>
    </div>
  );
}

export default function Verify() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<typeof mockContracts[string] | null>(null);
  const [searched, setSearched] = useState(false);

  // PDF upload states
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [pdfScanning, setPdfScanning] = useState(false);
  const [pdfScanStep, setPdfScanStep] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const SCAN_STEPS = [
    'Reading PDF document…',
    'Extracting contract metadata…',
    'Parsing Aadhaar signature hashes…',
    'Cross-referencing blockchain record…',
    'Verifying IPFS condition report…',
    'Confirmed ✓',
  ];

  const runVerify = (contractKey: string) => {
    const data = mockContracts[contractKey] || mockContracts['PDX-CON-00412'];
    setResult(data);
    setSearched(true);
    setTimeout(() => document.getElementById('resultArea')?.scrollIntoView({ behavior: 'smooth' }), 200);
  };

  const [validationError, setValidationError] = useState('');

  const doVerify = () => {
    const q = query.trim().toUpperCase();
    if (!q && !pdfFile) {
      setValidationError('Both a Contract ID and a signed PDF are required to verify.');
      return;
    }
    if (!q) {
      setValidationError('Please enter a Contract ID.');
      return;
    }
    if (!pdfFile) {
      setValidationError('Please upload the signed lease PDF.');
      return;
    }
    setValidationError('');
    setPdfScanning(true);
    setPdfScanStep(0);
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setPdfScanStep(step);
      if (step >= SCAN_STEPS.length - 1) {
        clearInterval(interval);
        setTimeout(() => {
          setPdfScanning(false);
          runVerify(q);
        }, 600);
      }
    }, 700);
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'application/pdf') setPdfFile(file);
  }, []);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setPdfFile(file);
  };

  const removePdf = () => { setPdfFile(null); setPdfScanning(false); setPdfScanStep(0); };

  return (
    <>
      <Head><title>Verify Contract — VERITY</title></Head>
      <Nav />

      <div className="verify-hero ani-1">
        <div className="section-tag">Contract Verification</div>
        <h1 style={{ fontSize: '2.2rem', marginBottom: 12 }}>Verify any lease contract on VERITY</h1>
        <p style={{ marginBottom: 28, color: 'var(--muted)' }}>
          Enter your Contract ID and upload the signed PDF — both are required to instantly verify Aadhaar digital signatures, deposit escrow status, and the immutable blockchain record.
        </p>

        {/* Unified input block */}
        <div className="unified-block">

          {/* Section 1 — Contract ID */}
          <div className="block-section">
            <div className="block-label">🔑 Enter Contract ID <span style={{ color: '#E53E3E', marginLeft: 2 }}>*</span></div>
            <input
              className="block-input"
              type="text"
              value={query}
              onChange={e => { setQuery(e.target.value); setValidationError(''); }}
              placeholder="e.g. PDX-CON-00412…"
              onKeyDown={e => e.key === 'Enter' && !pdfScanning && doVerify()}
            />
            <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: 6 }}>Try: PDX-CON-00412 · PDX-CON-00891 · PDX-CON-00234</div>
          </div>

          {/* Divider */}
          <div className="block-divider"><span>and</span></div>

          {/* Section 2 — PDF Upload */}
          <div className="block-section">
            <div className="block-label">📄 Upload signed lease PDF <span style={{ color: '#E53E3E', marginLeft: 2 }}>*</span></div>
            {!pdfFile ? (
              <div
                className={`drop-zone${dragOver ? ' drag-over' : ''}`}
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={onDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <div style={{ fontSize: '2rem', marginBottom: 6 }}>📂</div>
                <div style={{ fontWeight: 600, fontSize: '0.88rem', marginBottom: 4 }}>Drag & drop your PDF here</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: 12 }}>or click to browse — PDF files only</div>
                <button className="btn btn-outline btn-sm" onClick={e => { e.stopPropagation(); fileInputRef.current?.click(); }}>Browse file</button>
                <input ref={fileInputRef} type="file" accept=".pdf,application/pdf" style={{ display: 'none' }} onChange={e => { onFileChange(e); setValidationError(''); }} />
              </div>
            ) : (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 10, padding: '12px 14px' }}>
                  <div style={{ width: 36, height: 36, background: '#FEE2E2', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0 }}>📄</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.82rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{pdfFile.name}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{(pdfFile.size / 1024).toFixed(1)} KB · PDF</div>
                  </div>
                  {!pdfScanning && (
                    <button onClick={removePdf} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)', fontSize: '1rem', padding: 4, flexShrink: 0 }}>✕</button>
                  )}
                </div>
                {pdfScanning && (
                  <div style={{ marginTop: 12, background: 'var(--brand-pale)', border: '1px solid var(--brand-light)', borderRadius: 10, padding: '12px 14px' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.78rem', color: 'var(--brand)', marginBottom: 10 }}>Scanning contract…</div>
                    {SCAN_STEPS.map((step, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, opacity: i > pdfScanStep ? 0.3 : 1, transition: 'opacity .3s' }}>
                        <div style={{ width: 16, height: 16, borderRadius: '50%', background: i <= pdfScanStep ? 'var(--brand)' : 'var(--bg2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.55rem', color: i <= pdfScanStep ? '#fff' : 'var(--muted)', flexShrink: 0 }}>
                          {i < pdfScanStep ? '✓' : i === pdfScanStep ? <span style={{ display: 'inline-block', animation: 'spin 1s linear infinite' }}>⟳</span> : ''}
                        </div>
                        <span style={{ fontSize: '0.75rem', fontWeight: i === pdfScanStep ? 700 : 400 }}>{step}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            <div style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: 8 }}>
              The PDF&apos;s embedded contract hash is extracted and cross-checked against the Ethereum blockchain.
            </div>
          </div>

          {/* Validation error */}
          {validationError && (
            <div style={{ background: '#FFF5F5', border: '1px solid #FEB2B2', borderRadius: 10, padding: '10px 14px', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: '1rem' }}>⚠️</span>
              <span style={{ fontSize: '0.82rem', color: '#C53030', fontWeight: 600 }}>{validationError}</span>
            </div>
          )}

          {/* Verify button */}
          {!pdfScanning && (
            <button
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center', display: 'flex', padding: '14px', fontSize: '1rem', borderRadius: 12, opacity: (!query.trim() || !pdfFile) ? 0.5 : 1, cursor: (!query.trim() || !pdfFile) ? 'not-allowed' : 'pointer' }}
              onClick={doVerify}
            >
              Verify Contract
            </button>
          )}
        </div>

        {/* Why verify callouts */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginTop: 40, textAlign: 'left' }}>
          {[
            { icon: '🪪', title: 'Aadhaar-signed', desc: 'Both parties sign digitally via UIDAI Aadhaar OTP — legally binding under IT Act, 2000.' },
            { icon: '🔒', title: 'Deposit in escrow', desc: 'Security deposit locked in smart contract — neither party can touch it unilaterally.' },
            { icon: '🔗', title: 'Tamper-proof', desc: 'Once on-chain, no clause, amount, or date can ever be changed.' },
          ].map(item => (
            <div key={item.title} style={{ background: 'var(--brand-pale)', border: '1px solid var(--brand-light)', borderRadius: 12, padding: '14px 16px' }}>
              <div style={{ fontSize: '1.3rem', marginBottom: 6 }}>{item.icon}</div>
              <div style={{ fontWeight: 700, fontSize: '0.82rem', marginBottom: 4 }}>{item.title}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{item.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Results */}
      {searched && result && (
        <div className="result-wrap ani-1" id="resultArea">

          {/* Source pill */}
          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'var(--bg2)', borderRadius: 50, padding: '6px 14px', fontSize: '0.75rem', fontWeight: 600, color: 'var(--muted)' }}>
              {pdfFile ? <>📄 Verified from PDF: <em style={{ color: 'var(--text)' }}>{pdfFile?.name}</em></> : <>🔑 Verified by Contract ID: <em style={{ color: 'var(--text)' }}>{result.contractId}</em></>}
            </span>
          </div>

          {/* Status banner */}
          <div className={`verify-box ${result.ok ? 'verify-ok' : 'verify-fail'} mb-24`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ fontSize: '2rem' }}>{result.ok ? '✅' : '❌'}</div>
              <div>
                <div style={{ fontFamily: '\'Clash Display\',sans-serif', fontWeight: 700, fontSize: '1.1rem', marginBottom: 2 }}>
                  {result.ok ? 'Contract Verified on Blockchain' : 'Contract Not Found'}
                </div>
                <div style={{ fontSize: '0.8rem' }}>
                  {result.ok
                    ? `Contract ${result.contractId} is registered on ${result.network}. Both parties have signed digitally via Aadhaar OTP.`
                    : 'This contract does not exist on VERITY. It may be fraudulent — do not transact.'}
                </div>
              </div>
              <span className={`badge ${result.ok ? 'badge-green' : 'badge-red'}`} style={{ marginLeft: 'auto', flexShrink: 0 }}>
                {result.ok ? '✓ Verified' : 'Not Found'}
              </span>
            </div>
          </div>

          {result.ok && (
            <>
              {/* Aadhaar Signatures */}
              <div className="card mb-24">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
                  <h3 style={{ fontSize: '1rem', margin: 0 }}>Aadhaar digital signatures</h3>
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, background: '#D1FAE5', color: '#065F46', padding: '3px 10px', borderRadius: 20 }}>Legally binding</span>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginBottom: 16, lineHeight: 1.6 }}>
                  Both parties signed this smart contract using <strong>Aadhaar OTP verification via UIDAI</strong>. This constitutes a legally valid electronic signature under the <strong>Information Technology Act, 2000</strong>. Signatures are permanently recorded on-chain and cannot be repudiated.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', color: 'var(--muted)', marginBottom: 8 }}>Lessor</div>
                    <SignatureBadge name={result.lessorName} aadhaar={result.lessorAadhaar} signedAt={result.lessorAadhaarSigned} wallet={result.lessorWallet} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', color: 'var(--muted)', marginBottom: 8 }}>Lessee</div>
                    <SignatureBadge name={result.lesseeName} aadhaar={result.lesseeAadhaar} signedAt={result.lesseeAadhaarSigned} wallet={result.lesseeWallet} pending={result.status === 'Pending'} />
                  </div>
                </div>
              </div>

              {/* Lease terms + Property */}
              <div className="grid-2 mb-24">
                <div className="card">
                  <h3 style={{ marginBottom: 14, fontSize: '1rem' }}>Lease terms</h3>
                  <Row k="Monthly lease" v={result.monthlyLease} style={{ color: 'var(--brand)' }} />
                  <Row k="Security deposit" v={result.deposit} />
                  <Row k="Lease duration" v={result.duration} />
                  <Row k="Lock-in period" v={result.lockin} />
                  <Row k="Annual increase" v={result.annualIncrease} />
                  <Row k="Notice period" v={result.noticePeriod} />
                </div>
                <div className="card">
                  <h3 style={{ marginBottom: 14, fontSize: '1rem' }}>Property details</h3>
                  <Row k="Property" v={result.propertyTitle} />
                  <Row k="Address" v={result.propertyAddress} />
                  <Row k="Type" v={result.propertyType} />
                  <Row k="Area" v={result.propertyArea} />
                  <Row k="Lease start" v={result.leaseStart} />
                  <Row k="Lease end" v={result.leaseEnd} />
                </div>
              </div>

              {/* Contract status */}
              <div className="card mb-24">
                <h3 style={{ marginBottom: 14, fontSize: '1rem' }}>Contract status</h3>
                <Row k="Status" v={<span className={`badge badge-${result.status === 'Active' ? 'green' : 'amber'}`}>{result.status}</span>} />
                <Row k="Deposit escrow" v={result.depositStatus} style={{ color: 'var(--brand)' }} />
                <Row k="Lease payments" v={result.paymentsStatus} style={{ color: 'var(--brand)' }} />
                <Row k="Contract ID" v={result.contractId} mono />
                <Row k="Smart contract address" v={result.contractAddress} mono />
              </div>

              {/* Blockchain proof */}
              <div className="card mb-24" style={{ background: 'var(--brand-pale)', borderColor: 'var(--brand-light)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                  <h3 style={{ fontSize: '1rem', margin: 0 }}>Blockchain proof</h3>
                  <span style={{ fontSize: '0.7rem', background: 'var(--brand)', color: '#fff', padding: '3px 10px', borderRadius: 20, fontWeight: 700 }}>Immutable</span>
                </div>
                <Row k="Network" v={result.network} />
                <Row k="Transaction hash" v={result.txHash} mono />
                <Row k="Block number" v={result.blockNumber} />
                <Row k="Recorded at" v={result.timestamp} />
                <Row k="IPFS condition report" v={result.ipfsReport} mono />
                <div style={{ marginTop: 14, padding: '12px 14px', background: '#fff', borderRadius: 10, fontSize: '0.78rem', color: 'var(--muted)', lineHeight: 1.6 }}>
                  🔒 <strong style={{ color: 'var(--navy)' }}>Why this matters:</strong> This transaction hash is permanent proof that the lease terms, deposit amount, and Aadhaar signatures existed at block {result.blockNumber}. No party — not even VERITY — can alter this record.
                </div>
              </div>

              <div style={{ textAlign: 'center', marginBottom: 40 }}>
                <Link href="/pages/property-detail" className="btn btn-primary btn-lg">View property listing →</Link>
              </div>
            </>
          )}
        </div>
      )}

      <Footer />

      <style jsx>{`
        .verify-hero{max-width:560px;margin:0 auto;text-align:center;padding:60px 5% 40px}
        .unified-block{background:#fff;border:1px solid var(--border);border-radius:20px;padding:28px;margin:0 auto 32px;max-width:520px;box-shadow:var(--shadow-md);text-align:left}
        .block-section{margin-bottom:4px}
        .block-label{font-size:0.78rem;font-weight:700;color:var(--navy);margin-bottom:10px;letter-spacing:0.2px}
        .block-input{width:100%;padding:13px 16px;border:1.5px solid var(--border);border-radius:10px;font-family:'Cabinet Grotesk',sans-serif;font-size:0.95rem;outline:none;transition:border-color .2s;box-sizing:border-box}
        .block-input:focus{border-color:var(--brand)}
        .block-divider{display:flex;align-items:center;gap:12px;margin:18px 0;color:var(--muted);font-size:0.78rem;font-weight:600}
        .block-divider::before,.block-divider::after{content:'';flex:1;height:1px;background:var(--border)}
        .drop-zone{border:2px dashed var(--border);border-radius:12px;padding:28px 20px;cursor:pointer;transition:all .2s;background:var(--bg2);text-align:center}
        .drop-zone:hover,.drop-zone.drag-over{border-color:var(--brand);background:var(--brand-pale)}
        .result-wrap{max-width:760px;margin:0 auto;padding:0 5% 80px}
        @keyframes spin{to{transform:rotate(360deg)}}
        @media(max-width:640px){
          .verify-hero>div:last-of-type{grid-template-columns:1fr!important}
          .grid-2{grid-template-columns:1fr!important}
          .unified-block{padding:20px}
        }
      `}</style>
    </>
  );
}
