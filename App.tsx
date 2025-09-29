import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Finding, Severity, DetectionType } from './types';
import { runDetection } from './services/detectionService';
import { summarizeFindingsWithGemini } from './services/geminiService';

import Header from './components/Header';
import LogInputArea from './components/LogInputArea';
import DetectionDashboard from './components/DetectionDashboard';
import Spinner from './components/Spinner';

const App: React.FC = () => {
    const [logs, setLogs] = useState<string>('');
    const [allFindings, setAllFindings] = useState<Finding[]>(() => {
        try {
            const savedFindings = localStorage.getItem('dataSniffFindings');
            return savedFindings ? JSON.parse(savedFindings) : [];
        } catch (error) {
            console.error("Failed to parse findings from localStorage", error);
            return [];
        }
    });
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
    const [aiSummary, setAiSummary] = useState<string>('');
    const [error, setError] = useState<string | null>(null);

    // Filter states
    const [searchTerm, setSearchTerm] = useState('');
    const [severityFilter, setSeverityFilter] = useState<Severity | 'all'>('all');
    const [typeFilter, setTypeFilter] = useState<DetectionType | 'all'>('all');

    useEffect(() => {
        try {
            localStorage.setItem('dataSniffFindings', JSON.stringify(allFindings));
        } catch (error) {
            console.error("Failed to save findings to localStorage", error);
            setError("Could not save findings. Your browser's storage might be full.");
        }
    }, [allFindings]);

    const handleDetection = useCallback(async () => {
        if (!logs.trim()) {
            setError('Log input is empty.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setAiSummary('');

        try {
            await new Promise(resolve => setTimeout(resolve, 500));
            const detectedFindings = runDetection(logs);
            setAllFindings(prevFindings => [...detectedFindings, ...prevFindings]);
            setLogs(''); // Clear log input after scan
        } catch (err) {
            setError('An error occurred during detection.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [logs]);

    const filteredFindings = useMemo(() => {
        return allFindings.filter(finding => {
            const matchesSearch = searchTerm.toLowerCase() === '' ||
                finding.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                finding.data.toLowerCase().includes(searchTerm.toLowerCase()) ||
                finding.logLine.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesSeverity = severityFilter === 'all' || finding.severity === severityFilter;
            const matchesType = typeFilter === 'all' || finding.type === typeFilter;

            return matchesSearch && matchesSeverity && matchesType;
        });
    }, [allFindings, searchTerm, severityFilter, typeFilter]);
    
    const handleAiSummary = useCallback(async () => {
        if (filteredFindings.length === 0) {
            setError('No findings available to summarize.');
            return;
        }
        setIsAiLoading(true);
        setError(null);
        setAiSummary('');
        try {
            const summary = await summarizeFindingsWithGemini(filteredFindings);
            setAiSummary(summary);
        } catch (err) {
            const error = err as Error;
            setError(`AI summary failed: ${error.message}`);
            console.error(err);
        } finally {
            setIsAiLoading(false);
        }
    }, [filteredFindings]);

    const handleDeleteFinding = (id: string) => {
        setAllFindings(prev => prev.filter(f => f.id !== id));
    };

    const handleUpdateFindingStatus = (id: string, status: 'active' | 'false_positive') => {
        setAllFindings(prev => prev.map(f => f.id === id ? { ...f, status } : f));
    };

    return (
        <div className="min-h-screen bg-transparent font-sans p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                <Header />
                <main className="mt-8">
                    <div className="animate-fade-in">
                        <LogInputArea
                            logs={logs}
                            setLogs={setLogs}
                            onDetect={handleDetection}
                            isLoading={isLoading}
                        />
                    </div>

                    {error && (
                        <div className="mt-4 bg-red-900/50 border border-red-glow text-red-300 px-4 py-3 rounded-lg animate-fade-in">
                            <strong>Error:</strong> {error}
                        </div>
                    )}
                    
                    <DetectionDashboard 
                        allFindings={allFindings}
                        filteredFindings={filteredFindings}
                        onAiSummarize={handleAiSummary}
                        isAiLoading={isAiLoading}
                        aiSummary={aiSummary}
                        onDeleteFinding={handleDeleteFinding}
                        onUpdateFindingStatus={handleUpdateFindingStatus}
                        filters={{ searchTerm, severityFilter, typeFilter }}
                        setFilters={{ setSearchTerm, setSeverityFilter, setTypeFilter }}
                    />
                </main>
            </div>
        </div>
    );
};

export default App;