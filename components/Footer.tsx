
import React from 'react';
import { Link } from 'react-router-dom';
import { navLinks, footerLinks, socialLinks, PhoneIcon, MailIcon, Logo } from '../constants';

const Footer: React.FC = () => {
    return (
        <footer className="bg-[var(--surface-muted)] text-[var(--color-text-muted)]">
            <div className="container mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-12">
                    {/* Brand and Contact */}
                    <div className="md:col-span-3 lg:col-span-1">
                        <Link to="/" className="flex items-center gap-3">
                            <Logo className="h-10 w-auto" />
                            <span className="font-semibold text-xl text-[var(--color-text)]">
                               <span className="text-[var(--color-primary)]">Farbgestaltung</span> Doswald
                            </span>
                        </Link>
                        <p className="mt-4 text-sm max-w-xs">Präzise Malerarbeiten, dekorative Techniken und individuelle Lösungen – schweizweit.</p>
                        <div className="mt-6 space-y-3">
                            <a href="tel:+41762122696" className="flex items-center gap-3 hover:text-[var(--color-primary)] transition-colors">
                                <PhoneIcon className="w-5 h-5" />
                                <span className="text-sm">+41 76 212 26 96</span>
                            </a>
                            <a href="mailto:info@farbgestaltung-doswald.ch" className="flex items-center gap-3 hover:text-[var(--color-primary)] transition-colors">
                                <MailIcon className="w-5 h-5" />
                                <span className="text-sm">info@farbgestaltung-doswald.ch</span>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-base text-[var(--color-text)] tracking-wider">Schnelllinks</h3>
                        <ul className="mt-4 space-y-3">
                            {navLinks.map((link) => (
                                <li key={link.path}>
                                    <Link to={link.path} className="text-sm hover:text-[var(--color-primary)] transition-colors">{link.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal Links */}
                    <div>
                         <h3 className="font-semibold text-base text-[var(--color-text)] tracking-wider">Rechtliches</h3>
                        <ul className="mt-4 space-y-3">
                             {footerLinks.map((link) => (
                                <li key={link.path}>
                                    <Link to={link.path} className="text-sm hover:text-[var(--color-primary)] transition-colors">{link.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    
                     {/* Social Links */}
                    <div>
                         <h3 className="font-semibold text-base text-[var(--color-text)] tracking-wider">Folgen Sie uns</h3>
                         <div className="flex mt-4 space-x-4">
                            {socialLinks.map(({ Icon, href, name }) => (
                                <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} className="p-2 rounded-full bg-[var(--color-border)] text-[var(--color-text-muted)] hover:bg-[var(--color-primary)] hover:text-white transition-colors">
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                         </div>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-[var(--color-border)] text-center text-xs">
                    <p>&copy; {new Date().getFullYear()} SD Farbgestaltung Doswald. Alle Rechte vorbehalten.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
