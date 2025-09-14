import React from 'react';
import { User, Target, Heart } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-emerald-900 mb-4">
              About Me
            </h2>
            <div className="w-24 h-1 bg-emerald-500 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-emerald-900 mb-6">
                Passionate about transforming data into actionable insights
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                I'm a dedicated Computer Science Engineering student at KL University with a strong 
                academic record (CGPA: 9.1/10). My journey in technology is driven by curiosity and 
                a passion for solving complex problems through data science, machine learning, and 
                innovative software solutions.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                With expertise spanning from data analytics and AI to cloud computing and full-stack 
                development, I enjoy building end-to-end solutions that make a real impact. My experience 
                includes working with cutting-edge technologies and earning certifications from industry 
                leaders like Oracle, Red Hat, and Salesforce.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <User className="text-emerald-600 mr-3" size={24} />
                  <h4 className="text-xl font-semibold text-emerald-900">Professional Focus</h4>
                </div>
                <p className="text-gray-600">
                  Data Science, Machine Learning, Cloud Computing, and Full-Stack Development
                </p>
              </div>

              <div className="bg-gradient-to-r from-teal-50 to-emerald-50 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <Target className="text-teal-600 mr-3" size={24} />
                  <h4 className="text-xl font-semibold text-emerald-900">Core Strengths</h4>
                </div>
                <p className="text-gray-600">
                  Communication, Leadership, Critical Thinking, Adaptability, Problem-Solving
                </p>
              </div>

              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <Heart className="text-emerald-600 mr-3" size={24} />
                  <h4 className="text-xl font-semibold text-emerald-900">Interests</h4>
                </div>
                <p className="text-gray-600">
                  AI Research, Data Analytics, Cloud Architecture, Open Source Contributions
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;