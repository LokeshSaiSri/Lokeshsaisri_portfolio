import React from 'react';

const RegistrationMark = ({ className }: { className?: string }) => (
    <svg width="20" height="20" viewBox="0 0 20 20" className={`absolute text-cobalt/40 ${className}`}>
        <path d="M0 10H20M10 0V20" stroke="currentColor" strokeWidth="1" />
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1" fill="none" />
    </svg>
);

export default RegistrationMark;
