/** Test data. Agents must not hardcode data in tests — factories only. */
export const USERS = {
  student: { username: 'student', password: 'secret123' },
  admin: { username: 'admin', password: 'admin123' },
} as const;

export interface Student {
  firstName: string;
  lastName: string;
  email: string;
  gender: 'Male' | 'Female' | 'Other';
  mobile?: string;
  dob?: string; // yyyy-mm-dd
  address?: string;
  language: 'TypeScript' | 'Java' | 'Python' | 'C#';
  country?: string;
  state?: string;
  city?: string;
}

const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export function buildStudent(overrides: Partial<Student> = {}): Student {
  const id = uid();
  return {
    firstName: 'Jane',
    lastName: `Doe-${id}`,
    email: `jane.${id}@example.com`,
    gender: 'Female',
    language: 'TypeScript',
    ...overrides,
  };
}

export interface Book {
  title: string;
  author: string;
  isbn?: string;
  year?: number;
  genre?: 'Fiction' | 'Science' | 'History';
}

export function buildBook(overrides: Partial<Book> = {}): Book {
  return {
    title: `Agentic Testing ${uid()}`,
    author: 'Rex Writer',
    isbn: '9781234567897',
    year: 2026,
    genre: 'Science',
    ...overrides,
  };
}
