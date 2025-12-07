import React from 'react';
import { PROJECTS_DATA } from '../constants';
import { GitHubIcon } from './icons/GitHubIcon';
import { ExternalLinkIcon } from './icons/ExternalLinkIcon';

const ProjectCard: React.FC<{ project: typeof PROJECTS_DATA[0] }> = ({ project }) => {
  return (
    <div className="bg-slate-800 rounded-lg overflow-hidden border border-slate-700 group transform hover:-translate-y-2 transition-transform duration-300">
      <img src={project.imageUrl} alt={project.title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-slate-400 mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map(tag => (
            <span key={tag} className="bg-rose-900/50 text-rose-300 text-xs font-semibold px-2.5 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-4 mt-6">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-300 hover:text-rose-400 transition-colors"
          >
            <GitHubIcon className="h-6 w-6" />
            Code
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-slate-300 hover:text-rose-400 transition-colors"
            >
              <ExternalLinkIcon className="h-6 w-6" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};


const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24">
      <h2 className="text-4xl font-bold text-center text-white mb-4">Projects</h2>
      <div className="w-20 h-1 bg-rose-400 mx-auto mb-12 rounded"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PROJECTS_DATA.map(project => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;