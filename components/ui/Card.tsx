import React, { ReactNode } from 'react';

interface CardProps {
    children: ReactNode;
    className?: string;
}

export const Card = ({ children, className = '' }: CardProps) => {
    return (
        <div className={`bg-surface rounded-lg shadow-lg border border-border backdrop-blur-sm ${className}`}>
            {children}
        </div>
    );
};