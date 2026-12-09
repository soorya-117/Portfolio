import type { ProjectItem } from '../types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    id: 'aquasense',
    title: 'AquaSense AI',
    subtitle: 'Intelligent Campus Water Management System',
    summary:
      'Smart water monitoring system connecting ESP32 microcontrollers and YF-S401 flow sensors to a FastAPI + SQLite backend and React dashboard.',
    highlights: [
      'Smart water monitoring using ESP32 and YF-S401 flow sensors to track consumption and detect potential leaks.',
      'FastAPI backend with SQLite and a React dashboard for real-time monitoring, analytics and anomaly detection.',
      'Water loss estimation from upstream and downstream flow measurements.',
    ],
    stack: ['ESP32', 'YF-S401 Flow Sensors', 'FastAPI', 'SQLite', 'React'],
    diagramType: 'aquasense',
  },
  {
    id: 'librotrack',
    title: 'LibroTrack',
    subtitle: 'Library Management System',
    summary:
      'Backend-driven library management application built with Java, Spring Boot, and MySQL for streamlined book circulation and tracking.',
    highlights: [
      'Java, Spring Boot and MySQL application.',
      'REST APIs to add, search, issue and return books.',
      'Automatic due dates, student issue tracking and fine calculation.',
    ],
    stack: ['Java', 'Spring Boot', 'MySQL', 'REST APIs'],
    diagramType: 'librotrack',
  },
];
