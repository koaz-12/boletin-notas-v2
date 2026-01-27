/**
 * GradesGrid Component
 * Renders the interactive grade entry grid based on V1 layout
 */
import { useAppStore } from '../stores/useAppStore';
import type { Grade, Subject } from '../types';

interface GradesGridProps {
    grade: Grade;
}

export function GradesGrid({ grade }: GradesGridProps) {
    const { currentStudent, updateStudent } = useAppStore();

    if (!currentStudent) {
        return (
            <div className="flex items-center justify-center h-64 text-gray-400">
                <p>Selecciona un estudiante para calificar</p>
            </div>
        );
    }

    const isAdvanced = parseInt(grade) >= 4; // Grade 4-6 uses advanced layout

    const handleUpdate = (
        sIndex: number,
        field: string,
        value: string,
        cIndex: number = -1,
        subField: string = ''
    ) => {
        if (!currentStudent) return;

        // Deep copy of subjects
        const newSubjects = [...currentStudent.subjects];
        const subject = newSubjects[sIndex];

        if (cIndex >= 0) {
            // Update Competency
            const competency = subject.competencies[cIndex];
            if (subField) {
                // e.g. p1, rp1, final
                (competency as any)[subField] = value;
            }
        } else {
            // Update Subject Final/Recovery
            (subject as any)[field] = value;
        }

        updateStudent(currentStudent.id, { subjects: newSubjects });
    };

    return (
        <div className="overflow-x-auto h-full border border-gray-200 rounded-lg bg-white shadow-sm">
            <table className="w-full text-xs border-collapse border-separate whitespace-nowrap">
                {isAdvanced ? (
                    <AdvancedHeader />
                ) : (
                    <SimpleHeader />
                )}

                <tbody>
                    {currentStudent.subjects.map((sub, sIndex) => (
                        <tr key={`${sub.name}-${sIndex}`} className="hover:bg-gray-50">
                            {/* Subject Name - Sticky Left */}
                            <td
                                className="p-2 border-b border-r border-gray-200 font-bold sticky left-0 bg-white z-20 truncate max-w-[150px]"
                                title={sub.name}
                            >
                                {sub.name}
                            </td>

                            {isAdvanced ? (
                                <AdvancedRow
                                    subject={sub}
                                    sIndex={sIndex}
                                    onUpdate={handleUpdate}
                                />
                            ) : (
                                <SimpleRow
                                    subject={sub}
                                    sIndex={sIndex}
                                    onUpdate={handleUpdate}
                                />
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

// --- Layouts ---

// 1. Simple Layout (Grades 1-3)
const SimpleHeader = () => (
    <thead className="bg-gray-50 sticky top-0 z-10 text-[10px] text-gray-600">
        <tr>
            <th className="border-b border-r border-gray-200 p-2 text-left min-w-[150px] sticky left-0 bg-gray-50 z-20">Asignatura</th>
            <th colSpan={4} className="border-b border-r border-gray-200 p-1 bg-blue-50 text-center text-blue-800">Competencia Comunicativa (C1)</th>
            <th colSpan={4} className="border-b border-r border-gray-200 p-1 bg-green-50 text-center text-green-800">Pensamiento Lógico (C2)</th>
            <th colSpan={4} className="border-b border-r border-gray-200 p-1 bg-yellow-50 text-center text-yellow-800">Ética y Ciudadana (C3)</th>
            <th colSpan={3} className="border-b border-r border-gray-200 p-1 bg-gray-100 text-center">Finales Comp.</th>
            <th className="border-b border-r border-gray-200 p-1 bg-gray-200 text-center min-w-[40px]">C.F</th>
            <th className="border-b border-gray-200 p-1 bg-orange-100 text-center min-w-[40px]">R.F</th>
        </tr>
        <tr>
            <th className="border-b border-r border-gray-200 p-1 sticky left-0 bg-gray-50 z-20"></th>
            {/* 3 Blocks of P1-P4 */}
            {[0, 1, 2].map(i => (
                <PlatformHeaders key={i} />
            ))}
            <th className="border-b border-r border-gray-200 p-1 text-center font-normal bg-blue-100/50">C1</th>
            <th className="border-b border-r border-gray-200 p-1 text-center font-normal bg-green-100/50">C2</th>
            <th className="border-b border-r border-gray-200 p-1 text-center font-normal bg-yellow-100/50">C3</th>
            <th className="border-b border-r border-gray-200 p-1 bg-gray-100"></th>
            <th className="border-b border-gray-200 p-1 bg-orange-50"></th>
        </tr>
    </thead>
);

const PlatformHeaders = () => (
    <>
        {['P1', 'P2', 'P3', 'P4'].map(p => (
            <th key={p} className="border-b border-r border-gray-200 p-1 text-center font-normal w-10 min-w-[32px]">{p}</th>
        ))}
    </>
);

const SimpleRow = ({ subject, sIndex, onUpdate }: { subject: Subject, sIndex: number, onUpdate: any }) => (
    <>
        {/* Competencies Inputs */}
        {subject.competencies.map((comp, cIndex) => (
            ['p1', 'p2', 'p3', 'p4'].map(p => (
                <td key={`${cIndex}-${p}`} className="p-0 border-b border-r border-gray-100">
                    <input
                        type="number"
                        min="0"
                        max="100"
                        className="w-full h-8 text-center text-[10px] focus:outline-none focus:bg-blue-50 focus:ring-1 focus:ring-blue-500 transition-colors bg-transparent font-medium"
                        value={(comp as any)[p]}
                        onChange={(e) => onUpdate(sIndex, '', e.target.value, cIndex, p)}
                        tabIndex={1}
                    />
                </td>
            ))
        ))}

        {/* Competency Finals */}
        {subject.competencies.map((comp, cIndex) => (
            <td key={`final-${cIndex}`} className="p-0 border-b border-r border-gray-200 bg-gray-50/50">
                <input
                    className="w-full h-8 text-center text-[10px] font-bold bg-transparent focus:bg-white focus:outline-none"
                    value={comp.final}
                    onChange={(e) => onUpdate(sIndex, '', e.target.value, cIndex, 'final')}
                />
            </td>
        ))}

        {/* Subject Final */}
        <td className="p-0 border-b border-r border-gray-200 bg-gray-100">
            <input
                className="w-full h-8 text-center text-[11px] font-bold bg-transparent focus:bg-white focus:outline-none"
                value={subject.final}
                onChange={(e) => onUpdate(sIndex, 'final', e.target.value)}
            />
        </td>

        {/* Recovery */}
        <td className="p-0 border-b border-gray-200 bg-orange-50">
            <input
                className="w-full h-8 text-center text-[11px] font-bold text-orange-700 bg-transparent focus:bg-white focus:outline-none"
                value={subject.recovery}
                onChange={(e) => onUpdate(sIndex, 'recovery', e.target.value)}
            />
        </td>
    </>
);

// 2. Advanced Layout (Grades 4-6)
const AdvancedHeader = () => (
    <thead className="bg-gray-50 sticky top-0 z-10 text-[10px] text-gray-600">
        <tr>
            <th className="border-b border-r border-gray-200 p-2 text-left min-w-[150px] sticky left-0 bg-gray-50 z-20">Asignatura</th>
            <th colSpan={8} className="border-b border-r border-gray-200 p-1 bg-blue-50 text-center text-blue-800">Competencia Comunicativa (C1)</th>
            <th colSpan={8} className="border-b border-r border-gray-200 p-1 bg-green-50 text-center text-green-800">Pensamiento Lógico (C2)</th>
            <th colSpan={8} className="border-b border-r border-gray-200 p-1 bg-yellow-50 text-center text-yellow-800">Ética y Ciudadana (C3)</th>
            <th colSpan={3} className="border-b border-r border-gray-200 p-1 bg-gray-100 text-center">Finales</th>
            <th className="border-b border-r border-gray-200 p-1 bg-gray-200 text-center min-w-[40px]">C.F</th>
            <th className="border-b border-r border-gray-200 p-1 bg-orange-100 text-center min-w-[40px]">R.F</th>
            <th className="border-b border-gray-200 p-1 bg-purple-100 text-center min-w-[40px]">R.E</th>
        </tr>
        <tr>
            <th className="border-b border-r border-gray-200 p-1 sticky left-0 bg-gray-50 z-20"></th>
            {[0, 1, 2].map(i => (
                <AdvancedPlatformHeaders key={i} />
            ))}
            <th className="border-b border-r border-gray-200 p-1 text-center font-normal bg-blue-100/50">C1</th>
            <th className="border-b border-r border-gray-200 p-1 text-center font-normal bg-green-100/50">C2</th>
            <th className="border-b border-r border-gray-200 p-1 text-center font-normal bg-yellow-100/50">C3</th>
            <th className="border-b border-r border-gray-200 p-1 bg-gray-100"></th>
            <th className="border-b border-r border-gray-200 p-1 bg-orange-50"></th>
            <th className="border-b border-gray-200 p-1 bg-purple-50"></th>
        </tr>
    </thead>
);

const AdvancedPlatformHeaders = () => (
    <>
        {['P1', 'P2', 'P3', 'P4'].map(p => (
            <>
                <th key={p} className="border-b border-r border-gray-200 p-1 text-center font-normal min-w-[32px]">{p}</th>
                <th key={`R${p}`} className="border-b border-r border-gray-200 p-1 text-center font-normal min-w-[32px] text-red-500 bg-red-50/50">R{p.charAt(1)}</th>
            </>
        ))}
    </>
);

const AdvancedRow = ({ subject, sIndex, onUpdate }: { subject: Subject, sIndex: number, onUpdate: any }) => (
    <>
        {/* Competencies Inputs */}
        {subject.competencies.map((comp, cIndex) => (
            ['1', '2', '3', '4'].map(i => (
                <>
                    <td key={`${cIndex}-p${i}`} className="p-0 border-b border-r border-gray-100">
                        <input
                            type="number"
                            className="w-full h-8 text-center text-[10px] focus:outline-none focus:bg-blue-50 focus:ring-1 focus:ring-blue-500 transition-colors bg-transparent font-medium"
                            value={(comp as any)[`p${i}`]}
                            onChange={(e) => onUpdate(sIndex, '', e.target.value, cIndex, `p${i}`)}
                        />
                    </td>
                    <td key={`${cIndex}-rp${i}`} className="p-0 border-b border-r border-gray-100 bg-red-50/30">
                        <input
                            type="number"
                            className="w-full h-8 text-center text-[10px] text-red-600 focus:outline-none focus:bg-red-50 focus:ring-1 focus:ring-red-500 transition-colors bg-transparent font-medium"
                            value={(comp as any)[`rp${i}`]}
                            onChange={(e) => onUpdate(sIndex, '', e.target.value, cIndex, `rp${i}`)}
                        />
                    </td>
                </>
            ))
        ))}

        {/* Competency Finals */}
        {subject.competencies.map((comp, cIndex) => (
            <td key={`final-${cIndex}`} className="p-0 border-b border-r border-gray-200 bg-gray-50/50">
                <input
                    className="w-full h-8 text-center text-[10px] font-bold bg-transparent focus:bg-white focus:outline-none"
                    value={comp.final}
                    onChange={(e) => onUpdate(sIndex, '', e.target.value, cIndex, 'final')}
                />
            </td>
        ))}

        {/* Subject Final */}
        <td className="p-0 border-b border-r border-gray-200 bg-gray-100">
            <input
                className="w-full h-8 text-center text-[11px] font-bold bg-transparent focus:bg-white focus:outline-none"
                value={subject.final}
                onChange={(e) => onUpdate(sIndex, 'final', e.target.value)}
            />
        </td>

        {/* Recovery Final */}
        <td className="p-0 border-b border-r border-gray-200 bg-orange-50">
            <input
                className="w-full h-8 text-center text-[11px] font-bold text-orange-700 bg-transparent focus:bg-white focus:outline-none"
                value={subject.final_recovery}
                onChange={(e) => onUpdate(sIndex, 'final_recovery', e.target.value)}
            />
        </td>

        {/* Special Recovery */}
        <td className="p-0 border-b border-gray-200 bg-purple-50">
            <input
                className="w-full h-8 text-center text-[11px] font-bold text-purple-700 bg-transparent focus:bg-white focus:outline-none"
                value={subject.special_recovery}
                onChange={(e) => onUpdate(sIndex, 'special_recovery', e.target.value)}
            />
        </td>
    </>
);
