import React from 'react';
import { Project, SkillGroup, SkillCategory } from './types';
import { GitHubIcon } from './components/icons/GitHubIcon';
import { LinkedInIcon } from './components/icons/LinkedInIcon';

export const PERSONAL_INFO = {
  name: "Adebanke Peke",
  title: "AI & Robotics Enthusiast",
  profileImageUrl: "https://picsum.photos/seed/alex-doe/300/300",
  shortBio: "4th-year Computer Engineering student with a passion for building intelligent systems and exploring the intersection of software and hardware.",
  aboutMe: [
    "I am a dedicated and curious 4th-year Computer Engineering student, deeply fascinated by the fields of Artificial Intelligence and Robotics. My academic journey has provided me with a strong foundation in computer architecture, data structures, and algorithms, which I am eager to apply to real-world challenges.",
    "Currently, I am expanding my skillset by diving into web development, learning HTML, CSS, and JavaScript, with the goal of building intuitive interfaces for complex systems. I am a proactive learner, constantly seeking new challenges to solve. My goal is to contribute to innovative projects that can make a tangible impact.",
    "I am actively looking for scholarship opportunities and remote work to further my professional development and apply my skills in a practical setting. I am excited to collaborate with teams that are pushing the boundaries of technology."
  ],
  email: "adebanke.peke.dev@email.com",
  cvUrl: "#" // Placeholder for CV download link
};

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/",
  github: "https://github.com/",
};

export const SKILLS_DATA: SkillGroup[] = [
  {
    category: SkillCategory.AI_ML,
    skills: [
      { name: 'Python', icon: <div className="text-4xl">🤖</div> },
      { name: 'PyTorch', icon: <div className="text-4xl">🔥</div> },
      { name: 'TensorFlow', icon: <div className="text-4xl">🧠</div> },
      { name: 'OpenCV', icon: <div className="text-4xl">📷</div> },
      { name: 'ROS', icon: <div className="text-4xl">🦾</div> },
    ]
  },
  {
    category: SkillCategory.Languages,
    skills: [
      { name: 'C++', icon: <div className="text-4xl">⚙️</div> },
      { name: 'JavaScript', icon: <div className="text-4xl">💻</div> },
      { name: 'SQL', icon: <div className="text-4xl">🗃️</div> },
    ]
  },
  {
    category: SkillCategory.WebDev,
    skills: [
      { name: 'HTML5', icon: <div className="text-4xl">🌐</div> },
      { name: 'CSS3', icon: <div className="text-4xl">🎨</div> },
      { name: 'React', icon: <div className="text-4xl">⚛️</div> },
      { name: 'Node.js', icon: <div className="text-4xl">🔗</div> },
    ]
  },
  {
    category: SkillCategory.Tools,
    skills: [
      { name: 'Git & GitHub', icon: <GitHubIcon className="h-10 w-10" /> },
      { name: 'Docker', icon: <div className="text-4xl">🐳</div> },
      { name: 'Linux', icon: <div className="text-4xl">🐧</div> },
      { name: 'VS Code', icon: <div className="text-4xl">👨‍💻</div> },
    ]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    title: "Autonomous Navigation Robot",
    description: "Developed a small-scale robot using ROS that can navigate a predefined space, avoid obstacles using LiDAR data, and map its environment with SLAM algorithms.",
    imageUrl: "https://picsum.photos/seed/robot/400/300",
    tags: ["ROS", "Python", "C++", "SLAM", "LiDAR"],
    githubUrl: "https://github.com/",
  },
  {
    title: "Image Recognition API",
    description: "Built a web-based API using Flask and PyTorch that classifies uploaded images into one of 100 categories. The model was trained on the CIFAR-100 dataset.",
    imageUrl: "https://picsum.photos/seed/ai-api/400/300",
    tags: ["Python", "PyTorch", "Flask", "Docker", "REST API"],
    githubUrl: "https://github.com/",
    liveUrl: "#",
  },
  {
    title: "Portfolio Website",
    description: "My personal portfolio to showcase my skills and projects, built while learning modern web development technologies like React and Tailwind CSS.",
    imageUrl: "https://picsum.photos/seed/portfolio/400/300",
    tags: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    githubUrl: "https://github.com/",
    liveUrl: "#",
  },
   {
    title: "IoT Smart Greenhouse",
    description: "A system to monitor and control greenhouse conditions (temperature, humidity, soil moisture) remotely via a web dashboard. Utilized ESP32 and MQTT protocol.",
    imageUrl: "https://picsum.photos/seed/iot-greenhouse/400/300",
    tags: ["C++", "IoT", "ESP32", "MQTT", "Node.js"],
    githubUrl: "https://github.com/",
  },
];