/**
 * Sidebar Component - Section/Shift Navigator
 */
import { useState } from 'react';
import { useAppStore } from '../stores/useAppStore';
import {
    Plus,
    ChevronDown,
    ChevronRight,
    Users,
    Sun,
    Moon,
    Clock,
    Settings,
    Trash2
} from 'lucide-react';
import type { Grade, Shift } from '../types';

const SHIFT_ICONS: Record<Shift, React.ReactNode> = {
    matutina: <Sun className="w-4 h-4" />,
    vespertina: <Moon className="w-4 h-4" />,
    nocturna: <Moon className="w-4 h-4" />,
    extendida: <Clock className="w-4 h-4" />,
};

const SHIFT_LABELS: Record<Shift, string> = {
    matutina: 'Matutina',
    vespertina: 'Vespertina',
    nocturna: 'Nocturna',
    extendida: 'Extendida',
};

const GRADE_LABELS: Record<Grade, string> = {
    '1': '1er Grado',
    '2': '2do Grado',
    '3': '3er Grado',
    '4': '4to Grado',
    '5': '5to Grado',
    '6': '6to Grado',
};

export function Sidebar() {
    const { sections, currentSectionId, selectSection, createSection, deleteSection } = useAppStore();
    const [isCreating, setIsCreating] = useState(false);
    const [expandedShift, setExpandedShift] = useState<Shift | null>('matutina');

    // Group sections by shift
    const sectionsByShift = sections.reduce((acc, section) => {
        if (!acc[section.shift]) acc[section.shift] = [];
        acc[section.shift].push(section);
        return acc;
    }, {} as Record<Shift, typeof sections>);

    const handleCreateSection = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);

        await createSection(
            formData.get('name') as string,
            formData.get('grade') as Grade,
            formData.get('shift') as Shift,
            formData.get('teacher') as string
        );

        setIsCreating(false);
        form.reset();
    };

    return (
        <aside className="w-72 bg-white border-r border-gray-200 flex flex-col h-full">
            {/* Header */}
            <div className="p-4 border-b border-gray-200">
                <h1 className="text-lg font-bold text-blue-800 flex items-center gap-2">
                    📚 Boletín de Notas
                </h1>
                <p className="text-xs text-gray-500">Sistema de Calificaciones</p>
            </div>

            {/* Section List */}
            <div className="flex-1 overflow-y-auto p-2">
                {(['matutina', 'vespertina', 'nocturna', 'extendida'] as Shift[]).map(shift => {
                    const shiftSections = sectionsByShift[shift] || [];
                    if (shiftSections.length === 0 && shift !== 'matutina') return null;

                    const isExpanded = expandedShift === shift;

                    return (
                        <div key={shift} className="mb-2">
                            {/* Shift Header */}
                            <button
                                onClick={() => setExpandedShift(isExpanded ? null : shift)}
                                className="w-full flex items-center gap-2 px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 rounded-lg"
                            >
                                {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                                {SHIFT_ICONS[shift]}
                                <span>{SHIFT_LABELS[shift]}</span>
                                <span className="ml-auto text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                                    {shiftSections.length}
                                </span>
                            </button>

                            {/* Sections under this shift */}
                            {isExpanded && (
                                <div className="ml-4 mt-1 space-y-1">
                                    {shiftSections.map(section => (
                                        <div
                                            key={section.id}
                                            className={`group flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-colors ${currentSectionId === section.id
                                                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                                    : 'hover:bg-gray-50 text-gray-600'
                                                }`}
                                            onClick={() => selectSection(section.id)}
                                        >
                                            <Users className="w-4 h-4" />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium truncate">{section.name}</p>
                                                <p className="text-xs text-gray-400">{GRADE_LABELS[section.grade]}</p>
                                            </div>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    if (confirm(`¿Eliminar "${section.name}"?`)) {
                                                        deleteSection(section.id);
                                                    }
                                                }}
                                                className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-100 rounded text-red-500"
                                            >
                                                <Trash2 className="w-3 h-3" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Create Section Form */}
            {isCreating ? (
                <form onSubmit={handleCreateSection} className="p-4 border-t border-gray-200 bg-gray-50 space-y-3">
                    <input
                        name="name"
                        placeholder="Nombre (ej: Sección A)"
                        required
                        className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    <div className="grid grid-cols-2 gap-2">
                        <select
                            name="grade"
                            required
                            className="px-3 py-2 border rounded-lg text-sm bg-white"
                        >
                            {(['1', '2', '3', '4', '5', '6'] as Grade[]).map(g => (
                                <option key={g} value={g}>{GRADE_LABELS[g]}</option>
                            ))}
                        </select>
                        <select
                            name="shift"
                            required
                            className="px-3 py-2 border rounded-lg text-sm bg-white"
                        >
                            {(['matutina', 'vespertina', 'extendida'] as Shift[]).map(s => (
                                <option key={s} value={s}>{SHIFT_LABELS[s]}</option>
                            ))}
                        </select>
                    </div>
                    <input
                        name="teacher"
                        placeholder="Docente"
                        className="w-full px-3 py-2 border rounded-lg text-sm"
                    />
                    <div className="flex gap-2">
                        <button
                            type="button"
                            onClick={() => setIsCreating(false)}
                            className="flex-1 px-3 py-2 border rounded-lg text-sm text-gray-600 hover:bg-gray-100"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                        >
                            Crear
                        </button>
                    </div>
                </form>
            ) : (
                <div className="p-4 border-t border-gray-200">
                    <button
                        onClick={() => setIsCreating(true)}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                    >
                        <Plus className="w-4 h-4" />
                        Nueva Sección
                    </button>
                </div>
            )}

            {/* Footer */}
            <div className="p-3 border-t border-gray-200">
                <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                    <Settings className="w-4 h-4" />
                    Configuración
                </button>
            </div>
        </aside>
    );
}
