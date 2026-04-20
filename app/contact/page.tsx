"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: 'c6e93123-fd49-4c99-bb4e-0e899425a7fc',
          subject: `New Lead from ${formData.name}`,
          name: formData.name,
          phone: formData.phone,
          email: formData.email || 'Not provided',
          message: formData.message || 'Not provided',
        }),
      });
      const text = await response.text();
      try {
        const result = JSON.parse(text);
        if (result.success) {
          setStatus('success');
          setFormData({ name: '', email: '', phone: '', message: '' });
          setTimeout(() => setStatus('idle'), 6000);
        } else {
          setStatus('idle');
          alert('Something went wrong. Please try again.');
        }
      } catch {
        setStatus('idle');
        alert('Your network blocked the request. Try a mobile hotspot.');
      }
    } catch {
      setStatus('idle');
      alert('Network error. Please try again.');
    }
  };

  return (
    <main style={{ fontFamily: "'Syne', sans-serif", background: '#0C0B09', color: '#EDE8DC', overflowX: 'hidden', minHeight: '100vh' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --lime: #BDFF00;
          --lime-dim: rgba(189,255,0,0.08);
          --cream: #EDE8DC;
          --cream-dim: rgba(237,232,220,0.38);
          --bg: #0C0B09;
          --bg2: #121009;
          --border: rgba(237,232,220,0.1);
        }

        a { text-decoration: none; color: inherit; }
        button { font-family: 'Syne', sans-serif; }

        @keyframes fu { from { opacity: 0; transform: translateY(32px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.94); } to { opacity: 1; transform: scale(1); } }
        @keyframes check { from { stroke-dashoffset: 50; } to { stroke-dashoffset: 0; } }
        @keyframes pingo { 0% { transform: scale(1); opacity: 1; } 75%,100% { transform: scale(2.2); opacity: 0; } }

        .fu   { animation: fu 0.7s cubic-bezier(0.22,1,0.36,1) both; }
        .fu-1 { animation: fu 0.7s 0.1s cubic-bezier(0.22,1,0.36,1) both; }
        .fu-2 { animation: fu 0.7s 0.2s cubic-bezier(0.22,1,0.36,1) both; }
        .fu-3 { animation: fu 0.7s 0.32s cubic-bezier(0.22,1,0.36,1) both; }
        .scale-in { animation: scaleIn 0.45s cubic-bezier(0.34,1.56,0.64,1) both; }
        .slide-down { animation: slideDown 0.25s ease-out; }
        .check-path { stroke-dasharray: 50; stroke-dashoffset: 50; animation: check 0.5s 0.3s ease-out forwards; }
        .ping-dot { animation: pingo 2s cubic-bezier(0,0,0.2,1) infinite; }

        /* ── nav ── */
        .nav-root { position: fixed; top: 0; width: 100%; z-index: 50; transition: all 0.4s; }
        .nav-inner { max-width: 1320px; margin: 0 auto; padding: 0 28px; height: 66px; display: flex; align-items: center; justify-content: space-between; }
        .nav-link { font-family: 'Space Mono', monospace; font-size: 10.5px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--cream-dim); transition: color 0.2s; }
        .nav-link:hover { color: var(--cream); }
        .nav-link.active { color: var(--lime); }
        .nav-links { display: flex; align-items: center; gap: 36px; }

        .lime-btn {
          background: var(--lime); color: var(--bg); font-weight: 700;
          border: none; cursor: pointer; border-radius: 10px;
          padding: 10px 22px; font-size: 13.5px; letter-spacing: -0.01em; transition: all 0.22s;
        }
        .lime-btn:hover { background: #CBFF22; transform: translateY(-2px); box-shadow: 0 10px 40px rgba(189,255,0,0.22); }
        .lime-btn:disabled { opacity: 0.55; cursor: not-allowed; transform: none; box-shadow: none; }

        .ghost-btn { background: transparent; border: 1px solid var(--border); color: var(--cream); cursor: pointer; border-radius: 10px; padding: 10px 22px; font-size: 13.5px; transition: all 0.22s; font-family: 'Syne', sans-serif; font-weight: 600; }
        .ghost-btn:hover { border-color: rgba(189,255,0,0.45); background: var(--lime-dim); }

        .mob-btn { display: none; background: none; border: none; cursor: pointer; color: var(--cream); padding: 6px; }
        .mob-menu { background: #0F0E0C; border-top: 1px solid var(--border); padding: 16px 28px; display: flex; flex-direction: column; }
        .mob-item { padding: 15px 0; border-bottom: 1px solid var(--border); color: rgba(237,232,220,0.6); font-size: 14px; font-weight: 500; display: block; }

        /* ── page header ── */
        .page-header {
          padding: 128px 28px 72px;
          max-width: 1320px; margin: 0 auto;
          border-bottom: 1px solid var(--border);
        }
        .page-badge {
          display: inline-flex; align-items: center; gap: 10px;
          border: 1px solid var(--border); border-radius: 100px;
          padding: 7px 14px; font-family: 'Space Mono', monospace;
          font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--cream-dim); margin-bottom: 28px; width: fit-content;
        }
        .page-title { font-size: clamp(52px, 8vw, 116px); font-weight: 800; letter-spacing: -0.04em; line-height: 0.9; }
        .page-title span { color: var(--lime); display: block; }

        /* ── main layout ── */
        .contact-grid { display: grid; grid-template-columns: 340px 1fr; gap: 0; max-width: 1320px; margin: 0 auto; min-height: 60vh; }
        .contact-left { padding: 56px 28px; border-right: 1px solid var(--border); display: flex; flex-direction: column; gap: 0; }
        .contact-right { padding: 56px 48px; }

        /* info items */
        .info-label { font-family: 'Space Mono', monospace; font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--cream-dim); margin-bottom: 6px; }
        .info-card {
          padding: 22px 0;
          border-bottom: 1px solid var(--border);
          display: block; transition: all 0.2s;
        }
        .info-card:first-of-type { border-top: 1px solid var(--border); }
        .info-card-inner { display: flex; align-items: flex-start; gap: 14px; }
        .info-icon { width: 36px; height: 36px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .info-value { font-size: 14px; font-weight: 600; transition: color 0.2s; line-height: 1.4; }
        .info-card:hover .info-value { color: var(--lime); }

        .online-strip {
          margin-top: 28px;
          display: flex; align-items: center; gap: 10px;
          font-family: 'Space Mono', monospace; font-size: 10px;
          color: var(--cream-dim); letter-spacing: 0.06em;
        }
        .online-dot { width: 7px; height: 7px; border-radius: 50%; background: #4ade80; position: relative; flex-shrink: 0; }
        .online-dot::after { content: ''; position: absolute; inset: 0; border-radius: 50%; background: #4ade80; animation: pingo 2s cubic-bezier(0,0,0.2,1) infinite; }

        /* ── form ── */
        .form-title { font-size: 22px; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 36px; }

        .field { margin-bottom: 22px; }
        .field-label { display: block; font-family: 'Space Mono', monospace; font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--cream-dim); margin-bottom: 10px; }
        .field-label span { color: var(--lime); }
        .field-label em { color: rgba(237,232,220,0.25); font-style: normal; font-family: 'Syne', sans-serif; font-size: 11px; text-transform: none; letter-spacing: 0; }

        .field-input {
          width: 100%; padding: 14px 18px; border-radius: 12px;
          background: rgba(237,232,220,0.04); border: 1px solid var(--border);
          color: var(--cream); font-size: 14.5px; outline: none;
          transition: all 0.2s; font-family: 'Syne', sans-serif;
          appearance: none;
        }
        .field-input::placeholder { color: rgba(237,232,220,0.22); }
        .field-input:hover { border-color: rgba(237,232,220,0.18); background: rgba(237,232,220,0.055); }
        .field-input:focus { border-color: rgba(189,255,0,0.55); background: rgba(189,255,0,0.04); box-shadow: 0 0 0 3px rgba(189,255,0,0.09); }

        .field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }

        .submit-btn {
          width: 100%; background: var(--lime); color: var(--bg); border: none;
          border-radius: 12px; padding: 16px 24px; font-size: 15px; font-weight: 700;
          cursor: pointer; display: flex; align-items: center; justify-content: center;
          gap: 8px; transition: all 0.22s; margin-top: 8px; font-family: 'Syne', sans-serif;
          letter-spacing: -0.01em;
        }
        .submit-btn:hover { background: #CBFF22; transform: translateY(-2px); box-shadow: 0 12px 44px rgba(189,255,0,0.22); }
        .submit-btn:disabled { opacity: 0.55; cursor: not-allowed; transform: none; box-shadow: none; }

        .spin { animation: spin 0.8s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }

        .privacy-note { text-align: center; font-family: 'Space Mono', monospace; font-size: 10px; color: rgba(237,232,220,0.22); letter-spacing: 0.05em; margin-top: 14px; }

        /* ── success overlay ── */
        .success-overlay {
          position: absolute; inset: 0; border-radius: 20px;
          background: rgba(12,11,9,0.97); z-index: 20;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          text-align: center; padding: 40px;
        }
        .success-icon { width: 72px; height: 72px; border-radius: 50%; background: rgba(74,222,128,0.12); border: 1px solid rgba(74,222,128,0.3); display: flex; align-items: center; justify-content: center; margin-bottom: 20px; }

        /* ── footer ── */
        .footer { border-top: 1px solid var(--border); padding: 32px 28px; max-width: 1320px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px; }
        .footer-brand { font-size: 17px; font-weight: 800; }
        .footer-copy { font-family: 'Space Mono', monospace; font-size: 10px; color: var(--cream-dim); letter-spacing: 0.05em; }
        .footer-links { display: flex; gap: 24px; }
        .footer-link { font-size: 12px; color: var(--cream-dim); transition: color 0.2s; }
        .footer-link:hover { color: var(--lime); }

        /* wa float */
        .wa-float { position: fixed; bottom: 24px; right: 24px; z-index: 50; background: #25D366; border-radius: 16px; padding: 14px; box-shadow: 0 8px 32px rgba(37,211,102,0.3); transition: all 0.25s; display: flex; }
        .wa-float:hover { transform: scale(1.08); box-shadow: 0 12px 44px rgba(37,211,102,0.45); }

        /* responsive */
        @media (max-width: 900px) {
          .nav-links { display: none; }
          .mob-btn { display: block; }
          .contact-grid { grid-template-columns: 1fr; }
          .contact-left { border-right: none; border-bottom: 1px solid var(--border); padding: 40px 20px; }
          .contact-right { padding: 40px 20px; }
          .page-header { padding: 110px 20px 56px; }
        }
        @media (max-width: 520px) {
          .field-row { grid-template-columns: 1fr; }
          .footer { padding: 28px 20px; flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      {/* WhatsApp */}
      <a href="https://wa.me/918421526195" target="_blank" rel="noopener noreferrer" className="wa-float" aria-label="WhatsApp">
        <svg width="26" height="26" fill="white" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>

      {/* ── Nav ── */}
      <header
        className="nav-root"
        style={{
          background: scrolled ? 'rgba(12,11,9,0.9)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(237,232,220,0.08)' : '1px solid transparent',
        }}
      >
        <div className="nav-inner">
          <Link href="/">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, overflow: 'hidden', background: '#BDFF00', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src="/icon.png" alt="Stack&Scale" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <span style={{ fontWeight: 800, fontSize: 17, letterSpacing: '-0.02em' }}>
                Stack<span style={{ color: 'var(--lime)' }}>&Scale</span>
              </span>
            </div>
          </Link>

          <div className="nav-links">
            <a href="/#services" className="nav-link">Services</a>
            <a href="/#offer" className="nav-link">Offer</a>
            <span className="nav-link active" style={{ color: 'var(--lime)', fontFamily: "'Space Mono',monospace", fontSize: '10.5px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Contact</span>
          </div>

          <button className="mob-btn" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
            {isMenuOpen
              ? <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg>
              : <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
            }
          </button>
        </div>

        {isMenuOpen && (
          <div className="mob-menu slide-down">
            <a href="/#services" className="mob-item" onClick={() => setIsMenuOpen(false)}>Services</a>
            <a href="/#offer" className="mob-item" onClick={() => setIsMenuOpen(false)}>Special Offer</a>
            <span style={{ display: 'block', padding: '15px 0', color: 'var(--lime)', fontWeight: 700, fontSize: 14 }}>Contact</span>
          </div>
        )}
      </header>

      {/* ── Page Header ── */}
      <div className="page-header">
        <div className="page-badge fu">
          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ color: 'var(--lime)' }}>
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          </svg>
          Get in Touch
        </div>
        <h1 className="page-title fu-1">
          Let's build<br />
          <span>great things.</span>
        </h1>
      </div>

      {/* ── Contact Grid ── */}
      <div className="contact-grid">

        {/* Left: Info */}
        <aside className="contact-left fu-2">
          <div style={{ marginBottom: 8 }}>
            <div className="info-label">Contact Methods</div>
          </div>

          <a href="mailto:hello.stackandscale@gmail.com" className="info-card">
            <div className="info-card-inner">
              <div className="info-icon" style={{ background: 'rgba(189,255,0,0.1)', border: '1px solid rgba(189,255,0,0.2)' }}>
                <svg width="16" height="16" fill="none" stroke="var(--lime)" strokeWidth="1.8" viewBox="0 0 24 24">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div>
                <div className="info-label">Email</div>
                <div className="info-value" style={{ fontSize: 13, wordBreak: 'break-all' }}>hello.stackandscale@gmail.com</div>
              </div>
            </div>
          </a>

          <a href="https://wa.me/918421526195" target="_blank" rel="noopener noreferrer" className="info-card">
            <div className="info-card-inner">
              <div className="info-icon" style={{ background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.2)' }}>
                <svg width="16" height="16" fill="#4ade80" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a9.87 9.87 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.126.554 4.122 1.526 5.854L.054 24l6.304-1.654A11.882 11.882 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
                </svg>
              </div>
              <div>
                <div className="info-label">WhatsApp</div>
                <div className="info-value">+91 84215 26195</div>
              </div>
            </div>
          </a>

          <div className="info-card" style={{ cursor: 'default' }}>
            <div className="info-card-inner">
              <div className="info-icon" style={{ background: 'rgba(167,139,250,0.1)', border: '1px solid rgba(167,139,250,0.2)' }}>
                <svg width="16" height="16" fill="none" stroke="#a78bfa" strokeWidth="1.8" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <div>
                <div className="info-label">Hours</div>
                <div className="info-value">Mon – Sat, 9 AM – 6 PM IST</div>
              </div>
            </div>
          </div>

          <a href="https://www.instagram.com/stack__and__scale" target="_blank" rel="noopener noreferrer" className="info-card">
            <div className="info-card-inner">
              <div className="info-icon" style={{ background: 'linear-gradient(135deg,rgba(139,92,246,0.15),rgba(236,72,153,0.15))', border: '1px solid rgba(236,72,153,0.2)' }}>
                <svg width="16" height="16" fill="#ec4899" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919C8.333 2.175 8.741 2.163 12 2.163zm0-2.163C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </div>
              <div>
                <div className="info-label">Instagram</div>
                <div className="info-value">@stack__and__scale</div>
              </div>
            </div>
          </a>

          <div className="online-strip">
            <div className="online-dot" />
            Typically reply within a few hours
          </div>
        </aside>

        {/* Right: Form */}
        <div className="contact-right fu-3">
          <div style={{ position: 'relative', background: 'rgba(237,232,220,0.025)', border: '1px solid var(--border)', borderRadius: 20, padding: '40px', overflow: 'hidden' }}>
            {/* Subtle corner glow */}
            <div style={{ position: 'absolute', top: -60, right: -60, width: 200, height: 200, background: 'rgba(189,255,0,0.06)', borderRadius: '50%', filter: 'blur(60px)', pointerEvents: 'none' }} />

            {/* Success State */}
            {status === 'success' && (
              <div className="success-overlay scale-in">
                <div className="success-icon">
                  <svg width="36" height="36" fill="none" stroke="#4ade80" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path className="check-path" strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 10 }}>Message Sent.</h3>
                <p style={{ color: 'var(--cream-dim)', fontSize: 14, lineHeight: 1.6 }}>
                  Thanks for reaching out. We'll get back to you very soon.
                </p>
              </div>
            )}

            <div className="form-title">Send us a message</div>

            <form onSubmit={handleSubmit}>
              <div className="field-row">
                <div className="field">
                  <label className="field-label" htmlFor="name">Name <span>*</span></label>
                  <input
                    required id="name" type="text"
                    placeholder="Your name or company"
                    className="field-input"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="phone">Phone <span>*</span></label>
                  <input
                    required id="phone" type="tel"
                    placeholder="+91 00000 00000"
                    className="field-input"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="field">
                <label className="field-label" htmlFor="email">Email <em>(optional)</em></label>
                <input
                  id="email" type="email"
                  placeholder="your@email.com"
                  className="field-input"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="field">
                <label className="field-label" htmlFor="message">Project details <em>(optional)</em></label>
                <textarea
                  id="message"
                  placeholder="What are your goals? Any timeline or budget in mind?"
                  className="field-input"
                  style={{ height: 130, resize: 'none' }}
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button type="submit" className="submit-btn" disabled={status === 'submitting'}>
                {status === 'submitting' ? (
                  <>
                    <svg className="spin" width="16" height="16" fill="none" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.25" />
                      <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" opacity="0.8" />
                    </svg>
                    Sending…
                  </>
                ) : (
                  <>
                    Send Message
                    <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </>
                )}
              </button>

              <p className="privacy-note">No spam. We only reach out about your project.</p>
            </form>
          </div>
        </div>
      </div>

      {/* ── Footer ── */}
      <div style={{ borderTop: '1px solid var(--border)', marginTop: 80 }}>
        <footer className="footer">
          <span className="footer-brand">Stack<span style={{ color: 'var(--lime)' }}>&Scale</span></span>
          <span className="footer-copy">© {new Date().getFullYear()} Stack&Scale. All rights reserved.</span>
          <div className="footer-links">
            <a href="mailto:hello.stackandscale@gmail.com" className="footer-link">Email</a>
            <a href="https://wa.me/918421526195" className="footer-link">WhatsApp</a>
            <a href="https://www.instagram.com/stack__and__scale" className="footer-link">Instagram</a>
          </div>
        </footer>
      </div>
    </main>
  );
}