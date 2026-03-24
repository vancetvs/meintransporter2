/**
 * MeinTransporter.at – Datenschutzerklärung (DSGVO)
 * Österreichisches Recht: DSG 2018 + DSGVO (EU 2016/679)
 * Branding: Rot/Weiß/Rot, Oswald + Source Sans 3
 */

const PHONE = "+436643060360";
const PHONE_DISPLAY = "+43 664 306 0360";

function AustrianFlag({ width = 28, height = 18 }: { width?: number; height?: number }) {
  return (
    <svg width={width} height={height} viewBox="0 0 3 2" aria-label="Österreichische Flagge">
      <rect width="3" height="2" fill="#CC0000"/>
      <rect y="0.667" width="3" height="0.667" fill="white"/>
    </svg>
  );
}

function Section({ title, children, accent = false }: { title: string; children: React.ReactNode; accent?: boolean }) {
  return (
    <section style={{ marginBottom: '2.5rem', borderLeft: `4px solid ${accent ? '#CC0000' : '#1A1A1A'}`, paddingLeft: '1.5rem' }}>
      <h2 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#1A1A1A', marginBottom: '1rem' }}>
        {title}
      </h2>
      <div style={{ color: '#444', fontSize: '0.9375rem', lineHeight: 1.75 }}>
        {children}
      </div>
    </section>
  );
}

export default function Datenschutz() {
  return (
    <div style={{ fontFamily: "'Source Sans 3', 'Helvetica Neue', Arial, sans-serif", color: '#1A1A1A', backgroundColor: '#fff', minHeight: '100vh' }}>

      {/* Header */}
      <header style={{ backgroundColor: '#1A1A1A', boxShadow: '0 2px 6px rgba(0,0,0,0.2)' }}>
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
          <a href="/" style={{ color: '#ccc', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontSize: '0.9rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            ← Zurück zur Startseite
          </a>
        </div>
      </header>
      <div style={{ height: 4, backgroundColor: '#CC0000' }} />

      <main style={{ maxWidth: 860, margin: '0 auto', padding: '4rem 1.25rem 5rem' }}>

        {/* Title */}
        <div style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', marginBottom: '1rem' }}>
            <AustrianFlag width={32} height={20} />
            <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#CC0000' }}>
              Datenschutz nach DSGVO &amp; DSG 2018
            </span>
          </div>
          <h1 style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 'clamp(2rem, 5vw, 3rem)', textTransform: 'uppercase', color: '#1A1A1A', letterSpacing: '-0.01em', marginBottom: '0.5rem' }}>
            Datenschutzerklärung
          </h1>
          <div style={{ width: 48, height: 4, backgroundColor: '#CC0000', marginBottom: '1rem' }} />
          <p style={{ color: '#666', fontSize: '0.9rem', lineHeight: 1.6 }}>
            Zuletzt aktualisiert: März 2025 · Gültig für: www.meintransporter.at
          </p>
        </div>

        <Section title="1. Verantwortlicher" accent>
          <p style={{ marginBottom: '0.75rem' }}>Verantwortlicher im Sinne der DSGVO (Art. 4 Nr. 7 DSGVO) und des österreichischen Datenschutzgesetzes (DSG 2018) ist:</p>
          <div style={{ backgroundColor: '#F5F5F5', padding: '1.25rem 1.5rem', borderLeft: '3px solid #CC0000', marginBottom: '0.75rem' }}>
            <strong>"Übersiedlungen" Armen e.U.</strong><br />
            Inhaber: Armen Papikyan<br />
            Gregor Mendel-Straße 11/2/1<br />
            A-2514 Traiskirchen, Niederösterreich<br />
            Telefon: <a href={`tel:${PHONE}`} style={{ color: '#CC0000', textDecoration: 'none' }}>{PHONE_DISPLAY}</a><br />
            E-Mail: <a href="mailto:office@meintransporter.at" style={{ color: '#CC0000', textDecoration: 'none' }}>office@meintransporter.at</a>
          </div>
        </Section>

        <Section title="2. Grundsätze der Datenverarbeitung">
          <p style={{ marginBottom: '0.75rem' }}>Wir verarbeiten personenbezogene Daten nur, soweit dies zur Bereitstellung einer funktionsfähigen Website sowie unserer Inhalte und Leistungen erforderlich ist. Eine Verarbeitung personenbezogener Daten erfolgt nur nach Einwilligung des Nutzers oder wenn die Verarbeitung durch gesetzliche Vorschriften gestattet ist.</p>
          <p>Rechtsgrundlagen der Verarbeitung sind Art. 6 DSGVO: Einwilligung (lit. a), Vertragserfüllung (lit. b), rechtliche Verpflichtung (lit. c) und berechtigtes Interesse (lit. f).</p>
        </Section>

        <Section title="3. Datenerfassung auf dieser Website">
          <p style={{ marginBottom: '0.75rem' }}><strong>Server-Logfiles:</strong> Der Hosting-Anbieter erhebt und speichert automatisch Informationen in sogenannten Server-Log-Dateien, die Ihr Browser automatisch übermittelt. Dies sind: Browsertyp und -version, verwendetes Betriebssystem, Referrer-URL, Hostname des zugreifenden Rechners, Uhrzeit der Serveranfrage und IP-Adresse. Diese Daten werden nicht mit anderen Datenquellen zusammengeführt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der technisch fehlerfreien Darstellung der Website).</p>
          <p style={{ marginBottom: '0.75rem' }}><strong>Kontaktaufnahme per Telefon oder WhatsApp:</strong> Wenn Sie uns per Telefon oder WhatsApp kontaktieren, werden Ihre Anfrage inklusive aller daraus hervorgehenden personenbezogenen Daten (Name, Anfrage, Telefonnummer) zum Zwecke der Bearbeitung Ihres Anliegens bei uns gespeichert und verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung).</p>
          <p><strong>Cookies:</strong> Diese Website verwendet keine eigenen Tracking-Cookies. Es werden ausschließlich technisch notwendige Cookies verwendet, die für den Betrieb der Website erforderlich sind.</p>
        </Section>

        <Section title="4. Hosting und technische Infrastruktur">
          <p style={{ marginBottom: '0.75rem' }}>Diese Website wird auf Servern von <strong>Manus</strong> gehostet. Der Anbieter erhebt automatisch Daten in Server-Logfiles, die Ihr Browser übermittelt. Details entnehmen Sie der Datenschutzerklärung des Hosting-Anbieters.</p>
          <p>Die Nutzung des Hostings erfolgt im Interesse einer sicheren, schnellen und effizienten Bereitstellung unseres Online-Angebots durch einen professionellen Anbieter (Art. 6 Abs. 1 lit. f DSGVO).</p>
        </Section>

        <Section title="5. Google Fonts" accent>
          <p style={{ marginBottom: '0.75rem' }}>Diese Website verwendet Google Fonts (Anbieter: Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA) zur einheitlichen Darstellung von Schriftarten. Die Fonts werden beim Aufruf der Seite direkt von Google-Servern geladen.</p>
          <p style={{ marginBottom: '0.75rem' }}>Dabei kann Google ermitteln, von welcher Website die Anfrage gesendet wurde und an welche IP-Adresse die Darstellung der Schrift übermittelt wird. Die Nutzung von Google Fonts erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer einheitlichen Darstellung).</p>
          <p>Weitere Informationen: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" style={{ color: '#CC0000' }}>policies.google.com/privacy</a></p>
        </Section>

        <Section title="6. Analyse-Tools (Umami Analytics)">
          <p style={{ marginBottom: '0.75rem' }}>Diese Website verwendet <strong>Umami Analytics</strong>, ein datenschutzfreundliches Webanalyse-Tool, das keine personenbezogenen Daten speichert und keine Cookies setzt. Es werden ausschließlich anonymisierte Nutzungsstatistiken erhoben (Seitenaufrufe, Herkunftsland, Browsertyp) ohne Rückschluss auf einzelne Personen.</p>
          <p>Umami speichert keine IP-Adressen und setzt keine Tracking-Cookies. Eine Einwilligung nach DSGVO ist daher nicht erforderlich. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.</p>
        </Section>

        <Section title="7. WhatsApp Business">
          <p style={{ marginBottom: '0.75rem' }}>Auf dieser Website ist ein Link zu WhatsApp eingebunden. Wenn Sie auf den WhatsApp-Button klicken und eine Nachricht senden, werden Ihre Daten an WhatsApp Inc. (Meta Platforms Ireland Limited, 4 Grand Canal Square, Grand Canal Harbour, Dublin 2, Irland) übermittelt.</p>
          <p>Wir nutzen WhatsApp ausschließlich zur Kommunikation mit Kunden im Rahmen der Vertragsanbahnung (Art. 6 Abs. 1 lit. b DSGVO). Weitere Informationen: <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" style={{ color: '#CC0000' }}>whatsapp.com/legal/privacy-policy</a></p>
        </Section>

        <Section title="8. Ihre Rechte als betroffene Person" accent>
          <p style={{ marginBottom: '0.75rem' }}>Sie haben gemäß DSGVO und DSG 2018 folgende Rechte gegenüber uns hinsichtlich der Sie betreffenden personenbezogenen Daten:</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.75rem', marginBottom: '1rem' }}>
            {[
              ['Auskunftsrecht', 'Art. 15 DSGVO – Sie können jederzeit Auskunft über Ihre gespeicherten Daten verlangen.'],
              ['Recht auf Berichtigung', 'Art. 16 DSGVO – Unrichtige Daten können Sie berichtigen lassen.'],
              ['Recht auf Löschung', 'Art. 17 DSGVO – Sie können die Löschung Ihrer Daten verlangen.'],
              ['Recht auf Einschränkung', 'Art. 18 DSGVO – Einschränkung der Verarbeitung unter bestimmten Voraussetzungen.'],
              ['Recht auf Datenübertragbarkeit', 'Art. 20 DSGVO – Übertragung Ihrer Daten an Sie oder Dritte.'],
              ['Widerspruchsrecht', 'Art. 21 DSGVO – Widerspruch gegen die Verarbeitung Ihrer Daten.'],
            ].map(([right, desc]) => (
              <div key={right} style={{ backgroundColor: '#F5F5F5', padding: '0.875rem 1rem' }}>
                <div style={{ fontWeight: 700, color: '#1A1A1A', fontSize: '0.875rem', marginBottom: '0.25rem' }}>{right}</div>
                <div style={{ color: '#666', fontSize: '0.8125rem', lineHeight: 1.5 }}>{desc}</div>
              </div>
            ))}
          </div>
          <p>Zur Ausübung Ihrer Rechte wenden Sie sich bitte an: <a href="mailto:office@meintransporter.at" style={{ color: '#CC0000', fontWeight: 600 }}>office@meintransporter.at</a></p>
        </Section>

        <Section title="9. Beschwerderecht bei der Aufsichtsbehörde">
          <p style={{ marginBottom: '0.75rem' }}>Sie haben das Recht, sich bei der österreichischen Datenschutzbehörde zu beschweren:</p>
          <div style={{ backgroundColor: '#F5F5F5', padding: '1.25rem 1.5rem', borderLeft: '3px solid #1A1A1A' }}>
            <strong>Österreichische Datenschutzbehörde</strong><br />
            Barichgasse 40–42<br />
            1030 Wien<br />
            Telefon: +43 1 52 152-0<br />
            E-Mail: dsb@dsb.gv.at<br />
            Website: <a href="https://www.dsb.gv.at" target="_blank" rel="noopener noreferrer" style={{ color: '#CC0000' }}>www.dsb.gv.at</a>
          </div>
        </Section>

        <Section title="10. Datensicherheit">
          <p>Diese Website nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte eine SSL/TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von "http://" auf "https://" wechselt und an dem Schloss-Symbol in Ihrer Browserzeile. Wenn die SSL/TLS-Verschlüsselung aktiviert ist, können die Daten, die Sie an uns übermitteln, nicht von Dritten mitgelesen werden.</p>
        </Section>

        <Section title="11. Aktualität und Änderung dieser Datenschutzerklärung">
          <p>Diese Datenschutzerklärung ist aktuell gültig und hat den Stand März 2025. Durch die Weiterentwicklung unserer Website und Angebote oder aufgrund geänderter gesetzlicher bzw. behördlicher Vorgaben kann es notwendig werden, diese Datenschutzerklärung zu ändern. Die jeweils aktuelle Datenschutzerklärung kann jederzeit auf der Website unter <a href="/datenschutz" style={{ color: '#CC0000' }}>www.meintransporter.at/datenschutz</a> abgerufen und ausgedruckt werden.</p>
        </Section>

        {/* Back CTA */}
        <div style={{ borderTop: '1px solid #E8E8E8', paddingTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#CC0000', color: 'white', padding: '0.875rem 2rem', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: '1rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            ← Zurück zur Startseite
          </a>
          <a href="/impressum" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#1A1A1A', color: 'white', padding: '0.875rem 2rem', textDecoration: 'none', fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: '1rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            Impressum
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
            <a href="/impressum" style={{ color: '#555', textDecoration: 'none' }}>Impressum</a>
            <a href="/datenschutz" style={{ color: '#CC0000', textDecoration: 'none', fontWeight: 600 }}>Datenschutz</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
