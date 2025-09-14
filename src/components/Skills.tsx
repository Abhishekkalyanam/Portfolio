import React from 'react';
import { Code, Globe, Settings, Brain } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <Code className="text-emerald-600" size={24} />,
      skills: ['C', 'C++', 'Java', 'Python', 'SQL'],
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      title: 'Web Development',
      icon: <Globe className="text-teal-600\" size={24} />,
      skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Django'],
      color: 'from-teal-500 to-teal-600'
    },
    {
      title: 'Tools & Platforms',
      icon: <Settings className="text-green-600" size={24} />,
      skills: ['Git', 'MySQL', 'MongoDB', 'Tableau', 'Power BI', 'AWS', 'Google Cloud'],
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'Core Concepts',
      icon: <Brain className="text-emerald-700\" size={24} />,
      skills: ['OOP', 'Data Structures', 'REST APIs', 'Machine Learning', 'Data Analytics'],
      color: 'from-emerald-600 to-emerald-700'
    }
  ];

  return (
    <section id="skills" className="py-20 bg-emerald-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-emerald-900 mb-4">
              Skills & Technologies
            </h2>
            <div className="w-24 h-1 bg-emerald-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A comprehensive toolkit spanning programming, web development, cloud technologies, and data science
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillCategories.map((category, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="flex items-center mb-6">
                  {category.icon}
                  <h3 className="text-xl font-bold text-emerald-900 ml-3">
                    {category.title}
                  </h3>
                </div>
                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="flex items-center">
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color} mr-3`}></div>
                      <span className="text-gray-700 font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;