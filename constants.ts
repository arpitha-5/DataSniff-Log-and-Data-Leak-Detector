
import { DetectionType, Severity } from './types';

interface RegexPattern {
    name: string;
    regex: RegExp;
    severity: Severity;
}

export const REGEX_PATTERNS: RegexPattern[] = [
    { name: 'Email Address', regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, severity: Severity.Low },
    { name: 'Credit Card Number', regex: /\b(?:\d[ -]*?){13,16}\b/g, severity: Severity.Critical },
    { name: 'US Social Security Number', regex: /\b\d{3}-\d{2}-\d{4}\b/g, severity: Severity.Critical },
    { name: 'Phone Number', regex: /\b(?:\+?1[ -]?)?\(?\d{3}\)?[ -]?\d{3}[ -]?\d{4}\b/g, severity: Severity.Low },
    { name: 'AWS Access Key ID', regex: /AKIA[0-9A-Z]{16}/g, severity: Severity.High },
    { name: 'AWS Secret Access Key', regex: /[0-9a-zA-Z\/+]{40}/g, severity: Severity.Critical }, // Note: High potential for false positives
    { name: 'Generic API Key', regex: /[a-zA-Z0-9_-]{20,60}/g, severity: Severity.Medium },
    { name: 'Private Key', regex: /-----BEGIN (RSA|EC|OPENSSH) PRIVATE KEY-----/g, severity: Severity.Critical },
    { name: 'JWT Token', regex: /[a-zA-Z0-9\-_]+\.[a-zA-Z0-9\-_]+\.[a-zA-Z0-9\-_]+/g, severity: Severity.High },
    { name: 'Slack Webhook URL', regex: /https:\/\/hooks\.slack\.com\/services\/T[a-zA-Z0-9_]+\/B[a-zA-Z0-9_]+\/[a-zA-Z0-9_]+/g, severity: Severity.High },
    { name: 'IPv4 Address', regex: /\b(?:[0-9]{1,3}\.){3}[0-9]{1,3}\b/g, severity: Severity.Info },
    { name: 'UUID', regex: /[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/g, severity: Severity.Info },
];

interface KeywordPattern {
    name: string;
    keywords: string[];
    severity: Severity;
}

export const KEYWORD_PATTERNS: KeywordPattern[] = [
    { name: 'Password Keyword', keywords: ['password', 'passwd', 'secret', 'token', 'api_key', 'apikey'], severity: Severity.High },
];

export const ENTROPY_THRESHOLD = 4.5;