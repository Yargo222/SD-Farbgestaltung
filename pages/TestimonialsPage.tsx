
import React from 'react';
import { StarIcon } from '../constants';

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
    return (
        <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
                <StarIcon 
                    key={i} 
                    className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
                />
            ))}
        </div>
    );
};

const TestimonialCard: React.FC<{ name: string; location: string; text: string; rating: number; }> = ({ name, location, text, rating }) => {
    return (
        <div className="bg-[var(--surface-base)] p-8 rounded-[var(--r-md)] shadow-z1 h-full flex flex-col">
            <StarRating rating={rating} />
            <blockquote className="mt-4 text-[var(--color-text-muted)] flex-grow">
                <p>"{text}"</p>
            </blockquote>
            <footer className="mt-6">
                <p className="font-semibold text-[var(--color-text)]">{name}</p>
                <p className="text-sm text-[var(--color-text-muted)]">{location}</p>
            </footer>
        </div>
    );
};


const TestimonialsPage: React.FC = () => {
    const placeholderTestimonials = [
        {
            name: "M. Muster",
            location: "Zürich",
            rating: 5,
            text: "Platzhalter-Text: Wir waren äusserst zufrieden mit der professionellen und sauberen Arbeit. Das Ergebnis hat unsere Erwartungen übertroffen. Sehr empfehlenswert!"
        },
        {
            name: "E. Beispiel",
            location: "Rapperswil-Jona",
            rating: 5,
            text: "Platzhalter-Text: Sandro Doswald und sein Team haben unsere Fassade neu gestaltet. Von der Beratung bis zur Umsetzung verlief alles termingerecht und unkompliziert. Top-Qualität!"
        },
        {
            name: "A. Platzhalter",
            location: "Luzern",
            rating: 5,
            text: "Platzhalter-Text: Eine tolle Erfahrung. Die dekorativen Techniken wurden mit viel Liebe zum Detail umgesetzt. Unser Wohnzimmer ist jetzt ein echter Hingucker."
        }
    ];

    return (
        <section className="py-16 md:py-24 bg-[var(--surface-muted)]">
            <div className="container mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
                 <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-text)]">Kunden teilen Ihre Erfahrungen</h1>
                    <p className="mt-4 text-lg text-[var(--color-text-muted)] max-w-3xl mx-auto">
                       Echte Stimmen folgen in Kürze. Bis dahin sehen Sie hier einige Beispiel-Bewertungen.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {placeholderTestimonials.map((testimonial, index) => (
                        <TestimonialCard key={index} {...testimonial} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialsPage;
