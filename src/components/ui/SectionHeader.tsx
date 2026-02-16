import React from 'react';

const SectionHeader = ({ number, title }: { number: string, title: string }) => (
    <div className="flex items-center gap-4 mb-12 relative z-10">
        <span className="text-ochre font-bold text-lg tracking-widest">[{number}]</span>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase break-words">{title}</h2>
        <div className="h-px bg-offblack flex-grow ml-4 opacity-20"></div>
    </div>
);

export default SectionHeader;
