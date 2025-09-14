import React from 'react';
import { Award, Cloud, Cpu, Zap, Calendar } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      title: 'Red Hat System Administrator',
      organization: 'Red Hat',
      icon: <Cpu className="text-red-600" size={24} />,
      color: 'from-red-500 to-red-600',
      description: 'Linux system administration and enterprise infrastructure management'
    },
    {
      title: 'Oracle Cloud Infrastructure',
      organization: 'Oracle',
      icon: <Cloud className="text-orange-600\" size={24} />,
      color: 'from-orange-500 to-red-500',
      description: 'Cloud computing architecture and OCI services implementation'
    },
    {
      title: 'Automation Anywhere RPA',
      organization: 'Automation Anywhere',
      icon: <Zap className="text-emerald-600" size={24} />,
      color: 'from-emerald-500 to-teal-500',
      description: 'Robotic Process Automation and intelligent automation solutions'
    },
    {
      title: 'Salesforce AI Associate',
      organization: 'Salesforce',
      icon: <Award className="text-teal-600\" size={24} />,
      color: 'from-teal-500 to-emerald-500',
      description: 'AI-powered CRM solutions and customer relationship management'
    }
  ];

  const achievements = [
    {
      title: 'AICTE Cloud Virtual Internship',
      period: 'July - September 2024',
      description: 'Comprehensive cloud computing internship focusing on AWS and Google Cloud Platform services',
      icon: <Calendar className="text-green-600" size={24} />
    }
  ];

  return (
    <section className="py-20 bg-emerald-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-emerald-900 mb-4">
              Certifications & Achievements
            </h2>
            <div className="w-24 h-1 bg-emerald-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional certifications and achievements that validate expertise across cloud computing, automation, and enterprise technologies
            </p>
          </div>

          {/* Certifications Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${cert.color} shadow-md`}>
                    {cert.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-emerald-900 mb-2">
                      {cert.title}
                    </h3>
                    <p className="text-emerald-600 font-semibold mb-3">
                      {cert.organization}
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Achievements Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-emerald-900 mb-8 text-center">
              Professional Experience
            </h3>
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-start space-x-6 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                <div className="p-3 bg-white rounded-lg shadow-md">
                  {achievement.icon}
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-emerald-900 mb-2">
                    {achievement.title}
                  </h4>
                  <p className="text-green-600 font-semibold mb-3">
                    {achievement.period}
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {[
              { number: '4+', label: 'Certifications' },
              { number: '3', label: 'Major Projects' },
              { number: '9.1', label: 'Current CGPA' },
              { number: '1', label: 'Internship' }
            ].map((stat, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center">
                <div className="text-3xl font-bold text-emerald-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;