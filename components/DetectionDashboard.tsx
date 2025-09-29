import React from 'react';
import { Finding, Severity, DetectionType } from '../types';
import SummaryStats from './SummaryStats';
import FindingsChart from './FindingsChart';
import FindingCard from './FindingCard';
import AiSummary from './AiSummary';
import FilterControls from './FilterControls';

interface DetectionDashboardProps {
    allFindings: Finding[];
    filteredFindings: Finding[];
    onAiSummarize: () => void;
    isAiLoading: boolean;
    aiSummary: string;
    onDeleteFinding: (id: string) => void;
    onUpdateFindingStatus: (id: string, status: 'active' | 'false_positive') => void;
    filters: {
        searchTerm: string;
        severityFilter: Severity | 'all';
        typeFilter: DetectionType | 'all';
    };
    setFilters: {
        setSearchTerm: (term: string) => void;
        setSeverityFilter: (severity: Severity | 'all') => void;
        setTypeFilter: (type: DetectionType | 'all') => void;
    };
}

const DetectionDashboard: React.FC<DetectionDashboardProps> = ({ 
    allFindings, 
    filteredFindings, 
    onAiSummarize, 
    isAiLoading, 
    aiSummary,
    onDeleteFinding,
    onUpdateFindingStatus,
    filters,
    setFilters
}) => {
    if (allFindings.length === 0) {
        return (
            <div className="mt-8 text-center text-neutral-500 py-16 animate-fade-in">
                <p className="text-lg">No findings detected yet.</p>
                <p>Paste some logs and run a scan to get started.</p>
            </div>
        );
    }
    
    const panelClassName = "bg-neutral-800/20 backdrop-blur-sm border border-neutral-700/60 rounded-xl p-6 shadow-2xl shadow-black/20";

    return (
        <div className="mt-8 space-y-6 animate-fade-in-slow">
            {/* Stats and Chart Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className={`lg:col-span-1 ${panelClassName}`}>
                     <h2 className="text-xl font-bold text-neutral-100 mb-4">Threat Overview</h2>
                    <SummaryStats findings={allFindings} />
                </div>
                <div className={`lg:col-span-2 ${panelClassName}`}>
                    <h2 className="text-xl font-bold text-neutral-100 mb-4">Findings by Severity</h2>
                    <FindingsChart findings={allFindings} />
                </div>
            </div>

            {/* AI Summary Section */}
             <AiSummary 
                onAiSummarize={onAiSummarize} 
                isAiLoading={isAiLoading} 
                aiSummary={aiSummary} 
                panelClassName={panelClassName}
                hasFindings={filteredFindings.length > 0}
            />

            {/* Findings List Section */}
            <div className={panelClassName}>
                <h2 className="text-xl font-bold text-neutral-100 mb-4">Managed Findings ({allFindings.length})</h2>
                <FilterControls filters={filters} setFilters={setFilters} />
                <div className="mt-6 space-y-4">
                    {filteredFindings.length > 0 ? (
                        filteredFindings.map(finding => (
                            <FindingCard 
                                key={finding.id} 
                                finding={finding} 
                                onDelete={onDeleteFinding}
                                onUpdateStatus={onUpdateFindingStatus}
                            />
                        ))
                    ) : (
                        <p className="text-center text-neutral-500 py-8">No findings match the current filters.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DetectionDashboard;