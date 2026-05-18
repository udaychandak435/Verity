import Head from 'next/head';
import Nav from '../../components/Nav';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function AgreementPreview() {
  const router = useRouter();
  const [lessor, setLandlord] = useState('Ramesh Kumar Sharma');
  const [lessee, setTenant] = useState('Priya Mehta');
  const [rent, setRent] = useState('55,000');
  const [depositAmt, setDepositAmt] = useState('1,65,000');
  const [address, setAddress] = useState('FC Road, Pune 411005');
  const [hash, setHash] = useState('PDX-2026-00142 · 0x7f3ac4d891b2e56f0a3c7d8e2f4b9a1d3c5e7f2a8b4d6e0c1f3a5b7d9e2f4c6d8');
  const [today, setToday] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setLandlord(localStorage.getItem('pdx_landlord') || 'Ramesh Kumar Sharma');
      setTenant(localStorage.getItem('pdx_tenant') || 'Priya Mehta');
      setRent(localStorage.getItem('pdx_rent') || '55,000');
      setDepositAmt(localStorage.getItem('pdx_deposit') || '1,65,000');
      setAddress(localStorage.getItem('pdx_address') || 'FC Road, Pune 411005');
      setHash(localStorage.getItem('pdx_hash') || 'PDX-2026-00142 · 0x7f3ac4d891b2e56f0a3c7d8e2f4b9a1d3c5e7f2a8b4d6e0c1f3a5b7d9e2f4c6d8');
    }
    const now = new Date();
    setToday(now.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }));
    const end = new Date(now);
    end.setMonth(end.getMonth() + 11);
    setEndDate(end.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }));
  }, []);

  const liInit = lessor.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const tiInit = lessee.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const txHash = hash.includes('·') ? hash.split('·')[1]?.trim() : hash;

  return (
    <>
      <Head><title>Agreement Preview — VERITY</title></Head>
      <Nav />
      <div style={{ maxWidth: 800, margin: '32px auto 80px', padding: '0 5%' }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginBottom: 16 }}>
          <Link href="/pages/dashboard" style={{ color: 'var(--brand)' }}>Dashboard</Link> → Agreement Preview
        </div>

        <div className="page-actions ani-1">
          <button onClick={() => window.print()} className="btn btn-outline">🖨️ Print</button>
          <button onClick={() => window.print()} className="btn btn-accent">⬇️ Download PDF</button>
          <button onClick={() => { alert('Contract generated and recorded on Ethereum! Both parties notified via SMS and email.'); router.push('/pages/dashboard'); }} className="btn btn-primary">✓ Generate Contract</button>
        </div>

        <div className="agreement-doc ani-2" id="agreementDoc">
          <h1>LEASE AGREEMENT</h1>
          <div className="doc-sub">This agreement is created and stored on the Ethereum blockchain via VERITY platform.</div>

          <div className="doc-section">
            <h3>Parties to the agreement</h3>
            <div className="doc-row"><div className="doc-label">Lessor</div><div className="doc-val">{lessor}</div></div>
            <div className="doc-row"><div className="doc-label">Lessee</div><div className="doc-val">{lessee}</div></div>
            <div className="doc-row"><div className="doc-label">Agreement date</div><div className="doc-val">{today}</div></div>
            <div className="doc-row"><div className="doc-label">Reference number</div><div className="doc-val" style={{ fontFamily: 'monospace', fontSize: '0.75rem' }}>{hash}</div></div>
          </div>

          <div className="doc-section">
            <h3>Property description</h3>
            <div className="doc-row"><div className="doc-label">Property address</div><div className="doc-val">{address}</div></div>
            <div className="doc-row"><div className="doc-label">Property type</div><div className="doc-val">Commercial retail shop</div></div>
            <div className="doc-row"><div className="doc-label">Area</div><div className="doc-val">650 sq ft (approx.)</div></div>
            <div className="doc-row"><div className="doc-label">Furnishing status</div><div className="doc-val">Fully furnished</div></div>
          </div>

          <div className="doc-section">
            <h3>Financial terms</h3>
            <div className="doc-row"><div className="doc-label">Monthly lease</div><div className="doc-val" style={{ fontWeight: 700, color: 'var(--brand)' }}>₹{rent}/month</div></div>
            <div className="doc-row"><div className="doc-label">Security deposit</div><div className="doc-val">₹{depositAmt} (held in smart contract escrow)</div></div>
            <div className="doc-row"><div className="doc-label">Lease duration</div><div className="doc-val">11 months</div></div>
            <div className="doc-row"><div className="doc-label">Lease start date</div><div className="doc-val">{today}</div></div>
            <div className="doc-row"><div className="doc-label">Lease end date</div><div className="doc-val">{endDate}</div></div>
            <div className="doc-row"><div className="doc-label">Lock-in period</div><div className="doc-val">3 months</div></div>
            <div className="doc-row"><div className="doc-label">Annual rent increase</div><div className="doc-val">5% per annum</div></div>
            <div className="doc-row"><div className="doc-label">Notice period</div><div className="doc-val">1 month</div></div>
          </div>

          <div className="doc-section">
            <h3>Terms and conditions</h3>
            {[
              'The Lessee shall use the premises solely for commercial retail purposes as agreed and shall not change the usage without prior written consent from the Lessor.',
              `The security deposit of ₹${depositAmt} is held in a smart contract escrow on the Ethereum blockchain and will be released to the Lessee upon vacating the premises, subject to deductions for damages beyond normal wear and tear.`,
              'Monthly lease is due on or before the 5th of each calendar month. Late payment beyond a 7-day grace period will attract a penalty of ₹500 per day.',
              'The Lessee shall not sublet, assign, or transfer the lease to any third party without written consent from the Lessor.',
              'The Lessor shall maintain the structural integrity of the property. The Lessee shall be responsible for day-to-day maintenance and minor repairs.',
              'Electricity, water, and other utility bills shall be paid directly by the Lessee based on actual consumption.',
              'Both parties agree to resolve disputes via the on-chain arbitration mechanism provided by the VERITY platform before approaching any court.',
              'This agreement is valid and enforceable under the Indian Contract Act, 1872, the Transfer of Property Act, 1882, and the Information Technology Act, 2000.',
            ].map((c, i) => <div key={i} className="doc-clause">{c}</div>)}
          </div>

          <div className="doc-section">
            <h3>Blockchain verification</h3>
            <div className="doc-row"><div className="doc-label">Network</div><div className="doc-val">Ethereum Mainnet</div></div>
            <div className="doc-row"><div className="doc-label">Contract address</div><div className="doc-val" style={{ fontFamily: 'monospace', fontSize: '0.72rem' }}>0x4Cf8E1b2A3D5F7E9C0B2D4F6A8C0E2B4D6F8A0C2</div></div>
            <div className="doc-row"><div className="doc-label">Transaction hash</div><div className="doc-val" style={{ fontFamily: 'monospace', fontSize: '0.72rem' }}>{txHash}</div></div>
            <div className="doc-row"><div className="doc-label">IPFS condition report</div><div className="doc-val" style={{ fontFamily: 'monospace', fontSize: '0.72rem' }}>QmX7fTa...pending upload</div></div>
          </div>

          <div className="sig-row">
            <div className="sig-box">
              <div style={{ fontSize: '2rem', marginBottom: 8 }}>{liInit}</div>
              <div className="sig-name">{lessor}</div>
              <div className="sig-role">Lessor</div>
              <div className="sig-stamp">✓ Signed with Aadhaar OTP</div>
            </div>
            <div className="sig-box">
              <div style={{ fontSize: '2rem', marginBottom: 8 }}>{tiInit}</div>
              <div className="sig-name">{lessee}</div>
              <div className="sig-role">Lessee</div>
              <div className="sig-stamp">✓ Signed with Aadhaar OTP</div>
            </div>
          </div>

          <div className="watermark">
            This document is generated by VERITY — Blockchain Lease Platform. Powered by Ethereum + IPFS + Aadhaar KYC.<br />
            Agreement hash: <span style={{ fontFamily: 'monospace' }}>{hash}</span>
          </div>
        </div>
      </div>
    </>
  );
}
