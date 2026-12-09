import type { ProfileData } from '../types/portfolio';

export const profileData: ProfileData = {
  name: 'Soorya G',
  headline: 'B.E. CSE (AI & ML) Student | IoT and AI Projects',
  intro:
    "I'm a second-year Computer Science (AI & ML) student at Sri Eshwar College of Engineering. I build projects that connect physical sensors and hardware with intelligent software.",
  about:
    "I'm a second-year Computer Science (AI & ML) student at Sri Eshwar College of Engineering. I enjoy building projects that connect hardware with intelligent software, such as AquaSense AI, a smart water monitoring system. As a CFRD research intern, I'm working with a team on a portable pesticide-risk screening device for apples. I'm currently learning full stack web development and am open to internship, full-time and research opportunities.",
  location: 'Coimbatore, India',
  email: 'sooryaa117@gmail.com',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/soorya-117',
      kind: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/soorya-g-574246382',
      kind: 'linkedin',
    },
  ],
  bento: [
    {
      id: 'cgpa',
      label: 'Academic CGPA',
      value: '8.52',
      detail: 'B.E. CSE (AI & ML), 2025 – 2029',
    },
    {
      id: 'focus',
      label: 'Current Focus',
      value: 'IoT & Full Stack',
      detail: 'Connected hardware & web systems',
    },
    {
      id: 'languages',
      label: 'Languages',
      value: 'German A1, pursuing A2',
      detail: 'Tamil (native) · English (professional)',
    },
    {
      id: 'location',
      label: 'Location',
      value: 'Coimbatore, India',
      detail: 'Open to internships & research',
    },
  ],
};
