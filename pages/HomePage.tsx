import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import { CheckmarkIcon } from '../constants';

const services = [
    {
        title: "Malerarbeiten innen",
        description: "Wohnräume, Büros; saubere, langlebige Gestaltung mit persönlicher Note.",
        imageUrl: "https://picsum.photos/seed/living-room-paint/600/400",
        link: "/leistungen"
    },
    {
        title: "Malerarbeiten aussen",
        description: "Fassaden & Aussenflächen; Ästhetik & Witterungsschutz.",
        imageUrl: "https://picsum.photos/seed/facade-painting/600/400",
        link: "/leistungen"
    },
    {
        title: "Dekorative Techniken",
        description: "Lasuren, Stuckaturen, Tapezierarbeiten; kreative Oberflächen & stilvolle Akzente.",
        imageUrl: "https://picsum.photos/seed/wall-texture/600/400",
        link: "/leistungen"
    }
];

const quickInfos = [
    "Inhaber-geführt seit 2024",
    "Schweizer Qualitätsmaterial",
    "Termingerechte Ausführung"
];

const HomePage: React.FC = () => {
    return (
        <>
            {/* Hero Section */}
            <section 
                className="relative bg-cover bg-center text-white h-[85vh] min-h-[600px]"
                style={{ backgroundImage: 'url(https://picsum.photos/seed/painter-hero/1920/1080)' }}
                aria-label="Hochwertige Malerarbeit an einer strukturierten Wand"
            >
                <div className="absolute inset-0 bg-slate-900/70" aria-hidden="true"></div>
                
                <div className="relative container mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8 h-full">
                    <div className="flex flex-col items-center justify-center text-center h-full">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-tight">
                            Mehr als nur Farbe – wir gestalten <br className="hidden md:block" /> langlebig und persönlich.
                        </h1>
                        <p className="mt-6 text-lg text-gray-200 max-w-2xl mx-auto">
                            Präzise Malerarbeiten innen & aussen, dekorative Techniken und individuelle Lösungen – schweizweit.
                        </p>
                        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                            <Button as="link" to="/kontakt" variant="primary" size="large">Offerte anfragen</Button>
                            <Button 
                                as="a" 
                                href="https://wa.me/41762122696" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                variant="secondary" 
                                size="large"
                                className="bg-transparent border-white/80 text-white hover:bg-white/10"
                            >
                                WhatsApp schreiben
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Infos Bar */}
            <section className="bg-[var(--surface-base)] py-12">
                <div className="container mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        {quickInfos.map((info, index) => (
                            <div key={index} className="flex items-center justify-center gap-3">
                                <CheckmarkIcon className="w-6 h-6 text-[var(--color-primary)]"/>
                                <span className="font-medium text-[var(--color-text-muted)]">{info}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Teaser Section */}
            <section className="py-16 md:py-24 bg-[var(--surface-muted)]">
                <div className="container mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                         <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-text)]">Unsere Kernkompetenzen</h2>
                         <p className="mt-4 text-lg text-[var(--color-text-muted)] max-w-2xl mx-auto">Qualität und Präzision in jedem Pinselstrich. Entdecken Sie unsere Leistungen.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service) => (
                            <Link to={service.link} key={service.title} className="group block bg-[var(--surface-base)] rounded-[var(--r-md)] shadow-z1 hover:shadow-z2 transition-all duration-[var(--t-base)] ease-[var(--ease)] overflow-hidden hover:-translate-y-1">
                                <img src={service.imageUrl} alt={service.title} className="w-full h-48 object-cover" />
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold text-[var(--color-text)]">{service.title}</h3>
                                    <p className="mt-2 text-sm text-[var(--color-text-muted)]">{service.description}</p>
                                    <span className="mt-4 inline-block text-sm font-semibold text-[var(--color-primary)] group-hover:underline">
                                        Mehr erfahren &rarr;
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default HomePage;