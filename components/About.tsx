import React from 'react';
import { PERSONAL_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24">
      <h2 className="text-4xl font-bold text-center text-white mb-4">About Me</h2>
      <div className="w-20 h-1 bg-rose-400 mx-auto mb-12 rounded"></div>
      
      <div className="max-w-4xl mx-auto space-y-6 text-lg text-slate-400 text-center md:text-left">
        {PERSONAL_INFO.aboutMe.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
};

export default About;