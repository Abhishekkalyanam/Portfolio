import React from 'react';
import { ExternalLink, Github, Database, Users, Calendar } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Student Schedule Management System',
      description: 'A comprehensive web application designed to streamline academic scheduling for students and faculty. Features include course registration, timetable management, and conflict resolution.',
      techStack: ['Python', 'Django', 'MySQL', 'HTML/CSS', 'JavaScript'],
      features: [
        'Interactive timetable visualization',
        'Automated conflict detection',
        'Multi-user role management',
        'Real-time schedule updates'
      ],
      icon: <Calendar className="text-emerald-600" size={32} />,
      gradient: 'from-emerald-500 to-teal-500'
    },
    {
      title: 'Hospital Management System',
      description: 'A full-stack healthcare management solution that digitizes patient records, appointment scheduling, and medical inventory tracking with role-based access control.',
      techStack: ['Java', 'MySQL', 'React.js', 'Spring Boot', 'REST APIs'],
      features: [
        'Patient record management',
        'Appointment scheduling system',
        'Inventory tracking',
        'Doctor-patient portal'
      ],
      icon: <Users className="text-teal-600\" size={32} />,
      gradient: 'from-teal-500 to-emerald-500'
    },
    {
      title: 'Data Analytics Dashboard',
      description: 'An interactive business intelligence dashboard built with modern data visualization techniques, featuring real-time analytics and predictive modeling capabilities.',
      techStack: ['Python', 'Tableau', 'Power BI', 'MongoDB', 'Machine Learning'],
      features: [
        'Real-time data visualization',
        'Predictive analytics models',
        'Interactive reporting',
        'Automated insights generation'
      ],
      icon: <Database className="text-green-600" size={32} />,
      gradient: 'from-green-500 to-emerald-600'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-emerald-900 mb-4">
              Featured Projects
            </h2>
            <div className="w-24 h-1 bg-emerald-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Showcase of innovative solutions combining technical excellence with real-world impact
            </p>
          </div>

          <div className="space-y-12">
            {projects.map((project, index) => (
              <div key={index} className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="p-8 md:p-12">
                  <div className="grid md:grid-cols-3 gap-8 items-center">
                    <div className="md:col-span-2">
                      <div className="flex items-center mb-6">
                        {project.icon}
                        <h3 className="text-2xl md:text-3xl font-bold text-emerald-900 ml-4">
                          {project.title}
                        </h3>
                      </div>
                      
                      <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-emerald-900 mb-3">Key Features:</h4>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {project.features.map((feature, featureIndex) => (
                            <li key={featureIndex} className="flex items-center text-gray-600">
                              <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.techStack.map((tech, techIndex) => (
                          <span 
                            key={techIndex}
                            className={`px-3 py-1 bg-gradient-to-r ${project.gradient} text-white text-sm font-medium rounded-full`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex gap-4">
                        <button className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors duration-200 font-medium">
                          <Github size={18} />
                          View Code
                        </button>
                        <button className="flex items-center gap-2 border-2 border-emerald-500 text-emerald-600 px-6 py-3 rounded-lg hover:bg-emerald-500 hover:text-white transition-all duration-200 font-medium">
                          <ExternalLink size={18} />
                          Live Demo
                        </button>
                      </div>
                    </div>

                    <div className="md:col-span-1">
                      <div className={`h-64 bg-gradient-to-br ${project.gradient} rounded-xl flex items-center justify-center text-white text-4xl font-bold shadow-lg`}>
                        {project.title.split(' ').map(word => word[0]).join('').toUpperCase()}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;