
import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { navLinks, Logo } from '../constants';
import Button from './Button';

const MenuIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-16 6h16" />
    </svg>
);

const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const Header: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`sticky top-0 z-50 transition-shadow duration-300 ${isScrolled ? 'shadow-z1 bg-[var(--surface-base)]/80 backdrop-blur-sm' : 'bg-[var(--surface-base)]'}`}>
            <div className="w-full pl-2 pr-2 sm:pl-4 sm:pr-4 lg:pl-6 lg:pr-6">
                <div className="grid grid-cols-3 items-center h-20 max-w-[1400px] mx-auto">
                    {/* Logo und Titel - mehr nach links */}
                    <div className="flex items-center justify-start -ml-2 sm:-ml-4 lg:-ml-6">
                        <Link to="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
                            <Logo className="h-8 w-auto" />
                            <div className="font-semibold text-lg text-[var(--color-text)]">
                                <span className="text-[var(--color-primary)]">Farbgestaltung</span> Doswald
                            </div>
                        </Link>
                    </div>
                    
                    {/* Navigation - zentriert */}
                    <nav className="hidden lg:flex items-center justify-center relative z-50">
                        <div className="flex items-center space-x-6">
                            {navLinks.map((link) => (
                                <NavLink 
                                    key={link.path} 
                                    to={link.path}
                                    onClick={(e) => {
                                        console.log('Clicked on:', link.name, 'Path:', link.path);
                                    }}
                                    className={({ isActive }) => 
                                        `text-sm font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer relative z-10 ${
                                            isActive 
                                                ? 'text-[var(--color-primary)] underline underline-offset-4' 
                                                : 'text-[var(--color-text-muted)] hover:text-[var(--color-primary)]'
                                        }`
                                    }
                                >
                                    {link.name}
                                </NavLink>
                            ))}
                        </div>
                    </nav>

                    {/* Button - mehr nach rechts */}
                    <div className="hidden lg:flex justify-end -mr-2 sm:-mr-4 lg:-mr-6">
                        <Button as="link" to="/kontakt" variant="primary" size="medium">Offerte anfragen</Button>
                    </div>

                    <div className="lg:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="p-2 rounded-md text-[var(--color-text)] hover:text-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-primary-subtle)]">
                            {isOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="lg:hidden absolute top-20 left-0 w-full bg-[var(--surface-base)] shadow-lg z-40">
                    <div className="px-5 pt-2 pb-8 space-y-1">
                        {navLinks.map((link) => (
                            <NavLink 
                                key={link.path} 
                                to={link.path} 
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }) => 
                                    `block px-3 py-3 rounded-md text-base font-medium transition-colors duration-200 ${
                                        isActive 
                                            ? 'text-[var(--color-primary)] bg-[var(--color-primary-subtle)] underline underline-offset-4' 
                                            : 'text-[var(--color-text-muted)] hover:text-[var(--color-primary)] hover:bg-[var(--color-primary-subtle)]'
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}
                        <div className="pt-4">
                           <Button as="link" to="/kontakt" variant="primary" size="large" fullWidth onClick={() => setIsOpen(false)}>Offerte anfragen</Button>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
