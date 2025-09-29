import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import { Finding, Severity } from '../types';

const severityOrder = [Severity.Info, Severity.Low, Severity.Medium, Severity.High, Severity.Critical];

const severityColors: { [key in Severity]: string } = {
    [Severity.Info]: '#3b82f6', // blue-500
    [Severity.Low]: '#39FF14', // green-glow
    [Severity.Medium]: '#FFBF00', // amber-glow
    [Severity.High]: '#f97316', // orange-500
    [Severity.Critical]: '#FF0000', // red-glow
};


const FindingsChart: React.FC<{ findings: Finding[] }> = ({ findings }) => {
    const data = severityOrder.map(severity => ({
        name: severity,
        count: findings.filter(f => f.severity === severity).length,
    })).filter(item => item.count > 0); // Only show bars with data

    return (
        <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
                <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#3C3C3C" vertical={false} />
                    <XAxis dataKey="name" stroke="#D5D5D5" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis allowDecimals={false} stroke="#D5D5D5" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip
                        cursor={{ fill: 'rgba(200, 200, 200, 0.1)' }}
                        contentStyle={{
                            backgroundColor: '#1A1A1A',
                            borderColor: '#3C3C3C',
                            color: '#D5D5D5',
                            borderRadius: '0.5rem',
                        }}
                    />
                    <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                         {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={severityColors[entry.name as Severity]} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default FindingsChart;