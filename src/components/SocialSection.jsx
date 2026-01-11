import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail, Instagram } from 'lucide-react'; // Added Instagram icon

const SocialSection = () => {
  const socials = [
    {
      name: 'GitHub',
      icon: Github,
      href: 'https://github.com/parangisuresh', // Placeholder URL
      gradient: 'from-gray-700 to-gray-900',
      hoverGradient: 'from-gray-600 to-gray-800',
      glowColor: 'rgba(107, 114, 128, 0.5)'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/parangi-suresh-66237a39b/', // Placeholder URL
      gradient: 'from-blue-600 to-blue-800',
      hoverGradient: 'from-blue-500 to-blue-700',
      glowColor: 'rgba(37, 99, 235, 0.5)'
    },
    {
      name: 'Twitter',
      icon: Twitter,
      href: 'https://x.com/PSuresh1033', // Placeholder URL
      gradient: 'from-sky-500 to-sky-700',
      hoverGradient: 'from-sky-400 to-sky-600',
      glowColor: 'rgba(14, 165, 233, 0.5)'
    },
    {
      name: 'Instagram', // New Instagram link
      icon: Instagram,
      href: 'https://www.instagram.com/suresh.x33', // Placeholder URL, user should update
      gradient: 'from-fuchsia-600 to-pink-600',
      hoverGradient: 'from-fuchsia-500 to-pink-500',
      glowColor: 'rgba(236, 72, 153, 0.5)'
    },
    {
      name: 'Email',
      icon: Mail,
      href: 'mailto:parangisuresh20@email.com',
      gradient: 'from-purple-600 to-pink-600',
      hoverGradient: 'from-purple-500 to-pink-500',
      glowColor: 'rgba(168, 85, 247, 0.5)'
    }
  ];

  return (
    <section className="relative py-20 overflow-hidden" id="social">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-slate-800 to-gray-900" />

      {/* Animated Background Elements */}
      <motion.div
        className="absolute top-10 right-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 text-transparent bg-clip-text">
            Let's Connect
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            Find me on these platforms and let's build something amazing together
          </p>
        </motion.div>

        {/* Updated grid to allow for more items dynamically */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 max-w-5xl mx-auto"> 
          {socials.map((social, index) => (
            <motion.a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.1,
                rotate: 5,
              }}
              className="group relative flex flex-col items-center gap-4 p-6 rounded-2xl backdrop-blur-sm bg-white/5 border border-white/10 hover:border-white/30 transition-all duration-300"
            >
              {/* Glow Effect on Hover */}
              <motion.div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  boxShadow: `0 0 40px ${social.glowColor}`
                }}
              />

              {/* Icon Container */}
              <div className={`relative w-16 h-16 flex items-center justify-center rounded-xl bg-gradient-to-br ${social.gradient} group-hover:bg-gradient-to-br group-hover:${social.hoverGradient} transition-all duration-300 shadow-lg`}>
                <social.icon className="w-8 h-8 text-white" />
                
                {/* Rotating Border */}
                <motion.div
                  className="absolute inset-0 rounded-xl"
                  style={{
                    background: `conic-gradient(from 0deg, transparent, ${social.glowColor}, transparent)`,
                  }}
                  animate={{
                    rotate: 360
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                />
              </div>

              {/* Name */}
              <span className="text-white font-semibold group-hover:text-cyan-300 transition-colors">
                {social.name}
              </span>

              {/* Particles Effect */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100"
                  style={{
                    top: `${30 + i * 20}%`,
                    left: `${20 + i * 30}%`,
                  }}
                  animate={{
                    y: [-10, -30],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialSection;