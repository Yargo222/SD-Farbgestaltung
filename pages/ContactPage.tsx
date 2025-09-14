import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const ContactPage: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        file: null as File | null,
        agb: false,
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const target = e.target;
        if (target instanceof HTMLInputElement && target.type === 'checkbox') {
            setFormData(prev => ({ ...prev, [target.name]: target.checked }));
        } else {
            setFormData(prev => ({ ...prev, [target.name]: target.value }));
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setFormData(prev => ({ ...prev, file: e.target.files[0] }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.agb) {
            setSubmitMessage('Bitte akzeptieren Sie die AGB.');
            return;
        }
        setIsSubmitting(true);
        setSubmitMessage('Sende...');
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsSubmitting(false);
        setSubmitMessage('Vielen Dank! Ihre Anfrage wurde gesendet.');
        setFormData({
            name: '', email: '', phone: '', subject: '', message: '', file: null, agb: false,
        });
    };

    return (
        <section className="py-16 md:py-24 bg-[var(--surface-muted)]">
            <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-text)]">Kontaktieren Sie uns</h1>
                    <p className="mt-4 text-lg text-[var(--color-text-muted)] max-w-3xl mx-auto">
                        Haben Sie ein Projekt im Kopf oder wünschen eine unverbindliche Offerte? Wir freuen uns auf Ihre Nachricht.
                    </p>
                </div>

                {/* Form Section */}
                <div className="mt-16 bg-[var(--surface-base)] p-8 sm:p-12 rounded-[var(--r-lg)] shadow-z1">
                    <h2 className="text-3xl font-bold text-center text-[var(--color-text)] mb-8">Schreiben Sie uns</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid sm:grid-cols-2 gap-6">
                            <input type="text" name="name" placeholder="Name" required className="w-full p-3 border border-[var(--color-border)] rounded-[var(--r-sm)] focus:ring-2 focus:ring-[var(--color-primary-subtle)] focus:border-[var(--color-primary)]" value={formData.name} onChange={handleChange} />
                            <input type="email" name="email" placeholder="E-Mail" required className="w-full p-3 border border-[var(--color-border)] rounded-[var(--r-sm)] focus:ring-2 focus:ring-[var(--color-primary-subtle)] focus:border-[var(--color-primary)]" value={formData.email} onChange={handleChange} />
                        </div>
                        <div className="grid sm:grid-cols-2 gap-6">
                            <input type="tel" name="phone" placeholder="Telefon" className="w-full p-3 border border-[var(--color-border)] rounded-[var(--r-sm)] focus:ring-2 focus:ring-[var(--color-primary-subtle)] focus:border-[var(--color-primary)]" value={formData.phone} onChange={handleChange} />
                            <input type="text" name="subject" placeholder="Betreff" required className="w-full p-3 border border-[var(--color-border)] rounded-[var(--r-sm)] focus:ring-2 focus:ring-[var(--color-primary-subtle)] focus:border-[var(--color-primary)]" value={formData.subject} onChange={handleChange} />
                        </div>
                        <textarea name="message" placeholder="Ihre Nachricht" rows={5} required className="w-full p-3 border border-[var(--color-border)] rounded-[var(--r-sm)] focus:ring-2 focus:ring-[var(--color-primary-subtle)] focus:border-[var(--color-primary)]" value={formData.message} onChange={handleChange}></textarea>
                        <div>
                            <label className="block text-sm font-medium text-[var(--color-text-muted)]">Dateiupload (optional)</label>
                            <input type="file" name="file" onChange={handleFileChange} className="mt-1 block w-full text-sm text-[var(--color-text-muted)] file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[var(--color-primary-subtle)] file:text-[var(--color-primary)] hover:file:bg-[var(--color-primary-subtle)]/80"/>
                        </div>
                        <div className="flex items-start">
                            <input id="agb" name="agb" type="checkbox" className="h-4 w-4 mt-1 text-[var(--color-primary)] border-gray-300 rounded focus:ring-[var(--color-primary)]" checked={formData.agb} onChange={handleChange} />
                            <div className="ml-3 text-sm">
                                <label htmlFor="agb" className="font-medium text-[var(--color-text-muted)]">Ich habe die <Link to="/agb" className="text-[var(--color-primary)] hover:underline">AGB</Link> gelesen und akzeptiere sie.</label>
                            </div>
                        </div>
                        <div>
                            <Button type="submit" variant="primary" size="large" fullWidth disabled={isSubmitting}>
                                {isSubmitting ? 'Sende...' : 'Anfrage senden'}
                            </Button>
                        </div>
                        {submitMessage && <p className="text-center text-sm mt-4">{submitMessage}</p>}
                    </form>
                </div>

                {/* Contact Details Section - nur einzigartige Informationen */}
                <div className="mt-24 pt-16 border-t border-[var(--color-border)]">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-3xl mx-auto">
                        <div className="text-center">
                            <h3 className="text-xl font-bold text-[var(--color-text)] mb-4">Unsere Adressen</h3>
                             <div className="space-y-6 text-[var(--color-text-muted)]">
                                <div className="bg-[var(--surface-base)] p-6 rounded-[var(--r-md)] shadow-z1">
                                    <p className="font-semibold text-[var(--color-text)] mb-2">Anschriftsadresse</p>
                                    <address className="not-italic text-sm">
                                        SD Farbgestaltung Doswald<br />
                                        Blumenaustrasse 34<br />
                                        8645 Jona
                                    </address>
                                </div>
                                <div className="bg-[var(--surface-base)] p-6 rounded-[var(--r-md)] shadow-z1">
                                    <p className="font-semibold text-[var(--color-text)] mb-2">Lieferantenadresse</p>
                                    <address className="not-italic text-sm">
                                        Burgerrietstrasse 18<br />
                                        8730 Uznach, CH-Schweiz
                                    </address>
                                </div>
                            </div>
                        </div>

                        <div className="text-center">
                             <h3 className="text-xl font-bold text-[var(--color-text)] mb-4">Arbeitszeiten</h3>
                            <div className="bg-[var(--surface-base)] p-6 rounded-[var(--r-md)] shadow-z1">
                                <ul className="text-[var(--color-text-muted)] space-y-3 text-sm">
                                    <li className="flex justify-between">
                                        <span>Montag – Freitag:</span> 
                                        <strong className="text-[var(--color-text)]">08:00 – 18:00</strong>
                                    </li>
                                    <li className="flex justify-between">
                                        <span>Samstag:</span> 
                                        <strong className="text-[var(--color-text)]">nach Absprache</strong>
                                    </li>
                                    <li className="flex justify-between">
                                        <span>Sonntag:</span> 
                                        <strong className="text-[var(--color-text)]">geschlossen</strong>
                                    </li>
                                </ul>
                                <div className="mt-4 pt-4 border-t border-[var(--color-border)]">
                                    <p className="text-xs text-[var(--color-text-muted)]">
                                        Für Notfälle sind wir auch außerhalb der Geschäftszeiten erreichbar.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactPage;
