
import React from 'react';
import { PROJECTS } from '../constants';
import { ExternalLink, Github } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 px-6 md:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold font-heading">Featured Creations</h2>
            <p className="text-gray-400 max-w-lg">A selection of my recent works ranging from enterprise AI tools to experimental 3D engines.</p>
          </div>
          <button className="text-blue-400 font-semibold hover:text-blue-300 transition-colors flex items-center gap-2">
            View All Work <ExternalLink size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <div key={project.id} className="group relative bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden hover:-translate-y-2 transition-all duration-300">
              <div className="aspect-video relative overflow-hidden">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <a href={project.link} className="p-3 bg-white text-black rounded-full hover:bg-gray-200 transition-colors"><ExternalLink size={20} /></a>
                  <a href="#" className="p-3 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition-colors"><Github size={20} /></a>
                </div>
              </div>
              
              <div className="p-8 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase tracking-widest text-blue-400 font-bold">{tag}</span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold">{project.title}</h3>
                <p className="text-gray-400 line-clamp-2 text-sm leading-relaxed">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
