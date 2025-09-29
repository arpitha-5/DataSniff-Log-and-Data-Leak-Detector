import React from 'react';
import { Severity, DetectionType } from '../types';

interface FilterControlsProps {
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

const FilterControls: React.FC<FilterControlsProps> = ({ filters, setFilters }) => {
    const commonSelectClasses = "bg-neutral-800 border border-neutral-700 text-neutral-300 text-sm rounded-lg focus:ring-cyan-glow focus:border-cyan-glow block w-full p-2.5 transition-colors";
    const commonInputClasses = "bg-neutral-800 border border-neutral-700 text-neutral-300 text-sm rounded-lg focus:ring-cyan-glow focus:border-cyan-glow block w-full p-2.5 placeholder-neutral-500 transition-colors";

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-neutral-700/60 pb-4">
            {/* Search Input */}
            <div className="md:col-span-1">
                 <label htmlFor="search-findings" className="block mb-2 text-sm font-medium text-neutral-400">Search</label>
                <input
                    type="text"
                    id="search-findings"
                    placeholder="Search description, data..."
                    value={filters.searchTerm}
                    onChange={(e) => setFilters.setSearchTerm(e.target.value)}
                    className={commonInputClasses}
                />
            </div>
            {/* Severity Filter */}
            <div>
                 <label htmlFor="severity-filter" className="block mb-2 text-sm font-medium text-neutral-400">Severity</label>
                 <select 
                    id="severity-filter" 
                    value={filters.severityFilter} 
                    onChange={e => setFilters.setSeverityFilter(e.target.value as Severity | 'all')}
                    className={commonSelectClasses}
                 >
                    <option value="all">All Severities</option>
                    {Object.values(Severity).map(s => <option key={s} value={s}>{s}</option>)}
                </select>
            </div>
            {/* Type Filter */}
            <div>
                 <label htmlFor="type-filter" className="block mb-2 text-sm font-medium text-neutral-400">Detection Type</label>
                 <select 
                    id="type-filter" 
                    value={filters.typeFilter}
                    onChange={e => setFilters.setTypeFilter(e.target.value as DetectionType | 'all')}
                    className={commonSelectClasses}
                >
                    <option value="all">All Types</option>
                     {Object.values(DetectionType).map(t => <option key={t} value={t}>{t}</option>)}
                </select>
            </div>
        </div>
    );
};

export default FilterControls;
