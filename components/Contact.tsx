import React from 'react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../constants';
import { GitHubIcon } from './icons/GitHubIcon';
import { LinkedInIcon } from './icons/LinkedInIcon';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 text-center">
      <h2 className="text-4xl font-bold text-white mb-4">Get In Touch</h2>
      <div className="w-20 h-1 bg-rose-400 mx-auto mb-8 rounded"></div>
      
      <p className="max-w-2xl mx-auto text-lg text-slate-400 mb-8">
        I'm currently seeking new opportunities and I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out.
      </p>

      <a 
        href={`mailto:${PERSONAL_INFO.email}`} 
        className="inline-block bg-rose-500 text-white font-semibold py-3 px-8 rounded-lg hover:bg-rose-600 transition-all duration-300 text-lg"
      >
        Say Hello
      </a>

      <div className="mt-12 flex justify-center items-center gap-8">
        <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-rose-400 transition-colors">
          <GitHubIcon className="h-10 w-10" />
        </a>
        <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-rose-400 transition-colors">
          <LinkedInIcon className="h-10 w-10" />
        </a>
      </div>
    </section>
  );
};

export default Contact;