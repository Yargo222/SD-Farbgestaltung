import React, { useState, useEffect } from 'react';

// Placeholder data for projects
const projects = [
    {
        id: 1,
        title: "Moderne Wohnraumgestaltung",
        description: "Helle Farben und klare Linien schaffen eine einladende Atmosphäre in diesem Zürcher Wohnzimmer.",
        imageUrl: "https://picsum.photos/seed/project-livingroom/800/600",
    },
    {
        id: 2,
        title: "Fassadensanierung",
        description: "Ein neuer Anstrich mit witterungsbeständiger Farbe schützt dieses Gebäude in Rapperswil nachhaltig.",
        imageUrl: "https://picsum.photos/seed/project-facade/800/600",
    },
    {
        id: 3,
        title: "Dekorative Spachteltechnik",
        description: "Eine Akzentwand mit einzigartiger Spachteltechnik als Blickfang in einem Luzerner Büro.",
        imageUrl: "https://picsum.photos/seed/project-spachtel/800/600",
    },
    {
        id: 4,
        title: "Treppenhaus Neuanstrich",
        description: "Ein strapazierfähiger und heller Anstrich wertet dieses Treppenhaus auf und macht es freundlicher.",
        imageUrl: "https://picsum.photos/seed/project-staircase/800/600",
    },
    {
        id: 5,
        title: "Holzwerk Lackierung",
        description: "Präzise Lackierarbeiten an Fenstern und Türen für ein gepflegtes Gesamtbild.",
        imageUrl: "https://picsum.photos/seed/project-woodwork/800/600",
    },
    {
        id: 6,
        title: "Tapezierarbeiten im Schlafzimmer",
        description: "Eine hochwertige Mustertapete verleiht diesem Schlafzimmer eine elegante und persönliche Note.",
        imageUrl: "https://picsum.photos/seed/project-wallpaper/800/600",
    },
];

const ProjectsPage: React.FC = () => {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setSelectedImage(null);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    return (
        <>
            <section className="py-16 md:py-24 bg-[var(--surface-muted)]">
                <div className="container mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-text)]">Meine Projekte</h1>
                        <p className="mt-4 text-lg text-[var(--color-text-muted)] max-w-3xl mx-auto">
                            Ein Einblick in meine Arbeit. Jedes Projekt wird mit höchster Sorgfalt, Präzision und Leidenschaft für das Handwerk umgesetzt.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project) => (
                            <div 
                                key={project.id} 
                                className="group bg-[var(--surface-base)] rounded-[var(--r-md)] shadow-z1 hover:shadow-z2 transition-all duration-[var(--t-base)] ease-[var(--ease)] overflow-hidden hover:-translate-y-1 cursor-pointer"
                                onClick={() => setSelectedImage(project.imageUrl)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => e.key === 'Enter' && setSelectedImage(project.imageUrl)}
                            >
                                <img src={project.imageUrl} alt={project.title} className="w-full h-56 object-cover" />
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold text-[var(--color-text)]">{project.title}</h3>
                                    <p className="mt-2 text-sm text-[var(--color-text-muted)]">{project.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Image Modal */}
            {selectedImage && (
                <div 
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 backdrop-blur-sm"
                    onClick={() => setSelectedImage(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Vergrösserte Bildansicht"
                >
                    <div className="relative p-4">
                        <button 
                            onClick={() => setSelectedImage(null)}
                            className="absolute -top-2 -right-2 md:top-2 md:right-2 z-10 w-10 h-10 bg-white rounded-full text-black flex items-center justify-center text-2xl font-bold hover:bg-gray-200"
                            aria-label="Schliessen"
                        >
                            &times;
                        </button>
                        <img 
                            src={selectedImage} 
                            alt="Vergrösserte Ansicht eines Projekts" 
                            className="max-w-[90vw] max-h-[90vh] rounded-lg shadow-2xl"
                            onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking on the image
                        />
                    </div>
                </div>
            )}
        </>
    );
};

export default ProjectsPage;