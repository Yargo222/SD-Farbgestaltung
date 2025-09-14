
import React from 'react';

const ImpressumPage: React.FC = () => {
    return (
        <section className="py-16 md:py-24 bg-[var(--surface-base)]">
            <div className="container mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
                <div className="prose lg:prose-lg max-w-4xl mx-auto text-[var(--color-text-muted)] prose-headings:text-[var(--color-text)] prose-strong:text-[var(--color-text)]">
                    <h1>Impressum</h1>
                    <p className="lead">Angaben gemäß den gesetzlichen Anforderungen.</p>
                    
                    <h2>Betreiber der Website</h2>
                    <p>
                        SD Farbgestaltung Doswald<br/>
                        Inhaber: Sandro Doswald<br/>
                        Blumenaustrasse 34<br/>
                        8645 Jona<br/>
                        Schweiz
                    </p>

                    <h2>Kontakt</h2>
                    <p>
                        Telefon: +41 76 212 26 96<br/>
                        E-Mail: info@farbgestaltung-doswald.ch<br/>
                        Web: www.farbgestaltung-doswald.ch
                    </p>
                    
                    <h2>Handelsregistereintrag</h2>
                    <p>
                        Dies ist ein Platzhalter. Hier würde die UID/Handelsregisternummer stehen, falls vorhanden.
                    </p>

                    <h2>Haftungsausschluss</h2>
                    <p>
                        Der Autor übernimmt keinerlei Gewähr hinsichtlich der inhaltlichen Richtigkeit, Genauigkeit, Aktualität, Zuverlässigkeit und Vollständigkeit der Informationen. Haftungsansprüche gegen den Autor wegen Schäden materieller oder immaterieller Art, welche aus dem Zugriff oder der Nutzung bzw. Nichtnutzung der veröffentlichten Informationen, durch Missbrauch der Verbindung oder durch technische Störungen entstanden sind, werden ausgeschlossen.
                    </p>
                    
                    <h2>Haftung für Links</h2>
                    <p>
                        Verweise und Links auf Webseiten Dritter liegen ausserhalb unseres Verantwortungsbereichs. Es wird jegliche Verantwortung für solche Webseiten abgelehnt. Der Zugriff und die Nutzung solcher Webseiten erfolgen auf eigene Gefahr des Nutzers oder der Nutzerin.
                    </p>

                    <h2>Urheberrechte</h2>
                    <p>
                        Die Urheber- und alle anderen Rechte an Inhalten, Bildern, Fotos oder anderen Dateien auf der Website gehören ausschliesslich der Firma SD Farbgestaltung Doswald oder den speziell genannten Rechtsinhabern. Für die Reproduktion jeglicher Elemente ist die schriftliche Zustimmung der Urheberrechtsträger im Voraus einzuholen.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default ImpressumPage;
