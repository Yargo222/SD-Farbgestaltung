
import React from 'react';

const AboutPage: React.FC = () => {
    return (
        <section className="py-16 md:py-24 bg-[var(--surface-base)]">
            <div className="container mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    <div>
                         <img 
                            src="https://picsum.photos/seed/sandro-doswald/800/900" 
                            alt="Porträt von Sandro Doswald, Inhaber von SD Farbgestaltung" 
                            className="rounded-[var(--r-lg)] shadow-z1 w-full h-auto object-cover aspect-[4/5]"
                        />
                    </div>
                    <div className="prose prose-lg max-w-none text-[var(--color-text-muted)] prose-headings:text-[var(--color-text)] prose-strong:text-[var(--color-text)]">
                        <h1>Über mich</h1>
                        <p className="lead">
                           Mein Name ist Sandro Doswald. Seit meiner Ausbildung zum Maler EFZ im Jahr 2018 habe ich meine Leidenschaft für präzises Handwerk und kreative Gestaltung stetig weiterentwickelt.
                        </p>
                        <p>
                           Nach meiner Weiterbildung zum Baustellenleiter/Vorarbeiter im Jahr 2023 reifte der Entschluss, meinen eigenen Weg zu gehen. Im August 2024 gründete ich SD Farbgestaltung-Doswald mit einem klaren Anspruch: mehr als nur Farbe an die Wand zu bringen.
                        </p>
                         <blockquote>
                            <p>Mein Ziel ist es, Kundinnen und Kunden zu begeistern, für jedes Projekt die beste Lösung zu finden und dieses persönlich mit höchster Sorgfalt umzusetzen.</p>
                        </blockquote>
                        <p>
                           Dafür setze ich konsequent auf hochwertige Schweizer Produkte und Materialien. Sie sind die Grundlage für langlebige und ästhetisch überzeugende Resultate. Die Abwechslung in meinem Beruf und die Möglichkeit, individuelle Ergebnisse zu schaffen, treiben mich jeden Tag an.
                        </p>
                        <p>
                           Ich freue mich darauf, Ihr Projekt gemeinsam mit Ihnen umzusetzen.
                        </p>
                        <p className="mt-8 not-prose">
                           <span className="block font-semibold text-[var(--color-text)]">Sandro Doswald</span>
                           <span className="block text-sm">Inhaber von SD Farbgestaltung-Doswald</span>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutPage;
