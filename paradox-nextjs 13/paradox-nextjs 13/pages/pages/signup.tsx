import Head from 'next/head';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { useUser, UserProfile } from '../../context/UserContext';
import Link from 'next/link';

const STEPS = ['Your Details', 'Verify Email'];

const STATES = [
  'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Telangana', 'Delhi',
  'Gujarat', 'Rajasthan', 'Uttar Pradesh', 'West Bengal', 'Madhya Pradesh',
  'Punjab', 'Haryana', 'Kerala', 'Andhra Pradesh', 'Odisha',
];

const inp = (hasErr: boolean): React.CSSProperties => ({
  width: '100%', padding: '11px 14px', borderRadius: 10, fontSize: '0.92rem',
  border: `1.5px solid ${hasErr ? '#FC8181' : 'var(--border)'}`,
  fontFamily: "'Cabinet Grotesk', sans-serif", outline: 'none',
  background: hasErr ? '#FFF5F5' : '#fff', boxSizing: 'border-box',
  transition: 'border-color .2s',
});

const row2: React.CSSProperties = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 };

function Field({ label, err: e, children }: { label: string; err?: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <label style={{
        display: 'block', fontSize: '0.78rem', fontWeight: 700,
        color: 'var(--navy)', marginBottom: 6, letterSpacing: '0.2px',
      }}>{label}</label>
      {children}
      {e && (
        <div style={{ fontSize: '0.72rem', color: '#C53030', marginTop: 4, fontWeight: 600 }}>
          ⚠ {e}
        </div>
      )}
    </div>
  );
}

export default function Signup() {
  const router = useRouter();
  const { saveUser } = useUser();
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Personal fields
  const [name, setName]       = useState('');
  const [age, setAge]         = useState('');
  const [gender, setGender]   = useState('Male');
  const [mobile, setMobile]   = useState('');
  const [email, setEmail]     = useState('');
  const [dob, setDob]         = useState('');
  const [occ, setOcc]         = useState('');
  const [aadhaar, setAadhaar] = useState('');
  const [pan, setPan]         = useState('');
  const [addr, setAddr]       = useState('');
  const [pin, setPin]         = useState('');
  const [state, setState]     = useState('Maharashtra');

  // Declaration checkbox
  const [agreed, setAgreed] = useState(false);

  // OTP / verification
  const [otpSent, setOtpSent]         = useState(false);
  const [otp, setOtp]                 = useState('');
  const [otpVerified, setOtpVerified] = useState(false);
  const [submitting, setSubmitting]   = useState(false);

  const clearErr = (field: string) =>
    setErrors(prev => { const n = { ...prev }; delete n[field]; return n; });

  const validateStep1 = () => {
    const e: Record<string, string> = {};
    if (!name.trim())   e.name   = 'Full name is required';
    if (!mobile.trim() || !/^[6-9]\d{9}$/.test(mobile.replace(/\s/g, '')))
      e.mobile = 'Enter a valid 10-digit mobile number';
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email))
      e.email = 'Enter a valid email address';
    if (!dob)           e.dob    = 'Date of birth is required';
    if (!occ.trim())    e.occ    = 'Occupation is required';
    if (!aadhaar.trim() || aadhaar.replace(/\s/g, '').length < 12)
      e.aadhaar = 'Enter a valid 12-digit Aadhaar number';
    if (!pan.trim() || !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan.toUpperCase()))
      e.pan = 'Enter a valid PAN (e.g. ABCDE1234F)';
    if (!addr.trim())   e.addr   = 'Address is required';
    if (!pin.trim() || pin.length !== 6)
      e.pin = 'Enter a valid 6-digit pincode';
    if (!agreed)
      e.agreed = 'You must confirm the declaration to continue';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const nextStep = () => {
    if (step === 1 && !validateStep1()) return;
    setStep(2);
  };

  const sendOtp = () => setOtpSent(true);

  const verifyOtp = () => {
    if (otp.length === 6) {
      setOtpVerified(true);
      setErrors({});
    } else {
      setErrors({ otp: 'Enter a valid 6-digit OTP.' });
    }
  };

  const finish = () => {
    setSubmitting(true);
    const profile: UserProfile = {
      name, age, gender, mobile, email, dob,
      aadhaar, pan: pan.toUpperCase(), occ, addr, pin, state,
      pType: 'Retail shop', pBldg: '', pUnit: '', pAddr: '',
      pLoc: '', pPin: '', pDist: '', pState: 'Maharashtra',
      pArea: '500–1000 sq ft', signedUp: true,
    };
    setTimeout(() => {
      saveUser(profile);
      router.push('/pages/dashboard');
    }, 1200);
  };

  const initials = name
    ? name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
    : '?';

  return (
    <>
      <Head><title>Create Account — VERITY</title></Head>

      <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' }}>

        {/* Top bar */}
        <div style={{
          padding: '18px 5%', borderBottom: '1px solid var(--border)',
          background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{
            fontFamily: "'Clash Display', sans-serif", fontWeight: 700,
            fontSize: '1.3rem', color: 'var(--navy)',
          }}>
            VERITY
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
            Already have an account?{' '}
            <Link href="/pages/dashboard" style={{ color: 'var(--brand)', fontWeight: 600 }}>
              Sign in →
            </Link>
          </div>
        </div>

        <div style={{
          flex: 1, display: 'flex', alignItems: 'flex-start',
          justifyContent: 'center', padding: '44px 5% 80px',
        }}>
          <div style={{ width: '100%', maxWidth: 580 }}>

            {/* Hero text */}
            <div style={{ textAlign: 'center', marginBottom: 36 }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'var(--brand-light)', color: 'var(--brand)',
                fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase',
                letterSpacing: '1.5px', padding: '5px 14px', borderRadius: 50, marginBottom: 16,
              }}>
                Create your VERITY account
              </div>
              <h1 style={{ fontSize: '1.9rem', marginBottom: 8 }}>Get started in minutes</h1>
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
                Your details are used to auto-fill lease agreements — no repeated entry, ever.
              </p>
            </div>

            {/* Stepper */}
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 36 }}>
              {STEPS.map((label, i) => {
                const num = i + 1;
                const active = step === num;
                const done = step > num;
                return (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', flex: i < STEPS.length - 1 ? 1 : 'none' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                      <div style={{
                        width: 38, height: 38, borderRadius: '50%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 700, fontSize: '0.88rem',
                        background: done || active ? 'var(--brand)' : 'var(--bg2)',
                        color: done || active ? '#fff' : 'var(--muted)',
                        border: `2px solid ${done || active ? 'var(--brand)' : 'var(--border)'}`,
                        transition: 'all .3s',
                      }}>
                        {done ? '✓' : num}
                      </div>
                      <div style={{
                        fontSize: '0.68rem', fontWeight: 600, whiteSpace: 'nowrap',
                        color: active ? 'var(--brand)' : done ? 'var(--navy)' : 'var(--muted)',
                      }}>{label}</div>
                    </div>
                    {i < STEPS.length - 1 && (
                      <div style={{
                        flex: 1, height: 2, margin: '0 10px', marginBottom: 22,
                        background: done ? 'var(--brand)' : 'var(--border)',
                        transition: 'background .3s',
                      }} />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Card */}
            <div style={{
              background: '#fff', border: '1px solid var(--border)',
              borderRadius: 20, padding: 32, boxShadow: 'var(--shadow-md)',
            }}>

              {/* ══ STEP 1 — Personal Details ══ */}
              {step === 1 && (
                <>
                  <h2 style={{ fontSize: '1.1rem', marginBottom: 4 }}>Your personal details</h2>
                  <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginBottom: 24 }}>
                    These details auto-fill lease agreements when you act as Lessor or Lessee.
                  </p>

                  <div style={row2}>
                    <Field label="Full name *" err={errors.name}>
                      <input style={inp(!!errors.name)} value={name} placeholder="e.g. Ravi Sharma"
                        onChange={e => { setName(e.target.value); clearErr('name'); }} />
                    </Field>
                    <Field label="Age">
                      <input style={inp(false)} type="number" value={age} placeholder="e.g. 29"
                        onChange={e => setAge(e.target.value)} />
                    </Field>
                  </div>

                  <div style={row2}>
                    <Field label="Mobile number *" err={errors.mobile}>
                      <input style={inp(!!errors.mobile)} value={mobile} placeholder="9876543210"
                        onChange={e => { setMobile(e.target.value.replace(/\D/g, '')); clearErr('mobile'); }}
                        maxLength={10} />
                    </Field>
                    <Field label="Email address *" err={errors.email}>
                      <input style={inp(!!errors.email)} type="email" value={email} placeholder="you@example.com"
                        onChange={e => { setEmail(e.target.value); clearErr('email'); }} />
                    </Field>
                  </div>

                  <div style={row2}>
                    <Field label="Date of birth *" err={errors.dob}>
                      <input style={inp(!!errors.dob)} type="date" value={dob}
                        onChange={e => { setDob(e.target.value); clearErr('dob'); }} />
                    </Field>
                    <Field label="Gender">
                      <select style={inp(false)} value={gender} onChange={e => setGender(e.target.value)}>
                        <option>Male</option><option>Female</option><option>Other</option>
                      </select>
                    </Field>
                  </div>

                  <Field label="Occupation *" err={errors.occ}>
                    <input style={inp(!!errors.occ)} value={occ}
                      placeholder="e.g. Business Owner, Salaried, Freelancer"
                      onChange={e => { setOcc(e.target.value); clearErr('occ'); }} />
                  </Field>

                  {/* KYC section */}
                  <div style={{ borderTop: '1px solid var(--border)', margin: '20px 0 20px', paddingTop: 20 }}>
                    <div style={{
                      fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase',
                      letterSpacing: '1px', color: 'var(--muted)', marginBottom: 16,
                    }}>KYC Documents</div>
                    <div style={row2}>
                      <Field label="Aadhaar number *" err={errors.aadhaar}>
                        <input style={inp(!!errors.aadhaar)} value={aadhaar} placeholder="XXXX XXXX XXXX"
                          onChange={e => { setAadhaar(e.target.value); clearErr('aadhaar'); }}
                          maxLength={14} />
                      </Field>
                      <Field label="PAN number *" err={errors.pan}>
                        <input style={inp(!!errors.pan)} value={pan} placeholder="ABCDE1234F"
                          onChange={e => { setPan(e.target.value.toUpperCase()); clearErr('pan'); }}
                          maxLength={10} />
                      </Field>
                    </div>
                  </div>

                  {/* Address section */}
                  <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20, marginBottom: 20 }}>
                    <div style={{
                      fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase',
                      letterSpacing: '1px', color: 'var(--muted)', marginBottom: 16,
                    }}>Permanent Address</div>
                    <Field label="Full address *" err={errors.addr}>
                      <textarea
                        style={{ ...inp(!!errors.addr), minHeight: 72, resize: 'vertical' }}
                        value={addr} placeholder="Flat / Shop No., Building, Street, Area, City"
                        onChange={e => { setAddr(e.target.value); clearErr('addr'); }}
                      />
                    </Field>
                    <div style={row2}>
                      <Field label="Pincode *" err={errors.pin}>
                        <input style={inp(!!errors.pin)} value={pin} placeholder="411045"
                          onChange={e => { setPin(e.target.value.replace(/\D/g, '')); clearErr('pin'); }}
                          maxLength={6} />
                      </Field>
                      <Field label="State">
                        <select style={inp(false)} value={state} onChange={e => setState(e.target.value)}>
                          {STATES.map(s => <option key={s}>{s}</option>)}
                        </select>
                      </Field>
                    </div>
                  </div>

                  {/* ── Declaration checkbox ── */}
                  <div style={{
                    border: `1.5px solid ${errors.agreed ? '#FC8181' : agreed ? 'var(--brand)' : 'var(--border)'}`,
                    borderRadius: 12,
                    background: errors.agreed ? '#FFF5F5' : agreed ? 'var(--brand-pale)' : 'var(--bg2)',
                    padding: '16px 18px',
                    marginBottom: 4,
                    transition: 'all .2s',
                  }}>
                    <label style={{ display: 'flex', alignItems: 'flex-start', gap: 12, cursor: 'pointer' }}>
                      <div style={{ position: 'relative', flexShrink: 0, marginTop: 2 }}>
                        <input
                          type="checkbox"
                          checked={agreed}
                          onChange={e => { setAgreed(e.target.checked); clearErr('agreed'); }}
                          style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
                        />
                        <div style={{
                          width: 20, height: 20, borderRadius: 6,
                          border: `2px solid ${agreed ? 'var(--brand)' : errors.agreed ? '#FC8181' : 'var(--border)'}`,
                          background: agreed ? 'var(--brand)' : '#fff',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          transition: 'all .2s',
                        }}>
                          {agreed && <span style={{ color: '#fff', fontSize: '0.7rem', fontWeight: 700 }}>✓</span>}
                        </div>
                      </div>
                      <div style={{ fontSize: '0.8rem', lineHeight: 1.6, color: 'var(--text)' }}>
                        <strong style={{ color: 'var(--navy)' }}>Declaration of accuracy</strong>
                        <br />
                        I, <strong>{name || 'the undersigned'}</strong>, hereby confirm that all information
                        provided above — including my name, date of birth, Aadhaar number, PAN, address,
                        and contact details — is true, accurate, and complete to the best of my knowledge.
                        I understand that providing false or misleading information on VERITY constitutes
                        a violation of the{' '}
                        <strong>Information Technology Act, 2000</strong> and may result in legal liability.
                        I authorise VERITY to use this information for lease agreement purposes.
                      </div>
                    </label>
                  </div>
                  {errors.agreed && (
                    <div style={{ fontSize: '0.72rem', color: '#C53030', fontWeight: 600, marginBottom: 16, marginTop: 6 }}>
                      ⚠ {errors.agreed}
                    </div>
                  )}

                  <button
                    className="btn btn-primary"
                    style={{ width: '100%', justifyContent: 'center', padding: '14px', marginTop: 24, fontSize: '1rem' }}
                    onClick={nextStep}
                  >
                    Continue to Verification →
                  </button>
                </>
              )}

              {/* ══ STEP 2 — Email OTP Verification ══ */}
              {step === 2 && (
                <>
                  <h2 style={{ fontSize: '1.1rem', marginBottom: 4 }}>Verify your email</h2>
                  <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginBottom: 24 }}>
                    A one-time OTP will be sent to your email address to confirm your account.
                  </p>

                  {/* Summary preview */}
                  <div style={{
                    background: 'var(--bg2)', border: '1px solid var(--border)',
                    borderRadius: 14, padding: '16px 18px', marginBottom: 24,
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                      <div style={{
                        width: 44, height: 44, borderRadius: '50%',
                        background: 'var(--brand-light)', color: 'var(--brand)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: '1rem',
                      }}>
                        {initials}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{email} · {mobile}</div>
                      </div>
                      <span className="badge badge-green" style={{ marginLeft: 'auto' }}>✓ Declaration signed</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px 20px', fontSize: '0.78rem' }}>
                      {[
                        ['Aadhaar', aadhaar], ['PAN', pan],
                        ['Occupation', occ], ['State', state],
                      ].map(([k, v]) => (
                        <div key={k} style={{
                          display: 'flex', justifyContent: 'space-between',
                          padding: '5px 0', borderBottom: '1px solid var(--border)',
                        }}>
                          <span style={{ color: 'var(--muted)' }}>{k}</span>
                          <span style={{ fontWeight: 600 }}>{v}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {!otpVerified ? (
                    <>
                      <div style={{
                        background: 'var(--brand-pale)', border: '1px solid var(--brand-light)',
                        borderRadius: 12, padding: '14px 16px', marginBottom: 20, fontSize: '0.8rem',
                      }}>
                        <div style={{ fontWeight: 700, color: 'var(--brand)', marginBottom: 4 }}>
                          ✉️ Email OTP Verification
                        </div>
                        <div style={{ color: 'var(--muted)' }}>
                          OTP will be sent to:{' '}
                          <strong style={{ color: 'var(--text)' }}>{email}</strong>
                        </div>
                      </div>

                      {!otpSent ? (
                        <button
                          className="btn btn-primary"
                          style={{ width: '100%', justifyContent: 'center', padding: '13px' }}
                          onClick={sendOtp}
                        >
                          Send OTP to Email
                        </button>
                      ) : (
                        <>
                          <Field label="Enter 6-digit OTP *" err={errors.otp}>
                            <input
                              style={{
                                ...inp(!!errors.otp),
                                letterSpacing: '0.4rem', fontSize: '1.3rem',
                                textAlign: 'center', fontWeight: 700,
                              }}
                              value={otp}
                              placeholder="● ● ● ● ● ●"
                              onChange={e => { setOtp(e.target.value.replace(/\D/g, '')); clearErr('otp'); }}
                              maxLength={6}
                            />
                          </Field>
                          <div style={{ fontSize: '0.72rem', color: 'var(--muted)', marginBottom: 16 }}>
                            Demo mode: enter any 6 digits (e.g.{' '}
                            <strong style={{ color: 'var(--navy)' }}>123456</strong>)
                          </div>
                          <button
                            className="btn btn-primary"
                            style={{ width: '100%', justifyContent: 'center', padding: '13px' }}
                            onClick={verifyOtp}
                          >
                            Verify OTP & Create Account
                          </button>
                          <button
                            style={{
                              width: '100%', marginTop: 10, background: 'none', border: 'none',
                              color: 'var(--brand)', fontSize: '0.82rem', cursor: 'pointer', fontWeight: 600,
                            }}
                            onClick={() => { setOtp(''); setOtpSent(false); }}
                          >
                            Resend OTP
                          </button>
                        </>
                      )}

                      <button
                        className="btn btn-outline"
                        style={{ width: '100%', justifyContent: 'center', marginTop: 14, padding: '11px' }}
                        onClick={() => setStep(1)}
                      >
                        ← Back to details
                      </button>
                    </>
                  ) : (
                    <>
                      <div style={{ textAlign: 'center', padding: '12px 0 24px' }}>
                        <div style={{
                          width: 68, height: 68, borderRadius: '50%', background: '#D1FAE5',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '2rem', margin: '0 auto 16px',
                        }}>✓</div>
                        <div style={{
                          fontFamily: "'Clash Display', sans-serif", fontWeight: 700,
                          fontSize: '1.15rem', marginBottom: 8,
                        }}>
                          Email Verified!
                        </div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--muted)', maxWidth: 360, margin: '0 auto' }}>
                          Your email is verified. Your account is ready. You can now sign and create
                          blockchain-backed lease agreements on VERITY.
                        </div>
                      </div>

                      <button
                        className="btn btn-primary"
                        style={{
                          width: '100%', justifyContent: 'center',
                          padding: '14px', fontSize: '1rem',
                          opacity: submitting ? 0.7 : 1,
                        }}
                        onClick={finish}
                        disabled={submitting}
                      >
                        {submitting ? 'Setting up your account…' : 'Go to Dashboard →'}
                      </button>

                      <div style={{
                        display: 'flex', alignItems: 'center', gap: 12,
                        margin: '20px 0', color: 'var(--muted)', fontSize: '0.78rem', fontWeight: 600,
                      }}>
                        <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
                        own a property?
                        <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
                      </div>

                      <button
                        className="btn btn-outline"
                        style={{
                          width: '100%', justifyContent: 'center',
                          padding: '13px', gap: 8, fontSize: '0.92rem',
                        }}
                        onClick={() => {
                          const profile: UserProfile = {
                            name, age, gender, mobile, email, dob,
                            aadhaar, pan: pan.toUpperCase(), occ, addr, pin, state,
                            pType: 'Retail shop', pBldg: '', pUnit: '', pAddr: '',
                            pLoc: '', pPin: '', pDist: '', pState: 'Maharashtra',
                            pArea: '500–1000 sq ft', signedUp: true,
                          };
                          saveUser(profile);
                          router.push('/pages/profile?section=property');
                        }}
                      >
                        🏢 List your property →
                      </button>

                      <p style={{
                        fontSize: '0.7rem', color: 'var(--muted)',
                        textAlign: 'center', marginTop: 12, lineHeight: 1.5,
                      }}>
                        You can also add or update property details anytime from your Profile.
                      </p>
                    </>
                  )}
                </>
              )}
            </div>

            <p style={{
              textAlign: 'center', fontSize: '0.72rem',
              color: 'var(--muted)', marginTop: 20, lineHeight: 1.6,
            }}>
              By creating an account you agree to VERITY{' '}
              <a href="#" style={{ color: 'var(--brand)' }}>Terms of Service</a> and{' '}
              <a href="#" style={{ color: 'var(--brand)' }}>Privacy Policy</a>.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
