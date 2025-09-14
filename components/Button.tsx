
import React from 'react';
import { Link, LinkProps } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'tertiary';
type ButtonSize = 'small' | 'medium' | 'large';

type BaseProps = {
    children: React.ReactNode;
    variant?: ButtonVariant;
    size?: ButtonSize;
    fullWidth?: boolean;
    className?: string;
};

type ButtonAsButton = BaseProps & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    as?: 'button';
};

type ButtonAsLink = BaseProps & Omit<LinkProps, keyof BaseProps> & {
    as: 'link';
};

type ButtonAsAnchor = BaseProps & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    as: 'a';
};

type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

const Button: React.FC<ButtonProps> = ({ 
    children, 
    variant = 'primary', 
    size = 'medium',
    fullWidth = false,
    className = '',
    ...props 
}) => {
    const baseClasses = "inline-flex items-center justify-center font-semibold uppercase tracking-wider rounded-[var(--r-pill)] transition-all duration-[var(--t-base)] ease-[var(--ease)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-primary-subtle)] focus:ring-opacity-75";

    const variantClasses = {
        primary: 'bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)] active:bg-[var(--color-primary-pressed)] shadow-z1 hover:shadow-z2 hover:-translate-y-0.5',
        secondary: 'bg-transparent text-[var(--color-text)] border border-[var(--color-border)] hover:bg-[var(--color-primary-subtle)] hover:border-[var(--color-primary)] active:border-[var(--color-primary)]',
        tertiary: 'bg-transparent text-[var(--color-primary)] hover:underline hover:underline-offset-4',
    };

    const sizeClasses = {
        small: 'h-9 px-4 text-xs',
        medium: 'h-11 px-5 text-sm',
        large: 'h-12 px-6 text-sm',
    };

    const fullWidthClass = fullWidth ? 'w-full' : '';

    const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidthClass} ${className}`;

    if (props.as === 'link') {
        const { as, ...linkProps } = props;
        return <Link className={combinedClasses} {...linkProps}>{children}</Link>;
    }

    if (props.as === 'a') {
        const { as, ...anchorProps } = props;
        return <a className={combinedClasses} {...anchorProps}>{children}</a>;
    }

    const { as, ...buttonProps } = props;
    return <button className={combinedClasses} {...buttonProps}>{children}</button>;
};

export default Button;
