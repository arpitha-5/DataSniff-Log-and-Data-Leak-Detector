export enum Severity {
    Info = 'Info',
    Low = 'Low',
    Medium = 'Medium',
    High = 'High',
    Critical = 'Critical',
}

export enum DetectionType {
    Regex = 'Regex',
    Entropy = 'Entropy',
    Pattern = 'Pattern',
}

export interface Finding {
    id: string;
    type: DetectionType;
    severity: Severity;
    description: string;
    data: string;
    lineNumber: number;
    logLine: string;
    timestamp: number;
    status: 'active' | 'false_positive';
}