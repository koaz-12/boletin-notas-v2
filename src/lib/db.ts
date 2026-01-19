/**
 * Database configuration using Dexie (IndexedDB wrapper)
 */
import Dexie, { type EntityTable } from 'dexie';
import type { Student, Section, SchoolData, LayoutPositions } from '../types';

// App settings stored in DB
interface AppSettings {
    id: string;
    schoolData: SchoolData;
    academicYear: { startYear: string; endYear: string };
    currentSectionId: string | null;
    uiSettings: {
        fontSize: number;
        alignP1: string;
        alignP2G: string;
        alignP2O: string;
    };
    layoutPositions: LayoutPositions;
}

// Database schema
const db = new Dexie('BoletinNotasV2') as Dexie & {
    students: EntityTable<Student, 'id'>;
    sections: EntityTable<Section, 'id'>;
    settings: EntityTable<AppSettings, 'id'>;
};

// Define schema
db.version(1).stores({
    students: 'id, name, grade, createdAt, updatedAt',
    sections: 'id, name, grade, shift, createdAt',
    settings: 'id',
});

export { db };
export type { AppSettings };
