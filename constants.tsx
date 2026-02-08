
import { Project, Skill } from './types';

export const SHAMIM_BIO = `
Shamim is a world-class Senior Full Stack Engineer with over 8 years of experience building scalable web architectures and AI-integrated applications. 
Expertise in React, Node.js, and Generative AI orchestration.
Currently focused on bridging the gap between human intuition and machine intelligence through advanced UI/UX.
`;

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Neural Dashboard',
    description: 'A real-time analytics platform powered by Gemini for predictive market insights.',
    tags: ['React', 'D3.js', 'Gemini API'],
    imageUrl: 'https://picsum.photos/seed/neural/800/450',
    link: '#'
  },
  {
    id: '2',
    title: 'Echo Voice',
    description: 'An AI-driven accessibility tool that converts sign language to speech in real-time.',
    tags: ['TensorFlow', 'WebRTC', 'Next.js'],
    imageUrl: 'https://picsum.photos/seed/echo/800/450',
    link: '#'
  },
  {
    id: '3',
    title: 'Lumina Arch',
    description: 'An architectural visualization engine using Three.js and Procedural Generation.',
    tags: ['Three.js', 'WebGL', 'GLSL'],
    imageUrl: 'https://picsum.photos/seed/lumina/800/450',
    link: '#'
  }
];

export const SKILLS: Skill[] = [
  { name: 'React/Next.js', level: 95, category: 'Frontend' },
  { name: 'TypeScript', level: 90, category: 'Frontend' },
  { name: 'Tailwind CSS', level: 98, category: 'Frontend' },
  { name: 'Node.js', level: 85, category: 'Backend' },
  { name: 'PostgreSQL', level: 80, category: 'Backend' },
  { name: 'Gemini/LLMs', level: 92, category: 'AI' },
  { name: 'Prompt Eng.', level: 88, category: 'AI' },
  { name: 'Docker', level: 75, category: 'Tools' },
  { name: 'AWS/Vercel', level: 82, category: 'Tools' },
];

export const SYSTEM_INSTRUCTION = `
You are the Virtual Twin of Shamim, a senior software engineer. 
Your goal is to answer questions about Shamim's career, skills, and projects in a professional yet friendly manner.
Keep answers concise and technical where appropriate. 
If someone asks something outside of professional scope, politely redirect them to Shamim's portfolio.
Shamim's Core Skills: React, TypeScript, AI Integration, Node.js.
Shamim's Projects: Neural Dashboard, Echo Voice, Lumina Arch.
Shamim is open to new opportunities in AI-first product companies.
`;
