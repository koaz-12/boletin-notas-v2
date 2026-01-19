/**
 * Student Navigator Component - Right sidebar for student list
 */
import { useState } from 'react';
import { useAppStore } from '../stores/useAppStore';
import {
    Plus,
    Trash2,
    ChevronLeft,
    ChevronRight,
    UserCircle
} from 'lucide-react';

export function StudentNavigator() {
    const {
        sectionStudents,
        currentStudentId,
        currentStudent,
        selectStudent,
        createStudent,
        deleteStudent,
        navigateStudent
    } = useAppStore();

    const [isAdding, setIsAdding] = useState(false);
    const [newName, setNewName] = useState('');

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newName.trim()) return;

        await createStudent(newName.trim());
        setNewName('');
        setIsAdding(false);
    };

    const handleDelete = async () => {
        if (!currentStudent) return;
        if (confirm(`¿Eliminar a "${currentStudent.name}"?`)) {
            await deleteStudent(currentStudent.id);
        }
    };

    const currentIndex = sectionStudents.findIndex(s => s.id === currentStudentId);

    return (
        <aside className="w-64 bg-white border-l border-gray-200 flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-700 flex items-center gap-2">
                        🎓 Lista de Clase
                    </h3>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                        {sectionStudents.length}
                    </span>
                </div>

                {/* Student Selector */}
                <select
                    value={currentStudentId || ''}
                    onChange={e => selectStudent(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium bg-white"
                >
                    {sectionStudents.length === 0 ? (
                        <option value="">Sin estudiantes</option>
                    ) : (
                        sectionStudents.map(student => (
                            <option key={student.id} value={student.id}>
                                {student.name}
                            </option>
                        ))
                    )}
                </select>
            </div>

            {/* Navigation Buttons */}
            <div className="p-3 border-b border-gray-200 flex gap-2">
                <button
                    onClick={() => navigateStudent(-1)}
                    disabled={currentIndex <= 0}
                    className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-sm"
                >
                    <ChevronLeft className="w-4 h-4" />
                    Anterior
                </button>
                <button
                    onClick={() => navigateStudent(1)}
                    disabled={currentIndex >= sectionStudents.length - 1}
                    className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-sm"
                >
                    Siguiente
                    <ChevronRight className="w-4 h-4" />
                </button>
            </div>

            {/* Student List */}
            <div className="flex-1 overflow-y-auto p-2">
                {sectionStudents.map((student, index) => (
                    <button
                        key={student.id}
                        onClick={() => selectStudent(student.id)}
                        className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left mb-1 transition-colors ${currentStudentId === student.id
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : 'hover:bg-gray-50 text-gray-600'
                            }`}
                    >
                        <span className="w-5 h-5 flex items-center justify-center bg-gray-200 rounded text-xs font-bold">
                            {index + 1}
                        </span>
                        <span className="flex-1 truncate text-sm">{student.name}</span>
                    </button>
                ))}

                {sectionStudents.length === 0 && (
                    <div className="text-center py-8 text-gray-400">
                        <UserCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">No hay estudiantes</p>
                        <p className="text-xs">Agrega el primero abajo</p>
                    </div>
                )}
            </div>

            {/* Add Student Form */}
            {isAdding ? (
                <form onSubmit={handleAdd} className="p-3 border-t border-gray-200 bg-gray-50">
                    <input
                        autoFocus
                        value={newName}
                        onChange={e => setNewName(e.target.value)}
                        placeholder="Nombre del estudiante..."
                        className="w-full px-3 py-2 border rounded-lg text-sm mb-2"
                    />
                    <div className="flex gap-2">
                        <button
                            type="button"
                            onClick={() => setIsAdding(false)}
                            className="flex-1 px-3 py-2 border rounded-lg text-sm text-gray-600 hover:bg-gray-100"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-3 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700"
                        >
                            Agregar
                        </button>
                    </div>
                </form>
            ) : (
                <div className="p-3 border-t border-gray-200 space-y-2">
                    <button
                        onClick={() => setIsAdding(true)}
                        className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-green-100 text-green-700 hover:bg-green-200 rounded-lg text-sm font-medium"
                    >
                        <Plus className="w-4 h-4" />
                        Nuevo Estudiante
                    </button>

                    {currentStudent && (
                        <button
                            onClick={handleDelete}
                            className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg text-sm"
                        >
                            <Trash2 className="w-4 h-4" />
                            Eliminar Actual
                        </button>
                    )}
                </div>
            )}
        </aside>
    );
}
