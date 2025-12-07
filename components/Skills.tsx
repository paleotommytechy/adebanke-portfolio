import React from 'react';
import { SKILLS_DATA } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24">
      <h2 className="text-4xl font-bold text-center text-white mb-4">My Skills</h2>
      <div className="w-20 h-1 bg-rose-400 mx-auto mb-12 rounded"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {SKILLS_DATA.map((group) => (
          <div key={group.category} className="bg-slate-800/50 p-8 rounded-xl border border-slate-700">
            <h3 className="text-2xl font-semibold text-rose-400 mb-6 text-center">{group.category}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {group.skills.map((skill) => (
                <div key={skill.name} className="flex flex-col items-center justify-center p-4 bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors gap-2">
                  <div className="text-rose-400">{skill.icon}</div>
                  <p className="text-sm font-medium text-white text-center">{skill.name}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;