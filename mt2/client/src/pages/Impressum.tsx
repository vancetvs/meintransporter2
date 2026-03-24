/**
 * MeinTransporter.at – Impressum
 * Österreichisches Branding: Rot/Weiß/Rot
 * Pflichtangaben nach UGB, GewO, Medien- und E-Commerce-Gesetz
 */

const PHONE = "+436643060360";
const PHONE_DISPLAY = "+43 664 306 0360";

function IconPhone({ size = 18, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
    </svg>
  );
}

function AustrianFlag({ width = 28, height = 18 }: { width?: number; height?: number }) {
  return (
    <svg width={width} height={height} viewBox="0 0 3 2" aria-label="Österreichische Flagge">
      <rect width="3" height="2" fill="#CC0000"/>
      <rect y="0.667" width="3" height="0.667" fill="white"/>
    </svg>
  );
}

export default function Impressum() {
  return (
    <div style={{ fontFamily: "'Source Sans 3', 'Helvetica Neue', Arial, sans-serif", color: '#1A1A1A', backgroundColor: '#fff', minHeight: '100vh', overflowX: 'hidden' }}>

      {/* Header */}
      <header style={{ backgroundColor: '#1A1A1A', boxShadow: '0 2px 6px rgba(0,0,0,0.2)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 68, flexWrap: 'wrap', gap: '0.5rem', paddingTop: '0.75rem', paddingBottom: '0.75rem' }}>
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
          <a href="/" style={{ color: '#ccc', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontSize: '0.9rem', letterSpacing: '0.05em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'color 0.15s' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#CC0000')}
            onMouseLeave={e => (e.currentTarget.style.color = '#ccc')}>
            ← Zurück zur Startseite
          </a>
        </div>
      </header>

      {/* Red stripe */}
      <div style={{ height: 4, backgroundColor: '#CC0000' }} />

      {/* Content */}
      <main style={{ maxWidth: 860, margin: '0 auto', padding: '4rem 1.25rem 5rem' }}>

        {/* Page title */}
        <div style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', marginBottom: '1rem' }}>
            <AustrianFlag width={32} height={20} />
            <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#CC0000' }}>
              Rechtliche Angaben
            </span>
          </div>
          <h1 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 'clamp(2rem, 5vw, 3rem)', textTransform: 'uppercase', color: '#1A1A1A', letterSpacing: '-0.01em', marginBottom: '0.5rem' }}>
            Impressum
          </h1>
          <div style={{ width: 48, height: 4, backgroundColor: '#CC0000' }} />
          <p style={{ color: '#666', fontSize: '0.9rem', marginTop: '0.875rem', lineHeight: 1.6 }}>
            Angaben nach dem Unternehmensgesetzbuch (UGB), Gewerbeordnung (GewO) sowie dem Medien- und E-Commerce-Gesetz
          </p>
        </div>

        {/* Unternehmensangaben */}
        <section style={{ marginBottom: '2.5rem', backgroundColor: '#F5F5F5', padding: '2rem', borderLeft: '4px solid #CC0000' }}>
          <h2 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#1A1A1A', marginBottom: '1.25rem' }}>
            Unternehmensangaben
          </h2>
          <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9375rem', minWidth: 280 }}>
            <tbody>
              {[
                ['Unternehmensname', '"Übersiedlungen" Armen e.U.'],
                ['Inhaber', 'Armen Papikyan'],
                ['Adresse', 'Gregor Mendel-Straße 11/2/1\nA-2514 Traiskirchen, Niederösterreich'],
                ['Telefon', PHONE_DISPLAY],
                ['E-Mail', 'office@meintransporter.at'],
                ['Website', 'www.meintransporter.at'],
              ].map(([label, value]) => (
                <tr key={label} style={{ borderBottom: '1px solid #E8E8E8' }}>
                  <td style={{ padding: '0.75rem 1rem 0.75rem 0', fontWeight: 600, color: '#555', fontSize: '0.875rem', width: '35%', verticalAlign: 'top', wordBreak: 'break-word' }}>{label}</td>
                  <td style={{ padding: '0.75rem 0', color: '#1A1A1A', whiteSpace: 'pre-line', lineHeight: 1.5 }}>
                    {label === 'Telefon' ? (
                      <a href={`tel:${PHONE}`} style={{ color: '#CC0000', textDecoration: 'none', fontWeight: 600 }}>{value}</a>
                    ) : label === 'E-Mail' ? (
                      <a href={`mailto:${value}`} style={{ color: '#CC0000', textDecoration: 'none' }}>{value}</a>
                    ) : label === 'Website' ? (
                      <a href="https://www.meintransporter.at/" style={{ color: '#CC0000', textDecoration: 'none' }}>{value}</a>
                    ) : value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </section>

        {/* Registerangaben */}
        <section style={{ marginBottom: '2.5rem', backgroundColor: '#F5F5F5', padding: '2rem', borderLeft: '4px solid #1A1A1A' }}>
          <h2 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#1A1A1A', marginBottom: '1.25rem' }}>
            Registerangaben
          </h2>
          <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9375rem', minWidth: 280 }}>
            <tbody>
              {[
                ['Firmenbuchnummer', 'FN 533960 k'],
                ['Registergericht', 'Landesgericht Wiener Neustadt'],
                ['Aufsichtsbehörde', 'Bezirkshauptmannschaft Baden'],
                ['Kammer / Berufsverband', 'Wirtschaftskammer Österreich (WKO)'],
                ['Berufsbezeichnung', 'Umzugstransporte'],
                ['Verleihungsstaat', 'Österreich'],
                ['Anwendbare Rechtsvorschriften', 'Gewerbeordnung (GewO)'],
              ].map(([label, value]) => (
                <tr key={label} style={{ borderBottom: '1px solid #E8E8E8' }}>
                  <td style={{ padding: '0.75rem 1rem 0.75rem 0', fontWeight: 600, color: '#555', fontSize: '0.875rem', width: '40%', verticalAlign: 'top', wordBreak: 'break-word' }}>{label}</td>
                  <td style={{ padding: '0.75rem 0', color: '#1A1A1A', lineHeight: 1.5 }}>
                    {label === 'Anwendbare Rechtsvorschriften' ? (
                      <>{value} – <a href="https://www.ris.bka.gv.at" target="_blank" rel="noopener noreferrer" style={{ color: '#CC0000', textDecoration: 'none' }}>www.ris.bka.gv.at</a></>
                    ) : value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </section>

        {/* Disclaimer */}
        <section style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#1A1A1A', marginBottom: '1.25rem', borderBottom: '2px solid #E8E8E8', paddingBottom: '0.75rem' }}>
            Disclaimer / Haftungsausschluss
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <h3 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#CC0000', marginBottom: '0.625rem' }}>
                Haftung für Inhalte
              </h3>
              <p style={{ color: '#555', fontSize: '0.9rem', lineHeight: 1.75 }}>
                Die Inhalte dieser Website werden mit größtmöglicher Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der bereitgestellten Inhalte wird jedoch keine Gewähr übernommen; Schadenersatzansprüche aufgrund der Nutzung sind grundsätzlich ausgeschlossen. Die Nutzung der Inhalte der Website erfolgt auf eigene Gefahr des Nutzers. Namentlich gekennzeichnete Beiträge geben ausschließlich die Meinung des jeweiligen Autors wieder. Mit der reinen Nutzung der Website des Anbieters kommt keinerlei Vertragsverhältnis zustande. Alle Angebote sind freibleibend und unverbindlich.
              </p>
            </div>

            <div>
              <h3 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#CC0000', marginBottom: '0.625rem' }}>
                Externe Links
              </h3>
              <p style={{ color: '#555', fontSize: '0.9rem', lineHeight: 1.75 }}>
                Diese Website enthält Verknüpfungen zu Websites Dritter ("externe Links"). Für die Inhalte dieser Websites wird keine Verantwortung übernommen, zumal es sich hierbei nicht um von uns bereitgestellte Inhalte handelt. Diese Websites unterliegen nicht unserer Haftung, sondern jener der jeweiligen Betreiber. Bei der erstmaligen Verknüpfung der externen Links wurden die Inhalte der fremden Websites daraufhin überprüft, ob etwaige Rechtsverstöße bestehen. Zu diesem Zeitpunkt waren keine Rechtsverstöße ersichtlich. Wir haben keinerlei Einfluss auf die aktuelle und zukünftige Gestaltung und auf die Inhalte der verknüpften Websites Dritter. Eine ständige Kontrolle der externen Links ist uns ohne konkrete Hinweise auf Rechtsverstöße auch nicht zumutbar. Bei Kenntnis von Rechtsverstößen werden jedoch derartige externe Links unverzüglich gelöscht.
              </p>
            </div>

            <div>
              <h3 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#CC0000', marginBottom: '0.625rem' }}>
                Urheberrecht
              </h3>
              <p style={{ color: '#555', fontSize: '0.9rem', lineHeight: 1.75 }}>
                Die auf dieser Website veröffentlichten Inhalte (Bilder, Grafiken, Tondokumente, Texte usw.) unterliegen dem österreichischen Urheber- und Leistungsschutzrecht. Alle Marken- und Warenzeichen unterliegen dem jeweils gültigen Kennzeichenrecht. Jede vom österreichischen Urheber- und Leistungsschutzrecht nicht als freie Werknutzung zugelassene Verwertung dieser Inhalte bedarf unserer vorherigen schriftlichen Zustimmung. Dies gilt insbesondere für Vervielfältigung, Bearbeitung, Änderung, Übersetzung, Einspeicherung, Verarbeitung bzw. Wiedergabe von Inhalten in Datenbanken oder anderen elektronischen Medien und Systemen. Inhalte und Rechte Dritter sind dabei als solche gekennzeichnet. Die unerlaubte Vervielfältigung oder Weitergabe einzelner Inhalte oder kompletter Seiten ist nicht gestattet und strafbar.
              </p>
            </div>
          </div>
        </section>

        {/* ODR */}
        <section style={{ backgroundColor: '#FFF8F8', border: '1px solid #FFCCCC', padding: '1.5rem 2rem', marginBottom: '2.5rem', borderLeft: '4px solid #CC0000' }}>
          <h2 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#1A1A1A', marginBottom: '0.75rem' }}>
            Online-Streitbeilegung (ODR)
          </h2>
          <p style={{ color: '#555', fontSize: '0.9rem', lineHeight: 1.75, marginBottom: '0.5rem' }}>
            Hinweis auf die Online-Streitbeilegungsstelle nach Art. 14 ODR-Verordnung: Wenn Sie Verbraucher sind, haben Sie die Möglichkeit, Beschwerden an die Online-Streitbeilegungsplattform der EU zu richten:{' '}
            <a href="https://ec.europa.eu/odr" target="_blank" rel="noopener noreferrer" style={{ color: '#CC0000', textDecoration: 'none', fontWeight: 600 }}>ec.europa.eu/odr</a>
          </p>
          <p style={{ color: '#555', fontSize: '0.9rem', lineHeight: 1.75 }}>
            Darüber hinaus können Sie Ihre Beschwerde auch bei uns unter folgender E-Mail-Adresse einbringen:{' '}
            <a href="mailto:office@meintransporter.at" style={{ color: '#CC0000', textDecoration: 'none', fontWeight: 600 }}>office@meintransporter.at</a>
          </p>
        </section>

        {/* Back CTA */}
        <div style={{ borderTop: '1px solid #E8E8E8', paddingTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="/" className="btn-red" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#CC0000', color: 'white', padding: '0.875rem 2rem', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: '1rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            ← Zurück zur Startseite
          </a>
          <a href={`tel:${PHONE}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#1A1A1A', color: 'white', padding: '0.875rem 2rem', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: '1rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            <IconPhone size={18} />
            {PHONE_DISPLAY}
          </a>
        </div>
      </main>

      {/* Footer */}
      <footer style={{ backgroundColor: '#0D0D0D', color: '#555', padding: '1.5rem 1.25rem', borderTop: '3px solid #CC0000' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', fontSize: '0.8125rem' }}>
          <div>
            <span style={{ color: '#777' }}>© {new Date().getFullYear()} MeinTransporter.at</span>
            <span style={{ color: '#444', margin: '0 0.5rem' }}>·</span>
            <span style={{ color: '#777' }}>"Übersiedlungen" Armen e.U. · Traiskirchen</span>
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="/" style={{ color: '#555', textDecoration: 'none' }}>Startseite</a>
            <a href="/impressum" style={{ color: '#CC0000', textDecoration: 'none', fontWeight: 600 }}>Impressum</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
