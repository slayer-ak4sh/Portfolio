'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaBriefcase, FaGraduationCap, FaCalendarAlt } from 'react-icons/fa'

const experiences = [
  {
    type: 'work',
    title: 'PR Head',
    company: 'DEVUP (Remote)',
    period: 'Oct 2024 – Present',
    description: 'Led 15+ developer events reaching 500+ participants, boosting engagement by 40% via targeted PR campaigns. Coordinated 20+ volunteers, improving event efficiency by 30% and growing social following by 25%.',
    technologies: ['Event Management', 'PR Campaigns', 'Community Building', 'Social Media']
  },
  {
    type: 'work',
    title: 'Android Intern',
    company: 'Bharat Intern (Remote)',
    period: 'Mar 2024 – May 2024',
    description: 'Built 2 Firebase apps supporting 100+ DAU with 98% uptime, reducing load time by 30% via caching/optimization. Optimized APIs and database indexes, enhancing retention by 15% for 250+ concurrent users.',
    technologies: ['Android', 'Firebase', 'Flutter', 'API Optimization', 'Database']
  },
  {
    type: 'education',
    title: 'B.Tech in Artificial Intelligence',
    company: 'KIET Group of Institutions, Delhi-NCR',
    period: 'Graduating June 2027',
    description: 'Currently maintaining 8.5 SGPA at Dr. A.P.J. Abdul Kalam Technical University (AKTU). Solved 300+ Data Structure problems, mastered 15+ core CS concepts. Active in hackathons and open-source contributions.',
    technologies: ['AI/ML', 'Data Structures', 'Algorithms', 'Computer Science']
  },
  {
    type: 'achievement',
    title: 'AWS Certified Cloud Practitioner',
    company: 'Amazon Web Services',
    period: 'Nov 2025',
    description: 'Certified (771/1000) in foundational AWS cloud concepts, services (EC2, S3, VPC), security, and cost optimization. Completed AWS Academy Generative AI Foundations covering 10+ ML models.',
    technologies: ['AWS', 'Cloud Computing', 'EC2', 'S3', 'VPC', 'Security']
  }
]

export default function Experience() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section ref={ref} className="py-20 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-green-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
            Experience & Education
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            My journey in software development and continuous learning
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-400 via-blue-500 to-purple-500"></div>

            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative flex items-start mb-12 last:mb-0"
              >
                {/* Timeline Icon */}
                <div className="relative z-10 flex items-center justify-center w-16 h-16 bg-gray-900 border-4 border-gray-800 rounded-full mr-8">
                  {exp.type === 'work' ? (
                    <FaBriefcase className="text-blue-400 text-xl" />
                  ) : (
                    <FaGraduationCap className="text-green-400 text-xl" />
                  )}
                </div>

                {/* Content Card */}
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="flex-1 bg-gray-900/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-800 hover:border-blue-500/50 transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                      <h4 className="text-lg text-blue-400 font-semibold">{exp.company}</h4>
                    </div>
                    <div className="flex items-center text-gray-400 mt-2 md:mt-0">
                      <FaCalendarAlt className="mr-2" />
                      <span className="font-medium">{exp.period}</span>
                    </div>
                  </div>

                  <p className="text-gray-400 mb-4 leading-relaxed">{exp.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, techIndex) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.3, delay: 0.5 + techIndex * 0.1 }}
                        className="bg-gray-800/50 text-gray-300 px-3 py-1 rounded-full text-sm border border-gray-700"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20"
        >
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '8.5', label: 'SGPA', color: 'from-blue-400 to-blue-600' },
              { number: '5+', label: 'Projects Completed', color: 'from-green-400 to-green-600' },
              { number: '15+', label: 'Technologies', color: 'from-purple-400 to-purple-600' },
              { number: '98%', label: 'Uptime Achieved', color: 'from-yellow-400 to-yellow-600' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center bg-gray-900/30 backdrop-blur-sm p-6 rounded-2xl border border-gray-800 hover:border-gray-600 transition-all duration-300"
              >
                <div className={`text-4xl font-bold mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                  {stat.number}
                </div>
                <div className="text-gray-400 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}