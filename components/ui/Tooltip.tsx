
import React, { ReactNode, useState } from 'react';

interface TooltipProps {
    children: ReactNode;
    text: string;
    className?: string;
}

export const Tooltip = ({ children, text, className = '' }: TooltipProps) => {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <div 
            className="relative flex items-center"
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}
        >
            {children}
            {isVisible && (
                <div className={`absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-max max-w-xs p-2 bg-secondary text-white text-xs rounded-md shadow-lg z-10 transition-opacity ${className}`}>
                    {text}
                </div>
            )}
        </div>
    );
};
