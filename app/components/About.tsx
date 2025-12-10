'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaCode, FaServer, FaMobile, FaDatabase } from 'react-icons/fa'

const skills = [
  { name: 'Java', level: 95, color: 'from-red-400 to-red-600' },
  { name: 'Spring Boot', level: 92, color: 'from-green-400 to-green-600' },
  { name: 'AWS', level: 88, color: 'from-orange-400 to-orange-600' },
  { name: 'Docker & Kubernetes', level: 85, color: 'from-blue-400 to-blue-600' },
  { name: 'React', level: 90, color: 'from-cyan-400 to-cyan-600' },
  { name: 'Python', level: 87, color: 'from-yellow-400 to-yellow-600' },
  { name: 'JavaScript/TypeScript', level: 89, color: 'from-blue-500 to-blue-700' },
  { name: 'MySQL/PostgreSQL', level: 83, color: 'from-purple-400 to-purple-600' },
  { name: 'Blockchain/Solidity', level: 80, color: 'from-indigo-400 to-indigo-600' },
  { name: 'Flutter', level: 78, color: 'from-teal-400 to-teal-600' }
]

const services = [
  {
    icon: <FaCode />,
    title: 'Backend Development',
    description: 'Enterprise-grade REST APIs with Spring Boot, microservices architecture, and JPA/Hibernate'
  },
  {
    icon: <FaServer />,
    title: 'Cloud & DevOps',
    description: 'AWS cloud solutions with Docker, Kubernetes, and Spring Cloud for distributed systems'
  },
  {
    icon: <FaMobile />,
    title: 'Frontend & Mobile',
    description: 'React web apps and Flutter mobile apps integrated with Spring Boot backends'
  },
  {
    icon: <FaDatabase />,
    title: 'Blockchain Development',
    description: 'Ethereum DApps with Solidity smart contracts and Spring Boot integration'
  }
]

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section ref={ref} className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Passionate about creating innovative solutions and building scalable applications
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-3xl font-bold mb-6 text-white">Full Stack Java Developer</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Full-Stack Java Developer specializing in scalable microservices and cloud-native applications. 
              Expert in Spring Boot, AWS, Docker, and Kubernetes with proven track record of 40% latency reduction 
              and 90% security improvements through OAuth 2.0 and JWT implementation.
            </p>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Currently pursuing B.Tech in Artificial Intelligence at KIET Group of Institutions with 8.5 SGPA. 
              Delivered 5+ production-ready projects serving 100+ daily active users with 98%+ uptime, 
              including blockchain DApps and Spring Boot microservices.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                <h4 className="font-semibold text-white mb-2">SGPA</h4>
                <p className="text-blue-400 text-2xl font-bold">8.5</p>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
                <h4 className="font-semibold text-white mb-2">Projects</h4>
                <p className="text-purple-400 text-2xl font-bold">5+</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-gray-800/30 backdrop-blur-sm p-8 rounded-2xl border border-gray-700"
          >
            <h4 className="text-2xl font-bold mb-6 text-white">Technical Skills</h4>
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={skill.name}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300 font-medium">{skill.name}</span>
                    <span className="text-gray-400 text-sm">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${skill.level}%` } : {}}
                      transition={{ duration: 1, delay: 0.6 + index * 0.1 }}
                      className={`h-2 rounded-full bg-gradient-to-r ${skill.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Services Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-3xl font-bold text-center mb-12 text-white">What I Do</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gray-800/40 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-blue-500/50 transition-all duration-300 group"
              >
                <div className="text-3xl text-blue-400 mb-4 group-hover:text-blue-300 transition-colors">
                  {service.icon}
                </div>
                <h4 className="text-xl font-semibold mb-3 text-white">{service.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}