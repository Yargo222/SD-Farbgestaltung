import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import TestimonialsPage from './pages/TestimonialsPage';
import ContactPage from './pages/ContactPage';
import AGBPage from './pages/AGBPage';
import StickyContactButtons from './components/StickyContactButtons';
import ScrollToTop from './components/ScrollToTop';
import PrivacyPage from './pages/PrivacyPage';
import ImpressumPage from './pages/ImpressumPage';

const App: React.FC = () => {
    return (
        <HashRouter>
            <ScrollToTop />
            <div className="flex flex-col min-h-screen bg-[var(--surface-base)]">
                <Header />
                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/leistungen" element={<ServicesPage />} />
                        <Route path="/ueber-mich" element={<AboutPage />} />
                        <Route path="/projekte" element={<ProjectsPage />} />
                        <Route path="/kundenstimmen" element={<TestimonialsPage />} />
                        <Route path="/kontakt" element={<ContactPage />} />
                        <Route path="/agb" element={<AGBPage />} />
                        <Route path="/datenschutz" element={<PrivacyPage />} />
                        <Route path="/impressum" element={<ImpressumPage />} />
                    </Routes>
                </main>
                <Footer />
                <StickyContactButtons />
            </div>
        </HashRouter>
    );
};

export default App;