import { Finding, DetectionType, Severity } from '../types';
import { REGEX_PATTERNS, KEYWORD_PATTERNS, ENTROPY_THRESHOLD } from '../constants';

const calculateEntropy = (str: string): number => {
    if (!str) return 0;
    const frequency: { [key: string]: number } = {};
    for (const char of str) {
        frequency[char] = (frequency[char] || 0) + 1;
    }

    let entropy = 0;
    const len = str.length;
    for (const char in frequency) {
        const p = frequency[char] / len;
        entropy -= p * Math.log2(p);
    }
    return entropy;
};

const createFinding = (details: Omit<Finding, 'id' | 'timestamp' | 'status'>): Finding => {
    return {
        ...details,
        id: `finding-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        timestamp: Date.now(),
        status: 'active',
    };
};


export const runDetection = (logs: string): Finding[] => {
    const findings: Finding[] = [];
    const lines = logs.split('\n');
    const detected = new Set<string>();

    lines.forEach((line, index) => {
        const lineNumber = index + 1;

        // 1. Regex-based detection
        REGEX_PATTERNS.forEach(pattern => {
            const matches = line.match(pattern.regex);
            if (matches) {
                matches.forEach(match => {
                    const key = `${lineNumber}-${pattern.name}-${match}`;
                    if (!detected.has(key)) {
                        findings.push(createFinding({
                            type: DetectionType.Regex,
                            severity: pattern.severity,
                            description: `Detected ${pattern.name}`,
                            data: match,
                            lineNumber,
                            logLine: line,
                        }));
                        detected.add(key);
                    }
                });
            }
        });

        // 2. Pattern-based detection (keywords)
        KEYWORD_PATTERNS.forEach(pattern => {
            pattern.keywords.forEach(keyword => {
                const regex = new RegExp(`['"]?${keyword}['"]?\\s*[:=]\\s*['"]([^'"]+)['"]`, 'i');
                const match = line.match(regex);
                if (match && match[1]) {
                    const key = `${lineNumber}-${pattern.name}-${match[1]}`;
                    if (!detected.has(key)) {
                         findings.push(createFinding({
                            type: DetectionType.Pattern,
                            severity: pattern.severity,
                            description: `Found sensitive keyword '${keyword}'`,
                            data: match[1],
                            lineNumber,
                            logLine: line,
                        }));
                        detected.add(key);
                    }
                }
            });
        });

        // 3. Entropy-based detection
        const words = line.split(/[\s,;=:"'()\[\]{}]+/);
        words.forEach(word => {
            if (word.length >= 20 && word.length <= 60) { // Typical length for keys/tokens
                const entropy = calculateEntropy(word);
                if (entropy > ENTROPY_THRESHOLD) {
                    const key = `${lineNumber}-Entropy-${word}`;
                    // Avoid duplicating regex findings
                     if (!detected.has(key) && !findings.some(f => f.data === word)) {
                        findings.push(createFinding({
                            type: DetectionType.Entropy,
                            severity: Severity.Medium,
                            description: `High entropy string detected (entropy: ${entropy.toFixed(2)})`,
                            data: word,
                            lineNumber,
                            logLine: line,
                        }));
                        detected.add(key);
                    }
                }
            }
        });
    });

    return findings.sort((a, b) => b.timestamp - a.timestamp);
};