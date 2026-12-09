import type { SkillCategory } from '../types/portfolio';

export const skillsData: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: [
      { name: 'Python' },
      { name: 'Java', projectIds: ['librotrack'] },
      { name: 'C' },
      { name: 'C++' },
    ],
  },
  {
    id: 'core',
    title: 'Core Subjects',
    skills: [
      { name: 'Data Structures & Algorithms' },
      { name: 'Object-Oriented Programming', projectIds: ['librotrack'] },
    ],
  },
  {
    id: 'web-backend',
    title: 'Web & Backend',
    skills: [
      { name: 'HTML5' },
      { name: 'JavaScript' },
      { name: 'React', projectIds: ['aquasense'] },
      { name: 'FastAPI', projectIds: ['aquasense'] },
      { name: 'Spring Boot', projectIds: ['librotrack'] },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: [
      { name: 'SQLite', projectIds: ['aquasense'] },
      { name: 'MySQL', projectIds: ['librotrack'] },
    ],
  },
  {
    id: 'hardware',
    title: 'Hardware / IoT',
    skills: [
      { name: 'ESP32', projectIds: ['aquasense'] },
      { name: 'Flow Sensors', projectIds: ['aquasense'] },
      { name: 'Relays' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'VS Code' },
      { name: 'Antigravity' },
    ],
  },
];
