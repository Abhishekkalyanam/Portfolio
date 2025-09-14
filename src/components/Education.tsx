import React from 'react';
import { GraduationCap, Award, Calendar } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      degree: 'B.Tech in Computer Science Engineering',
      institution: 'KL University',
      period: '2022 - 2026',
      grade: 'CGPA: 9.1/10',
      status: 'Current',
      description: 'Specializing in Data Science, Machine Learning, and Software Development with a focus on practical applications and industry-relevant projects.',
      icon: <GraduationCap className="text-emerald-600" size={32} />,
      color: 'from-emerald-500 to-teal-500'
    },
    {
      degree: 'Intermediate (12th Grade)',
      institution: 'Sri Chaitanya College',
      period: '2020 - 2022',
      grade: 'Score: 828/1000',
      status: 'Completed',
      description: 'Science stream with Mathematics, Physics, and Chemistry. Developed strong analytical and problem-solving foundation.',
      icon: <Award className="text-teal-600\" size={32} />,
      color: 'from-teal-500 to-green-500'
    },
    {
      degree: 'Secondary Education (10th Grade)',
      institution: 'Sri Chaitanya School',
      period: '2019 - 2020',
      grade: 'Score: 599/600',
      status: 'Completed',
      description: 'Exceptional academic performance with near-perfect scores across all subjects, demonstrating consistent excellence.',
      icon: <Calendar className="text-green-600" size={32} />,
      color: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <section id="education" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-emerald-900 mb-4">
              Education
            </h2>
            <div className="w-24 h-1 bg-emerald-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Academic journey marked by consistent excellence and a passion for learning
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-1 bg-gradient-to-b from-emerald-500 to-teal-500 h-full"></div>

            {educationData.map((edu, index) => (
              <div key={index} className="relative mb-12 last:mb-0">
                {/* Timeline Dot */}
                <div className={`absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 bg-gradient-to-r ${edu.color} rounded-full border-4 border-white shadow-lg z-10`}></div>

                {/* Content */}
                <div className={`ml-16 md:ml-0 ${index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-8'}`}>
                  <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                    <div className="flex items-center mb-4">
                      {edu.icon}
                      <div className="ml-4">
                        <span className={`inline-block px-3 py-1 text-sm font-semibold rounded-full ${edu.status === 'Current' ? 'bg-green-100 text-green-800' : 'bg-emerald-100 text-emerald-800'}`}>
                          {edu.status}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-xl md:text-2xl font-bold text-emerald-900 mb-2">
                      {edu.degree}
                    </h3>
                    
                    <p className="text-emerald-600 font-semibold mb-2">
                      {edu.institution}
                    </p>
                    
                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600">
                      <span className="flex items-center">
                        <Calendar size={16} className="mr-1" />
                        {edu.period}
                      </span>
                      <span className="flex items-center">
                        <Award size={16} className="mr-1" />
                        {edu.grade}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Academic Highlights */}
          <div className="mt-16 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-emerald-900 mb-6 text-center">
              Academic Highlights
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-900 mb-2">9.1</div>
                <div className="text-gray-600">Current CGPA</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-600 mb-2">99.8%</div>
                <div className="text-gray-600">10th Grade Score</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">82.8%</div>
                <div className="text-gray-600">12th Grade Score</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;