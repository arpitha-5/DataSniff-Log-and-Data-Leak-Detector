import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="border-b border-neutral-700/50 pb-4 animate-fade-in">
            <div className="flex items-center space-x-4">
                 <div className="p-2 bg-cyan-900/50 rounded-lg border border-cyan-glow/30">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-8 w-8 text-cyan-glow"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.5}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 16l-1.886-1.886a4.5 4.5 0 116.364-6.364L16 12l-1.886 1.886a4.5 4.5 0 11-6.364 6.364M9 12l6-6" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                </div>
                <div>
                    <h1 className="text-3xl sm:text-4xl font-black text-neutral-100 tracking-tight">
                        Data<span className="text-cyan-glow">Sniff</span>
                    </h1>
                    <p className="text-sm text-neutral-400 font-medium">Log & Data Leak Detector</p>
                </div>
            </div>
        </header>
    );
};

export default Header;