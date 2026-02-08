
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { SKILLS } from '../constants.tsx';
import { Code2, BrainCircuit, Box, Workflow } from 'lucide-react';

const Skills: React.FC = () => {
  const radarData = SKILLS.map(s => ({ subject: s.name, A: s.level, fullMark: 100 }));

  return (
    <section className="py-24 px-6 md:px-20 bg-gray-950/50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center space-y-4">
          <h2 className="text-4xl font-bold font-heading">Technical Arsenal</h2>
          <p className="text-gray-400 max-w-xl mx-auto">A data-driven breakdown of my core competencies and specialized knowledge areas.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="h-[400px] bg-gray-900/40 rounded-3xl border border-gray-800 p-4">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#374151" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <Radar
                  name="Proficiency"
                  dataKey="A"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.5}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <SkillCard icon={<Code2 className="text-blue-400" />} title="Frontend" skills={['React', 'Next.js', 'TypeScript', 'Tailwind']} />
            <SkillCard icon={<Workflow className="text-purple-400" />} title="Backend" skills={['Node.js', 'PostgreSQL', 'GraphQL', 'Redis']} />
            <SkillCard icon={<BrainCircuit className="text-cyan-400" />} title="AI" skills={['Gemini SDK', 'OpenAI', 'LangChain', 'Python']} />
            <SkillCard icon={<Box className="text-green-400" />} title="DevOps" skills={['Docker', 'AWS', 'Vercel', 'CI/CD']} />
          </div>
        </div>
      </div>
    </section>
  );
};

const SkillCard: React.FC<{ icon: React.ReactNode, title: string, skills: string[] }> = ({ icon, title, skills }) => (
  <div className="p-6 bg-gray-900 border border-gray-800 rounded-2xl hover:border-gray-700 transition-colors">
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 bg-gray-800 rounded-lg">{icon}</div>
      <h3 className="font-bold text-lg">{title}</h3>
    </div>
    <div className="flex flex-wrap gap-2">
      {skills.map(skill => (
        <span key={skill} className="px-2 py-1 bg-gray-800 text-gray-400 text-xs rounded-md border border-gray-700">
          {skill}
        </span>
      ))}
    </div>
  </div>
);

export default Skills;
