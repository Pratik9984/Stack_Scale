"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime] = useState('--:--:--');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    const tick = () => {
      setTime(
        new Date().toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(id);
    };
  }, []);

  const services = [
    {
      num: '01',
      title: 'Custom Web Development',
      tag: 'Next.js · TypeScript',
      desc: 'Lightning-fast, pixel-perfect websites built to scale. Every line of code is intentional.',
    },
    {
      num: '02',
      title: 'SEO & Digital Marketing',
      tag: 'Search · Growth · Analytics',
      desc: 'Get found on Google. Convert clicks into clients. Data-driven strategies, real results.',
    },
    {
      num: '03',
      title: 'Brand Identity',
      tag: 'Design · UX · Visual Systems',
      desc: 'A cohesive visual language that builds instant trust and turns browsers into buyers.',
    },
  ];

  const marquee = [
    'Next.js', '✦', 'TypeScript', '✦', 'Brand Identity', '✦', 'SEO Strategy',
    '✦', 'UI/UX Design', '✦', 'Web Performance', '✦', 'Digital Growth',
    '✦', 'Mobile-First', '✦', 'Analytics', '✦',
  ];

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
          --border-mid: rgba(237,232,220,0.06);
        }

        a { text-decoration: none; color: inherit; }
        button { font-family: 'Syne', sans-serif; }

        /* ── animations ── */
        @keyframes marq { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes fu { from { opacity: 0; transform: translateY(32px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }
        @keyframes pingo { 0% { transform: scale(1); opacity: 1; } 75%,100% { transform: scale(2.2); opacity: 0; } }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.94); } to { opacity: 1; transform: scale(1); } }

        .fu   { animation: fu 0.75s cubic-bezier(0.22,1,0.36,1) both; }
        .fu-1 { animation: fu 0.75s 0.1s cubic-bezier(0.22,1,0.36,1) both; }
        .fu-2 { animation: fu 0.75s 0.22s cubic-bezier(0.22,1,0.36,1) both; }
        .fu-3 { animation: fu 0.75s 0.36s cubic-bezier(0.22,1,0.36,1) both; }
        .fu-4 { animation: fu 0.75s 0.5s cubic-bezier(0.22,1,0.36,1) both; }

        .marq-wrap { overflow: hidden; position: relative; }
        .marq-inner { display: flex; width: max-content; animation: marq 24s linear infinite; }
        .marq-inner:hover { animation-play-state: paused; }

        .spin-badge { animation: spin 16s linear infinite; }
        .ping-dot { animation: pingo 2s cubic-bezier(0,0,0.2,1) infinite; }
        .blink-cur { animation: blink 1.1s step-end infinite; }

        /* ── nav ── */
        .nav-root {
          position: fixed; top: 0; width: 100%; z-index: 50;
          transition: background 0.4s, border-color 0.4s, backdrop-filter 0.4s;
        }
        .nav-inner {
          max-width: 1320px; margin: 0 auto; padding: 0 28px;
          height: 66px; display: flex; align-items: center; justify-content: space-between;
        }
        .nav-link {
          font-family: 'Space Mono', monospace;
          font-size: 10.5px; letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--cream-dim); transition: color 0.2s;
        }
        .nav-link:hover { color: var(--cream); }
        .nav-links { display: flex; align-items: center; gap: 36px; }

        .lime-btn {
          background: var(--lime); color: var(--bg); font-weight: 700;
          border: none; cursor: pointer; border-radius: 10px;
          padding: 10px 22px; font-size: 13.5px; letter-spacing: -0.01em;
          transition: all 0.22s;
        }
        .lime-btn:hover {
          background: #CBFF22; transform: translateY(-2px);
          box-shadow: 0 10px 40px rgba(189,255,0,0.22);
        }
        .lime-btn:active { transform: translateY(0); }

        .ghost-btn {
          background: transparent; border: 1px solid var(--border); color: var(--cream);
          cursor: pointer; border-radius: 10px; padding: 10px 22px;
          font-size: 13.5px; letter-spacing: -0.01em; transition: all 0.22s;
          font-family: 'Syne', sans-serif; font-weight: 600;
        }
        .ghost-btn:hover { border-color: rgba(189,255,0,0.45); background: var(--lime-dim); }

        /* ── hamburger ── */
        .mob-btn { display: none; background: none; border: none; cursor: pointer; color: var(--cream); padding: 6px; }
        .mob-menu {
          background: #0F0E0C; border-top: 1px solid var(--border);
          padding: 16px 28px; display: flex; flex-direction: column;
          animation: slideDown 0.25s ease-out;
        }
        .mob-item {
          padding: 15px 0; border-bottom: 1px solid var(--border);
          color: rgba(237,232,220,0.6); font-size: 14px; font-weight: 500;
        }

        /* ── hero ── */
        .hero {
          min-height: 100svh;
          display: flex; flex-direction: column; justify-content: flex-end;
          padding: 110px 28px 0;
          max-width: 1320px; margin: 0 auto; position: relative;
        }
        .hero-badge {
          display: inline-flex; align-items: center; gap: 10px;
          border: 1px solid var(--border); border-radius: 100px;
          padding: 7px 14px 7px 10px; margin-bottom: 36px;
          font-family: 'Space Mono', monospace; font-size: 10px;
          letter-spacing: 0.1em; text-transform: uppercase; color: var(--cream-dim);
          width: fit-content;
        }
        .dot-live { width: 7px; height: 7px; border-radius: 50%; background: var(--lime); position: relative; flex-shrink: 0; }
        .dot-live::after { content: ''; position: absolute; inset: 0; border-radius: 50%; background: var(--lime); animation: pingo 2s cubic-bezier(0,0,0.2,1) infinite; }

        .hero-head {
          font-size: clamp(72px, 10.5vw, 158px);
          font-weight: 800; line-height: 0.92;
          letter-spacing: -0.035em;
          color: var(--cream);
        }
        .hero-head-lime { color: var(--lime); display: block; }

        .hero-bottom {
          display: flex; align-items: flex-end; justify-content: space-between;
          margin-top: 40px; padding-bottom: 52px; gap: 24px; flex-wrap: wrap;
        }
        .hero-sub { font-size: 16px; color: var(--cream-dim); line-height: 1.6; max-width: 400px; }
        .hero-cta { display: flex; gap: 12px; flex-wrap: wrap; }

        .clock-badge {
          font-family: 'Space Mono', monospace;
          font-size: 11px; color: var(--cream-dim); letter-spacing: 0.08em;
          display: flex; align-items: center; gap: 8px;
          border: 1px solid var(--border); border-radius: 8px;
          padding: 6px 12px; white-space: nowrap;
        }

        /* ── marquee strip ── */
        .marquee-strip {
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          padding: 16px 0; background: var(--bg2);
        }
        .marq-item {
          padding: 0 28px; font-family: 'Space Mono', monospace;
          font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em;
          color: var(--cream-dim); white-space: nowrap;
        }
        .marq-item.lime { color: var(--lime); font-size: 9px; }

        /* ── section ── */
        .section { max-width: 1320px; margin: 0 auto; padding: 0 28px; }
        .section-label {
          font-family: 'Space Mono', monospace; font-size: 10px;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--cream-dim); margin-bottom: 52px; display: flex;
          align-items: center; gap: 14px;
        }
        .section-label::after { content: ''; flex: 1; height: 1px; background: var(--border); max-width: 80px; }
        .section-title {
          font-size: clamp(36px, 4.5vw, 64px);
          font-weight: 800; line-height: 1.0; letter-spacing: -0.03em;
        }

        /* ── services ── */
        .services-block { padding: 100px 0 80px; }
        .services-head { margin-bottom: 56px; }

        .srv-row {
          display: grid;
          grid-template-columns: 60px 1fr 180px 36px;
          align-items: center; gap: 28px;
          padding: 28px 0;
          border-top: 1px solid var(--border);
          cursor: default; transition: all 0.25s;
        }
        .srv-row:last-child { border-bottom: 1px solid var(--border); }
        .srv-row:hover { background: rgba(189,255,0,0.032); padding-left: 14px; padding-right: 14px; margin-left: -14px; margin-right: -14px; border-radius: 4px; }
        .srv-row:hover .srv-num { color: var(--lime); }
        .srv-row:hover .srv-arr { opacity: 1; color: var(--lime); transform: translate(3px,-3px); }
        .srv-row:hover .srv-title { color: var(--lime); }

        .srv-num { font-family: 'Space Mono', monospace; font-size: 11px; color: var(--cream-dim); transition: color 0.25s; }
        .srv-body {}
        .srv-title { font-size: clamp(18px, 2vw, 24px); font-weight: 700; letter-spacing: -0.02em; color: var(--cream); transition: color 0.25s; margin-bottom: 6px; }
        .srv-desc { font-size: 13.5px; color: var(--cream-dim); line-height: 1.55; }
        .srv-tag { font-family: 'Space Mono', monospace; font-size: 10px; letter-spacing: 0.1em; color: var(--cream-dim); text-align: right; }
        .srv-arr { opacity: 0.25; transition: all 0.25s; flex-shrink: 0; }

        /* ── offer ── */
        .offer-section { padding: 80px 0 100px; background: var(--bg2); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
        .offer-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
        .offer-giant {
          font-size: clamp(120px, 18vw, 260px);
          font-weight: 800; line-height: 0.8;
          letter-spacing: -0.06em;
          color: transparent;
          -webkit-text-stroke: 1px rgba(237,232,220,0.1);
          user-select: none; pointer-events: none;
        }
        .offer-right {}
        .offer-badge {
          display: inline-flex; align-items: center; gap: 8px;
          border: 1px solid rgba(189,255,0,0.35); border-radius: 100px;
          padding: 6px 14px; font-family: 'Space Mono', monospace;
          font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--lime); margin-bottom: 28px; background: rgba(189,255,0,0.06);
        }
        .offer-title { font-size: clamp(32px, 3.5vw, 52px); font-weight: 800; letter-spacing: -0.03em; line-height: 1.05; margin-bottom: 20px; }
        .offer-sub { font-size: 15px; color: var(--cream-dim); line-height: 1.6; margin-bottom: 36px; max-width: 380px; }

        .perk {
          display: flex; align-items: flex-start; gap: 14px;
          padding: 18px 0; border-top: 1px solid var(--border);
        }
        .perk:last-of-type { border-bottom: 1px solid var(--border); margin-bottom: 36px; }
        .perk-icon { width: 28px; height: 28px; flex-shrink: 0; margin-top: 2px; }
        .perk-title { font-size: 14px; font-weight: 700; color: var(--cream); margin-bottom: 3px; }
        .perk-desc { font-size: 12.5px; color: var(--cream-dim); line-height: 1.5; }

        /* ── cta section ── */
        .cta-section { padding: 100px 0; }
        .cta-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
        .cta-left {}
        .cta-title { font-size: clamp(36px, 4vw, 60px); font-weight: 800; letter-spacing: -0.03em; line-height: 1.05; margin-bottom: 20px; }
        .cta-sub { font-size: 15px; color: var(--cream-dim); line-height: 1.6; margin-bottom: 36px; max-width: 380px; }
        .cta-actions { display: flex; gap: 12px; flex-wrap: wrap; }

        .ig-card {
          border: 1px solid var(--border); border-radius: 20px;
          overflow: hidden; transition: border-color 0.3s, transform 0.3s;
          display: block;
        }
        .ig-card:hover { border-color: rgba(236,72,153,0.4); transform: translateY(-4px); }
        .ig-card-inner { background: var(--bg2); padding: 32px; }
        .ig-header { display: flex; align-items: center; gap: 14px; margin-bottom: 16px; }
        .ig-avatar { width: 52px; height: 52px; border-radius: 14px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .ig-name { font-size: 17px; font-weight: 700; }
        .ig-handle { font-size: 12px; color: var(--cream-dim); font-family: 'Space Mono', monospace; }
        .ig-sub { font-size: 13px; color: var(--cream-dim); line-height: 1.6; margin-bottom: 20px; }
        .ig-cta { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 700; }

        /* ── footer ── */
        .footer {
          border-top: 1px solid var(--border); padding: 32px 28px;
          max-width: 1320px; margin: 0 auto;
          display: flex; align-items: center; justify-content: space-between;
          flex-wrap: wrap; gap: 16px;
        }
        .footer-brand { font-size: 17px; font-weight: 800; }
        .footer-copy { font-family: 'Space Mono', monospace; font-size: 10px; color: var(--cream-dim); letter-spacing: 0.05em; }
        .footer-links { display: flex; gap: 24px; }
        .footer-link { font-size: 12px; color: var(--cream-dim); transition: color 0.2s; }
        .footer-link:hover { color: var(--lime); }

        /* ── wa float ── */
        .wa-float {
          position: fixed; bottom: 24px; right: 24px; z-index: 50;
          background: #25D366; border-radius: 16px; padding: 14px;
          box-shadow: 0 8px 32px rgba(37,211,102,0.3);
          transition: all 0.25s; display: flex;
        }
        .wa-float:hover { transform: scale(1.08); box-shadow: 0 12px 44px rgba(37,211,102,0.45); }

        /* ── responsive ── */
        @media (max-width: 900px) {
          .nav-links { display: none; }
          .mob-btn { display: block; }
          .offer-inner { grid-template-columns: 1fr; gap: 0; }
          .offer-giant { display: none; }
          .cta-inner { grid-template-columns: 1fr; gap: 48px; }
          .srv-row { grid-template-columns: 44px 1fr 28px; }
          .srv-tag { display: none; }
          .hero-bottom { flex-direction: column; align-items: flex-start; }
        }
        @media (max-width: 600px) {
          .hero { padding: 100px 20px 0; }
          .section { padding: 0 20px; }
          .footer { padding: 28px 20px; flex-direction: column; align-items: flex-start; }
          .hero-cta { flex-direction: column; width: 100%; }
          .hero-cta button { width: 100%; justify-content: center; }
        }
      `}</style>

      {/* ── WhatsApp Float ── */}
      <a href="https://wa.me/918421526195" target="_blank" rel="noopener noreferrer" className="wa-float" aria-label="Chat on WhatsApp">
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
              <div style={{ width: 34, height: 34, borderRadius: 9, overflow: 'hidden', background: '#BDFF00', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <img src="/icon.png" alt="Stack&Scale" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <span style={{ fontWeight: 800, fontSize: 17, letterSpacing: '-0.02em' }}>
                Stack<span style={{ color: 'var(--lime)' }}>&Scale</span>
              </span>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="nav-links">
            <a href="#services" className="nav-link">Services</a>
            <a href="#offer" className="nav-link">Offer</a>
            <Link href="/contact">
              <button className="lime-btn">Get in Touch</button>
            </Link>
          </div>

          {/* Hamburger */}
          <button className="mob-btn" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
            {isMenuOpen
              ? <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg>
              : <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
            }
          </button>
        </div>

        {isMenuOpen && (
          <div className="mob-menu">
            <a href="#services" className="mob-item" onClick={() => setIsMenuOpen(false)}>Services</a>
            <a href="#offer" className="mob-item" onClick={() => setIsMenuOpen(false)}>Special Offer</a>
            <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
              <span style={{ display: 'block', padding: '15px 0', color: 'var(--lime)', fontWeight: 700, fontSize: 14 }}>Contact Us →</span>
            </Link>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <section className="hero">
          {/* Top row: badge + clock */}
          <div className="fu" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 36 }}>
            <div className="hero-badge">
              <div className="dot-live" />
              Available for new projects
            </div>
            <div className="clock-badge">
              <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ color: 'var(--lime)' }}>
                <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
              </svg>
              IST {time}
            </div>
          </div>

          {/* Big headline */}
          <h1 className="hero-head fu-1">
            We Build<br />
            <span className="hero-head-lime">Brands That</span>
            <br />Dominate.
          </h1>

          {/* Bottom: sub + cta */}
          <div className="hero-bottom fu-2">
            <p className="hero-sub">
              More than a website — a complete digital ecosystem. Custom-built, blazing-fast, and engineered to turn visitors into loyal customers.
            </p>
            <div className="hero-cta">
              <Link href="/contact">
                <button className="lime-btn" style={{ padding: '13px 28px', fontSize: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                  Start Your Project
                  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </button>
              </Link>
              <a href="#offer">
                <button className="ghost-btn" style={{ padding: '13px 28px', fontSize: 14 }}>
                  View Offer
                </button>
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* ── Marquee ── */}
      <div className="marquee-strip fu-3">
        <div className="marq-wrap">
          <div className="marq-inner">
            {[...marquee, ...marquee, ...marquee].map((item, i) => (
              <span key={i} className={`marq-item ${item === '✦' ? 'lime' : ''}`}>{item}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── SERVICES ── */}
      <div id="services" className="section">
        <div className="services-block">
          <div className="services-head">
            <div className="section-label">What We Do</div>
            <h2 className="section-title">
              Everything to<br />
              <span style={{ color: 'var(--lime)' }}>launch & grow.</span>
            </h2>
          </div>

          {services.map((s) => (
            <div key={s.num} className="srv-row">
              <span className="srv-num">{s.num}</span>
              <div className="srv-body">
                <div className="srv-title">{s.title}</div>
                <div className="srv-desc">{s.desc}</div>
              </div>
              <span className="srv-tag">{s.tag}</span>
              <svg className="srv-arr" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            </div>
          ))}
        </div>
      </div>

      {/* ── OFFER ── */}
      <section id="offer" className="offer-section">
        <div className="section">
          <div className="offer-inner">
            {/* Giant decorative 3 */}
            <div aria-hidden="true" className="offer-giant">3</div>

            {/* Right: content */}
            <div className="offer-right">
              <div className="offer-badge">
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--lime)', display: 'inline-block', flexShrink: 0 }} />
                Limited Launch — 3 Spots Only
              </div>
              <h2 className="offer-title">
                Become a<br />
                <span style={{ color: 'var(--lime)' }}>Founding<br />Partner.</span>
              </h2>
              <p className="offer-sub">
                We're launching our agency and taking our first three clients at a heavily discounted rate. Premium, dedicated service at a fraction of standard agency cost.
              </p>

              <div className="perk">
                <div className="perk-icon" style={{ color: 'var(--lime)' }}>
                  <svg fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" width="28" height="28"><path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><path d="M22 4L12 14.01l-3-3" /></svg>
                </div>
                <div>
                  <div className="perk-title">VIP Attention</div>
                  <div className="perk-desc">Your brand gets 100% of our focus. No shortcuts, no templates.</div>
                </div>
              </div>
              <div className="perk">
                <div className="perk-icon" style={{ color: 'var(--lime)' }}>
                  <svg fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" width="28" height="28"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>
                </div>
                <div>
                  <div className="perk-title">Premium Tech Stack</div>
                  <div className="perk-desc">Custom Next.js — optimized for Google rankings and mobile performance.</div>
                </div>
              </div>
              <div className="perk">
                <div className="perk-icon" style={{ color: 'var(--lime)' }}>
                  <svg fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" width="28" height="28"><path d="M12 2a10 10 0 100 20A10 10 0 0012 2z" /><path d="M12 6v6l4 2" /></svg>
                </div>
                <div>
                  <div className="perk-title">Portfolio Pricing</div>
                  <div className="perk-desc">High-end results at a price that makes sense for both of us.</div>
                </div>
              </div>

              <Link href="/contact">
                <button className="lime-btn" style={{ padding: '14px 32px', fontSize: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                  Claim This Offer
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="section">
          <div className="cta-inner">
            <div className="cta-left">
              <div className="section-label" style={{ marginBottom: 28 }}>Let's Build Together</div>
              <h2 className="cta-title">
                Ready to transform<br />
                your <span style={{ color: 'var(--lime)' }}>digital<br />presence?</span>
              </h2>
              <p className="cta-sub">
                Skip the generic templates. Get a blazing-fast, custom-coded asset that actually grows your business.
              </p>
              <div className="cta-actions">
                <Link href="/contact">
                  <button className="lime-btn" style={{ padding: '13px 28px', fontSize: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                    Start a Project
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </button>
                </Link>
                <a href="mailto:hello.stackandscale@gmail.com">
                  <button className="ghost-btn" style={{ padding: '13px 28px', fontSize: 14 }}>Email Us Directly</button>
                </a>
              </div>
            </div>

            {/* Instagram card */}
            <a
              href="https://www.instagram.com/stack__and__scale?igsh=MWZwbWExb3hkdDdpeQ=="
              target="_blank"
              rel="noopener noreferrer"
              className="ig-card"
            >
              <div className="ig-card-inner">
                <div className="ig-header">
                  <div className="ig-avatar" style={{ background: 'linear-gradient(135deg,#8b5cf6,#ec4899,#f97316)' }}>
                    <svg width="26" height="26" fill="white" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </div>
                  <div>
                    <div className="ig-name">@stack__and__scale</div>
                    <div className="ig-handle">Follow us on Instagram</div>
                  </div>
                </div>
                <p className="ig-sub">Behind-the-scenes content, digital strategy insights, and updates from the studio. Come say hi.</p>
                <div className="ig-cta" style={{ color: '#ec4899' }}>
                  Open Instagram
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <div style={{ borderTop: '1px solid var(--border)' }}>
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