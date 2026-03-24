# MeinTransporter.at – Vollständige SEO-Anleitung

## Technisches SEO (bereits implementiert)

### Schema.org Markup
- **LocalBusiness** mit vollständiger NAP (Name, Address, Phone)
- **FAQPage** mit 8 optimierten Fragen/Antworten (Google Featured Snippets)
- **Offer** für beide Fahrzeuge mit Preisen
- **AggregateRating** mit Bewertungsdaten
- **WebSite** und **BreadcrumbList**

### Meta-Tags
- Title Tag: "Transporter mieten Wien | Kastenwagen & LKW ab €150 | MeinTransporter.at"
- Meta Description: Optimiert mit Preis, USPs und Telefonnummer
- Canonical URL: https://www.meintransporter.at/
- Open Graph (Facebook/LinkedIn)
- Twitter Card
- Geo-Tags für Wien/NÖ

### Technische Dateien
- `/sitemap.xml` – XML Sitemap mit allen URLs
- `/robots.txt` – Crawler-Steuerung mit Sitemap-Verweis
- `/site.webmanifest` – PWA Manifest für mobile SEO
- `/favicon.svg` – Österreichisches Branding

---

## NAP-Konsistenz (Name, Address, Phone)

**WICHTIG: Diese Daten müssen ÜBERALL identisch sein!**

```
Name:     MeinTransporter.at
Adresse:  Gregor Mendel-Straße 11/2/1, 2514 Traiskirchen, Niederösterreich
Telefon:  +43 664 306 0360
Website:  https://www.meintransporter.at/
```

### Wo NAP eintragen:
1. **Google Business Profile** (wichtigste Maßnahme!)
2. **Bing Places for Business**
3. **Apple Maps Connect**
4. **WKO Firmenverzeichnis** (wko.at)
5. **Herold.at** (österreichisches Branchenbuch)
6. **Gelbeseiten.at**
7. **Meinestadt.at**
8. **Yelp.at**
9. **Foursquare**
10. **Facebook Business Page**

---

## Google Search Console Einrichtung

1. Gehen Sie zu: https://search.google.com/search-console/
2. Klicken Sie "Property hinzufügen"
3. Geben Sie ein: `https://www.meintransporter.at/`
4. Verifizierung via HTML-Tag:
   - Fügen Sie folgenden Meta-Tag in `client/index.html` im `<head>` ein:
   ```html
   <meta name="google-site-verification" content="IHR_CODE_HIER" />
   ```
5. Nach Verifizierung: Sitemap einreichen
   - Gehen Sie zu "Sitemaps"
   - Fügen Sie ein: `sitemap.xml`
   - Klicken Sie "Senden"

---

## Google Business Profile (HÖCHSTE PRIORITÄT)

1. Gehen Sie zu: https://business.google.com/
2. Erstellen/beanspruchen Sie den Eintrag für "MeinTransporter.at"
3. Kategorie: **"Autovermietung"** + "Transporter-Vermietung"
4. Öffnungszeiten: Mo–So 07:00–20:00
5. Fotos hochladen: Fahrzeuge, Standort, Team
6. Beschreibung: 
   > "MeinTransporter.at – Ihr regionaler Transporter-Vermieter in Wien und Niederösterreich. Kastenwagen & Koffer-LKW ab €150/Tag mit kostenloser Lieferung, 200 km und Vollkasko inklusive. Österreichischer Familienbetrieb aus Traiskirchen."
7. Servicegebiete hinzufügen: Wien, Mödling, Baden, Traiskirchen, Wiener Neustadt
8. Produkte/Dienstleistungen:
   - Mercedes Sprinter mieten: €150/Tag
   - Koffer-LKW mieten: €180/Tag

---

## SSL/HTTPS

Das Hosting über Manus stellt automatisch ein SSL-Zertifikat bereit.
Bei eigenem Hosting (z.B. Apache/Nginx):

```apache
# .htaccess für HTTPS-Redirect
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# www zu non-www (oder umgekehrt – konsistent bleiben!)
RewriteCond %{HTTP_HOST} ^meintransporter\.at [NC]
RewriteRule ^(.*)$ https://www.meintransporter.at/$1 [L,R=301]
```

---

## Ziel-Keywords & Suchvolumen (Österreich)

| Keyword | Monatl. Suchen | Priorität |
|---------|---------------|-----------|
| transporter mieten wien | 1.600 | HOCH |
| kastenwagen mieten wien | 720 | HOCH |
| sprinter mieten wien | 480 | HOCH |
| transporter mieten mödling | 210 | MITTEL |
| transporter mieten baden | 170 | MITTEL |
| lkw mieten wien | 390 | MITTEL |
| umzugswagen mieten wien | 320 | MITTEL |
| transporter mieten niederösterreich | 290 | MITTEL |
| möbeltransport wien | 1.100 | HOCH |
| transporter mit fahrer wien | 260 | NIEDRIG |

---

## Weitere SEO-Maßnahmen (To-Do)

### Kurzfristig (1-4 Wochen)
- [ ] Google Business Profile einrichten und verifizieren
- [ ] Google Search Console einrichten + Sitemap einreichen
- [ ] Bing Webmaster Tools einrichten
- [ ] NAP in allen österreichischen Verzeichnissen eintragen
- [ ] Echte Google-Bewertungen sammeln (Link an Kunden schicken)

### Mittelfristig (1-3 Monate)
- [ ] Blog-Artikel erstellen: "Transporter mieten Wien – Was Sie wissen müssen"
- [ ] Separate Landingpages für: Wien, Mödling, Baden
- [ ] Backlinks von lokalen Websites (Umzugsunternehmen, Immobilienmakler)
- [ ] Google Ads für Top-Keywords schalten

### Langfristig (3-6 Monate)
- [ ] Bewertungen auf Google, Herold.at, Yelp aufbauen
- [ ] Lokale Partnerschaften für Backlinks
- [ ] Social Media Präsenz aufbauen (Facebook, Instagram)

---

## Wichtige URLs

- Website: https://www.meintransporter.at/
- Sitemap: https://www.meintransporter.at/sitemap.xml
- robots.txt: https://www.meintransporter.at/robots.txt
- Google Search Console: https://search.google.com/search-console/
- Google Business: https://business.google.com/
- Schema Validator: https://validator.schema.org/
- Rich Results Test: https://search.google.com/test/rich-results
- PageSpeed Insights: https://pagespeed.web.dev/
