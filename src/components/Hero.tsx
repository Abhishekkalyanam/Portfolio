import React from 'react';
import { Download, Linkedin, Github, Mail } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-900 via-teal-800 to-green-600 text-white">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Side - Profile Image */}
            <div className="flex justify-center lg:justify-start">
              <img
                src="/me.jpg"   // 👈 photo must be inside public/me.jpg
                alt="Abhishek Kalyanam"
                className="w-80 h-80 rounded-full object-cover border-4 border-white/30 shadow-2xl"
              />
            </div>

            {/* Right Side - Content */}
            <div className="text-center lg:text-left">
              {/* Greeting and Name */}
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                <span className="text-3xl md:text-4xl font-medium text-emerald-200 block mb-2">
                  Hi, I am
                </span>
                Abhishek
                <span className="block text-emerald-300">Kalyanam</span>
              </h1>

              <p className="text-xl md:text-2xl mb-8 text-emerald-100 leading-relaxed">
                Turning Data Into Decisions | Aspiring Data Scientist | Cloud Enthusiast
              </p>

              <p className="text-lg mb-12 text-emerald-200">
                Passionate Computer Science Engineering student at KL University with expertise in 
                data science, machine learning, and full-stack development.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                {/* Download Resume */}
                <a
                  href="/ABHISHEK_RESUME_.pdf"
                  download="Abhishek_Kalyanam_Resume.pdf"
                  className="bg-white text-emerald-900 px-8 py-4 rounded-full font-semibold hover:bg-emerald-50 transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <Download size={20} />
                  Download Resume
                </a>
                
                <button 
                  onClick={() => window.open('https://linkedin.com', '_blank')}
                  className="bg-emerald-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-emerald-400 transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <Linkedin size={20} />
                  Connect on LinkedIn
                </button>
                
                <button 
                  onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                  className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-emerald-900 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  View Projects
                </button>
              </div>

              {/* Social Links */}
              <div className="flex justify-center lg:justify-start gap-6 mt-12">
                <a href="mailto:2200030867cseh@gmail.com" className="text-white/80 hover:text-white transition-colors duration-200">
                  <Mail size={24} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors duration-200">
                  <Linkedin size={24} />
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors duration-200">
                  <Github size={24} />
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
