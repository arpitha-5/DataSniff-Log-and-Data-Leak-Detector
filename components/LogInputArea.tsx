import React, { useRef } from 'react';

interface LogInputAreaProps {
    logs: string;
    setLogs: (logs: string) => void;
    onDetect: () => void;
    isLoading: boolean;
}

const LogInputArea: React.FC<LogInputAreaProps> = ({ logs, setLogs, onDetect, isLoading }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                setLogs(e.target?.result as string);
            };
            reader.readAsText(file);
        }
    };

    const triggerFileUpload = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="bg-neutral-800/20 backdrop-blur-sm border border-neutral-700/60 rounded-xl p-4 sm:p-6 shadow-2xl shadow-black/20">
            <label htmlFor="log-input" className="block text-lg font-semibold text-neutral-100 mb-3">
                Paste Logs or Upload File
            </label>
            <textarea
                id="log-input"
                className="w-full h-64 p-3 bg-black/30 border border-neutral-700 rounded-lg font-mono text-sm text-neutral-300 focus:ring-2 focus:ring-cyan-glow focus:border-cyan-glow transition-all duration-300 placeholder:text-neutral-600"
                placeholder={`[2023-10-27 10:00:00] INFO: User 'admin' logged in from 192.168.1.100\n[2023-10-27 10:01:15] WARN: API Key leak detected: SK-Abc123...`}
                value={logs}
                onChange={(e) => setLogs(e.target.value)}
                spellCheck="false"
            />
            <div className="mt-4 flex flex-col sm:flex-row items-center gap-4">
                <button
                    onClick={onDetect}
                    disabled={isLoading}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 bg-cyan-glow text-black font-bold rounded-lg hover:bg-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-cyan-glow/20 hover:shadow-cyan-glow/40 transform hover:scale-105"
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Scanning...
                        </>
                    ) : (
                        'Run Detection'
                    )}
                </button>
                 <button
                    onClick={triggerFileUpload}
                    className="w-full sm:w-auto px-6 py-2.5 bg-transparent border-2 border-neutral-600 text-neutral-300 font-semibold rounded-lg hover:bg-neutral-700 hover:border-neutral-700 transition-colors duration-300"
                >
                    Upload Log File
                </button>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept=".log,.txt,text/plain"
                />
            </div>
        </div>
    );
};

export default LogInputArea;