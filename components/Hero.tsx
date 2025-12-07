import React from 'react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../constants';
import { GitHubIcon } from './icons/GitHubIcon';
import { LinkedInIcon } from './icons/LinkedInIcon';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-[calc(100vh-80px)] flex items-center py-20">
      <div className="flex flex-col-reverse md:flex-row items-center justify-center md:justify-between w-full gap-12">
        <div className="text-center md:text-left max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            Hi, I'm <span className="text-rose-400">{PERSONAL_INFO.name}</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-slate-300 mt-2">
            {PERSONAL_INFO.title}
          </h2>
          <p className="mt-6 text-lg text-slate-400">
            {PERSONAL_INFO.shortBio}
          </p>
          <div className="mt-8 flex justify-center md:justify-start items-center gap-6">
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-rose-400 transition-colors">
              <GitHubIcon className="h-8 w-8" />
            </a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-rose-400 transition-colors">
              <LinkedInIcon className="h-8 w-8" />
            </a>
            <a 
              href={PERSONAL_INFO.cvUrl} 
              download 
              className="bg-rose-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-rose-600 transition-all duration-300"
            >
              Download CV
            </a>
          </div>
        </div>
        <div className="flex-shrink-0">
          <img 
            src={PERSONAL_INFO.profileImageUrl}
            alt={PERSONAL_INFO.name}
            className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-rose-400 shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;