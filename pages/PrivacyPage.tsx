
import React from 'react';

const PrivacyPage: React.FC = () => {
    return (
        <section className="py-16 md:py-24 bg-[var(--surface-base)]">
            <div className="container mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
                <div className="prose lg:prose-lg max-w-4xl mx-auto text-[var(--color-text-muted)] prose-headings:text-[var(--color-text)] prose-strong:text-[var(--color-text)]">
                    <h1>Datenschutzerklärung</h1>
                    <p className="lead">Stand 1. Januar 2025</p>
                    
                    <h2>1. Allgemeines</h2>
                    <p>
                        Der Schutz Ihrer persönlichen Daten ist uns ein besonderes Anliegen. Wir verarbeiten Ihre Daten daher ausschließlich auf Grundlage der gesetzlichen Bestimmungen (insbesondere des schweizerischen Datenschutzgesetzes, DSG). In diesen Datenschutzinformationen informieren wir Sie über die wichtigsten Aspekte der Datenverarbeitung im Rahmen unserer Website.
                    </p>

                    <h2>2. Kontakt mit uns</h2>
                    <p>
                        Wenn Sie per Formular auf der Website oder per E-Mail Kontakt mit uns aufnehmen, werden Ihre angegebenen Daten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
                    </p>
                    
                    <h2>3. Cookies</h2>
                    <p>
                        Unsere Website verwendet sogenannte Cookies. Dabei handelt es sich um kleine Textdateien, die mit Hilfe des Browsers auf Ihrem Endgerät abgelegt werden. Sie richten keinen Schaden an. Wir nutzen Cookies dazu, unser Angebot nutzerfreundlich zu gestalten. Einige Cookies bleiben auf Ihrem Endgerät gespeichert, bis Sie diese löschen. Sie ermöglichen es uns, Ihren Browser beim nächsten Besuch wiederzuerkennen. Wenn Sie dies nicht wünschen, so können Sie Ihren Browser so einrichten, dass er Sie über das Setzen von Cookies informiert und Sie dies nur im Einzelfall erlauben.
                    </p>

                    <h2>4. Ihre Rechte</h2>
                    <p>
                        Ihnen stehen grundsätzlich die Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerruf und Widerspruch zu. Wenn Sie glauben, dass die Verarbeitung Ihrer Daten gegen das Datenschutzrecht verstößt oder Ihre datenschutzrechtlichen Ansprüche sonst in einer Weise verletzt worden sind, können Sie sich bei der Aufsichtsbehörde beschweren. In der Schweiz ist dies der Eidgenössische Datenschutz- und Öffentlichkeitsbeauftragte (EDÖB).
                    </p>
                    
                    <h2>5. Kontaktdaten</h2>
                    <p>
                        SD Farbgestaltung Doswald<br/>
                        Blumenaustrasse 34, 8645 Jona<br/>
                        E-Mail: info@farbgestaltung-doswald.ch<br/>
                        Telefon: 076 212 26 96
                    </p>
                     <p><i>Bitte beachten Sie: Dies ist ein Platzhaltertext. Eine professionelle Datenschutzerklärung sollte von einem Rechtsexperten erstellt oder geprüft werden.</i></p>
                </div>
            </div>
        </section>
    );
};

export default PrivacyPage;
