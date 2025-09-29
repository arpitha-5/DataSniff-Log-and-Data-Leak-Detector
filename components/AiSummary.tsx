import React from 'react';
import Spinner from './Spinner';

interface AiSummaryProps {
    onAiSummarize: () => void;
    isAiLoading: boolean;
    aiSummary: string;
    panelClassName: string;
    hasFindings: boolean;
}

const AiSummary: React.FC<AiSummaryProps> = ({ onAiSummarize, isAiLoading, aiSummary, panelClassName, hasFindings }) => {
    // A simple markdown to HTML converter
    const renderMarkdown = (text: string) => {
        return text
            .replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold text-neutral-200 mt-4 mb-2">$1</h3>')
            .replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold text-cyan-glow mt-6 mb-3">$1</h2>')
            .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold text-cyan-glow mt-6 mb-4">$1</h1>')
            .replace(/\*\*(.*)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*)\*/g, '<em>$1</em>')
            .replace(/`([^`]+)`/g, '<code class="bg-neutral-900 text-amber-glow font-mono px-1.5 py-1 rounded text-sm">$1</code>')
            .replace(/^\s*(\d)\. (.*)/gm, '<li class="ml-5 mb-1 list-item list-decimal">$2</li>')
            .replace(/^\s*- (.*)/gm, '<li class="ml-5 mb-1 list-item list-disc">$2</li>')
            .replace(/\n/g, '<br />')
            .replace(/<br \/>(\s*<li)/g, '$1'); // Fix extra breaks before list items
    };

    return (
        <div className={panelClassName}>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                <h2 className="text-xl font-bold text-neutral-100">AI-Powered Summary & Remediation</h2>
                <button
                    onClick={onAiSummarize}
                    disabled={isAiLoading || !hasFindings}
                    className="mt-3 sm:mt-0 flex items-center justify-center gap-2 px-5 py-2.5 bg-purple-glow text-white font-bold rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-purple-glow/20 hover:shadow-purple-glow/40 transform hover:scale-105"
                >
                    {isAiLoading ? 'Generating...' : 'Analyze with Gemini'}
                </button>
            </div>
            <div className="mt-4 border-t border-neutral-700/60 pt-4 min-h-[10rem]">
                {isAiLoading && (
                    <div className="flex justify-center items-center h-full py-8">
                        <Spinner />
                    </div>
                )}
                {aiSummary && !isAiLoading && (
                    <div 
                        className="prose-styles text-neutral-300 space-y-2"
                        dangerouslySetInnerHTML={{ __html: renderMarkdown(aiSummary) }}
                    />
                )}
                {!aiSummary && !isAiLoading && (
                    <div className="flex justify-center items-center h-full text-center py-8">
                        <p className="text-neutral-500">
                           {hasFindings 
                                ? 'Click "Analyze with Gemini" to generate an AI summary of the current findings.'
                                : 'No findings to analyze. Clear filters or run a new scan.'
                           }
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AiSummary;