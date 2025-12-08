import React from 'react';
import { Project, SkillGroup, SkillCategory } from './types';
import { GitHubIcon } from './components/icons/GitHubIcon';
import { LinkedInIcon } from './components/icons/LinkedInIcon';
import { Html5Icon } from './components/icons/Html5Icon';
import { Css3Icon } from './components/icons/Css3Icon';
import { JsIcon } from './components/icons/JsIcon';
import { LinuxIcon } from './components/icons/LinuxIcon';
import { VsCodeIcon } from './components/icons/VsCodeIcon';
import { JavaIcon } from './components/icons/JavaIcon';
import { AssemblyIcon } from './components/icons/AssemblyIcon';

export const PERSONAL_INFO = {
  name: "Adebanke Peke",
  title: "AI & Robotics Enthusiast",
  profileImageUrl: "./profile.jpeg",
  shortBio: "4th-year Computer Engineering student with a passion for building intelligent systems and exploring the intersection of software and hardware.",
  aboutMe: [
    "I am a dedicated and curious 4th-year Computer Engineering student, deeply fascinated by the fields of Artificial Intelligence and Robotics. My academic journey has provided me with a strong foundation in computer architecture, data structures, and algorithms, which I am eager to apply to real-world challenges.",
    "Currently, I am expanding my skillset by diving into web development, learning HTML, CSS, and JavaScript, with the goal of building intuitive interfaces for complex systems. I am a proactive learner, constantly seeking new challenges to solve. My goal is to contribute to innovative projects that can make a tangible impact.",
    "I am actively looking for scholarship opportunities and remote work to further my professional development and apply my skills in a practical setting. I am excited to collaborate with teams that are pushing the boundaries of technology."
  ],
  email: "adebanke@gmail.com",
  cvUrl: "#" // Placeholder for CV download link
};

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/",
  github: "https://github.com/",
};

export const SKILLS_DATA: SkillGroup[] = [
  // {
  //   category: SkillCategory.AI_ML,
  //   skills: [
  //     { name: 'Python', icon: <div className="text-4xl">🤖</div> },
  //     { name: 'PyTorch', icon: <div className="text-4xl">🔥</div> },
  //     { name: 'TensorFlow', icon: <div className="text-4xl">🧠</div> },
  //     { name: 'OpenCV', icon: <div className="text-4xl">📷</div> },
  //     { name: 'ROS', icon: <div className="text-4xl">🦾</div> },
  //   ]
  // },
  {
    category: SkillCategory.Languages,
    skills: [
      { name: 'Java', icon: <JavaIcon className="h-10 w-10" /> },
      { name: 'JavaScript', icon: <JsIcon className="h-10 w-10" /> },
      { name: 'Assmebly Language', icon: <AssemblyIcon className="h-10 w-10" /> },
    ]
  },
  {
    category: SkillCategory.WebDev,
    skills: [
      { name: 'HTML5', icon: <Html5Icon className="h-10 w-10" /> },
      { name: 'CSS3', icon: <Css3Icon className="h-10 w-10" /> },
      { name: 'Javascript', icon: <JsIcon className="h-10 w-10" /> },
    ]
  },
  {
    category: SkillCategory.Tools,
    skills: [
      { name: 'Git & GitHub', icon: <GitHubIcon className="h-10 w-10" /> },
      { name: 'Linux', icon: <LinuxIcon className="h-10 w-10" /> },
      { name: 'VS Code', icon: <VsCodeIcon className="h-10 w-10" /> },
    ]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    title: "MSE PIC Development Board Analog to Digital Conversion Circuit",
    description: "Developed a  PIC Development Board Analog to Digital Conversion Circuit",
    imageUrl: "https://picsum.photos/seed/robot/400/300",
    tags: ["Proetus"],
    githubUrl: "https://github.com/",
  },
];