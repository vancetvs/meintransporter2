/**
 * MeinTransporter.at – Lokale Landingpage Komponente
 * Wiederverwendbar für alle Städte/Bezirke
 * SEO-optimiert: H1/H2/H3 Hierarchie, Schema.org, NAP, Keywords
 * GEO-optimiert: Natürliche Sprache für KI-Suchen (ChatGPT, Perplexity, Google AI)
 */

import React from "react";

const PHONE = "+436643060360";
const PHONE_DISPLAY = "+43 664 306 0360";
const WHATSAPP_URL = "https://wa.me/436643060360?text=Hallo,%20ich%20m%C3%B6chte%20einen%20Transporter%20mieten.";

export interface LocalPageData {
  city: string;               // "Wien" / "Mödling" etc.
  citySlug: string;           // "wien" / "moedling" etc.
  region: string;             // "Wien" / "Niederösterreich"
  titleH1: string;            // SEO H1
  metaTitle: string;          // <title> tag
  metaDescription: string;    // meta description
  canonicalPath: string;      // "/transporter-mieten-wien"
  intro: string;              // Intro-Text
  bodyText: string[];         // Absätze für SEO-Content
  nearbyAreas: string[];      // Nachbarorte
  landmarks: string[];        // Lokale Sehenswürdigkeiten/Orte für GEO
  faqItems: { q: string; a: string }[];
  schemaGeo: { lat: string; lng: string };
  breadcrumb: { name: string; path: string }[];
}

function AustrianFlag({ width = 28, height = 18 }: { width?: number; height?: number }) {
  return (
    <svg width={width} height={height} viewBox="0 0 3 2" aria-label="Österreichische Flagge">
      <rect width="3" height="2" fill="#CC0000"/>
      <rect y="0.667" width="3" height="0.667" fill="white"/>
    </svg>
  );
}

function IconPhone({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
    </svg>
  );
}

function IconWhatsApp({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

function IconCheck({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#CC0000" aria-hidden="true">
      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
    </svg>
  );
}

function IconTruck({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
    </svg>
  );
}

export default function LocalLandingPage({ data }: { data: LocalPageData }) {
  const schemaJSON = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `https://www.meintransporter.at/#business-${data.citySlug}`,
        "name": "MeinTransporter.at",
        "legalName": "\"Übersiedlungen\" Armen e.U.",
        "description": data.metaDescription,
        "url": `https://www.meintransporter.at${data.canonicalPath}`,
        "telephone": "+43-664-306-0360",
        "email": "office@meintransporter.at",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Gregor Mendel-Straße 11/2/1",
          "addressLocality": "Traiskirchen",
          "addressRegion": "Niederösterreich",
          "postalCode": "2514",
          "addressCountry": "AT"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": data.schemaGeo.lat,
          "longitude": data.schemaGeo.lng
        },
        "areaServed": {
          "@type": "City",
          "name": data.city
        },
        "openingHoursSpecification": [
          { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], "opens": "07:00", "closes": "20:00" }
        ],
        "priceRange": "€€",
        "currenciesAccepted": "EUR",
        "paymentAccepted": "Cash, Credit Card, Bank Transfer",
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": `Transporter mieten ${data.city}`,
          "itemListElement": [
            {
              "@type": "Offer",
              "name": `Mercedes Sprinter mieten ${data.city}`,
              "price": "150",
              "priceCurrency": "EUR",
              "priceSpecification": { "@type": "UnitPriceSpecification", "price": "150", "priceCurrency": "EUR", "unitText": "DAY" },
              "availability": "https://schema.org/InStock"
            },
            {
              "@type": "Offer",
              "name": `Koffer-LKW mieten ${data.city}`,
              "price": "180",
              "priceCurrency": "EUR",
              "priceSpecification": { "@type": "UnitPriceSpecification", "price": "180", "priceCurrency": "EUR", "unitText": "DAY" },
              "availability": "https://schema.org/InStock"
            }
          ]
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": data.faqItems.map(item => ({
          "@type": "Question",
          "name": item.q,
          "acceptedAnswer": { "@type": "Answer", "text": item.a }
        }))
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "MeinTransporter.at", "item": "https://www.meintransporter.at/" },
          ...data.breadcrumb.map((b, i) => ({
            "@type": "ListItem",
            "position": i + 2,
            "name": b.name,
            "item": `https://www.meintransporter.at${b.path}`
          }))
        ]
      }
    ]
  };

  return (
    <div style={{ fontFamily: "'Source Sans 3', 'Helvetica Neue', Arial, sans-serif", color: '#1A1A1A', backgroundColor: '#fff', minHeight: '100vh', overflowX: 'hidden', paddingBottom: 64 }}>

      {/* Inject Schema.org */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJSON) }}
      />

      {/* Header */}
      <header style={{ backgroundColor: '#1A1A1A', boxShadow: '0 2px 6px rgba(0,0,0,0.2)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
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
          <a href={`tel:${PHONE}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#CC0000', color: 'white', padding: '0.625rem 1.25rem', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: '0.9375rem', letterSpacing: '0.03em', textTransform: 'uppercase' }}>
            <IconPhone size={16} />
            {PHONE_DISPLAY}
          </a>
        </div>
      </header>
      <div style={{ height: 4, backgroundColor: '#CC0000' }} />

      {/* Breadcrumb */}
      <nav style={{ backgroundColor: '#F5F5F5', borderBottom: '1px solid #E8E8E8', padding: '0.625rem 1.25rem' }} aria-label="Breadcrumb">
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8125rem', color: '#888' }}>
          <a href="/" style={{ color: '#CC0000', textDecoration: 'none' }}>MeinTransporter.at</a>
          {data.breadcrumb.map((b) => (
            <React.Fragment key={b.path}>
              <span>›</span>
              <span style={{ color: '#555' }}>{b.name}</span>
            </React.Fragment>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <section style={{ backgroundColor: '#1A1A1A', color: 'white', padding: '3.5rem 1.25rem 3rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.04, backgroundImage: 'repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }} />
        <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', gap: '2rem', alignItems: 'center' }} className="local-hero-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <AustrianFlag width={28} height={18} />
              <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#999' }}>
                Regionaler Familienbetrieb · {data.region}
              </span>
            </div>
            <h1 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 'clamp(2rem, 5vw, 3.25rem)', lineHeight: 1.08, marginBottom: '1rem', color: 'white', textTransform: 'uppercase', letterSpacing: '-0.01em' }}>
              {data.titleH1}
            </h1>
            <p style={{ fontSize: '1.0625rem', lineHeight: 1.65, marginBottom: '1.75rem', color: '#BBBBBB', maxWidth: 520 }}>
              {data.intro}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.875rem' }} className="local-cta-row">
              <a href={`tel:${PHONE}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#CC0000', color: 'white', padding: '0.9375rem 2rem', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.0625rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                <IconPhone size={18} />
                Jetzt anrufen
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#25D366', color: 'white', padding: '0.9375rem 2rem', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.0625rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                <IconWhatsApp size={18} />
                WhatsApp
              </a>
            </div>
          </div>
          {/* USP Box */}
          <div className="local-usp-box" style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '1.75rem' }}>
            <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#CC0000', marginBottom: '1.25rem' }}>
              Ihre Vorteile auf einen Blick
            </div>
            {[
              `Transporter mieten ${data.city} ab €150/Tag`,
              'Kostenlose Lieferung direkt vor Ihre Tür',
              '200 km inklusive – kein Aufpreis',
              'Vollkasko-Versicherung immer dabei',
              'Führerschein Klasse B genügt',
              'Mo–Fr 10% Wochentag-Rabatt',
              'Mo–So 07:00–20:00 Uhr erreichbar',
            ].map(item => (
              <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.625rem', marginBottom: '0.625rem', fontSize: '0.9375rem', color: '#ddd' }}>
                <IconCheck size={16} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Red bar */}
      <div style={{ backgroundColor: '#CC0000', padding: '1.25rem 1.25rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.25rem', color: 'white', textTransform: 'uppercase', letterSpacing: '0.02em' }}>
            Transporter mieten {data.city} – sofort verfügbar
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a href={`tel:${PHONE}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'white', color: '#CC0000', padding: '0.75rem 1.5rem', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              <IconPhone size={16} />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>

      {/* Fahrzeuge */}
      <section style={{ padding: '4rem 1.25rem', backgroundColor: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ marginBottom: '2.5rem' }}>
            <h2 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', textTransform: 'uppercase', color: '#1A1A1A', letterSpacing: '-0.01em', marginBottom: '0.5rem' }}>
              Unsere Fahrzeuge für {data.city}
            </h2>
            <div style={{ width: 48, height: 4, backgroundColor: '#CC0000' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '2rem' }}>
            {[
              {
                name: 'Mercedes Sprinter',
                sub: `Kastenwagen · Ideal für 1–2 Zimmer`,
                price: '€150',
                weekday: '€135',
                volume: '13 m³',
                payload: '1.200 kg',
                features: ['Vollkasko inklusive', 'Führerschein Klasse B', 'Schiebetür + Hecktüren 270°', 'Klimaanlage & Navigation', 'Rückfahrkamera', `Lieferung nach ${data.city}`],
              },
              {
                name: 'Koffer-LKW',
                sub: `Profi-Umzugswagen · Ideal für 3–4 Zimmer`,
                price: '€180',
                weekday: '€162',
                volume: '18 m³',
                payload: '1.500 kg',
                features: ['Vollkasko inklusive', 'Führerschein Klasse B', 'Ladebordwand verfügbar', 'Maximaler Stauraum', 'Ideal für große Umzüge', `Lieferung nach ${data.city}`],
              }
            ].map(v => (
              <div key={v.name} style={{ border: '1px solid #E8E8E8', backgroundColor: '#FAFAFA' }}>
                <div style={{ backgroundColor: '#1A1A1A', padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.375rem', textTransform: 'uppercase', color: 'white' }}>{v.name}</div>
                    <div style={{ color: '#999', fontSize: '0.875rem', marginTop: '0.2rem' }}>{v.sub}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '2.25rem', color: '#CC0000', lineHeight: 1 }}>{v.price}</div>
                    <div style={{ fontSize: '0.75rem', color: '#888' }}>pro Tag</div>
                  </div>
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '0.75rem', marginBottom: '1.25rem' }}>
                    {[['Laderaum', v.volume], ['Nutzlast', v.payload], ['Kilometer', '200 km inkl.'], ['Wochentag', v.weekday + '/Tag']].map(([k, val]) => (
                      <div key={k} style={{ backgroundColor: 'white', border: '1px solid #E8E8E8', padding: '0.625rem 0.875rem' }}>
                        <div style={{ fontSize: '0.75rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{k}</div>
                        <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.125rem', color: '#1A1A1A' }}>{val}</div>
                      </div>
                    ))}
                  </div>
                  {v.features.map(f => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#444' }}>
                      <IconCheck size={14} />
                      <span>{f}</span>
                    </div>
                  ))}
                  <div style={{ marginTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                    <a href={`tel:${PHONE}`} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', backgroundColor: '#CC0000', color: 'white', padding: '0.875rem', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                      <IconPhone size={16} />
                      Jetzt buchen
                    </a>
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', backgroundColor: '#25D366', color: 'white', padding: '0.875rem', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                      <IconWhatsApp size={16} />
                      WhatsApp Anfrage
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Content */}
      <section style={{ backgroundColor: '#F5F5F5', padding: '4rem 1.25rem', borderTop: '3px solid #CC0000' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', gap: '2rem', alignItems: 'start' }} className="local-content-grid">
          <div>
            <h2 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)', textTransform: 'uppercase', color: '#1A1A1A', letterSpacing: '-0.01em', marginBottom: '0.5rem' }}>
              Transporter mieten in {data.city} – Ihr lokaler Anbieter
            </h2>
            <div style={{ width: 48, height: 4, backgroundColor: '#CC0000', marginBottom: '1.75rem' }} />
            {data.bodyText.map((para, i) => (
              <p key={i} style={{ color: '#444', lineHeight: 1.75, marginBottom: '1.125rem', fontSize: '0.9375rem' }} dangerouslySetInnerHTML={{ __html: para }} />
            ))}
          </div>
          <div>
            <div style={{ backgroundColor: 'white', border: '1px solid #E8E8E8', padding: '1.75rem', marginBottom: '1.5rem' }}>
              <h3 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.125rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#CC0000', marginBottom: '1rem' }}>
                Liefergebiet {data.city}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {data.nearbyAreas.map(area => (
                  <span key={area} style={{ backgroundColor: '#F5F5F5', border: '1px solid #E8E8E8', padding: '0.375rem 0.75rem', fontSize: '0.875rem', color: '#555' }}>
                    {area}
                  </span>
                ))}
              </div>
            </div>
            <div style={{ backgroundColor: '#1A1A1A', padding: '1.75rem', color: 'white' }}>
              <h3 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.125rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#CC0000', marginBottom: '1rem' }}>
                Kontakt &amp; Buchung
              </h3>
              <div style={{ marginBottom: '0.75rem', fontSize: '0.9375rem', color: '#ccc' }}>Mo–So 07:00–20:00 Uhr</div>
              <a href={`tel:${PHONE}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'white', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.25rem', marginBottom: '0.75rem' }}>
                <IconPhone size={20} />
                {PHONE_DISPLAY}
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#25D366', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: '1rem' }}>
                <IconWhatsApp size={18} />
                WhatsApp schreiben
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '4rem 1.25rem', backgroundColor: '#fff' }}>
        <div style={{ maxWidth: 860, margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)', textTransform: 'uppercase', color: '#1A1A1A', letterSpacing: '-0.01em', marginBottom: '0.5rem' }}>
            Häufige Fragen – Transporter mieten {data.city}
          </h2>
          <div style={{ width: 48, height: 4, backgroundColor: '#CC0000', marginBottom: '2.5rem' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {data.faqItems.map((item, i) => (
              <div key={i} style={{ borderBottom: '1px solid #E8E8E8', padding: '1.25rem 0' }}>
                <h3 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.0625rem', textTransform: 'uppercase', letterSpacing: '0.02em', color: '#1A1A1A', marginBottom: '0.625rem' }}>
                  {item.q}
                </h3>
                <p style={{ color: '#555', fontSize: '0.9375rem', lineHeight: 1.7 }}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nearby links */}
      <section style={{ backgroundColor: '#F5F5F5', padding: '3rem 1.25rem', borderTop: '1px solid #E8E8E8' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.125rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#1A1A1A', marginBottom: '1.25rem' }}>
            Transporter mieten auch in diesen Gebieten
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.625rem' }}>
            {[
              { label: 'Wien', path: '/transporter-mieten-wien' },
              { label: 'Mödling', path: '/transporter-mieten-moedling' },
              { label: 'Baden', path: '/transporter-mieten-baden' },
              { label: 'Traiskirchen', path: '/transporter-mieten-traiskirchen' },
              { label: 'Wiener Neustadt', path: '/transporter-mieten-wiener-neustadt' },
              { label: 'Perchtoldsdorf', path: '/transporter-mieten-perchtoldsdorf' },
              { label: 'Brunn am Gebirge', path: '/transporter-mieten-brunn-am-gebirge' },
              { label: 'Vösendorf', path: '/transporter-mieten-voesendorf' },
              { label: 'Klosterneuburg', path: '/transporter-mieten-klosterneuburg' },
              { label: 'Gumpoldskirchen', path: '/transporter-mieten-gumpoldskirchen' },
            ].filter(l => l.path !== data.canonicalPath).map(link => (
              <a key={link.path} href={link.path} style={{ backgroundColor: 'white', border: '1px solid #E8E8E8', padding: '0.5rem 1rem', textDecoration: 'none', color: '#444', fontSize: '0.875rem', fontFamily: "'Oswald', sans-serif", fontWeight: 600, letterSpacing: '0.03em', textTransform: 'uppercase', transition: 'all 0.15s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#CC0000'; (e.currentTarget as HTMLAnchorElement).style.color = 'white'; (e.currentTarget as HTMLAnchorElement).style.borderColor = '#CC0000'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'white'; (e.currentTarget as HTMLAnchorElement).style.color = '#444'; (e.currentTarget as HTMLAnchorElement).style.borderColor = '#E8E8E8'; }}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={{ backgroundColor: '#CC0000', padding: '3.5rem 1.25rem', textAlign: 'center' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', color: 'white', textTransform: 'uppercase', letterSpacing: '-0.01em', marginBottom: '0.75rem' }}>
            Transporter mieten {data.city} – jetzt buchen
          </div>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.0625rem', marginBottom: '2rem', lineHeight: 1.6 }}>
            Rufen Sie uns an oder schreiben Sie per WhatsApp. Wir liefern den Transporter direkt zu Ihnen nach {data.city}.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <a href={`tel:${PHONE}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.625rem', backgroundColor: 'white', color: '#CC0000', padding: '1rem 2.25rem', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.125rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              <IconPhone size={20} />
              {PHONE_DISPLAY}
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.625rem', backgroundColor: '#25D366', color: 'white', padding: '1rem 2.25rem', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.125rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              <IconWhatsApp size={20} />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: '#0D0D0D', color: '#555', padding: '1.5rem 1.25rem', borderTop: '3px solid #CC0000' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', fontSize: '0.8125rem' }}>
          <div>
            <span style={{ color: '#777' }}>© {new Date().getFullYear()} MeinTransporter.at</span>
            <span style={{ color: '#444', margin: '0 0.5rem' }}>·</span>
            <span style={{ color: '#777' }}>"Übersiedlungen" Armen e.U. · Traiskirchen</span>
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <a href="/" style={{ color: '#555', textDecoration: 'none' }}>Startseite</a>
            <a href="/impressum" style={{ color: '#555', textDecoration: 'none' }}>Impressum</a>
            <a href="/datenschutz" style={{ color: '#555', textDecoration: 'none' }}>Datenschutz</a>
          </div>
        </div>
      </footer>

      {/* Mobile sticky CTA */}
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, display: 'flex', zIndex: 200, boxShadow: '0 -4px 20px rgba(0,0,0,0.2)', maxWidth: '100vw' }}>
        <a href={`tel:${PHONE}`} style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', backgroundColor: '#CC0000', color: 'white', padding: '1rem', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
          <IconPhone size={18} />
          Anrufen
        </a>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', backgroundColor: '#25D366', color: 'white', padding: '1rem', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
          <IconWhatsApp size={18} />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
