/**
 * Dashboard Component - Main content area
 */
import { useState } from 'react';
import { useAppStore } from '../stores/useAppStore';
import { StudentNavigator } from './StudentNavigator';
import {
    Users,
    FileSpreadsheet,
    Printer,
    Download,
    Upload,
    GraduationCap,
    ClipboardList
} from 'lucide-react';

type Tab = 'data' | 'grades' | 'observations';

const GRADE_LABELS: Record<string, string> = {
    '1': '1er Grado',
    '2': '2do Grado',
    '3': '3er Grado',
    '4': '4to Grado',
    '5': '5to Grado',
    '6': '6to Grado',
};

export function Dashboard() {
    const {
        currentSection,
        currentStudent,
        sectionStudents,
        schoolData,
        academicYear,
        updateSchoolData
    } = useAppStore();

    const [activeTab, setActiveTab] = useState<Tab>('data');

    if (!currentSection) return null;

    const tabs = [
        { id: 'data' as const, label: '📝 Datos Generales', icon: GraduationCap },
        { id: 'grades' as const, label: '📊 Calificaciones', icon: FileSpreadsheet },
        { id: 'observations' as const, label: '📋 Obs. y Asistencia', icon: ClipboardList },
    ];

    return (
        <div className="h-full flex flex-col">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 px-6 py-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-bold text-gray-800">
                            {currentSection.name} - {GRADE_LABELS[currentSection.grade]}
                        </h1>
                        <p className="text-sm text-gray-500">
                            {currentSection.teacher || 'Sin docente asignado'} • {sectionStudents.length} estudiantes
                        </p>
                    </div>

                    {/* Quick Actions */}
                    <div className="flex items-center gap-2">
                        <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">
                            <Upload className="w-4 h-4" />
                            Importar Excel
                        </button>
                        <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">
                            <Download className="w-4 h-4" />
                            Backup
                        </button>
                        <button className="flex items-center gap-2 px-3 py-2 text-sm bg-blue-600 text-white hover:bg-blue-700 rounded-lg font-medium">
                            <Printer className="w-4 h-4" />
                            Imprimir PDF
                        </button>
                    </div>
                </div>
            </header>

            {/* Content */}
            <div className="flex-1 flex overflow-hidden">
                {/* Main Panel */}
                <div className="flex-1 overflow-auto p-6">
                    {/* Tabs */}
                    <div className="flex gap-2 mb-6 border-b border-gray-200">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-4 py-3 text-sm font-medium transition-colors border-b-2 -mb-px ${activeTab === tab.id
                                        ? 'border-blue-600 text-blue-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    {activeTab === 'data' && (
                        <div className="grid grid-cols-2 gap-6">
                            {/* School Data */}
                            <div className="bg-white rounded-xl border border-gray-200 p-5">
                                <h3 className="text-sm font-semibold text-gray-700 uppercase mb-4 flex items-center gap-2">
                                    <GraduationCap className="w-4 h-4" />
                                    Datos del Centro
                                </h3>
                                <div className="space-y-3">
                                    <input
                                        placeholder="Nombre del Centro Educativo"
                                        value={schoolData.name}
                                        onChange={e => updateSchoolData({ name: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                                    />
                                    <div className="grid grid-cols-2 gap-3">
                                        <input
                                            placeholder="Código de Centro"
                                            value={schoolData.code}
                                            onChange={e => updateSchoolData({ code: e.target.value })}
                                            className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                        />
                                        <input
                                            placeholder="Teléfono"
                                            value={schoolData.phone}
                                            onChange={e => updateSchoolData({ phone: e.target.value })}
                                            className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <input
                                            placeholder="Regional"
                                            value={schoolData.regional}
                                            onChange={e => updateSchoolData({ regional: e.target.value })}
                                            className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                        />
                                        <input
                                            placeholder="Distrito"
                                            value={schoolData.district}
                                            onChange={e => updateSchoolData({ district: e.target.value })}
                                            className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <input
                                            placeholder="Provincia"
                                            value={schoolData.province}
                                            onChange={e => updateSchoolData({ province: e.target.value })}
                                            className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                        />
                                        <input
                                            placeholder="Municipio"
                                            value={schoolData.municipality}
                                            onChange={e => updateSchoolData({ municipality: e.target.value })}
                                            className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Student Data */}
                            <div className="bg-white rounded-xl border border-gray-200 p-5">
                                <h3 className="text-sm font-semibold text-gray-700 uppercase mb-4 flex items-center gap-2">
                                    <Users className="w-4 h-4" />
                                    Datos del Estudiante
                                </h3>
                                {currentStudent ? (
                                    <div className="space-y-3">
                                        <div className="flex gap-3 items-center">
                                            <div className="flex items-center gap-1">
                                                <span className="text-xs text-gray-400 font-bold">20</span>
                                                <input
                                                    value={academicYear.startYear}
                                                    className="w-12 px-2 py-1 border rounded text-sm text-center"
                                                    maxLength={2}
                                                    readOnly
                                                />
                                            </div>
                                            <span className="text-gray-400">-</span>
                                            <div className="flex items-center gap-1">
                                                <span className="text-xs text-gray-400 font-bold">20</span>
                                                <input
                                                    value={academicYear.endYear}
                                                    className="w-12 px-2 py-1 border rounded text-sm text-center"
                                                    maxLength={2}
                                                    readOnly
                                                />
                                            </div>
                                        </div>
                                        <input
                                            placeholder="Nombres"
                                            defaultValue={currentStudent.info.firstName}
                                            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                        />
                                        <input
                                            placeholder="Apellidos"
                                            defaultValue={currentStudent.info.lastName}
                                            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                        />
                                        <div className="grid grid-cols-2 gap-3">
                                            <input
                                                placeholder="ID (RNE/SIGERD)"
                                                defaultValue={currentStudent.info.id}
                                                className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                            />
                                            <input
                                                placeholder="No. Orden"
                                                defaultValue={currentStudent.info.order}
                                                className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                            />
                                        </div>

                                        {/* Student Status */}
                                        <div className="border rounded-lg p-3 bg-gray-50">
                                            <p className="text-xs font-bold text-gray-400 mb-2 text-center uppercase">
                                                Situación Final
                                            </p>
                                            <div className="grid grid-cols-3 gap-2">
                                                {['Promovido', 'Aplazado', 'Repitente'].map(status => (
                                                    <div key={status} className="text-center">
                                                        <label className="text-xs text-gray-600 block mb-1">{status}</label>
                                                        <input
                                                            className="w-full px-2 py-1 border rounded text-center text-sm font-bold"
                                                            placeholder="X"
                                                            maxLength={1}
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Final Condition */}
                                        <input
                                            placeholder="Condición Final del Estudiante"
                                            defaultValue={currentStudent.finalCondition}
                                            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                        />

                                        {/* General Observations */}
                                        <textarea
                                            placeholder="Observaciones Generales (Página 1)"
                                            defaultValue={currentStudent.observations.general}
                                            rows={3}
                                            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm resize-none"
                                        />
                                    </div>
                                ) : (
                                    <div className="text-center py-8 text-gray-400">
                                        <Users className="w-12 h-12 mx-auto mb-2 opacity-50" />
                                        <p>Selecciona o crea un estudiante</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === 'grades' && (
                        <div className="bg-white rounded-xl border border-gray-200 p-5">
                            <p className="text-gray-500 text-center py-12">
                                🚧 Grid de calificaciones en desarrollo...
                            </p>
                        </div>
                    )}

                    {activeTab === 'observations' && (
                        <div className="bg-white rounded-xl border border-gray-200 p-5">
                            <p className="text-gray-500 text-center py-12">
                                🚧 Observaciones y asistencia en desarrollo...
                            </p>
                        </div>
                    )}
                </div>

                {/* Right Sidebar - Student Navigator */}
                <StudentNavigator />
            </div>
        </div>
    );
}
