/**
 * Core type definitions for Boletín de Notas V2
 */

// Competency grades per period
export interface Competency {
    name: string; // C1, C2, C3
    p1: string;
    p2: string;
    p3: string;
    p4: string;
    rp1?: string; // Recovery P1
    rp2?: string;
    rp3?: string;
    rp4?: string;
    final: string;
    recovery: string;
}

// Subject with competencies
export interface Subject {
    name: string;
    final: string;
    recovery: string;
    final_recovery: string;
    special_recovery: string;
    competencies: Competency[];
}

// Attendance per period
export interface AttendancePeriod {
    present: string;
    absent: string;
    percentage?: string;
    absent_percentage?: string;
}

export interface Attendance {
    p1: AttendancePeriod;
    p2: AttendancePeriod;
    p3: AttendancePeriod;
    p4: AttendancePeriod;
    total: AttendancePeriod;
}

// Observations per period
export interface Observations {
    p1: string;
    p2: string;
    p3: string;
    p4: string;
    general: string;
}

// Student status (promotion)
export interface StudentStatus {
    promoted: string;
    postponed: string;
    repeater: string;
}

// Student information
export interface StudentInfo {
    firstName: string;
    lastName: string;
    id: string;
    order: string;
}

// Complete student data
export interface Student {
    id: string;
    name: string;
    info: StudentInfo;
    grade: Grade;
    subjects: Subject[];
    attendance: Attendance;
    observations: Observations;
    status: StudentStatus;
    finalCondition: string;
    createdAt: number;
    updatedAt: number;
}

// Grade levels (1-6)
export type Grade = '1' | '2' | '3' | '4' | '5' | '6';

// School shift (tanda)
export type Shift = 'matutina' | 'vespertina' | 'nocturna' | 'extendida';

// Section data
export interface Section {
    id: string;
    name: string;
    grade: Grade;
    shift: Shift;
    teacher: string;
    studentIds: string[];
    createdAt: number;
}

// School data (shared across sections)
export interface SchoolData {
    name: string;
    code: string;
    phone: string;
    regional: string;
    district: string;
    province: string;
    municipality: string;
}

// Academic year
export interface AcademicYear {
    startYear: string; // e.g., "24"
    endYear: string;   // e.g., "25"
}

// UI Settings
export interface UISettings {
    fontSize: number;
    alignP1: 'left' | 'center' | 'right';
    alignP2G: 'left' | 'center' | 'right';
    alignP2O: 'left' | 'center' | 'right';
    isOverlayMode: boolean;
    isEditMode: boolean;
}

// Layout position for draggable fields
export interface FieldPosition {
    top: number;
    left: number;
    width: number;
    height: number;
}

export type LayoutPositions = Record<string, FieldPosition>;
