import React from 'react';

const BlueprintLine = ({ direction = "horizontal", className = "" }: { direction?: "horizontal" | "vertical", className?: string }) => {
    return (
        <div className={`absolute bg-cobalt/20 ${direction === "horizontal" ? "h-px w-full" : "w-px h-full"} ${className}`} />
    );
};

export default BlueprintLine;
