import { Branch } from './types';

export const BRANCHES = [
  Branch.CSE,
  Branch.IT,
  Branch.ECE,
  Branch.EE,
  Branch.ME,
  Branch.CE,
  Branch.AI_DS,
  Branch.OTHER
];

export const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];

export const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

export const LANGUAGES = ['English', 'Hindi'];

// Just for suggestion purposes
export const COMMON_SUBJECTS: Record<string, string[]> = {
  [Branch.CSE]: ['Data Structures', 'Algorithms', 'Operating Systems', 'DBMS', 'Computer Networks', 'Discrete Math'],
  [Branch.ECE]: ['Digital Electronics', 'Signals & Systems', 'Microprocessors', 'Analog Circuits', 'Control Systems'],
  [Branch.ME]: ['Thermodynamics', 'Fluid Mechanics', 'Strength of Materials', 'Kinematics', 'Heat Transfer'],
  [Branch.CE]: ['Structural Analysis', 'Geotechnical Engineering', 'Fluid Mechanics', 'Surveying', 'Concrete Technology'],
  [Branch.EE]: ['Circuit Theory', 'Electrical Machines', 'Power Systems', 'Control Systems', 'Power Electronics'],
  [Branch.IT]: ['Web Technologies', 'Software Engineering', 'Information Security', 'Cloud Computing'],
  [Branch.AI_DS]: ['Machine Learning', 'Artificial Intelligence', 'Data Mining', 'Python Programming', 'Big Data'],
  [Branch.OTHER]: ['Engineering Physics', 'Engineering Chemistry', 'Engineering Mathematics', 'Professional Ethics']
};