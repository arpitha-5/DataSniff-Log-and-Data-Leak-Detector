import React from 'react';
import { Finding, Severity } from '../types';

const SummaryStats: React.FC<{ findings: Finding[] }> = ({ findings }) => {
    const totalFindings = findings.length;
    const activeFindings = findings.filter(f => f.status === 'active');
    const criticalCount = activeFindings.filter(f => f.severity === Severity.Critical).length;
    const highCount = activeFindings.filter(f => f.severity === Severity.High).length;
    const falsePositiveCount = findings.filter(f => f.status === 'false_positive').length;

    const stats = [
        { label: 'Total Findings', value: totalFindings, color: 'text-cyan-glow' },
        { label: 'Critical', value: criticalCount, color: 'text-red-glow' },
        { label: 'High', value: highCount, color: 'text-orange-400' },
        { label: 'False Positives', value: falsePositiveCount, color: 'text-neutral-500' },
    ];

    return (
        <div className="space-y-4">
            {stats.map((stat, index) => (
                <div key={stat.label} className={`flex justify-between items-center ${index < stats.length - 1 ? 'border-b border-neutral-700/50 pb-2' : ''}`}>
                    <span className="text-neutral-300 font-semibold">{stat.label}</span>
                    <span className={`text-3xl font-bold font-mono ${stat.color}`}>
                        {stat.value}
                    </span>
                </div>
            ))}
        </div>
    );
};

export default SummaryStats;