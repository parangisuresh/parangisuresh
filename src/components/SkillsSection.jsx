import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Shield, Sparkles } from 'lucide-react';

const SkillsSection = () => {
  const webDevSkills = [
    'React',
    'JavaScript',
    'Node.js',
    'TypeScript',
    'Tailwind CSS',
    'Web Design'
  ];

  const cyberSecuritySkills = [
    'Network Security',
    'Penetration Testing',
    'Ethical Hacking',
    'Cryptography',
    'Threat Analysis',
    'Security Audits'
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="relative min-h-screen py-20 overflow-hidden" id="skills">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-slate-900 to-gray-900" />
      
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 text-transparent bg-clip-text">
            Skills & Expertise
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            A powerful combination of web development and cybersecurity mastery
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Web Development Skills */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <div className="mb-8 flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl">
                <Code2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-cyan-400">Web Development</h3>
            </div>
            
            <div className="grid gap-4">
              {webDevSkills.map((skill, index) => (
                <motion.div
                  key={skill}
                  variants={cardVariants}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: '0 20px 60px rgba(6, 182, 212, 0.4)'
                  }}
                  className="group relative overflow-hidden rounded-xl p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-cyan-500/30 shadow-lg backdrop-blur-sm cursor-pointer"
                >
                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-cyan-400 group-hover:rotate-12 transition-transform duration-300" />
                    <span className="text-xl font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      {skill}
                    </span>
                  </div>

                  {/* Animated Border */}
                  <motion.div
                    className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-500"
                    initial={{ width: '0%' }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.4 }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Cybersecurity Skills */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <div className="mb-8 flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-red-500 to-orange-600 rounded-xl">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold bg-gradient-to-r from-red-400 to-orange-400 text-transparent bg-clip-text">
                Cybersecurity
              </h3>
            </div>
            
            <div className="grid gap-4">
              {cyberSecuritySkills.map((skill, index) => (
                <motion.div
                  key={skill}
                  variants={cardVariants}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: '0 20px 60px rgba(239, 68, 68, 0.4)'
                  }}
                  className="group relative overflow-hidden rounded-xl p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-red-500/30 shadow-lg backdrop-blur-sm cursor-pointer"
                >
                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-red-500/10 to-red-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative flex items-center gap-3">
                    <Shield className="w-5 h-5 text-red-400 group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-xl font-semibold text-white group-hover:text-red-300 transition-colors">
                      {skill}
                    </span>
                  </div>

                  {/* Animated Border */}
                  <motion.div
                    className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-red-500 to-orange-500"
                    initial={{ width: '0%' }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.4 }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;