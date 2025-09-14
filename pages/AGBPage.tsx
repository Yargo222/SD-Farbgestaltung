
import React from 'react';

const AGBPage: React.FC = () => {
    return (
        <section className="py-16 md:py-24 bg-[var(--surface-base)]">
            <div className="container mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
                <div className="prose lg:prose-lg max-w-4xl mx-auto text-[var(--color-text-muted)] prose-headings:text-[var(--color-text)] prose-strong:text-[var(--color-text)]">
                    <h1>Allgemeine Geschäftsbedingungen (AGB)</h1>
                    <p className="lead">Stand 1. Januar 2025</p>
                    
                    <p>
                        Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Verträge, Dienstleistungen und Lieferungen zwischen <strong>SD Farbgestaltung Doswald</strong> (nachfolgend „Auftragnehmer“) und ihren Kundinnen und Kunden (nachfolgend „Auftraggeber“).
                    </p>

                    <h2>Offerten und Vertragsabschluss</h2>
                    <p>
                        Offerten sind, sofern nicht anders vermerkt, freibleibend. Ein Vertrag kommt durch mündliche oder schriftliche Bestätigung des Angebots durch den Auftraggeber oder mit der tatsächlichen Aufnahme der Arbeiten durch den Auftragnehmer zustande. Die Endrechnung kann von der Offerte abweichen, wenn Leistungsänderungen oder unvorhergesehener Mehraufwand anfallen.
                    </p>

                    <h2>Ausführung</h2>
                    <p>
                        Der Auftragnehmer verpflichtet sich zur fach- und termingerechten Ausführung der Arbeiten gemäss den anerkannten Regeln des Handwerks. Es werden ausschliesslich hochwertige Materialien verwendet. Änderungen am Leistungsumfang bedürfen der vorherigen Absprache zwischen den Parteien.
                    </p>

                    <h2>Normen und Standards</h2>
                    <p>
                        Die Ausführung der Arbeiten richtet sich nach den geltenden <strong>SMGV-Richtlinien</strong> (Schweizerischer Maler- und Gipserunternehmer-Verband) und den <strong>SIA-Normen</strong>, insbesondere der Norm <strong>SIA 118/257</strong>. Soweit in der Schweiz gültig und anwendbar, werden auch relevante <strong>DIN</strong>- und <strong>SN EN</strong>-Normen berücksichtigt.
                    </p>

                    <h2>Preise und Zahlung</h2>
                    <p>
                        Alle Preise verstehen sich in Schweizer Franken (CHF) und exklusive der gesetzlichen Mehrwertsteuer, sofern nicht anders ausgewiesen. Die Zahlungsfrist beträgt <strong>10 Tage</strong> netto ab Rechnungsdatum. Bei Zahlungsverzug können Mahngebühren und Verzugszinsen geltend gemacht werden.
                    </p>

                    <h2>Eigentumsvorbehalt und Termine</h2>
                    <p>
                        Gelieferte Materialien bleiben bis zur vollständigen Bezahlung Eigentum des Auftragnehmers. Angegebene Ausführungstermine sind Richtwerte. Bei Verzögerungen durch höhere Gewalt, unvorhergesehene Ereignisse oder Witterungseinflüsse besteht kein Anspruch auf Schadenersatz; es wird eine angemessene Fristverlängerung gewährt.
                    </p>

                    <h2>Abnahme und Mängel</h2>
                    <p>
                        Der Auftraggeber ist verpflichtet, die ausgeführten Arbeiten unverzüglich nach Beendigung zu prüfen. Allfällige Mängel müssen <strong>innerhalb von 5 Werktagen</strong> nach Abnahme schriftlich gemeldet werden. Bei berechtigten Mängeln hat der Auftragnehmer das Recht zur <strong>Nachbesserung</strong>. Weitergehende Ansprüche sind ausgeschlossen.
                    </p>
                    
                    <h2>Haftung</h2>
                    <p>
                        Die Haftung des Auftragnehmers ist auf grobe Fahrlässigkeit und Vorsatz beschränkt. Jegliche Haftung für Folgeschäden, mittelbare Schäden oder entgangenen Gewinn wird ausgeschlossen. Bei übergebenen Schlüsseln und Zugang zu Liegenschaften wird höchste Sorgfaltspflicht angewendet; eine Haftung für das Handeln Dritter ohne grobe Fahrlässigkeit des Auftragnehmers ist ausgeschlossen.
                    </p>

                    <h2>Datenschutz</h2>
                    <p>
                        Die vom Auftraggeber übermittelten Daten werden vertraulich behandelt und ausschliesslich zur Abwicklung des Auftrags verwendet. Eine Weitergabe an Dritte erfolgt nicht ohne ausdrückliche Zustimmung des Auftraggebers.
                    </p>

                    <h2>Anwendbares Recht und Gerichtsstand</h2>
                    <p>
                        Es gilt ausschliesslich Schweizer Recht. <strong>Gerichtsstand ist Rapperswil-Jona.</strong>
                    </p>

                    <h2>Salvatorische Klausel</h2>
                    <p>
                        Sollten einzelne Bestimmungen dieser AGB unwirksam sein oder werden, so wird die Wirksamkeit der übrigen Bestimmungen davon nicht berührt.
                    </p>

                    <hr />

                    <h3>Kontaktangaben</h3>
                    <p>
                        SD Farbgestaltung Doswald<br />
                        Blumenaustrasse 34<br />
                        8645 Jona<br />
                        Telefon: 076 212 26 96<br />
                        E-Mail: info@farbgestaltung-doswald.ch<br />
                        Web: www.farbgestaltung-doswald.ch
                    </p>
                </div>
            </div>
        </section>
    );
};

export default AGBPage;
