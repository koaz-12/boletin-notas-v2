/**
 * Main Zustand store for application state
 */
import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import type { Student, Section, SchoolData, Grade, Shift, UISettings } from '../types';
import { db } from '../lib/db';

// Generate unique IDs
const generateId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

interface AppState {
    // Data
    students: Student[];
    sections: Section[];
    schoolData: SchoolData;
    academicYear: { startYear: string; endYear: string };

    // UI State
    currentSectionId: string | null;
    currentStudentId: string | null;
    uiSettings: UISettings;
    isLoading: boolean;

    // Computed
    currentSection: Section | null;
    currentStudent: Student | null;
    sectionStudents: Student[];

    // Actions - Initialization
    init: () => Promise<void>;

    // Actions - Sections (Multi-Tanda)
    createSection: (name: string, grade: Grade, shift: Shift, teacher: string) => Promise<Section>;
    updateSection: (id: string, updates: Partial<Section>) => Promise<void>;
    deleteSection: (id: string) => Promise<void>;
    selectSection: (id: string) => void;

    // Actions - Students
    createStudent: (name: string) => Promise<Student>;
    updateStudent: (id: string, updates: Partial<Student>) => Promise<void>;
    deleteStudent: (id: string) => Promise<void>;
    selectStudent: (id: string) => void;
    navigateStudent: (direction: 1 | -1) => void;

    // Actions - School Data
    updateSchoolData: (data: Partial<SchoolData>) => Promise<void>;
    updateAcademicYear: (year: { startYear: string; endYear: string }) => void;

    // Actions - UI
    updateUISettings: (settings: Partial<UISettings>) => void;
}

// Default values
const defaultSchoolData: SchoolData = {
    name: '',
    code: '',
    phone: '',
    regional: '',
    district: '',
    province: '',
    municipality: '',
};

const defaultUISettings: UISettings = {
    fontSize: 14,
    alignP1: 'left',
    alignP2G: 'center',
    alignP2O: 'left',
    isOverlayMode: true,
    isEditMode: false,
};

// Create default subjects for a grade
const createDefaultSubjects = (grade: Grade) => {
    const lowerPrimary = [
        'Lengua Española',
        'Matemática',
        'Ciencias Sociales',
        'Ciencias de la Naturaleza',
        'Educación Física',
        'Formación Integral, Humana y Religiosa',
        'Educación Artística',
    ];

    const upperPrimary = [
        ...lowerPrimary.slice(0, 4),
        'Lenguas Extranjeras (Inglés)',
        ...lowerPrimary.slice(4),
    ];

    const subjects = parseInt(grade) <= 3 ? lowerPrimary : upperPrimary;

    return subjects.map(name => ({
        name,
        final: '',
        recovery: '',
        final_recovery: '',
        special_recovery: '',
        competencies: [
            { name: 'C1', p1: '', p2: '', p3: '', p4: '', final: '', recovery: '' },
            { name: 'C2', p1: '', p2: '', p3: '', p4: '', final: '', recovery: '' },
            { name: 'C3', p1: '', p2: '', p3: '', p4: '', final: '', recovery: '' },
        ],
    }));
};

// Create default attendance
const createDefaultAttendance = () => ({
    p1: { present: '', absent: '' },
    p2: { present: '', absent: '' },
    p3: { present: '', absent: '' },
    p4: { present: '', absent: '' },
    total: { present: '', absent: '', percentage: '', absent_percentage: '' },
});

export const useAppStore = create<AppState>()(
    subscribeWithSelector((set, get) => ({
        // Initial state
        students: [],
        sections: [],
        schoolData: defaultSchoolData,
        academicYear: { startYear: '25', endYear: '26' },
        currentSectionId: null,
        currentStudentId: null,
        uiSettings: defaultUISettings,
        isLoading: true,

        // Computed getters
        get currentSection() {
            const { sections, currentSectionId } = get();
            return sections.find(s => s.id === currentSectionId) ?? null;
        },

        get currentStudent() {
            const { students, currentStudentId } = get();
            return students.find(s => s.id === currentStudentId) ?? null;
        },

        get sectionStudents() {
            const { students, currentSection } = get();
            if (!currentSection) return [];
            return students.filter(s => currentSection.studentIds.includes(s.id));
        },

        // Initialize from IndexedDB
        init: async () => {
            try {
                const [students, sections, settings] = await Promise.all([
                    db.students.toArray(),
                    db.sections.toArray(),
                    db.settings.get('app'),
                ]);

                set({
                    students,
                    sections,
                    schoolData: settings?.schoolData ?? defaultSchoolData,
                    academicYear: settings?.academicYear ?? { startYear: '25', endYear: '26' },
                    currentSectionId: settings?.currentSectionId ?? (sections[0]?.id ?? null),
                    uiSettings: settings?.uiSettings ? { ...defaultUISettings, ...settings.uiSettings } as UISettings : defaultUISettings,
                    isLoading: false,
                });

                // Select first student of current section
                const state = get();
                if (state.currentSection && state.currentSection.studentIds.length > 0) {
                    set({ currentStudentId: state.currentSection.studentIds[0] });
                }
            } catch (error) {
                console.error('Failed to initialize store:', error);
                set({ isLoading: false });
            }
        },

        // Section actions
        createSection: async (name, grade, shift, teacher) => {
            const section: Section = {
                id: generateId(),
                name,
                grade,
                shift,
                teacher,
                studentIds: [],
                createdAt: Date.now(),
            };

            await db.sections.add(section);
            set(state => ({
                sections: [...state.sections, section],
                currentSectionId: section.id,
            }));

            return section;
        },

        updateSection: async (id, updates) => {
            await db.sections.update(id, updates);
            set(state => ({
                sections: state.sections.map(s => s.id === id ? { ...s, ...updates } : s),
            }));
        },

        deleteSection: async (id) => {
            await db.sections.delete(id);
            set(state => {
                const sections = state.sections.filter(s => s.id !== id);
                return {
                    sections,
                    currentSectionId: sections[0]?.id ?? null,
                };
            });
        },

        selectSection: (id) => {
            const section = get().sections.find(s => s.id === id);
            set({
                currentSectionId: id,
                currentStudentId: section?.studentIds[0] ?? null,
            });
        },

        // Student actions
        createStudent: async (name) => {
            const { currentSection } = get();
            if (!currentSection) throw new Error('No section selected');

            const student: Student = {
                id: generateId(),
                name,
                info: { firstName: '', lastName: '', id: '', order: '' },
                grade: currentSection.grade,
                subjects: createDefaultSubjects(currentSection.grade),
                attendance: createDefaultAttendance(),
                observations: { p1: '', p2: '', p3: '', p4: '', general: '' },
                status: { promoted: '', postponed: '', repeater: '' },
                finalCondition: '',
                createdAt: Date.now(),
                updatedAt: Date.now(),
            };

            await db.students.add(student);
            await db.sections.update(currentSection.id, {
                studentIds: [...currentSection.studentIds, student.id],
            });

            set(state => ({
                students: [...state.students, student],
                sections: state.sections.map(s =>
                    s.id === currentSection.id
                        ? { ...s, studentIds: [...s.studentIds, student.id] }
                        : s
                ),
                currentStudentId: student.id,
            }));

            return student;
        },

        updateStudent: async (id, updates) => {
            const updatedData = { ...updates, updatedAt: Date.now() };
            await db.students.update(id, updatedData);
            set(state => ({
                students: state.students.map(s => s.id === id ? { ...s, ...updatedData } : s),
            }));
        },

        deleteStudent: async (id) => {
            const { currentSection } = get();
            await db.students.delete(id);

            if (currentSection) {
                const newStudentIds = currentSection.studentIds.filter(sid => sid !== id);
                await db.sections.update(currentSection.id, { studentIds: newStudentIds });

                set(state => ({
                    students: state.students.filter(s => s.id !== id),
                    sections: state.sections.map(s =>
                        s.id === currentSection.id ? { ...s, studentIds: newStudentIds } : s
                    ),
                    currentStudentId: newStudentIds[0] ?? null,
                }));
            }
        },

        selectStudent: (id) => set({ currentStudentId: id }),

        navigateStudent: (direction) => {
            const { sectionStudents, currentStudentId } = get();
            if (sectionStudents.length === 0) return;

            const currentIndex = sectionStudents.findIndex(s => s.id === currentStudentId);
            let newIndex = currentIndex + direction;

            if (newIndex < 0) newIndex = 0;
            if (newIndex >= sectionStudents.length) newIndex = sectionStudents.length - 1;

            set({ currentStudentId: sectionStudents[newIndex].id });
        },

        // School data actions
        updateSchoolData: async (data) => {
            const newSchoolData = { ...get().schoolData, ...data };
            set({ schoolData: newSchoolData });
            await db.settings.put({
                id: 'app',
                schoolData: newSchoolData,
                academicYear: get().academicYear,
                currentSectionId: get().currentSectionId,
                uiSettings: get().uiSettings,
                layoutPositions: {},
            });
        },

        updateAcademicYear: (year) => set({ academicYear: year }),

        // UI actions
        updateUISettings: (settings) => {
            set(state => ({ uiSettings: { ...state.uiSettings, ...settings } }));
        },
    }))
);
