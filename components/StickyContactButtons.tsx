
import React from 'react';
import { PhoneIcon, WhatsAppIcon } from '../constants';

const StickyContactButtons: React.FC = () => {
    return (
        <div className="fixed bottom-5 right-5 z-40 flex flex-col space-y-3">
            <a 
                href="https://wa.me/41762122696"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp schreiben"
                className="flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 transition-transform transform hover:scale-110"
            >
                <WhatsAppIcon className="w-8 h-8" />
            </a>
            <a 
                href="tel:+41762122696"
                aria-label="Direkt anrufen"
                className="flex items-center justify-center w-14 h-14 bg-[var(--color-primary)] text-white rounded-full shadow-lg hover:bg-[var(--color-primary-hover)] transition-transform transform hover:scale-110"
            >
                <PhoneIcon className="w-7 h-7" />
            </a>
        </div>
    );
};

export default StickyContactButtons;
