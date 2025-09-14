import React from 'react';
import { CheckmarkIcon } from '../constants';

const ServiceItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <li className="flex items-start gap-3">
        <CheckmarkIcon className="w-6 h-6 text-[var(--color-primary)] flex-shrink-0 mt-1" />
        <span>{children}</span>
    </li>
);


const ServicesPage: React.FC = () => {
    return (
        <div className="py-16 md:py-24 bg-[var(--surface-base)]">
            <div className="container mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-text)]">Dienstleistungen</h1>
                    <p className="mt-4 text-lg text-[var(--color-text-muted)] max-w-3xl mx-auto">
                        Mit Leidenschaft für Qualität und Stolz zum Handwerk – wir begleiten Sie vom ersten Gedanken bis zum fertigen Ergebnis und gestalten Oberflächen, die inspirieren.
                    </p>
                </div>

                <div className="space-y-20">
                    {/* Sanierung & Schadensbehebung */}
                    <section className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="order-2 md:order-1">
                            <h2 className="text-3xl font-bold text-[var(--color-text)]">Sanierung & Schadensbehebung</h2>
                            <p className="mt-4 text-[var(--color-text-muted)]">
                                Ob Wasserschaden, Schimmelbefall oder Risse im Verputz – wir analysieren die Ursache und beheben den Schaden fachgerecht. Unser Ziel ist die Wiederherstellung einer einwandfreien, gesunden und langlebigen Bausubstanz.
                            </p>
                            <ul className="mt-6 space-y-4 text-[var(--color-text-muted)]">
                                <ServiceItem>Fachgerechte Behebung von Wasser- und Schimmelschäden.</ServiceItem>
                                <ServiceItem>Professionelle Riss-Sanierungen an Wänden und Fassaden.</ServiceItem>
                                <ServiceItem>Sorgfältige Untergrundvorbereitung als Basis für perfekte Ergebnisse.</ServiceItem>
                                <ServiceItem>Wiederherstellung von Oberflächen nach höchsten Qualitätsstandards.</ServiceItem>
                            </ul>
                        </div>
                        <div className="order-1 md:order-2">
                             <img src="https://picsum.photos/seed/service-restoration/800/600" alt="Detailaufnahme einer Wand, die saniert wird" className="rounded-[var(--r-lg)] shadow-z1 w-full h-auto object-cover"/>
                        </div>
                    </section>

                    {/* Farbberatung & Gestaltung */}
                    <section className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                             <img src="https://picsum.photos/seed/service-color-consulting/800/600" alt="Farbpaletten und Pinsel für die Farbberatung" className="rounded-[var(--r-lg)] shadow-z1 w-full h-auto object-cover"/>
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold text-[var(--color-text)]">Farbberatung & Gestaltung</h2>
                            <p className="mt-4 text-[var(--color-text-muted)]">
                                Farbe ist mehr als nur ein Anstrich – sie schafft Atmosphäre und beeinflusst unser Wohlbefinden. Wir entwickeln gemeinsam mit Ihnen ein stimmiges Farb- und Materialkonzept, das perfekt auf Ihre Wünsche, den Raum und die Architektur abgestimmt ist.
                            </p>
                            <ul className="mt-6 space-y-4 text-[var(--color-text-muted)]">
                               <ServiceItem>Individuelle Farbkonzepte für private und gewerbliche Räume.</ServiceItem>
                               <ServiceItem>Beratung unter Berücksichtigung von Lichtverhältnissen und Mobiliar.</ServiceItem>
                               <ServiceItem>Erstellung von Bemusterungen zur besseren Visualisierung.</ServiceItem>
                               <ServiceItem>Anwendung von dekorativen Techniken für einzigartige Akzente.</ServiceItem>
                            </ul>
                        </div>
                    </section>

                    {/* Gestaltung & Werterhalt */}
                    <section className="grid md:grid-cols-2 gap-12 items-center">
                         <div className="order-2 md:order-1">
                            <h2 className="text-3xl font-bold text-[var(--color-text)]">Gestaltung & Werterhalt</h2>
                            <p className="mt-4 text-[var(--color-text-muted)]">
                                Ein hochwertiger Anstrich schützt Ihre Immobilie und steigert ihren Wert. Wir führen sämtliche Malerarbeiten im Innen- und Aussenbereich mit grösster Präzision aus – von der einzelnen Wand bis zur kompletten Fassade.
                            </p>
                            <ul className="mt-6 space-y-4 text-[var(--color-text-muted)]">
                                <ServiceItem>Hochwertige Anstriche für Wände, Decken, Türen und Fenster.</ServiceItem>
                                <ServiceItem>Langlebige Fassadenanstriche als Schutz vor Witterungseinflüssen.</ServiceItem>
                                <ServiceItem>Verwendung von Schweizer Qualitätsprodukten für beste Resultate.</ServiceItem>
                                <ServiceItem>Saubere, termingerechte und zuverlässige Ausführung.</ServiceItem>
                            </ul>
                        </div>
                        <div className="order-1 md:order-2">
                            <img src="https://picsum.photos/seed/service-value-preservation/800/600" alt="Maler streicht eine Fassade sorgfältig mit einer Farbrolle" className="rounded-[var(--r-lg)] shadow-z1 w-full h-auto object-cover"/>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default ServicesPage;