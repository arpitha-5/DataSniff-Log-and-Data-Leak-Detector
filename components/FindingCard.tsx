import React, { useState } from 'react';
import { Finding, Severity } from '../types';

const severityConfig = {
    [Severity.Info]: {
        glowColor: 'bg-blue-500',
        textColor: 'text-blue-300',
        borderColor: 'border-blue-500/50',
    },
    [Severity.Low]: {
        glowColor: 'bg-green-glow',
        textColor: 'text-green-300',
        borderColor: 'border-green-glow/50',
    },
    [Severity.Medium]: {
        glowColor: 'bg-amber-glow',
        textColor: 'text-amber-300',
        borderColor: 'border-amber-glow/50',
    },
    [Severity.High]: {
        glowColor: 'bg-orange-500',
        textColor: 'text-orange-300',
        borderColor: 'border-orange-500/50',
    },
    [Severity.Critical]: {
        glowColor: 'bg-red-glow',
        textColor: 'text-red-300',
        borderColor: 'border-red-glow/50',
    },
};

const redactData = (data: string): string => {
    if (!data || data.length < 5) return '****';
    if (data.includes('@')) {
        const parts = data.split('@');
        return `${parts[0][0]}***@${parts[1]}`;
    }
    return `${data.substring(0, 3)}****${data.substring(data.length - 3)}`;
};

interface FindingCardProps {
    finding: Finding;
    onDelete: (id: string) => void;
    onUpdateStatus: (id: string, status: 'active' | 'false_positive') => void;
}

const FindingCard: React.FC<FindingCardProps> = ({ finding, onDelete, onUpdateStatus }) => {
    const [isRedacted, setIsRedacted] = useState(true);
    const config = severityConfig[finding.severity];

    const isFalsePositive = finding.status === 'false_positive';

    const highlightMatch = (line: string, match: string) => {
        const parts = line.split(match);
        return (
            <span>
                {parts.map((part, i) => (
                    <React.Fragment key={i}>
                        {part}
                        {i < parts.length - 1 && (
                             <span className="bg-amber-glow/20 text-amber-glow px-1 rounded mx-0.5">{match}</span>
                        )}
                    </React.Fragment>
                ))}
            </span>
        );
    };

    return (
        <div className={`relative bg-neutral-900/60 border border-neutral-700/50 rounded-lg overflow-hidden transition-all duration-300 hover:border-neutral-600/80 hover:shadow-2xl hover:shadow-black/30 ${isFalsePositive ? 'opacity-50 hover:opacity-100' : ''}`}>
            <div className={`absolute left-0 top-0 h-full w-1.5 ${isFalsePositive ? 'bg-neutral-500' : config.glowColor}`}></div>
            <div className="pl-6 pr-4 py-4">
                <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-2">
                    <div>
                        <p className="text-lg font-semibold text-neutral-100 pr-4">{finding.description}</p>
                        <p className="text-xs text-neutral-500 mt-1">{new Date(finding.timestamp).toLocaleString()}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                        {isFalsePositive && <span className="text-xs font-bold px-3 py-1 rounded-full bg-neutral-600 text-neutral-300">FALSE POSITIVE</span>}
                        <div className={`text-xs font-bold px-3 py-1 rounded-full ${isFalsePositive ? 'bg-neutral-700' : config.glowColor} text-black`}>
                            {finding.severity.toUpperCase()}
                        </div>
                    </div>
                </div>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-4 text-sm">
                     <div className="flex flex-col">
                        <p className="text-neutral-500 font-medium text-xs uppercase tracking-wider">Detection Type</p>
                        <p className="text-neutral-200 font-semibold">{finding.type}</p>
                    </div>
                    <div className="flex flex-col">
                        <p className="text-neutral-500 font-medium text-xs uppercase tracking-wider">Line Number</p>
                        <p className="text-neutral-200 font-semibold">{finding.lineNumber}</p>
                    </div>
                    <div className="flex flex-col">
                        <p className="text-neutral-500 font-medium text-xs uppercase tracking-wider">Sensitive Data</p>
                        <div className="flex items-center gap-2 mt-1">
                            <p className="font-mono bg-neutral-800 px-2 py-1 rounded text-neutral-300 text-xs">
                                {isRedacted ? redactData(finding.data) : finding.data}
                            </p>
                             <button onClick={() => setIsRedacted(!isRedacted)} title={isRedacted ? "Show Data" : "Hide Data"} className="text-neutral-400 hover:text-cyan-glow">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                  {isRedacted ? <><path d="M10 12a2 2 0 100-4 2 2 0 000 4z" /><path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.022 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" /></> : <><path fillRule="evenodd" d="M13.477 14.89A6 6 0 015.11 6.524l8.367 8.367zm-4.24-4.24a2 2 0 10-2.828-2.828l2.828 2.828z" clipRule="evenodd" /><path d="M10 18a8 8 0 100-16 8 8 0 000 16z" /></>}
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                 <div className="absolute top-4 right-4 flex items-center gap-2">
                    <button 
                        onClick={() => onUpdateStatus(finding.id, isFalsePositive ? 'active' : 'false_positive')} 
                        title={isFalsePositive ? "Mark as Active" : "Mark as False Positive"} 
                        className="text-neutral-400 hover:text-amber-glow transition-colors"
                    >
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6H8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
                        </svg>
                    </button>
                    <button onClick={() => onDelete(finding.id)} title="Delete Finding" className="text-neutral-400 hover:text-red-glow transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </div>
            </div>
            <div className="bg-black/40 p-4 pl-6 font-mono text-xs text-neutral-400 overflow-x-auto">
                <code className="whitespace-pre-wrap">{highlightMatch(finding.logLine, finding.data)}</code>
            </div>
        </div>
    );
};

export default FindingCard;