/**
 * MeinTransporter.at – Österreichisches Branding
 * Design: Lokal, Vertrauenswürdig, Direkt, Ehrlich
 * Farben: Rot #CC0000 + Weiß + Dunkelgrau #1A1A1A
 * Fonts: Oswald (Headlines) + Source Sans 3 (Body)
 * Struktur: Zick-Zack, Diagonal-Sektionen, SVG-Grafiken, kein Emoji
 */

import { useState, useEffect } from "react";

const PHONE = "+436643060360";
const PHONE_DISPLAY = "+43 664 306 0360";
const WHATSAPP_URL = "https://wa.me/436643060360?text=Hallo,%20ich%20m%C3%B6chte%20einen%20Transporter%20mieten.";

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663447252251/cPrneD6m8G2vkUn4zyTfM7/hero-transporter-QfM3zphrTVbsgeyiypCPiT.webp";
const SPRINTER_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663447252251/cPrneD6m8G2vkUn4zyTfM7/sprinter-kastenwagen-9RBkCnZ8w4Zknp3WpPjzUb.webp";
const KOFFER_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663447252251/cPrneD6m8G2vkUn4zyTfM7/koffer-lkw-YrTadRmT5oZB8UimdHSMvB.webp";
const WIEN_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663447252251/cPrneD6m8G2vkUn4zyTfM7/wien-stadtbild-nRP2oHCbDYADBZWqmUPAzP.webp";

// ===== SVG ICONS =====
function IconPhone({ size = 22, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
    </svg>
  );
}

function IconWhatsApp({ size = 22, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

function IconTruck({ size = 28, color = "white" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
    </svg>
  );
}

function IconShield({ size = 28, color = "white" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>
    </svg>
  );
}

function IconRoute({ size = 28, color = "white" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M17 4c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-2.21 0-4 1.79-4 4 0 3 4 8 4 8s4-5 4-8c0-2.21-1.79-4-4-4zm0 5.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM7 4c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-2.21 0-4 1.79-4 4 0 3 4 8 4 8s4-5 4-8c0-2.21-1.79-4-4-4zm0 5.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
    </svg>
  );
}

function IconFlash({ size = 28, color = "white" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M7 2v11h3v9l7-12h-4l4-8z"/>
    </svg>
  );
}

function IconCheck({ size = 18, color = "#CC0000" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
    </svg>
  );
}

function IconCheckGreen({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#2E7D32" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
    </svg>
  );
}

function IconStar({ filled = true }: { filled?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? "#CC0000" : "#E0E0E0"} aria-hidden="true">
      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
    </svg>
  );
}

function IconChevron({ open }: { open: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0 }} aria-hidden="true">
      <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
    </svg>
  );
}

function IconLocation({ size = 28, color = "white" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
    </svg>
  );
}

function IconClock({ size = 28, color = "white" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>
    </svg>
  );
}

function IconLicense({ size = 28, color = "white" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M20 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/>
    </svg>
  );
}

function IconDiscount({ size = 28, color = "white" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M12.79 2.96L9.21 2.96C8.65 2.96 8.11 3.19 7.72 3.59L2.59 8.72C1.8 9.51 1.8 10.79 2.59 11.58L9.42 18.41C10.21 19.2 11.49 19.2 12.28 18.41L17.41 13.28C17.8 12.89 18.04 12.35 18.04 11.79L18.04 8.21C18.04 7.1 17.14 6.2 16.03 6.2L12.79 2.96ZM16 11.79L10.87 16.92L4.04 10.09L9.17 4.96L12.79 4.96L16 8.17L16 11.79ZM8 7C7.45 7 7 7.45 7 8C7 8.55 7.45 9 8 9C8.55 9 9 8.55 9 8C9 7.45 8.55 7 8 7ZM14.5 11C13.67 11 13 11.67 13 12.5C13 13.33 13.67 14 14.5 14C15.33 14 16 13.33 16 12.5C16 11.67 15.33 11 14.5 11ZM7.71 14.29L8.71 15.29L15.29 8.71L14.29 7.71L7.71 14.29Z"/>
    </svg>
  );
}

// Austrian Flag SVG
function AustrianFlag({ width = 32, height = 20 }: { width?: number; height?: number }) {
  return (
    <svg width={width} height={height} viewBox="0 0 3 2" aria-label="Österreichische Flagge">
      <rect width="3" height="2" fill="#CC0000"/>
      <rect y="0.667" width="3" height="0.667" fill="white"/>
    </svg>
  );
}

// Zigzag SVG Divider
function ZigzagDivider({ color = "#CC0000", bgColor = "white", direction = "down" }: { color?: string; bgColor?: string; direction?: "up" | "down" }) {
  const points = direction === "down"
    ? "0,0 15,20 30,0 45,20 60,0 75,20 90,0 105,20 120,0 120,0 0,0"
    : "0,20 15,0 30,20 45,0 60,20 75,0 90,20 105,0 120,20 120,20 0,20";
  return (
    <div style={{ lineHeight: 0, overflow: 'hidden', backgroundColor: bgColor }}>
      <svg viewBox="0 0 120 20" preserveAspectRatio="none" style={{ width: '100%', height: 20, display: 'block' }}>
        <polygon points={points} fill={color} />
      </svg>
    </div>
  );
}

// Diagonal wave divider
function WaveDivider({ topColor = "#CC0000", bottomColor = "white" }: { topColor?: string; bottomColor?: string }) {
  return (
    <div style={{ lineHeight: 0, backgroundColor: bottomColor }}>
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ width: '100%', height: 40, display: 'block' }}>
        <path d="M0,0 L1440,0 L1440,40 Q720,80 0,40 Z" fill={topColor} />
      </svg>
    </div>
  );
}

// FAQ Item
function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item">
      <button className="faq-question" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span>{question}</span>
        <IconChevron open={open} />
      </button>
      {open && <div className="faq-answer">{answer}</div>}
    </div>
  );
}

// ===== BOOKING FORM =====
function BookingForm() {
  const [fahrzeug, setFahrzeug] = useState('Sprinter Kastenwagen (€150/Tag)');
  const [datum, setDatum] = useState('');
  const [plz, setPlz] = useState('');
  const [tel, setTel] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hallo, ich möchte einen Transporter mieten:%0A%0A` +
      `Fahrzeug: ${encodeURIComponent(fahrzeug)}%0A` +
      `Datum: ${encodeURIComponent(datum || 'Noch offen')}%0A` +
      `Lieferadresse PLZ: ${encodeURIComponent(plz || 'Nicht angegeben')}%0A` +
      `Meine Telefonnummer: ${encodeURIComponent(tel || 'Nicht angegeben')}%0A%0A` +
      `Bitte um Rückruf oder Bestätigung. Danke!`;
    window.open(`https://wa.me/436643060360?text=${msg}`, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="buchen" style={{ backgroundColor: '#F5F5F5', padding: '4rem 1.25rem', borderTop: '4px solid #CC0000' }}>
        <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ width: 64, height: 64, backgroundColor: '#25D366', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="white"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
          </div>
          <h2 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '2rem', textTransform: 'uppercase', color: '#1A1A1A', marginBottom: '0.75rem' }}>Anfrage gesendet!</h2>
          <p style={{ color: '#555', fontSize: '1.0625rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>WhatsApp wurde geöffnet. Senden Sie die Nachricht ab – wir melden uns so schnell wie möglich.</p>
          <button onClick={() => setSubmitted(false)} style={{ backgroundColor: '#CC0000', color: 'white', border: 'none', padding: '0.875rem 2rem', fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1rem', letterSpacing: '0.05em', textTransform: 'uppercase', cursor: 'pointer' }}>Neue Anfrage</button>
        </div>
      </section>
    );
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.875rem 1rem',
    border: '2px solid #E8E8E8',
    borderRadius: 0,
    fontSize: '1rem',
    fontFamily: "'Source Sans 3', sans-serif",
    color: '#1A1A1A',
    backgroundColor: 'white',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontFamily: "'Oswald', sans-serif",
    fontWeight: 600,
    fontSize: '0.8125rem',
    textTransform: 'uppercase',
    letterSpacing: '0.07em',
    color: '#555',
    marginBottom: '0.4rem',
  };

  return (
    <section id="buchen" style={{ backgroundColor: '#F5F5F5', padding: '4rem 1.25rem', borderTop: '4px solid #CC0000' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: '0.8125rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#CC0000', fontWeight: 600 }}>Schnellanfrage</span>
          <h2 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', textTransform: 'uppercase', color: '#1A1A1A', letterSpacing: '-0.01em', marginBottom: '0.5rem', marginTop: '0.25rem' }}>Jetzt Transporter anfragen</h2>
          <div style={{ width: 48, height: 4, backgroundColor: '#CC0000', marginBottom: '0.875rem' }} />
          <p style={{ color: '#666', fontSize: '0.9375rem', lineHeight: 1.65 }}>Formular ausfüllen – wir senden Ihre Anfrage direkt per WhatsApp. Antwort meist innerhalb von Minuten.</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="booking-form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
            {/* Fahrzeug */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label htmlFor="bf-fahrzeug" style={labelStyle}>Fahrzeug wählen</label>
              <div style={{ position: 'relative' }}>
                <select
                  id="bf-fahrzeug"
                  value={fahrzeug}
                  onChange={e => setFahrzeug(e.target.value)}
                  style={{ ...inputStyle, appearance: 'none', paddingRight: '2.5rem', cursor: 'pointer' }}
                  required
                >
                  <option value="Sprinter Kastenwagen (€150/Tag)">Mercedes Sprinter Kastenwagen – €150/Tag (Mo–Fr: €135)</option>
                  <option value="Koffer-LKW (€180/Tag)">Koffer-LKW – €180/Tag (Mo–Fr: €162)</option>
                </select>
                <svg style={{ position: 'absolute', right: '0.875rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} width="18" height="18" viewBox="0 0 24 24" fill="#888"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
              </div>
            </div>

            {/* Datum */}
            <div>
              <label htmlFor="bf-datum" style={labelStyle}>Gewünschtes Datum</label>
              <input
                id="bf-datum"
                type="date"
                value={datum}
                onChange={e => setDatum(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                style={inputStyle}
                required
                onFocus={e => (e.currentTarget.style.borderColor = '#CC0000')}
                onBlur={e => (e.currentTarget.style.borderColor = '#E8E8E8')}
              />
            </div>

            {/* PLZ */}
            <div>
              <label htmlFor="bf-plz" style={labelStyle}>Lieferadresse (PLZ)</label>
              <input
                id="bf-plz"
                type="text"
                placeholder="z.B. 1100 oder 2340"
                value={plz}
                onChange={e => setPlz(e.target.value)}
                style={inputStyle}
                maxLength={10}
                required
                onFocus={e => (e.currentTarget.style.borderColor = '#CC0000')}
                onBlur={e => (e.currentTarget.style.borderColor = '#E8E8E8')}
              />
            </div>

            {/* Telefon */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label htmlFor="bf-tel" style={labelStyle}>Ihre Telefonnummer</label>
              <input
                id="bf-tel"
                type="tel"
                placeholder="z.B. +43 664 123 4567"
                value={tel}
                onChange={e => setTel(e.target.value)}
                style={inputStyle}
                required
                onFocus={e => (e.currentTarget.style.borderColor = '#CC0000')}
                onBlur={e => (e.currentTarget.style.borderColor = '#E8E8E8')}
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.625rem', width: '100%', backgroundColor: '#25D366', color: 'white', border: 'none', padding: '1.125rem 2rem', fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.125rem', letterSpacing: '0.05em', textTransform: 'uppercase', cursor: 'pointer', transition: 'background-color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#1ebe5d')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#25D366')}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Jetzt auf WhatsApp absenden
          </button>

          <p style={{ textAlign: 'center', fontSize: '0.8125rem', color: '#888', marginTop: '0.875rem', lineHeight: 1.5 }}>
            Ihre Daten werden ausschließlich zur Bearbeitung Ihrer Anfrage verwendet und nicht gespeichert.
          </p>
        </form>
      </div>
    </section>
  );
}

// ===== MAIN COMPONENT =====
export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Prevent body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { href: '#fahrzeuge', label: 'Fahrzeuge' },
    { href: '#preise', label: 'Preise' },
    { href: '#faq', label: 'FAQ' },
    { href: '#kontakt', label: 'Kontakt' },
  ];

  return (
    <div className="page-wrapper" style={{ fontFamily: "'Source Sans 3', 'Helvetica Neue', Arial, sans-serif", color: '#1A1A1A', backgroundColor: '#fff', overflowX: 'hidden' }}>

      {/* ===== TOP BAR ===== */}
      <div style={{ backgroundColor: '#CC0000', color: 'white', padding: '0.4rem 1.25rem', fontSize: '0.8125rem', fontFamily: "'Oswald', sans-serif", letterSpacing: '0.04em' }}>
        <div className="topbar-inner" style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <AustrianFlag width={24} height={15} />
              Österreichischer Familienbetrieb
            </span>
            <span>Mo–So 07:00–20:00 Uhr</span>
          </div>
          <a href={`tel:${PHONE}`} style={{ color: 'white', textDecoration: 'none', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <IconPhone size={14} />
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>

      {/* ===== STICKY HEADER ===== */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        backgroundColor: scrolled ? '#1A1A1A' : '#1A1A1A',
        boxShadow: scrolled ? '0 3px 12px rgba(0,0,0,0.35)' : '0 2px 6px rgba(0,0,0,0.2)',
        transition: 'box-shadow 0.3s',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
          {/* Logo */}
          <a href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <div style={{ width: 36, height: 4, backgroundColor: '#CC0000' }} />
              <div style={{ width: 36, height: 4, backgroundColor: 'white' }} />
              <div style={{ width: 36, height: 4, backgroundColor: '#CC0000' }} />
            </div>
            <div>
              <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.375rem', color: 'white', letterSpacing: '0.02em', lineHeight: 1.1, textTransform: 'uppercase' }}>
                Mein<span style={{ color: '#CC0000' }}>Transporter</span>
              </div>
              <div style={{ color: '#999', fontSize: '0.6875rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Wien · Mödling · Baden</div>
            </div>
          </a>

          {/* Nav + CTA */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {/* Desktop Nav */}
            <nav className="desktop-nav" style={{ display: 'flex', gap: '1.5rem' }}>
              {navLinks.map(({ href, label }) => (
                <a key={href} href={href} style={{ color: '#ccc', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontSize: '0.9375rem', letterSpacing: '0.05em', textTransform: 'uppercase', transition: 'color 0.15s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#CC0000')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#ccc')}>
                  {label}
                </a>
              ))}
            </nav>
            {/* Desktop CTA */}
            <a href={`tel:${PHONE}`} className="btn-red pulse-red desktop-cta" style={{ padding: '0.625rem 1.375rem', fontSize: '1rem' }}>
              <IconPhone size={18} />
              Jetzt anrufen
            </a>
            {/* Mobile Burger Button */}
            <button
              className="burger-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
              aria-expanded={menuOpen}
              style={{ display: 'none', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 5, width: 44, height: 44, background: 'none', border: 'none', cursor: 'pointer', padding: 0, flexShrink: 0 }}
            >
              <span style={{ display: 'block', width: 24, height: 2, backgroundColor: menuOpen ? '#CC0000' : 'white', transition: 'all 0.25s', transform: menuOpen ? 'translateY(7px) rotate(45deg)' : 'none' }} />
              <span style={{ display: 'block', width: 24, height: 2, backgroundColor: 'white', transition: 'all 0.25s', opacity: menuOpen ? 0 : 1 }} />
              <span style={{ display: 'block', width: 24, height: 2, backgroundColor: menuOpen ? '#CC0000' : 'white', transition: 'all 0.25s', transform: menuOpen ? 'translateY(-7px) rotate(-45deg)' : 'none' }} />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <div
          className="mobile-menu"
          style={{
            maxHeight: menuOpen ? 420 : 0,
            overflow: 'hidden',
            transition: 'max-height 0.35s cubic-bezier(0.4,0,0.2,1)',
            backgroundColor: '#111',
            borderTop: menuOpen ? '1px solid rgba(255,255,255,0.08)' : 'none',
          }}
        >
          <div style={{ padding: '1rem 1.25rem 1.25rem' }}>
            {/* Nav Links */}
            <nav style={{ display: 'flex', flexDirection: 'column', gap: 0, marginBottom: '1.25rem' }}>
              {navLinks.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  onClick={closeMenu}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#ddd', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontSize: '1.0625rem', letterSpacing: '0.06em', textTransform: 'uppercase', padding: '0.875rem 0', borderBottom: '1px solid rgba(255,255,255,0.07)', transition: 'color 0.15s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#CC0000')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#ddd')}
                >
                  {label}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
                </a>
              ))}
            </nav>
            {/* CTA Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              <a href={`tel:${PHONE}`} onClick={closeMenu} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', backgroundColor: '#CC0000', color: 'white', padding: '0.9375rem', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                <IconPhone size={18} />
                {PHONE_DISPLAY}
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={closeMenu} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', backgroundColor: '#25D366', color: 'white', padding: '0.9375rem', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                <IconWhatsApp size={18} />
                WhatsApp schreiben
              </a>
            </div>
            {/* Info */}
            <div style={{ marginTop: '1rem', fontSize: '0.8125rem', color: '#666', fontFamily: "'Oswald', sans-serif", letterSpacing: '0.04em', textTransform: 'uppercase', textAlign: 'center' }}>
              Mo–So 07:00–20:00 Uhr &nbsp;·&nbsp; Wien · Mödling · Baden
            </div>
          </div>
        </div>
      </header>

      {/* ===== HERO ===== */}
      <section style={{ backgroundColor: '#1A1A1A', color: 'white', padding: '0', overflow: 'hidden', position: 'relative' }}>
        {/* Background pattern */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.04, backgroundImage: 'repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }} />

        <div className="hero-grid" style={{ maxWidth: 1200, margin: '0 auto', padding: '4rem 1.25rem 0', display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: '2rem', alignItems: 'center', position: 'relative', zIndex: 1 }}>
          <div className="hero-text">
            {/* Trust badge */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <AustrianFlag width={28} height={18} />
              <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: '0.8125rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#999' }}>
                Regionaler Familienbetrieb · Niederösterreich
              </span>
            </div>

            <h1 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 'clamp(2.25rem, 5.5vw, 3.75rem)', lineHeight: 1.08, marginBottom: '1.25rem', color: 'white', textTransform: 'uppercase', letterSpacing: '-0.01em' }}>
              Transporter mieten<br />
              <span style={{ color: '#CC0000' }}>in Wien</span> –<br />
              ab <span style={{ color: '#CC0000' }}>€150</span> pro Tag
            </h1>

            <p style={{ fontSize: '1.125rem', lineHeight: 1.65, marginBottom: '2rem', color: '#BBBBBB', maxWidth: 500 }}>
              Kastenwagen &amp; Koffer-LKW mit <strong style={{ color: 'white' }}>kostenloser Lieferung</strong> direkt vor Ihre Haustür. Vollkasko und 200 km immer inklusive.
            </p>

            {/* Trust indicators */}
            <div className="trust-indicators" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.625rem', marginBottom: '2rem' }}>
              {['200 km inklusive', 'Vollkasko inklusive', 'Kostenlose Lieferung', 'Führerschein Klasse B'].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', backgroundColor: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', padding: '0.375rem 0.75rem', fontSize: '0.875rem', color: '#ddd' }}>
                  <IconCheck size={14} color="#CC0000" />
                  {item}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hero-cta-row" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.875rem', paddingBottom: '2rem' }}>
              <a href={`tel:${PHONE}`} className="btn-red" style={{ fontSize: '1.125rem', padding: '1rem 2.25rem' }}>
                <IconPhone size={20} />
                {PHONE_DISPLAY}
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" style={{ fontSize: '1.125rem', padding: '1rem 2.25rem' }}>
                <IconWhatsApp size={20} />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Hero Image */}
          <div className="hero-image-col" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', paddingBottom: '2rem' }}>
            <img
              src={HERO_IMG}
              alt="Transporter mieten Wien – Mercedes Sprinter Kastenwagen"
              width="700"
              height="394"
              style={{ width: '100%', maxWidth: 700, height: 'auto', display: 'block', filter: 'drop-shadow(0 -8px 30px rgba(204,0,0,0.2))' }}
              fetchPriority="high"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Zigzag from dark to red */}
      <ZigzagDivider color="#CC0000" bgColor="#1A1A1A" direction="down" />

      {/* ===== USP STREIFEN (RED) ===== */}
      <section style={{ backgroundColor: '#CC0000', padding: '2.5rem 1.25rem' }}>
        <div className="usp-grid" style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
          {[
            { Icon: IconTruck, title: 'Kostenlose Lieferung', text: 'Direkt vor Ihre Haustür' },
            { Icon: IconShield, title: 'Vollkasko inklusive', text: 'Rundum abgesichert' },
            { Icon: IconRoute, title: '200 km inklusive', text: 'Keine Extrakosten' },
            { Icon: IconFlash, title: 'Sofort verfügbar', text: 'Auch kurzfristig buchbar' },
          ].map(({ Icon, title, text }) => (
            <div key={title} style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'white' }}>
              <div style={{ flexShrink: 0 }}>
                <Icon size={32} color="white" />
              </div>
              <div>
                <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.0625rem', textTransform: 'uppercase', letterSpacing: '0.03em', marginBottom: '0.125rem' }}>{title}</div>
                <div style={{ fontSize: '0.875rem', opacity: 0.85 }}>{text}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Zigzag from red to white */}
      <ZigzagDivider color="white" bgColor="#CC0000" direction="up" />

      {/* ===== BUCHUNGSFORMULAR ===== */}
      <BookingForm />

      {/* ===== FAHRZEUGE ===== */}
      <section id="fahrzeuge" style={{ backgroundColor: 'white', padding: '5rem 1.25rem 4rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          {/* Section header – LEFT aligned, not centered */}
          <div style={{ marginBottom: '3rem' }}>
            <span className="section-label">Unsere Fahrzeuge</span>
            <h2 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 'clamp(1.875rem, 4vw, 2.75rem)', textTransform: 'uppercase', letterSpacing: '-0.01em', color: '#1A1A1A', maxWidth: 600 }}>
              Das richtige Fahrzeug<br />für Ihren Umzug in Wien
            </h2>
            <div className="red-stripe" style={{ marginTop: '1rem' }} />
          </div>

          {/* Vehicle Cards */}
          <div className="vehicles-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem' }}>

            {/* Sprinter */}
            <article className="vehicle-card" aria-label="Mercedes Sprinter mieten Wien">
              <div style={{ padding: '1.5rem 1.5rem 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div>
                    <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.5rem', textTransform: 'uppercase', color: '#1A1A1A', letterSpacing: '0.01em' }}>Mercedes Sprinter</div>
                    <div style={{ color: '#666', fontSize: '0.9rem', marginTop: '0.2rem' }}>Kastenwagen · Ideal für 1–2 Zimmer</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '2.5rem', color: '#CC0000', lineHeight: 1 }}>€150</div>
                    <div style={{ fontSize: '0.8rem', color: '#888' }}>pro Tag</div>
                  </div>
                </div>
              </div>
              <img src={SPRINTER_IMG} alt="Mercedes Sprinter Kastenwagen mieten Wien – 13 m³ Laderaum" width="600" height="400" style={{ width: '100%', height: 220, objectFit: 'cover', display: 'block', backgroundColor: '#f0f0f0' }} loading="lazy" />
              <div style={{ padding: '1.5rem' }}>
                {/* Specs grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem', marginBottom: '1.25rem', borderBottom: '1px solid #E8E8E8', paddingBottom: '1.25rem' }}>
                  {[['13 m³', 'Laderaum'], ['1.200 kg', 'Nutzlast'], ['200 km', 'Inklusive']].map(([val, label]) => (
                    <div key={label} style={{ textAlign: 'center', backgroundColor: '#F5F5F5', padding: '0.625rem 0.5rem' }}>
                      <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.125rem', color: '#CC0000' }}>{val}</div>
                      <div style={{ fontSize: '0.75rem', color: '#666', marginTop: '0.125rem' }}>{label}</div>
                    </div>
                  ))}
                </div>
                {/* Features */}
                <div style={{ marginBottom: '1.5rem' }}>
                  {['Vollkasko-Versicherung inklusive', 'Führerschein Klasse B genügt', 'Schiebetür + Hecktüren 270°', 'Klimaanlage & Navigationssystem', 'Rückfahrkamera', 'Kostenlose Lieferung vor Ihre Tür', '10% Rabatt Mo–Fr (ab €135/Tag)'].map(f => (
                    <div key={f} className="check-list-item">
                      <IconCheckGreen size={16} />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
                {/* Wochentag badge */}
                <div style={{ backgroundColor: '#F0FFF0', border: '1px solid #C8E6C9', padding: '0.625rem 0.875rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <IconDiscount size={18} color="#2E7D32" />
                  <span style={{ fontSize: '0.875rem', color: '#2E7D32', fontWeight: 600 }}>Wochentag-Rabatt: ab €135/Tag (Mo–Fr)</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                  <a href={`tel:${PHONE}`} className="btn-red" style={{ justifyContent: 'center' }}>
                    <IconPhone size={18} />
                    Jetzt anrufen
                  </a>
                  <a href={`https://wa.me/436643060360?text=Hallo,%20ich%20interessiere%20mich%20f%C3%BCr%20den%20Mercedes%20Sprinter.`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" style={{ justifyContent: 'center' }}>
                    <IconWhatsApp size={18} />
                    Per WhatsApp anfragen
                  </a>
                </div>
              </div>
            </article>

            {/* Koffer-LKW */}
            <article className="vehicle-card" style={{ borderTopColor: '#1A1A1A', position: 'relative' }} aria-label="Koffer-LKW mieten Wien">
              <div style={{ position: 'absolute', top: -1, right: 20, backgroundColor: '#CC0000', color: 'white', padding: '0.25rem 0.875rem', fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: '0.8125rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Beliebt
              </div>
              <div style={{ padding: '1.5rem 1.5rem 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div>
                    <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.5rem', textTransform: 'uppercase', color: '#1A1A1A', letterSpacing: '0.01em' }}>Koffer-LKW</div>
                    <div style={{ color: '#666', fontSize: '0.9rem', marginTop: '0.2rem' }}>Profi-Umzugswagen · Ideal für 3–4 Zimmer</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '2.5rem', color: '#CC0000', lineHeight: 1 }}>€180</div>
                    <div style={{ fontSize: '0.8rem', color: '#888' }}>pro Tag</div>
                  </div>
                </div>
              </div>
              <img src={KOFFER_IMG} alt="Koffer-LKW mieten Wien mit Ladebordwand – 18 m³ Laderaum" width="600" height="400" style={{ width: '100%', height: 220, objectFit: 'cover', display: 'block', backgroundColor: '#f0f0f0' }} loading="lazy" />
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem', marginBottom: '1.25rem', borderBottom: '1px solid #E8E8E8', paddingBottom: '1.25rem' }}>
                  {[['18 m³', 'Laderaum'], ['1.500 kg', 'Nutzlast'], ['200 km', 'Inklusive']].map(([val, label]) => (
                    <div key={label} style={{ textAlign: 'center', backgroundColor: '#F5F5F5', padding: '0.625rem 0.5rem' }}>
                      <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.125rem', color: '#CC0000' }}>{val}</div>
                      <div style={{ fontSize: '0.75rem', color: '#666', marginTop: '0.125rem' }}>{label}</div>
                    </div>
                  ))}
                </div>
                <div style={{ marginBottom: '1.5rem' }}>
                  {['Vollkasko-Versicherung inklusive', 'Führerschein Klasse B genügt', 'Ladebordwand verfügbar', 'Maximaler Stauraum für große Umzüge', 'Ideal für 3–4 Zimmer Wohnung', 'Kostenlose Lieferung vor Ihre Tür', '10% Rabatt Mo–Fr (ab €162/Tag)'].map(f => (
                    <div key={f} className="check-list-item">
                      <IconCheckGreen size={16} />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
                <div style={{ backgroundColor: '#F0FFF0', border: '1px solid #C8E6C9', padding: '0.625rem 0.875rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <IconDiscount size={18} color="#2E7D32" />
                  <span style={{ fontSize: '0.875rem', color: '#2E7D32', fontWeight: 600 }}>Wochentag-Rabatt: ab €162/Tag (Mo–Fr)</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                  <a href={`tel:${PHONE}`} className="btn-red" style={{ justifyContent: 'center' }}>
                    <IconPhone size={18} />
                    Jetzt anrufen
                  </a>
                  <a href={`https://wa.me/436643060360?text=Hallo,%20ich%20interessiere%20mich%20f%C3%BCr%20den%20Koffer-LKW.`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" style={{ justifyContent: 'center' }}>
                    <IconWhatsApp size={18} />
                    Per WhatsApp anfragen
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Wave divider white → dark */}
      <WaveDivider topColor="white" bottomColor="#1A1A1A" />

      {/* ===== STATS / VERTRAUEN (DARK) ===== */}
      <section style={{ backgroundColor: '#1A1A1A', color: 'white', padding: '4rem 1.25rem' }}>
        <div className="stats-grid" style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2.5rem' }}>
          {[
            { number: '500+', label: 'Zufriedene Kunden', sub: 'in Wien & Niederösterreich' },
            { number: '200 km', label: 'Immer inklusive', sub: 'Kein Aufpreis' },
            { number: '100%', label: 'Vollkasko-Schutz', sub: 'Immer im Preis' },
            { number: '0 €', label: 'Lieferkosten', sub: 'Direkt vor Ihre Tür' },
          ].map(({ number, label, sub }) => (
            <div key={label} style={{ borderLeft: '3px solid #CC0000', paddingLeft: '1.25rem' }}>
              <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '2.75rem', color: '#CC0000', lineHeight: 1, marginBottom: '0.375rem' }}>{number}</div>
              <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: 'white', marginBottom: '0.25rem' }}>{label}</div>
              <div style={{ fontSize: '0.8125rem', color: '#888' }}>{sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Wave divider dark → light gray */}
      <WaveDivider topColor="#1A1A1A" bottomColor="#F5F5F5" />

      {/* ===== WARUM WIR (ZIGZAG LAYOUT) ===== */}
      <section style={{ backgroundColor: '#F5F5F5', padding: '5rem 1.25rem 4rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div className="warum-outer-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center', marginBottom: '4rem' }}>
            {/* Left: Text */}
            <div>
              <span className="section-label">Warum MeinTransporter.at</span>
              <h2 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', textTransform: 'uppercase', color: '#1A1A1A', marginBottom: '1.25rem' }}>
                Ehrlich. Direkt.<br />Zuverlässig.
              </h2>
              <p style={{ color: '#555', lineHeight: 1.75, marginBottom: '1.5rem', fontSize: '1rem' }}>
                Als österreichischer Familienbetrieb aus Niederösterreich kennen wir die Region. Wir liefern Ihren Transporter pünktlich vor die Tür – ohne Umwege, ohne versteckte Kosten, ohne Überraschungen.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                {[
                  { Icon: IconTruck, title: 'Kostenlose Haustür-Lieferung', text: 'Kein Konkurrent bietet das – wir bringen den Transporter zu Ihnen.' },
                  { Icon: IconShield, title: 'Vollkasko immer inklusive', text: 'Keine teuren Zusatzversicherungen. Der Preis ist der Preis.' },
                  { Icon: IconRoute, title: '200 km – mehr als die Konkurrenz', text: 'Andere inkludieren nur 150 km. Bei uns sind es 200 km.' },
                ].map(({ Icon, title, text }) => (
                  <div key={title} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <div className="feature-icon-box" style={{ width: 44, height: 44 }}>
                      <Icon size={22} color="white" />
                    </div>
                    <div>
                      <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: '1rem', color: '#1A1A1A', marginBottom: '0.2rem' }}>{title}</div>
                      <div style={{ fontSize: '0.875rem', color: '#666', lineHeight: 1.5 }}>{text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Right: Feature boxes */}
            <div className="feature-boxes-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {[
                { Icon: IconDiscount, title: '10% Wochentag-Rabatt', text: 'Montag bis Freitag günstiger buchen' },
                { Icon: IconFlash, title: 'Sofort verfügbar', text: 'Oft noch am selben Tag lieferbar' },
                { Icon: IconLicense, title: 'Führerschein Klasse B', text: 'Kein LKW-Schein erforderlich' },
                { Icon: IconClock, title: 'Mo–So 07–20 Uhr', text: 'Persönlich erreichbar, kein Automat' },
              ].map(({ Icon, title, text }) => (
                <div key={title} style={{ backgroundColor: 'white', padding: '1.25rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', borderBottom: '3px solid #CC0000' }}>
                  <div style={{ marginBottom: '0.75rem' }}>
                    <Icon size={28} color="#CC0000" />
                  </div>
                  <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: '0.9375rem', color: '#1A1A1A', marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.02em' }}>{title}</div>
                  <div style={{ fontSize: '0.8125rem', color: '#666', lineHeight: 1.5 }}>{text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== PREISE ===== */}
      <section id="preise" style={{ backgroundColor: 'white', padding: '5rem 1.25rem 4rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          {/* Asymmetric header – right aligned */}
          <div style={{ marginBottom: '2.5rem', textAlign: 'right' }}>
            <span className="section-label" style={{ borderLeft: 'none', borderRight: '3px solid #CC0000', paddingLeft: 0, paddingRight: '0.625rem' }}>Preisübersicht</span>
            <h2 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 'clamp(1.875rem, 4vw, 2.75rem)', textTransform: 'uppercase', color: '#1A1A1A' }}>
              Transparente Preise.<br />Keine Überraschungen.
            </h2>
            <div style={{ width: 48, height: 4, backgroundColor: '#CC0000', marginLeft: 'auto', marginTop: '1rem' }} />
          </div>

          <div className="price-table-wrapper" style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9375rem' }}>
              <thead>
                <tr style={{ backgroundColor: '#1A1A1A', color: 'white' }}>
                  {['Fahrzeug', 'Preis/Tag', 'Mo–Fr (–10%)', 'Laderaum', 'Nutzlast', 'km inkl.', 'Vollkasko'].map(h => (
                    <th key={h} style={{ padding: '1rem 1.25rem', textAlign: h === 'Fahrzeug' ? 'left' : 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', fontSize: '0.8125rem', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #E8E8E8' }}>
                  <td style={{ padding: '1.125rem 1.25rem', fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.0625rem', color: '#1A1A1A' }}>Mercedes Sprinter</td>
                  <td style={{ padding: '1.125rem 1.25rem', textAlign: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.5rem', color: '#CC0000' }}>€150</td>
                  <td style={{ padding: '1.125rem 1.25rem', textAlign: 'center', color: '#2E7D32', fontWeight: 700 }}>€135</td>
                  <td style={{ padding: '1.125rem 1.25rem', textAlign: 'center' }}>13 m³</td>
                  <td style={{ padding: '1.125rem 1.25rem', textAlign: 'center' }}>1.200 kg</td>
                  <td style={{ padding: '1.125rem 1.25rem', textAlign: 'center', color: '#2E7D32', fontWeight: 700 }}>200 km</td>
                  <td style={{ padding: '1.125rem 1.25rem', textAlign: 'center' }}><IconCheckGreen size={20} /></td>
                </tr>
                <tr style={{ backgroundColor: '#FFF8F8' }}>
                  <td style={{ padding: '1.125rem 1.25rem', fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.0625rem', color: '#1A1A1A' }}>Koffer-LKW</td>
                  <td style={{ padding: '1.125rem 1.25rem', textAlign: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.5rem', color: '#CC0000' }}>€180</td>
                  <td style={{ padding: '1.125rem 1.25rem', textAlign: 'center', color: '#2E7D32', fontWeight: 700 }}>€162</td>
                  <td style={{ padding: '1.125rem 1.25rem', textAlign: 'center' }}>18 m³</td>
                  <td style={{ padding: '1.125rem 1.25rem', textAlign: 'center' }}>1.500 kg</td>
                  <td style={{ padding: '1.125rem 1.25rem', textAlign: 'center', color: '#2E7D32', fontWeight: 700 }}>200 km</td>
                  <td style={{ padding: '1.125rem 1.25rem', textAlign: 'center' }}><IconCheckGreen size={20} /></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="price-badges" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
            {['Vollkasko immer inklusive', 'Kostenlose Lieferung inklusive', 'Keine versteckten Kosten', '10% Rabatt Mo–Fr'].map(item => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#F0FFF0', border: '1px solid #C8E6C9', padding: '0.5rem 0.875rem', fontSize: '0.875rem', color: '#2E7D32', fontWeight: 600 }}>
                <IconCheckGreen size={15} />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LOKALE SEO – ZIGZAG LAYOUT ===== */}
      <section style={{ backgroundColor: '#F5F5F5', padding: '5rem 1.25rem 4rem', position: 'relative', overflow: 'hidden' }}>
        {/* Background diagonal stripe */}
        <div style={{ position: 'absolute', top: 0, right: 0, width: '40%', height: '100%', backgroundColor: '#CC0000', clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0% 100%)', opacity: 0.04 }} />

        <div className="local-seo-grid" style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', position: 'relative' }}>
          {/* Image left */}
          <div className="local-seo-image" style={{ position: 'relative' }}>
            <img
              src={WIEN_IMG}
              alt="Transporter mieten Wien – Luftaufnahme Wien Stephansdom"
              width="600"
              height="400"
              style={{ width: '100%', height: 380, objectFit: 'cover', display: 'block', boxShadow: '8px 8px 0 #CC0000' }}
              loading="lazy"
            />
            {/* Overlay badge */}
            <div style={{ position: 'absolute', bottom: -16, right: -16, backgroundColor: '#CC0000', color: 'white', padding: '1rem 1.5rem', boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}>
              <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.5rem', lineHeight: 1 }}>Wien</div>
              <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.5rem', lineHeight: 1 }}>Mödling</div>
              <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.5rem', lineHeight: 1 }}>Baden</div>
            </div>
          </div>

          {/* Text right */}
          <div>
            <span className="section-label">Servicegebiet</span>
            <h2 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', textTransform: 'uppercase', color: '#1A1A1A', marginBottom: '1.25rem' }}>
              Transporter mieten in<br />
              <span style={{ color: '#CC0000' }}>Wien, Mödling &amp; Baden</span>
            </h2>
            <div className="red-stripe" />
            <p style={{ color: '#555', lineHeight: 1.75, marginBottom: '1.5rem', fontSize: '0.9375rem' }}>
              Unser Standort in Traiskirchen (Niederösterreich) ermöglicht schnelle, kostenlose Lieferungen in die gesamte Region – von Wien bis Baden, von Mödling bis Wiener Neustadt.
            </p>

            <div className="local-cities-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.375rem', marginBottom: '2rem' }}>
              {['Wien (alle Bezirke)', 'Mödling', 'Baden bei Wien', 'Traiskirchen', 'Wiener Neustadt', 'Perchtoldsdorf', 'Brunn am Gebirge', 'Vösendorf', 'Gumpoldskirchen', 'Laxenburg'].map(city => (
                <div key={city} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: '#444', padding: '0.25rem 0' }}>
                  <div style={{ width: 6, height: 6, backgroundColor: '#CC0000', flexShrink: 0 }} />
                  {city}
                </div>
              ))}
            </div>

            <a href={`tel:${PHONE}`} className="btn-red">
              <IconPhone size={18} />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      {/* ===== BEWERTUNGEN ===== */}
      <section style={{ backgroundColor: 'white', padding: '5rem 1.25rem 4rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ marginBottom: '3rem' }}>
            <span className="section-label">Kundenstimmen</span>
            <h2 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 'clamp(1.875rem, 4vw, 2.75rem)', textTransform: 'uppercase', color: '#1A1A1A' }}>
              Was unsere Kunden sagen
            </h2>
            <div className="red-stripe" style={{ marginTop: '1rem' }} />
          </div>

          <div className="reviews-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {[
              { name: 'Thomas K.', loc: 'Wien, 10. Bezirk', text: 'Super Service! Der Sprinter wurde pünktlich geliefert, alles war sauber und einwandfrei. Die Vollkasko-Versicherung war ein großes Plus. Absolut empfehlenswert!', stars: 5 },
              { name: 'Maria S.', loc: 'Mödling', text: 'Wir haben den Koffer-LKW für unseren Umzug von Mödling nach Wien genutzt. Alles hat perfekt geklappt, die Lieferung war kostenlos und der Fahrer sehr freundlich.', stars: 5 },
              { name: 'Andreas P.', loc: 'Baden bei Wien', text: 'Kurzfristig angerufen und noch am selben Tag einen Transporter bekommen. Faire Preise, keine versteckten Kosten. Der Wochentag-Rabatt war ein netter Bonus!', stars: 5 },
              { name: 'Sandra W.', loc: 'Wien, 23. Bezirk', text: 'Sehr unkompliziert! Einfach angerufen, Termin ausgemacht, Transporter wurde geliefert. 200 km inklusive war mehr als genug. Top Preis-Leistung!', stars: 5 },
              { name: 'Michael B.', loc: 'Traiskirchen', text: 'Professioneller Anbieter mit fairen Preisen. Der Mercedes Sprinter war in perfektem Zustand. Die WhatsApp-Kommunikation war sehr schnell und unkompliziert.', stars: 5 },
              { name: 'Eva M.', loc: 'Wien, 12. Bezirk', text: 'Ich bin sehr zufrieden! Der Transporter kam pünktlich, war sauber und die Vollkasko gab mir ein sicheres Gefühl. Werde MeinTransporter.at weiterempfehlen.', stars: 5 },
            ].map(r => (
              <div key={r.name} className="review-card">
                <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '0.875rem' }}>
                  {[1,2,3,4,5].map(i => <IconStar key={i} filled={i <= r.stars} />)}
                </div>
                <p style={{ color: '#444', fontSize: '0.9375rem', lineHeight: 1.65, marginBottom: '1rem', fontStyle: 'italic' }}>"{r.text}"</p>
                <div>
                  <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 600, color: '#1A1A1A', fontSize: '0.9375rem' }}>{r.name}</div>
                  <div style={{ color: '#888', fontSize: '0.8125rem' }}>{r.loc}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2rem', textAlign: 'left' }}>
            <a href="https://www.google.com/search?q=meintransporter.at+bewertungen" target="_blank" rel="noopener noreferrer" style={{ color: '#CC0000', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: '0.9375rem', letterSpacing: '0.04em', textTransform: 'uppercase', borderBottom: '2px solid #CC0000', paddingBottom: '2px' }}>
              Alle Google-Bewertungen ansehen &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* Zigzag white → red */}
      <ZigzagDivider color="#CC0000" bgColor="white" direction="down" />

      {/* ===== DRINGLICHKEITS-CTA (RED) ===== */}
      <section style={{ backgroundColor: '#CC0000', padding: '4rem 1.25rem', color: 'white' }}>
        <div className="cta-grid" style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr auto', gap: '3rem', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 'clamp(1.875rem, 4vw, 2.75rem)', textTransform: 'uppercase', marginBottom: '0.75rem', color: 'white' }}>
              Heute noch einen Transporter brauchen?
            </h2>
            <p style={{ fontSize: '1.0625rem', opacity: 0.9, lineHeight: 1.6 }}>
              Rufen Sie uns jetzt an – wir sind sofort erreichbar und liefern noch heute.
            </p>
          </div>
          <div className="cta-buttons" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flexShrink: 0 }}>
            <a href={`tel:${PHONE}`} className="btn-outline-white" style={{ whiteSpace: 'nowrap' }}>
              <IconPhone size={18} />
              {PHONE_DISPLAY}
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" style={{ justifyContent: 'center' }}>
              <IconWhatsApp size={18} />
              WhatsApp schreiben
            </a>
          </div>
        </div>
      </section>

      {/* Zigzag red → light gray */}
      <ZigzagDivider color="#F5F5F5" bgColor="#CC0000" direction="up" />

      {/* ===== FAQ ===== */}
      <section id="faq" style={{ backgroundColor: '#F5F5F5', padding: '5rem 1.25rem 4rem' }}>
        <div className="faq-grid" style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'flex-start' }}>
          <div className="faq-sidebar">
            <span className="section-label">FAQ</span>
            <h2 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 'clamp(1.875rem, 4vw, 2.75rem)', textTransform: 'uppercase', color: '#1A1A1A', marginBottom: '1rem' }}>
              Häufig gestellte<br />Fragen
            </h2>
            <div className="red-stripe" />
            <p style={{ color: '#666', lineHeight: 1.7, marginTop: '1rem', fontSize: '0.9375rem' }}>
              Alles Wichtige zur Transporter-Vermietung in Wien und Niederösterreich. Haben Sie weitere Fragen? Rufen Sie uns einfach an.
            </p>
            <div style={{ marginTop: '2rem' }}>
              <a href={`tel:${PHONE}`} className="btn-red">
                <IconPhone size={18} />
                Direkt anrufen
              </a>
            </div>
          </div>

          <div className="faq-accordion" style={{ backgroundColor: 'white', padding: '1.5rem 2rem', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
            {[
              { q: 'Was kostet ein Transporter mieten in Wien?', a: 'Ein Mercedes Sprinter kostet ab €150/Tag, ein Koffer-LKW ab €180/Tag. Inklusive: 200 km, Vollkasko-Versicherung und kostenlose Lieferung. Mo–Fr erhalten Sie 10% Rabatt (Sprinter ab €135, Koffer-LKW ab €162).' },
              { q: 'Liefern Sie den Transporter nach Wien?', a: 'Ja – kostenlos! Wir liefern direkt vor Ihre Haustür in Wien (alle Bezirke), Mödling, Baden, Traiskirchen, Perchtoldsdorf, Brunn am Gebirge, Vösendorf und der gesamten Region Niederösterreich.' },
              { q: 'Welchen Führerschein brauche ich?', a: 'Für alle unsere Fahrzeuge reicht der normale Führerschein Klasse B (PKW-Führerschein). Kein LKW-Führerschein erforderlich. Unsere Transporter sind bis 3,5 t und damit mit Klasse B fahrbar.' },
              { q: 'Ist Vollkasko-Versicherung inklusive?', a: 'Ja, immer. Die Vollkasko-Versicherung ist bei MeinTransporter.at immer im Mietpreis enthalten. Keine teuren Zusatzversicherungen, keine versteckten Kosten.' },
              { q: 'Kann ich kurzfristig mieten?', a: 'Ja – oft noch am selben Tag. Rufen Sie uns an (+43 664 306 0360) oder schreiben Sie per WhatsApp. Wir helfen sofort.' },
              { q: 'Wie viele Kilometer sind inklusive?', a: '200 km pro Tag – mehr als die meisten Konkurrenten (die oft nur 150 km inkludieren). Ideal für Umzüge in Wien und Umgebung.' },
              { q: 'Hat der Koffer-LKW eine Ladebordwand?', a: 'Ja, für den Koffer-LKW ist eine Ladebordwand verfügbar. Einfach bei der Buchung anfragen.' },
              { q: 'Wie läuft die Buchung ab?', a: 'Einfach anrufen oder WhatsApp schreiben. Wir klären Datum, Uhrzeit und Fahrzeug – dann liefern wir pünktlich zu Ihnen. Kein kompliziertes Online-System.' },
            ].map(faq => (
              <FAQItem key={faq.q} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== SEO TEXT ===== */}
      <section style={{ backgroundColor: 'white', padding: '4rem 1.25rem' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 'clamp(1.5rem, 3vw, 2rem)', textTransform: 'uppercase', color: '#1A1A1A', marginBottom: '1.5rem' }}>
            Transporter mieten in Wien &amp; Niederösterreich
          </h2>
          <div className="seo-text-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', color: '#555', fontSize: '0.9375rem', lineHeight: 1.75 }}>
            <div>
              <p style={{ marginBottom: '1rem' }}>
                <strong style={{ color: '#1A1A1A' }}>MeinTransporter.at</strong> ist Ihr regionaler Anbieter für <strong style={{ color: '#1A1A1A' }}>Transporter mieten in Wien</strong> und Niederösterreich. Als österreichischer Familienbetrieb aus Traiskirchen kennen wir die Region und liefern zuverlässig in ganz Wien, Mödling, Baden und Umgebung.
              </p>
              <p>
                Ob <strong style={{ color: '#1A1A1A' }}>Kastenwagen mieten Wien</strong>, <strong style={{ color: '#1A1A1A' }}>Sprinter mieten Wien</strong> oder <strong style={{ color: '#1A1A1A' }}>Koffer-LKW</strong> für große Umzüge – bei uns buchen Sie einfach, schnell und günstig. Mit 200 km inklusive, Vollkasko und kostenloser Lieferung.
              </p>
            </div>
            <div>
              <p style={{ marginBottom: '1rem' }}>
                Unser <strong style={{ color: '#1A1A1A' }}>Wochentag-Rabatt von 10%</strong> macht den <strong style={{ color: '#1A1A1A' }}>Transporter mieten Wien günstig</strong> – der Sprinter kostet Mo–Fr nur €135/Tag. Für <strong style={{ color: '#1A1A1A' }}>Transporter mieten Mödling</strong> und <strong style={{ color: '#1A1A1A' }}>Transporter mieten Baden</strong> gelten dieselben fairen Konditionen.
              </p>
              <p>
                Rufen Sie uns an oder schreiben Sie per WhatsApp – wir sind Mo–So von 07:00 bis 20:00 Uhr persönlich erreichbar. Kein Automat, kein Callcenter – direkt mit uns.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== KONTAKT ===== */}
      <section id="kontakt" style={{ backgroundColor: '#1A1A1A', color: 'white', padding: '5rem 1.25rem 4rem' }}>        <div className="features-grid" style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>          <div>
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <div style={{ width: 32, height: 4, backgroundColor: '#CC0000' }} />
                <div style={{ width: 32, height: 4, backgroundColor: 'white' }} />
                <div style={{ width: 32, height: 4, backgroundColor: '#CC0000' }} />
              </div>
              <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.25rem', color: 'white', textTransform: 'uppercase' }}>
                Mein<span style={{ color: '#CC0000' }}>Transporter</span>.at
              </div>
            </div>
            <p style={{ color: '#888', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              Österreichischer Familienbetrieb für Transporter-Vermietung in Wien, Mödling, Baden und ganz Niederösterreich.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <AustrianFlag width={36} height={22} />
              <span style={{ color: '#666', fontSize: '0.8125rem', fontFamily: "'Oswald', sans-serif", letterSpacing: '0.06em', textTransform: 'uppercase' }}>Made in Austria</span>
            </div>
          </div>

          <div>
            <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#CC0000', marginBottom: '1.25rem' }}>Kontakt</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { Icon: IconLocation, label: 'Standort', value: 'Gregor Mendel-Straße 11/2/1\n2514 Traiskirchen, NÖ' },
                { Icon: IconPhone, label: 'Telefon', value: PHONE_DISPLAY, href: `tel:${PHONE}` },
                { Icon: IconClock, label: 'Erreichbar', value: 'Mo–So: 07:00 – 20:00 Uhr' },
              ].map(({ Icon, label, value, href }) => (
                <div key={label} style={{ display: 'flex', gap: '0.875rem', alignItems: 'flex-start' }}>
                  <div style={{ color: '#CC0000', flexShrink: 0, marginTop: 2 }}>
                    <Icon size={20} color="#CC0000" />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: '#666', textTransform: 'uppercase', letterSpacing: '0.06em', fontFamily: "'Oswald', sans-serif", marginBottom: '0.125rem' }}>{label}</div>
                    {href ? (
                      <a href={href} style={{ color: 'white', textDecoration: 'none', fontWeight: 600, fontSize: '1.0625rem' }}>{value}</a>
                    ) : (
                      <div style={{ color: '#ccc', fontSize: '0.9rem', whiteSpace: 'pre-line' }}>{value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#CC0000', marginBottom: '1.25rem' }}>Jetzt anfragen</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <a href={`tel:${PHONE}`} className="btn-red" style={{ justifyContent: 'center' }}>
                <IconPhone size={18} />
                {PHONE_DISPLAY}
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" style={{ justifyContent: 'center' }}>
                <IconWhatsApp size={18} />
                WhatsApp schreiben
              </a>
            </div>
          </div>

          <div>
            <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#CC0000', marginBottom: '1.25rem' }}>Servicegebiet</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.3rem' }}>
              {['Wien', 'Mödling', 'Baden', 'Traiskirchen', 'Wiener Neustadt', 'Perchtoldsdorf', 'Brunn am Gebirge', 'Vösendorf'].map(c => (
                <div key={c} style={{ color: '#888', fontSize: '0.8125rem', display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                  <div style={{ width: 4, height: 4, backgroundColor: '#CC0000', flexShrink: 0 }} />
                  {c}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer style={{ backgroundColor: '#0D0D0D', color: '#555', padding: '1.5rem 1.25rem', borderTop: '3px solid #CC0000' }}>
        <div className="footer-inner" style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', fontSize: '0.8125rem' }}>
          <div>
            <span style={{ color: '#777' }}>© {new Date().getFullYear()} MeinTransporter.at</span>
            <span style={{ color: '#444', margin: '0 0.5rem' }}>·</span>
            <span style={{ color: '#777' }}>"Übersiedlungen" Armen e.U. · Traiskirchen</span>
          </div>
          <div className="footer-links" style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            {[['#fahrzeuge', 'Fahrzeuge'], ['#preise', 'Preise'], ['#faq', 'FAQ'], ['#kontakt', 'Kontakt']].map(([href, label]) => (
              <a key={href} href={href} style={{ color: '#555', textDecoration: 'none', transition: 'color 0.15s' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#CC0000')}
                onMouseLeave={e => (e.currentTarget.style.color = '#555')}>
                {label}
              </a>
            ))}
            <a href="/impressum" style={{ color: '#888', textDecoration: 'none', fontSize: '0.8125rem', borderLeft: '1px solid #333', paddingLeft: '1.5rem', transition: 'color 0.15s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#CC0000')}
              onMouseLeave={e => (e.currentTarget.style.color = '#888')}>
              Impressum
            </a>
            <a href="/datenschutz" style={{ color: '#888', textDecoration: 'none', fontSize: '0.8125rem', transition: 'color 0.15s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#CC0000')}
              onMouseLeave={e => (e.currentTarget.style.color = '#888')}>
              Datenschutz
            </a>
            <a href={`tel:${PHONE}`} style={{ color: '#CC0000', textDecoration: 'none', fontWeight: 600 }}>{PHONE_DISPLAY}</a>
          </div>
        </div>
      </footer>

      {/* ===== MOBILE STICKY CTA ===== */}
      <div className="md:hidden mobile-cta-bar">
        <a href={`tel:${PHONE}`} style={{ flex: 1, backgroundColor: '#CC0000', color: 'white', padding: '1rem', textAlign: 'center', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.0625rem', letterSpacing: '0.04em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <IconPhone size={18} />
          Anrufen
        </a>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ flex: 1, backgroundColor: '#25D366', color: 'white', padding: '1rem', textAlign: 'center', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.0625rem', letterSpacing: '0.04em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <IconWhatsApp size={18} />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
